# Awesome Workshops – Agent Instructions

## Brief

Next.js 15 + React 19 app listing workshops; clicking opens a slide presentation rendered from markdown with interactive code (JS in Web Worker, Python in Pyodide), embeds, and transitions.

## Stack

- Next.js 15 (App Router, RSC), TypeScript 5, Tailwind 4, ESLint 9
- streamdown for markdown → slides; Framer Motion for transitions

## Architecture

- Content at `workshops/<id>/README.md`; parse on server in `src/lib/workshops.ts` (`server-only`).
- `/api/workshops` route handlers return lists/content; clients fetch JSON.
- `PresentationViewer` splits slides on `---` (fallback H1/H2) and renders with `streamdown`.

## Standards

- Prefer server components; use `"use client"` only when needed.
- Validate with `zod`; respond with `NextResponse.json`.
- Sandboxed execution only; never `eval` on main thread.

See `.cursor/rules` for scoped guidance.
