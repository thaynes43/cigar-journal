import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { eq } from "drizzle-orm";
import { startTestPostgres, type TestPostgres } from "@cj/db/testing";
import { createDatabase, swallowShutdownErrors, vendors, crawlRuns, type Pool } from "@cj/db";
import { createFetcher } from "./fetcher.js";
import {
  assessFleet,
  failureStreak,
  formatFleetSummary,
  runFleet,
  selectEnabledFleet,
  type FleetResult,
} from "./fleet.js";
import type { IngestResult } from "./ingest.js";
import { foxCigar } from "../adapters/fox-cigar.js";
import { cubanLous } from "../adapters/cuban-lous.js";
import { smallBatchCigar } from "../adapters/small-batch-cigar.js";
import type { VendorAdapter } from "../adapters/types.js";

// `--all-enabled` (ADR-015, closes #156). What is asserted here is ORDER and
// ISOLATION — the two properties the fleet walk exists to provide — so the crawl
// itself is injected: `runVendor` records who was asked and answers with a canned
// result. The real wiring (polite fetcher, storage, runIngest) is exercised
// vendor-by-vendor in ingest.test.ts, and duplicating it here would test the
// fetcher again instead of testing the loop. The one exception is the cause-chain
// case below, whose whole claim is that a real fetch failure reaches this catch
// still carrying what it said.

describe("fleet walk (embedded Postgres)", () => {
  let pg: TestPostgres;
  let pool: Pool;

  beforeAll(async () => {
    pg = await startTestPostgres();
    // The lane lock is taken on a POOL connection (pg_try_advisory_lock is
    // session-scoped), so the fleet needs a real pool rather than the harness db.
    pool = createDatabase(pg.url).pool;
    // A pool of our own is a pool the harness does not guard. `createDatabase`
    // attaches no error listener — production pools outlive their server — and an
    // 'error' event with no listener is an UNHANDLED error that exits vitest 1 on
    // a green run. This file is the one that holds a CHECKED-OUT client (the lane
    // lock, and the `holder` below), which is the half `pool.on('error')` alone
    // never sees. Same discipline as the harness, from the same helper.
    swallowShutdownErrors(pool, { label: "fleet.test" });
  }, 60_000);

  afterAll(async () => {
    // Order matters as much as the swallow: the pool goes away BEFORE the server
    // it is connected to. `.catch` so a pool that will not end still cannot strand
    // an embedded Postgres.
    await pool?.end().catch(() => {});
    await pg?.stop();
  });

  const result = (status: "succeeded" | "failed"): IngestResult => ({
    crawlRunId: null,
    status,
    stats: {
      pagesFetched: 0,
      listingsParsed: 0,
      skippedNonCigar: 0,
      matchesAuto: 0,
      cigarsCreated: 0,
      offersWritten: 0,
      photosCaptured: 0,
      errors: 0,
    },
    report: [],
  });

  // A registry row for a real adapter, since the fleet joins registry to adapter
  // BY NAME — the same key `resolveVendor` looks a row up with.
  async function register(
    adapter: VendorAdapter,
    values: { tier: number; crawlEnabled?: boolean },
  ): Promise<string> {
    const rows = await pg.db
      .insert(vendors)
      .values({
        name: adapter.name,
        focus: adapter.focus ?? null,
        tier: values.tier,
        crawlEnabled: values.crawlEnabled ?? true,
      })
      .returning({ id: vendors.id });
    return rows[0]!.id;
  }

  async function clearRegistry(): Promise<void> {
    await pg.db.delete(crawlRuns);
    await pg.db.delete(vendors);
  }

  it("selects only enabled vendors, in tier order and then by name", async () => {
    await clearRegistry();
    await register(cubanLous, { tier: 2 });
    await register(smallBatchCigar, { tier: 1 });
    await register(foxCigar, { tier: 1 });
    // Enabled is the ONLY gate, and a disabled row is out however good its tier.
    await pg.db.insert(vendors).values({ name: "Dormant Shop", tier: 1, crawlEnabled: false });

    const fleet = await selectEnabledFleet(pg.db);
    // Tier first; inside tier 1, "2 Guys" would precede "Fox" — here it is Fox
    // before Small Batch, which is the name tiebreak doing its job.
    expect(fleet.map((v) => [v.tier, v.name])).toEqual([
      [1, "Fox Cigar"],
      [1, "Small Batch Cigar"],
      [2, "Cuban Lou's"],
    ]);
  });

  it("runs the fleet serially in tier order, one lane lock per vendor", async () => {
    await clearRegistry();
    const foxId = await register(foxCigar, { tier: 1 });
    const lousId = await register(cubanLous, { tier: 2 });

    const asked: string[] = [];
    const fleet = await runFleet(pg.db, pool, {
      mode: "enrich",
      runVendor: async (adapter, vendorId) => {
        asked.push(`${adapter.slug}:${vendorId}`);
        return result("succeeded");
      },
    });

    // TIER ORDER IS THE WHOLE POINT: tier 1's misses have to be in the ledger
    // before tier 2's open set is selected, or the fallback clause holds the ask
    // for another night.
    expect(asked).toEqual([`fox-cigar:${foxId}`, `cuban-lous:${lousId}`]);
    expect(fleet.outcomes.map((o) => [o.slug, o.status])).toEqual([
      ["fox-cigar", "succeeded"],
      ["cuban-lous", "succeeded"],
    ]);
    expect(fleet.failed).toBe(0);
  });

  // ISOLATION. The fleet's job is to reach every shop; one broken adapter must not
  // cost the rest their night, and the operator must still learn the run was bad.
  it("a vendor that fails does not stop the next, and the fleet reports the failure", async () => {
    await clearRegistry();
    await register(foxCigar, { tier: 1 });
    await register(smallBatchCigar, { tier: 1 });
    await register(cubanLous, { tier: 2 });

    const asked: string[] = [];
    const fleet = await runFleet(pg.db, pool, {
      mode: "offers",
      runVendor: async (adapter) => {
        asked.push(adapter.slug);
        // A run that CLOSED itself as failed (runIngest catches its own errors and
        // writes the crawl_runs row) …
        if (adapter.slug === "fox-cigar") return { ...result("failed"), error: "robots.txt disallows /" };
        // … and one that threw before there was a run row to close.
        if (adapter.slug === "small-batch-cigar") throw new Error("adapter exploded");
        return result("succeeded");
      },
    });

    expect(asked).toEqual(["fox-cigar", "small-batch-cigar", "cuban-lous"]);
    expect(fleet.outcomes.map((o) => [o.slug, o.status])).toEqual([
      ["fox-cigar", "failed"],
      ["small-batch-cigar", "failed"],
      ["cuban-lous", "succeeded"],
    ]);
    // Both failure shapes carry their reason to the summary an operator reads.
    expect(fleet.outcomes[0]!.error).toMatch(/robots\.txt/);
    expect(fleet.outcomes[1]!.error).toMatch(/adapter exploded/);
    // Which is what the CLI turns into exit code 1.
    expect(fleet.failed).toBe(2);
  });

  // WHAT THE FAILURE ACTUALLY WAS (2026-09-07, issue #270). The nightly enrich
  // fleet recorded 2 Guys as `status=failed / error: fetch failed` when the shop's
  // TLS certificate had expired — Node's fetch says that sentence for every
  // transport fault and parks the real one on `cause`. This drives the REAL
  // fetcher through the fleet's per-vendor catch: the fetch of robots.txt is the
  // first request a vendor run makes, and it is the one that threw that night.
  it("carries a fetch failure's cause chain into the per-vendor error", async () => {
    await clearRegistry();
    await register(foxCigar, { tier: 1 });
    await register(cubanLous, { tier: 2 });

    const certExpired = () =>
      Object.assign(new TypeError("fetch failed"), {
        cause: Object.assign(new Error("certificate has expired"), { code: "CERT_HAS_EXPIRED" }),
      });

    const fleet = await runFleet(pg.db, pool, {
      mode: "enrich",
      runVendor: async (adapter) => {
        if (adapter.slug !== "fox-cigar") return result("succeeded");
        const fetcher = createFetcher({
          minIntervalMs: 0,
          jitterMs: 0,
          allowFastInterval: true,
          sleep: () => Promise.resolve(),
          fetchImpl: () => Promise.reject(certExpired()),
        });
        await fetcher.fetchText(new URL("/robots.txt", adapter.url).toString());
        return result("succeeded");
      },
    });

    // The line an operator reads, and the one that says which side the fault is on.
    expect(fleet.outcomes[0]!.error).toBe("fetch failed (CERT_HAS_EXPIRED: certificate has expired)");
    expect(fleet.outcomes[1]!.status).toBe("succeeded");
    expect(fleet.failed).toBe(1);
  });

  // An enabled row nothing can crawl is a registry/deploy mismatch. It is NAMED
  // and skipped, never silently dropped and never a failure — nothing went wrong,
  // there is simply no code for that shop.
  it("names an enabled vendor with no adapter and crawls on", async () => {
    await clearRegistry();
    await pg.db.insert(vendors).values({ name: "Unbuilt Cigar Co", tier: 1, crawlEnabled: true });
    await register(foxCigar, { tier: 2 });

    const seen: string[] = [];
    const fleet = await runFleet(pg.db, pool, {
      mode: "offers",
      runVendor: async () => result("succeeded"),
      onUnregistered: (name) => seen.push(name),
    });

    expect(seen).toEqual(["Unbuilt Cigar Co"]);
    expect(fleet.unregistered).toEqual(["Unbuilt Cigar Co"]);
    expect(fleet.outcomes.map((o) => o.slug)).toEqual(["fox-cigar"]);
    expect(fleet.failed).toBe(0);
  });

  // EACH VENDOR TAKES ITS OWN LANE LOCK, exactly as a `--vendor` run does (#157).
  // A held lock skips that vendor — no crawl_runs row, not a failure — and the
  // walk continues to the next, whose lane is its own.
  it("skips a vendor whose (vendor, mode) lane is already held, and keeps going", async () => {
    await clearRegistry();
    const foxId = await register(foxCigar, { tier: 1 });
    await register(cubanLous, { tier: 2 });

    const holder = await pool.connect();
    try {
      await holder.query("SELECT pg_advisory_lock(hashtext($1))", [`cj:crawl:${foxId}:offers`]);

      const asked: string[] = [];
      const fleet = await runFleet(pg.db, pool, {
        mode: "offers",
        runVendor: async (adapter) => {
          asked.push(adapter.slug);
          return result("succeeded");
        },
      });

      expect(asked).toEqual(["cuban-lous"]);
      expect(fleet.outcomes.map((o) => [o.slug, o.status])).toEqual([
        ["fox-cigar", "skipped"],
        ["cuban-lous", "succeeded"],
      ]);
      // A skip is the lock working, not an incident: it must not set the exit code.
      expect(fleet.failed).toBe(0);
    } finally {
      await holder.query("SELECT pg_advisory_unlock_all()");
      holder.release();
    }
  });

  // Reported, never applied: `--all-enabled` inherits the insert-if-absent rule, so
  // a row that disagrees with its adapter is named and left exactly as it stands.
  it("carries each vendor's posture drift without writing over the row", async () => {
    await clearRegistry();
    // Fox ships tier 1; this row says 4.
    const foxId = await register(foxCigar, { tier: 4 });

    const fleet = await runFleet(pg.db, pool, { mode: "offers", runVendor: async () => result("succeeded") });

    expect(fleet.outcomes[0]!.drift.map((d) => d.field)).toContain("tier");
    const row = await pg.db.select({ tier: vendors.tier }).from(vendors).where(eq(vendors.id, foxId));
    expect(row[0]!.tier).toBe(4);
  });

  // WHAT DECIDES THE EXIT CODE (OP1545). One shop that never answers must not fail
  // the whole night, however long it has failed, and must still be named; the night
  // fails only when the fleet is unwell. Each case runs the real fleet walk over
  // registered shops and reads the verdict the CLI prints and exits with.
  describe("fleet verdict", () => {
    const SHOPS = [foxCigar, smallBatchCigar, cubanLous];
    const NOW = new Date("2026-12-28T03:00:00Z");
    const TIMEOUT = "request timed out after 15000ms: https://shop.test/robots.txt";

    async function walk(failing: string[]): Promise<{ fleet: FleetResult; ids: Map<string, string> }> {
      await clearRegistry();
      const ids = new Map<string, string>();
      for (const [i, adapter] of SHOPS.entries()) ids.set(adapter.slug, await register(adapter, { tier: i + 1 }));
      const fleet = await runFleet(pg.db, pool, {
        mode: "enrich",
        runVendor: async (adapter, vendorId) => {
          const failed = failing.includes(adapter.slug);
          const [row] = await pg.db
            .insert(crawlRuns)
            .values({
              vendorId,
              kind: "enrich",
              status: failed ? "failed" : "succeeded",
              error: failed ? TIMEOUT : null,
              startedAt: new Date("2026-12-28T02:00:00Z"),
              finishedAt: new Date("2026-12-28T02:00:31Z"),
            })
            .returning({ id: crawlRuns.id });
          // As runIngest does: the row is closed failed and the run RETURNS failed.
          const run: IngestResult = { ...result(failed ? "failed" : "succeeded"), crawlRunId: row!.id };
          return failed ? { ...run, error: TIMEOUT } : run;
        },
      });
      return { fleet, ids };
    }

    // Failed `crawl_runs` for one shop, one a night, `nights` nights ending the night before NOW.
    async function seedFailingNights(vendorId: string, nights: number): Promise<void> {
      for (let d = 1; d <= nights; d++) {
        await pg.db.insert(crawlRuns).values({
          vendorId,
          kind: "enrich",
          status: "failed",
          error: TIMEOUT,
          startedAt: new Date(Date.UTC(2026, 11, 28 - d, 2, 0, 0)),
          finishedAt: new Date(Date.UTC(2026, 11, 28 - d, 2, 0, 31)),
        });
      }
    }

    it("none fail: exits 0 and reads COMPLETE", async () => {
      const { fleet } = await walk([]);
      const verdict = await assessFleet(pg.db, fleet, { now: NOW });
      expect(verdict.exitCode).toBe(0);
      expect(verdict.failures).toEqual([]);
      expect(formatFleetSummary(fleet, verdict, true, false)).toMatch(/fleet enrich COMPLETE \(exit 0\)$/);
    });

    it("one shop fails among several: exits 0, and the shop is named with its error and streak", async () => {
      // Production is 1 of 9 attempted; with three registered shops the tolerated share is widened to match.
      const { fleet } = await walk(["small-batch-cigar"]);
      const verdict = await assessFleet(pg.db, fleet, { now: NOW, maxFailedShare: 0.5 });
      expect(verdict.exitCode).toBe(0);
      expect(verdict.failures.map((f) => f.slug)).toEqual(["small-batch-cigar"]);
      expect(verdict.failures[0]!.streak?.runs).toBe(1);
      expect(verdict.failures[0]!.down).toBe(false);
      const text = formatFleetSummary(fleet, verdict, true, false);
      expect(text).toContain("failed=1");
      expect(text).toContain(`SHOP FAILED small-batch-cigar: ${TIMEOUT} (failing 1 run in a row since 2026-12-28)`);
      expect(text).not.toContain("SHOP DOWN");
      expect(text).toMatch(/fleet enrich DEGRADED \(exit 0\): 1 shop\(s\) failed: small-batch-cigar; the rest completed$/);
      // Not hidden: the failed run is still on the record.
      const failedRows = await pg.db.select().from(crawlRuns).where(eq(crawlRuns.status, "failed"));
      expect(failedRows).toHaveLength(1);
    });

    it("all shops fail: exits 1", async () => {
      const { fleet } = await walk(SHOPS.map((a) => a.slug));
      const verdict = await assessFleet(pg.db, fleet, { now: NOW });
      expect(verdict.exitCode).toBe(1);
      expect(verdict.reasons).toEqual(["every attempted shop failed (3 of 3)"]);
      expect(formatFleetSummary(fleet, verdict, true, false)).toMatch(
        /fleet enrich FAILED \(exit 1\): every attempted shop failed/,
      );
    });

    it("more than the tolerated share fails: exits 1 at the default, 0 when the share allows it", async () => {
      const { fleet } = await walk(["fox-cigar"]);
      // 1 of 3 is 33%: over the default 25%.
      expect((await assessFleet(pg.db, fleet, { now: NOW })).exitCode).toBe(1);
      expect((await assessFleet(pg.db, fleet, { now: NOW, maxFailedShare: 0.34 })).exitCode).toBe(0);
    });

    it("a skipped shop is not attempted and does not count", async () => {
      const skipped: FleetResult = {
        mode: "enrich",
        unregistered: [],
        failed: 0,
        outcomes: [
          {
            vendorId: "00000000-0000-0000-0000-000000000001",
            name: "A",
            slug: "a",
            tier: 1,
            status: "skipped",
            result: null,
            error: null,
            drift: [],
          },
        ],
      };
      expect((await assessFleet(pg.db, skipped, { now: NOW })).exitCode).toBe(0);
    });

    it("a shop that has failed for 14 days reads SHOP DOWN, and still never sets exit 1", async () => {
      const { fleet, ids } = await walk(["small-batch-cigar"]);
      const id = ids.get("small-batch-cigar")!;
      // A success a month back, then a failure every night since (tonight's is above).
      await pg.db.insert(crawlRuns).values({
        vendorId: id,
        kind: "enrich",
        status: "succeeded",
        startedAt: new Date("2026-11-27T02:00:00Z"),
        finishedAt: new Date("2026-11-27T02:05:00Z"),
      });
      await seedFailingNights(id, 20);
      const streak = await failureStreak(pg.db, id, "enrich");
      expect(streak?.runs).toBe(21);
      expect(streak?.since.toISOString()).toBe("2026-12-08T02:00:00.000Z");

      const verdict = await assessFleet(pg.db, fleet, { now: NOW, maxFailedShare: 0.5 });
      expect(verdict.exitCode).toBe(0);
      expect(verdict.reasons).toEqual([]);
      expect(verdict.failures[0]!.down).toBe(true);
      const text = formatFleetSummary(fleet, verdict, true, false);
      expect(text).toContain(`SHOP DOWN small-batch-cigar: ${TIMEOUT} (failing 21 runs in a row since 2026-12-08)`);
      expect(text).not.toContain("SHOP FAILED");
      expect(text).toMatch(/fleet enrich DEGRADED \(exit 0\)/);
      // The same streak under a longer window is still only FAILED.
      const longer = await assessFleet(pg.db, fleet, { now: NOW, maxFailedShare: 0.5, downDays: 30 });
      expect(longer.failures[0]!.down).toBe(false);
    });

    it("13 days of failures is not yet SHOP DOWN", async () => {
      const { fleet, ids } = await walk(["small-batch-cigar"]);
      await seedFailingNights(ids.get("small-batch-cigar")!, 12);
      const verdict = await assessFleet(pg.db, fleet, { now: NOW, maxFailedShare: 0.5 });
      expect(verdict.failures[0]!.streak?.runs).toBe(13);
      expect(verdict.failures[0]!.down).toBe(false);
    });

    it("a failed dry run (no crawl_runs row) still counts tonight in the streak", async () => {
      await clearRegistry();
      const id = await register(foxCigar, { tier: 1 });
      const fleet: FleetResult = {
        mode: "enrich",
        unregistered: [],
        failed: 1,
        outcomes: [
          {
            vendorId: id,
            name: foxCigar.name,
            slug: "fox-cigar",
            tier: 1,
            status: "failed",
            result: { ...result("failed"), error: "x" },
            error: "x",
            drift: [],
          },
        ],
      };
      const verdict = await assessFleet(pg.db, fleet, { now: NOW, maxFailedShare: 1 });
      expect(verdict.failures[0]!.streak).toEqual({ since: NOW, runs: 1 });
    });

    it("a success ends the streak", async () => {
      await clearRegistry();
      const id = await register(foxCigar, { tier: 1 });
      const rows = [
        ["failed", "2026-12-25"],
        ["succeeded", "2026-12-26"],
        ["failed", "2026-12-27"],
      ] as const;
      for (const [status, day] of rows) {
        await pg.db.insert(crawlRuns).values({ vendorId: id, kind: "enrich", status, startedAt: new Date(`${day}T02:00:00Z`) });
      }
      const streak = await failureStreak(pg.db, id, "enrich");
      expect(streak?.runs).toBe(1);
      expect(streak?.since.toISOString()).toBe("2026-12-27T02:00:00.000Z");
      expect(await failureStreak(pg.db, id, "offers")).toBeNull();
    });
  });
});
