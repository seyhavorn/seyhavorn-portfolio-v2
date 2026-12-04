# Interview Prep — Backend Developer (Java · APIs · Third-Party Integration)

Based on the job post:
- **Responsibilities:** build backend apps (internal + external), maintain and fix bugs, work in cross-functional teams, help write system design and functional specs, build APIs for third-party partners, support partner integration.
- **Requirements:** Bachelor in CS, Java + Spring (2+ yrs), OOP, SQL / Oracle / RDBMS + database design, REST **and SOAP**.

**How to use this file**
1. Read Part 1 and practise the 60-second intro out loud until it feels natural.
2. For each question, remember the **key points** (bold), not the exact words.
3. Always answer with a real example from your projects — that is what makes you different from other candidates.
4. Study Part 7 (Oracle + SOAP) carefully. These are your two gaps, and the interviewer will likely ask about them.

> Answer pattern that works for most questions: **What it is → How I used it → Result.**
> For stories: **Situation → What I did → Result** (keep it under 2 minutes).

---

## Part 1 — Opening questions

### Q1. Tell me about yourself. (about 90 seconds)

> Thank you. My name is **Vorn Seyha**. I'm a backend developer with **4 years and 8 months** of experience at BRONX Technology, where I grew from intern to **Senior Software Engineer**. Today I lead a team of **two mid-level engineers**.
>
> I mainly build backend systems with **Java and Spring Boot**. My biggest project is **CAS, the Cambodia Agrometeorological Service**. It's live at **cas.appchamka.com**, and you're welcome to have a look. It sends **weather forecasts, warnings for floods, drought and pests, and crop advice** to farmers in 4 provinces. The backend is **12 Spring Boot microservices** with Spring Cloud, Keycloak, PostgreSQL with PostGIS, and RabbitMQ. I also set up its **Ubuntu servers from scratch**, with Docker, Nginx and monitoring.
>
> A big part of my work is **APIs used by other systems**. In the UYFC membership platform, **partner apps connect to our API with their own client ID and secret**, and we integrate **Bakong KHQR** for payments. I also built an **SMS gateway** that connects several SMS providers behind one API.
>
> I enjoy **database design**. In our HR system I split large attendance tables by month so queries stay fast as data grows.
>
> Besides coding, I write the **technical design and specifications**, review code and handle releases. I'm applying because this role is exactly what I like doing: **backend APIs, partner integration and database design**.

#### Version 2: short introduction (about 60 seconds)

Use this when time is short, or when they say *"Briefly introduce yourself."*

> Hello, my name is **Vorn Seyha**. I'm a **Senior Software Engineer at BRONX Technology** with **4 years and 8 months** of experience in backend development. I currently lead a team of **two engineers**.
>
> My main stack is **Java and Spring Boot**: Spring Cloud for microservices, Spring Security with **Keycloak, OAuth2 and JWT**, and Spring Data JPA. I also work with **PHP Laravel and Node.js NestJS**.
>
> For databases, I use **PostgreSQL and MySQL**, with **Redis** for caching, **Liquibase and Flyway** for database changes, and **RabbitMQ** for messaging.
>
> For DevOps, I work with **Docker, Nginx, AWS**, CI/CD pipelines on **GitHub Actions and GitLab CI**, and monitoring with **Prometheus and Grafana** on Ubuntu and Windows servers. I test with **JUnit and MockMvc**.
>
> I'm excited about this role because it matches my strengths: **building REST APIs, integrating with third-party systems, and designing databases**.

#### Tips for mentioning the CAS website

- Say the address slowly: **"C-A-S dot app-chamka dot com"**.
- If it's a video call, offer to share your screen: *"If it helps, I can share my screen and show the website for one minute."* Show the public site (forecast map, warnings) and say which parts the backend services power. Don't open admin pages or show any data that isn't public.
- Open the site the day before and again just before the interview to make sure it loads.
- If they ask what *you* built, be precise: the backend services, Keycloak login across services, caching, Telegram alerts through RabbitMQ, and the server setup and monitoring.

### Q2. Why do you want to leave your current job?
> I've learned a lot at BRONX and I'm grateful. I'm looking for a place where I can **go deeper into backend and integration work** at a larger scale, with **more partners, more data and more users**. I also want to work with **enterprise systems like Oracle and SOAP**, which are common in banking and finance.

(Never complain about your current company.)

### Q3. Why should we hire you?
> Three reasons. First, **I've already done this job's main tasks**: partner APIs, third-party integration and database design. Second, **I take care of systems after release**: I set up monitoring, fix bugs and handle releases myself. Third, **I can work with both technical and non-technical people**: I meet clients, write proposals and turn requirements into specifications.

### Q4. What are your weaknesses?
> I haven't used **Oracle or SOAP in production**. My projects used PostgreSQL, MySQL and REST. But the concepts are the same: SQL, transactions, indexes, and API contracts. I've already started studying Oracle's differences from PostgreSQL and Spring Web Services for SOAP. I learn quickly: I moved from Laravel to Spring Boot and became the lead on Java projects.

---

## Part 2 — Responsibilities (they will ask "how do you…")

### Q5. How do you build a backend application from zero?
**Key points:** requirements → design → database → API → code → tests → deploy → monitor.
> First I make sure I understand the business need and write it down. Then I design the **database tables** and the **API endpoints** before writing code. I build it in layers — **Controller → Service → Repository** — with validation and clear error responses. I write **unit and integration tests (JUnit, MockMvc)**, deploy with **Docker and CI/CD**, and set up **monitoring (Prometheus, Grafana)** so I know when something breaks.
>
> Example: **NIYEAY HR**: I designed it as one Spring Boot app with **14 modules**, 23 tracked database changes with Liquibase, and monthly table partitions.

### Q6. A user reports a bug in production. What do you do?
**Key points:** reproduce → logs → find root cause → fix + test → release → prevent.
> 1. **Understand and reproduce:** ask for steps, time, user ID, request data.
> 2. **Check logs and monitoring:** error logs, Grafana dashboards, database.
> 3. **Find the root cause**, not just the symptom.
> 4. **Fix it with a test** that fails before the fix and passes after.
> 5. **Release** through the normal pipeline (or a hotfix if urgent), then confirm with the user.
> 6. **Prevent it:** add validation, an alert, or a test so it doesn't happen again.

**Real story to tell (pick one you know well), e.g. the ticket numbers:**
> In our ticket system, two tickets sometimes got the **same number** when created at the same time. The old code used `MAX(number) + 1`, which is unsafe when two requests run together. I changed it to a **sequence table locked with `SELECT … FOR UPDATE`** plus a **unique constraint on (company_id, number)**. After that, numbers never clashed again.

### Q7. How do you maintain old code you didn't write?
> I read the code and tests first, run it locally, and make **small, safe changes**. Before changing risky code, I **add tests around it** so I know I didn't break anything. I leave the code a bit cleaner each time (rename unclear names, remove duplication) but don't rewrite everything at once.

### Q8. How do you work with cross-functional teams (BA, QA, frontend, business)?
> I make sure everyone agrees on **the same written requirement**. I join planning, explain technical limits in simple words, and give honest estimates. With frontend teams I agree on the **API contract first** (request, response, errors) so both sides can work in parallel. With QA, I share test data and edge cases.
>
> Example: in UYFC, the API I built was used by a **Vue 3 support site and Angular admin sites**. We agreed the contract early so the frontend team wasn't blocked.

### Q9. How do you help write a system design / functional specification?
**Key points:** goal, users, flows, data, API, non-functional, risks.
> A good spec has: **the goal**, **who uses it**, **main flows** (step by step), **business rules**, **data model**, **API list** (endpoints, request/response, errors), and **non-functional needs**: security, performance, availability, logging. I also list **risks and open questions**.
>
> I do this today: I meet clients, write **technical proposals and estimates**, and design the architecture for my team.

### Q10. How do you design an API for third-party partners?
**This is a key question for this job. Cover all of these:**
1. **Clear contract:** documented with Swagger/OpenAPI (or WSDL for SOAP), with examples.
2. **Security:** each partner gets a **client ID + secret** (or OAuth2 client credentials); HTTPS only; optionally IP allow-list.
3. **Rate limits per partner** so one partner can't slow down everyone.
4. **Versioning:** `/api/v1/...` so changes don't break existing partners.
5. **Idempotency:** partner sends an `Idempotency-Key` (or reference number); if they retry, we don't create the same payment twice.
6. **Consistent errors:** same JSON error format with an error code and message.
7. **Logging and audit:** log every request with a correlation ID, so we can investigate partner issues.
8. **Sandbox/UAT environment** for partners to test before production.

> In UYFC, partner apps connect with **their own client ID and secret, with request limits**, and staff use normal logins. Urgent support tickets also send alerts to Telegram.

### Q11. How do you support integration with a third-party partner?
> Before: share **documentation, a sandbox, test credentials and sample requests** (a Postman collection). During testing: check logs together and agree on error codes. After go-live: **monitor errors and response times** for that partner and set alerts.
>
> When **we call their system**, I protect our system: **timeouts, retries with backoff, and a circuit breaker** (Resilience4j) so their downtime doesn't take us down. For important actions, I use a **queue or an outbox** so nothing is lost.
>
> Example: in the ticket engine, Telegram alerts are saved **in the same database transaction** as the ticket (outbox), then a worker sends them with **retries**, a **dead-letter state after 5 failures**, and a **circuit breaker** when Telegram is down.

### Q12. A partner says our API is slow. What do you do?
> 1. Get details: which endpoint, time, request ID.
> 2. Check **monitoring**: is it slow for everyone or only them? Which part: DB, external call, network?
> 3. Check the **database**: run `EXPLAIN`, look for missing indexes or N+1 queries.
> 4. Fix: add an **index**, fix the query, add **caching** (Redis/Caffeine), use **pagination**, or move slow work to a **background job**.
> 5. Measure again and tell the partner the result.

---

## Part 3 — Java and Spring

### Q13. What is Spring Boot and why use it?
> Spring Boot makes Spring apps quick to start: **auto-configuration**, **embedded server (Tomcat)**, **starter dependencies**, and **production features** (Actuator health checks, metrics). You focus on business code, not setup.

### Q14. What is Dependency Injection / IoC?
> The framework creates objects (**beans**) and gives them to the classes that need them, instead of the class creating them with `new`. This makes code **loosely coupled and easy to test** (you can inject a mock). I prefer **constructor injection** because dependencies are clear and fields can be `final`.

### Q15. `@Component`, `@Service`, `@Repository`, `@Controller`, what's the difference?
> All are beans. `@Service` marks business logic, `@Repository` marks data access (and **translates database exceptions** to Spring exceptions), `@Controller` / `@RestController` handle HTTP. `@RestController` = `@Controller` + `@ResponseBody`.

### Q16. How does `@Transactional` work? Common mistakes?
> Spring wraps the bean in a **proxy** that starts and commits/rolls back the transaction.
> Common mistakes:
> - **Self-invocation:** calling a `@Transactional` method from the same class skips the proxy → no transaction.
> - It only rolls back on **unchecked exceptions** by default. Use `rollbackFor = Exception.class` for checked ones.
> - Putting it on **private methods** doesn't work.
> - Long transactions that **call external APIs** hold DB locks too long. Call external systems outside the transaction (or use an outbox).

### Q17. What is the N+1 problem in JPA/Hibernate?
> Loading a list of N parents, then Hibernate runs **one extra query per parent** for children → N+1 queries. Fix with **`JOIN FETCH`**, **`@EntityGraph`**, batch fetching, or a DTO query.
> I fixed this kind of issue in Niyeay Live Chat: unread counts were loaded **one query per chat**; I replaced them with **one `GROUP BY` query**.

### Q18. How do you handle errors in a REST API?
> A global **`@RestControllerAdvice`** with `@ExceptionHandler` methods returning one standard error format: `code`, `message`, `details`, `timestamp`, `path`. Validation errors → **400**, not found → **404**, business rule → **409/422**, unexpected → **500** (log the details, don't show the stack trace to the client).

### Q19. How do you validate input?
> Bean Validation on DTOs: `@NotNull`, `@Size`, `@Email`, `@Pattern`, with `@Valid` in the controller. Business rules (e.g. "balance must be enough") go in the **service layer**.

### Q20. How do you secure a Spring Boot API?
> **Spring Security** with **JWT or OAuth2** (I use **Keycloak** in CAS and NIYEAY AI). Role-based access with `@PreAuthorize`. HTTPS, input validation, rate limiting, no secrets in code (use environment variables / a vault), and **encrypted sensitive data**. For partners: client credentials and per-partner limits.

### Q21. Java core questions to expect (short answers)
| Question | Short answer |
|---|---|
| `==` vs `equals()` | `==` compares references; `equals()` compares values. Override `equals` **and** `hashCode` together. |
| `HashMap` how it works | Array of buckets; `hashCode` picks the bucket, `equals` finds the key; since Java 8 long buckets become trees. Not thread-safe → `ConcurrentHashMap`. |
| `ArrayList` vs `LinkedList` | ArrayList: fast random access. LinkedList: fast insert/remove at ends. ArrayList is the usual choice. |
| Checked vs unchecked exceptions | Checked must be declared/caught (`IOException`); unchecked extend `RuntimeException`. |
| `String` immutable, why? | Safe for sharing, caching (string pool), hash keys, and thread safety. Use `StringBuilder` for many changes. |
| `final`, `finally`, `finalize` | final = can't change/override; finally = always runs after try; finalize = deprecated. |
| What's new in Java 17–21 | **Records**, **sealed classes**, **pattern matching for switch**, **text blocks**, **virtual threads** (Java 21). I used **virtual threads** in NIYEAY HR/AI. |
| Thread safety | Avoid shared mutable state; use `synchronized`, locks, atomic classes, or concurrent collections. |
| Stream API | `list.stream().filter(...).map(...).collect(...)`, which is declarative and readable; don't overuse it for simple loops. |

---

## Part 4 — OOP and design

### Q22. What are the 4 pillars of OOP?
| Pillar | Meaning | Example from my work |
|---|---|---|
| **Encapsulation** | Hide data, expose behaviour | Entity fields private; change state only through methods like `ticket.resolve()` |
| **Abstraction** | Show *what*, hide *how* | `SmsProvider` interface: callers just call `send()` |
| **Inheritance** | Reuse from a parent class | Base entity class with audit fields (createdAt, updatedBy) |
| **Polymorphism** | Same call, different behaviour | `PlasGateProvider.send()` vs `NomSaProvider.send()` |

### Q23. Explain SOLID with examples.
- **S: Single Responsibility:** one class, one reason to change. *Controller handles HTTP only; service has business logic; repository does data.*
- **O: Open/Closed:** add features without editing old code. *SMS gateway: add a new provider by adding a new class that implements `SmsProvider`, with no change to existing code.*
- **L: Liskov Substitution:** a subclass must work wherever the parent works. *Any `SmsProvider` can replace another.*
- **I: Interface Segregation:** small, focused interfaces instead of one huge one.
- **D: Dependency Inversion:** depend on interfaces, not concrete classes. *Service depends on `SmsProvider`, and Spring injects the real one.*

```java
public interface SmsProvider {
    SendResult send(String phone, String message);
    String name();
}

@Component class PlasGateProvider implements SmsProvider { /* call PlasGate API */ }
@Component class NomSaProvider    implements SmsProvider { /* call NomSa API */ }

@Service
class SmsService {
    private final Map<String, SmsProvider> providers;   // Spring injects all providers
    SmsService(List<SmsProvider> list) {
        this.providers = list.stream().collect(Collectors.toMap(SmsProvider::name, p -> p));
    }
    SendResult send(String providerName, String phone, String msg) {
        return providers.get(providerName).send(phone, msg);   // polymorphism
    }
}
```

### Q24. Interface vs abstract class?
> **Interface:** a contract; a class can implement many; can have default methods. **Abstract class:** shared code + state; a class can extend only one. Use an interface for "can do" (e.g. `SmsProvider`), an abstract class for shared base behaviour.

### Q25. Composition vs inheritance?
> Prefer **composition** ("has-a"): more flexible and easier to test. Use inheritance only for a true "is-a" relationship.

### Q26. Design patterns you've used?
> **Strategy** (SMS providers), **Repository** (data access), **Builder** (DTOs / requests), **Factory** (creating provider clients), **Outbox** (reliable alerts in the ticket engine), **Circuit Breaker** (Resilience4j around AI calls), **State machine** (ticket status flow).

---

## Part 5 — SQL, RDBMS and database design

### Q27. What is normalization? 1NF, 2NF, 3NF?
> Organizing tables to **remove duplicate data** and avoid update problems.
> - **1NF:** each column has one value; no repeating groups.
> - **2NF:** 1NF + every non-key column depends on the **whole** primary key.
> - **3NF:** 2NF + no column depends on another non-key column.
>
> Sometimes I **denormalize on purpose** for read speed (e.g. a stored count), but only with a clear reason.

### Q28. How do you design a database for a new feature?
> 1. List the **entities and relationships** (1-to-many, many-to-many → join table).
> 2. Choose **primary keys**, **foreign keys**, **unique constraints**, **NOT NULL**.
> 3. Plan **indexes** from the real queries (filters, joins, sorting).
> 4. Add **audit columns** (created_at, updated_by) and **soft delete** if needed.
> 5. Manage changes with **migration tools** (Liquibase / Flyway), never by hand.
> 6. Think about **growth**: partitioning, archiving.

### Q29. What is an index? When not to use one?
> A data structure (usually **B-tree**) that makes finding rows fast, like a book's index. Costs: **slower INSERT/UPDATE** and extra storage. Don't add indexes on small tables, rarely queried columns, or columns with very few distinct values (unless combined).
> **Composite index order matters:** `(company_id, created_at)` helps `WHERE company_id = ? ORDER BY created_at`, but not a query on `created_at` alone.

### Q30. How do you find and fix a slow query?
> Run **`EXPLAIN` / `EXPLAIN ANALYZE`** (Oracle: `EXPLAIN PLAN`) → look for **full table scans**, bad joins, sorting large data. Fix: add the right index, rewrite the query, avoid `SELECT *`, avoid functions on indexed columns in `WHERE`, paginate, cache.
> Example: in the ticket engine I used a **trigram (GIN) index** for fast Khmer/English search and **one query with `COUNT(*) FILTER`** for all status counts instead of many queries.

### Q31. What are transactions and ACID?
> A transaction is a group of operations that succeed or fail together.
> **Atomicity** (all or nothing), **Consistency** (rules stay valid), **Isolation** (transactions don't disturb each other), **Durability** (once committed, it stays).

### Q32. Isolation levels?
| Level | Prevents |
|---|---|
| Read Uncommitted | nothing |
| **Read Committed** (default in Oracle and PostgreSQL) | dirty reads |
| Repeatable Read | + non-repeatable reads |
| Serializable | + phantom reads (strongest, slowest) |

### Q33. How do you stop two users updating the same row at the same time?
> - **Pessimistic locking:** `SELECT … FOR UPDATE` locks the row until commit. (I used this for ticket numbers.)
> - **Optimistic locking:** a `version` column (`@Version` in JPA); if someone else changed it first, the update fails and you retry.
> Use optimistic for low conflict, pessimistic for high conflict or money/counters.

### Q34. JOIN types?
> **INNER** (matching rows in both), **LEFT** (all left + matches), **RIGHT**, **FULL OUTER**, **CROSS** (every combination). Also **self join** (e.g. employee → manager).

### Q35. `WHERE` vs `HAVING`? `DELETE` vs `TRUNCATE` vs `DROP`?
> `WHERE` filters rows **before** grouping; `HAVING` filters **groups** after `GROUP BY`.
> `DELETE` removes rows (can filter, can roll back); `TRUNCATE` removes all rows fast; `DROP` removes the whole table.

### Q36. SQL practice (they may ask you to write these)
```sql
-- 1. Second highest salary
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- 2. Top 3 salaries per department (works in Oracle and PostgreSQL)
SELECT * FROM (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees e
) WHERE rnk <= 3;

-- 3. Find duplicate emails
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) > 1;

-- 4. Customers with no orders
SELECT c.* FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- 5. Total paid per customer this month
SELECT customer_id, SUM(amount) AS total
FROM payments
WHERE status = 'PAID' AND paid_at >= TRUNC(SYSDATE, 'MM')      -- Oracle
GROUP BY customer_id
ORDER BY total DESC;
```

### Q37. Large table that keeps growing, what do you do?
> **Partitioning** (e.g. by month), **archiving** old data, the right **indexes**, and **pagination**.
> Example: in NIYEAY HR, **attendance and timesheet tables are split by month automatically**, so queries for this month stay fast.

---

## Part 6 — REST APIs

### Q38. What makes a good REST API?
> Resources as nouns (`/customers/{id}/orders`), correct **HTTP methods**, correct **status codes**, **JSON**, **versioning**, **pagination**, **filtering**, consistent **error format**, **documentation**, and security.

### Q39. HTTP methods and idempotency
| Method | Use | Idempotent? |
|---|---|---|
| GET | read | ✅ |
| POST | create | ❌ (use an idempotency key for payments) |
| PUT | replace | ✅ |
| PATCH | partial update | usually ❌ |
| DELETE | delete | ✅ |

### Q40. Common status codes
> **200** OK · **201** Created · **204** No Content · **400** Bad Request · **401** Unauthorized (not logged in) · **403** Forbidden (no permission) · **404** Not Found · **409** Conflict · **422** Validation/business error · **429** Too Many Requests · **500** Server Error · **502/503/504** upstream/unavailable/timeout.

### Q41. A partner calls "create payment", times out, and retries. How do you avoid a double payment?
> **Idempotency.** The partner sends a unique **reference / `Idempotency-Key`**. We store it with a **unique constraint**. If the same key comes again, we **return the first result** instead of creating a new payment. Also reconcile daily with the payment provider.

### Q42. Webhooks/callbacks from a partner (e.g. payment confirmed)?
> Verify the **signature** (HMAC) or token, check the **amount and reference** against our record, make the handler **idempotent** (callbacks can arrive twice), respond fast (**200**), and do heavy work in the **background**. Log everything for disputes.

---

## Part 7 — Your two gaps: SOAP and Oracle (study these!)

### Q43. What is SOAP?
> SOAP is a **protocol for web services using XML**. Every message is an **Envelope** with an optional **Header** (security, metadata) and a **Body** (the data); errors come back as a **Fault**. The contract is a **WSDL** file that describes the operations, and the data types are defined in **XSD**. It's common in **banks, government and enterprise systems** because of strict contracts and standards like **WS-Security**.

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:pay="http://example.com/payment">
  <soapenv:Header/>
  <soapenv:Body>
    <pay:GetPaymentStatusRequest>
      <pay:referenceNo>TX202611300001</pay:referenceNo>
    </pay:GetPaymentStatusRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

### Q44. SOAP vs REST?
| | SOAP | REST |
|---|---|---|
| Format | XML only | Usually JSON (any format) |
| Contract | Strict (WSDL + XSD) | Optional (OpenAPI) |
| Transport | Usually HTTP (also others) | HTTP |
| Security | WS-Security standard | HTTPS + OAuth2/JWT |
| Errors | SOAP Fault | HTTP status codes |
| Typical use | Banks, government, legacy enterprise | Web, mobile, modern partner APIs |
| Weight | Heavier | Lighter, faster to build |

### Q45. How would you build or call a SOAP service in Spring?
> **To expose a SOAP service:** Spring Web Services, **contract-first**: write the **XSD**, generate Java classes with **JAXB**, create an `@Endpoint` with `@PayloadRoot`, and Spring generates the **WSDL**.
> **To call a partner's SOAP service:** generate client classes from their **WSDL** (JAXB / `wsimport` / Maven plugin) and call it with **`WebServiceTemplate`**, with **timeouts** and **logging** of requests/responses.

```java
@Endpoint
public class PaymentEndpoint {
    private static final String NS = "http://example.com/payment";

    @PayloadRoot(namespace = NS, localPart = "GetPaymentStatusRequest")
    @ResponsePayload
    public GetPaymentStatusResponse status(@RequestPayload GetPaymentStatusRequest req) {
        GetPaymentStatusResponse res = new GetPaymentStatusResponse();
        res.setStatus(paymentService.findStatus(req.getReferenceNo()));
        return res;
    }
}
```

**Honest answer if they ask "Have you used SOAP?"**
> Not in production. My partner integrations were REST. But I understand how SOAP works (WSDL, XSD, envelope, faults, WS-Security), and in Spring it's the same layered design: only the endpoint layer changes. I've prepared by building a small Spring-WS sample, and I'm confident I can pick it up quickly.

👉 **Do this before the interview:** build a tiny Spring Boot SOAP service (one operation from an XSD) and call it from SoapUI or Postman. 2–3 hours, and then you can honestly say you've built one.

### Q46. Have you used Oracle? What's different from PostgreSQL/MySQL?
> I've used **PostgreSQL and MySQL** in production; SQL, indexes, transactions and design are the same skills. Key Oracle differences I know:

| Topic | Oracle | PostgreSQL |
|---|---|---|
| Text type | `VARCHAR2` | `VARCHAR` / `TEXT` |
| Number | `NUMBER(p,s)` | `NUMERIC`, `INTEGER` |
| Auto ID | `SEQUENCE` / `GENERATED AS IDENTITY` (12c+) | `SERIAL` / `IDENTITY` |
| Limit rows | `FETCH FIRST 10 ROWS ONLY` (12c+), old: `ROWNUM` | `LIMIT 10` |
| Current date | `SYSDATE`, `SYSTIMESTAMP` | `NOW()` |
| Null check | `NVL(x, 0)` | `COALESCE(x, 0)` (Oracle has it too) |
| Empty string | `''` is treated as **NULL** ⚠️ | `''` is not NULL |
| Procedures | **PL/SQL** (procedures, functions, packages, triggers) | PL/pgSQL |
| Dummy table | `SELECT 1 FROM DUAL` | `SELECT 1` |
| Explain | `EXPLAIN PLAN FOR …` | `EXPLAIN ANALYZE …` |

> With Spring Boot + JPA, switching to Oracle is mostly **driver, dialect and ID strategy** (`@SequenceGenerator`). For complex logic that already exists in **PL/SQL**, I can call stored procedures with `SimpleJdbcCall` or `@Procedure`.

👉 **Do this before the interview:** run **Oracle Free (Docker: `gvenzl/oracle-free`)**, create 2 tables, a sequence and one small PL/SQL procedure, and connect from Spring Boot.

---

## Part 8 — Scenario / system design questions

### Q47. Design an API so partners can check a customer's payment status.
> - **Endpoint:** `GET /api/v1/payments/{referenceNo}` (REST) or a `GetPaymentStatus` SOAP operation.
> - **Auth:** partner client ID + secret (or OAuth2 client credentials), HTTPS, IP allow-list.
> - **Rules:** a partner can only see **its own** payments (filter by partner ID).
> - **DB:** `payments(reference_no UNIQUE, partner_id, amount, status, created_at)` + index on `(partner_id, reference_no)`.
> - **Performance:** cache recent statuses for a short time; rate limit per partner.
> - **Ops:** log with a correlation ID, alert on error spikes, provide a sandbox and docs.

### Q48. Our system must call a partner API that is sometimes down. How do you design it?
> **Timeout** on every call → **retry with backoff** for temporary errors → **circuit breaker** to stop calling when it's clearly down → **queue/outbox** so requests are not lost and are sent later → **alert** the team → **reconcile** afterwards.
> I used exactly this pattern for Telegram alerts (outbox, retries, dead-letter, circuit breaker) and Resilience4j around AI calls in NIYEAY AI.

### Q49. How do you handle a big release safely?
> Test in **dev → UAT → production**, use **database migrations** (Liquibase/Flyway) that are backward compatible, deploy with **CI/CD**, release in a quiet time window, have a **rollback plan**, then **monitor** errors and response times after release. On AWS Elastic Beanstalk we do **releases with no downtime**.

### Q50. Monolith or microservices?
> It depends on the team and the problem. **Microservices** help when parts need to scale or be released separately (CAS: **12 Spring Boot services**). But they add network, monitoring and data complexity. For NIYEAY HR I chose a **modular monolith** (one app, 14 modules): simpler to run, and we can split later if needed. I choose the simplest design that solves the real need.

---

## Part 9 — Behavioural questions (use real stories)

| Question | Story to use |
|---|---|
| A hard technical problem you solved | Ticket numbers clashing → `FOR UPDATE` sequence + unique key |
| A time you improved performance | NIYEAY HR monthly partitions / Live Chat N+1 → one `GROUP BY` query |
| A time you handled an unreliable third party | Telegram outbox + retries + circuit breaker; SMS gateway switching providers |
| Leading or mentoring | Lead 2 mid-level engineers: sprint planning, code review, technical decisions |
| Working with a difficult requirement / client | Meeting clients, writing proposals, clarifying scope before estimating |
| Learning something new fast | Moving from Laravel to Spring Boot; Spring AI for NIYEAY AI |
| A mistake you made | Pick a real one (e.g. a release without enough testing) → what you changed after (tests, checklist, monitoring) |
| Conflict in the team | Disagreement on design → compared options with data, agreed, documented the decision |

**Story template (60–90 seconds):**
> **Situation:** what was the problem and why it mattered.
> **Action:** what *I* did (say "I", not only "we").
> **Result:** number or clear outcome + what I learned.

---

## Part 10 — Small coding questions (practise on paper)

```java
// 1. Reverse a string
String reverse(String s) { return new StringBuilder(s).reverse().toString(); }

// 2. Is it a palindrome?
boolean isPalindrome(String s) {
    String c = s.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
    return c.equals(new StringBuilder(c).reverse().toString());
}

// 3. First duplicate in a list
Integer firstDuplicate(List<Integer> nums) {
    Set<Integer> seen = new HashSet<>();
    for (Integer n : nums) if (!seen.add(n)) return n;
    return null;
}

// 4. Count words
Map<String, Long> countWords(String text) {
    return Arrays.stream(text.toLowerCase().split("\\s+"))
                 .collect(Collectors.groupingBy(w -> w, Collectors.counting()));
}

// 5. Two numbers that add up to a target (O(n))
int[] twoSum(int[] a, int target) {
    Map<Integer, Integer> idx = new HashMap<>();
    for (int i = 0; i < a.length; i++) {
        Integer j = idx.get(target - a[i]);
        if (j != null) return new int[]{j, i};
        idx.put(a[i], i);
    }
    return new int[0];
}
```

Also be ready to write a simple **REST controller** with a DTO, validation and a service, plus a **JPA entity** with a relationship.

---

## Part 11 — Questions to ask them (pick 3)

1. What systems or partners will I integrate with first? Are they **REST or SOAP**?
2. Which database do you use most: **Oracle** only, or others too? Do you use a lot of PL/SQL?
3. How does the team work: Scrum, code review, how often do you release?
4. How do you test integrations with partners: is there a UAT/sandbox environment?
5. What does success look like for this role in the first 3 months?
6. What is the biggest technical challenge the team has right now?

---

## Part 12 — Final checklist (day before)

- [ ] Practise the **60-second intro** out loud 3 times.
- [ ] Prepare **3 stories**: ticket numbers (concurrency), partner API (UYFC), unreliable third party (outbox/circuit breaker).
- [ ] Build the **small Spring-WS SOAP sample** (Q45).
- [ ] Try **Oracle Free in Docker** + one sequence + one PL/SQL procedure (Q46).
- [ ] Write the **5 SQL queries** (Q36) on paper without looking.
- [ ] Re-read your CV: every line on it can be asked about.
- [ ] Prepare your **3 questions** for them (Part 11).
- [ ] Bring your CV (PDF printed), know your salary expectation, check the route/time.
