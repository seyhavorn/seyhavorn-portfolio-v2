// ── Duration helpers ────────────────────────────────────────────────
const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Calculate human-readable duration between two dates. */
function calcDuration(
  startYear: number,
  startMonth: number,
  endYear?: number,
  endMonth?: number,
): string {
  const now = new Date();
  const eYear = endYear ?? now.getFullYear();
  const eMonth = endMonth ?? now.getMonth() + 1; // 1-indexed

  let totalMonths = (eYear - startYear) * 12 + (eMonth - startMonth) + 1; // +1 to include current month (matches LinkedIn)
  if (totalMonths < 0) totalMonths = 0;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0)
    return `${years} yr${years > 1 ? "s" : ""} ${months} mo${months > 1 ? "s" : ""}`;
  if (years > 0) return `${years} yr${years > 1 ? "s" : ""}`;
  if (months > 0) return `${months} mo${months > 1 ? "s" : ""}`;
  return "< 1 mo";
}

/** Format "MMM YYYY – MMM YYYY · duration" or "MMM YYYY – Present · duration". */
function formatPeriod(
  startYear: number,
  startMonth: number,
  endYear?: number,
  endMonth?: number,
): string {
  const startLabel = `${MONTH_NAMES[startMonth - 1]} ${startYear}`;
  const endLabel =
    endYear && endMonth ? `${MONTH_NAMES[endMonth - 1]} ${endYear}` : "Present";
  const dur = calcDuration(startYear, startMonth, endYear, endMonth);
  return `${startLabel} – ${endLabel} · ${dur}`;
}

// ── Career-wide start date (internship) ─────────────────────────────
const CAREER_START_YEAR = 2022;
const CAREER_START_MONTH = 5; // May

const cvData = {
  personalInfo: {
    firstName: "Seyha",
    lastName: "Vorn",
    photoUrl: new URL("../assets/seyhavorn_stand_optimized.jpg", import.meta.url).href,
    title: "Senior Software Engineer · Full Stack",
    headline: "I design and build backend systems that hold up in production.",
    focus: "Microservices · Data · AI integration",
    // Shown as a badge in the hero. Set to "" to hide it.
    availability: "Open to new roles",
    // Path to a CV PDF in /public (e.g. "/Seyha-Vorn-CV.pdf"). Empty = no "Download CV" button.
    resumeUrl: "",
    experienceDuration: calcDuration(CAREER_START_YEAR, CAREER_START_MONTH),
    location: "Phnom Penh, Cambodia · On-site / Remote",
    email: "vornseyha4758@gmail.com",
    linkedin: "linkedin.com/in/seyha-vorn",
    linkedinUrl: "https://www.linkedin.com/in/seyha-vorn/",
    github: "github.com/seyhavorn",
    githubUrl: "https://github.com/seyhavorn",
  },
  profile: {
    short: `${calcDuration(CAREER_START_YEAR, CAREER_START_MONTH)} building multi-tenant SaaS, RAG and agentic AI, and government and fintech platforms on Spring Boot and Laravel — from the database schema to the Ubuntu server.`,
  },
  experiences: [
    {
      company: "BRONX Technology Co., Ltd.",
      totalDuration: calcDuration(CAREER_START_YEAR, CAREER_START_MONTH),
      location: "Phnom Penh, Cambodia",
      type: "Full-time",
      jobs: [
        {
          title: "Senior Software Engineer",
          period: formatPeriod(2025, 8), // Aug 2025 – Present (dynamic)
          location: "Phnom Penh, Cambodia · On-site",
          description:
            "Lead backend architecture and AI integration across BRONX's products — multi-tenant SaaS platforms, RAG and agentic AI, and the infrastructure they run on. Mentor engineers and set API, security and observability standards across teams.",
          achievements: [
            "Built NIYEAY AI, a multi-tenant RAG and agentic AI platform (Java 22, Spring AI, pgvector) with role-scoped vector search, 11 agent tools over the Klocknow HR API and human-in-the-loop confirmation for write actions.",
            "Architected NIYEAY HR, a 14-module Spring Boot 4 modular monolith for multi-tenant HR — RS512 JWT with refresh-token rotation, monthly PostgreSQL partitioning and a Redis → Caffeine fallback cache.",
            "Developed the UYFC membership API (Laravel 12, PHP 8.4) — Bakong KHQR payments, virtual/physical card lifecycle, a support-ticket engine for external clients and S3 / ByteDC OBS storage.",
            "Designed an AI marketing platform that routes Gemini, OpenAI and Claude, with an SSE-streaming agent chat and two-phase credit quotas.",
            "Deployed BPC, a Laravel-based HRMS, to Windows Server and configured it to run as a Windows Service.",
            // Add measurable results here when you have them, e.g.
            // "Cut API response times by 40% through query optimization and multi-tier caching.",
          ],
          tags: [
            "Spring Boot", "Spring AI", "RAG / pgvector", "PostgreSQL", "Laravel", "Vue.js",
            "Microservices", "Angular", "Redis", "Keycloak", "Docker", "AWS",
            "CI/CD", "MCP", "GraphQL", "Observability", "System Design",
          ],
        },
        {
          title: "Software Engineer",
          period: formatPeriod(2024, 3, 2025, 7), // Mar 2024 – Jul 2025
          location: "Phnom Penh, Cambodia · On-site",
          description:
            "Built Spring Boot microservices and REST/GraphQL APIs for government and enterprise clients, delivered Angular and Vue front ends, and owned deployments with Docker and CI/CD on AWS.",
          achievements: [
            "Delivered CAS, a 12-microservice agrometeorological platform with a live public site for weather forecasts and multi-hazard early warnings across Cambodia — and deployed it from scratch on Ubuntu servers with Docker and Prometheus.",
            "Built an enterprise CRM backend (29 REST controllers) with two-tier Caffeine + Redis caching, rate limiting and full-text search.",
            "Built Directus CMS Factory, a Spring Boot control plane that provisions isolated CMS tenants — database, migrations, container and subdomain routing — in one API call, with automatic rollback.",
            "Built a provider-agnostic, multi-tenant SMS gateway on Spring WebFlux with pluggable providers, OTP lifecycle and Redis credit tracking.",
          ],
          tags: [
            "Spring Boot", "Microservices", "PostgreSQL", "Redis", "Angular", "Vue.js",
            "Laravel", "GraphQL", "Docker", "AWS", "CI/CD", "JUnit / MockMvc",
          ],
        },
        {
          title: "Junior Software Engineer",
          period: formatPeriod(2022, 8, 2024, 2), // Aug 2022 – Feb 2024
          location: "Phnom Penh, Cambodia · On-site",
          description:
            "Built full-stack web applications with Laravel and NestJS back ends and Angular/TypeScript front ends, REST APIs for web and mobile clients, and PostgreSQL schemas — working in Agile sprints with code review.",
          achievements: [
            "Built Angular + NgRx admin portals for UYFC HQ and Visakha FC — membership, card issuance, events and PDF/Excel reporting.",
            "Developed CQH, a bilingual (English/Khmer) Laravel + Vue PWA for pest and disease identification, designed for offline field use.",
          ],
          tags: [
            "Laravel", "Angular", "TypeScript", "NestJS", "PostgreSQL", "REST API",
            "PHP", "NgRx", "Vue.js", "Bootstrap", "jQuery",
          ],
        },
        {
          title: "Software Engineer Intern",
          period: formatPeriod(2022, 5, 2022, 7), // May 2022 – Jul 2022
          location: "Phnom Penh, Cambodia · On-site",
          description:
            "Built and maintained web modules in a production Laravel/PHP codebase, developed responsive UI with Bootstrap and jQuery, and designed and queried PostgreSQL tables for internal applications.",
          tags: ["Laravel", "PHP", "PostgreSQL", "JavaScript", "Bootstrap", "jQuery"],
        },
      ],
    },
  ],
  skillCategories: [
    {
      label: "Backend",
      icon: "server",
      skills: [
        { name: "Spring Boot / Java", percentage: 95 },
        { name: "Microservices & modular monoliths", percentage: 90 },
        { name: "REST / GraphQL / SSE", percentage: 90 },
        { name: "Laravel / PHP", percentage: 85 },
        { name: "Spring WebFlux / RabbitMQ", percentage: 75 },
        { name: "NestJS / Node.js", percentage: 70 },
      ],
    },
    {
      label: "AI / LLM",
      icon: "cpu",
      skills: [
        { name: "Spring AI", percentage: 85 },
        { name: "RAG / pgvector", percentage: 85 },
        { name: "Agent tool calling", percentage: 80 },
        { name: "Gemini / OpenAI / Claude", percentage: 80 },
        { name: "Ollama (local LLM)", percentage: 70 },
      ],
    },
    {
      label: "Frontend",
      icon: "code",
      skills: [
        { name: "Vue.js / Nuxt", percentage: 85 },
        { name: "Angular / NgRx", percentage: 80 },
        { name: "TypeScript", percentage: 80 },
        { name: "Tailwind CSS", percentage: 75 },
      ],
    },
    {
      label: "Database & Cache",
      icon: "database",
      skills: [
        { name: "PostgreSQL / PostGIS", percentage: 85 },
        { name: "MySQL", percentage: 80 },
        { name: "Redis / Caffeine", percentage: 80 },
        { name: "Liquibase / Flyway", percentage: 75 },
        { name: "Partitioning & query tuning", percentage: 75 },
      ],
    },
    {
      label: "DevOps & Cloud",
      icon: "cloud",
      skills: [
        { name: "Docker / Docker Compose", percentage: 80 },
        { name: "CI/CD pipelines", percentage: 80 },
        { name: "Nginx / Ubuntu servers", percentage: 80 },
        { name: "Windows Server (Windows Services)", percentage: 70 },
        { name: "AWS (S3, Elastic Beanstalk)", percentage: 75 },
        { name: "ByteDC OBS", percentage: 65 },
      ],
    },
    {
      label: "Security & Quality",
      icon: "check-circle",
      skills: [
        { name: "JWT / RBAC", percentage: 85 },
        { name: "Keycloak / OAuth2", percentage: 80 },
        { name: "JUnit / MockMvc", percentage: 80 },
        { name: "Resilience4j", percentage: 75 },
        { name: "Observability (Prometheus / Grafana)", percentage: 70 },
      ],
    },
  ],
  education: {
    degree: "BSc Computer Science",
    school: "Royal University of Phnom Penh",
    year: "2018 – 2022",
  },
  languages: [
    { name: "Khmer", level: "native" },
    { name: "English", level: "professional" },
  ],
  certifications: [
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2024",
      icon: "cloud",
    },
    {
      title: "Spring Professional",
      issuer: "VMware / Broadcom",
      year: "2024",
      icon: "leaf",
    },
    {
      title: "Docker Certified Associate",
      issuer: "Docker Inc.",
      year: "2023",
      icon: "box",
    },
  ],
  projects: [
    {
      title: "NIYEAY AI — Multi-Tenant RAG & Agentic AI Platform",
      description:
        "Multi-tenant RAG and agentic AI platform on Java 22, Spring Boot 3.4 and Spring AI. Organizations ingest PDF, Word and Excel knowledge bases, query them through role- and department-scoped pgvector search, and run live Klocknow HR workflows in Khmer, English and Chinese across web and Telegram. Two Vue 3 + TypeScript apps sit on top: an admin console for Keycloak provisioning, ingestion, prompts, chunking and knowledge-gap resolution, and a tenant chat portal with an embeddable floating assistant.",
      decisions: [
        "Access control enforced inside retrieval: every pgvector HNSW query is filtered through JSONB GIN and expression indexes by platform, company, role, division and department — not just checked at the API.",
        "Virtual-thread SSE ingestion for PDF, Word and Excel with per-tenant regex chunking, SHA-256 file tracking, S3 archival, and re-embedding detected automatically when the embedding model or dimension changes.",
        "11 @Tool modules (knowledge search + 10 Klocknow HR APIs); write actions return a confirmation token before executing (human-in-the-loop), with prompt-injection guards, Resilience4j circuit breakers and Spring Retry.",
        "Admin console and client portal stream over a native fetch + ReadableStream SSE client (AbortController stop, 80 ms buffering, file attachments, throttled Markdown rendering); one-click tenant provisioning issues Keycloak client credentials.",
      ],
      techStack: [
        "Java 22",
        "Spring Boot 3.4",
        "Spring AI",
        "PostgreSQL + pgvector",
        "Keycloak OAuth2",
        "Google Gemini",
        "Resilience4j",
        "Virtual Threads",
        "SSE",
        "AWS S3",
        "Docker",
        "Vue 3 + TypeScript",
        "Pinia",
        "Tailwind CSS",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend · AI · Platform architecture",
      role: "Full-Stack & AI Systems Engineer",
      featured: true,
      facts: [
        { value: "11", label: "agent tools over RAG + HR APIs" },
        { value: "HNSW", label: "pgvector + JSONB GIN indexes" },
        { value: "2 apps", label: "Vue 3 admin console + client portal" },
      ],
      architecture: [
        { label: "Channels", nodes: ["Vue 3 admin console", "Tenant chat + floating widget", "Telegram bot"] },
        { label: "Security", nodes: ["Keycloak OAuth2", "RS256 JWT", "AES-256 secrets"] },
        { label: "Agent", nodes: ["Query rewriting", "Role-scoped RAG", "11 @Tool modules", "Human-in-the-loop", "Prompt-injection guard"], core: true },
        { label: "Ingestion", nodes: ["PDF / Word / Excel (SSE)", "Regex chunking", "SHA-256 tracking", "Re-embedding"] },
        { label: "Data", nodes: ["PostgreSQL + pgvector (HNSW)", "JPA chat memory", "AWS S3"] },
        { label: "Runtime", nodes: ["Virtual threads", "Resilience4j + Retry", "SMS / OTP module", "Docker"] },
        { label: "External", nodes: ["Google Gemini", "Klocknow HR API", "Slack alerts"] },
      ],
    },
    {
      title: "Cambodia Agrometeorological Service (CAS)",
      description:
        "Government agrometeorological platform built as 12 Spring Boot microservices behind Keycloak and Spring Cloud, serving weather forecasts, multi-hazard early warnings (floods, drought, cyclones, pests) and crop advisories to a live public website for farming communities across Cambodia — deployed and operated on Ubuntu servers set up from scratch.",
      decisions: [
        "Split by domain into 12 Spring Boot services — forecasts, early warnings, crop advisories and supporting services — coordinated with Spring Cloud.",
        "Keycloak as the single identity provider across every service and the public site.",
        "PostgreSQL + PostGIS for spatial weather and hazard data, Redis for caching.",
        "Deployed from scratch on Ubuntu servers: server provisioning, Docker runtime for all 12 services, domain setup for the public site and Prometheus monitoring.",
      ],
      techStack: [
        "Java 22",
        "Spring Boot",
        "Spring Cloud",
        "Keycloak",
        "PostgreSQL + PostGIS",
        "Redis",
        "Docker",
        "Ubuntu Server",
        "Prometheus",
        "Vue 3",
        "Leaflet",
      ],
      link: "https://cas.appchamka.com/",
      type: "Backend · Microservices · DevOps",
      featured: true,
      facts: [
        { value: "12", label: "Spring Boot microservices" },
        { value: "Ubuntu", label: "servers provisioned from scratch" },
        { value: "Live", label: "public website" },
      ],
      architecture: [
        { label: "Clients", nodes: ["Vue 3 public site", "Leaflet maps"] },
        { label: "Edge", nodes: ["Keycloak auth", "Spring Cloud"] },
        { label: "Services", nodes: ["Forecasts", "Early warnings", "Crop advisories", "+9 more services"], core: true },
        { label: "Data", nodes: ["PostgreSQL + PostGIS", "Redis"] },
        { label: "Deploy", nodes: ["Ubuntu servers (from scratch)", "Docker", "Domain", "Prometheus"] },
      ],
    },
    {
      title: "NIYEAY HR (Klocknow) — Multi-Tenant SaaS HRMS",
      description:
        "Multi-tenant B2B HR SaaS backend: a Java 23 / Spring Boot 4 modular monolith with 14 domain modules covering attendance, rostering, leave, overtime, subscriptions and compliance audit, behind a Vue 3 admin portal.",
      decisions: [
        "Modular monolith over microservices: 14 domain modules with strict package boundaries, one deployable, and 23 versioned Liquibase migrations.",
        "Self-managing monthly range partitions for schedules, timesheets and timesheet logs — created on startup and by cron so time-series tables stay fast as tenants grow.",
        "Redis cache with automatic Caffeine fallback and corrupted-key eviction; RS512 JWT with refresh-token rotation; dual audit trail via JPA entity listeners and AOP/SpEL.",
      ],
      techStack: [
        "Java 23",
        "Spring Boot 4",
        "Spring Security",
        "PostgreSQL 17",
        "Liquibase",
        "Redis",
        "Caffeine",
        "Docker / Jib",
        "Virtual Threads",
        "AWS S3",
        "OneSignal",
        "Vue 3 (admin)",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend · SaaS · Modular monolith",
      featured: true,
      facts: [
        { value: "14", label: "domain modules, one deployable" },
        { value: "Monthly", label: "auto-created PostgreSQL partitions" },
        { value: "2-tier", label: "cache: Redis → Caffeine fallback" },
      ],
      architecture: [
        { label: "Clients", nodes: ["Admin portal", "Selfie + GPS clock-in"] },
        { label: "Security", nodes: ["RS512 JWT + refresh rotation", "Tenant RBAC", "Subscription gates (AOP)"] },
        { label: "Modules", nodes: ["Attendance", "Rostering", "Leave & overtime", "Org chart", "Audit trail", "+9 more"], core: true },
        { label: "Data", nodes: ["PostgreSQL 17 (partitioned)", "Redis → Caffeine", "S3 + CloudFront"] },
        { label: "Messaging", nodes: ["OneSignal push", "Firebase OTP", "Mailgun", "PlasGate SMS"] },
        { label: "Deploy", nodes: ["Jib images", "Docker Compose", "Virtual threads", "Graceful shutdown"] },
      ],
    },
    {
      title: "AI Digital Marketing Platform",
      description:
        "Multi-provider AI marketing workspace that routes copy and image generation across Gemini, OpenAI and Claude — with an SSE-streaming agent chat using 6 tools, versioned brand rules, English/Khmer copy with version diffing, object-level image editing and two-phase credit quotas.",
      techStack: [
        "Spring Boot 3",
        "Vue 3",
        "Gemini / OpenAI / Claude",
        "SSE",
        "PostgreSQL",
        "Java 22",
        "TypeScript",
        "Resilience4j",
        "Flyway",
        "Apache ECharts",
        "Docker",
        "Nginx",
      ],
      link: "https://github.com/seyhavorn",
      type: "AI · Full Stack · SaaS",
    },
    {
      title: "Niyeay Live Chat — Multi-Tenant Real-Time Chat Platform",
      description:
        "Real-time chat that partner apps embed through company-scoped JWT token exchange — 1:1, group and public channels over Socket.IO with read receipts, typing indicators and presence; voice notes, photos and videos in private S3 with Jimp/FFmpeg thumbnails; OneSignal push in English and Khmer; batched SQL for unread counts and online status; Slack health reports every 5 minutes.",
      techStack: [
        "NestJS",
        "Vue 3",
        "Socket.IO",
        "PostgreSQL",
        "TypeScript",
        "TypeORM",
        "Pinia",
        "Tailwind CSS v4",
        "AWS S3",
        "FFmpeg",
        "OneSignal",
        "AWS Elastic Beanstalk",
      ],
      link: "https://github.com/seyhavorn",
      type: "Full Stack · Real-Time",
    },
    {
      title: "SERC Legal Library System — Digital Legal Repository",
      description:
        "Legal library for the Securities and Exchange Regulator of Cambodia: a modular Laravel 13 API (6 domain modules), a bilingual Khmer/English Vue 3 admin dashboard and a public research portal — publishing laws, decrees and Prakas with versioned PDFs served through signed temporary URLs, configurable document-code numbering, JWT with email OTP, audit logs, Firebase push and mobile deep links. Deployed on Ubuntu servers with Docker Compose: PHP-FPM, Nginx reverse proxy, MySQL 8, and queue and scheduler workers.",
      techStack: [
        "Laravel 13",
        "PHP 8.4",
        "Vue 3",
        "TypeScript",
        "MySQL 8",
        "JWT + OTP",
        "Spatie Permission",
        "Pinia",
        "Tailwind CSS",
        "Chart.js",
        "Firebase FCM",
        "Docker Compose",
        "Nginx",
        "Ubuntu",
      ],
      link: "https://github.com/seyhavorn",
      type: "Full Stack · GovTech",
    },
    {
      title: "UYFC TicketAdmin & Ticket Engine — Multi-Tenant Support Ticketing",
      description:
        "Led end to end: a modular Laravel 12 ticket API for staff (Passport JWT + 2FA) and partner systems (client ID/secret, tiered rate limits), plus a Vue 3 console with Kanban, Tiptap/CodeMirror editing and SLA dashboards — race-free ticket numbers via FOR UPDATE sequences, a state machine for SLA timestamps, pg_trgm Khmer/English search with single-scan facets, and Telegram alerts through a transactional outbox with SKIP LOCKED workers, dead-lettering and a circuit breaker.",
      techStack: [
        "Laravel 12",
        "PHP 8.4",
        "PostgreSQL",
        "Vue 3",
        "TypeScript",
        "Pinia",
        "Tailwind CSS v4",
        "Laravel Passport",
        "Telegram Bot API",
        "AWS S3",
        "Tiptap",
        "Vitest",
      ],
      link: "https://github.com/seyhavorn",
      type: "Full Stack · Lead",
    },
    {
      title: "Klocknow ESS — Employee Self-Service Platform",
      description:
        "Employee self-service web app (Angular 18) and modular Laravel 12 API for attendance, leave and overtime, KPIs and payslips — with geofenced GPS + selfie check-ins on Google Maps, state-machine e-form approvals, SAML2 SSO, localized PDF payslips and request-latency telemetry.",
      techStack: [
        "Angular 18",
        "Laravel 12",
        "MySQL",
        "Google Maps",
        "SAML2 SSO",
        "PHP 8.3",
        "TypeScript",
        "RxJS",
        "FullCalendar",
        "AWS S3",
        "OneSignal",
      ],
      link: "https://github.com/seyhavorn",
      type: "Full Stack · HRIS",
    },
    {
      title: "UYFC Backend API — Membership & Fintech Platform",
      description:
        "Modular Laravel 12 API behind UYFC's nationwide membership program: Bakong KHQR payments and virtual/physical card lifecycle via Bongloy, OAuth2 + SMS OTP auth, member onboarding with queued Excel import, card delivery tracking, a support-ticket engine for external clients, a social feed and executive reporting.",
      decisions: [
        "Domain modules (nwidart/laravel-modules) — cards & KHQR, tickets, feed, HQ, branch, secretary — each with its own routes, auth rules and services.",
        "Ticket API with dual auth: external clients use a rate-limited client ID + secret, staff use JWT; Telegram escalations go out through a non-blocking outbox.",
        "Storage driver switch (S3 or ByteDC OBS) for public and private KYC disks with pre-signed URLs; PostgreSQL read/write hosts over TLS; zero-downtime AWS Elastic Beanstalk deploys from reproducible bundles with post-deploy cache hooks.",
      ],
      techStack: [
        "Laravel 12",
        "PHP 8.4",
        "PostgreSQL",
        "Redis",
        "Laravel Passport 13",
        "Bakong KHQR",
        "Bongloy",
        "AWS Elastic Beanstalk",
        "ByteDC OBS",
        "Nginx",
        "Telegram Bot",
        "OneSignal",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend · Fintech · DevOps",
      featured: true,
      facts: [
        { value: "9", label: "domain modules (nwidart/laravel-modules)" },
        { value: "KHQR", label: "Bakong payments & card lifecycle" },
        { value: "Laravel 12", label: "PHP 8.4 · Passport 13 · PostgreSQL" },
      ],
      architecture: [
        { label: "Clients", nodes: ["HQ & branch portals", "Ticket console", "External API clients"] },
        { label: "Auth", nodes: ["Passport OAuth2", "RS256 JWT", "SMS OTP + 2FA"] },
        { label: "Modules", nodes: ["Cards & KHQR (Bongloy)", "Ticket engine", "News feed", "HQ & branch admin", "Secretary", "+2 more"], core: true },
        { label: "Async", nodes: ["Queued Excel import", "Telegram outbox", "OneSignal push"] },
        { label: "Data", nodes: ["PostgreSQL (R/W split, TLS)", "Redis", "S3 / ByteDC OBS"] },
        { label: "Deploy", nodes: ["Elastic Beanstalk (AL2023)", "Nginx", "Post-deploy hooks"] },
      ],
    },
    {
      title: "BPC HRMS — Windows Server Deployment",
      description:
        "Deployment and server setup for BPC, a Laravel / PHP HR management system: installed and configured the application on Windows Server and set it up to run as a Windows Service, so it starts automatically with the server.",
      techStack: ["Windows Server", "Windows Service", "Laravel", "PHP"],
      link: "https://github.com/seyhavorn",
      type: "DevOps · Windows Server",
    },
    {
      title: "Enterprise Task Management System (TMS)",
      description:
        "Enterprise-grade frontend application with 25+ lazy-loaded Angular modules for field operations, asset maintenance, and inventory management — featuring real-time WebSocket notifications, multi-tier approval workflows, and analytics dashboards.",
      techStack: [
        "Angular 17",
        "NgRx",
        "RxJS",
        "PrimeNG",
        "ApexCharts",
        "Pusher",
        "SheetJS",
      ],
      link: "https://github.com/seyhavorn",
      type: "Frontend · Enterprise",
    },
    {
      title: "Customer Relationship Management (CRM)",
      description:
        "Enterprise CRM backend in Java 22 / Spring Boot, designed around domain-driven boundaries for customers, product catalog, inventory, sales orders, invoices and payments.",
      decisions: [
        "Domain-driven design: six core domains — customers, catalog, inventory, orders, invoices, payments — exposed through 29 REST controllers.",
        "Two-tier cache with Caffeine in-process (L1) in front of Redis (L2), plus rate limiting and full-text search at the API layer.",
        "Schema versioned with Liquibase, DTO mapping generated with MapStruct, shipped as Docker images.",
      ],
      techStack: [
        "Java 22",
        "Spring Boot",
        "PostgreSQL + PostGIS",
        "Redis",
        "Caffeine",
        "Liquibase",
        "MapStruct",
        "Docker",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend · Domain-driven design",
      featured: true,
      facts: [
        { value: "6", label: "core business domains" },
        { value: "29", label: "REST controllers" },
        { value: "2-tier", label: "cache: Caffeine L1 + Redis L2" },
      ],
      architecture: [
        { label: "API", nodes: ["29 REST controllers", "Rate limiting", "Full-text search"] },
        { label: "Domain", nodes: ["Customers", "Catalog", "Inventory", "Orders", "Invoices", "Payments"], core: true },
        { label: "Cache", nodes: ["Caffeine (L1)", "Redis (L2)"] },
        { label: "Data", nodes: ["PostgreSQL + PostGIS"] },
        { label: "Ops", nodes: ["Liquibase migrations", "Docker"] },
      ],
    },
    {
      title: "Directus CMS Factory — Multi-Tenant CMS Provisioning Platform",
      description:
        "Spring Boot control plane that provisions isolated Directus 11 CMS tenants on demand: one API call creates a PostgreSQL database, runs Flyway migrations, generates .env / Compose / Nginx configs, boots a self-contained Directus + Vue 3 + Nginx container and wires a subdomain on the host proxy — with automatic rollback, cloning and health monitoring. Each tenant ships a bilingual (English/Khmer) website with an 18-block page builder and in-context visual editing.",
      decisions: [
        "One API call provisions a tenant end to end — database, migrations, generated configs, container start and host subdomain routing — and rolls every step back if any of them fails.",
        "Each tenant is one self-contained container (Directus 11 + Vue 3 SPA behind Nginx and Supervisor), so there is no CORS and a tenant deploys and moves as a single unit.",
        "Cloning with PostgreSQL CREATE DATABASE … WITH TEMPLATE, soft-delete that renames databases and folders so domains can be reused, and a scheduler that syncs live Docker state into the dashboard.",
      ],
      techStack: [
        "Spring Boot 3.5",
        "Docker Compose",
        "Directus 11",
        "PostgreSQL 17",
        "Nginx",
        "Java 22",
        "Flyway",
        "Spring Security (RSA JWT)",
        "Jib",
        "Supervisor",
        "Vue 3",
        "TypeScript",
        "Tailwind CSS",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend · DevOps · Platform",
      facts: [
        { value: "1 call", label: "to provision a tenant end to end" },
        { value: "Auto", label: "rollback on failed provisioning" },
        { value: "18+", label: "CMS block types per tenant site" },
      ],
      architecture: [
        { label: "Clients", nodes: ["Operators (REST API)", "Tenant websites"] },
        { label: "Control", nodes: ["Spring Boot API", "Provisioning service", "Health scheduler", "RSA JWT + refresh rotation"], core: true },
        { label: "Provision", nodes: ["Database per tenant", "Flyway migrations", ".env / Compose / Nginx templates"] },
        { label: "Tenant", nodes: ["Directus 11", "Vue 3 site", "Nginx + Supervisor"] },
        { label: "Host", nodes: ["Docker Compose", "Subdomain reverse proxy", "nsenter reload"] },
        { label: "Data", nodes: ["PostgreSQL 17", "AES-encrypted credentials"] },
      ],
    },
    {
      title: "SMS Gateway",
      description:
        "Provider-agnostic, multi-tenant SMS gateway with Command/Strategy pattern architecture, supporting pluggable providers (PlasGate, NomSa), OTP lifecycle management, per-client JWT auth, and Redis-based credit tracking.",
      techStack: [
        "Java 22",
        "Spring Boot",
        "Spring WebFlux",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Resilience4j",
        "Docker",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend",
      facts: [
        { value: "2", label: "pluggable SMS providers" },
        { value: "JWT", label: "auth per client" },
        { value: "Reactive", label: "Spring WebFlux core" },
      ],
      architecture: [
        { label: "Clients", nodes: ["Tenant apps", "Per-client JWT"] },
        { label: "Core", nodes: ["WebFlux API", "Command / Strategy dispatch", "OTP lifecycle"], core: true },
        { label: "Providers", nodes: ["PlasGate", "NomSa"] },
        { label: "Infra", nodes: ["RabbitMQ", "Redis credits", "PostgreSQL", "Resilience4j"] },
      ],
    },
    {
      title: "Cambodia Quality Horticulture (CQH)",
      description:
        "Bilingual (English/Khmer) PWA for pest & disease identification, crop protection protocols, and agrochemical databases — with 32 admin CRUD controllers, a tree-structured disease identification key, and offline-first field use.",
      techStack: [
        "Laravel 9",
        "Vue.js 3",
        "Vuetify 3",
        "MySQL",
        "PWA",
        "Laravel Backpack",
      ],
      link: "https://github.com/seyhavorn",
      type: "Full Stack · PWA",
    },
    {
      title: "UYFC Admin Portals",
      description:
        "Three front ends on the UYFC Backend API: a Vue 3 ticket console (Kanban + table views, TipTap/CodeMirror editor, analytics, Telegram settings, mock sandbox), an Angular HQ portal for members, card approvals, events and PDF/Excel reports, and an Angular branch portal with webcam capture, bulk Excel import and QR codes.",
      techStack: [
        "Vue 3",
        "Angular",
        "TypeScript",
        "Tailwind CSS",
        "NgRx",
        "Pinia",
        "Vitest",
        "Angular Material",
        "FullCalendar",
        "SheetJS",
        "jsPDF",
      ],
      link: "https://github.com/seyhavorn",
      type: "Frontend · Enterprise",
    },
    {
      title: "Visakha FC CMS",
      description:
        "Enterprise CMS for Visakha Football Club managing club members, digital media assets, and membership card issuance — with tiered file management, reporting analytics, Khmer localization, and custom brand theming.",
      techStack: [
        "Angular 8",
        "NgRx",
        "Angular Material",
        "Laravel",
        "PostgreSQL",
        "SheetJS",
        "jsPDF",
      ],
      link: "https://github.com/seyhavorn",
      type: "Full Stack · CMS",
    },
    {
      title: "HRMS Transaction Worker",
      description:
        "Spring Boot background worker service for executing transactional workflows within an HRMS system — processing contract generation, multi-level approval chains, employee onboarding tasks, and payroll event triggers with reliability and audit logging.",
      techStack: [
        "Java 22",
        "Spring Boot",
        "Spring Batch",
        "PostgreSQL",
        "RabbitMQ",
        "Docker",
      ],
      link: "https://github.com/seyhavorn",
      type: "Backend · Worker",
    },
  ],
  services: [
    {
      title: "Backend & Microservices Architecture",
      description:
        "Design and build backend systems in Spring Boot and Laravel — microservices or modular monoliths, multi-tenant from day one, with clear API contracts and security built in.",
      icon: "server",
    },
    {
      title: "AI & LLM Integration",
      description:
        "Build RAG pipelines, agentic tool calling and multi-provider LLM routing with Spring AI, pgvector, Gemini, OpenAI and Claude — scoped by tenant and role, with guardrails.",
      icon: "cpu",
    },
    {
      title: "Full Stack Web Development",
      description:
        "Build the admin portals and public sites on top of those APIs in Vue 3 and Angular — streaming UIs, maps, dashboards and reporting.",
      icon: "code",
    },
    {
      title: "DevOps, Cloud & Server Setup",
      description:
        "Ship with Docker and CI/CD to AWS, ByteDC, Ubuntu or Windows servers — Nginx, domains, storage migrations and runtime upgrades.",
      icon: "cloud",
    },
    {
      title: "Database Design & Optimization",
      description:
        "Model and tune PostgreSQL and MySQL — PostGIS, pgvector, partitioning, indexing, caching layers and versioned migrations.",
      icon: "database",
    },
    {
      title: "Security & Reliability",
      description:
        "OAuth2/Keycloak and JWT auth, tenant-aware RBAC, encrypted secrets, circuit breakers and the tests and metrics that keep it honest.",
      icon: "check-circle",
    },
  ],
};

export { cvData };
