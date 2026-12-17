# Phase 8.1 frontend review

## Scope and outcome

The development preview retains all 19 routes, Aurora Light, the hero art and the development playground. No dependencies, schema, APIs, persistent uploads or permissions changed. This is a local preview. Refreshing it clears edits. Phase 8 was already uncommitted and was kept in place.

## Findings and corrections

No critical defect was confirmed. Severity reflects the impact on the current preview. The following findings were based on the source and local reproduction. Malformed incoming records are defensive cases because there is no API yet.

| Priority and area | Cause and previous behaviour | Change and regression check |
| --- | --- | --- |
| High · draft loss | Cancel bypassed the router guard. Escape or category changes could erase entered evidence. | Profile Cancel uses the existing blocker. Evidence prompts before discarding edits or clearing details. Test Keep editing, Escape, category change and discard with a saved item. |
| High · development stability | Reloading fixtures recreated the context object, leaving old consumers without a provider. Object identity also doubled as save status. | A separate provider imports fixtures. Context stays stable and a saved record starts as null. Refreshing the fixture module in Chrome reproduced the original null error and then passed without a false saved banner. |
| Medium · privacy and product accuracy | Static imports bundled demo student names and account data into production. | Vite's development flag gates fixtures. Production checks covered generic Student, absent public samples, unavailable submissions and absent playground. Development examples remain. |
| Medium · attachments | Decoding alone accepted photos whose bytes disagreed with their declared format. A failed replacement shared the remove action with the previous attachment. | Share the signature and decode check, keep attachment validation separate, and clear pending or failed selections independently. Test disguised PNG, delayed decoding, corrupt replacement, removal and preview cleanup. |
| Medium · consistency and privacy risk | Duplicate checks and reassessment normalized strings in different orders. Missing or duplicate IDs could make completeness ambiguous. Public filtering ignored stale name snapshots. | Share one normalized skill key, flag duplicate skill IDs, fail ambiguous evidence groups and hide mismatched snapshots on public projections. Node tests cover malformed IDs, renamed skills, visibility and normalization. Public samples omit snapshots by design. |
| Medium · link and format validation | Professional links allowed empty user info or empty domain labels. Extension checks treated a bare format name as an extension. | Reject malformed hosts, control characters, user info and extensionless evidence. Test with synthetic URLs and files. Bound the start of PDF object matching to avoid repeated scans within a run of digits. |
| Low · presentation preference | Biography and evidence titles appeared twice. The hero could imply a live service. | Keep the full biography and grouped evidence in their dedicated sections. Clarify the preview and the second save step. Check landing anchors, profile text and narrow layout. |

## Page and architecture review

- Landing keeps the existing illustration, credit example, planned features and evidence explanation. Login and registration retain their fields, autocomplete, provisional eight-character registration minimum and development-only delay. No new onboarding.
- Shared layouts keep the sidebar, drawer, bottom navigation, account menu, route headings and placeholders. Browser history, Escape, dialog focus and unknown routes were checked. Classroom remains a placeholder.
- My Profile shows one full biography and groups records by teaching skill. Edit Profile keeps separate learning and teaching lists. A named teaching draft can be saved without proof. Public pages use separate fictional projections. A certificate sample shows metadata only.
- React context carries the saved profile. The editor holds a working copy and the evidence dialog edits one item. Saving the dialog updates only the working copy. Derived counts and checklist results should never grant access. Browser object URLs are short-lived handles released when a preview changes or disappears. Request counters ignore late results.
- Keep the existing lazy playground. Further route splitting adds loading and focus transitions without demonstrated need. No new state library, memoization or theme changes. Full draft comparison still serializes the record on input. Measure again with larger profiles before optimizing.

## Implemented field inventory for discussion

These are frontend fields and candidate data only. There is no persistence contract.

| Group | Fields and conditions |
| --- | --- |
| Account | Demo id and email. Login needs email and password. Registration adds fullName and confirmPassword. Password inputs and confirmation belong only to the submission flow. Account email is read-only in the editor. |
| Profile | Demo id, required fullName, optional username, bio, location, timeZone, photo. The photo is currently a local File with a provisional 5 MiB limit. |
| Education and links | Optional college, department, degree, year, github, linkedin, portfolio. Text fields include year. Full name, bio, college and department count toward a provisional checklist only. |
| Preferences | learningAvailability and teachingAvailability are free text. visibility is Not selected, Students, Connections or Only me. None enforce access. |
| Teaching | teaching[] has id, required name, optional proficiency (unset, Beginner, Intermediate or Expert), optional description and evidence[]. |
| Learning | learning[] has id, required name and optional goal. The same skill can be in both lists. |
| Evidence | id, skillId, kind, title, audience (private by default or public), description and url. The last two depend on category. skillKey is a normalized name snapshot for reassessment. |
| Certificate | issuer and localFile required with title. Optional issueDate (date input string), credentialId, verification url and description. |
| Repository | HTTPS GitHub owner/repository url and contribution description required with title. No authorship check. |
| Project | description and at least one of url or localFile required with title. Optional technologies and contribution are text. |
| Portfolio | title and url required, description optional. Supplementary even when complete. |
| Attachments | A localFile supplies name, type and size in bytes. Evidence allows PDF, JPEG, PNG and WebP up to 10 MiB. Photos accept the three image types. No storage identifier exists. |

Temporary values include controlled input strings, confirmation, touched and attempted flags, errors, loading timers, draft selection, focus refs, request counters, local File objects, attachmentKey, object URLs, checked-file membership, dialog state, local IDs, reassessment checkbox, completion and evidence status. No browser storage is needed. Local IDs and file validation results cannot serve as authoritative server records.

## Decisions for the team

- Developer 2 and Developer 3 should agree on account/profile ownership, one source for fullName, username uniqueness, stable IDs, foreign keys, skill deletion and evidence reassignment. Nested evidence plus skillId must stay consistent. Reject duplicate IDs before rendering API data. Local names cannot identify aliases reliably. Consider canonical skill IDs and aliases for future discovery.
- Agree on nullable fields versus empty strings, date and year types, time zones, availability structure, proficiency vocabulary, technologies, credential metadata and rename history. Decide whether descriptions for repository work and project contributions need a shared representation.
- Proposed sharing policy for review only. Keep files private. Let students opt into a redacted summary or safe resource per skill. Show learners exactly what is shared before choosing a teacher. Decide whether any shared proof is mandatory, how profile visibility interacts with evidence, and who may inspect documents. Never infer publication from local completeness.
- Backend work includes actual credential checks, protected routes, session lifecycle, logout, authentication-aware logo and public navigation, authorization, filtered public responses, file inspection, access-controlled downloads, retention, verification and teaching eligibility. Never send private records to a public client for filtering. File signatures and basic PDF checks cannot guarantee safety. Credits stay server-controlled.

## Measurements and regression coverage

Both baseline and final npm run lint and npm run build passed. Vite reported decimal kB.

| Asset | Before | After | Before gzip | After gzip |
| --- | ---: | ---: | ---: | ---: |
| JS | 372.37 | 371.08 | 116.79 | 116.31 |
| CSS | 255.88 | 255.78 | 37.07 | 37.04 |

Three local fonts remained 22.04, 27.34 and 48.36 kB. HTML stayed 0.46 kB. These are file sizes only. No runtime speed claim.

Run `node --test tests/profile.test.js` from frontend. Five tests passed. A preliminary inline Unicode test failed because PowerShell substituted a question mark. The escaped input and the saved UTF-8 test passed.

Automated headless Chrome checked 19 route patterns, a second sample, an unknown URL and the playground at 320, 375, 768, 1024 and 1440 CSS pixels before and after edits. All rendered with no measured horizontal overflow. The evidence editor also fit all five widths. The final sweep logged no console errors. Interaction tests sampled widths, including keyboard focus, menus, history, required fields, password controls, demo submissions, production restrictions, shared avatar and name, skill editing, duplicate prevention, all four evidence types, file validation, concurrent previews, revocation, discard, public isolation, unknown student, reduced motion and playground interaction. Synthetic files only. One repeat run missed the discard dialog and subsequent automation stalled. Repeating the affected flows in a fresh tab with more time between actions passed. Confirmation responses were scripted.

Screenshot inspection covered My Profile at 375px. No human acceptance session, real devices, other browsers, screen reader, exhaustive contrast or touch measurements, formal accessibility certification, network integration, adversarial file safety testing or load profiling. No end-to-end browser suite installed. Verify timing and native prompts manually.

## Manual acceptance

1. Start npm run dev. Tab through the landing menu, follow every section and return using history. Try the drawer and account menu with Escape. Check focus, zoom and reduced motion.
2. Submit both forms empty and with mismatched registration passwords. Use fictional valid entries, double-click submit and check a single demo redirect. Repeat on npm run preview after building and expect no redirect.
3. Edit a name and local image. Save and check both avatars. Add learning and teaching drafts, try duplicate spacing and case, then save with no evidence.
4. Add a private project. Decline a category change and Escape dismissal. Save to draft, cancel the profile and keep editing. Save the profile and inspect the correct skill. Repeat with a certificate, repository and portfolio. Replace a file rapidly, clear an invalid replacement and check the previous preview.
5. Rename the skill, reassess a record, remove it and confirm status changes. Discard edits and check saved evidence survives. Check public samples and an unknown student. Refresh to verify the local reset.

## Files and structure

All paths below are relative to frontend. Added PHASE_8_1.md, tests/profile.test.js and src/context/ProfileProvider.jsx. Updated README.md and the following under src.

- App.jsx, components/Navigation.jsx, context/ProfileContext.jsx
- features/profile/{EvidenceForm.jsx, EvidenceGuide.jsx, PhotoPicker.jsx, ProfileView.jsx, evidenceModel.js, profileModel.js}
- mocks/profiles.js, pages/{EditProfilePage.jsx, LandingPage.jsx}, styles/profile.css

Earlier changes to components/Foundation.jsx, features/profile/{SkillEditor.jsx, EvidenceDetails.jsx} and styles/evidence.css remain untouched in this pass. No source removals.

```text
frontend/
  README.md  PHASE_8_1.md  index.html
  package.json  package-lock.json  eslint.config.js  vite.config.js
  public/  (licenses and icon)
  tests/  profile.test.js
  src/
    App.jsx  main.jsx
    assets/  components/  constants/  context/
    features/  (account and profile/)
    hooks/  layouts/  mocks/  pages/  routes/  services/  styles/  utils/
  dist/  node_modules/  (ignored)
```

Branch dev/frontend tracks origin/dev/frontend. Work remains unstaged, including the existing Phase 8 changes.
