# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: Tech recruiters, hiring managers, and engineering leads evaluating Vignesh Bordikar (`v1ggs`) for software engineering internships, roles, and technical collaborations.
Secondary: Developers/self-hosters exploring open-source work (e.g., Hextech File Hosting) and writing, plus gaming/esports contacts familiar with his community work.

## Product Purpose
Present Vignesh Bordikar as a capable, detail-oriented Electronics & Computer Engineering student who builds real software and infrastructure while bringing proven community leadership from large-scale esports ecosystems. Success means a recruiter understands who he is, sees shipped engineering work, trusts his execution and communication, and reaches out or opens a project within seconds.

## Positioning
Combines hands-on engineering (Go, React, SQLite, Docker, Cloudflare Tunnels/Access, hardware + software curiosity) with real operational credibility inside major gaming communities (Riot Games South Asia, Asterisk, VALORANT/Valcord, Global Esports) — packaged as a memorable, fast, self-hosted web experience rather than a generic student template.

## Operating Context
Static React + Vite SPA served via Nginx inside Docker on a self-hosted server (`v1ggs.tech`). Zero backend/API required. Blog posts live as static data in `src/data/` and are bundled at build time. Visitors arrive from GitHub, X/Twitter, Discord, resumes, or direct links on desktop and mobile.

## Capabilities and Constraints
- Keep both **Dark and Light** themes, each intentionally art-directed with smooth transitions and persisted preference (`localStorage` with `prefers-color-scheme` first-load fallback).
- Add a dedicated **Projects** section (featuring Hextech File Hosting plus extensible schema for additional GitHub repositories/builds — no fabricated metrics or fake projects).
- Preserve all existing routes (`/`, `/posts`, `/posts/:slug`) and add a clean 404 fallback route.
- Purely frontend SPA; no backend/API dependency.
- Keep Docker + Nginx deployment contract (`Dockerfile`, `docker-compose.yml`, `nginx.conf` on port `50020:80`).
- Fix all previously audited bugs (broken spotlight, `max-width: 100%` reset, related post image resolution, Markdown rendering/XSS/semantics, stale `README.md` claims, `nginx.conf` headers/caching, `sitemap.xml`, duplicate assets).

## Brand Commitments
- Name & handle: **Vignesh Bordikar** / **v1ggs** (`v1ggs.tech`).
- Contact channels: Email (`v1ggs.tech@gmail.com`), Discord (`@v1ggs`, ID `866585839407202305`), X/Twitter (`@v1ggs_`), GitHub (`github.com/v1ggs-dev`).
- Existing assets: `src/assets/avatar.jpg` (deduplicated with `public/assets/avatar.jpg`), `src/assets/asterisk.jpg`, `src/assets/global-esports.png`.
- Voice: Direct, grounded, technical yet approachable, zero corporate buzzword fluff.

## Evidence on Hand
- **Experience**: Riot Games South Asia (Community Administrator — VALORANT & League of Legends), Asterisk (Community Manager — Operations), VALORANT / Valcord (Community Moderator), Global Esports (Moderator & Broadcast).
- **Shipped Project / Post**: Hextech File Hosting — Go, React, SQLite, Docker, Cloudflare Access/Tunnels (`https://github.com/v1ggs-dev/hextech-file-hosting`, docs `https://hextech-app.v1ggs.tech`, CDN assets on `cdn.v1ggs.tech`).
- **Absences not to fabricate**: Role start/end dates, quantified team/audience metrics, additional unpublished projects/posts, resume PDF, LinkedIn URL.

## Product Principles
1. **Proof over adjectives** — Lead with shipped work, architecture, and real roles, not generic skill bars or empty claims.
2. **Fast & self-contained** — Zero backend, tight bundles, GPU-respectful animations, full `prefers-reduced-motion` support.
3. **Engineer-grade craft** — Real accessibility, keyboard navigation (including a genuine Command Palette), clean semantic HTML, and hardened static delivery.
4. **Distinct identity** — Express the intersection of hardware/systems engineering and esports broadcast precision without falling into generic neon-purple SaaS templates.

## Accessibility & Inclusion
WCAG AA contrast in both Dark and Light themes, full keyboard navigability, visible focus states, semantic landmarks/lists/headings, `aria-live` announcements for clipboard/filter/theme feedback, and `prefers-reduced-motion` respect across all animations.
