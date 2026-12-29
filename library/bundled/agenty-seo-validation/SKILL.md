---
name: agenty-seo-validation
description: Validate public web search readiness, canonical routing, sitemap, robots, favicon and social metadata using actual deployed responses.
---

# Search discovery and metadata validation

Define the hostname, canonical route set, intended indexable pages and environment. Treat preview access restrictions separately from search indexing directives. Inspect the actual response and initial HTML, not a screenshot or source-only assumption.

For representative routes check status, redirect destination, canonical, descriptive title, usable headings, metadata and internal links. Validate sitemap URLs and robots rules against the intended environment; real locales should have reciprocal hreflang when used. Confirm the favicon and other critical assets return supported content types and bytes rather than HTML fallbacks.

Compare changed routes with old paths and verify redirect chains do not create loops. Distinguish eligibility from confirmed index inclusion; an inspection report may lag deployment. Do not promise search rankings or submit repeated index requests without a reason.

Report URL, observed response, issue, evidence of correction and remaining search-engine processing. Keep changes limited to the user's permitted environment.
