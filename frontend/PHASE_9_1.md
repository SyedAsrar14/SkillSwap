# Phase 9.1 · Mandatory teaching evidence

This correction supersedes the interest-only teaching comparisons in Phase 9. Registration, login, browsing, learning interests and the profile completion checklist remain independent of teaching evidence.

## What qualifies

| Concept | Meaning in this preview |
| --- | --- |
| Private draft | A teaching skill can be saved without qualifying evidence. It remains visible to its owner. |
| Evidence requirements met | At least one certificate, GitHub repository or project passes the existing field, attachment and skill identity checks. A portfolio is supplementary only. |
| Publication | No publishing service exists. The public sample directory uses complete public proof as a conservative filter. A private-only proof can complete the owner's checklist but cannot create a public offer. |
| Verification | The browser cannot establish authenticity, authorship or ownership. |
| Teaching authorization | Only the future backend can grant and enforce permission. No local status grants it. |

The evidence model checks parent IDs and normalized name snapshots, rejects ambiguous evidence IDs and skips conflicting skill IDs for public offers. Certificates require a validated local file. Projects require a description and link or accepted file. Repository evidence requires a valid GitHub repository URL and contribution description. Existing title and category requirements still apply.

## Matching and privacy

Each direction compares evidence-qualified potential offers with the other student's learning interests. Both directions yield a potential complementary match. A single direction yields a one-way match. Without either direction the student can still appear in discovery. No matching score or alias expansion is used.

For this preview both sides need shareable qualifying proof for their respective teaching direction. This is a temporary privacy choice. Public proof alone does not publish a saved profile. Only the fictional catalogue supplies candidate records. Public cards count complete shareable items on qualifying skills, including supplementary items. The count never determines eligibility. Public projections exclude private evidence, credential identifiers, certificate links and local attachment references.

Removing or invalidating the last qualifying item removes that direction. A changed normalized skill name makes old evidence stale until reassessed or replaced. Editing a dialog changes the working copy. Saving the profile refreshes recommendations. Discarding changes preserves the previous results. Refresh resets the in-memory profile.

## Incremental backend requirements for team review

- Independently enforce teaching eligibility on every protected teaching action, including changes after matching. Recheck ownership, skill identity, evidence validity and authorization. Never trust client labels or counts.
- Decide how publication consent, profile visibility, private proof and public evidence summaries interact. Return only permitted fields and safe public summaries. Local file validation cannot be replayed from a public certificate summary.
- Apply visibility and eligibility consistently before search, filtering, totals, pagination, matching and dashboard recommendations. Recalculate after edits, deletions, reassessment and visibility changes.
- Coordinate canonical identity, revision handling and any independent verification policy separately. No API, schema or publication decision is finalized here.

## Verification

From frontend run node --test tests/*.test.js, npm run lint and npm run build. The tests include an in-memory production build and scan for fictional fixture markers.

1. In development open /dashboard. Fern is complementary, Jules supports learning Web design and Sam wants to learn Illustration.
2. Remove the Illustration project, wait for the confirmation dialog to close, then leave and discard. Check that Fern remains complementary.
3. Repeat and save the profile. Fern becomes one-way and Sam drops out of recommendations. Follow Complete evidence for Illustration and add a public completed project with a title, description and valid link. Save the item and profile to restore both directions.
4. Rename Illustration to Python and save. Fern becomes one-way until relevant proof is reassessed or replaced. Private-only evidence keeps the owner checklist complete without contributing to public matches.
5. Search /discover for Calligraphy and Sketching. Neither Jules's portfolio-only skill nor the empty draft should appear. Check /students/jules for Web design and its sample project only.
