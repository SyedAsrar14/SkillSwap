# Architecture decision register

## Approved

- Modular monolith with full-duplex real-time communication and the [approved technology stack](TECHNOLOGY_STACK.md).
- React client, Spring Boot server, PostgreSQL primary storage and Flyway migrations.
- REST with OpenAPI, WebSocket messaging and signaling, WebRTC media with STUN/TURN support.
- Skill credits for non-monetary exchange. Backend-controlled transactional handling is planned.
- Three developers, 30 days and ₹0 infrastructure budget.

## Pending approval

| Topic | Decision needed |
| --- | --- |
| Identity | Authentication strategy and authorization rules |
| Firebase | Exact responsibility, data boundaries and integration |
| WebSocket | Messaging protocol, event formats and delivery behavior |
| Hosting | Providers and deployment arrangement within budget |
| Connectivity | TURN infrastructure, capacity and cost feasibility |
| Persistence | Entity definitions, schema, migration location and execution process |
| Product | [Detailed business rules](PROJECT_OVERVIEW.md), including credit settlement and disputes |

The [architecture diagram](architecture/README.md) is a proposal. When a decision is approved, record the date, approver, rationale and consequences here and update affected contracts.
