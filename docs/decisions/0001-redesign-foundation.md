# 0001: Redesign foundation

Date: 2026-12-01
Status: Accepted

## Context
The old site shipped a precompiled Tailwind stylesheet plus a separate `brand.css`, used many popups instead of pages, and forced a 3.5 second loading screen.

## Decision
- Use Tailwind v4 properly (`@import "tailwindcss"`) with brand tokens defined once in `src/index.css`.
- Every section of the site becomes a real page with its own URL (better for sharing and search).
- Keep a single source for contact details in `src/lib/site.ts`.
- Build the redesign on the `redesign` branch and merge to `main` only after team approval, because each production deploy uses Netlify credits.

## Consequences
Old components in `src/components/sections` stay until their page is rebuilt, then they are deleted.
