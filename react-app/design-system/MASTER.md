# Design system — Cursor Computers Academy

The source of truth is `src/index.css` (tokens in `@theme`, shared classes in `@layer components`). This file explains the rules behind it. Reuse the classes below instead of writing one-off Tailwind for buttons and cards.

## Principles
- Calm, documentation-first. White surfaces, thin borders, almost no shadow.
- Blue is the action colour. Gold is a small accent only (top line of the footer, "Final Test" edge, footer icons, active TOC marker).
- No glass, glow, neon, gradients, decorative illustrations, hover lift, emoji, or arrows used as decoration.

## Colour
| Role | Value | Token |
|---|---|---|
| Primary | `#1769C2` | `brand-600` |
| Bright (links, focus) | `#2589E8` | `brand-500` |
| Deep navy (footer, CTA band) | `#124A91` / `#0b2e5c` | `brand-700` / `brand-900` |
| Gold accent | `#E5AD22` / `#F2C75C` | `gold-500` / `gold-400` |
| Page background | `#F7F9FC` | `canvas` |
| Text / secondary text | `#172033` / `#64748B` | `ink` / `muted` |
| Border / strong border | `#E3EAF3` / `#CBD5E3` | `line` / `line-strong` |

Dark mode overrides the same variables under `.dark`.

## Typography
System font stack (no web font to load). Page title 30–36px bold; section title 20px semibold; body 14–16px; eyebrow label 12px semibold uppercase, tracking .14em, blue. Use `font-bold` for titles and `font-semibold` for labels; avoid `font-extrabold`.

## Spacing, radius, shadow
- Page container: `max-w-[1200px]` (docs pages `1400px`), side padding `px-4 sm:px-6`.
- Radius: controls and small tiles 8px (`rounded-lg`); cards, panels, code blocks 12px (`rounded-xl`). No `rounded-2xl`.
- Shadow: cards use a hairline (`shadow-card`); only floating layers (dropdowns, search results, drawers) use `shadow-pop`.

## Components
- **Buttons:** `.btn` (40px) or `.btn .btn-sm` (32px) + one of `.btn-primary` (blue, white text), `.btn-secondary` (white, thin border), `.btn-text` (blue text only), `.btn-danger`. `.btn-icon` is a square icon button. `.btn-ghost-dark` is for dark code panels. Disabled states are built in. Focus ring comes from the global `:focus-visible` rule.
- **Cards:** `.card` (white, 1px border, 12px radius). Add `.card-link` for clickable cards (border turns blue on hover; no movement).
- **Subject card:** `components/SubjectCard.jsx`, used on Home, Notes, Programs and Quiz. Icon, name, count, 3-line description, and a text action pinned to the bottom so every card is the same height.
- **Navbar:** 64px, white, bottom border; active item has a 2px blue underline; Subjects dropdown is a 240px panel with `shadow-pop`.
- **Footer:** flat navy, 3px gold top line, four groups, compact "View on Google Maps" link beside the address.
- **Headings on pages:** `.eyebrow` → `.page-title` → `.page-lead`.

## Breakpoints
Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Subject cards: 1 column, 2 from `sm`, 4 from `lg`. Docs pages: sidebar from `lg`, right rail from `xl`.

## Checks before merging UI changes
Build passes; no horizontal overflow at 390 / 768 / 1280; light and dark both readable; every control reachable by keyboard with a visible focus ring.
