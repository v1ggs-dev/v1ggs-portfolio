# Design System — v1ggs.tech

**Direction:** Architectural Exhibition & Broadcast Monograph (`seed:d2464eabb4232276`, mode: `experience` / `read` on articles).

## Principles
- Solid matte surfaces separated by `1px` architectural hairlines and generous spacing (no glassmorphism blur blobs, no nested card stacks, no gradient display text).
- One rationed cobalt accent (`--accent`) carries active state, live signals, focus, and focal typography.
- Both Dark (*Obsidian Gallery*) and Light (*Limestone Monograph*) are first-class themes.

## Color Tokens (`src/index.css`)

| Token | Dark (`:root.dark`) | Light (`:root.light`) | Usage |
|---|---|---|---|
| `--bg-canvas` | `#0b0d11` | `#f5f3ee` | Page background |
| `--bg-surface` | `#12161d` | `#ece9e1` | Exhibition plates, hover rows, code blocks |
| `--bg-elevated` | `#171c25` | `#ffffff` | Command palette, preview frames |
| `--bg-inverse` | `#f1f5f9` | `#111318` | Primary solid buttons & active pills |
| `--text-primary` | `#f1f5f9` | `#111318` | Headings & primary labels |
| `--text-secondary` | `#adb8c9` | `#3f4654` | Body copy & descriptions |
| `--text-muted` | `#8492a8` | `#5d6473` | Metadata, dates, hints |
| `--accent` | `#5b8eff` | `#1d4ed8` | Signal accent, links, active states |
| `--status-live` | `#34d399` | `#047857` | Live IST clock & shipped status |
| `--border-subtle` | `rgba(226,232,240,0.11)` | `rgba(17,19,24,0.12)` | Hairline rules |
| `--border-strong` | `rgba(226,232,240,0.24)` | `rgba(17,19,24,0.28)` | Button & hover outlines |

## Typography
- **Display (`--font-display`):** `Archivo` (variable width 62.5–125, weight 400–900), tight negative tracking (`-0.025em` to `-0.038em`).
- **Body (`--font-sans`):** `Schibsted Grotesk` (400–700), `17px` base, `1.65–1.72` line-height, article measure capped at `68ch`.
- **Data / Code (`--font-mono`):** `JetBrains Mono` (400–600, `tabular-nums`) for timestamps, code blocks, tags, and shortcuts.

## Motion Grammar
- Root wrapped in `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)`.
- Primary easing: exponential out `[0.22, 1, 0.36, 1]`.
- Signature mechanics: masked display line reveal, hairline rule draw, canvas `SignalGrid` cursor illumination, `useMotionTemplate` plate spotlight + corner brackets, circular `startViewTransition` theme wipe, `layoutId` tab indicators.
