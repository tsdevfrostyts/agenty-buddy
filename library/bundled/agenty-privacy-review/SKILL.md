---
name: agenty-privacy-review
description: Review feature data handling and access boundaries using source inspection, synthetic records and authorized defensive checks.
---

# Privacy and access review

Start with one feature rather than broad scanning. Map data from collection to display, storage, synchronization, logs, analytics, exports and deletion. For each destination identify necessary fields, audience and retention when known. Undocumented retention is an open question, not a policy to invent.

Read relevant implementation/configuration. Compare visible claims with observed behavior. For consent-gated analytics, test fresh refusal, acceptance and withdrawal in an authorized setup. Separate QA events from customer action. For private records use separate synthetic identities to confirm permitted reads and rejected unauthorized reads at the authoritative boundary. Hidden controls alone are not an access check.

Keep review scoped: use fixtures, redact sensitive identifiers and avoid probing unrelated services. Do not change permissions or publish policies during review without authorization.

Report affected flow, observed exposure or inconsistency, remediation and verification case. Describe technical evidence without claiming legal compliance or universal security.
