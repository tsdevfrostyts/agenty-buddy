---
name: agenty-api-contract
description: Design, test or review API and bot integrations with versioned contracts, authentication boundaries, retries and failure-handling fixtures.
---

# API contract and integration review

Locate the caller, endpoint, data owner, required authentication, documented request/response shape and existing version. Describe the intended success response and one realistic rejected request. Avoid introducing a different API client unless it addresses a real need.

Validate untrusted inputs and authorization at the resource boundary. Exercise missing/invalid credentials, forbidden identity, invalid input and expired session using sandbox fixtures. Redact tokens and protected records from request logs.

For mutations, decide if idempotency is required. Verify duplicate delivery, retry and timeouts do not create duplicate records. Respect service rate limits; distinguish retryable failures from invalid requests. For webhooks, verify signatures through the authoritative integration, test replay and use synthetic events.

Record API version and compatibility impact, test evidence and how the caller can recover. Do not send actual customer requests or invoke privileged endpoints merely to demonstrate functionality.
