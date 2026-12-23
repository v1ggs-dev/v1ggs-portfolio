<div align="center">

<img src="https://v1ggs.tech/assets/avatar.jpg" width="96" alt="v1ggs" />

# v1ggs.tech

**Personal portfolio &amp; technical writing for Vignesh Bordikar**

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Live](https://img.shields.io/badge/live-v1ggs.tech-brightgreen)](https://v1ggs.tech)

[**View Live →**](https://v1ggs.tech)

</div>

---

## About

Source code for [v1ggs.tech](https://v1ggs.tech) — my personal portfolio and writing archive covering software engineering, self-hosted infrastructure, and esports community operations.

The site is **purely frontend** with zero backend or database. Projects and posts live as static JavaScript modules in `src/data/` and are compiled into a fast self-hosted SPA served by Nginx inside Docker.

## Features

- **Architectural Exhibition Design** — Dual art-directed Dark (*Obsidian Gallery*) and Light (*Limestone Monograph*) themes with View Transition circular wipe and `prefers-color-scheme` first-load detection (persisted in `localStorage`).
- **Interactive Signal Grid & Exhibition Plates** — Pointer-reactive canvas coordinate grid, working radial light sweep (`useMotionTemplate`), corner-bracket focus lock-on, and full `prefers-reduced-motion` support.
- **Selected Work Showcase** — Featured plate for Hextech File Hosting with live Overview / File Manager / Architecture preview switching and an extensible `projectsData.js` registry.
- **Command Palette (`Ctrl/Cmd + K`)** — Keyboard-first launcher for navigating sections, projects, posts, toggling theme, copying email, and opening social profiles.
- **Safe Markdown Blog Engine** — Powered by `react-markdown`, `remark-gfm`, `rehype-sanitize`, and `prism-react-renderer` syntax highlighting with copyable code blocks, theme-aware images, sticky Table of Contents, and Web Share / clipboard feedback.
- **Hardened Static Delivery** — Nginx security headers, scoped asset caching, gzip compression, dynamic per-route metadata, and a custom 404 recovery page.

## Tech Stack

| Layer | Technology |
|---|---|
| UI / Runtime | React 19, Vite 7 |
| Styling | Tailwind CSS 4 (`@tailwindcss/postcss`), `clsx`, `tailwind-merge` |
| Motion & Icons | Framer Motion 12, Lucide React |
| Routing | React Router DOM 7 |
| Markdown & Highlighting | `react-markdown`, `remark-gfm`, `rehype-sanitize`, `prism-react-renderer` |
| Typography | Archivo (display), Schibsted Grotesk (body), JetBrains Mono (code/data) |
| Deployment | Docker (`node:20-alpine` → `nginx:alpine`) |

## Project Structure

```text
v1ggs-portfolio/
├── public/
│   ├── assets/avatar.jpg        # Single-source avatar & OG/favicon image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/                  # Bundled org logos (Asterisk, Global Esports)
│   ├── components/
│   │   ├── CommandPalette.jsx   # Global Ctrl/Cmd+K quick launcher
│   │   ├── Contact.jsx          # Closing contact band + accessible copy control
│   │   ├── ErrorBoundary.jsx    # Runtime error recovery screen
│   │   ├── ExhibitionPlate.jsx  # Spotlight & corner-bracket container
│   │   ├── Experience.jsx       # Horizontal role ledger
│   │   ├── Footer.jsx           # Site footer & live IST clock
│   │   ├── Hero.jsx             # Interactive headline, portrait plate & SignalGrid
│   │   ├── Layout.jsx           # Skip link, scroll hairline, Navbar, Footer
│   │   ├── MarkdownRenderer.jsx # Sanitized GFM + Prism syntax highlighting
│   │   ├── Navbar.jsx           # Sticky nav, search trigger, theme toggle
│   │   ├── PostsTile.jsx        # Featured writing rows on Home
│   │   ├── Projects.jsx         # Selected Work showcase + interactive preview
│   │   └── SignalGrid.jsx       # Canvas coordinate grid
│   ├── context/ThemeContext.jsx # Dark/light state, OS detection, View Transition
│   ├── data/
│   │   ├── postsData.js         # Static blog posts & helpers
│   │   └── projectsData.js      # Extensible shipped projects registry
│   ├── lib/                     # Shared constants, utils & useDocumentMeta
│   └── pages/
│       ├── Home.jsx
│       ├── AllPosts.jsx
│       ├── PostView.jsx
│       └── NotFound.jsx
├── index.html                   # Entry HTML, theme-init script, SEO & fonts
├── nginx.conf                   # SPA routing, security headers, caching, gzip
├── Dockerfile
└── docker-compose.yml
```

## Getting Started

### Local Development

```bash
npm install
npm run dev
```

Starts at `http://localhost:5173`.

### Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

### Docker Deployment

```bash
docker compose up --build
```

Available at `http://localhost:7000`.

## Adding Content

- **New Project:** Append an entry matching the documented template in `src/data/projectsData.js`.
- **New Post:** Append an entry to `blogPosts` in `src/data/postsData.js`. Supports standard GFM Markdown, fenced code blocks with syntax highlighting, and theme-aware images (`![alt](theme:https://dark-url|https://light-url)`).

---

<div align="center">

[Website](https://v1ggs.tech) · [GitHub](https://github.com/v1ggs-dev) · [X / Twitter](https://x.com/v1ggs_) · [Discord](https://discord.com/users/866585839407202305)

</div>
