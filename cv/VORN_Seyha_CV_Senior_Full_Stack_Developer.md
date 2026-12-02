# VORN SEYHA

**Senior Full Stack Developer**

+85596 409 6066 · vornseyha4758@gmail.com · https://seyhavorn.info/

---

## Summary

Full stack developer with 4 yrs 8 mos of experience building complete web applications: the backend (PHP / Laravel, Node.js / NestJS, Java / Spring Boot), the frontend (Next.js, Vue 3, Angular) and the servers they run on. I have built government platforms, HR and AI products, and English/Khmer web apps that also work offline. I currently lead a team of two mid-level engineers.

## Work Experience

### Senior Software Engineer — BRONX Technology Co., Ltd.

*Aug 2025 – Present (1yr 5mos)*

- Lead a team of two mid-level engineers in Scrum: plan sprints, run daily stand-ups, review code and make technical decisions
- Meet clients and other teams to gather requirements, write technical proposals and estimate time and effort
- Developed the UYFC membership API (Laravel 12) for Bakong KHQR payments and member cards, used by a Vue 3 support-ticket site and Angular admin sites
- Led the UYFC ticket platform end to end: a Laravel 12 ticket API for staff and partner apps, and a Vue 3 admin console with a Kanban board, rich-text editor and Telegram alerts
- Built the SERC Legal Library System for the Securities and Exchange Regulator of Cambodia: a Laravel 13 API, a Khmer/English Vue 3 admin dashboard and a public portal for publishing laws and regulations, deployed on Ubuntu with Docker
- Built Niyeay Live Chat: a real-time chat platform for many companies (NestJS, Socket.IO, PostgreSQL) with a Vue 3 web app, read receipts, typing indicators, voice messages and photo/video sharing
- Built NIYEAY AI from backend to frontend: a Java 22 / Spring AI backend and a Vue 3 admin site that shows answers word by word, uploads files with live progress and switches between English, Khmer and Chinese
- Designed NIYEAY HR: a Spring Boot 4 backend with a Vue 3 admin site that includes an org chart, a shift calendar, and clock-in with a selfie and GPS location on a map
- Manage servers and releases: Ubuntu and Windows Server, Docker, Nginx, AWS releases with no downtime, and CI/CD pipelines with GitHub Actions and GitLab CI

**Tech:** PHP · Laravel 12 · Node.js · NestJS · Socket.IO · Java 22/23 · Spring Boot · Spring AI · Vue 3 · Pinia · Angular · TypeScript · Tailwind CSS · PostgreSQL · pgvector · Redis · Keycloak · Docker · Nginx · AWS · GitHub Actions · GitLab CI

### Software Engineer — BRONX Technology Co., Ltd.

*Mar 2024 – Jul 2025 (1yr 5mos)*

- Delivered CAS from backend to frontend: 12 Spring Boot services and an English/Khmer Vue 3 website with interactive maps, widgets other sites can embed and an admin area, and set up its Ubuntu servers from scratch
- Built Directus CMS Factory: a Spring Boot service that creates a client website in one API call, a Vue 3 admin site to manage all sites, and a website template with 18 ready-made page sections
- Built the Enterprise TMS frontend (Angular 17): 25+ sections that load only when needed, live notifications and multi-step approvals
- Developed the Klocknow ESS app (Angular 18): clock-in with a selfie inside an allowed map area, sign-in shared with the main HR portal, and faster pages through caching
- Wrote unit and integration tests with JUnit and MockMvc

**Tech:** Java 22 · Spring Boot · Spring Cloud · Keycloak · PostgreSQL · PostGIS · Vue 3 · Pinia · Leaflet · Angular 17/18 · NgRx · RxJS · PrimeNG · Docker · Nginx · AWS · JUnit

### Junior Software Engineer — BRONX Technology Co., Ltd.

*Aug 2022 – Feb 2024 (1yr 7mos)*

- Built backend features and APIs in Laravel (PHP) and NestJS (Node.js) for web and mobile apps, with PostgreSQL databases
- Built Angular admin sites with Laravel backends for UYFC HQ and Visakha FC: members, card requests, events, charts and PDF/Excel reports
- Developed CQH, an English/Khmer crop-protection app (Laravel + Vue 3) that works offline for farmers in the field
- Took part in Agile sprints, daily stand-ups and code reviews

**Tech:** PHP · Laravel · Node.js · NestJS · Angular · NgRx · TypeScript · Vue 3 · Vuetify · Bootstrap · PostgreSQL · MySQL

### Software Engineer Internship — BRONX Technology Co., Ltd.

*May 2022 – Jul 2022 (3mos)*

- Built and maintained features in a live Laravel / PHP system
- Built responsive pages with Bootstrap, HTML, CSS and jQuery
- Worked with PostgreSQL to design tables and write queries
- Took part in code reviews and learned Git workflows

**Tech:** Laravel · PHP · JavaScript · jQuery · Bootstrap · HTML · CSS · PostgreSQL · Git

## Project Portfolios

### UYFC Backend API & Admin Sites — Membership and Payments

*Full Stack Developer*

**Stack:** PHP 8.4 · Laravel 12 · Laravel Passport · PostgreSQL · Redis · Bakong KHQR · Vue 3 · Angular · AWS Elastic Beanstalk · Nginx

- Laravel API with 9 modules: Bakong KHQR payments, virtual and physical member cards, member sign-up with bulk Excel import, support tickets, news feed and reports.
- Vue 3 support-ticket site and Angular admin sites for headquarters and branches; partner apps connect with their own ID and secret, with request limits.
- Database reads and writes go to separate servers; files on AWS S3 or ByteDC OBS; releases on AWS Elastic Beanstalk with no downtime.

### UYFC TicketAdmin & Ticket Engine — Support Ticket Platform

*Lead Full Stack Developer*

**Stack:** PHP 8.4 · Laravel 12 · Laravel Passport · PostgreSQL · AWS S3 · Telegram Bot API · Vue 3 · TypeScript · Pinia · Tailwind CSS v4 · Tiptap · Vitest

- Led the project end to end: a Laravel ticket API for staff (login with 2FA) and partner apps (client ID and secret, with request limits), and a Vue 3 console with a Kanban board, tables and a rich-text editor.
- Ticket numbers that never clash (database row locks), a status flow that records response and resolve times, and fast Khmer/English search with PostgreSQL trigram indexes.
- Telegram alerts that never block work: saved with the ticket, sent by a background worker with retries, and paused when Telegram is down. Images compressed in the browser; 32 test suites.

### Niyeay Live Chat — Real-Time Chat for Many Companies

*Full Stack Developer*

**Stack:** Node.js · NestJS · TypeScript · TypeORM · PostgreSQL · Socket.IO · Vue 3 · Pinia · Tailwind CSS v4 · AWS S3 · FFmpeg · OneSignal · AWS Elastic Beanstalk

- Partner apps sign their users in with a company-scoped token; 1:1, group and public channels with read receipts, typing indicators and online status, all live over Socket.IO.
- Voice notes, photos, videos and files stored privately on AWS S3, with automatic image and video thumbnails (Jimp, FFmpeg) and push notifications in English and Khmer (OneSignal).
- Faster under load: unread counts in one SQL query instead of one per chat, online-status updates batched every 2 seconds, and Slack health reports every 5 minutes.

### SERC Legal Library System — Digital Legal Library

*Full Stack Developer*

**Stack:** PHP 8.4 · Laravel 13 · MySQL 8 · JWT · Spatie Permission · Vue 3 · TypeScript · Pinia · Tailwind CSS · Chart.js · Firebase FCM · Docker Compose · Nginx · Ubuntu

- Three parts for the Securities and Exchange Regulator of Cambodia: a Laravel API split into 6 modules, a Khmer/English Vue 3 admin dashboard, and a public portal to search and read laws.
- Laws, decrees and Prakas with version history, publish/draft/archive steps and automatic document numbers; private PDFs are opened only through short-lived signed links.
- Secure login with email one-time codes, user roles, audit logs, push notifications to mobile apps (Firebase), charts and Excel/PDF reports.
- Deployed on Ubuntu servers with Docker Compose: PHP-FPM, Nginx, MySQL, and background queue and scheduler workers.

### Cambodia Agrometeorological Service (CAS) — cas.appchamka.com

*Full Stack Developer*

**Stack:** Java 22 · Spring Boot · Spring Cloud · Keycloak · PostgreSQL + PostGIS · Redis · RabbitMQ · Vue 3 · TypeScript · Pinia · Leaflet · Docker · Nginx

- 12 Spring Boot services that deliver weather forecasts, warnings for floods, drought, cyclones and pests, and crop advice to farmers in 4 provinces.
- English/Khmer Vue 3 website with interactive maps, widgets other sites can embed, read-aloud text for accessibility, and weather bulletins that can be saved as PDF.
- One login across all services with Keycloak; faster responses with Redis and Caffeine caching; map data with PostGIS; Telegram alerts sent through RabbitMQ.

### NIYEAY AI — AI Assistant for Company Knowledge and HR

*Full-Stack & AI Engineer*

**Stack:** Java 22 · Spring Boot 3.4 · Spring AI · PostgreSQL + pgvector · Keycloak · Vue 3 · TypeScript · Pinia · Tailwind CSS · SSE

- Backend: role- and department-scoped search, an AI agent with 11 tools (knowledge + 10 HR functions) that asks before changing anything, and web + Telegram channels.
- Vue 3 admin console: one-click new company with Keycloak keys, users and roles, PDF/Word/Excel uploads with live progress, prompt and splitting-rule editors, and an unanswered-questions page.
- Vue 3 client app: streaming chat with a stop button, file attachments and Khmer/English/Chinese, plus a floating assistant widget other sites can embed.

## Other Projects

- **Directus CMS Factory** — one-call client websites (Spring Boot, Vue 3)
- **NIYEAY HR** — HR system for many companies (Spring Boot 4, Vue 3)
- **CQH** — offline English/Khmer farming app (Laravel, Vue 3)
- **Klocknow ESS** — self-service HR app with selfie clock-in (Angular 18)
- **Enterprise TMS** — field work, maintenance and stock (Angular 17)
- **Visakha FC CMS** — football club members and cards (Laravel, Angular)
- **AI Marketing Platform** — AI posts and images (Spring Boot, Vue 3)

## Education

**BACHELOR OF COMPUTER SCIENCE** — Royal University of Phnom Penh · 2019 – 2023

**Short Course: English Language Programs** — Royal University of Phnom Penh · 2019 – 2022

**SECONDARY SCHOOL AND HIGH SCHOOL** — Hun Sen Phnom Sontok High School · 2016 – 2019

## Skills

- Full Stack Web Development
- PHP & Laravel Development
- Node.js & NestJS APIs
- Java & Spring Boot APIs
- Next.js, Vue & Angular Frontends
- REST APIs & Microservices
- Database Design & SQL Tuning
- Bilingual UI (English / Khmer)
- CI/CD & Release Management
- DevOps, Cloud & Server Setup
- Agile / Scrum
- Team Leadership

## Tech Stacks

- PHP · Laravel · Laravel Passport
- Node.js · NestJS · Next.js · React
- Java · Spring Boot · Spring Cloud
- Spring AI · RAG · pgvector
- Vue 3 · Pinia · Vite · TypeScript
- Angular · NgRx · RxJS · JavaScript
- Tailwind · Bootstrap · PrimeNG
- Leaflet · Google Maps · ApexCharts
- PostgreSQL · MySQL · Redis
- Docker · Nginx · AWS
- Git · GitHub Actions · GitLab CI
- Ubuntu Server · Windows Server

## Languages

English · Khmer

## Reference

Available on request.
