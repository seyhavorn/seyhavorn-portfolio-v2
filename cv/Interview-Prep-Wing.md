# Wing — Interview Preparation (Backend Developer · Java)

Two steps:
1. **HR quick call** (phone, 5–10 minutes): screening questions + salary.
2. **HR + Technical interview** on **Microsoft Teams**.

Technical questions in depth → see [Interview-Prep-Backend-Java-API.md](Interview-Prep-Backend-Java-API.md). This file adds what is specific to **Wing** and to these two steps.

---

## Step 1 — HR quick call

**Goal of this call:** HR checks basic fit (conflict of interest, salary, notice period, availability). Keep answers **short, polite and clear**. Smile when you talk. They can hear it.

Have this ready next to your phone:
- Your CV (the Backend Java · API version)
- Your **salary number** (see below)
- Your **notice period**
- Your calendar (to pick an interview time)

### 1. Do you have any relatives working at Wing?
> **KH:** បាទ ខ្ញុំគ្មានបងប្អូន ឬសាច់ញាតិណាម្នាក់ធ្វើការនៅ Wing ទេ។
> **EN:** No, I don't have any relatives working at Wing.

Banks ask this to check for **conflicts of interest**, and they verify it later (forms, background check). Give the **true** answer. If you do have a relative there, say so plainly. It is usually only a problem when you would work in the same team or report to each other, while hiding it can cancel an offer.

### 2. How much salary do you expect?

**Strategy**
1. **First, politely ask for their range.**
   > **KH:** មុននឹងប្រាប់ ខ្ញុំសូមដឹងពីចន្លោះប្រាក់ខែ ដែល Wing បានកំណត់សម្រាប់តំណែងនេះបានទេ បាទ?
   > **EN:** Before I answer, may I know the salary range Wing has for this position?
2. If they insist, **give a range**, not one number. The **bottom of your range** should be a number you are happy with.
   > **KH:** ផ្អែកលើបទពិសោធន៍ ៤ឆ្នាំ ៧ខែ ផ្នែក Backend Java និងការដឹកនាំក្រុម ខ្ញុំរំពឹងប្រាក់ខែប្រហែល **$____ ដល់ $____ (Gross)** ក្នុងមួយខែ។ ប៉ុន្តែខ្ញុំអាចពិភាក្សាបាន អាស្រ័យលើអត្ថប្រយោជន៍សរុប។
   > **EN:** Based on my 4 years 7 months in Java backend and leading a team, I'm expecting around **$____ to $____ gross per month**. I'm open to discuss depending on the full benefits package.
3. **Always say Gross or Net.** In Cambodia, gross salary is reduced by **salary tax (up to 20%)** and NSSF. Ask: *"Is this range gross or net?"*

**How to choose your numbers**
- Start from your **current salary**. A job change usually asks for **+20% to +35%**.
- Example: current $1,200 → ask **$1,500 – $1,700 gross**.
- Rough market guide for **4–5 years Java backend / senior developer at a bank or fintech in Phnom Penh: about $1,300 – $2,200 per month**. This is an estimate, not verified data. Check with friends in banks, LinkedIn posts or recruiter ads before the call.
- Wing is a large bank, so also count **benefits**: 13th-month salary / bonus, health insurance (you + family?), seniority pay, laptop, training, hybrid work.

**If they ask your current salary:**
> **KH:** ប្រាក់ខែបច្ចុប្បន្នរបស់ខ្ញុំប្រហែល $____ ប៉ុន្តែសម្រាប់តំណែងថ្មីនេះ ខ្ញុំផ្តោតលើទំនួលខុសត្រូវ និងតម្លៃការងារ ដែលខ្ញុំអាចផ្តល់ជូន។
> **EN:** My current salary is around $____, but for this role I'm focusing on the responsibilities and the value I can bring.

(Be honest if you share it. Banks may ask for a payslip later.)

### 3. Other questions HR may ask on the quick call

| Question | Short answer (fill in your details) |
|---|---|
| Are you working now? Where? | Yes, Senior Software Engineer at BRONX Technology, since 2022 (now leading 2 engineers). |
| Why are you looking for a new job? | I want to grow in **backend and integration work at larger scale**, especially in **banking/fintech**, and Wing is a leader in digital payments in Cambodia. |
| Notice period? | **KH:** ខ្ញុំត្រូវជូនដំណឹងក្រុមហ៊ុនបច្ចុប្បន្ន **__ ខែ** (usually 1 month — check your contract). |
| When can you start? | After my notice period, around **[date]**. |
| Are you OK working at the office / location? | Yes. (Ask: hybrid? working hours?) |
| When are you free for the interview? | Give **2–3 time options**. Choose a quiet place with good internet. |
| Do you know about Wing? | Yes: Wing Bank, a leading mobile banking and payments company in Cambodia: wallet, transfers, bill payments, agents, merchant payments and KHQR. |

### 4. Questions you can ask HR (pick 1–2)
- What are the next steps and who will be in the interview?
- Is the technical interview live coding, system design or Q&A?
- Is the salary range gross or net, and what benefits are included?

**End the call:**
> **KH:** អរគុណច្រើនបាទ សម្រាប់ពេលវេលា។ ខ្ញុំរង់ចាំការជួបសម្ភាសន៍បន្ទាប់។
> **EN:** Thank you very much for your time. I look forward to the next interview.

---

## Step 2 — HR + Technical interview (Microsoft Teams)

### A. Teams setup (do this the day before)
- [ ] Install **Microsoft Teams** desktop app; test the meeting link (open it once).
- [ ] Display name: **Vorn Seyha** (not a nickname).
- [ ] Test **camera, microphone and speakers** (Settings → Devices → Make a test call).
- [ ] **Camera at eye level**, light in front of you (not behind), plain background or **blur background**.
- [ ] Wear a **shirt** (like your CV photo). Sit up straight, look at the camera when you talk.
- [ ] Laptop **charged and plugged in**, close Slack/Telegram/notifications, **Do Not Disturb** on.
- [ ] Wired internet or strong Wi-Fi; mobile hotspot ready as backup.
- [ ] Practise **screen sharing** (share a window, not your whole screen). They may ask you to code or show a project.
- [ ] Open and ready (but closed during the call unless asked): IntelliJ with a small Spring Boot project, a SQL editor, your CV PDF.
- [ ] Join **5 minutes early**. If the call drops, rejoin immediately and say *"Sorry, my connection dropped."*

### B. HR part (about 15–20 minutes)

**1. Tell me about yourself.** Use the 60-second intro from the main prep file, ending with:
> …and that's why I applied to Wing: I want to build **APIs and integrations for a payment platform used by millions of people** in Cambodia.

**2. Why Wing?**
> Wing is one of the **leaders in digital payments** in Cambodia, and its services are used every day by many people. I've already built **payment integration (Bakong KHQR)** and **APIs for partners**, so I want to bring that experience to a bigger platform where reliability and security really matter. I also want to learn from an **experienced banking technology team**.

**3. Why are you leaving BRONX?**
> I've grown a lot there, from intern to leading a small team. Now I want **bigger scale and deeper backend/integration work** in fintech.

**4. What are your strengths?**
> **Backend + database design**, **reliable integrations** (retries, idempotency, monitoring), and **communication**: I meet clients and turn requirements into specifications.

**5. Weakness?**
> I haven't used **Oracle and SOAP in production** yet; my projects used PostgreSQL, MySQL and REST. I've already started practising both, and the core skills (SQL, transactions, API contracts) are the same.

**6. How do you handle pressure / urgent production issues?**
> Stay calm, check monitoring and logs first, fix the root cause, communicate status to the team, then add a test or alert so it doesn't happen again.

**7. Where do you see yourself in 3–5 years?**
> As a **strong senior / lead backend engineer** in fintech: designing reliable payment and integration systems and helping junior developers grow.

**8. Salary** (they may ask again). Use the same range as Step 1. **Keep it consistent.**

### C. Technical part (about 30–60 minutes)

Expect questions from the main prep file. Wing is a **payments bank**, so prepare especially for these:

#### 1. Payments & partner integration (most likely)

**Q: A merchant/partner calls our payment API, times out and retries. How do you prevent a double payment?**
> **Idempotency.** The partner sends a unique **reference / Idempotency-Key**; we store it with a **unique constraint**. A repeated request returns **the first result** instead of creating a new payment. Plus **daily reconciliation** with the partner/Bakong to catch any mismatch.

**Q: How do you do a money transfer between two wallets safely?**
> In **one database transaction**: lock both accounts in a **fixed order** (e.g. by account ID) with `SELECT … FOR UPDATE` to avoid deadlocks, check balance, **debit and credit**, write a **transaction record** (ledger), commit. Never update balance without a ledger entry. Amounts as **`BigDecimal`** (Java) / `NUMBER(19,2)` (Oracle), never `double`.

```java
@Transactional
public Transfer transfer(String fromId, String toId, BigDecimal amount, String reference) {
    if (transferRepo.existsByReference(reference))           // idempotency
        return transferRepo.findByReference(reference);

    // lock in a fixed order to avoid deadlocks
    var first  = accountRepo.lockById(fromId.compareTo(toId) < 0 ? fromId : toId);
    var second = accountRepo.lockById(fromId.compareTo(toId) < 0 ? toId : fromId);
    var from = first.getId().equals(fromId) ? first : second;
    var to   = from == first ? second : first;

    if (from.getBalance().compareTo(amount) < 0) throw new InsufficientBalanceException();
    from.debit(amount);
    to.credit(amount);
    return transferRepo.save(Transfer.completed(fromId, toId, amount, reference));
}
// Repository: @Lock(LockModeType.PESSIMISTIC_WRITE) @Query("select a from Account a where a.id = :id")
```

**Q: A partner's system is down while we're sending them transactions.**
> **Timeout → retry with backoff → circuit breaker → queue/outbox → alert → reconcile later.** Mark the transaction **PENDING**, not FAILED, until we know the real result; then check status with the partner. I built this pattern for Telegram alerts (outbox, retries, dead-letter, circuit breaker).

**Q: How do you receive a payment callback (webhook) safely?**
> Verify the **signature/HMAC** or token, check **amount + reference** against our record, handle **duplicates** (idempotent), respond **200 quickly**, and process in the background. Log everything for disputes.

**Q: What is KHQR / Bakong?**
> **Bakong** is the National Bank of Cambodia's payment system; **KHQR** is the national QR standard, so one QR works across banks and wallets. I integrated **Bakong KHQR payments** in the UYFC membership API: generate the QR, receive the payment result, update the member's status.

#### 2. Security (banks care a lot)
- HTTPS everywhere, **OAuth2 / JWT**, short-lived tokens, **least privilege** roles.
- **Never log** passwords, PINs, full card numbers or OTPs; mask sensitive data (`012***678`).
- Encrypt sensitive data at rest; secrets in a **vault / environment**, not in code.
- **Rate limiting**, input validation, protection against SQL injection (prepared statements), **audit logs** for every important action.
- **OTP** for sensitive actions (I built OTP flows in the SMS gateway and UYFC).

#### 3. Oracle + SOAP (your gaps: be ready)
- Read **Part 7** of the main prep file (SOAP vs REST, Spring-WS example, Oracle vs PostgreSQL table).
- Many Cambodian banks run a **core banking system** that exposes **SOAP** services and uses **Oracle**. You may integrate your Java services with it. Say: *"I'd use Spring Web Services / JAXB from the WSDL, with timeouts, retries and full request/response logging."*
- Practise **before** the interview: a tiny Spring-WS service + Oracle Free in Docker (one sequence, one PL/SQL procedure).

#### 4. High volume & performance
- **Indexes** based on real queries, `EXPLAIN PLAN`, pagination, avoid N+1.
- **Caching** (Redis) for read-heavy data (e.g. fee tables), not for balances.
- **Async / queues** (RabbitMQ / Kafka) for notifications and non-critical work.
- **Partitioning** big transaction tables by date (like your NIYEAY HR monthly partitions).
- **Monitoring**: Prometheus/Grafana, alerts on error rate and response time.

#### 5. Live coding on screen share (possible)
- **Think out loud.** Explain your plan before typing.
- Start simple → make it work → then improve.
- Test with an example at the end.
- Likely tasks: a small REST endpoint (controller + DTO + validation + service), a SQL query (top N per group, duplicates, totals per customer), or a Java exercise (duplicates, word count, two-sum). Practise the ones in Parts 6 and 10 of the main file.

**Good phrases when you are not sure:**
> "Let me think for a moment."
> "I haven't used that exact tool, but I would approach it like this…"
> "To clarify, do you mean…?"

### D. Your questions at the end (pick 2–3)
1. What systems will I work on first: wallet, partner APIs, or internal systems?
2. Do your partner integrations use **REST or SOAP** more? Which **core banking** system do you integrate with?
3. How does the team handle releases and production support (on-call)?
4. What does success look like in the first 3 months?
5. What do you enjoy most about working at Wing?

### E. After the interview
Send a short thank-you message/email to HR the same day:
> Dear [Name], thank you for the interview today for the Backend Developer position. I enjoyed learning about [something they mentioned], and I'm excited about the chance to contribute to Wing's payment and partner integration systems. Best regards, Vorn Seyha.

---

## Quick summary card (read 10 minutes before each step)

| Topic | Your answer |
|---|---|
| Relatives at Wing | Answer truthfully (KH/EN script above) |
| Salary | Ask their range first → give a **gross** range $____–$____ → say you're open to discuss total benefits |
| Notice period | __ month(s); start date ~ ______ |
| Why Wing | Leader in digital payments; I've built payment + partner APIs; want bigger scale |
| Best stories | 1) Ticket numbers clash → row lock + unique key · 2) UYFC partner API (client ID/secret, limits, Bakong KHQR) · 3) Telegram outbox + retries + circuit breaker |
| Gap answer | Oracle + SOAP not in production yet; same core skills; already practising |
| Money rules | `BigDecimal`, one transaction, lock in fixed order, idempotency key, ledger record, reconcile |
