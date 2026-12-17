# SkillSwap · Phase 8.2 review guide

Read this first. The [approved stack](../TECHNOLOGY_STACK.md), [project scope](../PROJECT_OVERVIEW.md), [ownership](../TEAM_RESPONSIBILITIES.md) and [workflow](../DEVELOPMENT_WORKFLOW.md) still apply. Three developers, 30 days, ₹0. This handover describes dev/frontend at a9c7a30. It does not authorize implementation.

| Label | How to use it |
|---|---|
| IMPLEMENTED | Behaviour visible in the current React source |
| FRONTEND ONLY | Temporary browser state, never a database record |
| PROPOSED | Candidate contract or design to review |
| PENDING APPROVAL | Team decision required before affected work |
| FUTURE | Extension point outside this delivery |

## Review together

1. Developer 1 walks through [the frontend](../../frontend/README.md), [audit](../../frontend/PHASE_8_1.md) and [model tests](../../frontend/tests/profile.test.js). Demonstrate a learner with no evidence, a renamed teaching skill and a cancelled attachment replacement. Confirm which fields each viewer sees.
2. Developer 3 walks through the [field dictionary](../database/FRONTEND_DATABASE_HANDOVER.md) and [ER diagram](../database/CORE_ER_DIAGRAM.md). A primary key gives a row its own identity. A foreign key connects it to its parent. Trace a certificate through its teaching entry and profile to its account.
3. Developer 2 walks through the [API proposal](../api/FRONTEND_BACKEND_HANDOVER.md). A DTO is the set of fields sent across the network. Compare owner and visitor DTOs. A transaction groups database changes so one failure can undo the group. Try a failed document upload before approving the save design.
4. Review [open decisions](../architecture/CORE_INTEGRATION_DECISIONS.md). Record agreement and unresolved blockers separately. Confirm sample payloads, resource ownership, migration history and who tests each boundary.

## Parallel work

| Owner | Can start now | After approval and implementation authorization |
|---|---|---|
| 1 | Review field names, empty values, audience examples and error states | Adapt request layer and navigation, load saved data, reconcile IDs and revisions, test Cancel and retry |
| 2 | Draft OpenAPI shapes, access matrix and negative test cases | Establish identity and ownership, then profile reads and writes, role-specific skills, evidence and controlled files, then public filtering and end-to-end rollback tests |
| 3 | Compare existing migrations, sketch keys and test cases | Agree Flyway order, migrate accounts and profiles, skills, evidence, then attachment metadata. Test fresh and upgrade paths with JPA |

Acceptance requires the team to explain how email stays private, why a learner can save without proof, how a public summary differs from an uploaded document and how rollback preserves old files. Do not interpret test fixtures as actual accounts, stable database IDs or granted permissions.

## FUTURE · compatibility only

Profile IDs can anchor dashboard summaries, discovery, connection requests and notifications. Canonical skills and opposing roles could support complementary matching. Authorized relationships could gate messaging and session scheduling. Sessions could later supply WebRTC classroom participants and completion events. Completed sessions could inform backend-controlled skill credits, ratings and reviews. WebSocket signaling, media infrastructure, settlement and disputes remain separate design work. No future tables, routes or algorithms are specified here.
