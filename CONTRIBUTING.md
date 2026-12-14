# Contributing to SkillSwap

## Proposed branches after initialization

| Branch | Owner and scope |
| --- | --- |
| `main` | Stable integrated project |
| `dev/frontend` | Developer 1 • React, design and browser integrations |
| `dev/backend` | Developer 2 • Spring Boot, business rules and APIs |
| `dev/database` | Developer 3 • PostgreSQL design, integrity and Flyway |

Use the assigned branch once approved and available. See [ownership](docs/TEAM_RESPONSIBILITIES.md). Codex requires explicit approval for branch creation, commits, pushes and merges.

## Coordinate and review

1. Agree on scope and affected owners. Document API payloads, errors and real-time events together before dependent work. Coordinate entity definitions, migration location, ordering and compatibility with the database owner. Keep applied migrations intact and propose a follow-up migration for corrections.
2. Keep changes focused. Use a conventional prefix and a short imperative summary, such as `docs: describe session scheduling`. Use `feat:` for features, `fix:` for fixes, `docs:` for documentation, `refactor:` for restructuring, `style:` for formatting, `test:` for tests and `chore:` for maintenance.
3. Open a pull request to `main` with purpose, affected contracts, migration impact, verification results, known risks and screenshots for UI changes. Request peer review and include affected owners for cross-workspace changes.
4. Review correctness, security, compatibility and testing. Resolve feedback and obtain peer approval before integration. For conflicts, inspect both changes with their owners, preserve intended behavior, coordinate migration numbering, rerun relevant checks and request renewed review.

Keep secrets, private keys, service accounts and real database dumps out of Git. Use synthetic test data and placeholder examples. Inspect diffs before sharing. Report accidental exposure privately to the team and coordinate credential rotation.
