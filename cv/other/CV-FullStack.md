<!--
VERSION 2 — FULL-STACK CV (plain-language version)
Target: Full Stack Engineer / Senior Full Stack Engineer roles.
Length: fits 2 A4 pages at 9–10pt.

Confirm before sending (these differ between your old CV and the portfolio):
  • Education years — used 2019–2023 (from your CV). Portfolio says 2018–2022.
  • Java version — used Java 22 (your earlier instruction). Your old CV says Java 21.
  • Certifications — not included (not on your CV). If you hold AWS CP / Spring Professional / Docker DCA, add a "Certifications" section; if not, remove them from the portfolio.
  • Klocknow ESS — your notes say you *contributed* to the Laravel backend; the bullet below claims only the Angular app.
  • Update "4 yrs 8 mos" each month (May 2022 → today).
-->

# VORN SEYHA

**Senior Full Stack Engineer — Spring Boot · Laravel · Vue · Angular**

Phnom Penh, Cambodia · +855 96 409 6066 · vornseyha4758@gmail.com
seyhavorn.info · linkedin.com/in/seyha-vorn · github.com/seyhavorn

---

## Summary

Full stack engineer with 4 yrs 8 mos of experience building complete web applications: the backend (Spring Boot, Laravel), the frontend (Vue 3, Angular), and the servers they run on. I have built government platforms, HR and AI products, and English/Khmer web apps that also work offline. I currently lead a team of two mid-level engineers.

---

## Technical Skills

- **Frontend:** Vue 3, Pinia, Angular (8–18), NgRx, TypeScript, Vite, Tailwind CSS, Bootstrap, PrimeNG, Angular Material, Vuetify, apps that work offline (PWA)
- **Frontend features:** maps (Leaflet, Google Maps), charts (ApexCharts, Chart.js), calendars (FullCalendar), live chat and notifications, PDF and Excel export
- **Backend:** Java, Spring Boot, Spring Cloud, Spring AI, PHP, Laravel, Node.js, NestJS, REST and GraphQL APIs
- **Databases:** PostgreSQL (including PostGIS for maps and pgvector for AI search), MySQL, Redis, Caffeine, Liquibase, Flyway
- **Security:** Keycloak, OAuth2, JWT login, user roles and permissions, single sign-on (SAML2), two-factor login and one-time passwords, data encryption
- **DevOps & cloud:** Docker, Nginx, CI/CD (GitHub Actions, GitLab CI), AWS (EC2, S3, Elastic Beanstalk), Ubuntu Server, Windows Server, SSL certificates
- **Monitoring & reliability:** Prometheus, Grafana, OpenTelemetry, Resilience4j
- **AI:** Spring AI, RAG (AI answers from your own documents), Google Gemini, OpenAI, Claude, Ollama
- **Testing:** JUnit, MockMvc
- **Languages in apps:** English and Khmer (including Khmer numbers and dates)

---

## Work Experience

### Senior Software Engineer — BRONX Technology Co., Ltd.
*Aug 2025 – Present (1 yr 5 mos) · Phnom Penh, Cambodia*

- Lead a team of two mid-level engineers: plan sprints, run daily stand-ups, review code and make technical decisions.
- Meet clients to gather requirements, write technical proposals and estimate time and effort.
- Built **NIYEAY AI** from backend to frontend: an AI assistant that answers from each company's own documents (Java 22, Spring AI), with a Vue 3 admin site that shows answers word by word as they are written, uploads files with live progress, and switches between English, Khmer and Chinese.
- Designed **NIYEAY HR**, an HR system used by many companies: a Spring Boot 4 backend with a Vue 3 admin site that includes an org chart, a shift calendar, and clock-in with a selfie and GPS location on a map.
- Developed the **UYFC membership API** (Laravel 12) for Bakong KHQR payments and member cards, used by a Vue 3 support-ticket site and Angular admin sites for headquarters and branches.
- Manage servers and releases for test and live systems: Ubuntu and Windows servers, Docker, Nginx, AWS releases with no downtime, and automatic build-and-deploy pipelines (GitHub Actions, GitLab CI).

### Software Engineer — BRONX Technology Co., Ltd.
*Mar 2024 – Jul 2025 (1 yr 5 mos)*

- Delivered **CAS** from backend to frontend: 12 Spring Boot services and an English/Khmer Vue 3 public website with interactive maps, widgets other sites can embed, and an admin area — and set up its Ubuntu servers from scratch with Docker and Nginx.
- Built **Directus CMS Factory**: a Spring Boot service that creates a new client website with one API call, a Vue 3 admin site to manage all sites, and a website template with 18 ready-made page sections.
- Built the **Enterprise TMS** frontend (Angular 17): 25+ sections that load only when needed, live notifications and multi-step approval flows.
- Developed the **Klocknow ESS** app (Angular 18): clock-in with a selfie inside an allowed map area, sign-in shared with the main HR portal, and faster pages through caching.

### Junior Software Engineer — BRONX Technology Co., Ltd.
*Aug 2022 – Feb 2024 (1 yr 7 mos)*

- Built Angular admin sites with Laravel backends for **UYFC HQ** and **Visakha FC**: members, member-card requests, events, charts and PDF/Excel reports.
- Developed **CQH**, a crop-protection app in English and Khmer (Laravel + Vue 3) that works offline for farmers in the field.
- Built backend features and APIs in Laravel (PHP) and NestJS (Node.js) for web and mobile apps, with PostgreSQL databases.

### Software Engineer Intern — BRONX Technology Co., Ltd.
*May 2022 – Jul 2022 (3 mos)*

- Built and maintained features in a live Laravel / PHP system with Bootstrap, jQuery and PostgreSQL.

---

## Selected Projects

### CAS — Cambodia Agrometeorological Service *(live: cas.appchamka.com)*
*Full Stack · Microservices*
**Stack:** Java 22 · Spring Boot · Spring Cloud · Keycloak · PostgreSQL + PostGIS · Redis · RabbitMQ · Vue 3 · TypeScript · Pinia · Leaflet · Docker · Nginx

- 12 Spring Boot services that deliver weather forecasts, warnings for floods, drought, cyclones and pests, and crop advice to farmers in 4 provinces.
- English/Khmer Vue 3 website with interactive maps, widgets other sites can embed, read-aloud text for accessibility, and weather bulletins that can be saved as PDF.
- One login across all services with Keycloak; faster responses with Redis and Caffeine caching; map data with PostGIS; Telegram alerts sent through RabbitMQ.

### NIYEAY AI — AI Assistant for Company Knowledge and HR
*Full Stack · AI — Role: Full-Stack & AI Engineer*
**Stack:** Java 22 · Spring Boot 3.4 · Spring AI · PostgreSQL + pgvector · Keycloak · Vue 3 · TypeScript · Pinia · Tailwind CSS

- Backend: answers only from documents each user is allowed to see, connects to 11 HR functions, asks the user to confirm before changing anything, and also works in Telegram.
- Frontend: a chat that shows answers as they are written, with a stop button and file attachments; an upload page with live progress; and editors for AI prompts.
- A page that lists questions the AI could not answer, so admins can add the answer and the AI learns it.

### Directus CMS Factory — Automatic Website Setup for Many Clients
*Full Stack · Platform*
**Stack:** Java 22 · Spring Boot 3.5 · PostgreSQL 17 · Flyway · Docker · Nginx · Directus 11 · Vue 3 · TypeScript · Pinia · Tailwind CSS · vue-i18n

- One API call creates a complete website for a new client: database, setup scripts, server settings, container and web address. If any step fails, everything is undone.
- Vue 3 admin site with user roles and secure login; each client website has 18 ready-made page sections, on-page editing, brand colors set from the CMS, and English/Khmer support.
- Each client site runs in its own container; runs on AWS EC2 with free SSL certificates (Let's Encrypt) and automatic backups.

### Klocknow ESS — Employee Self-Service App
*Frontend · HR*
**Stack:** Angular 18 · TypeScript · RxJS · Google Maps · FullCalendar · Laravel 12 · MySQL

- Clock-in with a live selfie, checked against an allowed area on Google Maps, with the route shown on the map.
- Sign-in shared with the main HR portal, and recent data cached for 5 minutes so pages load faster.
- Leave, overtime and form requests, KPIs, payslips and a shared calendar, in English, Khmer and Chinese.

### Enterprise Task Management System (TMS)
*Frontend*
**Stack:** Angular 17 · NgRx · RxJS · PrimeNG · Bootstrap 5 · ApexCharts · Pusher · SheetJS

- 25+ sections for field work, equipment maintenance and stock, built from a shared set of reusable components.
- Live notifications, multi-step approvals, charts and Excel export.

### CQH — Cambodia Quality Horticulture
*Full Stack · Offline web app*
**Stack:** Laravel 10 · PHP 8.1 · Laravel Backpack · MySQL · Vue 3 · Vuetify 3 · vue-i18n · PWA

- English/Khmer app that helps farmers identify pests and diseases step by step, with a search across crops, pests and products.
- 32 admin screens with user roles; works offline in the field where the internet is weak.

### More projects
- **NIYEAY HR** — HR system for many companies (Spring Boot 4, Vue 3, attendance maps).
- **UYFC Backend & Admin Sites** — Bakong KHQR payments API (Laravel 12, AWS releases with no downtime) with Vue 3 and Angular admin sites.
- **AI Digital Marketing Platform** — writes marketing posts and images with Gemini, OpenAI or Claude, with a live AI chat (Spring Boot, Vue 3).
- **Visakha FC CMS** — members, media files and member cards for a football club (Angular, Laravel).

---

## Education

**Bachelor of Computer Science** — Royal University of Phnom Penh · 2019 – 2023
English Language Program — Royal University of Phnom Penh · 2019 – 2022

## Languages

Khmer — Native · English — Professional working proficiency

## References

Available on request.
