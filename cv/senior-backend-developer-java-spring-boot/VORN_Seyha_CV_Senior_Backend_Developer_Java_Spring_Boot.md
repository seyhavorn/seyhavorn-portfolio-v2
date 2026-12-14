# VORN SEYHA

**Senior Backend Developer (Java Spring Boot)**

+85596 409 6066 · vornseyha4758@gmail.com · https://seyhavorn.info/

---

## Summary

Senior Backend Developer with 4 yrs 8 mos of progressive experience (nearly 3 yrs specializing in Java and the Spring Framework) building scalable microservices, modular applications, and RESTful APIs. Strong in SQL, relational database design, normalization, and performance optimization (PostgreSQL, MySQL, Redis), as well as cloud-native concepts, AWS, Docker, Git, and CI/CD pipelines. Grounded in SOLID principles, clean coding standards, and Agile/Scrum practices, with strong analytical and production troubleshooting skills across backend, AI integration (Spring AI, RAG), PHP/Laravel, and Node.js/NestJS systems.

## Work Experience

### Senior Software Engineer — BRONX Technology Co., Ltd.

*Aug 2025 – Present (1yr 5mos)*

- Lead a team of two mid-level engineers in Agile/Scrum: plan sprints, run daily stand-ups, enforce SOLID principles and clean coding standards in code reviews, and guide technical decisions
- Meet clients and cross-functional teams to gather requirements, analyze technical trade-offs, write proposals, and estimate effort
- Architect and build Java / Spring Framework backend systems—from Microservices Architecture to modular APIs: CAS, a government platform of 12 Spring Cloud microservices (Keycloak, RabbitMQ, PostGIS); NIYEAY HR, a multi-tenant HR system (14 modules); and NIYEAY AI (Spring AI)
- Design normalized PostgreSQL relational databases and optimize SQL performance as data scales: monthly range partitioning, indexing, query plan tuning, Liquibase migrations, and Redis / Caffeine caching
- Plan and execute dev, staging, and production releases; troubleshoot production issues and verify post-release health using Prometheus, Grafana, and OpenTelemetry
- Apply cloud-native concepts and manage infrastructure across AWS (EC2, S3, Elastic Beanstalk), Docker, Nginx, SSL, and Ubuntu/Windows Server with zero-downtime deployments
- Build and maintain Git workflows and automated CI/CD pipelines (GitHub Actions, GitLab CI) for continuous build, testing, and deployment
- Built the UYFC membership REST API (Laravel 12) with Bakong KHQR payments and member cards
- Led the UYFC ticket engine (Laravel 12, PostgreSQL): race-free ticket numbering, SLA tracking, fast Khmer/English search, and reliable Telegram alerts

**Tech:** Java 22/23 · Spring Framework · Spring Boot · Spring AI · Spring Security · Spring Data JPA · SQL · PostgreSQL · pgvector · Redis · Caffeine · Liquibase · Keycloak · Laravel · Docker · Nginx · AWS · Git · GitHub Actions · GitLab CI · Prometheus · Grafana · JUnit

### Software Engineer — BRONX Technology Co., Ltd.

*Mar 2024 – Jul 2025 (1yr 5mos)*

- Delivered CAS, a government platform of 12 Spring Boot microservices (Spring Cloud Gateway, Eureka, Resilience4j, Keycloak, PostGIS), applying cloud-native patterns and provisioning Ubuntu/Docker servers from scratch
- Designed a normalized relational database and built an enterprise CRM backend: six business domains, 29 REST APIs, two-tier caching (Caffeine + Redis), and full-text search
- Built Directus CMS Factory: a single REST API call provisions an isolated client website (database, Flyway migrations, Docker container, subdomain, and SSL) with automatic rollback on failure
- Built a multi-tenant SMS gateway (Spring WebFlux, RabbitMQ) using Strategy/Command patterns to switch cleanly between SMS providers and manage OTP lifecycles
- Wrote unit and integration tests with JUnit and MockMvc, troubleshooted production defects, and maintained containerized Docker releases on AWS
- Applied SOLID principles, clean coding standards, and software development best practices to keep services maintainable and easy to evolve

**Tech:** Java 22 · Spring Boot · Spring Cloud · Spring WebFlux · Keycloak · SQL · PostgreSQL · PostGIS · Redis · RabbitMQ · Flyway · Liquibase · Docker · Nginx · AWS · Git · JUnit · MockMvc

### Junior Software Engineer — BRONX Technology Co., Ltd.

*Aug 2022 – Feb 2024 (1yr 7mos)*

- Built backend features and RESTful APIs in Laravel (PHP) and NestJS (Node.js) for web and mobile applications
- Designed normalized PostgreSQL relational schemas and optimized slow SQL queries for membership, member-card, and reporting systems (UYFC, Visakha FC)
- Built the Laravel backend of CQH, an English/Khmer crop-protection app with 32 admin screens and role-based access control
- Built Angular admin screens consuming backend APIs and debugged end-to-end integration issues
- Collaborated in Agile/Scrum sprints, daily stand-ups, Git workflows, and peer code reviews

**Tech:** Laravel · PHP · NestJS · REST API · PostgreSQL · MySQL · Angular · TypeScript · Git

### Software Engineer Internship — BRONX Technology Co., Ltd.

*May 2022 – Jul 2022 (3mos)*

- Built and maintained features in a live Laravel / PHP system
- Worked with PostgreSQL to design tables and write queries
- Built pages with Bootstrap, jQuery and JavaScript
- Took part in code reviews and learned Git workflows

**Tech:** Laravel · PHP · PostgreSQL · JavaScript · jQuery · Bootstrap · Git

## Project Portfolios

### Cambodia Agrometeorological Service (CAS) — cas.appchamka.com

*Backend & DevOps Engineer*

**Stack:** Java 22 · Spring Boot · Spring Cloud · Microservices (12 services) · Keycloak · PostgreSQL + PostGIS · Redis · RabbitMQ · Docker · Nginx · Prometheus · Grafana · Ubuntu

- 12 Spring Boot microservices (Spring Cloud Gateway, Eureka, Resilience4j) that deliver weather forecasts, warnings for floods, drought, cyclones and pests, and crop advice to farmers in 4 provinces.
- One login across all services with Keycloak; faster responses with Redis and Caffeine caching; map data with PostGIS; Telegram alerts sent through RabbitMQ.
- Set up the Ubuntu servers from scratch: Docker for every service, Nginx, domain and SSL, and monitoring with OpenTelemetry, Prometheus and Grafana.

### NIYEAY HR (Klocknow) — HR System for Many Companies

*Backend Developer & Architect*

**Stack:** Java 23 · Spring Boot 4 · Spring Security · Spring Data JPA · PostgreSQL 17 · Liquibase · Redis · Caffeine · Docker · AWS S3

- One Spring Boot application split into 14 modules (attendance, shifts, leave, overtime, subscriptions and audit), which is simpler to run and release than many small services.
- Database built to grow: attendance and timesheet tables are split by month automatically, 23 schema changes are tracked with Liquibase, and caching falls back to memory if Redis goes down.
- Secure login with tokens that refresh and can be revoked, an audit log of every change, and features turned on or off by each customer's plan.

### NIYEAY AI — AI Assistant for Company Knowledge and HR

*Backend & AI Engineer*

**Stack:** Java 22 · Spring Boot 3.4 · Spring AI · PostgreSQL + pgvector · Keycloak · Google Gemini · Resilience4j · AWS S3 · Docker

- Every search is filtered by company, role, division and department (pgvector HNSW + JSONB indexes), so users only see what they are allowed to see.
- Ingests PDF, Word and Excel with per-company splitting rules, duplicate detection (SHA-256), S3 storage and live upload progress; re-embeds documents when the AI model changes.
- AI agent with 11 tools (knowledge search + 10 HR functions) that asks the user to confirm before changing anything; prompt-injection checks, retries and circuit breakers. Web and Telegram.

### Directus CMS Factory — Automatic Website Setup for Many Clients

*Backend & DevOps Engineer*

**Stack:** Java 22 · Spring Boot 3.5 · PostgreSQL 17 · Flyway · Docker · Nginx · Directus 11 · AWS EC2 · Let's Encrypt

- One API call creates a complete website for a new client: database, setup scripts, server settings, container and web address. If any step fails, everything is undone.
- Copy an existing site in one step; deleted sites free up their web address for reuse; a scheduled job checks that every site is running.
- Secure login with signed tokens and encrypted passwords; runs on AWS EC2 with free SSL certificates and automatic backups.

### UYFC Backend API — Membership and Payments Platform

*Backend & DevOps Developer*

**Stack:** Laravel 12 · PHP 8.4 · Laravel Passport · PostgreSQL · Redis · Bakong KHQR · AWS Elastic Beanstalk · ByteDC OBS · Nginx

- 9 modules: Bakong KHQR payments, virtual and physical member cards, member sign-up with bulk Excel import, support tickets, news feed and reports.
- Partner apps connect with their own ID and secret, with request limits; staff use normal logins. Urgent tickets send alerts to Telegram.
- Database reads and writes go to separate servers over a secure connection; files stored on AWS S3 or ByteDC OBS; releases on AWS Elastic Beanstalk with no downtime.

### UYFC Ticket Engine — Support Ticket API for Many Companies

*Lead Full Stack Developer*

**Stack:** PHP 8.4 · Laravel 12 · Laravel Passport · PostgreSQL · pg_trgm · Telegram Bot API · AWS S3 · Vue 3 · TypeScript

- Ticket numbers that never clash under load: a sequence table with row locks (SELECT … FOR UPDATE) and a unique key per company; a status flow records response and resolve times.
- Fast Khmer/English search with a PostgreSQL trigram (GIN) index, and status and priority counts in one query (COUNT … FILTER).
- Telegram alerts saved with the ticket (outbox), sent by a worker with SKIP LOCKED, retries and a dead-letter state; a circuit breaker pauses sending when Telegram is down.

## Other Projects

- **CRM** — 29 APIs, two cache layers (Spring Boot, Redis)
- **SMS Gateway** — many SMS providers, one-time passwords (WebFlux)
- **Niyeay Live Chat** — real-time chat API (NestJS, Socket.IO, PostgreSQL)
- **HRMS Transaction Worker** — payroll jobs (Spring Batch, RabbitMQ)
- **SERC Legal Library** — Laravel 13 + MySQL, Docker on Ubuntu
- **AI Marketing Platform** — Gemini, OpenAI, Claude (Spring Boot)
- **BPC HRMS** — Laravel HR app as a Windows Service

## Education

**BACHELOR OF COMPUTER SCIENCE** — Royal University of Phnom Penh · 2019 – 2023

**Short Course: English Language Programs** — Royal University of Phnom Penh · 2019 – 2022

**SECONDARY SCHOOL AND HIGH SCHOOL** — Hun Sen Phnom Sontok High School · 2016 – 2019

## Skills

- Java & Spring Framework (Spring Boot, Spring Cloud, Spring Security, Spring Data JPA)
- Microservices Architecture & RESTful API Development
- SQL, Relational Database Design, Normalization & Performance Optimization
- Cloud Technologies (AWS) & Cloud-Native Application Concepts
- SOLID Principles, Clean Coding Standards & Software Best Practices
- Problem-Solving, Analytical Thinking & Production Troubleshooting
- Agile / Scrum Methodologies & Sprint Leadership
- DevOps Practices, Git, CI/CD Pipelines & Release Management
- Automated Testing (JUnit, MockMvc) & Code Review
- Technical Leadership & Cross-Team Communication

## Tech Stacks

- Java · Spring Framework · Spring Boot · Spring Cloud
- Spring Security · Spring Data JPA · Spring WebFlux
- Spring AI · RAG · pgvector
- SQL · PostgreSQL · MySQL · Redis · Caffeine
- Liquibase · Flyway · RabbitMQ · Keycloak
- JUnit · MockMvc · Resilience4j
- Docker · Nginx · AWS (EC2, S3, Elastic Beanstalk)
- Git · GitHub Actions · GitLab CI
- Prometheus · Grafana · OpenTelemetry
- Ubuntu Server · Windows Server
- PHP · Laravel · NestJS
- Vue · Angular · TypeScript

## Languages

English · Khmer

## Reference

Available on request.
