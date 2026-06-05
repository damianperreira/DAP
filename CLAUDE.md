# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A single-page personal/marketing site branded "ZenRider" (for Damian Perreira), built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS. It is a fully static site — there is no backend; the contact form posts directly to Formspree (`https://formspree.io/f/xvgaeapy`).

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (static export → ./out because of output: 'export')
npm run lint     # ESLint (next lint)
npm run deploy   # next build && gh-pages -d out  → publishes ./out to the gh-pages branch
npm run start    # next start (note: not meaningful with output: 'export')
```

There is no test suite.

## Architecture

- **Static export.** `next.config.js` sets `output: 'export'` and `images.unoptimized: true`. The build emits a static site to `./out`. There are no server components doing data fetching, no API routes, and `next start` is effectively unused — hosting is GitHub Pages.
- **App Router, single page.** All UI lives in `src/app/page.tsx` (one client component, `"use client"`) composed of `src/components/Navigation.tsx` and `src/components/Footer.tsx`. `src/app/layout.tsx` sets global metadata and the Inter font. Sections (hero, "solutions", contact) are inline in `page.tsx`.
- **Path alias.** `@/*` maps to `./src/*` (see `tsconfig.json`).
- **Styling.** Tailwind via `src/app/globals.css`. The custom `primary-*` color palette (a teal→burgundy ramp) is the active theme and is used throughout the components.

## Styling / Tailwind

Tailwind **v3** (`tailwindcss` 3.4.x) with the standard toolchain: `postcss.config.js` uses `{ tailwindcss, autoprefixer }`, and `tailwind.config.js` holds the active `primary-*` color palette (a teal→burgundy ramp) plus the `content` globs (`./src/components/**`, `./src/app/**`). `src/app/globals.css` uses the `@tailwind base/components/utilities` directives. Edit `tailwind.config.js` for theme changes.

## Other duplicate/conflicting config files

When changing config, edit the correct one:

- `next.config.js` **(active)** holds the `output: 'export'` / `unoptimized` config. `next.config.ts` is an empty stub.
- `.eslintrc.json` and `eslint.config.mjs` both exist (legacy + flat config).

## Node version / the `localStorage` 500 error

`npm run dev` must run with `NODE_OPTIONS=--no-experimental-webstorage` (already wired into the `dev` and `start` scripts). On Node 24+/25, Node exposes a `localStorage` global on the server by default, but it is a broken stub unless launched with a valid `--localstorage-file` path. Next.js 15 feature-detects `typeof localStorage !== 'undefined'`, finds the stub, calls `.getItem`, and throws `TypeError: localStorage.getItem is not a function` → a black "500 Internal Server Error" page in the browser. The flag forces `localStorage` back to `undefined` (correct server behavior). The cleaner long-term fix is to run a stable LTS Node (20 or 22) instead of the Current release. If you ever see that 500, this is the cause — not the app code or Tailwind.

## Leftover / non-source directories (do not treat as source)

- `damian-perreira-site/` — an orphaned duplicate Next.js scaffold (`src/app/...`). Not part of the active app.
- `docs/` — a previously exported static build (contains `index.html`, `_next/`, large `hero-bg*.jpeg`). Not source.
- Root-level `index.html`, `404.html`, `hello.html`, `hello.md` — stray files; `index.html`/`404.html` redirect to `/DAP/` (an earlier GitHub Pages base path).
- `.next/` is committed in the working tree despite being in `.gitignore`.

## Assets

- `public/hero-bg.jpeg` is the hero background (referenced as `/hero-bg.jpeg` in `page.tsx`). Note it is ~2.2 MB.
- `Navigation.tsx` loads a Strava badge image from a remote URL (`badges.strava.com`); with `images.unoptimized: true` this is served as-is.
