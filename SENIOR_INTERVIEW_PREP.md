# Senior Backend Developer (Java / Spring Boot): Interview Prep

> How to use this file: read **Part A** first (strategy and your story), then study **Part B** topic by topic.
> Practise saying each answer out loud in about 60 seconds. For project details, see `INTERVIEW_GUIDE.md`.

---

# PART A: Strategy

## A1. What "senior" means to the interviewer
A mid-level developer answers "**what** and **how**". A senior developer also answers:
- **Why** this choice, and **what the trade-off** is (cost, complexity, consistency vs availability)
- **What can go wrong** in production (failure modes, monitoring, rollback)
- **How it scales**, and what you would do at 10x load
- **How you work with people**: code review, mentoring, disagreeing, estimating, owning incidents

**Rule:** for every technical answer, add one sentence about a trade-off or a production experience.
> "I'd use optimistic locking here. The trade-off is that the client must retry on conflict, which is fine because conflicts are rare. In CASPEARL we..."

## A2. Typical interview rounds
| Round | What they check | Section |
|---|---|---|
| Intro / project deep-dive | Can you explain your architecture and your decisions? | A3, `INTERVIEW_GUIDE.md` |
| Java + Spring technical | Depth: internals, transactions, JPA, security | B1–B8 |
| System design | Designing a scalable service end to end | B12 |
| Coding (live or take-home) | Clean code, data structures, tests | B14 |
| Behavioral / leadership | Ownership, conflict, mentoring, incidents | B15 |

## A3. Your project story (memorize)
**30-second pitch**
> "My latest project is CASPEARL, an agrometeorological platform for Cambodia. It's 13 Spring Boot 3 / Java 21 microservices behind a Spring Cloud Gateway, with Keycloak for identity, PostgreSQL/PostGIS, Redis, RabbitMQ and the Grafana observability stack. It ingests forecast and satellite data, calculates flood, drought, cyclone and pest risk per district, and alerts farmers through web and Telegram. I owned [identity and security / AI module / ... fill in your part]."

**Three stories to prepare (STAR: Situation, Task, Action, Result)**
1. **Technical decision:** JWE token in an HttpOnly cookie instead of a plain JWT in localStorage (security vs complexity).
2. **Production or reliability problem:** RabbitMQ manual ack + retry queue + DLQ so alerts aren't lost when a pod restarts. Or: Redis down → circuit breaker so the gateway doesn't hang.
3. **Scale or performance:** fast-growing observation tables → PostgreSQL time partitioning (fast queries, instant cleanup).

Also prepare: **one mistake you made and what you learned**, and **what you would redesign today** (parent POM, DB per service, Flyway, more tests, secrets in a vault).

---

# PART B: Technical topics

## B1. Core Java (Java 8 → 21)

**Q: How does `HashMap` work internally?**
> An array of buckets. `hash(key)` mixes the bits of `hashCode()` and picks the bucket index. Collisions go into a linked list. When a bucket holds more than 8 entries (and capacity ≥ 64) it becomes a red-black tree, so the worst case is O(log n) instead of O(n). When size passes capacity × load factor (0.75), it resizes by doubling. It isn't thread-safe and allows one null key.

**Q: What is the `equals`/`hashCode` contract, and why does it matter?**
> Equal objects must have the same hashCode. If you override `equals` without `hashCode`, `HashMap` and `HashSet` break. A mutable field used in hashCode is also dangerous: if it changes after insert, the object becomes "lost" in the map. For JPA entities, base equality on the ID carefully (it's null before persist) or on a natural/business key. Avoid Lombok `@Data` on entities.

**Q: `ConcurrentHashMap` vs `Collections.synchronizedMap` vs `Hashtable`?**
> `synchronizedMap` and `Hashtable` lock the whole map for every operation. `ConcurrentHashMap` (Java 8+) uses CAS plus locking only the head node of a single bucket, so reads are mostly lock-free and writes to different buckets run in parallel. It doesn't allow null keys or values. Use atomic methods like `computeIfAbsent` and `merge` instead of check-then-put.

**Q: `ArrayList` vs `LinkedList`?**
> `ArrayList` almost always wins: O(1) random access and cache-friendly memory. `LinkedList` only helps for frequent inserts and removes in the middle through an iterator, and in practice it's rarely faster.

**Q: Immutability: why, and how?**
> Immutable objects are thread-safe without locks, safe as map keys, and easier to reason about. Make the class `final`, fields `private final`, no setters, and make defensive copies of mutable inputs (`List.copyOf`). Java `record` gives you this for data carriers.

**Q: What's new in modern Java that you use?**
> - **Java 8:** lambdas, streams, `Optional`, `java.time`, `CompletableFuture`
> - **Java 11:** `var` in lambdas, `HttpClient`, `String` helpers
> - **Java 17 (LTS):** records, sealed classes, text blocks, pattern matching for `instanceof`, switch expressions
> - **Java 21 (LTS):** **virtual threads**, record patterns, pattern matching for `switch`, sequenced collections
> We use Java 21 in CASPEARL.

**Q: What are virtual threads? When should you use them, and when not?**
> Lightweight threads managed by the JVM, not the OS. Millions can exist, and a blocking call unmounts the virtual thread from its carrier OS thread. That fits I/O-heavy, thread-per-request code: you get scalability like reactive code but with simple blocking style. In Spring Boot 3.2+ it's `spring.threads.virtual.enabled=true`.
> Caveats:
> - They don't make CPU-bound work faster.
> - Don't pool them.
> - In Java 21, blocking inside `synchronized` **pins** the carrier thread (prefer `ReentrantLock`; fixed in Java 24).
> - Watch downstream limits: a DB pool of 10 connections is still 10.

**Q: Checked vs unchecked exceptions?**
> Checked exceptions must be declared or caught, and they model recoverable conditions. Unchecked (`RuntimeException`) exceptions model programming or unrecoverable errors. Modern Spring code mostly uses unchecked exceptions. Important: by default `@Transactional` **rolls back only on unchecked exceptions and `Error`**, not checked ones.

**Q: `Optional` best practice?**
> Use it as a return type to show "may be absent". Don't use it for fields, parameters or collections. Avoid `.get()`; use `orElseThrow`, `map` and `orElse`.

**Q: Stream pitfalls?**
> - Streams are lazy and single-use.
> - Avoid side effects inside them.
> - `parallelStream` uses the common ForkJoinPool, so it's bad for blocking I/O on a server.
> - Choose `toMap` with a merge function when keys can repeat.

**Q: String pool and `==` vs `equals`?**
> `==` compares references and `equals` compares content. String literals are interned in the pool. Use `StringBuilder` when concatenating in loops.

## B2. Concurrency

**Q: What does `volatile` do? Is it enough for a counter?**
> It guarantees visibility (writes go to main memory, with a happens-before relationship) and prevents reordering. It does **not** make `count++` atomic, because that's read-modify-write. Use `AtomicInteger` or `LongAdder` (better under high contention), or a lock.

**Q: `synchronized` vs `ReentrantLock`?**
> Both give mutual exclusion and visibility. `ReentrantLock` adds `tryLock` with a timeout, interruptible locking, fairness, and multiple `Condition`s, and it doesn't pin virtual threads. `synchronized` is simpler and releases automatically.

**Q: How do you size a thread pool?**
> CPU-bound work: about the number of cores. I/O-bound work: cores × (1 + wait time / compute time). Always use a **bounded queue** and a rejection policy. An unbounded queue hides overload until you hit OOM. With Java 21, consider virtual threads for I/O work instead.

**Q: `CompletableFuture`: how do you run calls in parallel?**
> ```java
> var a = CompletableFuture.supplyAsync(() -> weatherClient.get(id), executor);
> var b = CompletableFuture.supplyAsync(() -> floodClient.get(id), executor);
> return a.thenCombine(b, Report::new)
>         .orTimeout(3, TimeUnit.SECONDS)
>         .exceptionally(ex -> Report.partial());
> ```
> Always pass your own executor. The default common pool is shared and small.

**Q: What is a deadlock, and how do you prevent one?**
> Two threads each hold a lock the other needs. Prevent it by acquiring locks in a consistent global order, using `tryLock` with a timeout, and keeping lock scope small. Diagnose with a thread dump (`jstack`), which shows "Found one Java-level deadlock". The same idea applies to databases: lock rows in a consistent order.

**Q: Is `@Async` or `@Scheduled` safe in a cluster?**
> `@Scheduled` runs on **every instance**. With 3 pods the job runs 3 times. Fix it with ShedLock (a database or Redis lock) or a single scheduler instance. `@Async` needs a configured executor, and the same self-invocation proxy rule as `@Transactional` applies.

## B3. JVM and performance

**Q: What are the JVM memory areas?**
> - **Heap:** objects (young and old generations)
> - **Stack:** one per thread (frames, local variables)
> - **Metaspace:** class metadata (native memory)
> - Code cache, direct buffers

**Q: Which garbage collectors do you know?**
> - **G1:** default since Java 9; region-based, targets pause time.
> - **ZGC:** generational in Java 21; pauses under a millisecond, for large heaps and low latency.
> - **Parallel:** for throughput-focused batch work.
> Choose based on latency vs throughput needs.

**Q: A service gets OutOfMemoryError in production. What do you do?**
> 1. Check the type: heap space, metaspace, or "unable to create native thread".
> 2. Enable `-XX:+HeapDumpOnOutOfMemoryError` and analyze the dump in Eclipse MAT (dominator tree).
> 3. Check memory over time in Grafana. A sawtooth that keeps rising means a leak.
>
> Common causes: unbounded caches or maps, unbounded queues, loading whole result sets into memory (use paging or streaming), ThreadLocal leaks, and large file uploads buffered in memory. That last one is why our 2 GB upload route streams instead of buffering.

**Q: How do you run the JVM in containers?**
> Modern JVMs are container-aware. Set `-XX:MaxRAMPercentage=75` instead of a fixed `-Xmx`, and leave room for metaspace, threads and direct memory. Set the container memory limit and the CPU request.

**Q: An endpoint is slow. How do you investigate?**
> Measure, don't guess:
> 1. Use tracing (OTel/Tempo) to find which span is slow: the DB, a downstream call, or the app.
> 2. For the DB: check the slow query log, run `EXPLAIN ANALYZE`, look for missing indexes and N+1 queries.
> 3. For the app: profile with async-profiler or JFR, and check for GC pauses and thread pool saturation.
> 4. Fix the bottleneck, then measure again.

## B4. Spring Core

**Q: What are IoC and DI?**
> The container creates objects and wires their dependencies instead of the code calling `new`. The benefits are loose coupling, testability (inject mocks) and central configuration. I prefer constructor injection.

**Q: What is the bean lifecycle?**
> 1. Instantiate
> 2. Inject dependencies
> 3. `*Aware` callbacks
> 4. `BeanPostProcessor` before-initialization
> 5. `@PostConstruct` → `afterPropertiesSet` → init-method
> 6. `BeanPostProcessor` after-initialization (**AOP proxies are created here**)
> 7. Ready to use
> 8. On shutdown: `@PreDestroy` → destroy
>
> The BeanPostProcessor step is why `@Transactional` works: you get a proxy, not your raw object.

**Q: What bean scopes exist?**
> singleton (the default, one per container), prototype, request, session, application. A pitfall: injecting a prototype or request-scoped bean into a singleton gives you only one instance. Use `ObjectProvider` or a scoped proxy instead.

**Q: Are singleton beans thread-safe?**
> No. A singleton is shared by all request threads, so it must be **stateless** or use thread-safe fields. Never store request data in a field of a `@Service`.

**Q: How does Spring AOP work? JDK proxy vs CGLIB?**
> Spring wraps the bean in a proxy that runs the advice (transaction, security, cache, async) around the method call. JDK dynamic proxies work through interfaces. CGLIB creates a subclass, and Boot uses it by default. Limitations:
> - `final` and `private` methods aren't intercepted.
> - **Self-invocation** skips the proxy.

**Q: How do you handle circular dependencies?**
> Spring Boot 2.6+ fails at startup by default, which is a good thing. A circular dependency is a design smell. Fix it by extracting a third service, using events, or redesigning responsibilities. `@Lazy` is a workaround, not a fix.

**Q: `@Component` vs `@Bean`?**
> `@Component` (and `@Service`, `@Repository`) goes on your own classes and is found by component scanning. `@Bean` goes on a factory method in a `@Configuration` class, and you use it for third-party classes or when you need construction logic. Example from CASPEARL: `JwtAuthenticationConverter` and `CorsConfigurationSource`.

**Q: What are Spring application events used for?**
> They decouple modules inside one service. `@TransactionalEventListener(phase = AFTER_COMMIT)` runs only after the transaction commits, which is good for "send a notification after saving". Events are in-memory, though, and are lost if the app crashes. For guaranteed delivery, use the outbox pattern (B9).

## B5. Spring Boot

**Q: How does Spring Boot auto-configuration work?**
> `@SpringBootApplication` = `@Configuration` + `@EnableAutoConfiguration` + `@ComponentScan`. Boot loads the classes listed in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`. Each one uses conditions like `@ConditionalOnClass`, `@ConditionalOnMissingBean` and `@ConditionalOnProperty`. My own bean always wins because of `@ConditionalOnMissingBean`. To debug it, use `--debug` or `/actuator/conditions`, which shows the condition evaluation report.

**Q: How would you write a custom starter?**
> Create two modules: `xxx-spring-boot-autoconfigure` (an `@AutoConfiguration` class, `@ConfigurationProperties` and conditions, registered in the `AutoConfiguration.imports` file) and `xxx-spring-boot-starter` (dependencies only). In CASPEARL, I'd extract the shared security (`KeycloakRoleConverter`, error handlers, CORS) into a `caspearl-security-starter` so all 13 services stop copy-pasting it. That's a strong senior answer.

**Q: What is the configuration priority order?**
> From high to low:
> 1. Command-line arguments
> 2. Environment variables
> 3. Profile-specific files (`application-prod.yml`)
> 4. Default `application.yml`
>
> Files outside the jar override files inside it. Use `@ConfigurationProperties` (type-safe, validated with `@Validated`) instead of many `@Value` annotations.

**Q: How do you use profiles?**
> `spring.profiles.active=prod`, `application-{profile}.yml`, and `@Profile` on beans. Keep secrets out of profiles. Use environment variables, Vault or Kubernetes Secrets.

**Q: What's new in Spring Boot 3?**
> - Java 17 baseline and the move from `javax.*` to **`jakarta.*`**
> - `ProblemDetail` (RFC 7807) errors
> - Micrometer Observation for tracing
> - GraalVM native image / AOT
> - 3.1: Docker Compose and Testcontainers `@ServiceConnection`
> - 3.2: **virtual threads**, `RestClient`, `JdbcClient`

**Q: How do you do graceful shutdown and health probes?**
> Set `server.shutdown=graceful` so in-flight requests finish. Use Actuator `liveness` (restart me if this fails) and `readiness` (don't send me traffic yet). Readiness should include critical dependencies like the database. Liveness should **not**, or a database outage restarts every pod.

**Q: Which actuator endpoints are safe to expose?**
> Only `health`, `info` and `prometheus`. Put the management endpoints on a separate port or protect them. Never expose `env`, `heapdump` or `shutdown` publicly.

## B6. Data: JPA, Hibernate, transactions

**Q: What is the N+1 problem, and how do you fix it?**
> You load N parents with one query, then lazy-loading the children runs N more queries. Detect it with SQL logs, Hibernate statistics, or a test that counts queries. Fixes:
> - `JOIN FETCH` in JPQL
> - `@EntityGraph`
> - `hibernate.default_batch_fetch_size` (batches into `IN (...)` queries)
> - DTO projections for read-only screens
>
> Careful: `JOIN FETCH` on a collection combined with pagination makes Hibernate paginate **in memory** (warning HHH90003004).

**Q: `FetchType.LAZY` vs `EAGER`?**
> Default everything to LAZY (note that `@ManyToOne` is EAGER by default, so change it). EAGER loads data you often don't need and can't be turned off per query. Load what each use case needs with fetch joins or entity graphs.

**Q: What causes `LazyInitializationException`, and what is Open Session in View?**
> Accessing a lazy association after the session is closed. OSIV keeps the session open through view rendering, which hides the problem and holds a DB connection for the whole request. I disable it (`spring.jpa.open-in-view=false`, as in `user-notify`) and load the needed data in the service layer, returning DTOs.

**Q: What are the entity states?**
> Transient (new), Managed (in the persistence context), Detached, Removed. Managed entities get **dirty checking**: changes are flushed automatically at commit, with no `save()` needed. A common bug is modifying a managed entity "just to read it" and having it saved unexpectedly.

**Q: How does `@Transactional` work? Which pitfalls do you know?**
> A proxy starts a transaction, commits on success, and rolls back on a `RuntimeException`. Pitfalls:
> 1. **Self-invocation** skips the proxy. We fixed this with `txHelper` in `user-notify`.
> 2. It only works on `public` methods (with proxies).
> 3. **Checked exceptions don't roll back** unless you use `rollbackFor = Exception.class`.
> 4. Catching an exception inside the method hides it from the proxy.
> 5. Long transactions that include remote HTTP calls hold DB connections and locks. Keep remote calls outside the transaction.
> 6. Use `readOnly = true` for queries (optimizations and routing).

**Q: What propagation types do you use?**
> - `REQUIRED` (default): join the existing transaction or create one.
> - `REQUIRES_NEW`: suspend the current one and start a new one. Good for audit logs that must be saved even if the main transaction rolls back.
> - `NESTED`: savepoint.
> - `MANDATORY`, `SUPPORTS`, `NOT_SUPPORTED`, `NEVER`: less common.

**Q: Isolation levels and anomalies?**
> | Level | Prevents |
> |---|---|
> | READ UNCOMMITTED | nothing |
> | READ COMMITTED (Postgres default) | dirty reads |
> | REPEATABLE READ | + non-repeatable reads (in Postgres, snapshot isolation also prevents phantoms) |
> | SERIALIZABLE | everything; may throw serialization failures, so retry |
>
> Higher isolation means more conflicts or locking and less throughput.

**Q: Optimistic vs pessimistic locking?**
> **Optimistic:** a `@Version` column. The update checks the version, and on conflict you get `ObjectOptimisticLockingFailureException`, so retry or tell the user. It's best when conflicts are rare (most web apps).
> **Pessimistic:** `@Lock(PESSIMISTIC_WRITE)` → `SELECT ... FOR UPDATE`, which blocks others. Use it for hot rows with frequent conflicts, such as account balances or the **credits** in `user-notify`. Add a lock timeout.

**Q: How do you insert or update large amounts of data fast?**
> - JDBC batching (`hibernate.jdbc.batch_size`, `order_inserts`).
> - Don't use `IDENTITY` IDs for batch inserts, because they disable batching. Use `SEQUENCE` with pooled allocation.
> - Flush and clear the persistence context every N rows.
> - For really large loads, use `JdbcTemplate.batchUpdate` or PostgreSQL `COPY`.
> - Spring Batch chunking is what we use for NetCDF ingestion.

**Q: Should you use `ddl-auto=update` in production?**
> No. Use **Flyway or Liquibase**: versioned, reviewed, repeatable migrations, with `ddl-auto=validate`. For zero-downtime changes, use expand/contract: add the new column → deploy code that writes both → backfill → switch reads → drop the old column.

**Q: How do you design indexes?**
> Index columns used in WHERE, JOIN and ORDER BY. In a composite index, order matters (leftmost prefix; put equality columns before range columns). Use covering indexes, partial indexes (`WHERE active`), and GiST for spatial data (we use it in PostGIS). Indexes cost write speed and storage. Verify with `EXPLAIN ANALYZE`.

**Q: How do you paginate large tables?**
> `OFFSET` gets slow on deep pages. Use **keyset (cursor) pagination**: `WHERE id > :lastId ORDER BY id LIMIT 50`. Also, `Page` runs an extra count query, so use `Slice` when you don't need the total.

## B7. Spring Security

**Q: How does the Spring Security filter chain work?**
> `DelegatingFilterProxy` → `FilterChainProxy` → a `SecurityFilterChain` that matches the request → an ordered list of filters: CORS, CSRF, authentication (e.g. `BearerTokenAuthenticationFilter`), `ExceptionTranslationFilter`, `AuthorizationFilter`. Authentication puts an `Authentication` into the `SecurityContextHolder` (a ThreadLocal). In CASPEARL I added a custom API-key filter before `UsernamePasswordAuthenticationFilter`.

**Q: What's the difference between authentication and authorization, and between 401 and 403?**
> Authentication is who you are; failure gives **401** (`AuthenticationEntryPoint`). Authorization is what you're allowed to do; failure gives **403** (`AccessDeniedHandler`).

**Q: What are the OAuth2 roles and flows?**
> Roles: resource owner (user), client (app), authorization server (Keycloak), resource server (my APIs).
> Flows:
> - **Authorization Code + PKCE** for browser and mobile users (recommended).
> - **Client Credentials** for service-to-service calls (our service accounts).
> - The **password grant is deprecated** (OAuth 2.1 removes it). In CASPEARL we used it in identity for a custom login UI. The trade-off is that the app sees user passwords, and I'd migrate to Authorization Code + PKCE.
>
> Being honest about this shows senior judgment.

**Q: How does JWT validation work in a resource server?**
> The service downloads the public keys from Keycloak's JWKS endpoint (and caches them), verifies the signature, then checks `exp`, `iss` and `aud`. It's stateless, with no call to Keycloak per request.
> Downside: you **can't revoke** a JWT before it expires. Mitigate with short access-token lifetimes (5–15 minutes) plus refresh tokens, or a denylist in Redis.

**Q: Why would you disable CSRF?**
> CSRF attacks rely on the browser sending cookies automatically. A stateless API using an `Authorization: Bearer` header is safe. **If you put tokens in cookies (like our JWE cookie), CSRF matters again.** Then use SameSite cookies plus a CSRF token, as our gateway's `CsrfCookieFilter` does.

**Q: How should passwords be stored?**
> Never plain text and never a plain hash. Use an adaptive slow hash: **BCrypt or Argon2** via `PasswordEncoder`. API secrets should also be stored hashed and compared in constant time.

**Q: How do you secure a public API?**
> TLS, authentication (OAuth2 or API key), rate limiting, input validation, request signing (HMAC + timestamp + nonce to stop replays, like CASPEARL), CORS allowlist, no stack traces in responses, audit logs, and least privilege.

**Q: How does method security work?**
> `@EnableMethodSecurity` plus `@PreAuthorize("hasRole('ADMIN')")` or `@PreAuthorize("#userId == authentication.name")` for ownership checks. It's also proxy-based.

## B8. REST API design

**Q: What makes a good REST API?**
> - Nouns for resources (`/alerts/{id}`)
> - Correct HTTP methods and status codes (201 + `Location`, 204, 400, 401, 403, 404, 409, 422, 429)
> - Consistent error format (RFC 7807 `ProblemDetail`)
> - Pagination, filtering and sorting
> - Versioning (`/api/v1`)
> - Validation (`@Valid`)
> - OpenAPI docs

**Q: What does idempotency mean, and how do you make POST safe to retry?**
> GET, PUT and DELETE are idempotent by definition. POST is not. Have the client send an `Idempotency-Key` header. The server stores the key with the result (Redis or DB with a unique constraint) and returns the stored result on a repeat. This matters when the gateway retries, and it's why I'd restrict the CASPEARL gateway to retrying only GET.

**Q: How do you version an API?**
> URI (`/v1`, simple and visible, which we use), a header, or a media type. Make additive changes without a version bump, and only bump for breaking changes. Deprecate with notice.

**Q: When would you use REST, gRPC, GraphQL or messaging?**
> - **REST:** public and simple CRUD.
> - **gRPC:** internal, high-performance, strongly typed, streaming.
> - **GraphQL:** flexible client-driven queries.
> - **Messaging:** async work, decoupling, spreading load over time.

**Q: How do you handle file uploads and downloads?**
> Stream them instead of loading them into memory. Set size limits and validate content type. For very large files, use pre-signed object storage URLs (MinIO/S3) so files skip the app entirely.

## B9. Microservices and distributed systems

**Q: When should you NOT use microservices?**
> Small team, unclear domain boundaries, early product. Microservices add network failures, distributed data and operational cost. A **modular monolith** is often the better start. Being honest here is a senior signal: "In CASPEARL, 13 services gave us independent deploys for the heavy batch services, but it also cost us duplicated config, version drift and a shared DB. A few services could be merged."

**Q: How do you split services?**
> By business capability and bounded context (DDD), not by technical layer. Each service owns its data. Watch for chatty services or always deploying them together, which means the boundary is wrong.

**Q: How do you keep data consistent across services without distributed transactions?**
> Use a **saga**: a sequence of local transactions with compensating actions.
> - Choreography: services react to each other's events. Simple but harder to trace.
> - Orchestration: a central coordinator. Clearer, but adds a component.
>
> Accept **eventual consistency**. Avoid 2PC/XA (slow, fragile).

**Q: What is the transactional outbox pattern?**
> The problem is a dual write: saving to the DB and publishing to RabbitMQ or Kafka isn't atomic, so one can succeed and the other fail. The fix: in the **same DB transaction**, write the event to an `outbox` table. A separate relay (a poller or Debezium CDC) publishes it, then marks it sent. That gives at-least-once delivery, so consumers must be idempotent. I'd apply this to alerts → user-notify.

**Q: What delivery guarantees exist?**
> At-most-once (may lose messages), at-least-once (may duplicate, the usual choice), exactly-once (only within limits, e.g. Kafka transactions). In practice: **at-least-once + idempotent consumers** (store processed message IDs, or use unique constraints).

**Q: Which resilience patterns do you use?**
> - **Timeouts** on every remote call (the most important one)
> - **Retry** with exponential backoff + jitter, only for idempotent operations
> - **Circuit breaker** to fail fast when downstream is broken
> - **Bulkhead** to isolate thread pools
> - **Rate limiter**
> - **Fallback**
>
> All of these are in CASPEARL with Resilience4j.

**Q: How does service discovery work?**
> Services register with Eureka and send heartbeats. Clients get the registry and load-balance on the client side (Spring Cloud LoadBalancer). On Kubernetes, you'd usually drop Eureka and use Kubernetes Services and DNS.

**Q: What does an API gateway do?**
> One entry point for routing, auth, rate limiting, CORS, TLS termination and request aggregation. Risks: a single point of failure (run multiple instances) and putting too much business logic in it.

**Q: What is CAP?**
> During a network partition you choose consistency or availability. Most of our read paths (forecasts) prefer availability, serving cached or stale data. Credits or payments prefer consistency.

**Q: How do you trace a request across services?**
> A correlation or trace ID travels in the W3C `traceparent` header and appears in every log line through MDC. We use the OpenTelemetry agent → Tempo, logs → Loki, metrics → Prometheus, all in Grafana.

**Q: How do you share config across services?**
> Spring Cloud Config, Kubernetes ConfigMaps and Secrets, or Vault for secrets. Don't copy secrets into each service's properties file.

## B10. Messaging (RabbitMQ vs Kafka)

**Q: RabbitMQ vs Kafka?**
> | | RabbitMQ | Kafka |
> |---|---|---|
> | Model | Broker pushes; messages are removed after ack | Distributed log; consumers pull with offsets |
> | Strength | Routing (exchanges), per-message ack, task queues | Very high throughput, replay, event streaming |
> | Ordering | Per queue | Per **partition** (use a key for order per entity) |
> | Use | Commands and notifications (our alerts) | Event sourcing, analytics, high-volume streams |

**Q: How do you handle a poison message?**
> Retry a limited number of times with backoff, then send it to a **DLQ**. Alert on DLQ size and have a replay tool. This is what `user-notify` does with `x-retry-count`.

**Q: How do you keep message order and scale consumers?**
> In Kafka: partition by key (e.g. `userId`), and you get one consumer per partition in a consumer group. In RabbitMQ: a single active consumer, or consistent-hash exchanges.

**Q: What is consumer lag, and what do you do about it?**
> The difference between produced and consumed messages. Monitor it. Scale consumers (up to the partition count), optimize processing, batch work.

## B11. Caching and Redis

**Q: What caching strategies do you know?**
> - **Cache-aside:** the app reads from the cache, and on a miss loads from the DB and puts it in the cache. The most common.
> - **Write-through / write-behind.**
> - TTL plus explicit eviction on update.
>
> Spring: `@Cacheable`, `@CacheEvict`, with a Caffeine local cache or Redis distributed cache.

**Q: Cache problems?**
> - **Stampede:** many misses at once. Fix with locking, request coalescing, or early or random refresh.
> - **Penetration:** keys that don't exist. Cache null results or use a bloom filter.
> - **Avalanche:** many keys expire together. Add jitter to TTLs.
> - **Staleness:** choose a TTL based on the business. Forecasts can be minutes old; credits can't be cached.

**Q: Local vs distributed cache?**
> Local (Caffeine) is fastest, but each pod has its own copy, so they can be inconsistent. Distributed (Redis) is shared but adds a network hop. A two-level cache combines them.

**Q: What else is Redis used for?**
> Rate limiting (token bucket with an atomic Lua script), distributed locks (`SET NX PX`, or Redisson; be careful with lock expiry), sessions, nonces (CASPEARL replay protection; use `SET NX` atomically **before** processing), leaderboards, pub/sub.

## B12. System design

**Framework (use it in every design question, about 45 minutes):**
1. **Requirements (5 min):** functional, non-functional (scale, latency, availability, consistency), and what's out of scope. Ask questions!
2. **Estimates (3 min):** users, QPS (peak about 2–3× average), storage per year.
3. **API (5 min):** main endpoints.
4. **Data model (5 min):** entities, SQL or NoSQL, keys and indexes.
5. **High-level design (10 min):** client → LB/gateway → services → DB, cache, queue.
6. **Deep dive (10 min):** the bottleneck. Scaling, caching, partitioning, consistency, failure handling.
7. **Wrap-up (5 min):** monitoring, security, trade-offs, what you'd do next.

**Useful numbers:** 1 day ≈ 86,400 s ≈ 10⁵ s. 1M requests/day ≈ 12 QPS. One PostgreSQL instance handles roughly thousands of simple QPS. A Redis instance handles about 100k ops/s.

### Practice 1: Notification system (relates directly to your project)
> Requirements: send alerts to millions of users through Telegram, SMS, email and push, with priority and user preferences.
> - The **Notification API** validates, stores the request, and publishes to a queue (outbox).
> - One **topic or queue per channel** and priority, so a slow SMS provider doesn't block urgent Telegram alerts.
> - **Channel workers** scale on their own, respect provider rate limits (token bucket), retry with backoff, and use a DLQ.
> - **Idempotency key** per (user, alert) so a retry doesn't send twice.
> - Store preferences and templates. Track delivery status.
> - Monitor queue lag, success rate per channel, and DLQ size.
> - Scale: partition by userId, and batch provider calls.

### Practice 2: Rate limiter (you built one)
> Algorithms:
> - Fixed window: simple, but has bursts at the window edge.
> - Sliding window log or counter.
> - **Token bucket**: allows bursts and keeps a steady rate.
>
> Store it in Redis with an atomic Lua script, keyed by user, API key or IP. Return `429` with a `Retry-After` header. Decide whether to fail open or fail closed if Redis is down; our gateway uses a circuit breaker.

### Practice 3: URL shortener
> Base62 ID from a counter or snowflake ID (avoids collisions) vs a hash (needs a collision check). Very read-heavy, so put a cache in front, use a 301 or 302 redirect (302 if you want analytics), and send analytics asynchronously to a queue. Shard by ID.

### Practice 4: Weather data ingestion pipeline (your domain)
> Scheduled fetch from FTP/NOAA → store raw files in object storage → batch parse (Spring Batch, chunked, restartable) → compute risk per district (PostGIS) → write to partitioned tables → refresh caches → publish a "forecast updated" event → alert service checks thresholds.
> Make each step **idempotent** (re-running a day overwrites instead of duplicating).

### Other common prompts
Payment / wallet (consistency, idempotency, ledger), order system (saga), file storage, chat (WebSocket), job scheduler, feed/timeline.

## B13. Testing and quality

**Q: What's your testing strategy?**
> A test pyramid:
> - Many **unit tests** (JUnit 5 + Mockito, fast, no Spring)
> - **Slice tests**: `@WebMvcTest` for controllers, security and validation; `@DataJpaTest` for repositories
> - Fewer **integration tests**: `@SpringBootTest` + **Testcontainers** with real Postgres, Redis, RabbitMQ (`@ServiceConnection` in Boot 3.1+)
> - **Contract tests** between services (Spring Cloud Contract or Pact)
> - A few end-to-end tests

**Q: Why Testcontainers instead of H2?**
> H2 behaves differently from PostgreSQL (SQL dialect, PostGIS, JSONB, locking). Testing against the real engine catches real bugs.

**Q: What do you check in a code review?**
> Correctness and edge cases, tests, security (input validation, authorization, secrets), transaction boundaries, N+1 queries, error handling, naming and readability, backward compatibility of APIs and DB migrations. Be kind and specific, and separate blocking comments from nits.

**Q: What is your CI/CD setup?**
> Build → unit tests → static analysis (SonarQube, SpotBugs) → dependency and security scan (OWASP, Trivy) → integration tests → build image → deploy to staging → smoke tests → production with rolling or blue-green deployment and quick rollback.

## B14. Coding round

**Typical problems:** two-sum, valid parentheses, LRU cache (`LinkedHashMap` with `accessOrder=true` + `removeEldestEntry`, or HashMap + doubly linked list), top-K frequent (heap), merge intervals, group anagrams, string compression, BFS/DFS on a grid, sliding window (longest substring without repeats), binary search.

**Senior-level practical tasks:**
- Implement a thread-safe rate limiter or cache with TTL.
- Design classes for a parking lot or a vending machine (SOLID, design patterns).
- Build a small REST endpoint with validation, a service, a repository and a test.

**How to behave during the round:**
1. Restate the problem and confirm the edge cases.
2. Explain the brute-force approach, then optimize, and state the time and space complexity.
3. Write clean code: good names, small methods.
4. Test it with examples, including edge cases (empty, null, duplicates, large input).
5. Think out loud.

**Design patterns to know, with an example from your code:**
| Pattern | Example |
|---|---|
| Builder | `KeycloakAuthBuilder`, Lombok `@Builder` |
| Factory | `KeycloakClientFactory`, `AiProviderManager` creating `ChatClient`s |
| Strategy | AI providers (OpenAI / Gemini / Ollama) behind one interface |
| Proxy | Spring AOP (`@Transactional`) |
| Template Method | `OncePerRequestFilter.doFilterInternal` |
| Chain of Responsibility | Security filter chain, gateway filters |
| Observer | Spring events, RabbitMQ consumers |
| Circuit Breaker | Resilience4j |

**SOLID in one line each:** Single responsibility, Open for extension and closed for modification, Liskov substitution, Interface segregation, Dependency inversion (depend on interfaces, e.g. `IKeycloakAuthService`).

## B15. Behavioral and leadership (senior roles weigh this heavily)

Answer with **STAR** and use real CASPEARL examples. Prepare 1–2 stories for each:

| Question | Your angle |
|---|---|
| Tell me about a hard technical problem. | Securing browser tokens (JWE + HttpOnly) or lost notifications (manual ack + DLQ) |
| A production incident you handled? | What broke, how you found it (Grafana/traces), the fix, the **postmortem and prevention** |
| You disagreed with a teammate or lead? | Show data, listen, find a compromise, commit once it's decided |
| How do you mentor juniors? | Code reviews that explain why, pair programming, docs (your `KEYCLOAK.md`, `API_KEY.md`) |
| How do you handle tech debt? | Make it visible, link it to business risk, fix it bit by bit alongside features (e.g. secrets cleanup, tests) |
| A mistake you made? | Be honest. Example: secrets committed to the repo or missing tests → what you changed afterwards |
| A tight deadline? | Cut scope, not quality; tell stakeholders early |
| Why are you leaving / why us? | Growth, scale, the domain. Stay positive. |
| Where do you see yourself in 3 years? | Tech lead or architect, owning system design and mentoring |

## B16. Questions to ask them
- "What does the architecture look like: monolith, microservices? What are the biggest technical challenges right now?"
- "How do you deploy and monitor? How often do you release?"
- "What does on-call and incident handling look like?"
- "What would success look like for this role in the first 6 months?"
- "How are technical decisions made? Is there an RFC or ADR process?"
- "What's the team structure, and how many seniors are there?"

---

# PART C: Plan

## C1. 7-day study plan
| Day | Focus |
|---|---|
| 1 | Part A: write and say your pitch plus the 3 STAR stories. Read `INTERVIEW_GUIDE.md`. |
| 2 | B1–B3: Java, concurrency, JVM |
| 3 | B4–B5: Spring Core and Boot (proxies, lifecycle, auto-configuration) |
| 4 | B6: JPA and transactions (very commonly asked). Practise explaining N+1 and `@Transactional` pitfalls. |
| 5 | B7–B9: security, REST, microservices (outbox, saga, idempotency) |
| 6 | B12: system design. Do 2 practice designs out loud with a timer. |
| 7 | B14–B15: 3 coding problems, behavioral rehearsal, rest |

## C2. Interview-day checklist
- [ ] Draw the CASPEARL diagram from memory in 2 minutes
- [ ] Know your exact role and contributions (use "I" for your own work)
- [ ] Have 3 STAR stories, 1 mistake and 1 "what I'd redesign" ready
- [ ] Have 3 questions to ask them
- [ ] Remote setup: camera, mic, IDE ready, a diagram tool open (Excalidraw)
- [ ] When you don't know: "I haven't used X in production, but here's how I'd approach it..." Never bluff.
