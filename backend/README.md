# Backend

The Spring Boot 4.2.0 scaffold contains an application entry point and one full-context test. No business endpoints exist yet. Developer 2 owns the backend and coordinates persistence with Developer 3.

## Build on Windows

Use GraalVM JDK 21 in JVM mode. Set `JAVA_HOME` and the IDE Maven runtime to this JDK. Select the Maven Wrapper in the IDE. Run these commands in PowerShell from `backend/`.

```powershell
.\mvnw.cmd -v
.\mvnw.cmd validate
.\mvnw.cmd clean test-compile
.\mvnw.cmd dependency:tree "-Dincludes=org.apache.tomcat.embed:*"
```

The wrapper pins Maven 3.10.2. Keep the existing Maven user home and local repository settings. During `validate`, Maven Enforcer requires Java 21 and Maven 3.10.x starting at 3.10.2 and rejects duplicate dependency declarations. The Java rule checks the version only.

## Dependency integrity

The wrapper verifies new distribution downloads against `distributionSha256Sum`. An existing extracted installation can bypass the download step. When changing Maven versions, verify the ZIP against the [Apache distribution checksums](https://archive.apache.org/dist/maven/maven-3/) before deriving the new SHA-256 pin.

Spring Boot 4.2.0 manages Tomcat 11.0.27. The temporary `tomcat.version` override aligns embedded Core, EL and WebSocket at 11.0.30 for the [Apache security fixes](https://tomcat.apache.org/security-11.html), including CVE-2026-136989 and CVE-2026-136824. Remove the override when an approved Boot update manages a patched version. Recheck the dependency tree and run regression tests after the change.

## Environment profiles

No SkillSwap database or migration process is approved yet. Use the build commands above for now. They compile the context test without running it. Both application startup and the full-context test can open database connections.

After approval, set `SPRING_PROFILES_ACTIVE` to exactly one of the following values in the launch environment. Supply its three variables to that process only. Use a PostgreSQL JDBC URL without embedded credentials. Keep secrets out of Git, shared IDE settings, command arguments and logs.

| Profile | JDBC URL | Username | Password |
| --- | --- | --- | --- |
| `dev` | `SKILLSWAP_DEV_DB_URL` | `SKILLSWAP_DEV_DB_USERNAME` | `SKILLSWAP_DEV_DB_PASSWORD` |
| `prod` | `SKILLSWAP_PROD_DB_URL` | `SKILLSWAP_PROD_DB_USERNAME` | `SKILLSWAP_PROD_DB_PASSWORD` |
| `test` | `SKILLSWAP_TEST_DB_URL` | `SKILLSWAP_TEST_DB_USERNAME` | `SKILLSWAP_TEST_DB_PASSWORD` |

The shared configuration provides no datasource or default environment. Selecting multiple listed profiles suppresses all three datasource documents. Missing placeholders have no fallback. The test profile is only on the test classpath. Maven test execution does not select it automatically.

## Database and security boundaries

- Coordinate the database target, least-privilege roles, schema and Flyway ownership with Developer 3. Automatic Flyway execution and SQL initialization are off. Hibernate performs no schema management in development or tests. Production validates an existing schema and requires HTTPS for session cookies. Use verified TLS for remote database connections.
- Open Session in View, SQL output, Hibernate bind and extraction logging, and detailed MVC request logging are off. Default HTTP error responses omit exception names, messages, binding errors, paths and stack traces. These settings do not sanitize custom logs or responses.
- Before running tests, provide a disposable PostgreSQL database and a test identity with no production access. Remove inherited datasource overrides, including `SPRING_DATASOURCE_*`, JVM options and external config. Never supply production secrets to a test process.
- YAML cannot enforce test isolation. A test launched with only `prod` can load production settings, and higher-priority properties can override the defaults. Before database-backed tests, add an approved pre-connection guard that requires the test profile, rejects conflicting settings and verifies the effective target and role against an independent allowlist.

See the [project overview](../docs/PROJECT_OVERVIEW.md).
