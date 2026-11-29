# CV Review — VORN Seyha · Officer, IT Digital Channel (Full Stack Developer)

Reviewed file: `VORN_Seyha_CV_Officer_Digital_Channels(FullStack).pptx` (3 pages)
Compared against: the portfolio content (`src/data/cv.ts`) and the project write-ups you shared.

---

## 1. Overall verdict

Your CV has **real, deep technical substance**, especially the CAS and Directus project bullets. The problems are focus, consistency and length:

- **It isn't tailored to the job.** "Digital Channels" at a bank or fintech means customer-facing web, mobile and chat channels, payments, security and reliability. Your strongest match for that, the **UYFC Bakong KHQR payment and card platform**, isn't on the CV at all. Neither are your **Telegram bot channels** (NIYEAY AI, CAS).
- **The experience bullets are generic.** They describe duties ("Building and maintaining Spring Boot microservices") instead of naming systems and results. Your projects section does the opposite and is much stronger.
- **It's 3 pages, with the wrong projects taking the space.** Three Angular 8 admin panels (UYFC HQ, Visakha FC, TMS) take over a page. Your best recent backend, AI and fintech work (NIYEAY AI, NIYEAY HR, UYFC Backend) is missing.
- **Facts conflict with your portfolio** (education years, Java version, certifications, Laravel version). A recruiter who opens both will notice. See Section 4.

**Target:** 2 pages, tailored to Digital Channels, every fact matching the portfolio.

---

## 2. Top 10 fixes (in priority order)

| # | Fix | Why |
|---|-----|-----|
| 1 | **Add the UYFC Backend API (Bakong KHQR payments, card lifecycle)** as a featured project | It's your only payments/fintech experience, and it's the closest match to a bank Digital Channels role |
| 2 | **Rewrite the summary for the role** (draft in Section 3) | The current one is generic and uses claims ("Expert", "Proven track record", "Passionate") that reviewers skip |
| 3 | **Fix the education years.** CV says **2019–2023**; portfolio says **2018–2022** | Conflicting dates look careless; a bank will check them in background screening |
| 4 | **Resolve certifications.** The portfolio lists AWS Cloud Practitioner, Spring Professional and Docker Certified Associate; the CV lists **none** | If you hold them, add them to the CV (strong for a bank). If you don't, **remove them from the portfolio now** |
| 5 | **Rewrite Senior and Software Engineer bullets to name systems and outcomes** (drafts in Section 3) | "Building and maintaining microservices" could be anyone; "Built NIYEAY AI…" is you |
| 6 | **Merge the two Directus entries** ("Multi-Tenant Directus Administration Platform" + "Directus CMS Factory") | They're one system (control plane + admin UI); listing both looks like padding |
| 7 | **Cut UYFC HQ Admin and Visakha FC CMS** (Angular 8, ~2022–23) to one line each, or remove them | Old frontend admin panels; they push out stronger, more relevant work |
| 8 | **Remove the high-school entry and soft-skill list**; add levels to Languages | Space for evidence; "Leadership, Teamwork…" without proof adds nothing |
| 9 | **Reconsider the Reference block** (current manager's name and phone) | Listing your current manager while job-hunting can alert your employer, and their number needs their consent. Use "References available on request" unless the employer asks |
| 10 | **Fix typos and naming** (Section 5) | "PostgresSQL" twice, "VueJs", "NodeJs · NestJs", "CI&CD" — small, but visible to technical reviewers |

---

## 3. Section-by-section review

### Header

```
VORN SEYHA
Officer, IT Digital Channel (Full Stack Developer)
vornseyha4758@gmail.com · +85596 409 6066 · https://seyhavorn.info/
```

- ✅ Using the target job title is a good tactic for a tailored application.
- ⚠️ Name order: CV says **VORN SEYHA**, portfolio says **Seyha Vorn**. Either is fine (Khmer vs. Western order), but use one consistently on the CV, portfolio, LinkedIn and email signature.
- ⚠️ Phone format: write `+855 96 409 6066`.
- ⚠️ URL: drop `https://` and the trailing slash: `seyhavorn.info`.
- ➕ Add **Phnom Penh, Cambodia**, **linkedin.com/in/seyha-vorn** and **github.com/seyhavorn**.

### Summary

**Current:**
> Senior Full Stack Software Engineer with 4 yrs of progressive experience. Expert in Spring Boot microservices, Laravel, and Angular/Vue.js ecosystems. Proven track record in AI integration (RAG, Spring AI, Ollama, OpenAI), cloud infrastructure (AWS, Docker, Kubernetes), and high-performance database optimization. Passionate about building scalable, intelligent systems and mentoring engineering teams.

**Problems**
- "4 yrs" doesn't match your dates (May 2022 → now = **4 yrs 7 mos**) or the portfolio.
- "Expert", "Proven track record" and "Passionate" are claims, not evidence. Reviewers skip them.
- Nothing connects you to **digital channels, payments, security or customer-facing systems**.
- The header says "Officer, Digital Channel" but the first words say "Senior… Engineer". Bridge the two in one sentence.

**Suggested rewrite (tailored to Digital Channels):**
> Full-stack software engineer with 4 yrs 7 mos building customer-facing platforms on Spring Boot, Laravel, Vue and Angular — including Bakong KHQR payments and card services, multi-tenant SaaS, and AI assistants delivered over web and Telegram. I take features from API and database design through secure authentication (OAuth2/Keycloak, JWT, SSO) to CI/CD and production servers, and currently lead a small squad as Senior Software Engineer at BRONX Technology.

### Education

| Current | Recommendation |
|---|---|
| Bachelor of Computer Science, RUPP, **2019–2023** | Confirm the real years and match the portfolio (currently **2018–2022**) |
| Short Course: English Language Programs, RUPP, 2019–2022 | Keep, or move to Languages as "English — Professional (RUPP English Language Program)" |
| Secondary & High School, Hun Sen Phnom Sontok, 2016–2019 | **Remove.** Not expected with 4+ years of experience |

### Work Experience: Senior Software Engineer (Aug 2025 – Present)

**What's good:** leadership (standups, sprint planning, code review), client-facing work (requirements, proposals, estimates) and DevOps ownership. These are exactly what an "Officer" role values.

**Problems**
- **9 bullets, and 3 of them repeat DevOps:** CI/CD pipelines · Ubuntu + Docker + AWS · AWS + Docker + Kubernetes + "zero-downtime". Merge them into one.
- **No system names and no numbers.** NIYEAY AI, NIYEAY HR, UYFC payments, BPC are all missing.
- **Mixed verb forms:** "Acting… Engaging… Designing…" Use the present tense for your current role: *Lead, Run, Design*.
- **Claims to be ready to defend:** "zero-downtime deployments", "high availability", "architecting… Kubernetes". Keep them only if you can explain how in an interview. *(Update: you chose to remove Kubernetes and "zero-downtime" from the CV and portfolio.)*
- "a squad of 2 engineers": say who they are: **"lead two mid-level engineers"**.

**Suggested bullets (pick 5–6):**
- Lead two mid-level engineers as de facto team lead: sprint planning, daily standups, code reviews and architecture decisions.
- Run client requirement meetings, write technical proposals and give effort estimates for new features and projects.
- Built **NIYEAY AI**, a multi-tenant RAG and agentic AI assistant (Java 22, Spring AI, pgvector) for web and **Telegram**: role-scoped vector search, 11 agent tools over HR APIs and human-in-the-loop confirmation for write actions.
- Architected **NIYEAY HR**, a 14-module Spring Boot 4 multi-tenant HR SaaS: RS512 JWT with refresh rotation, monthly PostgreSQL partitioning and a Redis → Caffeine fallback cache.
- Developed the **UYFC membership API** (Laravel 12): **Bakong KHQR payments**, virtual/physical card lifecycle, OTP authentication and a ticketing API for external clients.
- Own DevOps for UAT and production: Ubuntu and Windows servers, Docker, Nginx, AWS and CI/CD pipelines in GitHub Actions / GitLab CI.

**Tech line:** cut it to 10–12 items. "CI/CD" and "GitHub Actions · GitLab CI" repeat each other; "RAG" belongs with Spring AI.

### Work Experience: Software Engineer (Mar 2024 – Jul 2025)

**Problems:** every bullet is generic ("Designed and implemented RESTful and GraphQL APIs…", "Applied SOLID, clean architecture"). This period contains **CAS, Directus CMS Factory, CRM and SMS Gateway**, and none of them are named.

**Suggested bullets:**
- Delivered **CAS**, a 12-microservice government agrometeorological platform (Spring Cloud Gateway, Eureka, Keycloak, PostGIS), and deployed it from scratch on Ubuntu with Docker, Nginx, Prometheus and Grafana.
- Built **Directus CMS Factory**, a Spring Boot control plane that provisions isolated CMS tenants (database, migrations, container, subdomain + SSL) in one API call, with automatic rollback.
- Built an enterprise **CRM** backend (DDD, 29 REST controllers, Caffeine + Redis cache) and a multi-tenant **SMS gateway** on Spring WebFlux with OTP lifecycle.
- Wrote JUnit / MockMvc tests and maintained Docker-based CI/CD deployments on AWS.

### Work Experience: Junior (Aug 2022 – Feb 2024) and Intern (May – Jul 2022)

- **Junior has 7 bullets, intern has 5.** That's too many for early roles. Use **3 for Junior and 1–2 for Intern**.
- Drop low-value lines: "Participated in Agile sprints…", "Collaborated with cross-functional teams…", "learned version control best practices".
- Name what you built: **UYFC HQ and Visakha FC admin portals (Angular 8 + Laravel)** and **CQH** (bilingual PWA).
- Title: "Software Engineer **Internship**" → "Software Engineer **Intern**".

### Skills

**Current:** a list of 5 hard areas + 5 soft skills, plus a "Tech Stacks" block.

- Remove the **soft skills** ("Leadership, Teamwork, Time Management, Communication"). Show them in experience bullets instead. "Version Control" isn't a soft skill; move "Git" into tech.
- Group the tech by category and put what the role needs first:
  - **Backend:** Java, Spring Boot, Spring Cloud, Laravel/PHP, NestJS, REST, GraphQL
  - **Frontend & channels:** Vue 3, Angular, TypeScript, Tailwind, PWA, Telegram Bot API
  - **Security:** Keycloak / OAuth2 / OIDC, JWT, SAML2 SSO, 2FA/OTP, RBAC
  - **Data:** PostgreSQL / PostGIS, MySQL, Redis
  - **DevOps:** Docker, Nginx, CI/CD (GitHub Actions, GitLab CI), AWS, Ubuntu / Windows Server, Prometheus / Grafana
  - **AI:** Spring AI, RAG, OpenAI, Ollama
  - **Payments:** Bakong KHQR (via Bongloy)

### Languages

- Add levels: **Khmer — Native**, **English — Professional working proficiency**.

### Reference

- See fix #9. If you keep it, make sure Mr. Ly Konglong has agreed and knows you're applying.

### Project Portfolios (rename to "Selected Projects")

| Project on CV | Keep? | Notes |
|---|---|---|
| **CAS** | ✅ Keep, #1 or #2 | Your best project write-up. Trim to 3 bullets; keep Gateway/Eureka/Resilience4j, Keycloak, observability, Telegram via RabbitMQ, Ubuntu deployment |
| **Enterprise TMS** (Angular 17) | ⚠️ Shorten to 2 bullets or 1 line | Frontend-only. "Offline-first PWA" and "i18n for multi-region scalability": keep only if you built them |
| **Multi-Tenant Directus Administration Platform** | 🔀 Merge | Same system as Directus CMS Factory. Combine into one entry with 3 bullets (control plane, security, tenant website + deployment) |
| **Directus CMS Factory** | ✅ Keep (merged) | The EC2 + Let's Encrypt + backup rotation details are great DevOps evidence. Add them to the portfolio too |
| **CQH** | ⚠️ 1–2 bullets | Good, but older. Keep the bilingual and offline-PWA points |
| **UYFC HQ Admin** (Angular 8) | ⚠️ 1 line, or remove | Replace with the **UYFC Backend API (KHQR)** project, which is far more relevant |
| **Visakha FC CMS** (Angular 8) | ❌ Remove or 1 line | Very similar to UYFC HQ Admin |
| *(missing)* **UYFC Backend API — Bakong KHQR & cards** | ➕ **Add, top 2** | Payments + security + external client API = Digital Channels |
| *(missing)* **NIYEAY AI** | ➕ Add | AI assistant delivered on web **and Telegram**, which is a digital channel |
| *(missing)* **Klocknow ESS** | ➕ Consider | Customer-facing self-service portal with SAML2 SSO, 2FA and geofenced check-ins: very "digital channel" |
| *(missing)* **NIYEAY HR** | ➕ Optional | Strong architecture story, if space allows |

**Recommended order for this role:** UYFC Backend API (KHQR) → CAS → NIYEAY AI → Directus CMS Factory → Klocknow ESS → *(one-line list: NIYEAY HR, TMS, CQH, UYFC/Visakha admin portals)*.

**Formatting per project:** title · role · one-line stack · **3 bullets max**. Several bullets currently run to 3–4 lines.

---

## 4. Consistency check: CV vs. portfolio

Fix these so both say the same thing. **Use whichever value is actually true.**

| Item | CV says | Portfolio says | Action |
|---|---|---|---|
| Education years | 2019 – 2023 | 2018 – 2022 | ❗ Confirm and align both |
| Total experience | 4 yrs | 4 yrs 7 mos | Use 4 yrs 7 mos |
| Certifications | *(none)* | AWS CP, Spring Professional, Docker DCA | ❗ Add to CV if real; otherwise remove from portfolio |
| Java version (CAS, Directus) | Java 21 | Java 22 (changed at your request) | ❗ Pick the true version for each project |
| CAS coverage | "4 provinces of Cambodia" | "across Cambodia" | Use "4 provinces" on both (more specific) |
| CAS stack | Eureka, Gateway, Resilience4j, RabbitMQ, Grafana, OpenTelemetry, ShedLock, Telegram bot, Caffeine | Not shown | Add to the portfolio diagram and decisions: it's stronger evidence |
| CQH framework | Laravel 10, PHP 8.1 | Laravel 9 | Align |
| Directus block types | 15+ | 18+ (from the code review) | Align |
| Directus deployment | AWS EC2, Let's Encrypt SSL, automated backups | Not mentioned | Add to the portfolio |
| Name order | VORN SEYHA | Seyha Vorn | Pick one style |
| Intern title | Software Engineer Internship | Software Engineer Intern | "Intern" |
| Missing on CV | — | NIYEAY AI, NIYEAY HR, UYFC Backend, Klocknow ESS, SMS Gateway, CRM, BPC | Add the relevant ones (Section 3) |

---

## 5. Typos and wording

| Current | Fix |
|---|---|
| PostgresSQL (×2: skills, Directus admin stack) | PostgreSQL |
| VueJs | Vue.js |
| NodeJs · NestJs | Node.js · NestJS |
| CI&CD | CI/CD |
| containerisation (British) vs. optimized (American) | Pick one spelling; American is more common in Cambodian tech hiring |
| Project Portfolios | Selected Projects |
| Tech Stacks | Technical Skills |
| Software Engineer Internship | Software Engineer Intern |
| (1yr 4mos) | (1 yr 4 mos), with a space, consistently |
| "Acting as… Engaging… Designing…" | Lead… Run… Design… |
| "squad of 2 engineers" | "two mid-level engineers" |
| "government-grade" | "government" (adjectives like "-grade" and "enterprise-grade" read as filler) |

---

## 6. Format and ATS

- **Length:** 3 pages → **2 pages**. Most of the cut comes from the Junior/Intern bullets, the high-school entry, the soft skills, and the Angular 8 projects.
- **Send a PDF, not the .pptx.** Many bank HR systems use applicant tracking software (ATS) to scan CVs. In your .pptx, text boxes read in a mixed order (Summary → Education → Summary text → Work Experience → Skills interleaved). Export to PDF and test it by pasting the PDF text into a plain-text editor. It should read top to bottom in a sensible order.
- **Keywords for Digital Channels:** make sure these appear naturally somewhere in the CV: *digital channels, customer-facing, mobile/web, payments, KHQR / Bakong, API security, OAuth2 / OIDC, SSO, 2FA/OTP, high availability, monitoring, CI/CD, Agile*.
- **Numbers:** you have some (12 services, 4 provinces, 25+ modules, 32 controllers, 34 models). Add **usage numbers** where you can: users or members served, transactions, uptime, response times, tenants. Even an approximation like "~X members" helps.

---

## 7. Final checklist

- [ ] Education years confirmed and identical on CV and portfolio
- [ ] Certifications either on both or on neither
- [ ] Java / Laravel versions true and identical everywhere
- [ ] Summary rewritten for Digital Channels (4 yrs 7 mos)
- [ ] UYFC Backend API (KHQR) added as a top project
- [ ] Directus entries merged
- [ ] Senior and Software Engineer bullets name real systems
- [ ] Junior ≤ 3 bullets, Intern ≤ 2
- [ ] High school and soft skills removed; language levels added
- [ ] Reference replaced with "available on request" (or consent confirmed)
- [ ] Typos fixed (PostgreSQL, Vue.js, Node.js, NestJS, CI/CD)
- [ ] LinkedIn, GitHub and location added to the header
- [ ] 2 pages, exported to PDF, text order checked
