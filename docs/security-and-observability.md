# Security and Observability

Lightweight threat model for a small multi-tenant app whose primary client is
an LLM. The MCP adapter never treats the model as an authorization authority.

## Threats and mitigations

| Threat | Mitigation |
|---|---|
| Model-supplied identity / mass assignment | No tool or API accepts a user reference; principal derives from token/session only (ADR-004); a `userId` in any payload is rejected as unknown input. Updates use explicit change operations (no generic patch); ownership checked per mutation. Provenance `client` is taken from the OAuth client record, never from arguments. |
| Cross-user reads (BOLA) | Every query scoped by owner id; visibility flag checked on public paths; authz tests cover cross-user + both visibility states (PRD NFR). |
| Prompt injection via stored content | Journal text and catalog fields returned to LLMs are data the *user* (or a crawl) wrote. Tool results carry no instructions; crawled text is normalized fields, not raw HTML. Residual risk accepted: a user can only injection-attack their own journal until journals are shared. |
| Stored XSS in journal prose | Prose rendered as escaped text/sanitized markdown; no raw HTML from any journal or catalog field, especially on public pages. |
| SSO account takeover via email match | Account linking is explicit-only (ADR-010): `disableImplicitLinking` removes linking from the sign-in path, so an identity attaches only via `/api/auth/link-social`, which requires a live session for that exact account. `requireLocalEmailVerified` and `allowDifferentEmails` keep their safe defaults — this Authentik asserts `email_verified: false` for every identity, so a matching email proves nothing. OIDC can never create a user (`disableSignUp`). Residual: an owner-controlled IdP is trusted for exclusivity, but exploiting that needs an Authentik account **and** a cigar-journal session for the victim. |
| Privilege escalation via invite | `invites` has no role column, so there is no input to tamper with; redemption never writes `users.role`; the auth create-hook returns a hard `role: "user"` and the Better Auth field is `input: false`. The only writer of `admin` is the env-driven session-create hook, which no invite can reach. |
| Invite link theft / replay | SHA-256 hash stored, never the raw token (as with `photo_upload_tokens`); bound to one address; single use enforced by an atomic conditional UPDATE; 7-day expiry. Unknown/expired/spent/revoked collapse to one message — no probing oracle. Residual: the token rides the URL path, so it reaches access logs and `Referer` — same accepted trade-off as `/u/<token>`. |
| Photo drop link theft (ADR-014) | The one deliberately multi-use link. SHA-256 hash stored, never the raw token; 256-bit token is the whole authorization (no session); bounded by a 48-hour expiry and the same twelve-photo cap as a smoke; the page and its API reveal only the drop's own photos and never the owner, and an unknown token collapses to one 410 with no oracle. Reopening no longer retires the link: since issue #316 a drop holds a bounded SET of live hashes (`PHOTO_DROP_TOKENS_MAX` = 5, oldest pruned first), because rotation cut off the page the user had open while the relayed link stayed in the chat transcript anyway. A leaked link therefore dies with the drop — at expiry, at the sweep, or when five further opens on the same drop have pruned it — and not before. A thief can add or remove photos in that window — the page shows the user what is there, and nothing attaches to the journal until the owner's own `save_smoke` names the drop. Residual: the token rides the URL path (access logs, `Referer`), as with `/u/<token>`. |
| Lockout via a broken SSO config | The OIDC plugin is constructed only when all three env vars are present and the discovery URL parses, and `accountIssuer` is set explicitly so an IdP outage cannot throw out of plugin init. Local email+password sign-in is never gated on any of it; a test pins that fallback. |
| OAuth token leakage / replay | Short-lived audience-bound access tokens (RFC 8707); PKCE + state; revocation via connector disconnect and a connected-apps page; tokens never logged. |
| Long-lived service-token leakage (ADR-011) | The one exception to short lifetimes: an operator-minted token for a browserless client lives up to a year — 90 days if it carries `curation:*` — or, with `--no-expiry`, until it is revoked (owner override 2026-09-19, for both kinds; `expires_at` NULL, CHECKed to have no refresh family). That trades away the forced rotation which bounded an undetected theft, knowingly: each expiry cost a manual re-mint and a consumer restart. Compensating controls — a mintable-scope allowlist and those TTL ceilings enforced in the mint (`curation:*` sits outside the default allowlist and is admitted only by an explicit `--allow-curation` flag for an admin subject, checked at mint time and recorded on the audit row — owner override 2026-08-30; `offline_access` is refused unconditionally; `--no-expiry` and `--ttl-days` are mutually exclusive and the choice is named in the plan, the report and the audit row), the same RFC 8707 audience binding, one client per consumer, **revocation rather than expiry as the kill switch** — per-request validation with no cache, so a revoke bites on the next call — and every mint/revoke audited under a per-run id. Per-consumer attribution is what makes a leak separable rather than merely revocable, so the write side carries it too: every audit row the application writes — curation, journal, inventory, photos, settings — stamps the `client_id` of the credential that drove it (migration 0024, one shared `auditActor` helper with a source-scanning drift test), server-derived from the token row, so a stolen token walking the triage queue or writing the subject's journal is distinguishable afterwards from the owner's own session and from the daily lane's work. Delivery is the control that keeps it out of a log sink: the mint refuses to run unless stdout is an interactive terminal, so it exists only on an operator's `kubectl exec -it` stream and never in a container log or Loki. Residual risk: a thief using the lane's *own* token is still indistinguishable from the lane (bearer credentials cannot separate holders — that is what revoke-and-re-mint is for); the credential-less surfaces (crawler approval sync, the operator CLI's own mint/revoke rows, invite redemption) record null by design, so null on an audit row means "unknown", never "the console"; and no refresh-rotation heartbeat would reveal theft, so a dated token's expiry is watched by the daily credential-expiry CronJob and a no-expiry one has no deadline that would end it on its own. |
| Over-permissioned tools / scope leakage | Six tools, three scopes; no delete via MCP; catalog writes only as a side effect of `save_smoke`; responses are scope-bounded — catalog tools omit personal fields without `journal:read`. |
| Duplicate/replayed writes | Envelope on every mutation: unique-constrained keys with request fingerprints, same-transaction; conflicting key reuse rejected (flow 004). |
| SQL injection | Drizzle parameterized queries only; no string-built SQL (raw migrations are static files). |
| CSRF / session fixation (web) | Better Auth defaults: same-site cookies, CSRF protection on auth routes. |
| Crawler abuse surface | Adapters fetch only configured vendor domains (no user-supplied URLs → no SSRF path); rate-limited; robots-respecting. |
| MCP session exhaustion | Each session holds a transport and its own MCP server in the pod's memory. Until issue #339 only a client's DELETE ended one, and most clients never send it, so memory grew until a restart. A once-a-minute sweep now closes any session with no request in flight and none for 30 minutes, and opening one needs a valid bearer token. A request whose client hangs up before it is handled is dropped rather than counted, so it cannot pin a session. Residual: a client that keeps its event stream open, or keeps calling, keeps its session, so the set is bounded by live connections and recent use, not by history; nothing caps how many sessions one client opens within the idle window. |
| MCP session id reuse | A session is not bound to the principal that opened it, but identity never comes from the session: every request carries its own bearer token, and each tool derives the principal from it. Another user's session id therefore reads and writes nothing; with a valid token of their own, a holder can only keep that session alive or end it, and its owner then re-initializes. Session ids appear in the server's logs, not in any response to another user. |
| Secrets / private data in logs | No journal prose, tokens, or credentials in logs; ExternalSecrets for config; log fields are ids + codes. |

## Observability

- **Correlation:** one id minted at the MCP request (or web request), carried
  through application command, audit row, and DB error logs —
  `MCP request → command → transaction` is one grep.
- **Metrics (Prometheus):** per-tool call count/latency/error-code counts,
  save failures, idempotency replays, cigar-resolution outcomes
  (single/multiple/none), OAuth failures, crawler run results + freshness
  per vendor, match-queue depth.
- **Logs (Loki):** structured; tool name + error code + correlation id, never
  payload prose. Auth events logged at grant/revoke.
- **Photo intake — shapes, never values (2026-08-30).** The photo tools
  (`add_smoke_photo` and, since ADR-014, `open_photo_drop`) emit `photo_intake`
  (per call, from the handler, `tool` naming which) and `photo_intake_request` (per
  `/mcp` POST, from the HTTP layer after bearer auth) so a failed attachment is
  diagnosable: *nothing delivered* / *delivered without a usable URL, and these are
  the keys it carried* / *URL present but unfetchable* / *success*. The rule that
  makes this safe: a host file handle's `download_url` is a **short-lived signed
  credential** — its path and query *are* the credential — so **no value from a
  file handle is ever logged**. The record carries key NAMES, the JSON type of each
  value, and a per-key "is a non-empty string" flag, nothing else; key names are
  capped at 20 per record and truncated to 64 characters so a hostile handle keyed
  by an identifier cannot smuggle data in or grow the line without bound. There are
  exactly **four** deliberate exceptions, all bounded: `fetch.host` (hostname only,
  never path/query/fragment), because it is the only way to tell an egress block
  from an upstream 403 and a hostname is not the credential; and
  `fetch.declaredType`, the handle's `mime_type` or the response's content-type,
  **truncated to 64 characters** — it is host- and model-writable, so it is capped
  like a key name, and without it the magic-byte `sniffedType` has nothing to be
  compared against. Since 2026-09-07 there are **two more**, both on
  `photo_intake_request` and both bounded to 64 characters: `client.id`, the
  resolved OAuth client, and `client.userAgent`, the value of the
  `openai/userAgent` request-`_meta` key. Two ChatGPT surfaces reach this endpoint
  under the same OAuth client with different forwarding behaviour — one has never
  forwarded a file, the other does — and without the user-agent value the records
  are indistinguishable, so "which surface drops the file?" is unanswerable. No
  other `_meta` value is ever logged. `photo_intake_request` sits **after** auth on
  purpose — before it, an unauthenticated caller could write arbitrary key names
  into Loki — and is wrapped in try/catch so a diagnostic can never become an
  outage. Its `paramKeys` field describes `params` itself, not only the two places
  the server reads, so a host that puts the file somewhere unexpected is visible
  rather than silent.
- **Photo drop uploads — one line per attempt (2026-09-07).** The drop's upload
  endpoint (`POST /api/photo-drops/<token>`, ADR-014) emits one `[web]
  photo_drop_upload` record per request, staged or rejected: `correlationId`,
  `photoDropId`, `photoId`, `outcome` (`staged` or `rejected:<code>`), `status`,
  `bytes`, `width`, `height`, `mime`, `ua` (User-Agent, truncated to 64), `ms`. The
  link had **no logging at all**: a mint whose photo never landed and one whose
  photo landed fine produced the same silence. `photoDropId` is the join to the
  `open_photo_drop` that minted the link (which now carries it on `tool_called`),
  and `correlationId` — minted per request and passed into `stagePhotoByToken` — is
  the join to the audit row the upload writes. The token is never logged, in any
  form: it is the whole authorization, so an unknown or expired one records a null
  `photoDropId` rather than a hash.
- **No request fails without a record.** `express.json()` guards `/mcp` with an
  explicit **100KB** body limit — deliberately small, because the body is buffered
  *before* bearer auth and the limit is therefore an unauthenticated memory budget
  (this is why inline base64 photo delivery was removed rather than accommodated:
  it would have meant a ~27MB pre-auth allocation per POST). A body the parser
  refuses never reaches auth, the intake probe or the MCP SDK, so it emits
  `request_rejected` (`path`, parser error `reason`, `status`, `contentLength` —
  nothing from the unparsed body) and answers with a JSON-RPC error envelope.
- **MCP sessions (2026-09-23, issue #339).** `session_initialized` and
  `session_closed` carry `live`, the session count after the change, and
  `session_closed` carries `reason`: `client` (its DELETE), `idle` (the sweep),
  or `shutdown`. `shutdown` is best effort: it fires when the HTTP server
  closes, which waits for open event streams, so the 3-second forced exit on
  SIGTERM usually ends the process first. The sweep emits `session_sweep`
  every minute with `live`, `connected` (sessions with a request in flight, in
  practice an open event stream) and `expired`, so the count is a time series
  in Loki and a missing line means the sweep has stopped. A request whose
  `Mcp-Session-Id` names no live session emits `session_not_found` (`method`,
  and the id bounded like every correlation handle) before its 404; it runs
  after bearer auth, so only an authenticated caller can write one. `startup`
  records the configured `sessionIdleTimeoutMs`.
- **Probes:** `/api/health` (process-only, house pattern) for k8s; Gatus for
  the web origin and `/mcp` reachability; crawler CronJobs alert on repeated
  failure, not single misses. A fleet run exits 1 only when the fleet is unwell;
  one failing shop exits 0 and is named by a `SHOP FAILED` log line (`SHOP DOWN`
  after 14 days)
  (`.agents/reference/vendor-sources.md`, "When a fleet run exits 1").
- **Credential expiry:** long-lived OAuth access tokens (lead 7 days) and
  `RELEASE_PLEASE_TOKEN` (lead 14 days) are counted down daily from haynes-ops
  (`kubernetes/main/apps/frontend/cigar-journal/app/credential-expiry-cronjob.yaml`).
  Both expiries are read from their source of truth — `oauth_access_token` and
  GitHub's token-expiration response header — never from a copied constant. The
  job's terminal failure pages via `severity=critical`. The OAuth half currently
  names one client id; haynes-ops#2681 re-points it at every live token whose
  lifetime exceeds 24h, so it follows an ADR-011 re-mint under a new client
  instead of watching a retired one. Since the 2026-09-19 amendment a service
  token may have a NULL `expires_at` — valid until revoked — which its SQL must
  select and report as `no-expiry` rather than drop: `expires_at > now()` and any
  lifetime arithmetic silently discard a NULL, and a monitor that drops the only
  live credential both stops watching it and reports the absence the job exists
  to page on.
- **Diagnosable by design:** every failure class in the PRD (connection,
  auth, validation, save, resolution) is distinguishable from metrics + one
  log line without reading journal content.
