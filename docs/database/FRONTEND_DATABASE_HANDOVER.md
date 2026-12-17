# Developer 3 · Frontend data and PostgreSQL handover

Snapshot `a9c7a30` on dev/frontend. Read the [guide](../planning/DEVELOPER_HANDOVER_GUIDE.md), [diagram](CORE_ER_DIAGRAM.md), [contract](../api/FRONTEND_BACKEND_HANDOVER.md) and [pending decisions](../architecture/CORE_INTEGRATION_DECISIONS.md) together.

## IMPLEMENTED · 51 scoped property mappings

Count each property once per shape, sharing login/registration inputs and file metadata. Repeated names across records count separately. Collections and transient keys count, individual array entries and component state do not. Unmarked JS types are strings. Blank means empty string. Absent means undefined until set. Free means no field-specific validation. Editor defaults use the empty shape. Development overlays fictional values such as Avery Reed, a bio, Illustration and Web design. All database names, types and server checks are PROPOSED. A column means retain the value or relationship after approval. File rows point to the parent link, never a serialized File. Decision IDs are PENDING APPROVAL.

### Registration + login

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `email` | [AccountForm.jsx L9](../../frontend/src/features/AccountForm.jsx#L9) | required · blank | student@example.org | Trim, one @ and dotted domain | accounts.email text | Validate and normalize per identity policy | D01 |
| `password` | [AccountForm.jsx L9](../../frontend/src/features/AccountForm.jsx#L9) | required · blank | <redacted> | Truthy at login, registration minimum 8 | FRONTEND ONLY | Never persist input, use agreed verifier | D01 |
| `fullName` | [AccountForm.jsx L9](../../frontend/src/features/AccountForm.jsx#L9) | required · blank | Nia Das | Registration only, trimmed nonblank | profiles.full_name text | Seed once, require nonblank | D03 |
| `confirmPassword` | [AccountForm.jsx L9](../../frontend/src/features/AccountForm.jsx#L9) | required · blank | <redacted> | Registration only, exact nonempty match | FRONTEND ONLY | Keep in UI, reject in payload | D01 |

### Account display

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `id` | [profiles.js L2](../../frontend/src/mocks/profiles.js#L2) | fixture · absent | account-demo | Fixture only, absent in production | accounts.id uuid | Generate server side | D02 |
| `email` | [profiles.js L2](../../frontend/src/mocks/profiles.js#L2) | optional · blank | student@example.org | Read only in editor | accounts.email text | Read from account only | D01 |

### Profile

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `id` | [profiles.js L27](../../frontend/src/mocks/profiles.js#L27) | fixture · absent | profile-demo | Fixture or public route lookup | profiles.id uuid | Generate, resolve owner | D02 |
| `fullName` | [profiles.js L5](../../frontend/src/mocks/profiles.js#L5) | required · blank | Nia Das | Nonblank after trim | profiles.full_name text | Nonblank | D03 |
| `username` | [profiles.js L6](../../frontend/src/mocks/profiles.js#L6) | optional · blank | nia | Free | profiles.username text | Agree format and uniqueness | D03 |
| `photo` | [profiles.js L7](../../frontend/src/mocks/profiles.js#L7) | File · optional · null | portrait.png | Photo rules below | attachments.profile_id uuid | Validate bytes and owner | D11 |
| `bio` | [profiles.js L8](../../frontend/src/mocks/profiles.js#L8) | optional · blank | Learning maps | Free | profiles.bio text | Plain text | D03 |
| `location` | [profiles.js L9](../../frontend/src/mocks/profiles.js#L9) | optional · blank | Pune | Free | profiles.location text | Plain text | D09 |
| `timeZone` | [profiles.js L10](../../frontend/src/mocks/profiles.js#L10) | optional · blank | Asia/Kolkata | Free | profiles.time_zone text | Check zone if structured | D14 |
| `college` | [profiles.js L11](../../frontend/src/mocks/profiles.js#L11) | optional · blank | Lake College | Free | profiles.college text | Plain text | D03 |
| `department` | [profiles.js L12](../../frontend/src/mocks/profiles.js#L12) | optional · blank | Design | Free | profiles.department text | Plain text | D03 |
| `degree` | [profiles.js L13](../../frontend/src/mocks/profiles.js#L13) | optional · blank | BDes | Free | profiles.degree text | Plain text | D03 |
| `year` | [profiles.js L14](../../frontend/src/mocks/profiles.js#L14) | optional · blank | Year 2 | Free | profiles.study_year text | Keep label until agreed | D03 |
| `github` | [profiles.js L15](../../frontend/src/mocks/profiles.js#L15) | optional · blank | https://github.com/example | GitHub profile link | profiles.github_url text | Repeat host and path checks | D03 |
| `linkedin` | [profiles.js L16](../../frontend/src/mocks/profiles.js#L16) | optional · blank | https://linkedin.com/in/example | LinkedIn profile link | profiles.linkedin_url text | Repeat host and path checks | D03 |
| `portfolio` | [profiles.js L17](../../frontend/src/mocks/profiles.js#L17) | optional · blank | https://example.org | General link | profiles.portfolio_url text | Parse safe web URL | D03 |
| `teaching` | [profiles.js L18](../../frontend/src/mocks/profiles.js#L18) | Array · optional · [] | [T] | Teaching entries | student_skills.profile_id uuid | Owner and teaching role | D04 |
| `learning` | [profiles.js L19](../../frontend/src/mocks/profiles.js#L19) | Array · optional · [] | [L] | Learning entries | student_skills.profile_id uuid | Owner and learning role | D04 |
| `learningAvailability` | [profiles.js L20](../../frontend/src/mocks/profiles.js#L20) | optional · blank | Fridays | Free | profiles.learning_availability text | Plain text | D14 |
| `teachingAvailability` | [profiles.js L21](../../frontend/src/mocks/profiles.js#L21) | optional · blank | Evenings | Free | profiles.teaching_availability text | Plain text | D14 |
| `visibility` | [profiles.js L22](../../frontend/src/mocks/profiles.js#L22) | optional · Not selected | Only me | Not selected, Students, Connections, Only me | profiles.visibility text | Allow listed values, deny unset | D09 |

### Teaching T

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `id` | [SkillEditor.jsx L22](../../frontend/src/features/profile/SkillEditor.jsx#L22) | required · generated UUID | teach-demo | Unique across lists | student_skills.id uuid | Check owner and uniqueness | D02 |
| `name` | [SkillEditor.jsx L22](../../frontend/src/features/profile/SkillEditor.jsx#L22) | required · blank | Drawing | Normalized duplicate check | student_skills.name text | Validate name and key | D04 |
| `proficiency` | [SkillEditor.jsx L21](../../frontend/src/features/profile/SkillEditor.jsx#L21) | optional · blank | Expert | Beginner, Intermediate or Expert | student_skills.proficiency text | Allow listed values | D06 |
| `description` | [SkillEditor.jsx L21](../../frontend/src/features/profile/SkillEditor.jsx#L21) | optional · blank | Ink sketches | Free | student_skills.description text | Plain text | D06 |
| `evidence` | [SkillEditor.jsx L21](../../frontend/src/features/profile/SkillEditor.jsx#L21) | Array · optional · [] | [E] | Optional for draft | evidence.skill_id uuid | Teaching parent only | D06 |

### Learning L

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `id` | [SkillEditor.jsx L22](../../frontend/src/features/profile/SkillEditor.jsx#L22) | required · generated UUID | learn-demo | Unique across lists | student_skills.id uuid | Check owner and uniqueness | D02 |
| `name` | [SkillEditor.jsx L22](../../frontend/src/features/profile/SkillEditor.jsx#L22) | required · blank | Drawing | Normalized duplicate check | student_skills.name text | Validate name and key | D04 |
| `goal` | [SkillEditor.jsx L21](../../frontend/src/features/profile/SkillEditor.jsx#L21) | optional · blank | Draw portraits | Free | student_skills.goal text | Plain text | D04 |

### Evidence E

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `id` | [EvidenceForm.jsx L55](../../frontend/src/features/profile/EvidenceForm.jsx#L55) | required · generated UUID | map-project | Group duplicate check | evidence.id uuid | Immutable unique ID | D02 |
| `skillId` | [evidenceModel.js L119](../../frontend/src/features/profile/evidenceModel.js#L119) | derived · parent on save | teach-demo | Copied from parent | evidence.skill_id uuid | Derive from owned teaching entry | D10 |
| `skillKey` | [evidenceModel.js L119](../../frontend/src/features/profile/evidenceModel.js#L119) | derived · parent on save | drawing | Normalized snapshot on draft save | evidence.skill_key text | Compute on submission or reassessment | D10 |
| `kind` | [EvidenceForm.jsx L55](../../frontend/src/features/profile/EvidenceForm.jsx#L55) | required · certificate | project | Four kinds, locked on edit | evidence.kind text | Allow list, immutable | D16 |
| `audience` | [EvidenceForm.jsx L55](../../frontend/src/features/profile/EvidenceForm.jsx#L55) | required · private | private | private or public | evidence.audience text | Default private, enforce policy | D08 |
| `title` | [EvidenceForm.jsx L109](../../frontend/src/features/profile/EvidenceForm.jsx#L109) | required in scope · absent | Map study | Nonblank all kinds | evidence.title text | Require trimmed title | D16 |
| `issuer` | [EvidenceForm.jsx L111](../../frontend/src/features/profile/EvidenceForm.jsx#L111) | required in scope · absent | Lake Lab | Certificate required | evidence.issuer text | Require for certificate only | D16 |
| `issueDate` | [EvidenceForm.jsx L112](../../frontend/src/features/profile/EvidenceForm.jsx#L112) | optional · absent | 2026-01-01 | Certificate date input only | evidence.issue_date date | Parse valid calendar date | D16 |
| `credentialId` | [EvidenceForm.jsx L113](../../frontend/src/features/profile/EvidenceForm.jsx#L113) | optional · absent | DEMO-1 | Certificate free text | evidence.credential_id text | Owner only, redact | D09 |
| `url` | [EvidenceForm.jsx L115](../../frontend/src/features/profile/EvidenceForm.jsx#L115) | conditional · absent | https://example.org/map | See category rules | evidence.url text | Parse and validate by kind | D16 |
| `description` | [EvidenceForm.jsx L119](../../frontend/src/features/profile/EvidenceForm.jsx#L119) | conditional · absent | I drew icons | See category rules | evidence.description text | Require where indicated | D16 |
| `technologies` | [EvidenceForm.jsx L126](../../frontend/src/features/profile/EvidenceForm.jsx#L126) | optional · absent | SVG | Project text | evidence.technologies text | Project only | D16 |
| `contribution` | [EvidenceForm.jsx L127](../../frontend/src/features/profile/EvidenceForm.jsx#L127) | optional · absent | Icons | Project text | evidence.contribution text | Project only | D16 |
| `localFile` | [EvidenceForm.jsx L29](../../frontend/src/features/profile/EvidenceForm.jsx#L29) | File · conditional · absent or null | map.pdf | See attachment rules | attachments.evidence_id uuid | Check association and content | D11 |
| `attachmentKey` | [EvidenceForm.jsx L29](../../frontend/src/features/profile/EvidenceForm.jsx#L29) | optional · absent or null | <UUID> | Random per accepted replacement | FRONTEND ONLY | Ignore preview key | D11 |

### File metadata for both uses

| Property | Source | JS · requirement · default | Example | IMPLEMENTED | PROPOSED storage | Server check | Decision |
|---|---|---|---|---|---|---|---|
| `name` | [evidenceModel.js L30](../../frontend/src/features/profile/evidenceModel.js#L30) | required with file · from file | map.pdf | Extension checked on evidence | attachments.original_name text | Sanitize, never use as path | D11 |
| `type` | [evidenceModel.js L31](../../frontend/src/features/profile/evidenceModel.js#L31) | required with file · from file | application/pdf | MIME allow list | attachments.mime_type text | Verify from bytes | D11 |
| `size` | [evidenceModel.js L34](../../frontend/src/features/profile/evidenceModel.js#L34) | number · required with file · from file | 2048 | Byte limits below | attachments.size_bytes bigint | Measure actual bytes | D11 |

## IMPLEMENTED · validation and lifecycle

- [accountValidation.js L6](../../frontend/src/utils/accountValidation.js#L6) checks trimmed email for one @, nonempty sides, no whitespace and at least two nonempty domain labels. No mailbox check. Login needs a nonempty password. Registration alone checks the provisional minimum, matching confirmation and name. [useAccountSubmission.js L9](../../frontend/src/features/useAccountSubmission.js#L9) simulates navigation in development. No account or session is created. Registration name and editable name are currently independent.
- [EditProfilePage.jsx L85](../../frontend/src/pages/EditProfilePage.jsx#L85) exposes profile inputs and read-only account email. [profileModel.js L1](../../frontend/src/features/profile/profileModel.js#L1) defines academic fields, links and a derived four-item count (name, bio, college, department). Only fullName is required for ordinary edits. [profileModel.js L25](../../frontend/src/features/profile/profileModel.js#L25) accepts HTTP(S), dotted hosts without empty labels, credentials, whitespace, controls or backslashes. GitHub and LinkedIn need the exact service domain with optional www and a non-root path. These are syntax checks only.
- [SkillEditor.jsx L19](../../frontend/src/features/profile/SkillEditor.jsx#L19) generates IDs. [profileModel.js L10](../../frontend/src/features/profile/profileModel.js#L10) uses Unicode NFKC, trim, collapse whitespace and lowercase. [profileModel.js L41](../../frontend/src/features/profile/profileModel.js#L41) rejects empty and repeated keys per list and missing or repeated IDs across both. Stored display text is trimmed. Teaching and learning may share a name. No proficiency threshold or learner evidence. Removing a teaching entry with evidence asks before dropping its nested items.
- [EvidenceForm.jsx L55](../../frontend/src/features/profile/EvidenceForm.jsx#L55) starts a private certificate, clears category details on confirmed switch and locks existing kinds. [evidenceModel.js L84](../../frontend/src/features/profile/evidenceModel.js#L84) checks every title and these combinations.

| kind | Required beyond title and identity | Optional within category |
|---|---|---|
| certificate | issuer and accepted localFile | issueDate, credentialId, verification url, description |
| repository | url and contribution in description | No extra fields |
| project | description and at least one of url or localFile | Both together allowed, technologies, contribution |
| portfolio | url | description, supplementary only |

[evidenceModel.js L61](../../frontend/src/features/profile/evidenceModel.js#L61) parses trimmed general web links with the safety checks above. Repository links require HTTPS github.com or www.github.com, owner and repository only, optional trailing slash, no query, fragment or rewritten path. Owner starts and ends alphanumeric with internal hyphens allowed, length 1–39. Repository accepts ASCII word characters, dots and hyphens. No ownership check.

[evidenceModel.js L103](../../frontend/src/features/profile/evidenceModel.js#L103) requires a named parent, matching ID and key, item ID and valid fields. Empty list gives Evidence required. Duplicate item IDs in one group or missing parent ID fail the group. Otherwise one complete non-portfolio item suffices. Removing it recalculates status. A different normalized name makes old items stale until individually reassessed. Returning to the original key can restore a match. No independent verification or authority to teach follows. [EvidenceGuide.jsx L27](../../frontend/src/features/profile/EvidenceGuide.jsx#L27) applies edits to the draft. [EditProfilePage.jsx L49](../../frontend/src/pages/EditProfilePage.jsx#L49) saves the whole profile in memory. [profile.test.js L15](../../frontend/tests/profile.test.js#L15) covers privacy, identity, validation and malformed data.

[ProfileView.jsx L65](../../frontend/src/features/profile/ProfileView.jsx#L65) renders identity, biography, academic information, location, links, skills and grouped evidence. Public rendering uses independent fixtures via [StudentProfilePage.jsx L7](../../frontend/src/pages/StudentProfilePage.jsx#L7). [profileModel.js L14](../../frontend/src/features/profile/profileModel.js#L14) filters for valid IDs, parent, recognized kind and title, plus public audience and a matching snapshot if present. Public samples can omit snapshots and include incomplete certificate metadata. [EvidenceDetails.jsx L35](../../frontend/src/features/profile/EvidenceDetails.jsx#L35) hides credential ID and file previews from visitors. Keep email, preferences, availability, internal keys and private evidence out of public responses. Owner filtering in the browser cannot protect delivered data.

### FRONTEND ONLY

[ProfileProvider.jsx L6](../../frontend/src/context/ProfileProvider.jsx#L6) holds savedProfile and derives saved. [ProfileContext.jsx L10](../../frontend/src/context/ProfileContext.jsx#L10) creates and revokes photoUrl and other preview URLs. Never persist File instances, blob URLs, attachmentKey, transient IDs as proof of identity, draft copies, selection, dirty, review checkbox, attempted, touched, field errors, pending flags, focus refs, request counters, checkedFiles, demo timers, rendered labels, counts or completion badges. Evidence skillKey is a proposed durable snapshot, distinct from the current normalized name.

### IMPLEMENTED · attachment limits

[PhotoPicker.jsx L15](../../frontend/src/features/profile/PhotoPicker.jsx#L15) checks JPEG, PNG or WebP up to 5 MiB. [evidenceModel.js L14](../../frontend/src/features/profile/evidenceModel.js#L14) checks signatures, decodes images and closes the bitmap. [evidenceModel.js L29](../../frontend/src/features/profile/evidenceModel.js#L29) accepts nonempty evidence up to 10 MiB with matching MIME and pdf, png, jpeg, jpg or webp extension. PDF checks include header, object marker, startxref, EOF and selected active content markers. This cannot establish safety. A failed replacement preserves the prior file. Only in-memory validated evidence files qualify. Persisted responses will need a trusted server attachment representation.

## PROPOSED · PostgreSQL dictionary

All five relations below are proposals. A question mark means nullable with NULL default. Other columns are required without defaults except server-generated UUID primary key id, created_at and updated_at defaulting to current time, profiles.revision starting at 1, visibility starting at Not selected and audience starting at private. Service updates updated_at on change and increments the profile revision once per successful aggregate write. Convert optional blank strings to NULL and map back for controlled inputs. Require nonblank required text. All FKs reference parent id. Use restrictive deletes until D13, including account closure. No automatic binary deletion.

### accounts

`id uuid`, `email text?`, `created_at timestamptz`, `updated_at timestamptz`.

Stable authentication anchor. Only identity service writes this row. One account has zero or one profile. PK index initially. Check email syntax when supplied. Conditional unique normalized email for local login awaits D01. Local credentials would require a separate protected verifier or hash field. External login would require unique issuer plus subject mapping. Neither is included yet.

### profiles

`id uuid`, `account_id uuid`, `full_name text`, `username text?`, `bio text?`, `location text?`, `time_zone text?`, `college text?`, `department text?`, `degree text?`, `study_year text?`, `github_url text?`, `linkedin_url text?`, `portfolio_url text?`, `learning_availability text?`, `teaching_availability text?`, `visibility text`, `revision bigint`, `created_at timestamptz`, `updated_at timestamptz`.

One editable record per account. account_id FK to accounts, unique index. Enforce listed visibility and positive revision. Require full_name. Derive owner from the principal. Username uniqueness awaits D03. Keep one set of academic fields, links, availability and privacy inline for simple reads. Separate education history, multiple provider links, recurring intervals or per-field consent would support repeated values and independent changes but require extra joins, validation and maintenance.

### student_skills

`id uuid`, `profile_id uuid`, `role text`, `name text`, `name_key text`, `proficiency text?`, `description text?`, `goal text?`, `created_at timestamptz`, `updated_at timestamptz`.

One profile FK profile_id per entry. Unique index (profile_id, role, name_key) supports owner reads. Enforce role teaching or learning and listed proficiency when present. Teaching excludes goal, learning excludes proficiency and description. Service derives name_key with the same normalization as the client and checks ownership. Keep the role immutable. JavaScript and JS remain distinct. A future shared catalogue could map aliases to a canonical ID, replacing name_key in the uniqueness rule after deduplication. Opposite roles could then join by canonical ID for discovery without fixing matching policy.

### evidence

`id uuid`, `skill_id uuid`, `skill_key text`, `kind text`, `audience text`, `title text`, `issuer text?`, `issue_date date?`, `credential_id text?`, `url text?`, `description text?`, `technologies text?`, `contribution text?`, `created_at timestamptz`, `updated_at timestamptz`.

One skill_id FK to student_skills, index (skill_id, audience). Authorize via the skill's profile. Require one of the four kinds and private or public audience. Enforce issuer for certificates, description for repository and project, URL for repository and portfolio. Reject irrelevant category fields. Never change parent or kind in place. Service checks teaching role, snapshot and file requirements across rows in one transaction. If other writers are approved, evaluate database enforcement for these cross-table invariants.

### attachments

`id uuid`, `profile_id uuid?`, `evidence_id uuid?`, `storage_key text`, `original_name text`, `mime_type text`, `size_bytes bigint`, `created_at timestamptz`, `updated_at timestamptz`.

Separate private file metadata from domain text. Nullable profile_id FK to profiles for photos and evidence_id FK to evidence for documents. Require exactly one non-null parent and unique index on each FK for one file per parent. Unique storage_key index for opaque server-generated references. Check positive size_bytes up to 5242880 for photos or 10485760 for evidence and allowed MIME by parent. Service checks category and ownership. No separate owner column that could disagree with the parent. Replace by detaching old metadata and inserting new metadata atomically.

PKs and unique indexes already support exact lookups. No other uniqueness or indexes proposed until query evidence warrants them. Child removal must clear dependent rows first after authorization and retention checks. Removing a required file alone must fail unless the resulting record is valid or also removed. See [binary lifecycle](../api/FRONTEND_BACKEND_HANDOVER.md).

## PROPOSED · evidence alternatives

| Model | Normalization and constraints | Reads and change cost | Delivery |
|---|---|---|---|
| One evidence table | Shared fields once, nullable details, conditional checks | Simple list query, new kinds may add columns and cases | Lowest initial effort, preferred for four small shapes |
| Four independent tables | Local required columns simple, common rules repeated | Union lists, harder shared IDs and attachment links | More duplicated JPA and migration work |
| Parent plus detail tables | Strong subtype separation, enforce exactly one matching detail | Joins and coordinated inserts, new types isolated | Highest initial complexity, revisit when categories diverge |

## PROPOSED · Developer 3 sequence

1. Reconcile this branch with Developer 3's existing work, migration history and agreed Flyway location. Never rewrite applied versions. Review naming, UUID ownership, timestamp mapping and version conflicts with Developer 2.
2. Sketch IDs and parent links now. After approval, assign next available Flyway versions in dependency order. Start with accounts and profiles. Gate credential columns, email uniqueness and mandatory fields on D01–03.
3. Follow with student_skills, then evidence, then attachments and dependent checks. Add owner indexes alongside each table. PK, FK, unique owner and positive sizes are straightforward once shapes are agreed. Wait for catalogue, deletion, eligibility, visibility and storage decisions before enforcing policy.
4. Test clean migration and upgrade of a disposable copy, Hibernate mapping validation, FK violations, nullability, duplicate names, concurrent edits, same name across roles, forbidden learning evidence, stale keys, invalid category combinations, attachment exclusivity, rollback and restrictive deletes. Pair service tests with database tests for cross-row rules. No SQL or migration numbers assigned here.
