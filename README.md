# YoFo Homes web

Marketing site for [YoFo Homes](https://www.yofohomes.com). Private repo, internal use.

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · plain CSS (no Tailwind) · pnpm · deployed on Vercel.

## Quick start

```bash
nvm use                 # Node 22, see .nvmrc
pnpm install
cp .env.example .env.local
pnpm dev                # http://localhost:3000
```

| Command          | Purpose                                                     |
| ---------------- | ----------------------------------------------------------- |
| `pnpm dev`       | Dev server                                                  |
| `pnpm build`     | Production build                                            |
| `pnpm start`     | Serve the production build                                  |
| `pnpm lint`      | ESLint (`next/core-web-vitals` + TS + React Compiler rules) |
| `pnpm typecheck` | `tsc --noEmit`                                              |
| `pnpm format`    | Prettier                                                    |
| `pnpm check`     | lint + typecheck + build, the same gate CI runs             |

Next 16 differs from older versions. Before touching framework APIs, read the docs shipped in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## How the site is built

This is a port of an existing Vite + React SPA. The goal was a pixel-identical result (DOM and screenshots matched the original on all views), so some choices look odd on purpose:

- **One route (`/`).** The "pages" are views inside one client shell, not routes. `src/components/site-shell.tsx` holds `tab` (`owners` | `tenants` | `bhumepay`) and a `properties` flag in state, swaps the sections, updates `document.title` and scrolls to top. Nav items are buttons, not links, so there are no per-view URLs or per-view metadata. If you need SEO or deep links per view, that means real routes and is a deliberate refactor.
- **`src/app/globals.css` is the original compiled stylesheet** (classes prefixed `v2-`, plus `rv`, `est-*`, etc.). Components rely on its exact class names and DOM structure. Edit it by hand only for real style changes. It is excluded from Prettier.
- **Plain `<img>`, not `next/image`**, for the same reason (the CSS targets the original markup) and because images are pre-optimized (below). The `no-img-element` lint warnings are expected.
- **Reveal-on-scroll** is the `rv` class plus `useReveal()` (`src/lib/hooks.ts`). Call it with the deps that change what is rendered so new elements get observed.

### Layout

```
src/
  app/              layout.tsx (metadata, JSON-LD, font preload), page.tsx, robots.ts,
                    sitemap.ts, icon.svg, not-found/error/global-error, api/geo/route.ts
  components/       one file per section; site-shell.tsx composes them
  lib/
    site.ts         constants: SITE_URL, BHUME_URL, SUPPORT_EMAIL, WHATSAPP_*
    hooks.ts        useReveal, useTween, scrollToId
    format.ts       formatINR (Indian digit grouping)
    content.ts      shared copy/data used by more than one component
public/
  media/            site imagery;  media/properties/  listing photos
  fonts/            self-hosted woff2 (declared in globals.css)
scripts/            optimize-image.sh
```

Components that need hooks or handlers are `"use client"`; static ones (e.g. `problem.tsx`, `owner-extras.tsx`) are server components. The default view still server-renders, so the Owners page is in the initial HTML.

### Things that will bite you

- **Cache Components is on** (`cacheComponents`, `partialPrefetching` in `next.config.ts`). Reading time or randomness during prerender fails the build ("unstable value `new Date()`"). Pattern used here: server snapshot is fixed, client corrects after hydration (`useSyncExternalStore` for the footer year, an effect for the enquiry clock).
- **React Compiler lint rules** flag `setState` inside effects. Existing cases are intentional (reset on tab change, client-only clock) and carry a one-line `eslint-disable` with the reason. Don't add new ones without the same.
- **Static assets are cached immutable for a year** (`/media/*`, `/fonts/*`). When you change an image, use a new filename; overwriting the same name will not reach returning visitors. (The listing photos are the exception you will hit first, see below.)
- **No CSP header yet.** Next injects inline scripts, so a CSP needs a nonce setup. Security headers that are set are in `next.config.ts`.

## Common changes

**Contact details / links**: edit `src/lib/site.ts`. `BHUME_URL` is currently a `kimi.page` placeholder, replace it with the real BHuME Pay URL. `WHATSAPP_NUMBER` also feeds the JSON-LD telephone in `layout.tsx`.

**Societies (existing cards) and Properties (rental listings)**: both live in `src/components/properties.tsx`.

- Societies: `communities` array. Area guides for the map panel: `areaGuides`.
- Listings: `listings` array. Add an object with `name`, `area`, `location`, `img`, `tags` (and optional `mapUrl`). The location filter is derived from `area`. Card shape and CSS are shared with Societies.
- Photos: put them through `scripts/optimize-image.sh` (ImageMagick required):

  ```bash
  scripts/optimize-image.sh ~/Downloads/photo.jpg my-listing   # -> public/media/properties/my-listing.jpg, 1200px, q82
  ```

  Card images are wide and short (~1.85:1) and crop to the centre, so portrait photos lose top and bottom. Preview the crop before choosing a cover. Because of the immutable cache, prefer a new filename (and update `img`) over overwriting an existing one in production.

**Copy**: text is inline in each component, except data shared across components in `src/lib/content.ts`.

**Visitor city in the enquiry banner**: `src/app/api/geo/route.ts` returns `{ city }` from Vercel's `x-vercel-ip-city` header. Outside Vercel it returns `{}` and the UI keeps its default ("Bengaluru"). It replaced a browser call to `ipwho.is`.

## Configuration

`.env.local` (see `.env.example`):

| Variable               | Use                                                                              |
| ---------------------- | -------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, robots. Default `https://www.yofohomes.com` |

No database, no auth, no server state. "Request callback" and enquiry buttons open WhatsApp (`wa.me`) or `mailto:`; nothing is stored.

## CI and deploy

- `.github/workflows/ci.yml`: frozen-lockfile install, lint, typecheck, build, on pushes to `main` and PRs. Run `pnpm check` locally before pushing.
- Deploy: Vercel project connected to this repo, default Next.js settings. Set `NEXT_PUBLIC_SITE_URL` if the domain differs.

## Known gaps

- Single URL, no per-view routes or metadata (see above).
- No CSP.
- BHuME Pay link is a placeholder.
- Listing cards show one cover photo each; there is no gallery.
