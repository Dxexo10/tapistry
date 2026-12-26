# Analytics, flags, and observability

Usage data is for deciding, not for filling dashboards. Define a small,
consented, anonymized taxonomy; measure what hurts (errors, startup, flow steps);
and do it without leaking PII. Privacy is part of the contract
(`seguridad-privacidad.md`).

## Event taxonomy

- Stable names `object_action` in snake_case (`project_created`,
  `filters_applied`, `checkout_failed`); document each event, when it fires, and
  its props in a project catalog.
- Typed and bounded props: pseudonymized ids, closed enums, numbers/counts;
  never emails, tokens, passwords, free text, file names, or PII.
- One event per meaningful action; avoid events per keystroke/scroll and
  duplicates from re-renders.
- Include useful, stable context: screen, navigation origin, app version,
  platform; do not include advertising identifiers without consent.
- User/anonymization ids must be consistent but reversible only if
  the user consents; rotate/delete them according to the retention policy.
- Treat all analytics data as untrusted: validate/enums and discard
  invalid data at the edge.

## Consent and privacy

- Respect **ATT** (iOS) and opt-out/consent (GDPR/regions): do not initialize
  tracking SDKs before consent; if the user declines, disable non-essential
  collection and functionality without losing core.
- Record consent state and honor changes at runtime; do not use
  dark patterns (hidden "Accept" button or pre-checked checkbox).
- Minimize: if a metric does not feed a decision, do not collect it.
- Document in the privacy policy what is collected, for what, how long it is
  retained, and how to delete it; account deletion must clear linkable
  analytics.
- The app must work without analytics; never block usage for not consenting.

## Feature flags and experiments

- A flag service/file with a **kill switch** and safe default values
  if the network fails or the flag does not exist; the app does not start broken because of a flag.
- Gradual rollout by percentage/segment/deterministic (id hash) to not break
  caches or vary between renders; evaluate once and propagate.
- Avoid UI flicker from remote flags: decide before the first relevant frame or
  with a coherent loading state.
- Experiments: one hypothesis, one primary metric, sample size, and duration
  defined; do not change the experiment midway; the option with the better metric
  wins (and not worse accessibility/performance).
- Old flags are removed when the rollout ends; do not accumulate
  `if (flag)` debt everywhere.

## Errors, crashes, and logging

- `ErrorBoundary` + crash reporting with release/version and symbols/source maps
  uploaded; navigation/action breadcrumbs **without PII**.
- Capture network/API errors in aggregate (status, endpoint, code) and
  domain errors; do not flood the dashboard with expected noise (401/offline).
- Structured logs (level, module, message) and correlation per request; do not
  log tokens, sensitive bodies, or full responses.
- Monitor crash-free sessions rates, ANR/hangs, and startup errors; alert
  with clear thresholds, not per event.
- Test the crash flow in staging (debug button in internal build) and verify
  symbols.

## Performance and product

- Key metrics: time to first useful frame, time to interactive, success of
  critical actions, network latencies p50/p95, memory usage in long flows.
- Screens/flows: onboarding funnel, step abandonment, mutation retries;
  design events to answer a concrete question.
- Dashboards: one view per goal, with the definition of each metric; avoid
  vanity metrics with no associated action.
- Performance A/B: measure on a mid/low device, not only flagship.
- Apply Pareto (80/20): instrument and prioritize the 20 % of flows/errors that
  generate 80 % of the value or abandonment (see [`leyes-ux.md`](leyes-ux.md)).
- Actionable alerts with an owner and a link to the runbook; avoid alert fatigue.

## Debug and testing

- Debug screen only in `development`/`internal` builds (not accessible in
  production); never include real/sensitive data.
- Analytics tests: asserts on the name/allowed props; a test fails if
  forbidden fields leak.
- Test consent declined/granted, offline (offline queue), flag change
  at runtime, kill switch, and an experiment assigned deterministically.
- Verify the SDK does not add startup latency (measure before/after) and that it
  survives background/cold start.

## Checklist

- [ ] Stable, bounded event catalog; no PII or secrets.
- [ ] ATT/GDPR consent before non-essential SDKs; the app works without them.
- [ ] Flags with safe default, kill switch, deterministic rollout, and no flicker.
- [ ] Crash reporting with symbols/source maps; breadcrumbs without PII; useful alerts.
- [ ] Performance/flow metrics with a definition and actionable dashboards.
- [ ] Debug screen internal only; tests prevent forbidden fields.
- [ ] Tested offline, with consent declined, with a flag change, and on cold start.
