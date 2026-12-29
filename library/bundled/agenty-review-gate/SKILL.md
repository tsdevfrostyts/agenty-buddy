---
name: agenty-review-gate
description: Perform evidence-based independent review of a candidate commit or artifact against user requirements, regressions, risk and product usability.
---

# Independent review and acceptance

Identify the exact candidate, baseline and acceptance criteria. Read the author's claims as pointers, not proof. Inspect the changed sources and representative rendered or runtime behavior, including an edge case that could reveal an unintended regression.

Assess behavior, compatibility, data access, user experience, performance implications and scope. Check test results and reproduce important findings using fixtures. Categorize observed defects by impact and likelihood; separate hypotheses from verified failures. Report the reproduction sequence and affected path.

Do not modify the candidate during a read-only review or approve publication merely because tests pass. Where evidence is missing, describe the specific test needed. If the candidate changes after review, recheck the affected findings and revision.

Deliver compact findings, accepted checks, limitations and whether a true independent reviewer was available. A self-review may be useful but should never be presented as independent evidence.
