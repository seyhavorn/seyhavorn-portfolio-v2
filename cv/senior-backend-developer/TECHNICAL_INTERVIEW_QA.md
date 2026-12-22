# Technical Interview Prep: Senior Backend Developer

**Interview:** 18 December 2026, 10:00 AM, Vattanac Capital (Level 13)
**Focus:** Java · Spring Boot · Microservices · PostgreSQL · Redis · REST API · Security · DevOps · System Design

---

## How to use this file

1. **Tonight:** read sections 1–6 and **section 11 (your own projects)**. Interviewers almost always ask you to go deep on a project from your CV.
   - **Bulk CSV import (2M rows)** and **high-concurrency payment API** are in [ADS_CAS_INTERVIEW_QA.md](../projects/ADS_CAS_INTERVIEW_QA.md), sections 16–17.
2. **Morning:** skim the answers marked ⭐. These are the most common questions.
3. **In the interview:**
   - Give the short answer first, then an example from your own work ("In NIYEAY HR, I…").
   - If you don't know something, say so honestly and explain how you would find out. Don't guess.
   - In system design, **ask questions before drawing**: how many users, read-heavy or write-heavy, how consistent the data must be.

---

## 1. Core Java

### ⭐ Q1. What is the difference between `==` and `equals()`? Why override `hashCode()` together with `equals()`?

- `==` compares **references** (same object in memory). For primitives it compares values.
- `equals()` compares **logical equality** (same content).
- The contract: if `a.equals(b)` is true, then `a.hashCode() == b.hashCode()` must also be true.
- If you override `equals()` but not `hashCode()`, objects that are "equal" can land in different buckets of a `HashMap`/`HashSet`, so `contains()` and `get()` fail.

### ⭐ Q2. How does `HashMap` work internally?

- An array of **buckets**. Each key's `hashCode()` is spread (hashed) and mapped to a bucket index.
- Collisions are stored as a **linked list** in the bucket. When a bucket has more than 8 entries (and the table has at least 64 buckets), it becomes a **red-black tree**, so lookups are O(log n) instead of O(n).
- **Load factor 0.75:** when the map is 75% full, it **resizes** (doubles capacity) and redistributes entries.
- Average `get`/`put` is **O(1)**.
- Not thread-safe. Use `ConcurrentHashMap` for concurrent access.

### Q3. `ArrayList` vs `LinkedList`?

| | ArrayList | LinkedList |
|---|---|---|
| Structure | Dynamic array | Doubly linked list |
| Access by index | O(1) | O(n) |
| Insert/remove in middle | O(n) (shift) | O(1) once at the node, but finding it is O(n) |
| Memory | Compact | Extra pointers per node |

In practice, **`ArrayList` is almost always faster** because of CPU cache locality.

### ⭐ Q4. What are immutable objects and why use them?

- Their state cannot change after creation: `final` class, `private final` fields, no setters, defensive copies of mutable fields.
- Examples: `String`, `Integer`, Java `record`.
- **Benefits:** thread-safe without locks, safe as `HashMap` keys, easier to reason about.

### Q5. Checked vs unchecked exceptions?

- **Checked** (`IOException`, `SQLException`): the compiler forces you to handle or declare them. Use them for recoverable conditions.
- **Unchecked** (`RuntimeException`: `NullPointerException`, `IllegalArgumentException`): programming errors or business rule violations.
- In Spring, I mostly throw **custom unchecked exceptions** (e.g. `ResourceNotFoundException`) and map them to HTTP responses in a `@RestControllerAdvice`.

### ⭐ Q6. Which modern Java features (17–23) do you use?

- **Records:** immutable DTOs in one line: `record UserDto(Long id, String name) {}`
- **Sealed classes:** restrict which classes can extend a type. Useful for domain states.
- **Pattern matching** for `instanceof` and `switch`.
- **Text blocks** (`"""`) for SQL and JSON.
- **Virtual threads (Java 21):** lightweight threads managed by the JVM. Great for **I/O-bound** work like many HTTP and DB calls. Enable in Spring Boot with `spring.threads.virtual.enabled=true`.
  - Caveat: before Java 24, a virtual thread blocking inside a `synchronized` block **pins** its carrier thread. Prefer `ReentrantLock` in hot paths.

### Q7. Stream API: `map` vs `flatMap`? Intermediate vs terminal operations?

- `map`: one input → one output. `flatMap`: one input → a stream of outputs, flattened into one stream.
- **Intermediate** operations (`filter`, `map`, `sorted`) are **lazy**. Nothing runs until a **terminal** operation (`collect`, `forEach`, `count`, `reduce`).

```java
Map<String, List<Employee>> byDept = employees.stream()
    .filter(e -> e.isActive())
    .collect(Collectors.groupingBy(Employee::department));
```

### Q8. Explain JVM memory and garbage collection.

- **Heap:** objects, divided into a young generation (new objects; most die young) and an old generation (long-lived objects).
- **Stack:** one per thread; holds method frames and local variables.
- **Metaspace:** class metadata.
- **GC:** frees objects that are no longer reachable. **G1** is the default (balances throughput and pause time). **ZGC** gives very low pauses for large heaps.
- Common problems: `OutOfMemoryError` from memory leaks (static collections that keep growing, unclosed resources, caches with no limit).

---

## 2. Concurrency

### ⭐ Q9. `synchronized` vs `ReentrantLock` vs `volatile`?

- **`volatile`:** guarantees **visibility** (all threads see the latest value), not atomicity. `count++` on a volatile field is still unsafe.
- **`synchronized`:** mutual exclusion plus visibility. Simple, but you can't set a timeout or interrupt a thread waiting for the lock.
- **`ReentrantLock`:** same as `synchronized`, plus `tryLock(timeout)`, fairness and multiple conditions.
- **Atomic classes** (`AtomicInteger`, `LongAdder`): lock-free counters.

### Q10. How do you run tasks in parallel in Java?

- `ExecutorService` with a thread pool. Never create threads manually in production code.
- `CompletableFuture` for async composition:

```java
CompletableFuture<User> user = CompletableFuture.supplyAsync(() -> userClient.get(id), executor);
CompletableFuture<List<Order>> orders = CompletableFuture.supplyAsync(() -> orderClient.list(id), executor);
CompletableFuture.allOf(user, orders).join();
```

- In Spring: `@Async` with a configured `TaskExecutor`.

### Q11. What is a deadlock and how do you prevent it?

- Two threads each hold a lock the other needs, so both wait forever.
- **Prevention:** always acquire locks in the **same order**, use `tryLock` with a timeout, keep locked sections small.
- The same thing happens in **databases**: two transactions update the same rows in a different order. PostgreSQL detects it and aborts one; the application should **retry**.

---

## 3. Spring Boot

### ⭐ Q12. What are IoC and Dependency Injection?

- **IoC (Inversion of Control):** the Spring container creates and manages objects (beans) instead of your code calling `new`.
- **DI:** dependencies are given to a class from outside. I use **constructor injection** (with `final` fields). It makes dependencies explicit, supports immutability, and is easy to test with mocks.

### Q13. What are the bean scopes?

`singleton` (default, one per container), `prototype` (new instance each time), and in web apps `request`, `session`, `application`, `websocket`.

- Singleton beans are shared by all threads, so they **must be stateless** or thread-safe.

### ⭐ Q14. How does Spring Boot auto-configuration work?

- `@SpringBootApplication` = `@Configuration` + `@EnableAutoConfiguration` + `@ComponentScan`.
- Spring Boot loads auto-configuration classes listed in `META-INF/spring/...AutoConfiguration.imports`. Each one is guarded by **conditions** (`@ConditionalOnClass`, `@ConditionalOnMissingBean`, `@ConditionalOnProperty`).
- Example: if the PostgreSQL driver is on the classpath and you didn't define a `DataSource`, Boot creates one for you.
- You can override any of it by defining your own bean.

### ⭐ Q15. How does `@Transactional` work? What are the common pitfalls?

- Spring wraps the bean in a **proxy**. The proxy opens a transaction before the method and commits or rolls back after it.
- **Pitfalls:**
  1. **Self-invocation:** calling a `@Transactional` method from **another method in the same class** skips the proxy, so there is no transaction. Fix: move it to another bean.
  2. By default, it only rolls back on **unchecked exceptions** (`RuntimeException`, `Error`). For checked exceptions use `@Transactional(rollbackFor = Exception.class)`.
  3. It only works on **public** methods called through the proxy.
  4. Long transactions that call external APIs hold DB connections and locks. Keep transactions short.
- **Propagation:** `REQUIRED` (default: join the existing transaction or create one), `REQUIRES_NEW` (suspend the current one and start a new one; useful for audit logs that must be saved even if the main operation fails).
- `@Transactional(readOnly = true)` for queries: lets Hibernate skip dirty checking.

### Q16. How do you handle errors globally in a REST API?

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ProblemDetail> notFound(ResourceNotFoundException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(pd);
    }
}
```

- Use one consistent error format (RFC 7807 / 9457 `ProblemDetail`).
- Validate input with `@Valid` and Bean Validation (`@NotBlank`, `@Size`), and handle `MethodArgumentNotValidException` to return a 400 with field errors.

### Q17. How do you manage configuration for different environments?

- `application.yml` + profiles (`application-dev.yml`, `application-prod.yml`), activated with `SPRING_PROFILES_ACTIVE`.
- Secrets come from **environment variables** or a secret manager, **never** committed to Git.
- `@ConfigurationProperties` for type-safe config classes.

### Q18. What is Spring Boot Actuator?

Production endpoints: `/actuator/health`, `/metrics`, `/prometheus`, `/info`. I expose `/prometheus` with Micrometer for **Prometheus + Grafana** dashboards (as in CAS) and use `/health` for load balancer and Docker health checks.

---

## 4. JPA / Hibernate

### ⭐ Q19. What is the N+1 query problem and how do you fix it?

- You load N parents in 1 query, then accessing a lazy collection fires **1 more query per parent**, so N+1 queries in total.
- **Fixes:**
  - `JOIN FETCH` in JPQL: `select o from Order o join fetch o.items where ...`
  - `@EntityGraph(attributePaths = "items")` on the repository method
  - `@BatchSize` / `hibernate.default_batch_fetch_size` to load children in batches
  - **DTO projections** when you only need a few columns
- Detect it by enabling SQL logging or Hibernate statistics in dev.

### Q20. `LAZY` vs `EAGER` fetching? What is `LazyInitializationException`?

- `LAZY`: loaded only when accessed. `EAGER`: loaded immediately. Default: `@ManyToOne` is EAGER, `@OneToMany` is LAZY.
- I set **everything to LAZY** and fetch explicitly when needed.
- `LazyInitializationException`: you access a lazy relation **after the session or transaction is closed** (e.g. in the controller). Fix it with a fetch join or DTO inside the transaction. Do **not** enable `open-in-view` as a "fix" (I disable it: `spring.jpa.open-in-view=false`).

### ⭐ Q21. Optimistic vs pessimistic locking?

- **Optimistic:** add a `@Version` column. On update, Hibernate checks the version, and if someone else changed the row it throws `OptimisticLockException`, so you retry or show an error. Best when **conflicts are rare**.
- **Pessimistic:** lock the row in the DB (`SELECT ... FOR UPDATE`, `@Lock(PESSIMISTIC_WRITE)`). Other transactions wait. Best when **conflicts are frequent** or the result must be exact (counters, balances, sequence numbers).
- **My example:** the UYFC ticket engine generates ticket numbers with a sequence table locked by `SELECT ... FOR UPDATE`, plus a unique key per company, so numbers never clash under load.

### Q22. Flyway vs Liquibase?

Both version the database schema so every environment has the same structure. Flyway uses plain SQL files (simple). Liquibase uses changelogs (XML/YAML/SQL) with rollback support and preconditions. I used **Liquibase in NIYEAY HR (23 changesets)** and **Flyway in Directus CMS Factory**. Never change the DB schema manually in production.

---

## 5. PostgreSQL & Database Design

### ⭐ Q23. How do you find and fix a slow query?

1. Find it: `pg_stat_statements`, slow query log, or APM metrics.
2. `EXPLAIN (ANALYZE, BUFFERS)` to see the actual plan. Look for **Seq Scan** on big tables, bad row estimates, and sorts spilling to disk.
3. Fix:
   - Add the right **index** (composite, partial, covering with `INCLUDE`)
   - Rewrite the query (avoid `SELECT *`, avoid functions on indexed columns, use `EXISTS` instead of `IN` with large subqueries)
   - **Keyset pagination** instead of a large `OFFSET`
   - Run `ANALYZE` to update statistics
   - Cache the result in Redis if it is read often and changes rarely

### ⭐ Q24. Which index types do you know?

- **B-tree** (default): `=`, `<`, `>`, `BETWEEN`, `ORDER BY`.
- **GIN:** JSONB, arrays, full-text search, **trigram** (`pg_trgm`) for `LIKE '%text%'`. I used a trigram GIN index for fast **Khmer/English search** in the ticket engine.
- **GiST:** geometric and spatial data. **PostGIS** in CAS.
- **BRIN:** very large tables naturally ordered by time (logs).
- **HNSW** (pgvector): vector similarity search. Used in NIYEAY AI.
- **Composite index rule:** the order of columns matters. `(company_id, created_at)` helps `WHERE company_id = ?` but not `WHERE created_at > ?` alone.
- **Trade-off:** indexes speed up reads but slow down writes and use disk. Don't index everything.

### ⭐ Q25. What is table partitioning and when do you use it?

- Split one large logical table into smaller physical tables by a key, e.g. **by month (range partitioning)**.
- **Benefits:** queries filtered by date only scan the relevant partitions (**partition pruning**); old data can be dropped or archived instantly (`DROP` / `DETACH PARTITION` instead of a slow `DELETE`); indexes stay small.
- **My example:** in NIYEAY HR, the **attendance and timesheet tables are partitioned by month**, created automatically ahead of time, because attendance grows every day for every employee of every company.

### ⭐ Q26. Explain ACID and transaction isolation levels.

- **ACID:** Atomicity (all or nothing), Consistency (constraints always hold), Isolation (concurrent transactions don't interfere), Durability (committed data survives a crash).
- **Isolation levels in PostgreSQL:**
  - **Read Committed** (default): each statement sees data committed before it started. Non-repeatable reads are possible.
  - **Repeatable Read:** the transaction sees one snapshot. Concurrent updates to the same row cause a serialization error, so you must retry.
  - **Serializable:** behaves as if transactions ran one at a time; needs retry logic.
- Higher isolation means more safety but more conflicts and retries.

### Q27. Normalization vs denormalization?

- **Normalize** (3NF) to avoid duplicate data and update anomalies. That's the default for transactional systems.
- **Denormalize** selectively for read performance (reporting tables, counters, materialized views) when you have proven joins are the bottleneck.

### Q28. Offset vs keyset (cursor) pagination?

- `OFFSET 100000 LIMIT 20`: the DB still reads and throws away 100,000 rows, so it gets slower on later pages.
- **Keyset:** `WHERE id < :lastId ORDER BY id DESC LIMIT 20`. Speed stays constant and it's stable when new rows are inserted. Best for feeds and infinite scroll.

### Q29. How do you implement a job queue in PostgreSQL safely with many workers?

```sql
SELECT * FROM outbox
WHERE status = 'PENDING'
ORDER BY id
LIMIT 10
FOR UPDATE SKIP LOCKED;
```

`SKIP LOCKED` lets each worker take **different rows** without waiting on each other. I used this in the ticket engine's **Telegram outbox worker**, with retries and a dead-letter status.

---

## 6. Microservices & Distributed Systems

### ⭐ Q30. Monolith vs microservices: how do you choose?

| | Monolith / modular monolith | Microservices |
|---|---|---|
| Deploy | One unit, simple | Many units, needs DevOps maturity |
| Scaling | Scale everything together | Scale each service independently |
| Data | One DB, easy transactions | DB per service, distributed transactions are hard |
| Team | Small to medium team | Many teams working independently |

- **My experience covers both:**
  - **CAS:** 12 microservices. Different domains (forecasts, alerts, maps, users), different load profiles, and alerts must keep working if another part fails.
  - **NIYEAY HR:** I deliberately chose a **modular monolith** (14 modules in one Spring Boot app). A small team, strong consistency between attendance, leave and payroll data, and it's simpler to deploy. Modules have clear boundaries, so they can be extracted into services later if needed.
- Good answer: **"Start with a modular monolith. Split when there is a clear reason."**

### ⭐ Q31. Which components does a Spring Cloud microservice system need?

- **API Gateway** (Spring Cloud Gateway): single entry point, routing, auth, rate limiting.
- **Service discovery** (Eureka): services find each other without hard-coded IPs.
- **Centralized config** (Config Server or environment variables).
- **Resilience** (Resilience4j): circuit breaker, retry, timeout, bulkhead.
- **Auth** (Keycloak, OAuth2/OIDC): single sign-on, JWT validated by each service.
- **Messaging** (RabbitMQ/Kafka) for async communication.
- **Observability:** centralized logs, metrics (Prometheus/Grafana), distributed tracing (OpenTelemetry) with a trace ID across services.

This is the CAS architecture. Be ready to draw it.

### ⭐ Q32. What is a circuit breaker?

- It protects your service when a dependency is failing or slow.
- States: **Closed** (normal) → too many failures → **Open** (fail fast immediately, return a fallback) → after a wait → **Half-open** (let a few test calls through) → back to Closed if they succeed.
- Prevents **cascading failures**: threads don't pile up waiting for a dead service.
- **My example:** in the ticket engine, a circuit breaker pauses Telegram sending when Telegram is down; in NIYEAY AI, Resilience4j wraps calls to the LLM API.

### ⭐ Q33. How do you handle a transaction that spans multiple services?

- You can't use one DB transaction across services, and 2PC is avoided because it's slow and fragile.
- **Saga pattern:** a sequence of local transactions. If one step fails, run **compensating actions** (e.g. refund payment, release stock).
  - **Choreography:** services react to each other's events.
  - **Orchestration:** a central orchestrator tells each service what to do. Easier to follow for complex flows.
- **Transactional outbox:** to save data **and** publish an event reliably, write the event into an `outbox` table **in the same DB transaction**. A separate worker publishes it to the broker. This avoids "saved to DB but message lost" or the reverse.
- **Idempotent consumers:** messages may be delivered more than once, so consumers must handle duplicates (store processed message IDs).

### Q34. Synchronous (REST) vs asynchronous (messaging) communication?

- **REST:** simple, immediate response, but couples availability (if B is down, A fails).
- **Messaging (RabbitMQ):** decoupled, absorbs load spikes, retries; but eventual consistency and harder debugging.
- Use REST for queries needing an immediate answer; use messaging for notifications, long-running jobs and events. **CAS** sends Telegram alerts through **RabbitMQ**.

### Q35. RabbitMQ vs Kafka?

- **RabbitMQ:** a message broker. Smart routing (exchanges, queues), messages are removed after they're consumed. Great for **task queues and commands**.
- **Kafka:** a distributed **log**. Messages are kept for a retention period and can be **replayed**; very high throughput; ordering per partition. Great for **event streaming**, analytics and event sourcing.

### Q36. What is idempotency and why does it matter?

- An operation is idempotent if doing it several times has the same effect as doing it once.
- `GET`, `PUT` and `DELETE` should be idempotent; `POST` is not by default.
- **Payments:** the client sends an `Idempotency-Key` header; the server stores the key with the result and returns the same result on retry. Network retries then **never charge twice**.

### Q37. What is the CAP theorem?

During a network **partition**, a distributed system must choose between **Consistency** (everyone sees the latest data, or gets an error) and **Availability** (always answer, maybe with stale data). Banking balances favor consistency; social feeds favor availability.

---

## 7. Caching (Redis)

### ⭐ Q38. Which caching strategies do you know?

- **Cache-aside** (most common): read the cache → on a miss, read the DB and store it in the cache. On update: write the DB, then **delete** the cache key.
- **Write-through:** write to the cache and DB together.
- **Write-behind:** write to the cache, sync to the DB later (risk of data loss).
- In Spring: `@Cacheable`, `@CacheEvict`, `@CachePut`.

### ⭐ Q39. What are the common caching problems?

- **Stale data:** always set a **TTL**; evict on update.
- **Cache stampede:** a hot key expires and thousands of requests hit the DB at once. Fixes: a lock so only one request rebuilds it, random TTL jitter, refresh before expiry.
- **Cache penetration:** requests for keys that don't exist always hit the DB. Fix: cache empty results for a short time, or use a Bloom filter.
- **Redis down:** the app should **not fail**.
- **My example:** in NIYEAY HR I built a **two-level cache: Redis plus a Caffeine in-memory fallback**. If Redis goes down, the app keeps working with the local cache.

### Q40. What else can Redis do besides caching?

Rate limiting (counters with TTL), distributed locks, session storage, leaderboards (sorted sets), pub/sub, short-lived OTP storage.

---

## 8. REST API Design

### ⭐ Q41. What makes a good REST API?

- Resource-based URLs with nouns: `GET /api/v1/employees/{id}`, `POST /api/v1/employees`.
- Correct HTTP methods and **status codes**: `200` OK, `201` Created, `204` No Content, `400` validation error, `401` not authenticated, `403` not allowed, `404` not found, `409` conflict, `422` business rule failed, `429` too many requests, `500` server error.
- **Versioning** (`/v1/`), **pagination**, filtering and sorting.
- A consistent error format, and **OpenAPI/Swagger** documentation.
- Don't expose JPA entities directly; use **DTOs**.

### Q42. How do you implement rate limiting?

- A **token bucket** or sliding window per user, API key or IP.
- Implement it at the API gateway or with Redis counters / Bucket4j.
- Return `429 Too Many Requests` with a `Retry-After` header.
- **My example:** the UYFC API gives each **partner app its own client ID, secret and request limit**.

---

## 9. Security

### ⭐ Q43. How does JWT authentication work? How do you handle logout or revoking a token?

- After login, the server issues a signed **access token** (short-lived, e.g. 15 min) and a **refresh token** (long-lived).
- Each request sends `Authorization: Bearer <token>`; the server verifies the **signature** and **expiry**. No session lookup is needed (stateless).
- **Problem:** a JWT can't be "deleted" before it expires.
- **Solutions:** keep access tokens short; store refresh tokens in the DB or Redis so they can be **revoked**; **rotate** the refresh token on every use; keep a denylist of token IDs (`jti`) for urgent revocation.
- **My example:** NIYEAY HR has **refresh tokens that rotate and can be revoked**.

### Q44. OAuth2 / OpenID Connect with Keycloak?

- **Keycloak** is the identity provider: login, SSO, roles, MFA.
- Services are **resource servers**: they validate the JWT using Keycloak's public keys (JWKS) and read roles from the token claims.
- In Spring: `spring-boot-starter-oauth2-resource-server` plus `issuer-uri`.
- Used in **CAS** (one login across 12 services) and **NIYEAY AI**.

### ⭐ Q45. Which common vulnerabilities do you protect against?

- **SQL injection:** parameterized queries / JPA. Never concatenate SQL strings.
- **Broken access control:** check that the user owns the resource, not just that they're logged in. In multi-tenant systems, **always filter by tenant/company ID**.
- **Passwords:** hash with **BCrypt/Argon2**. Never store plain text or use MD5.
- Validate all input; restrict CORS; enforce HTTPS; keep secrets in environment variables; use rate limiting against brute force.
- Don't leak stack traces or internal errors to clients.
- **AI-specific (NIYEAY AI):** prompt-injection checks, and the agent **asks the user to confirm** before any action that changes data.

---

## 10. DevOps, Testing & Monitoring

### Q46. How do you build a good Docker image for Spring Boot?

- A **multi-stage build:** compile with a JDK image, run with a small **JRE** image. Smaller image, no build tools in production.
- Run as a **non-root user**; add a `HEALTHCHECK`; use Spring Boot **layered jars** so dependency layers are cached between builds.
- Pass configuration through environment variables.

### ⭐ Q47. Describe your CI/CD pipeline.

1. Push or open a PR → **GitHub Actions / GitLab CI** runs.
2. Build → **unit tests** → **integration tests** → code quality checks.
3. Build a Docker image and tag it with the commit SHA.
4. Deploy to **dev/staging** automatically; deploy to **production** after approval.
5. After the release: check health endpoints and **Grafana** dashboards, and roll back if needed.

### Q48. How do you deploy with zero downtime?

- **Rolling deployment:** replace instances one by one behind a load balancer (as on AWS Elastic Beanstalk for UYFC).
- **Blue-green:** run the new version alongside the old one, then switch traffic.
- Requirements: health checks, graceful shutdown (`server.shutdown=graceful`), and **backward-compatible DB migrations** (add a column first, remove the old one in a later release).

### ⭐ Q49. How do you test a Spring Boot application?

- **Unit tests:** JUnit 5 + Mockito. Test business logic in isolation, which is fast.
- **Web layer:** `@WebMvcTest` + **MockMvc**. Test controllers, validation and status codes.
- **Integration:** `@SpringBootTest` + **Testcontainers** (a real PostgreSQL in Docker), more reliable than H2 because H2 behaves differently from PostgreSQL.
- Focus on the important business logic and edge cases, not a 100% coverage number.

### Q50. How do you monitor a system in production?

- **Metrics:** Micrometer → **Prometheus** → **Grafana** dashboards (request rate, error rate, latency p95/p99, JVM memory, DB connection pool).
- **Logs:** structured JSON logs with a **trace ID**, centralized in one place.
- **Tracing:** **OpenTelemetry** to follow one request across microservices.
- **Alerts:** on error rate and latency, not only on "server down".

### ⭐ Q51. Tell me about a production incident you handled.

Prepare **one real story** in STAR format. Template:

> **Situation:** After a release, [API X] became slow / [service] went down.
> **Action:** Checked Grafana and logs → found [slow query / missing index / Redis timeout / memory leak] → applied a quick fix or rollback first, then the permanent fix.
> **Result:** Restored in [X minutes]; added [index / alert / test] so it doesn't happen again.

---

## 11. Your Own Projects (most important)

Interviewers will pick a project from your CV and ask **"why"** questions. Be ready to **draw the architecture** on paper or a whiteboard.

### CAS: 12 Spring Boot microservices (government)

- **What:** weather forecasts, flood, drought, cyclone and pest warnings, and crop advice for farmers in 4 provinces.
- **Architecture:** Gateway → Eureka → services; Keycloak SSO; PostgreSQL + **PostGIS** for map data; Redis + Caffeine cache; **RabbitMQ** → Telegram alerts; Docker + Nginx + SSL on Ubuntu; OpenTelemetry + Prometheus + Grafana.
- **Likely questions:**
  - *Why microservices here?* Separate domains and load profiles; alerts must keep working if another service fails.
  - *How do services authenticate each other?* JWTs from Keycloak, validated by each service.
  - *What happens if the notification service is down?* Messages already in RabbitMQ are safe (durable quorum queues). But `alerts` calls `user-notify` synchronously through Feign, so **new** sends fail to a fallback instead of being queued. The improvement is for `alerts` to publish events through an outbox.
  - *How did you set up the servers?* From scratch: Docker for each service, Nginx reverse proxy, domain + SSL, monitoring.
  - Full CAS deep dive, checked against the code: [ADS_CAS_INTERVIEW_QA.md](../projects/ADS_CAS_INTERVIEW_QA.md). If asked, CAS runs on **Java 21** and has **12 services plus the Eureka registry**.

### NIYEAY HR: multi-tenant modular monolith (14 modules)

- **Why a modular monolith?** Small team, strong consistency between attendance, leave, overtime and payroll; simpler to deploy. Clear module boundaries.
- **Multi-tenancy:** every query is filtered by company. Mention how you enforce it (tenant ID from the JWT, applied in the service/repository layer).
- **Monthly partitioning** of attendance and timesheets; **23 Liquibase changesets**; **Redis → Caffeine fallback**.
- **Security:** refresh token rotation and revocation, an audit log of every change, features enabled by subscription plan.

### NIYEAY AI: RAG with Spring AI + pgvector

- **RAG flow:** upload document → split into chunks → **embed** → store in **pgvector** (HNSW index) → on a question: embed the question → similarity search (**filtered by company, role, division and department**) → send the top chunks plus the question to the LLM → answer.
- **Why filter in the vector search?** So a user never sees documents they aren't allowed to, even through the AI.
- **SHA-256** duplicate detection; re-embed documents when the AI model changes.
- **Agent with 11 tools** that asks for confirmation before changing data; prompt-injection checks; retries and circuit breakers on LLM calls.

### UYFC ticket engine: concurrency

- **Ticket numbers that never clash:** a sequence table per company + `SELECT ... FOR UPDATE` + a unique constraint as a safety net.
- **Search:** `pg_trgm` GIN index for Khmer/English `LIKE '%...%'`.
- **Dashboard counts in one query:**

```sql
SELECT COUNT(*) FILTER (WHERE status = 'OPEN')     AS open,
       COUNT(*) FILTER (WHERE status = 'RESOLVED') AS resolved
FROM tickets WHERE company_id = :companyId;
```

- **Outbox + `SKIP LOCKED` worker + retries + dead-letter + circuit breaker** for Telegram.

### UYFC membership API: payments

- **Bakong KHQR flow (what the code really does):** the member card is a **Bongloy** (payment provider) account. UYFC calls Bongloy's API to **generate, verify and decode KHQR**, top up the wallet from Bakong, and transfer between members. Bongloy sends **RSA-encrypted webhooks** for incoming and outgoing Bakong transfers; we store them, decrypt, map, and push a notification. Full KHQR Q&A: [ADS_CAS_INTERVIEW_QA.md](../projects/ADS_CAS_INTERVIEW_QA.md) section 18.
- **Likely questions:**
  - *What if the callback comes twice?* **Idempotent** handling: check the current status / transaction hash before processing.
  - *What if the user pays but our server is down?* Reconcile later with a scheduled job that checks pending payments.
  - *Why separate read/write DB connections?* Reads scale on replicas; writes go to the primary.

### Directus CMS Factory: provisioning with rollback

- One API call: create the DB → run setup scripts → create the container → configure Nginx + SSL.
- **If any step fails, undo the previous steps in reverse order.** This is the **Saga / compensation** idea applied to infrastructure. Mention that term.

---

## 12. System Design Questions

**Approach (say it out loud):** 1) clarify requirements → 2) estimate scale → 3) API design → 4) data model → 5) high-level architecture → 6) bottlenecks, scaling and failure handling.

### ⭐ Design a payment system (e.g. a KHQR / wallet top-up)

- **APIs:** `POST /payments` (with an `Idempotency-Key`), `GET /payments/{id}`, `POST /webhooks/bank`.
- **Data:** `payments(id, user_id, amount, currency, status, provider_ref, idempotency_key UNIQUE, created_at)`. A **ledger** table with append-only debit/credit entries; never just update a balance number.
- **Status machine:** `PENDING → PAID / FAILED / EXPIRED`. Only valid transitions are allowed.
- **Reliability:** idempotency keys; **verify the webhook signature**; handle duplicate webhooks; a **reconciliation job** for payments stuck in PENDING; the outbox pattern to notify other services.
- **Consistency:** money must be exact. Use DB transactions, `DECIMAL`/`NUMERIC` (never `double`), and row locks or optimistic locking on balances.
- **Security:** HTTPS, auth, rate limiting, audit log.

### Design a notification system (SMS / Telegram / email)

- The API receives the request → saves it → pushes it to a **queue** (RabbitMQ) → **workers** per channel send it.
- **Provider failover:** if SMS provider A fails, switch to B (as in your **SMS gateway** project).
- Retries with exponential backoff, a dead-letter queue, rate limits per provider, user preferences and templates.

### Design a URL shortener

- `POST /shorten` → generate a short code (Base62 of an auto-increment ID, or random + uniqueness check) → store `code → long_url`.
- `GET /{code}` → **302 redirect**. Read-heavy, so **cache in Redis**.
- Scale: DB replicas for reads, a CDN, async click analytics (queue → analytics DB).

### Design a multi-tenant SaaS (like NIYEAY HR)

- **Three options:** a shared DB with a `tenant_id` column (cheapest; used in NIYEAY HR), a schema per tenant, or a DB per tenant (strongest isolation, most expensive).
- Enforce tenant filtering centrally, never per developer memory: a Hibernate filter, PostgreSQL **Row-Level Security**, or a base repository.
- Per-tenant rate limits, feature flags by plan, partitioned big tables.

---

## 13. Live Coding Practice

### Java

**Two Sum (HashMap, O(n))**

```java
public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        Integer j = seen.get(target - nums[i]);
        if (j != null) return new int[]{j, i};
        seen.put(nums[i], i);
    }
    return new int[0];
}
```

**First non-repeating character**

```java
public Character firstUnique(String s) {
    Map<Character, Integer> count = new LinkedHashMap<>();
    for (char c : s.toCharArray()) count.merge(c, 1, Integer::sum);
    return count.entrySet().stream()
        .filter(e -> e.getValue() == 1)
        .map(Map.Entry::getKey)
        .findFirst().orElse(null);
}
```

**Valid parentheses (stack)**

```java
public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        switch (c) {
            case '(' -> stack.push(')');
            case '[' -> stack.push(']');
            case '{' -> stack.push('}');
            default -> { if (stack.isEmpty() || stack.pop() != c) return false; }
        }
    }
    return stack.isEmpty();
}
```

**Streams: total salary per department, highest first**

```java
Map<String, BigDecimal> totals = employees.stream()
    .collect(Collectors.groupingBy(Employee::department,
        Collectors.reducing(BigDecimal.ZERO, Employee::salary, BigDecimal::add)));

totals.entrySet().stream()
    .sorted(Map.Entry.<String, BigDecimal>comparingByValue().reversed())
    .forEach(e -> System.out.println(e.getKey() + ": " + e.getValue()));
```

**Thread-safe singleton**

```java
public enum AppConfig {
    INSTANCE;
    // fields and methods
}
```

### SQL

**Second highest salary**

```sql
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

**Top 3 earners per department (window function)**

```sql
SELECT * FROM (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk
  FROM employees e
) t
WHERE rnk <= 3;
```

**Find duplicate emails**

```sql
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) > 1;
```

**Employees who earn more than their manager**

```sql
SELECT e.name FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
```

**Monthly attendance count per employee (last 3 months)**

```sql
SELECT employee_id, date_trunc('month', check_in) AS month, COUNT(*) AS days
FROM attendance
WHERE check_in >= date_trunc('month', now()) - INTERVAL '2 months'
GROUP BY employee_id, month
ORDER BY employee_id, month;
```

**`INNER` vs `LEFT` vs `RIGHT` vs `FULL` join:** be ready to explain with a small example (employees with and without a department).

---

## 14. Senior / Leadership Questions

### Q. How do you do code reviews?

I check correctness and edge cases first, then security (auth, input validation, tenant filtering), then performance (N+1, missing indexes), then readability and tests. I give comments as **suggestions with reasons**, not orders, and approve small PRs quickly so the team isn't blocked.

### Q. How do you estimate a task?

Break it into small tasks (API, DB, tests, deployment), estimate each, add a buffer for unknowns, and flag risks early. If a requirement is unclear, I ask the client or product owner before estimating.

### Q. How do you mentor junior or mid-level engineers?

Pair on difficult tasks, explain the **why** in code reviews, give them ownership of a feature end to end, and hold regular 1:1s on what is blocking them.

### Q. How do you handle technical debt?

Make it visible (tickets), fix it in small pieces alongside feature work (e.g. 10–20% of each sprint), and prioritize debt that causes bugs or slows the team down.

### Q. What do you do when you disagree with a technical decision?

Present data (benchmarks, risks, cost), propose a small proof of concept, and once the team decides, I commit to the decision even if it wasn't my choice.

---

## 15. Questions to ask the technical interviewer

1. What does the current backend architecture look like: monolith or microservices? Which Java and Spring Boot versions?
2. What is the biggest technical challenge the team is facing right now?
3. How do you deploy, and how often do you release to production?
4. How are code reviews and testing done in the team?
5. What would you expect me to achieve in the first 3 months?

---

## Last-minute cheat sheet

| Topic | One-line answer |
|---|---|
| N+1 | Fetch join / `@EntityGraph` / batch size / DTO projection |
| `@Transactional` pitfall | Self-invocation skips the proxy; rolls back only on unchecked exceptions by default |
| Optimistic vs pessimistic | `@Version` for rare conflicts; `FOR UPDATE` for exact counters and money |
| Slow query | `EXPLAIN ANALYZE` → index → rewrite → keyset pagination → cache |
| Partitioning | Monthly range partitions for attendance (NIYEAY HR) |
| Distributed transaction | Saga + transactional outbox + idempotent consumers |
| Circuit breaker | Closed → Open → Half-open; prevents cascading failure |
| Cache | Cache-aside + TTL + evict on update; Redis → Caffeine fallback |
| JWT revoke | Short access token + rotating, revocable refresh token |
| Payments | Idempotency key + webhook signature + reconciliation + `NUMERIC` |
| Job queue in PostgreSQL | `FOR UPDATE SKIP LOCKED` |
| Monolith vs microservices | Start modular; split when there's a clear reason (CAS vs NIYEAY HR) |

Good luck! 🍀
