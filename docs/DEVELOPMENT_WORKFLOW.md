# Development workflow

Foundation setup stops before application scaffolding. Begin implementation only after explicit approval.

1. Select an agreed requirement within the 30-day plan. Identify its owner, acceptance criteria and pending decisions.
2. Align Figma states, API contracts, entities and migration requirements across affected workspaces. Check infrastructure choices against ₹0.
3. Work on the assigned branch under the [proposed branch conventions](../CONTRIBUTING.md). Keep changes small and update related documentation.
4. Verify affected components and integration paths using synthetic data. Record actual results and missing coverage in the pull request.
5. Resolve conflicts with affected owners and obtain review before integration into stable `main`. Recheck the integrated behavior and update planning notes.
