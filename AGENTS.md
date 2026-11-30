# YoFo Homes web: agent guide

Private marketing site (Next.js 16, React 19, TypeScript, plain CSS, pnpm). Human-facing docs are in `README.md`; this file is the short rulebook for coding agents.

## Commands

- `pnpm dev` / `pnpm build` / `pnpm start`
- `pnpm check` = lint + typecheck + build. Run it before saying work is done; CI runs the same.
- `pnpm format` (Prettier). Don't reformat files you aren't changing.

## What this project is

A pixel-faithful port of a Vite SPA. One route (`/`); the "pages" (owners / tenants / BHuME Pay / properties) are views in client state inside `src/components/site-shell.tsx`. Visual fidelity to the live site matters more than idiomatic refactors.

## Rules

1. **Do not edit `src/app/globals.css` casually.** It is the compiled original stylesheet; components depend on its exact class names (`v2-*`, `rv`, `est-*`, ...). Reuse existing classes for new UI. If a real style change is needed, make a minimal, targeted edit and say so.
2. **Keep DOM structure, class names and copy intact** when touching a component unless the task is to change them.
3. **Plain `<img>` is intentional** (CSS targets original markup; images are pre-optimized). Ignore `no-img-element` warnings; don't switch to `next/image` without checking the layout.
4. **Cache Components is on.** Never read `new Date()`, `Math.random()` or request data during prerender in a component. Use a fixed server snapshot and correct after hydration (`useSyncExternalStore`, or an effect). See `footer.tsx` and `enquiry.tsx`.
5. **No `setState` in effects** unless unavoidable; then add a one-line `eslint-disable-next-line react-hooks/set-state-in-effect -- <reason>`.
6. `"use client"` only on files that need hooks or handlers. Keep static sections as server components.
7. **Constants** (site URL, BHuME link, phone, email) live in `src/lib/site.ts`. Never hard-code them in components.
8. **Assets are cached immutable for a year** (`/media`, `/fonts`). Changed image = new filename. Run listing photos through `scripts/optimize-image.sh <src> <name>` (outputs `public/media/properties/<name>.jpg`). Card images crop to ~1.85:1 around the centre; check the crop.
9. **No new dependencies** for things the platform or existing code covers. Ask before adding one.
10. **No backend, no storage, no analytics, no cookies.** Enquiries only open WhatsApp or `mailto:`. Don't add tracking or third-party calls without being asked. The visitor city comes from `/api/geo` (Vercel header), not a client-side IP lookup.
11. Don't commit raw assets (`*.zip` is gitignored) or secrets. `.env.local` stays local; document new env vars in `.env.example` and the README.
12. Don't commit, push or deploy unless asked.

## Where things are

- Listings and societies: `src/components/properties.tsx` (`listings`, `communities`, `areaGuides`).
- Shared hooks: `src/lib/hooks.ts` (`useReveal`, `useTween`, `scrollToId`); money formatting: `src/lib/format.ts`.
- Headers, caching, Cache Components flags: `next.config.ts`.
- Metadata and JSON-LD: `src/app/layout.tsx`.

## Verifying UI changes

Type-checking doesn't prove the page looks right. For visible changes, run `pnpm build && pnpm start -p 3111`, open the affected view in a browser or headless Chrome, and compare with https://www.yofohomes.com where the change should match it. Stop any server you start.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
