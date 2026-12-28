import { and, asc, desc, eq, ne } from "drizzle-orm";
import { crawlRuns, vendors, type Database, type Pool } from "@cj/db";
import { getAdapterByName } from "../adapters/index.js";
import { describeError } from "./errors.js";
import type { VendorAdapter } from "../adapters/types.js";
import type { CrawlMode, IngestResult } from "./ingest.js";
import { withVendorLaneLock } from "./run-record.js";
import {
  vendorPostureDrift,
  type VendorPostureDrift,
  type VendorPostureRow,
} from "./vendor-posture.js";

// ONE CRAWL OVER THE FLEET, IN TIER ORDER (ADR-015, closes #156).
//
// `vendors.crawl_enabled` has always read like the fleet's on/off switch and has
// never been one: the CLI took a single `--vendor`, so what actually decided
// whether a shop was crawled was whether haynes-ops carried a CronJob for it, and
// the registry flag was a label nothing consulted (#156). This module is the
// missing reader. `--all-enabled` selects the enabled rows that have an adapter
// and runs them SERIALLY in one process, so:
//
//   * TIER ORDER IS WHAT MAKES PHOTO FALLBACK WORK. `everyHigherTierLookedSql`
//     (@cj/domain) lets a tier-2 lane take an ask only once every higher-tier
//     covering vendor has looked and missed. Serial, tier-ascending execution in
//     ONE run puts tier 1's misses in the ledger before tier 2's open set is
//     selected, so a fallback happens tonight rather than tomorrow night. Under
//     the old per-vendor CronJob calendar the same clause is correct and a night
//     slower per tier — and a slipped run silently reorders authority, which is
//     the alternative ADR-015 rejects.
//   * SERIAL, NOT PARALLEL, and this is not a simplification. Politeness is
//     per-domain and the fetcher's limiter is per-instance, so two lanes in one
//     process would each believe they were the only visitor. It also removes the
//     concurrent-drain slot race the per-vendor calendar existed to avoid: two
//     drains selecting overlapping open sets is exactly what the (vendor, mode)
//     lane lock cannot prevent, because the lock is per vendor.
//
// Each vendor still gets EXACTLY what a `--vendor` run gives it — its own
// `crawl_runs` row, its own lane lock, its own fetcher with its own politeness and
// page cap, its own `--limit`. A fleet run is N ordinary runs in a row, not a new
// kind of run, and one vendor's failure is logged and the loop continues: the
// fleet's job is to reach every shop, and a broken adapter must not cost the
// others their night.

// What the fleet select reads: the id and name it needs to run a vendor, plus the
// full posture so the same drift report a `--vendor` run prints is available here
// without a second query per vendor.
export interface FleetVendorRow extends VendorPostureRow {
  id: string;
  name: string;
}

export interface FleetVendorOutcome {
  vendorId: string;
  name: string;
  slug: string;
  tier: number;
  // `skipped` is the lane lock: another process holds this vendor's (vendor, mode)
  // lock, so nothing was crawled and — exactly as in the `--vendor` path — no
  // `crawl_runs` row was written. It is not a failure and does not set the exit
  // code; a run that looked at nothing is not a run that went wrong.
  status: "succeeded" | "failed" | "skipped";
  result: IngestResult | null;
  error: string | null;
  // Reported, never applied — registration is insert-if-absent (vendor-posture.ts).
  drift: VendorPostureDrift[];
}

export interface FleetResult {
  mode: CrawlMode;
  outcomes: FleetVendorOutcome[];
  // Enabled registry rows with no adapter compiled in. NAMED rather than counted:
  // an enabled row nothing can crawl is a registry/deploy mismatch an operator has
  // to be able to act on, and a bare count says nothing about which shop is dark.
  unregistered: string[];
  failed: number;
}

// How one vendor's crawl is run. The wiring (polite fetcher, photo storage,
// `runIngest`) lives in the CLI, so this module can be driven from a test with a
// mock fetcher and stays a statement about ORDER and ISOLATION rather than about
// HTTP.
export type VendorRunner = (adapter: VendorAdapter, vendorId: string) => Promise<IngestResult>;

// The enabled fleet, in the order authority runs (ADR-015): tier ascending, then
// name, so the walk is deterministic within a tier and a re-run of the same
// registry visits the same shops in the same sequence.
//
// `crawl_enabled` is the ONLY gate. It deliberately does not filter on `kind`: a
// row is crawlable exactly when an adapter answers to its name, and what the
// adapter's modes mean is the adapter's business (ADR-013 §4 registers reviewers
// and reference sources in this same table).
export async function selectEnabledFleet(db: Database): Promise<FleetVendorRow[]> {
  return db
    .select({
      id: vendors.id,
      name: vendors.name,
      kind: vendors.kind,
      focus: vendors.focus,
      tier: vendors.tier,
      crawlEnabled: vendors.crawlEnabled,
      displayEnabled: vendors.displayEnabled,
      approvalStatus: vendors.approvalStatus,
      purchaseLinkout: vendors.purchaseLinkout,
    })
    .from(vendors)
    .where(eq(vendors.crawlEnabled, true))
    .orderBy(asc(vendors.tier), asc(vendors.name));
}

// Walk the enabled fleet serially, one vendor at a time, in tier order.
//
// A vendor's failure is CAUGHT here and recorded, never rethrown: `runIngest`
// already closes its own `crawl_runs` row as `failed` for anything it can see, and
// what reaches this catch is the layer below that — a lane lock that could not be
// taken from the pool, an adapter that threw before the run row existed. Either
// way the next vendor still gets its night, and `failed` carries the whole fleet's
// verdict to the exit code.
export async function runFleet(
  db: Database,
  pool: Pool,
  input: {
    mode: CrawlMode;
    runVendor: VendorRunner;
    // Called as each vendor finishes, so a long nightly walk reports as it goes
    // rather than only at the end.
    onVendor?: (outcome: FleetVendorOutcome, adapter: VendorAdapter) => void;
    onUnregistered?: (name: string) => void;
  },
): Promise<FleetResult> {
  const rows = await selectEnabledFleet(db);
  const outcomes: FleetVendorOutcome[] = [];
  const unregistered: string[] = [];

  for (const row of rows) {
    const adapter = getAdapterByName(row.name);
    if (!adapter) {
      unregistered.push(row.name);
      input.onUnregistered?.(row.name);
      continue;
    }

    const base = {
      vendorId: row.id,
      name: row.name,
      slug: adapter.slug,
      tier: row.tier,
      drift: vendorPostureDrift(row, adapter),
    };

    let outcome: FleetVendorOutcome;
    try {
      const lane = await withVendorLaneLock(pool, row.id, input.mode, () =>
        input.runVendor(adapter, row.id),
      );
      outcome = lane.acquired
        ? {
            ...base,
            status: lane.value.status,
            result: lane.value,
            error: lane.value.error ?? null,
          }
        : { ...base, status: "skipped", result: null, error: null };
    } catch (error) {
      outcome = { ...base, status: "failed", result: null, error: describeError(error) };
    }

    outcomes.push(outcome);
    input.onVendor?.(outcome, adapter);
  }

  return {
    mode: input.mode,
    outcomes,
    unregistered,
    failed: outcomes.filter((o) => o.status === "failed").length,
  };
}

// WHEN ONE SHOP'S FAILURE FAILS THE NIGHT (OP1545).
//
// `failed > 0` used to be the whole verdict, so one shop that never answered
// (montefortuna, from late November 2026: two 15 s timeouts, 31 s, `pages=0`)
// failed the Job every night and, through `backoffLimit`, re-ran the whole
// fleet's walk, while the other eight shops succeeded. A page that is always on
// stops meaning anything, and would hide the night all nine shops fail.
//
// The shop is NOT hidden: its failure is still its own `crawl_runs` row
// (`status = failed`, with `error`), still a `status=failed` block in the log, and
// is now named again in a verdict line with how long it has been failing. What
// changes is only the exit code, which is 1 when the fleet itself is unwell:
//
//   * every shop that was attempted failed (an outage on our side: egress, DB);
//   * more than FLEET_MAX_FAILED_SHARE of the attempted shops failed;
//   * a shop has failed on every run for PERSISTENT_FAILURE_DAYS or longer, so a
//     lone broken shop is tolerated for a fortnight and then pages again.
//
// A `skipped` shop (lane lock held elsewhere) is not attempted and counts for
// nothing, as before.
export const FLEET_MAX_FAILED_SHARE = 0.25;
export const PERSISTENT_FAILURE_DAYS = 14;
// Only the last runs matter; a bound keeps the read cheap on a long-lived table.
const STREAK_SCAN_LIMIT = 400;

export interface FailureStreak {
  // Start of the oldest failed run since the shop's last success (or ever).
  since: Date;
  // Failed runs in a row, newest backwards, ended by a success or the scan limit.
  runs: number;
}

// The shop's current run of consecutive failed `crawl_runs` for one mode. A
// `running` row is skipped: the next start's sweep closes it as failed (#155) and
// it says nothing about the outcome yet.
export async function failureStreak(
  db: Database,
  vendorId: string,
  mode: CrawlMode,
): Promise<FailureStreak | null> {
  const rows = await db
    .select({ status: crawlRuns.status, startedAt: crawlRuns.startedAt })
    .from(crawlRuns)
    .where(
      and(
        eq(crawlRuns.vendorId, vendorId),
        eq(crawlRuns.kind, mode),
        ne(crawlRuns.status, "running"),
      ),
    )
    .orderBy(desc(crawlRuns.startedAt))
    .limit(STREAK_SCAN_LIMIT);
  let runs = 0;
  let since: Date | null = null;
  for (const row of rows) {
    if (row.status !== "failed") break;
    runs += 1;
    since = row.startedAt;
  }
  return since ? { since, runs } : null;
}

export interface FleetFailure {
  slug: string;
  name: string;
  error: string | null;
  streak: FailureStreak | null;
  persistent: boolean;
}

export interface FleetVerdict {
  // What the process exits with: 1 makes the Job, and so the alert, fail.
  exitCode: 0 | 1;
  failures: FleetFailure[];
  // Why the exit code is 1, one sentence each. Empty when it is 0.
  reasons: string[];
}

export async function assessFleet(
  db: Database,
  result: FleetResult,
  options: { now?: Date; maxFailedShare?: number; persistentDays?: number } = {},
): Promise<FleetVerdict> {
  const now = options.now ?? new Date();
  const maxShare = options.maxFailedShare ?? FLEET_MAX_FAILED_SHARE;
  const persistentMs = (options.persistentDays ?? PERSISTENT_FAILURE_DAYS) * 24 * 60 * 60 * 1000;

  const failures: FleetFailure[] = [];
  for (const outcome of result.outcomes) {
    if (outcome.status !== "failed") continue;
    let streak: FailureStreak | null = null;
    try {
      streak = await failureStreak(db, outcome.vendorId, result.mode);
    } catch {
      // A history read that fails must not turn a verdict into a crash; the shop
      // is still named, only without its duration.
    }
    // An outcome with no `crawl_runs` row (it threw before one was opened, or a
    // dry run wrote none) is not in the history yet, so this night is added.
    if (outcome.result?.crawlRunId == null)
      streak = { since: streak?.since ?? now, runs: (streak?.runs ?? 0) + 1 };
    const persistent =
      streak !== null && streak.runs >= 2 && now.getTime() - streak.since.getTime() >= persistentMs;
    failures.push({
      slug: outcome.slug,
      name: outcome.name,
      error: outcome.error,
      streak,
      persistent,
    });
  }

  const attempted = result.outcomes.filter((o) => o.status !== "skipped").length;
  const failed = failures.length;
  const reasons: string[] = [];
  if (failed > 0 && failed === attempted) {
    reasons.push(`every attempted shop failed (${failed} of ${attempted})`);
  } else if (attempted > 0 && failed / attempted > maxShare) {
    reasons.push(
      `${failed} of ${attempted} shops failed, over the ${Math.round(maxShare * 100)}% the fleet tolerates`,
    );
  }
  for (const f of failures) {
    if (f.persistent && f.streak) {
      reasons.push(
        `${f.slug} has failed ${f.streak.runs} runs in a row since ${f.streak.since.toISOString().slice(0, 10)}` +
          ` (limit ${options.persistentDays ?? PERSISTENT_FAILURE_DAYS} days)`,
      );
    }
  }
  return { exitCode: reasons.length > 0 ? 1 : 0, failures, reasons };
}

// The fleet roll-up printed after the last vendor's own summary. One line per
// vendor in the order they ran, so the tier ordering is legible in the log, then
// the totals an operator (and the alerting on the Job) reads first.
//
// `skipped` is kept out of `failed` deliberately: it means another process held
// that vendor's lane lock, which is the lock doing its job, not an incident.
export function formatFleetSummary(
  result: FleetResult,
  verdict: FleetVerdict,
  photosEnabled: boolean,
  dryRun: boolean,
): string {
  const succeeded = result.outcomes.filter((o) => o.status === "succeeded").length;
  const skipped = result.outcomes.filter((o) => o.status === "skipped").length;
  const lines = [
    `fleet ${result.mode}  vendors=${result.outcomes.length} succeeded=${succeeded} ` +
      `failed=${result.failed} skipped=${skipped}` +
      `${photosEnabled ? "" : "  [photos disabled]"}${dryRun ? "  [dry run]" : ""}`,
  ];
  for (const outcome of result.outcomes) {
    lines.push(
      `  tier ${outcome.tier}  ${outcome.slug}  ${outcome.status}` +
        (outcome.error ? `  ${outcome.error}` : ""),
    );
  }
  for (const name of result.unregistered) {
    // An enabled row nothing can crawl: a registry/deploy mismatch, named so it can
    // be acted on rather than counted so it can be ignored.
    lines.push(`  no adapter for enabled vendor "${name}" — skipped`);
  }
  // The verdict, last and greppable. A shop that failed is named here even when
  // the night as a whole is not failed (OP1545): that is the line to read, and to
  // alert on, instead of the Job's exit code.
  for (const f of verdict.failures) {
    const streak = f.streak
      ? `failing ${f.streak.runs} run${f.streak.runs === 1 ? "" : "s"} in a row since ${f.streak.since.toISOString().slice(0, 10)}`
      : "streak unknown";
    lines.push(`  SHOP FAILED ${f.slug}: ${f.error ?? "unknown"} (${streak})`);
  }
  if (verdict.exitCode === 1) {
    lines.push(`fleet ${result.mode} FAILED (exit 1): ${verdict.reasons.join("; ")}`);
  } else if (verdict.failures.length > 0) {
    lines.push(
      `fleet ${result.mode} DEGRADED (exit 0): ${verdict.failures.length} shop(s) failed: ` +
        `${verdict.failures.map((f) => f.slug).join(", ")}; the rest completed`,
    );
  } else {
    lines.push(`fleet ${result.mode} COMPLETE (exit 0)`);
  }
  return lines.join("\n");
}
