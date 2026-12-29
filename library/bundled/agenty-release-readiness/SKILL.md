---
name: agenty-release-readiness
description: Prepare and verify an authorized software release, artifact identity, contents, environment separation and realistic recovery.
---

# Release readiness and recovery

Build a release record: exact revision, version, destination, audience, intended files, verification method and recovery option. Inspect real deployment configuration. A branch name does not prove what is served, active credentials or preview privacy.

Inspect the built artifact, not just source. For a ZIP, list entries and verify extraction in an empty fixture. For a CLI, install the packed artifact in an isolated directory and run a useful command. Check required documentation/assets and absence of local configuration, credentials and development-only data. Record checksums when recipients need verification.

For migrations, distinguish code rollback from data recovery. Identify last compatible version and rehearse recovery with fixtures; do not perform production rollback or destructive migration merely to test the plan.

Publish only the approved candidate to the approved destination. Retrieve the real artifact or route, confirm its identity and behavior, and distinguish registry, preview and production status. When verification fails, describe what users can access and the next safe recovery action. Do not silently replace released assets.
