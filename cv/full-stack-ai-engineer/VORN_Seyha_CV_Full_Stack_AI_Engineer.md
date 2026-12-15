# VORN SEYHA

**Full-Stack AI Engineer**

+85596 409 6066 · vornseyha4758@gmail.com · https://seyhavorn.info/

---

## Summary

Full-Stack AI Engineer with 4 yrs 8 mos of progressive software engineering experience designing, building, and deploying end-to-end AI-powered web applications. Hands-on production experience integrating Large Language Models (Google Gemini, OpenAI, Claude, Ollama) into scalable platforms via RAG pipelines, vector databases (`PostgreSQL + pgvector`), agentic tool calling, MCP, and streaming APIs — paired with responsive TypeScript frontends (Vue 3, Next.js, React, Angular) and robust backends (Node.js/NestJS, Java/Spring Boot, Spring AI, PHP/Laravel). Strong in real-time inference latency optimization, security guardrails, Docker containerization, AWS, CI/CD, and observability, with a proven track record partnering with stakeholders and mentoring engineers in Agile/Scrum teams.

## Work Experience

### Senior Software Engineer — BRONX Technology Co., Ltd.

*Aug 2025 – Present (1yr 5mos)*

- Lead end-to-end architecture and AI integration across multi-tenant SaaS products, translating business requirements into scalable, production-ready AI applications while leading a team of two mid-level engineers in Agile/Scrum
- Built **NIYEAY AI** end to end: a multi-tenant RAG and agentic AI platform (Java 22, Spring Boot 3.4, Spring AI, PostgreSQL + pgvector, Google Gemini) with role-scoped vector search, 11 agent tools, human-in-the-loop write confirmation, prompt-injection guards, and two Vue 3 + TypeScript web apps with real-time SSE streaming
- Designed and built an **AI Digital Marketing Platform** routing copy and image generation across Gemini, OpenAI, and Claude, with an SSE-streaming agent chat (6 tools), versioned brand rules, English/Khmer copy diffing, and two-phase credit quotas
- Optimized real-time AI inference latency, throughput, and reliability using virtual threads, native SSE streaming (`ReadableStream` with buffering and cancellation), Resilience4j circuit breakers/retries, and Redis + Caffeine caching
- Engineered automated document ingestion and model lifecycle workflows: PDF/Word/Excel chunking, SHA-256 deduplication, S3 archival, and automatic re-embedding when embedding models or vector dimensions change
- Built **Niyeay Live Chat** (Node.js, NestJS, TypeScript, Socket.IO, PostgreSQL, Vue 3) for multi-tenant real-time messaging with batched SQL queries, S3 media pipelines, and automated health reporting
- Designed **NIYEAY HR** (Spring Boot 4, PostgreSQL 17, Vue 3) with monthly partitioned tables, RS512 JWT authentication, and an admin portal; led the **UYFC Ticket Engine & Admin Console** (Laravel 12, Vue 3, TypeScript, PostgreSQL)
- Established CI/CD pipelines (GitHub Actions, GitLab CI), containerized deployments (Docker, Nginx), AWS releases (EC2, S3, Elastic Beanstalk), and continuous monitoring with Prometheus, Grafana, and OpenTelemetry

**Tech:** TypeScript · JavaScript · Node.js · NestJS · Vue 3 · Next.js · React · Java 22/23 · Spring Boot · Spring AI · RAG · pgvector · MCP · Gemini · OpenAI · Claude · Ollama · PostgreSQL · Redis · Keycloak · Resilience4j · Docker · Nginx · AWS · GitHub Actions · GitLab CI · Prometheus · Grafana

### Software Engineer — BRONX Technology Co., Ltd.

*Mar 2024 – Jul 2025 (1yr 5mos)*

- Delivered **CAS** end to end: 12 Spring Boot microservices (Spring Cloud, Keycloak, PostgreSQL + PostGIS, Redis, RabbitMQ) and a bilingual Vue 3 + TypeScript public site with interactive maps, deployed from scratch on Ubuntu servers with Docker and Prometheus monitoring
- Built **Directus CMS Factory**: a Spring Boot control plane and Vue 3 + TypeScript admin portal that provisions isolated client websites (database, migrations, Docker container, subdomain, SSL) in one API call with automatic rollback
- Designed an enterprise CRM backend (29 REST APIs, two-tier Caffeine + Redis caching, rate limiting, full-text search) and a reactive multi-tenant SMS gateway (Spring WebFlux, RabbitMQ)
- Built enterprise Angular 17/18 + TypeScript applications (**Enterprise TMS** with 25+ lazy-loaded modules and live notifications; **Klocknow ESS** with geofenced GPS check-in and SAML2 SSO)
- Wrote automated unit and integration tests (JUnit, MockMvc), enforced SOLID principles and clean code in reviews, and maintained Dockerized releases on AWS

**Tech:** TypeScript · Vue 3 · Pinia · Angular 17/18 · NgRx · Java 22 · Spring Boot · Spring Cloud · Spring WebFlux · PostgreSQL · PostGIS · Redis · RabbitMQ · Keycloak · Docker · Nginx · AWS · Git · JUnit · MockMvc

### Junior Software Engineer — BRONX Technology Co., Ltd.

*Aug 2022 – Feb 2024 (1yr 7mos)*

- Built full-stack web applications and REST APIs using Node.js (NestJS), Laravel (PHP), TypeScript, Angular, and Vue 3 backed by PostgreSQL and MySQL
- Designed normalized relational schemas and optimized slow SQL queries for membership, card issuance, and reporting platforms (UYFC HQ, Visakha FC)
- Developed **CQH**, a bilingual (English/Khmer) offline-first PWA (Laravel + Vue 3) for agricultural pest and disease identification
- Collaborated closely with designers, QA, and backend peers in Agile/Scrum sprints, daily stand-ups, and Git code reviews

**Tech:** TypeScript · JavaScript · Node.js · NestJS · Vue 3 · Angular · NgRx · PHP · Laravel · PostgreSQL · MySQL · REST API · Git

### Software Engineer Internship — BRONX Technology Co., Ltd.

*May 2022 – Jul 2022 (3mos)*

- Built and maintained full-stack features in a production Laravel / PHP web application with responsive UI components (Bootstrap, JavaScript, jQuery)
- Designed PostgreSQL tables, wrote SQL queries, and participated in Git workflows and code reviews

**Tech:** JavaScript · PHP · Laravel · PostgreSQL · HTML · CSS · Bootstrap · jQuery · Git

## Project Portfolios

### NIYEAY AI — Multi-Tenant RAG & Agentic AI Platform

*Full-Stack & AI Systems Engineer*

**Stack:** Java 22 · Spring Boot 3.4 · Spring AI · PostgreSQL + pgvector · Google Gemini · Keycloak · Resilience4j · Virtual Threads · SSE · AWS S3 · Docker · Vue 3 · TypeScript · Pinia · Tailwind CSS

- **RAG & Vector Retrieval:** Enforced tenant and role-based access control directly inside vector search using PostgreSQL `pgvector` HNSW and JSONB GIN indexes filtered by company, role, division, and department.
- **Document Ingestion & Model Lifecycle:** Built virtual-thread SSE ingestion for PDF, Word, and Excel with per-tenant chunking rules, SHA-256 deduplication, S3 archival, and automatic re-embedding when the embedding model or dimension changes.
- **Agentic AI & Security:** Implemented 11 `@Tool` modules (knowledge retrieval + 10 live HR workflows) with human-in-the-loop confirmation for write actions, prompt-injection guards, Resilience4j circuit breakers, and Spring Retry across web and Telegram.
- **Streaming Frontend:** Built two Vue 3 + TypeScript apps (admin console and embeddable tenant chat widget) using native `fetch` + `ReadableStream` SSE streaming with stop controls, buffered Markdown rendering, file attachments, and Khmer/English/Chinese support.

### AI Digital Marketing Platform — Multi-Provider LLM Workspace

*Full-Stack & AI Engineer*

**Stack:** Spring Boot 3 · Java 22 · Gemini · OpenAI · Claude · SSE · PostgreSQL · Flyway · Resilience4j · Vue 3 · TypeScript · Apache ECharts · Docker · Nginx

- Routes copy and image generation across **Google Gemini, OpenAI, and Claude** behind a unified API with Resilience4j fault tolerance and two-phase credit quotas.
- Features an SSE-streaming AI agent chat with 6 tools, versioned brand rules, bilingual (English/Khmer) copy generation with version diffing, and object-level image editing.

### Niyeay Live Chat — Multi-Tenant Real-Time Chat Platform

*Full-Stack Engineer*

**Stack:** Node.js · NestJS · TypeScript · TypeORM · Socket.IO · PostgreSQL · Vue 3 · Pinia · Tailwind CSS v4 · AWS S3 · FFmpeg · OneSignal · AWS Elastic Beanstalk

- Built a real-time chat backend (Node.js/NestJS + Socket.IO) and embeddable Vue 3 frontend supporting company-scoped JWT auth, 1:1/group/public channels, read receipts, typing indicators, and presence.
- Optimized throughput with single-query batched SQL for unread counts, 2-second presence batching, private S3 media storage with FFmpeg/Jimp thumbnails, and automated 5-minute Slack health checks.

### Cambodia Agrometeorological Service (CAS) — cas.appchamka.com

*Full-Stack & DevOps Engineer*

**Stack:** Java 22 · Spring Boot · Spring Cloud · Microservices (12 services) · Keycloak · PostgreSQL + PostGIS · Redis · RabbitMQ · Vue 3 · TypeScript · Leaflet · Docker · Nginx · Prometheus · Grafana

- Architected 12 Spring Boot microservices (Gateway, Eureka, Resilience4j) and a bilingual Vue 3 + TypeScript public web app with interactive Leaflet maps and embeddable widgets for weather and hazard early warnings.
- Provisioned Ubuntu servers from scratch with Docker, Nginx, SSL, and continuous observability via OpenTelemetry, Prometheus, and Grafana.

### NIYEAY HR (Klocknow) — Multi-Tenant SaaS HRMS

*Backend Architect & Full-Stack Engineer*

**Stack:** Java 23 · Spring Boot 4 · Spring Security · PostgreSQL 17 · Liquibase · Redis · Caffeine · Docker · AWS S3 · Vue 3 · TypeScript

- Designed a 14-module Spring Boot 4 modular monolith and Vue 3 admin portal with auto-created monthly PostgreSQL partitions, Redis-to-Caffeine fallback caching, RS512 JWT rotation, and full audit logging.

### UYFC TicketAdmin & Ticket Engine — Multi-Tenant Support Platform

*Lead Full-Stack Developer*

**Stack:** PHP 8.4 · Laravel 12 · PostgreSQL · pg_trgm · AWS S3 · Telegram Bot API · Vue 3 · TypeScript · Pinia · Tailwind CSS v4 · Vitest

- Led end-to-end delivery of a multi-tenant ticketing API and Vue 3 + TypeScript Kanban/SLA console with race-free sequence locking, trigram Khmer/English search, transactional outbox alerts with circuit breakers, and 32 automated Vitest suites.

## Other Projects

- **Directus CMS Factory** — automated multi-tenant CMS provisioning with rollback (Spring Boot, Vue 3, Docker)
- **SERC Legal Library** — bilingual legal repository API & Vue 3 portal (Laravel 13, MySQL 8, Docker)
- **UYFC Membership API** — Bakong KHQR payments & card lifecycle (Laravel 12, PostgreSQL, AWS Elastic Beanstalk)
- **CRM & SMS Gateway** — 29 REST APIs with 2-tier caching & reactive multi-provider OTP gateway (Spring Boot, WebFlux)
- **Enterprise TMS & Klocknow ESS** — large-scale Angular 17/18 + TypeScript enterprise web apps

## Education

**BACHELOR OF COMPUTER SCIENCE** — Royal University of Phnom Penh · 2019 – 2023

**Short Course: English Language Programs** — Royal University of Phnom Penh · 2019 – 2022

**SECONDARY SCHOOL AND HIGH SCHOOL** — Hun Sen Phnom Sontok High School · 2016 – 2019

## Skills

- Full-Stack Web Development (Frontend & Backend)
- LLM Integration, RAG Pipelines & Agentic Tool Calling
- Vector Databases (`pgvector`) & Relational Databases (`PostgreSQL`, `MySQL`)
- Real-Time AI Streaming (SSE), Latency & Throughput Optimization
- RESTful APIs, Microservices & MCP Integration
- AI Security Guardrails, OAuth2 / Keycloak & RBAC
- CI/CD Pipelines, Docker Containerization & Cloud Deployment (AWS)
- Observability & Monitoring (Prometheus, Grafana, OpenTelemetry)
- Analytical Problem-Solving & Cross-Functional Collaboration
- Agile / Scrum & Technical Leadership

## Tech Stacks

- **AI & LLM:** Spring AI · RAG · pgvector · MCP · Agent Tool Calling · Google Gemini · OpenAI · Claude · Ollama (Local LLM)
- **Languages:** TypeScript · JavaScript · Java · PHP · SQL
- **Frontend:** Vue 3 · Pinia · Next.js · React · Angular · NgRx · Tailwind CSS · Vite · SSE (`ReadableStream`)
- **Backend:** Node.js · NestJS · Spring Boot · Spring Cloud · Spring WebFlux · Laravel · Socket.IO
- **Databases & Cache:** PostgreSQL (pgvector, PostGIS, pg_trgm) · MySQL · Redis · Caffeine · Liquibase · Flyway
- **DevOps, Cloud & Monitoring:** Docker · Docker Compose · Nginx · AWS (EC2, S3, Elastic Beanstalk) · Git · GitHub Actions · GitLab CI · Prometheus · Grafana · OpenTelemetry · Ubuntu Server
- **Testing & Resilience:** JUnit · MockMvc · Vitest · Resilience4j

## Languages

English · Khmer

## Reference

Available on request.
