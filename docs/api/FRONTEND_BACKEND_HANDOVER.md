# Developer 2 · Spring Boot integration handover

[Guide](../planning/DEVELOPER_HANDOVER_GUIDE.md) · [Field dictionary](../database/FRONTEND_DATABASE_HANDOVER.md) · [Relationships](../database/CORE_ER_DIAGRAM.md) · [Decision register](../architecture/CORE_INTEGRATION_DECISIONS.md)

## IMPLEMENTED · client boundary

[AccountForm](../../frontend/src/features/AccountForm.jsx) and [validation](../../frontend/src/utils/accountValidation.js) collect local input. [Submission](../../frontend/src/features/useAccountSubmission.js) only simulates success in development and blocks production. [ProfileProvider](../../frontend/src/context/ProfileProvider.jsx) holds one saved object. [Editor](../../frontend/src/pages/EditProfilePage.jsx) and [dialog](../../frontend/src/features/profile/EvidenceGuide.jsx) hold separate drafts. [Public pages](../../frontend/src/pages/StudentProfilePage.jsx) look up independent [fixtures](../../frontend/src/mocks/profiles.js). No endpoints below exist in this frontend.

## PENDING APPROVAL · identity

Local authentication would require a unique normalized login, a salted adaptive password hash managed by the server, recovery, throttling and session revocation. Never store plaintext, which would expose reusable credentials on database disclosure. Never log credentials. confirmPassword only detects typing mistakes and adds no identity evidence. Keep it FRONTEND ONLY. Registration fullName seeds the editable profile. Email belongs to the account.

External authentication would replace local password handling with provider verification and a unique trusted issuer plus subject mapping to an internal account. Verify signature, issuer, audience and expiry server-side. Never link solely by email. User consent, provider limits, account linking, Firebase responsibilities, logout and session transport remain open. No provider assumed. Both strategies keep one stable account linked to at most one profile.

## PROPOSED · 21 REST operations

Paths relative to /api/v1. All authorization depends on D01. Open means no existing session, throttled, local-auth alternative only. Self requires a verified principal and ownership of every parent and child. Viewer requires authenticated membership and visibility permission by default pending D08–09. Resolve route IDs as UUIDs and check role, ancestry and ownership on every request. Never trust a submitted owner. A = accounts, P = profiles, S = student_skills, E = evidence, F = attachments. All nested writes also resolve P and advance its revision.

| Method | Relative path | Access | Purpose and request | Success | Specific error | Entities |
|---|---|---|---|---|---|---|
| POST | `/auth/register` | Open | Create local identity · fullName, email, password | 201 Self | 409 unavailable identity | A P |
| POST | `/auth/login` | Open | Verify email, password | 200 Identity | 401 generic denial | A |
| GET | `/me/profile` | Self | Read aggregate · none | 200 Self | 404 missing | A P S E F |
| PUT | `/me/profile` | Self | Create or save · ProfileWrite with fullName | 201 or 200 Self | 409 conflict | P S E F |
| GET | `/students/{profileId}` | Viewer | Read allowed student · none | 200 Public | 404 hidden or missing | P S E |
| PUT | `/me/profile/photo` | Self | Upload or replace · image file | 201 or 200 FileInfo | 422 invalid image | P F |
| DELETE | `/me/profile/photo` | Self | Remove photo · none | 204 | 404 absent | P F |
| PATCH | `/me/profile/visibility` | Self | Set visibility · visibility | 200 Self | 422 invalid choice | P |
| POST | `/me/teaching` | Self | Add · T with name | 201 T | 409 duplicate | P S |
| PATCH | `/me/teaching/{skillId}` | Self | Edit · T changes | 200 T | 409 duplicate | S E |
| DELETE | `/me/teaching/{skillId}` | Self | Remove and detach evidence · none | 204 | 409 retention | S E F |
| POST | `/me/learning` | Self | Add · L with name | 201 L | 409 duplicate | P S |
| PATCH | `/me/learning/{skillId}` | Self | Edit · L changes | 200 L | 409 duplicate | S |
| DELETE | `/me/learning/{skillId}` | Self | Remove interest · none | 204 | 404 absent | S |
| POST | `/me/teaching/{skillId}/evidence` | Self | Add · EvidenceWrite | 201 E | 422 incomplete | S E F |
| PATCH | `/me/teaching/{skillId}/evidence/{evidenceId}` | Self | Edit or reassess · EvidenceWrite changes | 200 E | 409 stale parent | S E F |
| DELETE | `/me/teaching/{skillId}/evidence/{evidenceId}` | Self | Remove item · none | 204 | 409 retention | S E F |
| PATCH | `/me/teaching/{skillId}/evidence/{evidenceId}/visibility` | Self | Set preference · audience | 200 E | 422 invalid choice | S E |
| PUT | `/me/teaching/{skillId}/evidence/{evidenceId}/attachment` | Self | Upload or replace · file | 201 or 200 FileInfo | 422 incompatible kind | S E F |
| DELETE | `/me/teaching/{skillId}/evidence/{evidenceId}/attachment` | Self | Detach · none | 204 | 422 required file | S E F |
| GET | `/attachments/{attachmentId}` | Self | Controlled download · none | 200 binary | 404 hidden or missing | P S E F |

### PROPOSED · shared request and response rules for every row

- JSON unless files are present. GET and DELETE have no body. PATCH requires at least one allowed field, retains omitted fields and permits null only to clear optional values. Validate the merged result. Reject unknown fields, role changes, altered IDs, cross-parent references and client-supplied verification flags. 204 has no body. Return the profile revision as ETag on profile reads and successful owner writes. Require If-Match for existing profile mutations including nested changes. Initial creation uses If-None-Match *.
- Apply the [field checks and category matrix](../database/FRONTEND_DATABASE_HANDOVER.md) to all writes. Trim display text, preserve password input exactly. Registration requires nonblank fullName, syntactically valid email and provisional minimum eight characters. Login checks nonempty password and email syntax. Agree final policy before implementation. Identity returns account id and own email with session mechanism pending. Registration issues a session only if agreed.
- ProfileWrite requires fullName. Allow optional username, bio, location, timeZone, college, department, degree, year, github, linkedin, portfolio, learningAvailability, teachingAvailability and visibility. Map camelCase to the dictionary. Default visibility to Not selected. Permit explicit teaching and learning lists for aggregate saves. Omitted collections stay unchanged. For included lists use existing owned IDs or new entries with a request-local clientRef. Require explicit removedSkillIds and removedEvidenceIds arrays for deletions. Omission never deletes. Reject conflicting edits and removals. Return assigned IDs mapped to clientRef on creation within a batch.
- T accepts name, optional proficiency and description. L accepts name and optional goal. Role comes from route or collection. Normalize per dictionary and check duplicates per owner and role. T responses include id and evidence list. L responses include id. Only aggregate writes may nest evidence. A teaching entry can exist as a draft with zero qualifying records. Learning never requires evidence.
- EvidenceWrite requires kind and title on create. Certificate also requires issuer and file, allows issueDate, credentialId, url and description. Repository requires HTTPS GitHub repository url and description. Project requires description and url or file, allows technologies and contribution. Portfolio requires url, permits description and is supplementary. Audience defaults to private. Only private or public accepted. PATCH cannot change kind. On rename retain old skill_key, return needsReview and require explicit reassess true against the current revision to refresh it. Never refresh stale evidence on an unrelated save. E returns id, skillId, kind, owner fields, audience, optional attachment FileInfo, needsReview and derived completeness. The server computes the snapshot and eligibility separately. Syntax cannot verify authorship.
- FileInfo contains id, name, type and size. Upload-only routes require multipart part file. For an evidence create or profile save with files use multipart part data containing JSON and a unique file part per fileRef in that JSON. A profile photo uses photoRef. Reject missing or unused parts. Explicit removePhoto or removeAttachment flags clear optional files during aggregate writes. Never require an incomplete certificate to exist before uploading. Return only authorized binary content on download.
- Self returns account, profile including id, optional photo metadata, teaching and learning arrays, and revision. Empty lists are arrays. Map null optional text to blank in React. Public is a separate allow-listed response. Limit to permitted display identity, bio, academic labels, location, approved links, skills and sanitized public evidence summaries. Exclude account email, credentialId, raw file metadata, private evidence, snapshots, storage keys, visibility settings and internal decisions. Never serialize JPA entities directly. Suppress stale evidence and unapproved links. Return no files to visitors under the initial proposal.
- Common failures where applicable include 400 malformed request, 401 missing or invalid identity, 403 denied action, 404 absent or concealed resource, 409 uniqueness or policy conflict, 412 outdated revision, 428 missing precondition, 413 too large, 415 unsupported media, 422 field or category violation, 429 throttled and 503 temporary storage failure. Avoid account enumeration with neutral responses. Agree registration conflict disclosure before launch. Give stable error codes and property paths without echoing secrets.

### PROPOSED · fictional JSON examples

Local registration request with placeholder only

```json
{"fullName":"Nia Das","email":"nia@example.org","password":"<redacted>"}
```

Aggregate request with a project and a separate learning goal

```json
{
  "fullName":"Nia Das","visibility":"Only me",
  "teaching":[{"clientRef":"t1","name":"Drawing","evidence":[
    {"clientRef":"e1","kind":"project","title":"Map","description":"Drew icons","url":"https://example.org/map","audience":"private"}
  ]}],
  "learning":[{"clientRef":"l1","name":"Drawing","goal":"Study perspective"}]
}
```

Certificate data part with matching binary part named proof1

```json
{"kind":"certificate","title":"Drawing","issuer":"Lake Lab","fileRef":"proof1"}
```

Independent current-user response example with empty lists

```json
{"account":{"id":"00000000-0000-4000-8000-000000000001","email":"nia@example.org"},"profile":{"id":"00000000-0000-4000-8000-000000000002","fullName":"Nia Das","visibility":"Only me","teaching":[],"learning":[]},"revision":1}
```

Validation failure

```json
{"code":"VALIDATION_FAILED","fields":{"teaching[0].evidence[0].url":"Use a valid repository URL."}}
```

## PROPOSED · transaction and UI integration

1. Agree DTOs and OpenAPI examples with Developers 1 and 3. Replace demo submission and fixtures with a request layer. Resolve authenticated identity before protected routes, logo destination and public navigation. Handle loading, empty, forbidden, expired, offline and retry states separately. On logout revoke access and clear cached private data.
2. Load Self into the provider. Keep editor drafts isolated. Adapt attachment metadata to server status instead of passing it to the browser WeakSet. Retrieve authorized bytes on demand, revoke temporary URLs on replacement or unmount, and ignore stale requests.
3. Prefer one aggregate save for the current screen. Saving an evidence dialog changes client state only. Standalone nested operations are alternative immediate actions for independently committed changes. Do not call both paths for the same edit. Per-item requests are simpler individually but break Cancel and can leave half-saved profiles.
4. Stage validated files privately, validate the entire graph and expected revision, then write all rows in one Spring transaction. Check mandatory file associations before commit. Keep new bytes durable but unreachable until committed. On rollback clean staged bytes. After commit retire superseded bytes. Retry failed cleanup using reconciliation. PostgreSQL rollback cannot undo filesystem writes.
5. Disable duplicate submissions. On success replace the saved graph with the canonical response. On errors keep drafts, focus field errors, let users resolve conflicts after reloading current values and reconcile timeouts before retrying creation. Test concurrent tabs, duplicate submits, rollback, interrupted uploads and unauthorized IDs.

## PROPOSED · security and storage

Enforce access in Spring on every operation because callers can bypass React. Use least-privilege database access, parameterized JPA queries, allow-listed sort keys, HTTPS and restricted origins. Protect cookie sessions against CSRF if selected. Parse URLs again, reject credentials and unsafe schemes and avoid server fetches of user links. Keep logs free of request bodies, passwords, document details and download secrets.

Authorize before accepting bytes. Enforce streaming size limits of 5 MiB for photos and 10 MiB for evidence provisionally. Agree total request and file count limits. Check actual type, extension, dimensions, decode limits and content. Allow JPEG, PNG, WebP and evidence-only PDF. Quarantine or reject suspicious files, fail closed when required checks cannot run and never execute uploads. Basic PDF inspection is insufficient. Generate opaque storage keys outside the web root. Sanitize names, strip sensitive metadata where feasible and return safe download headers, no sniffing and private no-store caching. Keep private documents owner-only unless a review policy is approved.

Local private disk is simple for development at ₹0 but can disappear on redeploy and does not automatically support multiple instances or backups. PostgreSQL binary storage can simplify atomicity for small pilots but expands backups and would change the proposed metadata model. External object storage requires review of quotas, transfer, billing risk and access controls. No unlimited free capacity assumed. Choose none until D11. Define deletion grace periods, backup expiry, retention exceptions and orphan sweeps under D12–13. Require explicit review of publication rules before sharing even a mandatory proof.
