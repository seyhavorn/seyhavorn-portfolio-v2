# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server
npm run build     # Type-check with vue-tsc, then build
npm run preview   # Preview production build locally
```

No linter or test runner is configured. TypeScript strict mode (`vue-tsc`) serves as the primary code quality gate.

## Architecture

**Stack:** Vue 3 (Composition API, `<script setup>`) + TypeScript + Vite + Tailwind CSS 4 + Vue Router 4. Deployed on Vercel.

### Data Layer

All CV content lives in a single file: `src/data/cv.ts`. This is the source of truth for personal info, experience, projects, skills, and certifications. Components are purely presentational — they import from `cvData` and never hardcode content. Two utility functions live there: `calcDuration()` and `formatPeriod()` for date formatting.

**When updating portfolio content, only edit `src/data/cv.ts`.**

### Component Structure

- `src/pages/PortfolioV3.vue` — the portfolio page (route `/`); owns the light/dark theme state and assembles the section components
- `src/components/v3/` — `SiteHeader`, `HeroSection`, `WorkSection` (case studies + "More projects" list), `ArchDiagram`, `ExperienceSection`, `CapabilitiesSection`, `ContactSection`, plus shared `SectionHeading`, `Icon`, and helpers `reveal.ts` (scroll-reveal directive), `scroll.ts`, `projectLinks.ts`
- Projects with `featured: true` in `cv.ts` render as case studies (optional `role`, `facts`, `architecture` layers); the rest render in the compact list. A project link equal to the GitHub profile URL is treated as "On request".
- Job `achievements` render as bullet highlights in Experience; `personalInfo.availability` / `resumeUrl` toggle the hero badge and "Download CV" button.

### Routing

Defined in `src/router/index.ts`. `/v1`, `/v2`, `/v3` and unknown paths redirect to `/` (hash preserved). Custom scroll behavior: smooth within-app navigation, instant on page refresh, with hash anchor support.

### Styling

- Design tokens are CSS custom properties on `.v3` (dark default) and `.v3[data-theme="light"]` in `src/style.css`, exposed to Tailwind via `@theme inline` as `canvas`, `surface`, `surface-2`, `line`, `line-strong`, `ink`, `ink-2`, `ink-3`, `signal` (accent), `signal-soft`, `on-signal`. Change the accent by editing `--v3-signal` / `--v3-signal-soft`.
- Shared component classes: `v3-btn`, `v3-icon-btn`, `v3-tag`, `v3-label`, `v3-grid`.
- Fonts: Geist and Geist Mono (Google Fonts, loaded in `index.html`).
- Motion respects `prefers-reduced-motion`.
- Tailwind is integrated via `@tailwindcss/vite` plugin (no `tailwind.config.js` needed). If new component files don't get styled in a long-running dev server, restart it.

### Vite Config Note

`vite.config.ts` includes an ngrok allowlist for external dev tunneling (`allowedHosts`).
