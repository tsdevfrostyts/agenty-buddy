---
name: agenty-debugging-evidence
description: Turn a reported software defect into a reproducible case, discriminating diagnosis and narrowly verified repair.
---

# Debugging with evidence

Translate a report into repeatable steps: starting revision, configuration, input, action, expected and observed outcome. Record frequency. If the issue appears on first visit, retain a cold-start case; warm cache tests change the experiment.

Trace the affected value across boundaries. For a stale label, compare the saved value, API response, client state and rendered text. Stop at the first disagreement rather than changing the final component. For each plausible cause, identify an observation that distinguishes it from alternatives. Change one variable at a time.

Use the smallest reproduction without touching real accounts or durable user data. When intermittent, distinguish confirmed symptom from suspected cause and identify missing evidence. Do not reset users' caches or discard unrelated work merely to obtain a clean baseline.

After repair, rerun the original case, nearby success and plausible failure. Report triggering condition, confirmed cause, changed component and regression evidence. A passing build is not proof the defect disappeared.
