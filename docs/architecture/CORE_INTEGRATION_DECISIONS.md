# Core integration decisions · PENDING APPROVAL

No row is approved. Numbers refer to Developer 1 (frontend), 2 (backend) and 3 (database). Blocks describe the specific work that must wait, in database / backend order. Drafting and reviewing options can proceed. Use the [existing register](../ARCHITECTURE_DECISIONS.md) for approved decisions with date, approver, rationale and consequences.

| ID | Question | Options | PROPOSED direction and reason | Owners | Impact | Blocks DB / backend |
|---|---|---|---|---|---|---|
| D01 | Authentication and Firebase | Local verifier or external identity | Compare cost, recovery and verification before provider choice. Keep Firebase unassigned | 1,2,3 | Credential model and sessions | Auth columns / login |
| D02 | Account and profile identity | Shared PK or separate IDs | Separate UUIDs with unique account FK allow delayed onboarding. Map client IDs | 1,2,3 | Routes and ownership | Keys / DTOs |
| D03 | Profile and login constraints | Name alone or expanded checklist, optional or unique username | Keep name only on profile, account email separate. Agree lengths, password and email policy to avoid new barriers | 1,2,3 | Nulls and validation | Final constraints / validation |
| D04 | Skill catalogue | Owner labels or canonical FK | Start normalized per role to meet deadline, retain migration path | 1,2,3 | Uniqueness and search | Skill index / deduplication |
| D05 | Aliases | Manual mapping or automated inference | Curate JS and JavaScript later to avoid false matches | 1,2,3 | Canonical migration | Future only / future only |
| D06 | Teaching eligibility | Evidence alone or additional review and profile rules | Require qualifying proof and explicit backend policy before teaching. Keep named drafts and learner access | 1,2,3 | Eligibility state and proficiency | Status only / authorization |
| D07 | Verification | Syntax, human review or external checks | Label syntax as completeness only. Define reviewer rights before any verified claim | 1,2,3 | Audit needs | Review history / verification |
| D08 | Public evidence | Optional, required summary or required document | Keep documents private. Discuss consented redacted summary per teaching skill so learners can assess work | 1,2,3 | Transparency versus exposure | Publication metadata / teacher listing |
| D09 | Visibility | Public access, students or narrower relationship scope | Apply most restrictive profile and item rule. Deny unset or unresolved connections. Protect IDs and links | 1,2,3 | Audience semantics | Policy constraints / public reads |
| D10 | Reassessment | Normalized snapshot, revision history or permanent invalidation | Retain snapshot and require explicit reassessment on mismatch. Decide rename-back behaviour | 1,2,3 | Evidence validity | Snapshot fields / update logic |
| D11 | File storage and limits | Local, database or object store | Prototype private local storage only after approval. Confirm capacity, MIME, counts and download policy at ₹0 | 2,3,1 | Binary handling | Metadata / uploads |
| D12 | Attachment retention | Immediate purge or grace period | Restrict access immediately, agree purge and backup expiry before cleanup | 2,3 | Orphan management | Retention fields / purge |
| D13 | Deletion policy | Cascade, restrict or soft delete | Restrict until explicit child and account lifecycle agreed to prevent silent loss | 2,3,1 | FK actions and recovery | FK actions / deletion |
| D14 | Availability | Text or recurring time slots | Keep separate teaching and learning text until scheduling needs structured zones | 1,2,3 | Time representation | Final types / scheduling |
| D15 | Transaction boundaries | One aggregate or independent saves | Aggregate with revision guard preserves Cancel and avoids partial saves. Review payload limits | 1,2,3 | Conflict and upload handling | Revision / save contract |
| D16 | Evidence layout | Single, separate or parent and detail tables | One shared table for four small shapes. Agree category rules and one file limit | 2,3,1 | JPA mapping and integrity | Evidence tables / validation |
| D17 | Migration ownership and location | Repository locations and execution options to reconcile | Review existing branch work and agree Flyway runner, naming and next versions first | 2,3 | Deployment compatibility | Migration execution / startup |
| D18 | Hosting and real time | Local pilot or reviewed free deployment, signaling and TURN options | Defer provider and protocol until capacity and costs are known | 1,2,3 | Availability and media | No core block / deployment |
| D19 | Credit settlement and disputes | Rules still open | Keep transactions under backend control and agree session outcomes before design | 1,2,3 | Ledger integrity | Future only / future only |

## Coordination

Start with D01–04, D15–17. Compare the [inventory](../database/FRONTEND_DATABASE_HANDOVER.md), [ER diagram](../database/CORE_ER_DIAGRAM.md) and [API](../api/FRONTEND_BACKEND_HANDOVER.md) against work on each developer's branch. Resolve D06–13 before exposing files or teaching functionality. Record product and privacy decisions with the team, update affected examples and agree tests before any dependent implementation. Follow the [guide](../planning/DEVELOPER_HANDOVER_GUIDE.md).
