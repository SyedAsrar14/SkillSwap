# Proposed modular monolith

One Spring Boot application will contain focused modules for student profiles, skills, matching, connections, messaging, sessions, credits, notifications and feedback. These boundaries are proposed. The React client handles navigation, presentation, device controls and browser peer connections.

```mermaid
flowchart TB
  A[Student A • React browser] <-->|REST and WebSocket| S[Spring Boot modular monolith]
  B[Student B • React browser] <-->|REST and WebSocket| S
  S <-->|JPA and Hibernate| P[(PostgreSQL)]
  F[Flyway] -->|Schema migrations| P
  A <-->|Direct WebRTC media| B
  A <-->|Address discovery| N[STUN]
  B <-->|Address discovery| N
  A <-->|Relayed media if needed| T[TURN]
  T <-->|Relayed media if needed| B
```

REST will carry request and response operations documented with OpenAPI. WebSocket will let either side send messages and exchange WebRTC offers, answers and connectivity candidates through the server. The messaging protocol is pending.

STUN helps peers discover their externally visible addresses. WebRTC peers can exchange audio and video directly when connectivity allows. TURN relays media when a direct path fails. TURN infrastructure and hosting are undecided.

The proposed credit module will validate operations on the backend and record related changes in a PostgreSQL transaction so they succeed or fail together. Earning, spending and confirmation rules remain open.

Firebase has no assigned data flow yet. See the [decision register](../ARCHITECTURE_DECISIONS.md).
