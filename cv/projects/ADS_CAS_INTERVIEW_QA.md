# CAS (`ads-cas`): Interview Q&A

> **Project:** Cambodia Agrometeorological Service, a live government platform (cas.appchamka.com)
> **My role:** Backend & DevOps Engineer
> **Stack (from the code):** Java 21 · Spring Boot 3.4.5 (`user-notify` on 3.5.9) · Spring Cloud 2024 (Gateway, Eureka, OpenFeign, Resilience4j) · Keycloak 26 · PostgreSQL 17 + PostGIS (pgvector provisioned) · Redis 7 · RabbitMQ 3.13 · Spring Batch · OpenTelemetry · Prometheus · Grafana · Loki · Tempo · Docker Compose on Ubuntu

---

## ⚠️ Read first: keep your story consistent

| Topic | What the code says | What your CV says | What to say |
|---|---|---|---|
| Number of services | 13 Maven modules | "12 microservices" | **"12 services plus the Eureka registry"**: gateway, identity and 10 domain services, plus `discovery`. This matches both. |
| Java version | **Java 21** | "Java 22" on the CAS project | Say **Java 21** if asked. Fix the CV when you can. |
| pgvector / RAG | Extension provisioned; **no vector store in `ai-rag` yet** | n/a | "The retrieval step is designed; production today is prompt-based classification." |

**Confidentiality:** CAS is a live government system. In the interview you can talk about the architecture, patterns and trade-offs. **Don't** share client secrets, realm or config names, or specific unfixed security weaknesses. Section 13 tells you how to phrase improvements safely.

---

## 1. Your pitch

### 30 seconds

> "CAS is an agrometeorological platform for Cambodia. It collects weather and GIS data, calculates flood, drought, cyclone and pest risk, and sends warnings and crop advice to farmers through a public website and Telegram.
> It's built as 12 Spring Boot services behind a Spring Cloud Gateway with Keycloak, uses PostgreSQL with PostGIS, Redis and RabbitMQ, and is fully observable with OpenTelemetry and Grafana. I worked on the backend services and set up the servers from scratch with Docker."

### Deep dives to know cold (pick 2–3)

1. **RabbitMQ retry and dead-letter flow**: handling Telegram `429` rate limits without losing messages (sections 6 and 14).
2. **Gateway security**: JWE cookie, HMAC-signed public APIs, nonce replay protection, Redis rate limiting (section 4).
3. **Spring Batch flood-risk job**: plus the **parity test** against the Python reference model (sections 8 and 11).

---

## 2. Architecture: be able to draw this

```text
                   Browser / Mobile / Partner (API key)
                                  │
                                  ▼
                         Nginx (SSL, domain)
                                  │
                                  ▼
   ┌────────────────── gateway (Spring Cloud Gateway, WebFlux) ──────────────────┐
   │  rate limit (Redis) · HMAC check · JWE → JWT · circuit breaker · retry      │
   └──────────────┬──────────────────────────────────────────────┬───────────────┘
                  │  lb:// via Eureka (discovery)                │
        ┌─────────┴────────┐                                     ▼
        ▼                  ▼                        identity ── Keycloak
   weather ◄── flood, alerts, bulletins (Feign)     (login, API keys, JWE)
   drought · cyclone · pestdisease · newspublications · ai-rag
                  │
                  ▼ (Feign)
               alerts ──► user-notify ──► RabbitMQ ──► Telegram Bot API

   Data:   PostgreSQL 17 + PostGIS (shared caspearldb) · Keycloak DB · Telegram DB · Redis
   Ops:    OpenTelemetry agent → Tempo · Prometheus · Alloy → Loki · Grafana
```

### Services

| Group | Service | What it does |
|---|---|---|
| Platform | `discovery` | Eureka service registry |
| Platform | `gateway` | Single entry point: routing, security, rate limiting, resilience |
| Platform | `identity` | Login through Keycloak, API keys, JWE encryption and decryption, public session init |
| Domain | `weather` | Core weather data; other services read from it |
| Domain | `flood` | Flood risk from DEM and river GIS data, rainfall, sensors |
| Domain | `drought`, `cyclone`, `pestdisease` | Hazard monitoring and risk calculation |
| Domain | `alerts` | Creates warnings and sends them out |
| Domain | `bulletins` | Bulletins with text-to-speech audio (Azure / Google TTS) |
| Domain | `newspublications` | News and publications CMS, large file uploads |
| Domain | `ai-rag` | Classifies farmer feedback with an LLM (vLLM / Ollama / Gemini / OpenAI) |
| Notification | `user-notify` | Telegram bot, notification queue, message credits |

---

## 3. Architecture questions

### ⭐ Q1. Why microservices instead of a monolith?

**Say this:** The domains have very different **runtime profiles**, and we needed **fault isolation**.

**Details:**
- GIS services (`flood`, `weather`, `drought`…) load big raster and vector files (DEM `.tif`, river `.gpkg`) and need up to **8 GB RAM** each.
- `ai-rag` waits up to **120 seconds** for LLM responses.
- `user-notify` is small (1 GB) and event-driven.
- In one monolith, a heavy GIS job or a slow LLM call could slow down login or alert delivery. Separate containers give each service its own memory limit and failure boundary.

**Be honest about the cost:** more operational work, distributed debugging (which is why we invested in tracing), and data consistency across services.

### Q2. How did you decide the service boundaries?

By **business capability**: flood, drought, cyclone and pest are separate expert domains with separate data sources. And by **runtime profile**: GIS memory, LLM latency, notification throughput.
Warning sign of a bad split: two services that always change and deploy together.

### Q3. Eureka vs Kubernetes service discovery?

- **Eureka** is **client-side** discovery: the client gets the list of instances and load-balances itself. It works well with Docker Compose.
- In **Kubernetes**, DNS plus Services give **server-side** discovery, so Eureka would be removed (or replaced with `spring-cloud-kubernetes`) in a migration.

---

## 4. Gateway & security

### ⭐ Q4. How does a request get from the client to a service?

1. Nginx terminates SSL → **Spring Cloud Gateway** (reactive, WebFlux).
2. The gateway runs its filters: rate limit → authentication (HMAC for public APIs, JWE/JWT for secure APIs) → route.
3. Routes use `lb://SERVICE-NAME`, so **Eureka** finds an instance and the gateway load-balances.
4. Domain services are **not exposed** to the internet; they live on an internal Docker network.

### ⭐ Q5. How do authentication and authorization work?

**Keycloak 26** is the identity provider. The `identity` service supports **three flows**:
1. **Login API:** `identity` → Keycloak → JWT.
2. **Direct OAuth2 token** from Keycloak.
3. **API key + secret** (`X-API-Key`, `X-API-Secret`) for partner systems, checked by a custom filter against the database.

Every domain service is an **OAuth2 resource server**: it validates the JWT signature with Keycloak's public keys (JWKS) and checks roles with `@PreAuthorize`, for example a partner needs both `API_CLIENT` **and** `WEATHER` to call the weather API.

### ⭐ Q6. Why encrypt the access token (JWE)?

**Say this:** It's a **token-handler / BFF** pattern. The browser never holds a readable JWT.

**Details:**
- `identity` wraps the Keycloak JWT in a **JWE** (`RSA-OAEP-256` + `A256GCM`). The web app keeps it in the `__cas_at` cookie.
- On secure paths, the gateway's `DecryptionTokenFilter` asks `identity` to decrypt it, then forwards a normal `Authorization: Bearer <jwt>`. **Downstream services stay simple resource servers.**
- **Performance:** decrypted tokens are cached in **Caffeine** (60-minute TTL), so most requests never call `identity`. The decrypt call retries only on 5xx or network errors, **never on 401/403**.

**Expect these follow-ups:**
- *"The cache TTL is 60 minutes but the Keycloak access token lives 30 minutes. Is that a problem?"* Not for security, because downstream services still check `exp` and reject expired tokens. But the cache TTL **should not be longer than the token lifetime**, and logout should **evict** the cache entry; otherwise a revoked token keeps working until it expires.
- *"You use cookies, so how do you prevent CSRF?"* Requests must carry **custom headers** (signature, timestamp, nonce), which a cross-site form cannot add, and custom headers trigger a CORS preflight. **Don't say "SameSite=None prevents CSRF". It does the opposite**: `None` lets the browser send the cookie on cross-site requests. The real protection is the custom headers plus a strict CORS allow-list. `SameSite=Lax/Strict` would be stronger if the frontend and API share a site.

### ⭐ Q7. How do you protect public (no-login) APIs from scraping and replay?

**HMAC request signing:**
1. The client calls the **session init** endpoint and gets a session ID (in an `HttpOnly` cookie), a timestamp and a short-lived **session secret** = `HMAC-SHA256(masterSecret, sessionId:timestamp)`.
2. Each request sends `X-Timestamp`, a nonce and `X-Signature` = HMAC of `METHOD:path:timestamp:nonce`.
3. The gateway rebuilds the secret from the master secret, recomputes the signature and compares in **constant time** (`MessageDigest.isEqual`).
4. **Timestamp window:** old requests are rejected.
5. **Nonce:** stored in Redis with `SET NX` + TTL. A reused nonce returns `401 Replay Request Detected`.

**Be honest when they push:** *"A scraper can run your JavaScript and get a secret too."* Yes. For a public client, HMAC is **not strong authentication**. It blocks **tampering and replay**, makes **scraping more expensive**, and gives us a per-session key to rate-limit. Real protection for sensitive data is the authenticated (Keycloak) path.

### ⭐ Q8. How does rate limiting work?

A custom gateway filter around Spring's **Redis token bucket** (`RedisRateLimiter`):
1. **Key:** the API key for partners; otherwise the client IP.
2. **Blacklist check:** if banned → `429` with the remaining ban time.
3. **Token bucket per route:** default 50 req/s (burst 100); `identity` is the strictest at **10/20** to protect login from brute force.
4. **Over the limit** → key is **banned for 5 minutes** + `429` with `Retry-After`.
5. Limits are **environment variables**, so ops can tune them without a rebuild.

**Follow-up:** *"What if the IP comes from `X-Forwarded-For`?"* The client can fake that header, so only trust it when **our own proxy (Nginx) overwrites it**.

### ⭐ Q9. What happens if Redis goes down?

**It fails open on purpose.** The rate limiter has a 1-second timeout; on error it lets the request through and logs it. Redis-based security checks (blacklist, nonce) are behind their own **Resilience4j circuit breakers**.
- **Trade-off:** availability over strict protection. For a public weather and alert platform, blocking everyone because the cache is down is worse than briefly losing rate limits.
- **Senior answer:** fail-open is fine for rate limiting; for **replay protection** I'd **fail closed on sensitive write routes** (login, admin) and stay open on public reads.

### Q10. How are retries, timeouts and circuit breakers configured at the gateway?

- **Circuit breaker:** sliding window 10, opens at 50% failures or slow calls (> 5 s), stays open 10 s, 2 trial calls in half-open. Fallback: `forward:/contactSupport`, so clients get a clean error, not a hanging connection.
- **Retry:** 3 times with exponential backoff (100 ms → 1 s). For `ai-rag`: **GET only, 2 retries**, because retrying a 60–120 s LLM POST doubles cost and load.
- **Timeouts:** connect 5 s, response 300 s (large GIS responses).
- **Uploads:** a dedicated route with a 2 GB limit and **no retry or circuit breaker**, so large uploads stream through once and are never replayed.

### Q11. How do services authenticate to each other?

**OAuth2 client-credentials.** A Feign `RequestInterceptor` gets a token from Keycloak (`OAuth2AuthorizedClientManager`) and adds `Authorization: Bearer …`. There's a separate interceptor for **batch jobs**, because a batch job has no user token to pass on. Tested in `FeignOAuth2ConfigTest`.
Every service validates JWTs; we **don't trust the internal network** just because it's internal. Next step would be mTLS (service mesh) and network policies.

---

## 5. Communication between services

### ⭐ Q12. When do you use synchronous vs asynchronous calls?

| Need | How | Example |
|---|---|---|
| Read another service's data, need the answer now | **OpenFeign** through Eureka | `flood` → `weather`, `alerts` → `bulletins` |
| Slow or rate-limited side effects | **RabbitMQ** | `user-notify` queues Telegram messages |
| Webhook from outside, owned by another service | Feign forward | `user-notify` → `alerts` (Telegram webhook) |

**Rule:** queries go sync; slow commands with side effects go async.

### Q13. What if a service is down during a Feign call?

Feign clients have **fallbacks** (e.g. `UserNotifyClientFallback`) that log and return an error response instead of throwing, so the caller degrades gracefully. `alerts`, `bulletins` and `user-notify` also use `@CircuitBreaker`; `flood` uses Spring Retry `@Retryable` for flaky external sensor APIs.

### ⭐ Q14. Any coupling risk in your design?

Yes, and it's good to say so: `alerts` and `user-notify` **call each other synchronously** (alerts → send message; user-notify → forward Telegram webhook). Two-way sync dependencies can cause **cascading failures** and make independent deployment harder.
**Fix:** `alerts` should **publish an event to RabbitMQ** (with an outbox) instead of calling `user-notify` directly. Then a `user-notify` outage delays alerts but never loses them (see Q32).

---

## 6. RabbitMQ deep dive (`user-notify`)

### ⭐ Q15. Explain your queue topology.

| Exchange → Queue | Type | Purpose |
|---|---|---|
| `notification.exchange` → `notification.message.queue` | **Quorum**, `x-delivery-limit: 3`, dead-letters to the retry exchange | Main queue of outgoing messages |
| `retry.exchange` → `notification.retry.queue` | **Classic**, no queue TTL, dead-letters **back to the main exchange** | Delay queue: a message waits for its TTL, then returns to the main queue |
| `dlx.exchange` → `notification.dlq` | **Quorum**, `x-max-length: 100000` | Permanently failed messages |
| `credit.exchange` → `credit.usage.queue` | **Quorum** | Credit and usage tracking, so billing never blocks delivery |

### ⭐ Q16. Why quorum queues for main/DLQ, but a classic queue for retry?

- **Quorum queues:** durable, and `x-delivery-limit` gives built-in **poison-message protection**. They're replicated with Raft **when you run a RabbitMQ cluster**. On our single node the main benefit is the delivery limit and being ready for a cluster later. Say that honestly.
- **Retry queue is classic** because we need **per-message TTL** (`setExpiration()`): each message can wait a different time, e.g. Telegram's `retry_after` (30 s) for a `429` versus a short backoff (2 s, 4 s, 8 s) for other errors. Spring AMQP's standard retry interceptor can't do variable delays like that.

**Gotcha they may ask:** *"Per-message TTL in a classic queue only expires messages at the head of the queue."* Correct. A message with 30 s TTL **blocks** a 2 s message behind it (head-of-line blocking). It's acceptable here because delays are short and similar. If it became a problem: use **one retry queue per delay tier** (2 s, 10 s, 30 s) or the **delayed-message exchange plugin**.

### ⭐ Q17. How does the consumer handle a failed message?

Manual acknowledgement plus **error classification** in `NotificationConsumer`:

| Situation | Action |
|---|---|
| Sent OK | `basicAck` |
| `InsufficientCreditsException`, `ResourceNotFoundException` | **Not retryable** → DLQ + ack (retrying won't fix it) |
| Telegram `429` | Retry queue with TTL = Telegram's `retry_after`, up to **50** times (survives group limits of about 20 msg/min) |
| Other temporary errors | Retry queue with backoff, up to **3** times |
| Retries used up | DLQ + ack + **Slack alert** |

The retry count travels in the `x-retry-count` **header**, so it survives consumer restarts.

### ⭐ Q18. How do you make sure messages aren't lost or stuck in a loop?

- **Publisher:** `mandatory = true` + **publisher confirms** + **publisher returns**, so a broker NACK or an unroutable message is detected immediately.
- **Consumer:** `defaultRequeueRejected = false` (no endless requeue loop); `prefetchCount` and concurrency settings for **backpressure**; `missingQueuesFatal = false` so the listener doesn't crash if a queue is briefly missing.
- **Connection recovery:** the RabbitMQ client's own auto-recovery is off, so **Spring AMQP** handles reconnects with **exponential backoff**. This avoids two recovery mechanisms fighting each other.
- **JSON:** Jackson with `FAIL_ON_UNKNOWN_PROPERTIES = false`, so an old consumer can read a newer message.

**An edge case worth knowing (and a good "what would you improve"):** if routing to the DLQ itself fails, the consumer **NACKs without requeue**, and the broker dead-letters the message to the **retry queue**. That message has **no TTL** and the retry queue has none either, so it would **sit there forever**. Fixes: a queue-level max TTL on the retry queue as a safety net (RabbitMQ uses the lower of queue and message TTL), plus an alert on retry-queue depth.

### ⭐ Q19. What delivery guarantee do you give? What about duplicates?

**At-least-once.** "Publish to retry queue, then ack the original" is two steps; a crash in between means the message can be delivered twice.
So the consumer must be **idempotent**: store the notification ID and status, and skip messages already `SENT`.
Exactly-once across a broker **and** an external API like Telegram isn't possible in practice; the goal is **effectively-once** through idempotency.

### Q20. Why is there a separate `NotificationConsumerTransactionHelper` bean?

Spring's `@Transactional` works through a **proxy**. Calling a `@Transactional` method on `this` (**self-invocation**) skips the proxy, so **no transaction starts**. Moving the logic into a separate bean fixes it. This is a classic Spring interview question, and here it's a real bug we avoided.

### Q21. How would you add the Outbox pattern?

Today a service that writes to the DB **and then** publishes to RabbitMQ can lose the event if it crashes between the two steps (**dual-write problem**).
1. Write the business row **and** an `outbox` row in the **same transaction**.
2. A relay publishes outbox rows and marks them sent, either a poller using `FOR UPDATE SKIP LOCKED` or CDC with **Debezium**.
3. Consumers stay idempotent, because the relay is at-least-once too.

---

## 7. Data

### ⭐ Q22. How is data stored? How do you handle GIS data?

- Main database `caspearldb`: **PostgreSQL 17 + PostGIS** for spatial queries (risk areas, provinces, rivers).
- Large GIS files (`.tif` DEM, `.gpkg` rivers) are **mounted volumes**, not DB blobs.
- **Keycloak** and the **Telegram bot** have their **own** PostgreSQL instances.
- **Redis** for caching, rate limits, nonces and distributed locks.

### ⭐ Q23. Shared database: isn't that a "distributed monolith"?

**Honest answer:** most domain services share `caspearldb`. That made cross-domain GIS work and operations simpler at the start.
How we keep it under control: each service **owns its tables** and reads other services' data **through their APIs (Feign), not cross-service SQL joins**.
**Next step:** one schema or DB user per service with permissions that **physically prevent** cross-access, then split out databases with heavy write load.

### ⭐ Q24. How do you manage schema changes?

It's a **mixed state**; say so, then give the plan:
- `newspublications` has **Liquibase** changelogs. Its `ddl-auto` still defaults to `update`, though; running both can let Hibernate change the schema outside Liquibase.
- `flood`, `weather`, `bulletins`, `pestdisease`: `ddl-auto=none` (schema managed outside Hibernate).
- `identity`, `alerts`, `ai-rag`, `drought`, `cyclone`: `ddl-auto=update`. That's risky in production: it never drops or renames columns, can't migrate data, and behaves differently between environments.
- **Plan:** Liquibase everywhere, `ddl-auto=validate`.

### Q25. How do you tune DB connections?

HikariCP is set explicitly where it matters (`newspublications`: max 10, min idle 5, `max-lifetime` 30 min). **Rule:** pool size × replicas × services must stay below Postgres `max_connections`. With 13 apps on one Postgres, unlimited pools could cause an outage, so I'd add **PgBouncer** before scaling out.

---

## 8. Batch processing & concurrency

### ⭐ Q26. How do you process large weather and flood datasets?

**Spring Batch** in most domain services:
- **Chunk steps** for rows: `FloodRiskCalculateJob` uses chunks of 200/500/2000; all are `.faultTolerant().skipLimit(10)`, so a few bad records don't fail the night's run.
- **Tasklet steps** for files: FTP download, NetCDF import, soil moisture validate → save. The file path is passed between steps in the `jobExecutionContext`.
- `spring.batch.job.enabled=false`: jobs are started by **our schedulers**, not at startup.
- JDBC **batch inserts** (`hibernate.jdbc.batch_size` 100–1000) to cut DB round trips.

### ⭐ Q27. With two replicas, won't scheduled jobs run twice?

Yes, unless they're locked. This is the key scaling question.
- `user-notify` uses **ShedLock + Redis** (`@SchedulerLock`, `lockAtMostFor = 4 min`): only one replica runs the job, and the lock is released if that node dies.
- Spring Batch's `JobRepository` refuses a duplicate job instance with the same parameters, which is partial protection.
- **Honest:** other services' `@Scheduled` jobs don't have ShedLock yet; adding it comes **before** scaling them out.

### Q28. How do you stop two workers from processing the same rows?

- **Pessimistic lock:** `@Lock(PESSIMISTIC_WRITE)` (`SELECT … FOR UPDATE`) on scheduled announcements, so one can't be sent twice.
- **`FOR UPDATE SKIP LOCKED`:** batch deletion of old sync jobs; workers skip locked rows instead of waiting. This is the standard Postgres job-queue pattern.
- **Optimistic locking (`@Version`)** isn't used yet; it would suit rare conflicts such as two admins editing the same news post.

### Q29. How do you handle high-frequency writes like message credits?

`user-notify` has a **Redis batch mode**: each deduction is recorded quickly in Redis, and every **20 s** a scheduler groups pending usage **by subscription** and runs **one `UPDATE` per subscription**, with retries and a recovery service. A `CreditServiceFactory` switches between Redis-batch and direct-DB (**Strategy pattern**).
**Trade-off:** far fewer locks on the hot `subscription` row, but the DB balance can lag by up to about 20 s.

### Q30. Thread pools or virtual threads?

- **Bounded `ThreadPoolTaskExecutor`s** for `@Async` work (`user-notify`, `newspublications` schedulers, `flood` sensor scheduler).
- **Java 21 virtual threads** (`newVirtualThreadPerTaskExecutor()`) in `newspublications` for **I/O-bound** parallel file work.
- Know the caveat: on Java 21, a virtual thread that blocks inside `synchronized` **pins** its carrier thread, so prefer `ReentrantLock` there.

---

## 9. AI service (`ai-rag`)

### ⭐ Q31. What does `ai-rag` do, and how do you avoid vendor lock-in?

**Be precise. This is where overclaiming hurts.**
- **What runs today:** **farmer-feedback classification**. Translate or clean the Khmer text → build a prompt from **categories stored in the DB** → the LLM picks a category → save the category and confidence.
- **No lock-in:** `AiProviderManager` builds one Spring AI `ChatClient` per provider: **vLLM** (default, self-hosted Qwen through the OpenAI-compatible API), **Ollama**, **Gemini**, **OpenAI**. Switching is a **config change**, not a code change. Prompts are external text files.
- **RAG retrieval:** designed (interfaces describe "top-K chunks from pgvector") and the extension is in the DB image, but **there's no vector store dependency yet**. Say: *"retrieval is designed; production today is prompt-based classification."*

**What if the LLM fails or returns nonsense?**
- A dedicated parser (`LlmOutputParser`, unit-tested) checks the output against the **DB category list**; an unknown category is never trusted blindly.
- On any AI error, it returns a safe fallback category (`GENERAL_INQUIRY`) instead of failing the user's request.
- Categories are **data, not code**: admins add them without a redeploy. A category flagged as a hazard **plus a location** sets `shouldAlert`, linking AI output to the alerting domain.

---

## 10. Observability & deployment

### ⭐ Q32. How do you monitor and debug requests across 13 services?

All **three pillars**:
- **Traces:** the **OpenTelemetry Java agent** on every service (`JAVA_TOOL_OPTIONS`) → OTLP → **Tempo**. `traceId`/`spanId` are added to every log line.
- **Metrics:** Actuator + Micrometer `/actuator/prometheus` → **Prometheus**.
- **Logs:** **Grafana Alloy** collects container logs → **Loki** (stored in MinIO).
- **Grafana** shows everything in one place. Each service has `/actuator/health/readiness` and `/liveness`, used by Compose `depends_on: service_healthy`.

### Q33. How do you build and deploy, especially on restricted servers?

- Normal Docker builds, plus an **offline `.tar` pipeline** for servers without registry access: `00_build-and-save.sh` builds the selected services **in parallel** for `linux/amd64`, checks each build, and saves `.tar` images; `03_deploy-docker-image.sh` copies, loads and cleans up on the server.
- Compose stacks are layered: **infrastructure → observability → services**, with shared settings in `common-config.yml` (Compose `extends`).

### Q34. How would you deploy with zero downtime?

Today: Compose with health-checked restarts. Next: **rolling or blue-green**. Start the new version, wait for `/readiness`, switch traffic, then stop the old one (`server.shutdown=graceful`). DB changes must be **backward compatible** (expand → migrate → contract) so old and new versions can run together.

---

## 11. Testing

### ⭐ Q35. How do you test the services?

- **Unit tests (Mockito)** for business logic: `FeedbackSegmentationServiceTest`, `PromptEnhancerServiceTest`, `AnnualServiceTest`…
- ⭐ **Parity tests:** `FloodRiskParityTest` checks that the Java `FloodRiskCalculator` gives **the same results as the Python reference model** used by the scientists; `PestRiskCalculationAlignmentTest` does the same for pest risk. The formulas were ported from Python, so these are the **most valuable tests** in the project. Interviewers like this one.
- **Batch job tests** and **security config tests** (`FeignOAuth2ConfigTest`).
- **Honest gap:** coverage is uneven. Plan: **Testcontainers** (real PostGIS, RabbitMQ, Redis), **contract tests** (Spring Cloud Contract or Pact) on Feign boundaries, and a CI gate.

---

## 12. Scenario questions

### ⭐ Q36. "The weather API is slow." How do you investigate?

1. **Grafana:** p95/p99 latency and error rate for `gateway` vs `weather`. Which hop is slow?
2. **Tempo:** open a slow trace. Is the time in a gateway filter, a JWE decrypt on a cache miss, a DB query, or a Feign call?
3. **Loki:** filter logs by that `traceId` across all services.
4. Check: is a **circuit breaker open** (`/actuator/circuitbreakers`)? Is **Hikari** waiting for connections (`hikaricp_connections_pending`)? Are the 8 GB GIS containers in **GC trouble**?
5. Fix the root cause (index, cache, query), then add an **alert** so we see it first next time.

### ⭐ Q37. `user-notify` is down for 10 minutes. What happens to alerts?

- Messages **already in RabbitMQ are safe**: durable quorum queues wait for the consumer.
- New sends from `alerts` go through **Feign** → the fallback returns an error instead of hanging.
- **The gap:** those new sends are **not queued** by `alerts`, so they're lost unless `alerts` saves and retries them. That's the argument for `alerts` **publishing to RabbitMQ through an outbox** instead of calling `user-notify` synchronously (Q14).

### ⭐ Q38. During a flood, Telegram returns 429 for every message. What happens?

Each message goes to the retry queue with TTL = Telegram's `retry_after`, then returns to the main queue when it expires: **natural backpressure, no busy loop**. After 50 rate-limit retries a message goes to the DLQ with a Slack alert. `prefetchCount` and consumer concurrency stop one node from flooding Telegram.

### Q39. How would you scale `flood` to 3 replicas?

1. Make it **stateless**: GIS files on shared storage, not a local disk.
2. Add **ShedLock** to its `@Scheduled` jobs (Q27).
3. Check Hikari pool × 3 against Postgres `max_connections`.
4. Eureka registers all replicas and the gateway's `lb://FLOOD` balances across them.
5. On Kubernetes: an HPA on CPU or a custom metric.

---

## 13. What would you improve? (senior talking points)

Say these as **general engineering improvements**, not as "our production system has this hole":

1. **Secrets:** remove default values for secrets from config files so the app **fails fast** if one is missing; load them from Vault or Docker secrets; rotate them regularly.
2. **Retry only idempotent requests:** gateway retries should apply to GET, or to POSTs that carry an `Idempotency-Key`; otherwise a retry can send a notification twice.
3. **Actuator exposure:** only `health`, `info` and `prometheus` publicly; the rest on a separate management port.
4. **Trust proxy headers only from our own proxy** for client IPs.
5. **Schema migrations:** Liquibase everywhere, no `ddl-auto=update` (Q24).
6. **Distributed locks** on all schedulers before scaling out (Q27).
7. **Events instead of sync calls** between `alerts` and `user-notify`, with an outbox (Q14, Q21).
8. **Retry-queue safety net:** a max TTL and a depth alert (Q18).
9. **Gateway token cache:** TTL no longer than the token lifetime, and evict on logout (Q6).
10. **Tests:** Testcontainers + contract tests (Q35).

---

## 14. STAR stories

### Story 1: Telegram rate limits during mass alerts

- **Situation:** During big weather events, alerts go out to many farmers and groups at once, and Telegram starts returning `429 Too Many Requests`.
- **Task:** Deliver every alert without getting the bot blocked.
- **Action:** Put sending behind **RabbitMQ**; built a **retry queue with per-message TTL** that waits exactly Telegram's `retry_after`; separate retry limits for 429s (50) and other errors (3); a **DLQ + Slack alert** for anything that still fails; prefetch and concurrency limits for backpressure.
- **Result:** Spikes are absorbed by the queue instead of failing; no messages are silently lost; we get alerted when something really fails.

### Story 2: Trusting the flood-risk numbers

- **Situation:** The flood and pest risk formulas came from scientists' **Python models**, and we re-implemented them in Java.
- **Task:** Prove the Java version gives the same answers. Wrong risk levels mean wrong warnings to farmers.
- **Action:** Wrote **parity tests** that run the same inputs through the Java calculator and compare with the Python reference output.
- **Result:** Confidence to change and optimize the Java code; any difference is caught in tests, not in production.

---

## 15. Cheat sheet

| Pattern | Where in CAS |
|---|---|
| API Gateway | `gateway` (Spring Cloud Gateway, WebFlux) |
| Service discovery | Eureka + `lb://` routes + Feign by service name |
| Circuit breaker / fallback | Resilience4j on gateway routes, Feign fallbacks, `@CircuitBreaker` |
| Retry + backoff | Gateway retry (GET-only for AI), `@Retryable` in `flood`, RabbitMQ TTL retry queue |
| Rate limiting | Redis token bucket + 5-minute ban; fails open |
| Token handler / BFF | JWE cookie → decrypted at gateway → Bearer JWT downstream |
| Replay protection | HMAC signature + timestamp window + Redis nonce (`SET NX`) |
| Async messaging / DLQ | RabbitMQ: quorum main + classic retry (per-message TTL) + DLQ |
| Distributed lock | ShedLock (Redis), `FOR UPDATE SKIP LOCKED`, `PESSIMISTIC_WRITE` |
| Cache | Caffeine (L1) + Redis (L2), `@Cacheable` |
| Strategy pattern | `CreditServiceFactory`, `AiProviderManager` |
| Batch | Spring Batch chunk + tasklet jobs, skip limit 10 |
| Observability | OpenTelemetry → Tempo, Prometheus, Alloy → Loki, Grafana |
| **Not yet used (know them anyway)** | Saga, Outbox, CQRS, Config Server, service mesh, contract tests, vector retrieval |

**Golden rules for the interview:**
- Always give the **trade-off**: fail-open vs fail-closed, shared DB vs DB-per-service, Compose vs Kubernetes. The **why** matters more than the tool list.
- Say **"not yet"** honestly, then explain how you'd add it.
- Use **"we"** for the team's design and **"I"** for what you personally built. Know which parts were yours.

---

## 16. Bulk Data Import: 2,000,000-row CSV into the database

This is a very common senior question. They want to hear about **streaming, batching, chunked transactions, bad rows, restart after failure, and not blocking the API**.

### ⭐ Q. "You have a CSV file with 2 million rows. How do you write it into the database?"

**Say this (short answer):**

> "I never load the whole file into memory and never insert row by row. I **stream** the file, and write in **batches of a few thousand rows**, committing **per chunk**. For the fastest load into PostgreSQL I use **`COPY`** into a staging table, then validate and upsert into the real table with one SQL statement. If I need validation per row, skipping bad rows, and restart after failure, I use **Spring Batch** with a chunk-oriented step and a JDBC batch writer. And the import runs as a **background job**, not inside the HTTP request."

Then explain the details below as they ask.

### The options, from slowest to fastest

| Approach | Speed | When to use |
|---|---|---|
| JPA `save()` per row, one transaction per row | ❌ Very slow: 2M round trips + 2M commits | Never for bulk |
| JPA `saveAll()` on a big list | ❌ Slow + `OutOfMemoryError` risk: all entities stay in the persistence context | Never for bulk |
| **JDBC batch insert** (`addBatch` / `executeBatch`, commit every N rows) | ✅ Fast | Simple imports, full control |
| **Spring Batch** (chunk step + `JdbcBatchItemWriter`) | ✅ Fast + **restartable**, skip bad rows, progress tracking | Production imports with validation; recurring jobs |
| **PostgreSQL `COPY`** into a staging table, then `INSERT … SELECT` | 🚀 Fastest: data is streamed in bulk, almost no per-row overhead | Very large files; loads where speed matters most |

Exact timings depend on hardware, row size and indexes; **measure** with your real data. The order above is always the same.

### Option 1: JDBC batch insert (easy to explain and code)

```java
String sql = "INSERT INTO customers (code, name, phone, amount) VALUES (?, ?, ?, ?)";

try (Connection conn = dataSource.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql);
     Reader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8);
     CSVParser csv = CSVFormat.DEFAULT.builder()
             .setHeader().setSkipHeaderRecord(true).build()
             .parse(reader)) {                       // Apache Commons CSV: streams row by row

    conn.setAutoCommit(false);
    int count = 0;
    for (CSVRecord r : csv) {
        ps.setString(1, r.get("code"));
        ps.setString(2, r.get("name"));
        ps.setString(3, r.get("phone"));
        ps.setBigDecimal(4, new BigDecimal(r.get("amount")));
        ps.addBatch();

        if (++count % 5_000 == 0) {                  // one round trip + one commit per 5,000 rows
            ps.executeBatch();
            conn.commit();
        }
    }
    ps.executeBatch();                               // the last partial batch
    conn.commit();
}
```

Key points to say:
- **Stream the file** (`BufferedReader` + CSV parser). Never `Files.readAllLines()`: 2M rows in memory can crash the JVM.
- Use a real **CSV parser** (Apache Commons CSV, OpenCSV), not `line.split(",")`. Fields can contain commas, quotes and new lines.
- **`autoCommit = false`** and **commit per chunk**: not one giant transaction (long locks, huge undo, lose everything on failure), and not one commit per row (too slow).
- PostgreSQL JDBC: add **`reWriteBatchedInserts=true`** to the JDBC URL so the driver turns the batch into multi-row `INSERT`s, which is much faster.
- **UTF-8** encoding (important for **Khmer** text) and handle the BOM if the file comes from Excel.

### Option 2: Spring Batch (best production answer)

```java
@Bean
@StepScope
FlatFileItemReader<CustomerRow> reader(@Value("#{jobParameters['file']}") String file) {
    return new FlatFileItemReaderBuilder<CustomerRow>()
            .name("customerReader")
            .resource(new FileSystemResource(file))
            .encoding("UTF-8")
            .linesToSkip(1)                                  // header
            .delimited().names("code", "name", "phone", "amount")
            .targetType(CustomerRow.class)                   // simple class with getters/setters
            .build();
}

@Bean
JdbcBatchItemWriter<CustomerRow> writer(DataSource dataSource) {
    return new JdbcBatchItemWriterBuilder<CustomerRow>()
            .dataSource(dataSource)
            .sql("""
                INSERT INTO customers (code, name, phone, amount)
                VALUES (:code, :name, :phone, :amount)
                ON CONFLICT (code) DO UPDATE
                SET name = EXCLUDED.name, phone = EXCLUDED.phone, amount = EXCLUDED.amount
                """)
            .beanMapped()
            .build();
}

@Bean
Step importStep(JobRepository jobRepository, PlatformTransactionManager tx,
                FlatFileItemReader<CustomerRow> reader,
                CustomerValidationProcessor processor,
                JdbcBatchItemWriter<CustomerRow> writer,
                BadRowSkipListener skipListener) {
    return new StepBuilder("importCustomers", jobRepository)
            .<CustomerRow, CustomerRow>chunk(5_000, tx)      // read 5,000 → process → write → commit
            .reader(reader)
            .processor(processor)                            // validate, clean, map
            .writer(writer)
            .faultTolerant()
            .skip(FlatFileParseException.class)
            .skip(ValidationException.class)
            .skipLimit(1_000)                                // too many bad rows → stop the job
            .listener(skipListener)                          // save bad rows + reason to an error table
            .build();
}
```

Why Spring Batch:
- **Reads line by line** and processes in **chunks**: read 5,000 → process → write in one batch → **commit**.
- **Restartable:** the `JobRepository` stores the progress. If it fails at row 1,200,000, a restart **continues from the last committed chunk**, not from zero.
- **Bad rows don't kill the job:** `skip` + `skipLimit` + a skip listener that writes the row number, data and error to an `import_errors` table for a report.
- **Progress tracking:** read/write/skip counts are stored per step, which makes a progress API easy.
- **My experience:** in CAS we use Spring Batch for weather and flood data (chunks of 200–2000, `faultTolerant().skipLimit(10)`, JDBC batch size 100–1000).

### Option 3: PostgreSQL `COPY` (fastest)

```java
try (Connection conn = dataSource.getConnection();
     Reader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {

    CopyManager copy = conn.unwrap(PGConnection.class).getCopyAPI();
    long rows = copy.copyIn(
        "COPY staging_customers (code, name, phone, amount) FROM STDIN WITH (FORMAT csv, HEADER true)",
        reader);
}
```

```sql
-- 1) staging table: UNLOGGED = no WAL, much faster (OK because we can reload it)
CREATE UNLOGGED TABLE staging_customers (code text, name text, phone text, amount text);

-- 2) after COPY: move only valid rows into the real table, in one statement
INSERT INTO customers (code, name, phone, amount)
SELECT code, name, phone, amount::numeric
FROM staging_customers
WHERE code IS NOT NULL AND amount ~ '^[0-9]+(\.[0-9]+)?$'
ON CONFLICT (code) DO UPDATE
SET name = EXCLUDED.name, phone = EXCLUDED.phone, amount = EXCLUDED.amount;

-- 3) update statistics so the planner knows about the new data
ANALYZE customers;
```

Key points:
- `COPY … FROM STDIN` streams the file through the JDBC connection; the DB server doesn't need access to the file.
- **Weakness:** by default one bad row makes the **whole `COPY` fail**. Solutions: load every column as **`text`** into staging, then validate with SQL; or on **PostgreSQL 17**, `ON_ERROR ignore` skips rows with **wrong data types** (not constraint violations).
- The **staging table** pattern also lets you check duplicates, compare with existing data, and report errors before touching the real table.

### ⭐ Follow-up questions they will ask

**Q. The user uploads the file through an API. How do you design that?**
- Don't process inside the HTTP request; it would time out.
1. `POST /imports` → save the file to **S3 / object storage** → create an `import_job` row (status `PENDING`) → return **`202 Accepted`** with the job ID.
2. A **background worker** (Spring Batch job launched async, or a RabbitMQ consumer) processes it.
3. `GET /imports/{id}` → status, progress (rows done / total), error count; a link to download the **error report**.
4. Optionally notify the user when it finishes (email, Telegram, WebSocket).

**Q. The job fails at row 1,200,000. What happens?**
- Chunks already committed **stay** in the DB.
- **Spring Batch:** restart the job with the same parameters; it continues from the last committed chunk.
- Writes should be **idempotent** (`ON CONFLICT … DO UPDATE`, or a unique key + `DO NOTHING`), so re-processing a chunk never creates duplicates.
- **COPY + staging:** just truncate staging and reload; the real table only changes in the final `INSERT … SELECT`.

**Q. What about invalid rows?**
- Validate in the **processor** (required fields, formats, ranges, valid foreign keys).
- **Skip** the bad row, save **row number + data + reason** in an `import_errors` table, and continue.
- Set a **skip limit**: if, say, more than 1% of rows are bad, the file is probably wrong, so stop the job and tell the user.

**Q. How do you handle duplicates?**
- **Inside the file:** keep a unique key in the DB; use `ON CONFLICT`. In staging, `SELECT DISTINCT ON (code) …` before inserting.
- **Already in the DB:** decide the rule with the business: **update** (upsert), **skip** (`DO NOTHING`), or **report**.

**Q. How do you choose the chunk / batch size?**
- Usually **1,000–10,000**. Too small means many round trips; too big means more memory and long transactions that hold locks.
- **Measure** with real data and pick the best one.

**Q. How do you make it even faster?**
- `reWriteBatchedInserts=true` (PostgreSQL JDBC).
- **Parallel processing:** Spring Batch **partitioning** (split the file or the row ranges into, say, 4 partitions, one thread each). Avoid a simple multi-threaded step: the file reader isn't thread-safe and you lose reliable restart.
- For a huge load into a **new or empty table**: drop secondary indexes and foreign keys, load, then **recreate** them (building an index once is faster than updating it 2M times).
- Use an **UNLOGGED** staging table.
- Keep the **connection pool** in mind: parallel threads × connections must fit in the pool and the DB.

**Q. Won't this slow down the live system?**
- **Chunk commits** keep each transaction and its locks short.
- Run big imports **off-peak**, or limit the number of parallel workers.
- **Staging table** first, so the real table is touched only at the end.
- Run `ANALYZE` afterwards so query plans stay good.

**Q. If you must use JPA/Hibernate, how do you make it work?**
- `hibernate.jdbc.batch_size=1000`, `order_inserts=true`.
- ID generation must be **`SEQUENCE`** (with `allocationSize`, e.g. 50) — **`IDENTITY` disables JDBC insert batching** in Hibernate.
- Every N rows: `entityManager.flush()` then **`entityManager.clear()`**, or memory keeps growing.
- Or use a **`StatelessSession`**. For 2M rows, plain JDBC or Spring Batch is still the better choice.

**Q. What if it's an Excel file instead of CSV?**
- Don't use `XSSFWorkbook` for big files; it loads the **whole workbook into memory**.
- Use a **streaming reader** (Apache POI event/SAX API, or a streaming library like `excel-streaming-reader` / FastExcel).
- **My experience:** the UYFC membership API has **bulk member import from Excel** (Laravel).

### One-line summary to finish with

> "**Stream** the file, **validate** each row, write in **batches**, **commit per chunk**, **skip and report** bad rows, make writes **idempotent** so the job can **restart**, and run it **in the background**. For maximum speed in PostgreSQL: **`COPY` into a staging table, then one upsert**."

---

## 17. High-Concurrency Payment API

Payment questions test whether you understand **race conditions, double charging, money correctness and failure handling**. Your experience with **Bakong KHQR payments (UYFC)** and **lock-based ticket numbers** is a strong base. Use it.

### ⭐ Q. "How do you build a payment API that handles high concurrency safely?"

**Say this (short answer):**

> "First, **correctness before speed**: a payment must never be charged twice and a balance must never go wrong. I use **idempotency keys** with a unique constraint so retries and double clicks are processed only once. Balance changes are **atomic**: either a conditional `UPDATE … WHERE balance >= amount` or a row lock, with locks always taken in the same order to avoid deadlocks. Money is recorded in an **append-only ledger**, and every payment follows a **status state machine**. I never call the bank inside a DB transaction; webhooks are **verified and idempotent**, events go out through an **outbox**, and a **reconciliation job** fixes anything stuck. For scale, the API is stateless behind a load balancer, transactions stay short, and I add rate limiting, timeouts and circuit breakers around the payment provider."

### The problems you must solve

| Problem | Example | Solution |
|---|---|---|
| **Double charge** | User double-clicks "Pay", or the mobile app retries after a timeout | **Idempotency key** + unique constraint |
| **Race condition on balance** (lost update / overspend) | Balance $100, two $100 withdrawals at the same moment both succeed | **Atomic conditional `UPDATE`**, or `SELECT … FOR UPDATE`, or optimistic `@Version` + retry |
| **Deadlock** | A→B and B→A transfers at the same time | Lock rows in a **fixed order** (smaller ID first) + retry |
| **Duplicate webhook** | The bank sends the "paid" callback twice | Idempotent handler: `UPDATE … WHERE status = 'PENDING'` + unique `provider_ref` |
| **Unknown result** | Bank call times out: did it charge or not? | Status `UNKNOWN` → **query the provider** / reconciliation job. Never blindly charge again |
| **Lost events** | DB saved "PAID" but the "issue member card" message was lost | **Transactional outbox** |
| **Traffic spike** | Ticket sale opens, 10,000 people pay at once | Stateless scaling, short transactions, rate limiting, queue, circuit breaker |
| **Rounding errors** | `0.1 + 0.2 != 0.3` with `double` | `BigDecimal` / `NUMERIC(19,4)`, or integer **minor units** (cents, riel) |

### 1. Idempotency key: no double charge

The client generates a unique key (UUID) per payment attempt and sends it as `Idempotency-Key`. Retries reuse the **same** key.

```sql
CREATE TABLE idempotency_keys (
    client_id     bigint       NOT NULL,
    idem_key      varchar(100) NOT NULL,
    request_hash  char(64)     NOT NULL,           -- SHA-256 of the request body
    status        varchar(20)  NOT NULL,           -- IN_PROGRESS / COMPLETED
    response_code int,
    response_body jsonb,
    created_at    timestamptz  NOT NULL DEFAULT now(),
    PRIMARY KEY (client_id, idem_key)
);
```

**Flow:**
1. `INSERT … ON CONFLICT DO NOTHING`.
2. **Inserted (1 row):** this request owns the key → process the payment → save the response with status `COMPLETED`.
3. **Conflict (0 rows):** read the existing row:
   - `COMPLETED` → return the **saved response** (same result, no second charge).
   - `IN_PROGRESS` → `409 Conflict` ("still processing, retry later").
   - **Different `request_hash`** → `422`: same key reused for a different request.
4. Delete keys after e.g. 24–48 hours.

**Why the DB and not only Redis?** A Redis lock (`SET NX`) is a fast first check, but a lock can **expire** in the middle of the work (GC pause, slow bank). The **unique constraint in the DB** is the final guarantee.

### 2. Atomic balance update: no overspend

**Option A: conditional `UPDATE` (simplest and fastest)**

```java
@Modifying
@Query("""
    UPDATE Wallet w
    SET w.balance = w.balance - :amount
    WHERE w.id = :id AND w.balance >= :amount
    """)
int debit(@Param("id") Long id, @Param("amount") BigDecimal amount);
```

```java
@Transactional
public void pay(Long walletId, BigDecimal amount) {
    if (walletRepository.debit(walletId, amount) == 0) {
        throw new InsufficientBalanceException();   // 0 rows = not enough money
    }
    ledgerRepository.save(LedgerEntry.debit(walletId, amount));
}
```

- The check and the update happen in **one SQL statement**; the DB locks the row during the update, so two requests **can't both pass the check**.
- ❌ **Wrong way** (read-check-write in Java): `wallet = findById(); if (wallet.balance >= amount) { wallet.balance -= amount; save(); }`. Two threads read $100 at the same time, and both succeed.

**Option B: pessimistic lock (`SELECT … FOR UPDATE`)** when the business logic between reading and writing is complex:

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("select w from Wallet w where w.id = :id")
Optional<Wallet> findByIdForUpdate(@Param("id") Long id);
```

**Transfers: avoid deadlock by locking in a fixed order**

```java
@Transactional
public void transfer(long fromId, long toId, BigDecimal amount) {
    // Always lock the smaller ID first → A→B and B→A can't deadlock
    Wallet first  = walletRepository.findByIdForUpdate(Math.min(fromId, toId)).orElseThrow();
    Wallet second = walletRepository.findByIdForUpdate(Math.max(fromId, toId)).orElseThrow();

    Wallet from = first.getId() == fromId ? first : second;
    Wallet to   = first.getId() == fromId ? second : first;

    if (from.getBalance().compareTo(amount) < 0) throw new InsufficientBalanceException();
    from.setBalance(from.getBalance().subtract(amount));
    to.setBalance(to.getBalance().add(amount));
    ledgerRepository.saveAll(LedgerEntry.transfer(fromId, toId, amount));   // debit + credit
}
```

**Option C: optimistic locking (`@Version`)** when conflicts are rare: no waiting, but on `OptimisticLockException` you **retry** (e.g. with Spring Retry, 3 attempts). Under heavy contention on the same row, it retries too much, so use A or B.

### 3. Ledger and state machine: money is always explainable

- **Append-only ledger (double-entry):** every money movement inserts rows (debit + credit) that **sum to zero**. Never `UPDATE` or `DELETE` ledger rows; a refund is a **new reverse entry**.
- The `balance` column is a fast cached value; the ledger is the **source of truth** for audits and reconciliation.
- **Payment status state machine:** `PENDING → PROCESSING → SUCCESS / FAILED / EXPIRED`, plus `REFUNDED`. Only allowed transitions, enforced in the update itself:

```sql
UPDATE payments
SET status = 'SUCCESS', provider_ref = :ref, paid_at = now()
WHERE id = :id AND status = 'PENDING' AND amount = :amount;
-- 1 row  = we processed it now
-- 0 rows = already processed (duplicate webhook) or amount mismatch → log and investigate
```

- Unique constraint on **`provider_ref`** (the bank's transaction ID / hash), so one bank transaction can never be applied twice.

### 4. External payment provider (bank, KHQR): never hold DB locks while waiting

```text
 Tx 1:  create payment (PENDING) + idempotency key          → commit (fast)
 Call:  payment provider with timeout + circuit breaker     (no DB transaction open)
 Tx 2:  update status (SUCCESS / FAILED) + ledger + outbox  → commit (fast)
```

- Calling the bank **inside** a transaction holds a DB connection and row locks for seconds. Under load the **connection pool runs out** and the whole API stops.
- **Timeout / unknown result:** mark the payment `UNKNOWN` / keep it `PENDING`, then **ask the provider for the status** (for Bakong KHQR: check the transaction status with the Bakong API). Only retry a charge if the provider supports **its own idempotency key**.
- **Resilience4j:** timeout, circuit breaker, and a **bulkhead** (separate thread pool) for provider calls, so a slow bank doesn't block other APIs.

### 5. Webhooks / callbacks

1. **Verify the signature** (HMAC with the provider's secret) and allow-list the provider's IPs if possible.
2. **Never trust the amount from the client.** Compare the webhook's amount and currency with the **order in our DB**.
3. Process **idempotently** (conditional status update + unique `provider_ref`).
4. **Respond `200` quickly**; do heavy work (issue member card, send receipt) **asynchronously** via the outbox → RabbitMQ.
5. **Don't depend only on webhooks:** a **polling / reconciliation job** checks payments stuck in `PENDING` (webhooks can be delayed or lost).

**My example (UYFC):** the member card is a **Bongloy** account. Through Bongloy's API we generate a KHQR for the member's account; when money moves, Bongloy sends an **encrypted webhook** (`BAKONG_INCOMMING` / `BAKONG_OUTGOING`). We **store it first**, decrypt it with our private key, map it, and send a push notification to the member. Details in section 18.

### 6. Scaling to high traffic

- **Stateless API** (no session in memory) → run many instances behind a load balancer.
- **Short transactions** + right-sized **connection pool** (HikariCP) + **PgBouncer** when there are many instances.
- **Rate limiting** per user / merchant / API key (token bucket in Redis) → `429`.
- **Queue for spikes:** accept the request → `202 Accepted` + payment ID → workers process it at a safe speed → client polls or gets a webhook. Good for flash sales and ticket launches.
- **Read/write split:** history and reports from a **read replica**; money writes always on the **primary**.
- **Hot account problem:** one merchant wallet receiving thousands of credits per second means every request waits on the **same row lock**. Fixes:
  - Insert **ledger entries only** (inserts don't fight over one row) and update the balance **asynchronously** in batches.
  - Or split the balance into **N sub-account rows** (e.g. 10 buckets, pick one at random), and the real balance = the sum.
  - This is the same idea as the **credit batch mode** in CAS `user-notify`: group usage and apply one update per subscription every 20 s.
- **Isolation level:** `READ COMMITTED` + explicit row locks / conditional updates is usually enough. With `SERIALIZABLE`, you **must retry** serialization failures.

### 7. Security & compliance

- HTTPS only; authentication (OAuth2 / JWT, or API key + secret for partners); **sign requests** from partners.
- **Never store card numbers or CVV** (PCI DSS): use the provider's tokens.
- The **amount comes from the server** (the order or product price), never from the client request.
- **Audit log** of every status change: who, when, old and new value.
- Mask sensitive data in logs (account numbers, phone numbers).

### ⭐ Follow-up questions they will ask

**Q. Two requests with the same idempotency key arrive at exactly the same time. What happens?**
Both try to `INSERT` the key. PostgreSQL makes the second insert **wait** until the first transaction finishes; then it gets a conflict and returns the **saved result** or `409`. Only one payment is created.

**Q. The webhook arrives before the API has finished responding to the client.**
No problem: the webhook handler uses `UPDATE … WHERE status = 'PENDING'`. Whichever runs first wins, and the other sees 0 rows updated. The client gets the final status by polling `GET /payments/{id}`.

**Q. Redis distributed lock or database lock?**
- DB lock / constraint: the **source of truth**, strongly consistent, simpler. My default for money.
- Redis lock: useful to **reduce load** before hitting the DB, or to coordinate non-DB work. But locks can expire mid-operation, so **never rely on Redis alone** for money; keep the DB constraint as the final guard.

**Q. How do you handle a payment that goes across services (Order → Payment → Membership)?**
A **saga**: Order `PENDING` → Payment `SUCCESS` → event → Membership issues the card. If a step fails, run **compensation** (refund, cancel order). Publish events through an **outbox**; consumers are **idempotent**.

**Q. How do you do refunds?**
A refund is a **new payment record + reverse ledger entries**, never deleting or editing the original. Check that `total refunded ≤ original amount`, using a row lock on the original payment to stop two parallel refunds.

**Q. How do you test concurrency?**

```java
@Test
void onlyOneWithdrawalSucceeds_whenBalanceIsEnoughForOne() throws Exception {
    // wallet balance = 100; 50 threads each try to withdraw 100 at the same moment
    int threads = 50;
    ExecutorService pool = Executors.newFixedThreadPool(threads);
    CountDownLatch start = new CountDownLatch(1);
    AtomicInteger success = new AtomicInteger();
    List<Future<Object>> futures = new ArrayList<>();

    for (int i = 0; i < threads; i++) {
        futures.add(pool.submit(() -> {
            start.await();                                   // all threads start together
            try {
                walletService.pay(walletId, new BigDecimal("100"));
                success.incrementAndGet();
            } catch (InsufficientBalanceException ignored) { }
            return null;
        }));
    }
    start.countDown();
    for (Future<Object> f : futures) f.get();

    assertThat(success.get()).isEqualTo(1);
    assertThat(walletRepository.findById(walletId).orElseThrow().getBalance())
            .isEqualByComparingTo("0");
}
```

- Run it against a **real PostgreSQL** (Testcontainers), not H2; locking behaves differently.
- Plus **load tests** (k6, JMeter, Gatling) to find the real throughput limit and watch p95/p99 latency, errors and DB locks.

**Q. How do you know everything is correct at the end of the day?**
**Reconciliation:** compare our successful payments with the **bank's settlement report** (amount, count, transaction IDs). Report any mismatch and fix it through the ledger (adjustment entries), never by editing data by hand.

**Q. What do you monitor?**
Payment success/failure rate, provider latency and timeouts, circuit breaker state, count of payments stuck in `PENDING`, DB lock waits and deadlocks, connection pool usage. **Alert** when the failure rate jumps or PENDING payments pile up.

### One-line summary to finish with

> "**Idempotency key** so it charges once, **atomic update or row lock** so balances never go wrong, **append-only ledger + state machine** so every cent is explainable, **no bank calls inside DB transactions**, **verified idempotent webhooks + outbox + reconciliation** for failures, and **stateless scaling with rate limits and circuit breakers** for high traffic."

---

## 18. Bakong KHQR: research + your UYFC experience

> Facts below come from NBC's official KHQR / Bakong documents and well-known SDKs (sources at the end). Where something is **not confirmed**, it is marked ⚠️. Say "I'd check the current NBC document" rather than guessing numbers.

### What you actually built (UYFC): know this cold

UYFC's member card is an account at **Bongloy** (a payment provider connected to Bakong). The Laravel API calls Bongloy, not the Bakong Open API directly:

| UYFC endpoint | Bongloy API | What it does |
|---|---|---|
| `khqr-generate` | `/app/bakongGenIndividualKHQR` | Generate an **individual KHQR** for the member's card account (account ID, name, amount, currency) |
| `khqr-verify` / `khqr-decode` | `/app/bakongVerifyKHQR`, `/app/bakongDecodeKHQR` | Check a scanned QR is valid (CRC/format) and read its fields (receiver, amount, currency) before paying |
| `check-bakong-account`, `list-bakong-bank`, `check-bakong-other-bank` | `/app/bakongQueryBakongAccount`, `/app/bakongQueryBankList`, `/app/bakongQueryOtherBankAccount` | Look up a Bakong account / bank list / account at another bank, so the user sees the receiver name before sending |
| `bakong-topup-wallet` | `/app/bakongTopUpWallet` | Top up the card wallet from Bakong |
| `bakong-member-transfer` | `/app/bakongMemberTransfer` | Send money to a Bakong account |
| `webhook` | (called by Bongloy) | Notifications: `BAKONG_INCOMMING`, `BAKONG_OUTGOING`, top-up, payment, withdrawal… |

**Webhook flow (from the code):**
1. Bongloy calls our `webhook` endpoint; we **save the raw message first** (`WebHook` table), so nothing is lost if processing fails.
2. Each field arrives **RSA-encrypted**; we decrypt with **our private key** (OpenSSL).
3. Map by type → find the member's card → build the message (amount, sender or receiver, bank) → **push notification** (OneSignal).
4. Amounts arrive in **minor units** (we divide by 100); currency is an **ISO 4217 number**: **116 = KHR**, **840 = USD**.

**30-second answer:**
> "In UYFC the member card is a Bongloy account linked to Bakong. I integrated Bongloy's API to generate, verify and decode KHQR codes, top up the wallet from Bakong, and transfer to other Bakong accounts. Bongloy pushes RSA-encrypted webhooks for incoming and outgoing transfers; we store each webhook first, decrypt it, match it to the member's card and send a push notification. Amounts come in minor units with ISO currency codes, 116 for riel and 840 for dollars."

---

### KHQR basics

- **Bakong:** the **National Bank of Cambodia's (NBC)** real-time payment system connecting banks and payment institutions. Money moves instantly between different banks and wallets, in **KHR and USD**.
- **KHQR:** Cambodia's **national QR payment standard**, built on **EMVCo Merchant-Presented Mode (MPM)**, the same international base as Thai QR, VietQR and DuitNow. **One QR can be scanned by any bank app** in the Bakong network.
- **Cross-border:** Cambodian banks advertise KHQR payments in neighbouring countries (e.g. Malaysia's DuitNow, Laos, Vietnam), and Thailand accepts Cambodian tourists' QR payments. ⚠️ Partners and dates change; check NBC announcements.

### Static vs dynamic KHQR

| | **Static** | **Dynamic** |
|---|---|---|
| Amount | None, the payer types it | **Fixed** in the QR (amount > 0) |
| Reuse | Same QR for everyone (sticker at a shop) | **One QR per order / payment** |
| Expiration | No | **Required** (timestamp in **milliseconds**); the SDK errors if it's missing (code 45) or expired (code 46) |
| Check status by MD5 (Open API) | ❌ Not supported | ✅ `check_transaction_by_md5` |
| Use for | Small shops, donations | **E-commerce, online checkout, bills, memberships** |

**Online systems should use dynamic KHQR:** exact amount, an expiry, and an automatic status check per order.

### Individual vs merchant KHQR

- **Individual** (tag **29**): pays to a person's or solo merchant's **Bakong account ID**, like `name@bank`. UYFC generates **individual** KHQR for each member's card account.
- **Merchant** (tag **30**): a registered merchant with a merchant ID and acquiring bank.

### What's inside a KHQR string (EMVCo TLV)

Every field is **Tag (2 digits) + Length (2 digits) + Value**. For example, `000201` means tag `00`, length `02`, value `01`.

| Tag | Meaning |
|---|---|
| `00` | Payload format indicator (`01`) |
| `01` | Point of initiation: `11` = static, `12` = dynamic |
| `29` / `30` | Account information: individual / merchant (Bakong account ID, bank…) |
| `52` | Merchant category code |
| `53` | Currency: `116` KHR, `840` USD |
| `54` | Amount (dynamic QR) |
| `58` | Country code `KH` |
| `59` / `60` | Merchant name / city |
| `62` | Additional data: bill number, mobile number, store label, terminal… |
| `99` | KHQR timestamps (creation / **expiration** for dynamic QR) |
| `63` | **CRC**: always last; a 4-hex-digit checksum of everything before it |

**CRC is not security.** It only detects a damaged or wrongly typed QR. Anyone who changes the QR can **recompute the CRC**, so the real security is **checking the payment on the server** (receiver account, amount, currency).

---

### Two ways to integrate KHQR

**1. Directly with the Bakong Open API (NBC)**
1. Generate a dynamic KHQR with the **KHQR SDK** (Java, JS, PHP, Go, Dart ports exist). The SDK returns the **QR string** and its **MD5 hash**.
2. Save `md5` with the order (**unique index**) and show the QR (or a **deeplink** on mobile).
3. **Poll** `POST /v1/check_transaction_by_md5` with `Authorization: Bearer <token>`. There is also **`check_transaction_by_md5_list`** to check many at once (added in API v1.0.5). ⚠️ The maximum list size isn't confirmed.
4. When it's found, **compare amount, currency and receiver account** with the order → mark `PAID` once.
- **Token:** obtained by registering on the Bakong site; it **expires every 90 days**. NBC emails a reminder **3 days before**; renew via the website or the `renew_token` API.
- ⚠️ Developers report **HTTP 403 when calling from servers outside Cambodia** (third-party claim, not official). Test from your real hosting region, or host the checker in Cambodia.
- ⚠️ Documents mention both `api-bakong.nbc.gov.kh` and `api-bakong.nbc.org.kh`; confirm the current production URL from NBC.

**2. Through a bank / payment provider** (Bongloy, ABA PayWay, ACLEDA, Wing…): the provider generates the QR and sends **webhooks / callbacks**; you integrate one provider API. **This is what UYFC does.**

| | Direct Bakong Open API | Through a provider |
|---|---|---|
| Status | **Poll** by MD5 | **Webhook** (+ polling fallback) |
| Setup | NBC token, KHQR SDK | Contract with the provider, its API keys |
| Extra features | QR + status | Cards, wallets, refunds, settlement reports |

---

### ⭐ Q1. "Explain how a KHQR payment works, end to end."

```text
 Customer            Our frontend          Our backend                   Bakong / Provider
    │  click "Pay"        │                     │                                │
    │────────────────────►│  POST /payments     │                                │
    │                     │  (Idempotency-Key)  │                                │
    │                     │────────────────────►│ create payment PENDING         │
    │                     │                     │ generate dynamic KHQR          │
    │                     │                     │ (amount, currency, bill no.,   │
    │                     │                     │  expiry) → save qr + md5       │
    │                     │◄────────────────────│ return QR + paymentId          │
    │  scan QR in any     │                     │                                │
    │  bank app & pay ───────────────────────────────────────────────────────────►│
    │                     │  GET /payments/{id} │  poll by md5  ─────────────────►│
    │                     │  (poll / SSE)       │  or webhook   ◄─────────────────│
    │                     │                     │ verify amount, currency,       │
    │                     │                     │ receiver → PAID (once)         │
    │                     │                     │ outbox → issue card, receipt   │
    │                     │◄────────────────────│ status = PAID                  │
    │◄── "Payment success"│                     │                                │
```

Key points: the **amount comes from the server**, the frontend **never calls Bakong** (the token is a secret), and the backend **decides "paid"**, never the client.

### ⭐ Q2. How do you know the customer has paid?

- **Provider (UYFC):** the provider's **webhook** tells us. We still keep a **polling / reconciliation job** for missing webhooks.
- **Bakong Open API:** there's no merchant webhook in the Open API docs, so we **poll by MD5** until it's paid or the QR expires.
- In both cases: check **amount + currency + receiver account** match the order, and update with `WHERE status = 'PENDING'` so it's processed **once**.

### ⭐ Q3. Thousands of QR codes are waiting for payment. How do you poll efficiently?

- The **frontend polls our API** (or we push with SSE/WebSocket); **only the backend polls Bakong**.
- A **scheduled worker** checks **only non-expired PENDING** payments, in **batches** (`check_transaction_by_md5_list`).
- **Backoff:** check often in the first minutes (every few seconds), less often later; **stop at expiry**.
- Several workers can run safely if each one **claims rows** with `SKIP LOCKED` in a **short** transaction and calls Bakong **outside** the transaction:

```sql
-- claim a batch: other workers skip these rows
UPDATE payments SET next_check_at = now() + interval '10 seconds'
WHERE id IN (
    SELECT id FROM payments
    WHERE status = 'PENDING' AND expires_at > now() AND next_check_at <= now()
    ORDER BY next_check_at
    LIMIT 50
    FOR UPDATE SKIP LOCKED)
RETURNING id, md5, amount, currency;

-- after Bakong says it's paid (separate short transaction)
UPDATE payments SET status = 'PAID', bakong_hash = :hash, paid_at = now()
WHERE id = :id AND status = 'PENDING';

-- expiry job (with a small grace period for late confirmations)
UPDATE payments SET status = 'EXPIRED'
WHERE status = 'PENDING' AND expires_at < now() - interval '2 minutes';
```

```java
// Calling the Bakong Open API (Spring RestClient); field names per NBC's Open API document
BakongCheckResponse res = bakongClient.post()
        .uri("/v1/check_transaction_by_md5")
        .header(HttpHeaders.AUTHORIZATION, "Bearer " + bakongToken)
        .body(Map.of("md5", payment.md5()))
        .retrieve()
        .body(BakongCheckResponse.class);

if (res.responseCode() == 0 && res.data() != null) {
    // compare res.data().amount(), currency(), toAccountId() with our payment before marking PAID
}
```

- Add a **timeout, retry with backoff and a circuit breaker** (Resilience4j) around the Bakong call, and respect its rate limits.

### Q4. What is the MD5 for? Isn't MD5 insecure?

MD5 here is just an **ID for the QR string**: the SDK hashes the QR and Bakong lets you look up the transaction by it. It is **not** used for security (passwords, signatures), so MD5's weaknesses don't matter for this. Put a **unique index** on it in the DB.

### ⭐ Q5. Tricky cases: what do you do when…

| Case | Handling |
|---|---|
| **Customer pays, then closes the app** | The backend still detects it (webhook / polling) → PAID → receipt; the user sees it next time they open the app |
| **Payment confirmed just after we marked EXPIRED** | Keep a grace period; if money still arrives → record it as `PAID_LATE` → fulfil the order or **refund**, never ignore money |
| **User generates a new QR for the same order and pays both** | Accept any QR linked to the order; the second payment is a **duplicate** → flag it and refund |
| **Webhook arrives twice** | Idempotent: unique transaction hash + `WHERE status = 'PENDING'` |
| **Amount or currency doesn't match** | Don't mark PAID; flag for manual review |
| **Bakong / provider API is down** | Circuit breaker; payments stay PENDING; the poller catches up later; show "checking payment…" |
| **Static QR (customer types the amount)** | Under- or over-payment is possible → match by bill number / reference and amount; handle the difference |

### ⭐ Q6. How do refunds work with KHQR?

KHQR is a **push payment**: the customer sends money; we **can't pull it back**. A refund is a **new transfer back** to the customer's account (through the bank or provider transfer API; UYFC has `bakong-member-transfer`) plus a **reverse ledger entry**. Check `total refunded ≤ paid amount` with a row lock to stop double refunds.

### ⭐ Q7. How do you secure a KHQR integration?

- Keep the **Bakong token / provider keys** on the server only, in a secrets manager or environment variables, never in the frontend or the mobile app.
- **Never trust the client** saying "I paid"; only the server's check or a verified webhook counts.
- **Check the receiver account** in the payment result is **ours**. Stops tricks like a fake static QR sticker over the real one.
- **Webhooks:** HTTPS, verify a **signature** or shared secret, **allow-list provider IPs**, idempotent processing.
  - Know the difference: UYFC's webhook data is **encrypted** with our public key (only we can read it), which gives **confidentiality**. **Proving the sender** needs a **signature** from the provider or an IP allow-list / secret. Good "what would you improve" point.
- Amount from the **server-side order**; `BigDecimal` / `NUMERIC`; mask account numbers in logs; audit log of status changes.

### Q8. How do you handle the Bakong token expiring every 90 days?

Automate renewal (`renew_token`) or at least **alert well before expiry** (NBC also emails 3 days before). Store the token as a secret so it can be **changed without a redeploy**, and run a **health check** that calls a cheap Bakong endpoint so a 401 is noticed before customers are affected.

### Q9. Amounts and currencies?

- Two currencies: **KHR (116)** and **USD (840)**. Keep currency **on every amount**; never add KHR and USD together.
- Store as **integer minor units** or `NUMERIC`; **never `double`**. UYFC's webhooks send minor units (÷ 100).
- KHR is in practice used **without decimals**; USD has **2 decimals**. Validate per currency.

### Q10. How do you reconcile at the end of the day?

Compare our `PAID` payments with the **bank / provider settlement report**: transaction hash, amount, currency, time. Investigate any payment we have that they don't (or the reverse); fix with **adjustment ledger entries**, never by editing data.

### One-line summary to finish with

> "**Dynamic KHQR per order with an expiry**, save the **MD5 / reference**, **poll or receive verified webhooks**, check **amount, currency and receiver** on the server, mark **PAID once**, handle **late, duplicate and refund** cases, and **reconcile daily**."

### Sources

- NBC: [KHQR Guideline](https://bakong.nbc.gov.kh/download/KHQR%20Guideline.pdf) · [KHQR Content Guideline v1.3](https://bakong.nbc.gov.kh/download/KHQR/integration/KHQR%20Content%20Guideline%20v.1.3.pdf) · [KHQR SDK Document v2.9](https://bakong.nbc.gov.kh/download/KHQR/integration/KHQR%20SDK%20Document.pdf)
- NBC: [Bakong Open API Document](https://bakong.nbc.gov.kh/download/KHQR/integration/Bakong%20Open%20API%20Document.pdf) · [Open API online docs](https://api-bakong.nbc.gov.kh/document) · [QR Payment Integration guide](https://bakong.nbc.gov.kh/download/QR%20Payment%20Integration.pdf)
- SDKs: [bakong-khqr (npm)](https://www.npmjs.com/package/bakong-khqr?activeTab=readme) · [bakong-khqr-php](https://github.com/fidele007/bakong-khqr-php) · [go-khqr](https://pkg.go.dev/github.com/ishinvin/go-khqr)
- EMVCo base spec: [Merchant-Presented QR Specification v1.1](https://mvallim.github.io/emv-qrcode/docs/EMVCo-Merchant-Presented-QR-Specification-v1.1.pdf)
- 403 outside Cambodia (third-party claim): [Bakong Relay](https://www.bakongrelay.com/)
- Cross-border: [PPCBank](https://www.ppcbank.com.kh/?p=81712) · [Bank of Thailand: cross-border QR](https://www.bot.or.th/en/financial-innovation/digital-finance/digital-payment/cross-border-payment.html)
