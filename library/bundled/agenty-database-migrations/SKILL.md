---
name: agenty-database-migrations
description: Plan and test schema changes, data migration, indexes, backups and rollback with populated fixtures and explicit recovery boundaries.
---

# Database migration safety

Inspect the actual schema, version history, constraints, queries and data owner. Define the required schema/data change and backward-compatibility period. Use a fixture database with representative populated records, including duplicates, nulls and old-version data where applicable.

Test a migration from the supported previous version, then verify constraints, expected query results and application reads/writes. When introducing an index, compare the relevant query plan and performance on representative data; don't claim a universal gain from an empty database.

Separate application rollback from data recovery. Identify irreversible transformations, backups and restore procedures before release. Rehearse recovery with fixtures, and do not perform destructive production migrations or backups unnecessarily. Verify that permissions and sensitive data access remain correct.

Deliver exact migration revision, preconditions, test data shape, result and recovery plan. A passing empty-schema build is not evidence existing user data remains intact.
