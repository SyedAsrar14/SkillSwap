# Phase 9 · Dashboard and discovery

## Incremental requirements inventory for team review

These are integration questions for a later handover. Phase 8.2 remains unchanged. No endpoint, schema, authorization policy or ranking is approved here.

- Catalogue retrieval needs a stable public profile ID, display name, optional safe avatar, visible academic fields, short biography and public teaching and learning interests. Enforce visibility and self-exclusion on the server before counting results.
- Search needs agreed normalization for name and skill substrings, exact directional skill filters, available filter choices and consistent combined results. Decide how canonical names and aliases will work.
- Matching needs both directional intersections and reasons for the signed-in student. Decide how drafts affect visibility. Supply teaching authorization separately for each skill and enforce it on protected operations.
- Pagination needs stable tie handling, an agreed page or cursor mechanism and filtered total. Apply filters and ordering across the full visible catalogue before slicing. Distinguish loading, unavailable, failed and empty responses.
- Public evidence needs audience-filtered summaries per skill. Keep private items, file handles, credential identifiers and account data out of responses. Owners need their own completeness information separately.
- Dashboard needs saved profile data, recommendations, backend-controlled credit balance, upcoming sessions with time zones, connection summary and permitted recent activity. Distinguish unknown values from confirmed zeroes.

## Provisional client behavior

ProfileProvider holds the last save in memory. Editing works on a separate copy. Both pages recalculate from the saved profile during rendering. Refresh loses local edits and saves.

The pure functions in src/features/discovery.js accept records and return new results. Normalized names are unique within each direction. No synonyms or scores are inferred. For example, the demo student wants Web design and lists Illustration for teaching. Fern has the opposite interests. Add Python to the owner's teaching list for a second shared skill in that direction. Evidence completeness uses the existing owner checklist. Candidate counts use public items only. Private examples stay in tests to preserve the public-only fixture boundary.

The dashboard shows up to three overlaps, complementary first then alphabetical. The directory includes unrelated profiles. Filters replace the current history entry so Back restores them after visiting a profile without adding a step for each keystroke. A copied URL opens the default view. Search terms stay out of URLs. No profile or evidence is placed in navigation state.

## Repeatable checks

From frontend run node --test tests/*.test.js, npm run lint and npm run build. Use npm run dev for fictional examples and npm run preview for the production build.

1. Open /dashboard. Follow Manage evidence, open Add evidence, submit an empty certificate and check validation. Cancel. Change Web design to Python in learning interests. Leave and discard, then repeat and save. Compare Jules and Rowan on the dashboard.
2. Follow header search. Enter Web design with mixed case and repeated spaces. Filter learning to Illustration. Expect Fern. Select You teach only for an empty result. Clear filters and try both name orders and complementary grouping.
3. Open a profile and use Back and Forward. Tab through controls, check focus, refresh direct routes and check bottom navigation at 320, 375, 768, 1024 and 1440 CSS pixels.
4. In preview check both routes for the unavailable directory and absence of fictional identities.

Loading and error views have no live data source yet. No browser automation dependency is required.
