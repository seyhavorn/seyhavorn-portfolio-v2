# CASPEARL (`ads-cas`) — Interview Guide, Architecture Review & Q&A

**Project:** Cambodia Agrometeorological Service (`ads-cas` / `bronx.caspearl`)  
**Stack:** Java 21, Spring Boot `3.4.5` (`user-notify` on `3.5.9`), Spring Cloud `2024.0.0` (`user-notify` on `2025.0.2`), Spring AI, Keycloak, PostgreSQL/PostGIS, Redis, RabbitMQ, Netflix Eureka, OpenTelemetry + Grafana Stack, Docker/Jib.

---

## 1. System Architecture at a Glance (13 Microservices)

| Layer | Service | Port | Purpose |
|---|---|---:|---|
| **Infrastructure** | `discovery` | `6062` | Netflix Eureka service registry |
| **Edge** | `gateway` | `6063` | Spring Cloud Gateway (reactive Netty), JWE decryption, HMAC/JWT check, Redis rate limiting, Resilience4j CB & retries |
| **Auth** | `identity` | `6060` | Keycloak integration, login/refresh/reset, JWE encryption/decryption, API Key & Service Account management |
| **Core Weather** | `weather` | `6061` | NetCDF (NOAA/ECMWF) & FTP XML ingestion, rainfall risk, PostGIS spatial aggregation, PostgreSQL partitioning |
| **Hazards** | `flood` | — | EarthData downloads, terrain/soil GeoJSON, IDPoor, station weather, flood risk batch calculation |
| **Hazards** | `drought` | — | Dekad & historical drought monitoring and NetCDF ingestion |
| **Hazards** | `cyclone` | — | Cyclone tracking, overlay queries, GeoJSON ingestion |
| **Hazards** | `pestdisease` | — | Pest & disease risk calculation batch jobs |
| **Advisories** | `bulletins` | — | Annual, monthly, dekadal, climate bulletins + Microsoft Text-to-Speech (TTS) audio generation |
| **Notifications** | `alerts` | — | Alert management, device registration, data integration & Telegram batch jobs |
| **Notifications** | `user-notify` | `8088` | RabbitMQ notification consumer, Telegram bots/webhooks, subscriptions, credits, partners |
| **Content** | `newspublications` | — | News/publications CMS, categories/tags/reviews, 2 GB streaming file uploads |
| **AI / Analytics** | `ai-rag` | — | Spring AI multi-provider LLM (`vLLM`, `Ollama`, `Gemini`, `OpenAI`), Khmer translation, prompt rewriting, feedback segmentation |

---

## 2. Key System Features

### Platform & Security Features
- **Unified API Gateway Routing:** Eureka-backed `lb://SERVICE` routing with path rewriting (`GatewayConfig`), circuit-breaker fallbacks (`forward:/contactSupport`), and a dedicated streaming upload route (`/news-publications-upload/**`, up to 2 GB).
- **Zero-Exposure Browser Auth (JWE-over-JWT):** Keycloak access tokens are encrypted as JWE (`RSA-OAEP-256` + `A256GCM`) inside the `__cas_at` cookie and decrypted back to standard Bearer JWTs at the Gateway (`DecryptionTokenFilter`).
- **Public API Protection:** HMAC-SHA256 signature + timestamp validation + Redis nonce replay tracking (`ValidatePublicApiFilter`), plus per-service token-bucket rate limiting and Redis IP blacklisting.
- **Role & Machine Auth:** Keycloak realm roles (`ROLE_*`) and client permissions (`PERM_*`) mapped via `KeycloakRoleConverter`, alongside `X-API-Key` / `X-API-Secret` authentication and service-account origin restrictions.

### Domain & Data Features
- **Meteorological ETL & Spatial Analytics:** Scheduled Spring Batch pipelines parse NOAA/ECMWF NetCDF grids and FTP XML forecasts, compute rainfall/flood/drought/pest risk levels, and compute province/district chance-of-rain using PostGIS + Inverse Distance Weighting (IDW).
- **Automated PostgreSQL Partitioning:** `PartitionScheduler` in `weather` auto-creates monthly/10-day table partitions with `GIST` spatial indexes and enforces a 12-month retention window.
- **Multi-Channel Alert Delivery:** `alerts` and `user-notify` deliver Telegram, email, and push notifications using RabbitMQ with manual acknowledgments, retry queues, and Dead-Letter Queues (DLQ).
- **Advisory TTS & AI Insights:** `bulletins` generates spoken advisory audio via TTS batch jobs; `ai-rag` segments farmer feedback, translates Khmer/English, and allows runtime LLM provider switching without restarts.

---

## 3. Core Techniques & Engineering Patterns (Starting from Starters)

1. **Spring Boot Starters & Auto-Configuration Customization:**
   - Standard starters per service (`web`, `data-jpa`, `batch`, `security`, `oauth2-resource-server`, `actuator`, `amqp`, `spring-ai-*`).
   - Selective auto-configuration exclusion (e.g., excluding `RedisRepositoriesAutoConfiguration` in `user-notify`).
   - Disabling Open Session in View (`spring.jpa.open-in-view: false`) + tuning HikariCP (`max-lifetime`, `keepalive-time`, `leak-detection-threshold`, `preparedStatementCacheQueries`) and Hibernate JDBC batching (`batch_size: 25`, `order_inserts`, `order_updates`).
2. **Spring AOP Proxy Discipline (`@Transactional` Self-Invocation Avoidance):**
   - `NotificationConsumer` delegates DB-transactional logic to `NotificationConsumerTransactionHelper` (`txHelper`) specifically so Spring's `@Transactional` proxy is never bypassed by self-invocation.
3. **Reactive Gateway Filter Chain Ordering:**
   - `DecryptionTokenFilter` (`@Order(0)`) runs before `ValidatePublicApiFilter` (`getOrder() == 1`), which runs before rate limiting (`Order 2`).
4. **Resilience4j Fault Isolation:**
   - Dedicated circuit breakers (`ipBlacklistCheckCB`, `ipBlacklistBlockCB`, `ipBlacklistDurationCB`, `checkNonceCB`, plus per-route `*-cb` breakers) isolate Redis or downstream failures.
5. **At-Least-Once Messaging (RabbitMQ):**
   - `@RabbitListener(..., ackMode = "MANUAL")` uses explicit `Channel.basicAck` / retry headers (`x-retry-count`) / DLQ routing so messages are never lost if a pod restarts mid-processing.
6. **Container & Observability Engineering:**
   - Parallel Jib image builds (`01_build-images.sh`) + OpenTelemetry Java Agent (`2.11.0`) via `JAVA_TOOL_OPTIONS` exporting traces to **Tempo**, metrics to **Prometheus**, logs via **Alloy → Loki** (`%X{traceId}, %X{spanId}`), unified in **Grafana**.

---

## 4. How to Explain This in an Interview (5-Minute Storyline)

1. **Context (30s):**  
   *"CASPEARL (`ads-cas`) is a 13-service Java 21 / Spring Boot 3 agrometeorological platform for Cambodia. It ingests satellite/forecast data, calculates flood/drought/cyclone/pest risks, generates bulletins with TTS audio, analyzes farmer feedback with Spring AI, and pushes alerts via Telegram and web."*
2. **Start from Spring Boot Starters (60s):**  
   *"Each microservice uses `spring-boot-starter-parent` and pulls in only the starters it needs—`spring-boot-starter-web` + `data-jpa` + `batch` for domain services, `spring-cloud-starter-gateway` (WebFlux/Netty) for the edge, `eureka-client` and `openfeign` for discovery/RPC, `amqp` for RabbitMQ messaging, and `spring-ai-*` for LLM integration. Auto-configuration handles embedded servers, HikariCP pooling, JWT decoding, and Actuator/Prometheus metrics."*
3. **Request Lifecycle & Security (90s):**  
   *"Every request hits `gateway` (`6063`), which resolves services from Eureka (`lb://...`). `DecryptionTokenFilter` decrypts JWE cookies (`__cas_at`) into Keycloak JWTs; `ValidatePublicApiFilter` verifies JWTs or HMAC signatures + timestamps + Redis nonces; Redis rate limiters and Resilience4j circuit breakers protect downstream services. Inside `identity`, `SecurityConfig` combines Keycloak JWTs (`KeycloakRoleConverter`), `ApiKeyAuthenticationFilter`, and `KeycloakServiceAccountOriginFilter`."*
4. **One Deep-Dive Highlight (60s):**  
   Pick your strongest area:
   - *Data/Batch:* NetCDF + PostGIS + PostgreSQL time partitioning in `weather`.
   - *Messaging/DB:* RabbitMQ manual ACK + `txHelper` proxy separation + `open-in-view: false` in `user-notify`.
   - *AI:* `AiProviderManager` runtime switching across `vLLM`, `Ollama`, `Gemini`, and `OpenAI`.
5. **What I Would Improve Next (60s):**  
   Show senior self-awareness by calling out the concrete improvements in **Section 6** below.

---

## 5. Expanded Interview Q&A

### Round 1: Spring Boot Starters, Auto-Configuration & Core Spring

#### Q1: What is a Spring Boot Starter, and how does it simplify a 13-microservice repo like `ads-cas`?
**Answer:**
> "A Spring Boot Starter is a curated dependency descriptor plus auto-configuration triggers. First, `spring-boot-starter-parent` and `spring-cloud-dependencies` manage compatible library versions across Spring Web, Security, JPA/Hibernate, Jackson, and Netty so services don't break from version mismatches. Second, `spring-boot-autoconfigure` reads `AutoConfiguration.imports` and registers beans conditionally (`@ConditionalOnClass`, `@ConditionalOnMissingBean`, `@ConditionalOnProperty`) based on what's on the classpath and in `application.properties`/`application.yml`."

#### Q2: Give concrete examples from your project where you overrode or excluded Spring Boot's auto-configuration.
**Answer:**
> "Three direct examples from the codebase:
> 1. **Overriding security (`@ConditionalOnMissingBean`):** Defining our own `SecurityFilterChain`, `JwtAuthenticationConverter`, and `CustomAuthenticationEntryPoint` beans in `identity` and `ai-rag` replaces Spring Security's default all-locked form/basic auth.
> 2. **Excluding auto-configuration:** In `user-notify/application.yaml`, we exclude `RedisRepositoriesAutoConfiguration` under `spring.autoconfigure.exclude` because we use Redis directly rather than Spring Data Redis repositories.
> 3. **Conditional beans:** `NotificationConsumer` in `user-notify` uses `@ConditionalOnProperty(name = "spring.rabbitmq.is-enabled", havingValue = "true")` so the RabbitMQ listener can be turned off cleanly in environments without RabbitMQ."

#### Q3: What happens when both `spring-boot-starter-web` and `spring-boot-starter-webflux` are in the same `pom.xml`?
**Answer:**
> "Spring Boot detects Servlet (`DispatcherServlet` / Tomcat) first and boots as a **Servlet** app unless `spring.main.web-application-type=reactive` is set.
> In our repo, both `gateway` and `weather` currently have both starters and set `web-application-type=reactive`. For `gateway`, Netty/WebFlux is required by Spring Cloud Gateway—so `spring-boot-starter-web` and Tomcat properties (`server.tomcat.*`, `spring.servlet.multipart.*`) are unused and should be removed. For `weather`, controllers execute blocking JPA/JDBC and NetCDF file I/O, so it should use `web-application-type=servlet` (and `RestClient` or a servlet-hosted `WebClient`) rather than running blocking I/O on reactive Netty event loops."

#### Q4: Why is `spring.main.allow-bean-definition-overriding=true` risky in Spring Boot?
**Answer:**
> "Since Spring Boot 2.1, bean overriding is disabled by default so duplicate bean names fail fast at startup. Enabling `allow-bean-definition-overriding=true` lets a later bean silently overwrite an earlier one, which can hide subtle bugs when two configurations or starters define beans with the same name. It's better to leave it `false` and resolve conflicts explicitly using `@Primary`, `@Qualifier`, or unique bean names."

#### Q5: What happens when a service has both `application.properties` and `application.yml`?
**Answer:**
> "Spring Boot loads both, and **`application.properties` takes precedence over `application.yml`** for any overlapping keys. For example, in `weather`, `application.properties` sets `management.endpoints.web.exposure.include=*`, which overrides `application.yml`'s stricter `include: \"health,info,metrics\"`. Keeping a single config format per service avoids accidental overrides."

#### Q6: Why do you prefer constructor injection over `@Autowired` field injection?
**Answer:**
> "Constructor injection (used with Lombok `@RequiredArgsConstructor` in `GatewayConfig`, `ApiKeyAuthenticationFilter`, and `NotificationConsumer`) enforces required dependencies as `final`, makes immutability guarantees clear, prevents `NullPointerException` in plain unit tests without a Spring context, and immediately surfaces circular dependencies at startup—unlike field `@Autowired` (which still exists in older classes like `WeatherController`)."

---

### Round 2: API Gateway, WebFlux, Rate Limiting & Resilience4j

#### Q7: Why does `gateway` use Netty/WebFlux instead of Tomcat/Servlet?
**Answer:**
> "Spring Cloud Gateway is built on Project Reactor and Netty's non-blocking event loop. An API gateway spends most of its time waiting on downstream network I/O across 10+ microservices. A non-blocking event loop handles high concurrency with a small fixed thread pool, avoiding the thread-per-request memory and context-switching overhead of blocking Servlet containers."

#### Q8: Walk through the exact `GlobalFilter` execution order in `gateway`.
**Answer:**
> "1. **`DecryptionTokenFilter` (`@Order(0)`):** Checks if the path matches `SECURE_PATHS` (`/api/v1/`, `/api/auth/me`, `/api/admin/`, `/api/feedback/`). Extracts the JWE from the `__cas_at` cookie or `Authorization` header, decrypts it via `JweService`, and mutates the request's `Authorization` header to `Bearer <decrypted_jwt>`.
> 2. **`ValidatePublicApiFilter` (`getOrder() == 1`):** Skips bypassed paths; if a valid Keycloak Bearer JWT is present, decodes it with `ReactiveJwtDecoder`. Otherwise runs HMAC + timestamp + session validation (`PublicAuthenticationValidator`) with a 3-second reactive `.timeout(...)`, and records the nonce in Redis on 2xx responses.
> 3. **`CustomRateLimitFilterFactory` (`Order 2`) + Route Filters:** Applies per-route rate limits, `rewritePath`, `circuitBreaker`, and `retry`."

#### Q9: How do you isolate Redis failures in `gateway` so Redis outages don't crash every API call?
**Answer:**
> "We use **Resilience4j** circuit breakers configured per Redis operation—`ipBlacklistCheckCB`, `ipBlacklistBlockCB`, `ipBlacklistDurationCB`, and `checkNonceCB`—configured to record `TimeoutException`, `RedisConnectionException`, and `RedisSystemException`. When Redis fails past the failure-rate threshold (e.g., 50–60% over a 10-call sliding window), the circuit opens for 10–45s so requests fail fast or fall back cleanly without hanging Netty threads."

#### Q10: Why did `/ai-rag/**` use `retryGetOnlyConfig()` while other routes used `retryConfig()`?
**Answer:**
> "AI inference (`POST`) calls are long-running and non-idempotent/expensive, so `retryGetOnlyConfig()` only retries `HttpMethod.GET` (2 retries). In contrast, `retryConfig()` retries both `GET` and `POST` (3 retries with exponential backoff). In hindsight, retrying `POST` on routes like `/alerts/**` or `/user-notify/**` can cause duplicate alerts or writes if a request timed out after hitting the server, so `POST` retries should only be allowed with an `Idempotency-Key`."

#### Q11: How does `gateway` support 2 GB file uploads for `news-publications`?
**Answer:**
> "In `GatewayConfig`, `/news-publications-upload/**` is separated from the standard `/news-publications/**` route—omitting retry and circuit-breaker buffering filters and setting `.setRequestSize(2L * 1024 * 1024 * 1024)`. That allows large multipart streams to flow through reactive buffers instead of being buffered in memory or prematurely tripped by timeouts."

---

### Round 3: Spring Security, Keycloak, JWE, HMAC & API Keys

#### Q12: How does `KeycloakRoleConverter` translate Keycloak tokens for Spring Security?
**Answer:**
> "`KeycloakRoleConverter` implements `Converter<Jwt, Collection<GrantedAuthority>>`:
> - Extracts `realm_access.roles` and prefixes them with `ROLE_` (so `hasRole("ADMIN")` / `hasAnyRole("ADMIN", "SUPER_ADMIN")` works).
> - Iterates `resource_access` per client and prefixes client roles with `PERM_` (fine-grained permissions).
> - Detects Keycloak service accounts (`preferred_username` starting with `service-account-` or `PERM_SERVICE-ACCOUNT`) and adds `ROLE_API_CLIENT` plus module-specific roles (e.g., `ROLE_WEATHER`, `ROLE_CYCLONE`)."

#### Q13: Why wrap Keycloak's JWT inside a JWE cookie (`__cas_at`)?
**Answer:**
> "A signed JWT (JWS) is only Base64-encoded—anyone with the token can decode user roles, emails, and client metadata, and storing tokens in `localStorage` exposes them to XSS. Encrypting the token as a JWE (`RSA-OAEP-256` + `A256GCM`) inside an `HttpOnly` cookie keeps claims opaque to the browser while `DecryptionTokenFilter` transparently unwraps it at the gateway so downstream services remain standard OAuth2 Resource Servers."

#### Q14: How do the two custom filters in `identity` (`SecurityConfig`) interact with Spring Security's filter chain?
**Answer:**
> "- `ApiKeyAuthenticationFilter` (`OncePerRequestFilter`) is placed **before** `UsernamePasswordAuthenticationFilter`. If `X-API-Key` and `X-API-Secret` headers are present, it validates the client, origin, active status, and expiration, and sets a `UsernamePasswordAuthenticationToken` with `ROLE_API_CLIENT` + module roles in `SecurityContextHolder`.
> - `KeycloakServiceAccountOriginFilter` is placed **after** `BearerTokenAuthenticationFilter` so that Keycloak JWT decoding has already completed and populated `SecurityContextHolder`, allowing the filter to enforce allowed web origins for service-account tokens."

#### Q15: What happens in Spring Security if a filter throws an exception vs. writing directly to `HttpServletResponse`?
**Answer:**
> "Exceptions thrown inside `FilterSecurityInterceptor` / authorization checks are caught by `ExceptionTranslationFilter` and delegated to `AuthenticationEntryPoint` (401) or `AccessDeniedHandler` (403). However, custom filters running *before* or *around* `BearerTokenAuthenticationFilter` (like `ApiKeyAuthenticationFilter`) catch exceptions themselves and write JSON directly to `response.getWriter()`—or in reactive `gateway`, write a `DataBuffer` and return early without calling `chain.filter(exchange)`."

#### Q16: What security gaps did you find when reviewing your own `SecurityConfig` and filters?
**Answer:**
> "1. **Bypassed rules:** `gateway/SecurityConfig` has `PUBLIC_ENDPOINTS = { "/**" }` with `.authorizeExchange()`/`.oauth2ResourceServer()` commented out; `alerts/SecurityConfig` has `/api/**` and `.anyRequest().permitAll()`; `identity/SecurityConfig` lists `/api/redis/get/**` and `/api/admin/keycloak/service-accounts/generate-token` as public.
> 2. **Secrets & placeholder typo:** Fallback secrets and `private.key` files are committed in the repo, and `${IDENTITY_API_KEY :Cas-pear-@123}` has a space before `:`, preventing `IDENTITY_API_KEY` from binding.
> 3. **API Secret handling:** `ApiKeyAuthenticationFilter` compares `apiSecret` in plaintext via `.equals()` and runs a synchronous DB `save()` on every request. Secrets should be hashed + verified in constant time, and `lastUsed` updated asynchronously/batched.
> 4. **HMAC Nonce race condition:** `ValidatePublicApiFilter` marks the nonce *after* downstream `chain.filter(exchange)` finishes, allowing concurrent replay during execution; it should use atomic Redis `SETNX` before forwarding."

---

### Round 4: Microservices, Eureka, OpenFeign & RabbitMQ

#### Q17: How do services communicate synchronously vs. asynchronously?
**Answer:**
> "- **Synchronous (REST):** Services register with Eureka (`discovery` on `6062`) and call each other via **OpenFeign** (`@EnableFeignClients` + `@FeignClient`, e.g., `WeatherClient`, `UserNotifyClient`, `AlertsClient`), using service IDs resolved by Spring Cloud LoadBalancer.
> - **Asynchronous (Events/Queues):** `user-notify` consumes notification payloads from **RabbitMQ** (`spring-boot-starter-amqp`) so heavy Telegram API calls, rate limits, and retries don't block the calling service (`alerts`)."

#### Q18: How does `NotificationConsumer` in `user-notify` guarantee at-least-once delivery?
**Answer:**
> "`@RabbitListener` uses `ackMode = \"MANUAL\"`. The consumer receives the RabbitMQ `Channel` and `DELIVERY_TAG`:
> - On success, it calls `basicAck` only *after* `txHelper.processNotificationInternal(...)` commits.
> - On transient errors (network timeouts, 5xx, Telegram rate limits), it tracks `x-retry-count` (up to 3 retries) and routes to a retry queue before acknowledging the original message.
> - On permanent failures (`InsufficientCreditsException`, `ResourceNotFoundException`), it handles business state and routes to a Dead-Letter Queue (DLQ) instead of endlessly requeuing."

#### Q19: Why does `NotificationConsumer` inject `NotificationConsumerTransactionHelper` instead of putting `@Transactional` on a private/internal method in the same class?
**Answer:**
> "Spring's `@Transactional` relies on **AOP proxies** (JDK dynamic proxy or CGLIB). Calling another method inside the same class (`this.processNotificationInternal(...)`) is a **self-invocation** that bypasses the proxy, so `@Transactional` wouldn't start a transaction. Moving it to a separate Spring bean (`txHelper`) ensures the call goes through the Spring proxy."

#### Q20: What are the downsides of sharing one PostgreSQL database (`caspearldb`) across multiple microservices?
**Answer:**
> "In `common-config.yml`, core services point to `jdbc:postgresql://caspearldb:54321/caspearldb`. While convenient for spatial joins and initial speed, it creates tight schema coupling, shared connection-pool contention, and risks one service's `hibernate.ddl-auto=update` breaking another service's tables. The next step toward true microservice isolation is schema-per-service (or DB-per-service like `user-notify`'s `telegramdb`) with Flyway/Liquibase migrations and API/event-based data sharing."

---

### Round 5: PostgreSQL/PostGIS, Partitioning, Spring Batch & Spring AI

#### Q21: Why use Spring Batch instead of a simple `@Scheduled` loop for weather & risk ingestion?
**Answer:**
> "Weather NetCDF files, EarthData downloads, and Telegram notification batches process large datasets where partial failures happen. **Spring Batch** provides chunk-oriented processing (read → process → write in configurable transactions), persistent job/step execution tables (`JobRepository`), restartability on failure, and `JobCompletionNotificationListener` / `StepLoggerListener` hooks for observability."

#### Q22: How does PostgreSQL partitioning work in `weather`, and why use it?
**Answer:**
> "Spatial point observations (`rainfall_daily_observation`), risk snapshots (`rainfall_risk_data`), and XML data (`weather_xml_data`) grow continuously. `PartitionScheduler` ensures partitions exist ahead of time (monthly or 10-day ranges by `created_at`) with `GIST` spatial indexes on `location` and drops expired partitions after `retentionMonths: 12`. Queries with time filters prune non-matching partitions automatically, and dropping an old partition is instant metadata DDL rather than an expensive `DELETE` + `VACUUM`."

#### Q23: How does `AiProviderManager` in `ai-rag` manage multiple LLM providers cleanly?
**Answer:**
> "Using **Spring AI**, `AiProviderManager` abstracts `vLLM` (OpenAI-compatible), `Ollama`, `Gemini`, and `OpenAI` behind Spring AI's `ChatClient`. It lazily builds and caches one `ChatClient` per provider in a `ConcurrentHashMap`, tracks the current active provider with an `AtomicReference<AiProvider>`, and exposes `switchProvider(target)` to validate configuration and swap providers at runtime with zero downtime."

---

### Round 6: Observability, Testing & Packaging

#### Q24: Explain how distributed tracing works across your services with OpenTelemetry.
**Answer:**
> "Each service sets `logging.pattern.level=%5p [${spring.application.name}, %X{traceId}, %X{spanId}]`. In Docker (`common-config.yml`), `JAVA_TOOL_OPTIONS` attaches `opentelemetry-javaagent-2.11.0.jar` from `/app/libs/` (packaged by Jib). The agent automatically propagates W3C `traceparent` headers across Spring MVC, WebFlux, Feign, JDBC, Redis, and RabbitMQ, exporting spans via OTLP to **Grafana Tempo**, while **Alloy** ships logs to **Loki** and **Prometheus** scrapes `/actuator/prometheus`—letting us jump from a Prometheus spike or Loki log line straight to the distributed trace in Grafana."

#### Q25: Why do your services use Jib (`jib-maven-plugin`) instead of standard `Dockerfile`s for most builds?
**Answer:**
> "Jib builds optimized, layered OCI/Docker images directly from Maven (`mvn compile jib:dockerBuild`) without needing a Docker daemon for the build step itself or writing boilerplate multi-stage Dockerfiles. It separates dependencies, resources, and classes into distinct layers so code-only changes rebuild and push in seconds—and it automatically places runtime JARs like `opentelemetry-javaagent` in `/app/libs/`."

#### Q26: How would you improve the testing strategy of this project?
**Answer:**
> "Right now several large services (`identity` with 80 main files and 0 tests; `alerts`, `newspublications`, `user-notify` with 1 smoke test each) lack automated regression coverage. I would build a proper test pyramid:
> - **Unit tests (JUnit 5 + Mockito):** `KeycloakRoleConverter`, `HmacUtils`, `ApiKeyAuthenticationFilter`, `DecryptionTokenFilter`, `ValidatePublicApiFilter`.
> - **Web slice tests (`@WebMvcTest` / `@WebFluxTest`):** Verify HTTP status codes, validation (`@Valid`), security rules, and `@RestControllerAdvice` responses.
> - **Integration tests (`@SpringBootTest` + Testcontainers):** Spin up real PostgreSQL/PostGIS, Redis, RabbitMQ, and Keycloak containers so repository spatial queries, partitioning, and RabbitMQ DLQ flows are verified before deployment."

---

## 6. Top Fixes to Make Before Showing the Repo in an Interview

| Priority | File(s) | Action |
|---|---|---|
| **P0** | `identity/application.properties`, `weather/application.properties`, `keys/private.key` | Remove hardcoded secrets/passwords/FTP creds/private keys from Git; rotate compromised credentials. |
| **P0** | `identity` & `gateway` `application.properties` | Fix `${IDENTITY_API_KEY :Cas-pear-@123}` → `${IDENTITY_API_KEY:...}` (remove space before `:`). |
| **P0** | `gateway/SecurityConfig.java`, `alerts/SecurityConfig.java`, `identity/SecurityConfig.java` | Re-enable JWT authorization rules; remove `/api/redis/get/**` and `/api/admin/.../generate-token` from `PUBLIC_ENDPOINTS`; remove hardcoded `X-Auth-Token: abc` in `GatewayConfig`. |
| **P1** | All `pom.xml` files | Create a root parent POM to align `user-notify` (`3.5.9` → `3.4.5` or upgrade all together), remove `spring-boot-starter-web` from `gateway`, and remove `jackson-databind:2.15.2` override in `identity`. |
| **P1** | `weather/application.properties` & `pom.xml` | Switch `weather` to `web-application-type=servlet`, use `springdoc-openapi-starter-webmvc-ui`, and merge duplicate `.properties`/`.yml` files. |
| **P1** | `RetryConfigProvider.java` | Restrict `retryConfig()` to `HttpMethod.GET` (avoid blind `POST` retries). |
| **P2** | `*/application.properties` | Limit Actuator exposure (`health,info,prometheus`), disable unrestricted `shutdown`, and add unit/Testcontainers tests for `identity` & `gateway`. |
