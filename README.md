<div align="center">

<img src="https://v1ggs.lol/assets/avatar.jpg" width="96" style="border-radius: 50%;" alt="v1ggs" />

# v1ggs.lol

**Personal portfolio & blog for Vignesh Bordikar**

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-90%25-f7df1e?logo=javascript&logoColor=black)](https://github.com/v1ggs-dev/v1ggs-portfolio/search?l=javascript)
[![Live](https://img.shields.io/badge/live-v1ggs.lol-brightgreen)](https://v1ggs.lol)

[**View Live →**](https://v1ggs.lol)

</div>

---

## Table of Contents

- [About](#about)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)

---

## About

This is the source code for my personal website at [v1ggs.lol](https://v1ggs.lol). It serves as my portfolio and blog where I write about projects, tech explorations, and things I find interesting.

The site is **purely frontend** — there is no backend, no API, and no database. Blog posts are stored as static JavaScript data files in `src/data/` and bundled at build time, keeping the whole thing fast and self-contained. It's deployed as a compiled SPA served through Nginx inside Docker.

---

## Screenshots

### Home

![Homepage](https://cdn.v1ggs.lol/assets/home_preview.png)

### Blog

![Blog Posts](https://cdn.v1ggs.lol/assets/blogs_preview.png)

### Post View

![Post View](https://cdn.v1ggs.lol/assets/post_preview.png)

### Dark & Light Themes

| Dark | Light |
|------|-------|
| ![Dark Theme](https://cdn.v1ggs.lol/assets/dark_preview.png) | ![Light Theme](https://cdn.v1ggs.lol/assets/light_preview.png) |

---

## Features

### Layout & Design

- **Bento Grid** — Card-based home layout for presenting content sections at a glance
- **Command Palette** — Press `Ctrl/Cmd + K` to jump between pages without reaching for the mouse

### Blog

- Built-in blog with a custom Markdown renderer and syntax highlighting
- Posts live as static JS files in `src/data/` — no CMS, no external API, nothing to go down

### Theming

- Dark and light modes with smooth transitions between them
- Detects the user's OS-level theme preference on first load

### Animations

- Page-level transitions powered by Framer Motion

### SEO

- JSON-LD structured data (`schema.org/Person`) embedded directly in `index.html`
- Full Open Graph and Twitter Card meta tags
- Canonical URL, `robots: index, follow`, and a theme-color set to match the dark palette

---

## Tech Stack

This is a **frontend-only** project. There is no server-side rendering, no backend, and no database.

| | Technology | Version |
|---|---|---|
| ⚛️ | React | 19 |
| ⚡ | Vite | 7 |
| 🎨 | TailwindCSS | 4 |
| 🎬 | Framer Motion | 12 |
| 🧭 | React Router DOM | 7 |
| 🔣 | Lucide React | 0.561 |
| 🔤 | Outfit (Google Fonts) | — |
| 🐳 | Docker + Nginx | alpine |

`clsx` and `tailwind-merge` handle conditional class composition throughout the components.

---

## Project Structure

```
v1ggs-portfolio/
├── public/                  # Static assets served verbatim (favicon, etc.)
├── src/
│   ├── assets/              # Images and static files used in components
│   ├── components/          # UI components — Hero, BentoGrid, CommandPalette, etc.
│   ├── context/             # ThemeContext — dark/light mode state and toggle
│   ├── data/                # Blog post content as static JS files
│   └── pages/               # Route-level pages
│       ├── Home.jsx         # Landing page with bento grid layout
│       ├── AllPosts.jsx     # Blog post listing
│       └── PostView.jsx     # Individual post renderer
├── index.html               # Vite HTML entry point; contains all SEO meta tags
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── Dockerfile               # Multi-stage: Node 20-alpine (build) → nginx:alpine (serve)
├── docker-compose.yml       # Maps host :50020 → container :80, restart: unless-stopped
├── nginx.conf               # SPA fallback routing, gzip, 1-year cache on static assets
└── package.json
```

> **Note on `index.html`:** It lives at the repo root, not inside `public/`. This is standard for Vite — it's the HTML entry point that Vite processes at build time and where `/src/main.jsx` is loaded. Don't move it into `public/`.

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local dev server

```bash
git clone https://github.com/v1ggs-dev/v1ggs-portfolio.git
cd v1ggs-portfolio
npm install
npm run dev
```

The Vite dev server starts at `http://localhost:5173`.

### Production build (local preview)

```bash
npm run build
npm run preview
```

### Run with Docker

The Dockerfile builds the app with Node 20-alpine and serves the compiled output via Nginx on alpine. This is what's used in production.

```bash
docker compose up --build
```

The site will be available at `http://localhost:50020`.

The nginx config handles three things: SPA client-side routing (`try_files` fallback to `index.html`), gzip compression, and a one-year immutable cache header on JS/CSS/image assets.

---

## Usage

| Page | What it does |
|---|---|
| **Home** | Hero section and bento grid — the main landing view |
| **Blog** | Lists all published posts from `src/data/` |
| **Post View** | Renders a single post with the custom Markdown renderer |

**Command Palette** (`Ctrl/Cmd + K`) — quick navigation overlay, accessible from anywhere on the site.

**Theme toggle** — switches between dark and light mode; the choice persists across navigation within the session.

---

<div align="center">

[🌐 Website](https://v1ggs.lol) · [𝕏 Twitter](https://x.com/v1ggs_) · [💬 Discord](https://discord.com/users/866585839407202305)

<br/>

Made with ☕ by <a href="https://v1ggs.lol">v1ggs</a>

</div>
