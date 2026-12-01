<!--
VERSION 1 — BACKEND-FOCUSED CV (plain-language version)
Target: Backend Engineer / Senior Backend Engineer / Platform & DevOps-leaning roles.
Length: fits 2 A4 pages at 9–10pt.

Confirm before sending (these differ between your old CV and the portfolio):
  • Education years — used 2019–2023 (from your CV). Portfolio says 2018–2022.
  • Java version — used Java 22 (your earlier instruction). Your old CV says Java 21.
  • Certifications — not included (not on your CV). If you hold AWS CP / Spring Professional / Docker DCA, add a "Certifications" section; if not, remove them from the portfolio.
  • Update "4 yrs 8 mos" each month (May 2022 → today).
-->

# VORN SEYHA

**Senior Backend Engineer — Java / Spring Boot, DevOps & AI**

Phnom Penh, Cambodia · +855 96 409 6066 · vornseyha4758@gmail.com
seyhavorn.info · linkedin.com/in/seyha-vorn · github.com/seyhavorn

---

## Summary

Backend engineer with 4 yrs 8 mos of experience building software with Java (Spring Boot) and PHP (Laravel). I have built systems for government, payments, HR and AI products. I handle the whole process: designing the database and APIs, keeping them secure, and deploying them to live servers. I currently lead a team of two mid-level engineers.

---

## Technical Skills

- **Languages & frameworks:** Java, Spring Boot, Spring Cloud, Spring WebFlux, Spring Batch, PHP, Laravel, Node.js, NestJS
- **System design:** Microservices, multi-company (multi-tenant) systems, REST and GraphQL APIs, message queues (RabbitMQ), live updates (SSE)
- **Databases:** PostgreSQL (including PostGIS for maps and pgvector for AI search), MySQL, Redis, Caffeine, Liquibase, Flyway
- **Security:** Keycloak, OAuth2, JWT login, user roles and permissions, single sign-on (SAML2), two-factor login and one-time passwords, data encryption
- **DevOps & cloud:** Docker, Nginx, CI/CD (GitHub Actions, GitLab CI), AWS (EC2, S3, Elastic Beanstalk), Ubuntu Server, Windows Server, SSL certificates
- **Monitoring & reliability:** Prometheus, Grafana, OpenTelemetry, Resilience4j
- **AI:** Spring AI, RAG (AI answers from your own documents), Google Gemini, OpenAI, Claude, Ollama
- **Testing:** JUnit, MockMvc
- **Languages in apps:** English and Khmer (including Khmer numbers and dates)
- **Frontend (basic):** Vue 3, Angular, TypeScript

---

## Work Experience

### Senior Software Engineer — BRONX Technology Co., Ltd.
*Aug 2025 – Present (1 yr 5 mos) · Phnom Penh, Cambodia*

- Lead a team of two mid-level engineers: plan sprints, run daily stand-ups, review code and make technical decisions.
- Meet clients to gather requirements, write technical proposals and estimate time and effort.
- Built **NIYEAY AI**, an AI assistant that answers questions from each company's own documents (Java 22, Spring AI, PostgreSQL). Users only get answers from documents they are allowed to see, and the assistant can also do HR tasks, such as requesting leave, after the user confirms.
- Designed **NIYEAY HR**, an HR system used by many companies (Spring Boot 4). It is one application split into 14 modules, keeps large attendance tables fast by splitting them by month, and keeps working even if the Redis cache goes down.
- Developed the **UYFC membership API** (Laravel 12): Bakong KHQR payments, virtual and physical member cards, SMS one-time passwords, and a support-ticket API for partner apps.
- Manage servers and releases for test and live systems: Ubuntu and Windows servers, Docker, Nginx, AWS releases with no downtime, and automatic build-and-deploy pipelines (GitHub Actions, GitLab CI).

### Software Engineer — BRONX Technology Co., Ltd.
*Mar 2024 – Jul 2025 (1 yr 5 mos)*

- Delivered **CAS**, a government weather and farming-advice platform made of 12 Spring Boot services (Spring Cloud, Keycloak, PostGIS), and set up its Ubuntu servers from scratch with Docker, Nginx, Prometheus and Grafana.
- Built **Directus CMS Factory**: with one API call, it creates a new website for a client — database, server container, web address and SSL — and undoes everything if any step fails.
- Built a **CRM** backend (29 APIs, two cache layers with Caffeine and Redis) and an **SMS gateway** (Spring WebFlux) that can switch between SMS providers and handles one-time passwords.
- Wrote automated tests (JUnit, MockMvc) and maintained Docker-based releases on AWS.

### Junior Software Engineer — BRONX Technology Co., Ltd.
*Aug 2022 – Feb 2024 (1 yr 7 mos)*

- Built backend features and APIs in Laravel (PHP) and NestJS (Node.js) for web and mobile apps, with PostgreSQL databases.
- Designed PostgreSQL databases and made slow queries faster for membership, member-card and reporting systems (UYFC, Visakha FC).
- Built the Laravel backend of **CQH**, a crop-protection app in English and Khmer, including 32 admin screens with user roles.

### Software Engineer Intern — BRONX Technology Co., Ltd.
*May 2022 – Jul 2022 (3 mos)*

- Built and maintained features in a live Laravel / PHP system with Bootstrap, jQuery and PostgreSQL.

---

## Selected Projects

### NIYEAY AI — AI Assistant for Company Knowledge and HR
*Backend · AI — Role: Full-Stack & AI Engineer*
**Stack:** Java 22 · Spring Boot 3.4 · Spring AI · PostgreSQL + pgvector · Keycloak · Google Gemini · Resilience4j · AWS S3 · Docker

- Every search is filtered by company, role, division and department, so users only see what they are allowed to see.
- Companies upload PDF, Word and Excel files; the system splits them into searchable pieces, keeps the originals in S3 and shows upload progress live.
- If the AI service fails, the system retries and fails safely. Before the assistant changes anything, the user must confirm. Works on the web and in Telegram.

### CAS — Cambodia Agrometeorological Service *(live: cas.appchamka.com)*
*Backend · Microservices · DevOps*
**Stack:** Java 22 · Spring Boot · Spring Cloud · Keycloak · PostgreSQL + PostGIS · Redis · RabbitMQ · Docker · Nginx · Prometheus · Grafana · Ubuntu

- 12 Spring Boot services that deliver weather forecasts, warnings for floods, drought, cyclones and pests, and crop advice to farmers in 4 provinces.
- One login across all services with Keycloak; faster responses with Redis and Caffeine caching; map data with PostGIS; Telegram alerts sent through RabbitMQ.
- Set up the Ubuntu servers from scratch: Docker for every service, Nginx, the domain, and monitoring with OpenTelemetry, Prometheus and Grafana.

### NIYEAY HR (Klocknow) — HR System for Many Companies
*Backend · SaaS*
**Stack:** Java 23 · Spring Boot 4 · Spring Security · PostgreSQL 17 · Liquibase · Redis · Caffeine · Docker · AWS S3

- One application with 14 separate modules — simpler to run than many small services — and 23 tracked database changes (Liquibase).
- Attendance and timesheet tables are split by month automatically, so they stay fast as data grows. If Redis goes down, caching keeps working in memory.
- Secure login with tokens that refresh and can be revoked; every change is recorded in an audit log; features turn on or off based on each customer's plan.

### UYFC Backend API — Membership and Payments Platform
*Backend · Payments · DevOps*
**Stack:** Laravel 12 · PHP 8.4 · Laravel Passport · PostgreSQL · Redis · Bakong KHQR · AWS Elastic Beanstalk · ByteDC OBS · Nginx

- 9 modules: Bakong KHQR payments, virtual and physical member cards (via Bongloy), member sign-up with bulk Excel import, support tickets, news feed and management reports.
- Partner apps connect with their own ID and secret, with request limits; staff use normal logins. Urgent tickets send alerts to Telegram.
- Files are stored on AWS S3 or ByteDC OBS by changing one setting; private ID documents use temporary links; database reads and writes go to separate servers over a secure connection; releases on AWS Elastic Beanstalk with no downtime.

### Directus CMS Factory — Automatic Website Setup for Many Clients
*Backend · DevOps*
**Stack:** Java 22 · Spring Boot 3.5 · PostgreSQL 17 · Flyway · Docker · Nginx · Directus 11 · AWS EC2

- One API call creates a complete website for a new client: database, setup scripts, server settings, container and web address. If any step fails, everything is undone.
- Copy an existing site in one step; deleted sites free up their web address for reuse; a scheduled job checks that every site is running.
- Secure login with signed tokens and encrypted passwords; runs on AWS EC2 with free SSL certificates (Let's Encrypt) and automatic backups.

### CRM — Customer Relationship Management
*Backend*
**Stack:** Java 22 · Spring Boot · PostgreSQL · Redis · Caffeine · Liquibase · MapStruct · Docker

- Organized into six business areas (customers, products, stock, orders, invoices, payments) with 29 APIs, two cache layers, request limits and full-text search.

### More projects
- **SMS Gateway** — sends SMS for many client apps, switches between providers (PlasGate, NomSa), handles one-time passwords and tracks credit (Spring WebFlux, RabbitMQ).
- **AI Digital Marketing Platform** — writes marketing posts and images using Gemini, OpenAI or Claude, with a live AI chat and usage credits (Spring Boot).
- **HRMS Transaction Worker** — runs contract, approval and payroll jobs in the background with full logs (Spring Batch, RabbitMQ).
- **BPC HRMS** — installed a Laravel HR system on Windows Server and set it to run as a Windows Service.

---

## Education

**Bachelor of Computer Science** — Royal University of Phnom Penh · 2019 – 2023
English Language Program — Royal University of Phnom Penh · 2019 – 2022

## Languages

Khmer — Native · English — Professional working proficiency

## References

Available on request.
