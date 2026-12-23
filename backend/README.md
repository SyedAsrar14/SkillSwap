# Backend

The Spring Boot 4.2.1 scaffold contains an application entry point and one full-context test. No business endpoints exist yet. Developer 2 owns the backend and coordinates persistence with Developer 3.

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

### Maintenance check, 19 December 2026

The [Spring Boot 4.2.1 upgrade](https://spring.io/blog/2026/12/17/spring-boot-4-2-1-available-now) includes fixes for [Spring Framework static resource handling](https://spring.io/security/cve-2026-59451) and [Spring Security OAuth2 resource servers](https://spring.io/security/cve-2026-59458). The scaffold does not currently use those features.

| Component | Boot 4.2.0 checkpoint | Boot 4.2.1 |
| --- | --- | --- |
| Spring Framework / Security | 7.1.0 / 7.2.0 | 7.1.1 / 7.2.1 |
| Embedded Tomcat Core, EL and WebSocket | 11.0.30 via override | 11.0.30 managed |
| PostgreSQL JDBC / Hibernate ORM | 42.7.14 / 7.4.15.Final | 42.7.15 / 7.4.18.Final |
| Jackson Core and Databind | 3.1.8 | 3.1.9 |
| Logback / Micrometer | 1.6.6 / 1.18.0 | 1.6.8 / 1.18.1 |

Boot 4.2.0 managed Tomcat 11.0.27. The [4.2.1 BOM](https://repo.maven.apache.org/maven2/org/springframework/boot/spring-boot-dependencies/4.2.1/spring-boot-dependencies-4.2.1.pom) preserves the [11.0.30 security fixes](https://tomcat.apache.org/security-11.html), so the temporary `tomcat.version` override was removed. The effective POM and resolved tree confirmed alignment.

Maven validation, clean compilation and test compilation passed. Two repositories declared by the Flyway parent returned HTTP 401 for metadata during online resolution. The build succeeded and offline test compilation also passed. OSV returned no matches for the 136 resolved Maven entries. This lookup excludes build plugins and cannot establish runtime security or cover every advisory. Application startup and the database-dependent context test remain pending.

## Database-independent configuration checks

From `backend/` in PowerShell, select exactly these three classes. The existing `SkillswapApplicationTests` starts a full context and is outside this check.

```powershell
.\mvnw.cmd -B -ntp "-Dtest=com.skillswap.config.EnvironmentProfileTest,com.skillswap.config.DatabaseSafetyConfigurationTest,com.skillswap.config.ErrorConfigurationTest" test
```

The tests load classpath YAML into a fresh Spring `MockEnvironment` with synthetic inputs. They check profile conflicts, missing variables, credential namespaces, schema defaults, test resource placement, error and logging settings, and the production secure-cookie flag. No database credentials are needed.

These assertions check configuration values and Maven resource placement. They do not exercise a servlet container, enforce database isolation, test external overrides, or verify the packaged JAR. Keep full-context testing pending until the database safeguards below are approved.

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
