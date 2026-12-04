<!--
TAILORED CV — Senior Backend Developer (Java)
Based on CV-Backend.md, reordered and reworded to match the job posting.

Keywords from the posting now in the CV:
  Java · Spring Framework · SQL · relational databases · database design · normalization ·
  performance optimization · microservices · API · cloud / cloud-native · SOLID · clean code ·
  code review · unit testing · automated testing · release planning · deployment ·
  dev / test / production · environment setup · server configuration · monitoring ·
  CI/CD · Git · Agile / Scrum

Confirm before sending:
  • Jira — listed under "Ways of working". Remove it if you don't use Jira.
  • Jenkins — NOT claimed (you use GitHub Actions / GitLab CI). If you have used Jenkins, add it to the CI/CD line.
  • Indexes / normalization — added to the database bullets. Keep only if true for those projects.
  • Education years — 2019–2023 (from your old CV). Portfolio says 2018–2022.
  • Update "4 yrs 8 mos" each month (May 2022 → today).
-->

# VORN SEYHA

**Senior Backend Developer — Java / Spring Boot**

Phnom Penh, Cambodia · +855 96 409 6066 · vornseyha4758@gmail.com
seyhavorn.info · linkedin.com/in/seyha-vorn · github.com/seyhavorn

---

## Summary

Backend developer with 4 yrs 8 mos of experience building backend applications with Java and the Spring Framework (Spring Boot, Spring Cloud). I design relational databases, build REST APIs and microservices, and make them fast as data grows. I also handle the delivery side: code reviews, automated tests, CI/CD pipelines, server setup, and releases from development through testing to production. I currently lead a team of two mid-level engineers in an Agile/Scrum process.

---

## Technical Skills

- **Java & Spring:** Java 17–23, Spring Boot, Spring Framework (Spring MVC, Spring Data JPA, Spring Security), Spring Cloud, Spring WebFlux, Spring Batch, Spring AI, MapStruct
- **Architecture & APIs:** Microservices, modular monolith, multi-company (multi-tenant) systems, REST and GraphQL APIs, message queues (RabbitMQ), live updates (SSE), cloud-native apps in containers
- **Databases & SQL:** PostgreSQL, MySQL, SQL, database design and normalization, indexing and query tuning, table partitioning, PostGIS (maps), pgvector (AI search), Redis, Caffeine, Liquibase, Flyway
- **Code quality & testing:** Unit and integration tests (JUnit, MockMvc), code reviews, SOLID principles and clean code
- **DevOps & cloud:** Git (GitHub, GitLab), CI/CD (GitHub Actions, GitLab CI), Docker, Nginx, AWS (EC2, S3, Elastic Beanstalk), Ubuntu Server, Windows Server, SSL certificates
- **Monitoring & reliability:** Prometheus, Grafana, OpenTelemetry, Resilience4j
- **Security:** Keycloak, OAuth2, JWT login, user roles and permissions, single sign-on (SAML2), two-factor login and one-time passwords, data encryption
- **Ways of working:** Agile / Scrum (sprint planning, daily stand-ups), Jira, technical proposals and estimates
- **Other:** PHP / Laravel, Node.js / NestJS · Frontend (basic): Vue 3, Angular, TypeScript

---

## Work Experience

### Senior Software Engineer — BRONX Technology Co., Ltd.
*Aug 2025 – Present (1 yr 5 mos) · Phnom Penh, Cambodia*

- Lead a team of two mid-level engineers in Scrum: plan sprints, run daily stand-ups, review code against our coding standards (SOLID, clean code) and make technical decisions.
- Work with clients and other teams to understand business problems, propose technical solutions and estimate time and effort.
- Designed **NIYEAY HR**, an HR system used by many companies (Java 23, Spring Boot 4): one application split into 14 modules, 23 tracked database changes (Liquibase), and large attendance tables split by month so queries stay fast as data grows.
- Built **NIYEAY AI** (Java 22, Spring Boot, Spring AI, PostgreSQL + pgvector): an AI assistant that answers from each company's own documents, with access rules applied inside every database search.
- Plan and run releases for development, testing and production: release planning, testing before each release, deployment, and checking system health afterwards with Prometheus and Grafana.
- Manage servers and CI/CD pipelines: Ubuntu and Windows servers, Docker, Nginx, AWS releases with no downtime, and automatic build-and-deploy pipelines (GitHub Actions, GitLab CI).

### Software Engineer — BRONX Technology Co., Ltd.
*Mar 2024 – Jul 2025 (1 yr 5 mos)*

- Delivered **CAS**, a government weather and farming-advice platform made of 12 Spring Boot microservices (Spring Cloud, Keycloak, PostgreSQL + PostGIS), and set up its Ubuntu servers from scratch: environment setup, Docker, Nginx, domain and monitoring.
- Designed the database and built a **CRM** backend in Spring Boot: six business areas, 29 APIs, two cache layers (Caffeine and Redis) and full-text search.
- Built **Directus CMS Factory** (Spring Boot): one API call creates a new client website — database, server container, web address and SSL — and undoes everything if any step fails.
- Built an **SMS gateway** (Spring WebFlux, RabbitMQ) that can switch between SMS providers and handles one-time passwords.
- Wrote unit and integration tests (JUnit, MockMvc) and maintained Docker-based releases on AWS.

### Junior Software Engineer — BRONX Technology Co., Ltd.
*Aug 2022 – Feb 2024 (1 yr 7 mos)*

- Built backend features and APIs in Laravel (PHP) and NestJS (Node.js) for web and mobile apps, with PostgreSQL databases.
- Designed PostgreSQL databases and made slow queries faster (indexes, query tuning) for membership, member-card and reporting systems (UYFC, Visakha FC).
- Built the Laravel backend of **CQH**, a crop-protection app in English and Khmer, including 32 admin screens with user roles.

### Software Engineer Intern — BRONX Technology Co., Ltd.
*May 2022 – Jul 2022 (3 mos)*

- Built and maintained features in a live Laravel / PHP system with Bootstrap, jQuery and PostgreSQL.

---

## Selected Projects

### NIYEAY HR (Klocknow) — HR System for Many Companies
*Java · Database design · SaaS*
**Stack:** Java 23 · Spring Boot 4 · Spring Security · Spring Data JPA · PostgreSQL 17 · Liquibase · Redis · Caffeine · Docker · AWS S3

- One application with 14 separate modules — simpler to run than many small services — and 23 tracked database changes (Liquibase).
- Attendance and timesheet tables are split by month automatically, so they stay fast as data grows. If Redis goes down, caching keeps working in memory.
- Secure login with tokens that refresh and can be revoked; every change is recorded in an audit log; features turn on or off based on each customer's plan.

### CAS — Cambodia Agrometeorological Service *(live: cas.appchamka.com)*
*Java · Microservices · DevOps*
**Stack:** Java 22 · Spring Boot · Spring Cloud · Keycloak · PostgreSQL + PostGIS · Redis · RabbitMQ · Docker · Nginx · Prometheus · Grafana · Ubuntu

- 12 Spring Boot microservices that deliver weather forecasts, warnings for floods, drought, cyclones and pests, and crop advice to farmers in 4 provinces.
- One login across all services with Keycloak; faster responses with Redis and Caffeine caching; map data with PostGIS; Telegram alerts sent through RabbitMQ.
- Set up the Ubuntu servers from scratch: Docker for every service, Nginx, the domain, and monitoring with OpenTelemetry, Prometheus and Grafana.

### CRM — Customer Relationship Management
*Java · Database design*
**Stack:** Java 22 · Spring Boot · Spring Data JPA · PostgreSQL · Redis · Caffeine · Liquibase · MapStruct · Docker

- Six business areas (customers, products, stock, orders, invoices, payments) with clear boundaries between them, 29 APIs, two cache layers, request limits and full-text search.

### NIYEAY AI — AI Assistant for Company Knowledge and HR
*Java · AI*
**Stack:** Java 22 · Spring Boot 3.4 · Spring AI · PostgreSQL + pgvector · Keycloak · Google Gemini · Resilience4j · AWS S3 · Docker

- Every search is filtered by company, role, division and department, so users only see what they are allowed to see.
- If the AI service fails, the system retries and fails safely (Resilience4j). Before the assistant changes anything, the user must confirm.

### Directus CMS Factory — Automatic Website Setup for Many Clients
*Java · DevOps*
**Stack:** Java 22 · Spring Boot 3.5 · PostgreSQL 17 · Flyway · Docker · Nginx · Directus 11 · AWS EC2

- One API call creates a complete website for a new client: database, setup scripts, server settings, container and web address. If any step fails, everything is undone.
- Secure login with signed tokens and encrypted passwords; runs on AWS EC2 with free SSL certificates (Let's Encrypt) and automatic backups.

### More projects
- **UYFC Backend API** — membership and Bakong KHQR payments API with 9 modules; separate database read/write servers; releases on AWS Elastic Beanstalk with no downtime (Laravel 12, PostgreSQL).
- **HRMS Transaction Worker** — runs contract, approval and payroll jobs in the background with full logs (Spring Batch, RabbitMQ).
- **AI Digital Marketing Platform** — writes marketing posts and images using Gemini, OpenAI or Claude, with a live AI chat (Spring Boot).
- **BPC HRMS** — installed a Laravel HR system on Windows Server and set it to run as a Windows Service.

---

## Education

**Bachelor of Computer Science** — Royal University of Phnom Penh · 2019 – 2023
English Language Program — Royal University of Phnom Penh · 2019 – 2022

## Languages

Khmer — Native · English — Professional working proficiency

## References

Available on request.
