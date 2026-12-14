# SkillSwap repository instructions for Codex

Apply these rules throughout the repository.

## Before editing

- Read the request, relevant documentation, existing files and applicable local instructions. Check working changes and preserve other people's work.
- Follow [the approved stack](docs/TECHNOLOGY_STACK.md). Never substitute technologies without explicit approval. Keep [pending decisions](docs/ARCHITECTURE_DECISIONS.md) open until approved.
- Respect [workspace ownership](docs/TEAM_RESPONSIBILITIES.md). Never modify another developer's files without approval. Coordinate shared API contracts, entities, migration locations and integration requirements before changing them.
- Implement only requested features. The foundation alone grants no permission to start application development.
- Preserve the strict 30-day deadline and ₹0 infrastructure budget. Never introduce paid services without explicit approval. Avoid unnecessary dependencies.

## During work

- Inspect and reuse existing components and functionality. Avoid duplicate implementations. Keep modules focused, maintainable and easy to test.
- Separate React presentation and browser behavior, Spring Boot business rules and PostgreSQL persistence concerns. Keep credit operations under backend control.
- Never hardcode credentials, passwords, tokens or API keys. Never expose sensitive environment variables in client bundles, logs, output, documentation or examples. Use placeholders only.
- Obtain approval before destructive changes. Never commit, push, merge or create branches without explicit approval.
- Keep documentation synchronized with approved changes. Record proposals separately from decisions.

## Before finishing

Review the resulting changes for scope and sensitive data. Run relevant available checks. After every task report created and modified files, tests run and outcomes, skipped checks, errors and unresolved issues. Only claim a test passed if it actually ran successfully.
