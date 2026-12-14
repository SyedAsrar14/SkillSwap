# SkillSwap

## SkillSwap – Student Skill Exchange Network

**Learn. Teach. Connect. Grow.**

SkillSwap will help students find peers who can teach what they want to learn and learn what they can teach. The goal is to make peer learning accessible without exchanging money. The distinctive combination is complementary matching and skill credits earned through teaching and spent on learning.

**Status** — Foundation only. Application implementation has not started. Three developers have a strict 30-day development window and a ₹0 infrastructure budget.

### Planned features

- Registration, login, profiles, account preferences and privacy settings.
- Skills offered and wanted, search, filters, complementary matches and recommendations.
- Connection requests and management, private live chat and notifications.
- Session scheduling, upcoming and completed sessions, two-way audio and video with camera and microphone controls.
- Completion confirmation, credit earning and spending, transaction history, ratings and feedback.
- Personalized dashboard and learning and teaching history.

See the [full requirements](docs/PROJECT_OVERVIEW.md) and [open decisions](docs/ARCHITECTURE_DECISIONS.md).

### Proposed architecture and approved stack

A light, responsive React client using JavaScript, Vite, Bootstrap 5 and React Router will call a Spring Boot modular monolith on GraalVM JDK 21. REST contracts will use Swagger/OpenAPI. WebSocket will carry bidirectional messages and WebRTC signaling. Browsers will exchange media over WebRTC with STUN and TURN support.

Spring Data JPA and Hibernate will access PostgreSQL. Flyway will manage schema changes. Firebase's role is pending. See the [diagram](docs/architecture/README.md) and [technology stack](docs/TECHNOLOGY_STACK.md).

### Repository map

| Directory | Responsibility |
| --- | --- |
| [frontend/](frontend/README.md) | Developer 1 owns UI, browser media and client integrations |
| [backend/](backend/README.md) | Developer 2 owns APIs, business rules, messaging and signaling |
| [database/](database/README.md) | Developer 3 owns data design, integrity and migrations |
| [docs/](docs/PROJECT_OVERVIEW.md) | Shared requirements, stack, ownership, workflow and decisions |
| [architecture](docs/architecture/README.md), [api](docs/api/README.md), [database](docs/database/README.md) under docs/ | System interactions, contracts and data references |
| [design](docs/design/README.md), [planning](docs/planning/README.md), [testing](docs/testing/README.md) under docs/ | Design references, delivery planning and verification |

### Development workflow

After implementation approval, coordinate contracts and entity changes first. The proposed workflow uses assigned developer branches and reviewed pull requests into stable `main`. Read [Contributing](CONTRIBUTING.md), [team responsibilities](docs/TEAM_RESPONSIBILITIES.md) and the [workflow](docs/DEVELOPMENT_WORKFLOW.md). Codex agents must follow [AGENTS.md](AGENTS.md).
