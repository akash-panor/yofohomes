# Public property discovery

## Approved architecture

Implement in the YoFo Homes website only. Keep yofohomes-admin read-only.
No new dependencies, persistent storage, cookies or analytics.

- Server-render `/properties` from the URL with App Router navigations.
  Rely on Next Activity for restoration and verify it in a browser.
- The approved exception to AGENTS.md rule 10 covers only the two fixed
  read-only catalog handlers for previews and continuation pages.

## Implementation defaults

- Open listings from the main Properties link. Keep Societies at
  `/#properties` with its area guide and preserve old listings links.
- Enforce Bengaluru. Check for homes without locality before rollout.
  Such homes will be excluded by the API city filter.
- Use no-store for live inventory and neutral wording on legacy pages.
  Flag outstanding availability parity and edge protections before release.
  Deployment and admin changes are outside this task.

## Evidence and constraints

Admin reference is merged develop e66d848 (PR #48). Read
`docs/api/public-catalog.md`, `docs/api/public-listings.md` and
`docs/plans/public-listing-discovery-final.md` there. Resolve differences
using `packages/shared/src/{public,search}.ts` and
`apps/api/src/listings/{catalog.controller,catalog.service,discovery}.ts`.

Today `src/app/page.tsx` ships full listing and society arrays to SiteShell.
The server snapshot is Owners. Hash views derive locality names and filter
locally. Legacy reads revalidate after 300 seconds and can return cached
empty fallbacks on failure. Discovery needs distinct errors and live reads.
Both discovery endpoints read full inventory and live blocks per request.
Smaller pages reduce transfer size but increase reads over a full scroll.

## Route and rendering

- Add `src/app/properties/page.tsx` alongside `[id]`. Use the existing
  header, footer, callback and catalog styling. Put request-time search
  parameters and uncached reads inside Suspense with a results skeleton
  under Next 16 Cache Components. Render the first 20 cards, metadata and
  real detail links on the server. Hydrate with that same payload once.
- Remove getListings from the homepage and SiteShell props. Keep societies,
  their locality tabs and area guide in `components/properties.tsx`.
  Update header, footer, SiteShell, PropertyChrome and callback back links.
  Use real links between views. Translate old `/#listings` via client
  replace on initial load and hash navigation. Servers never receive hashes.
- Reuse ListingCard in `components/catalog-cards.tsx` with a narrow prop
  supporting discovery photoCount and legacy gallery.length. Preserve cover,
  amenities, WhatsApp and detail URLs. Scope new CSS to discovery. Verify
  appended cards become visible with useReveal and cap stagger delays.
- Give the base page its own canonical, title and description. Index the
  base page. Mark search, filter and invalid variants noindex, follow.
  Explicitly clear the inherited homepage canonical on those variants.
  Derive metadata from page parameters without a second inventory read.
  Add the base to `app/sitemap.ts`. Retain legacy getListings for all
  published detail URLs and generateStaticParams.
  Later pages rely on the sitemap for discovery beyond server-rendered
  links. Keep cursors out of indexable URLs.

## Transport and contract

Use a server-only catalog client for both SSR and the handlers. Share base
URL resolution and apiAuthHeaders with `src/lib/api.ts`. Keep legacy load
fallbacks and slug redirects isolated. SSR calls Cloud Run directly.
Use the Node runtime, fail closed on missing production auth, disallow
upstream redirects for discovery, bound fetch time and send no browser
headers upstream. Return only public data and safe errors.

The handlers in `src/app/api/catalog/{listings,facets}/route.ts` map
only to the matching `/public/catalog/*` GET paths. Server Actions would
reduce transport boilerplate and retain typed calls. The installed Next
guide `01-getting-started/07-mutating-data.md` documents sequential client
dispatch. GET handlers allow independent cancellation and path-based
controls. Validate all browser input.

Mirror public DTOs locally in `src/lib/catalog-types.ts` using existing
listing field types. Avoid importing sibling workspace code or its Zod
runtime. Keep a shared URL codec in `src/lib/catalog-query.ts`. Check
representative first-page, continuation and facet fixtures for drift.
Validate response shape before treating data as successful.

- Use one serializer and allowlist. Drop unrelated page parameters like
  utm_source. Reject unknown handler keys and repeated discovery keys before
  flattening. Never pass raw query strings upstream. Enforce Bengaluru on
  all reads, omit it from share URLs and reject conflicting cities.
  Scope displayed localities to Bengaluru. Dropping city would include
  every city and change counts and price bounds.
- Forward q, locality, bhk, floor, rentMin, rentMax, depositMax and
  availability. Omit unset controls. Serialize lists once as CSV. For
  progressive GET submission use a distinct form field for repeated
  checkbox values and convert to CSV server-side. Reject ambiguous mixes.
  Preserve explicit zeros. Convert whole-rupee form inputs to paise once.
  Use distinct rupee field names for native submissions to avoid confusing
  them with paise in shared links. Preserve exact paise in untouched URLs.
- Enforce UI constraints like single BHK and a single availability window.
  Let the API validate ranges, slugs, token limits, CSV and cursor contents
  before inventory reads. Surface safe 400 field issues with a reset link.
  Never drop invalid filters to produce broader results.
- Reserve cursor for the listings handler and require it there. Page one
  always comes from the server page. Use the API default of 20 throughout,
  with no public limit override. Facets accept only discovery filters.

## Interaction and request lifecycle

The URL owns committed filters and search. Use a GET form with a visible
submit path and router.push transitions for enhanced interactions. Every
committed change renders page one and facets together on the server.
Do not request the same data again on hydration. Key the client results
by normalized applied query. Keep only appended pages and pagination
status there. Reset the tail if a fresh first page changes its boundary.
Keep filter focus stable across navigations.

- Start with a sticky sidebar from 1020px and a sheet below. Verify card
  widths, image sizes and overflow near the breakpoint. Auto-apply discrete
  choices after a short burst delay (start at 300 ms). Accumulate rapid
  toggles against the latest pending selection so a slow navigation cannot
  lose a click. Cancel pending timers on navigation away or Back. Batch
  submit with outstanding changes. Commit prices on submit. Skip sliders.
- Show inclusive monthly rent excluding maintenance and maximum deposit.
  Use city-specific API bounds as hints, never as implicit filters.
  Handle null bounds. Use API labels and counts for availability, BHK
  (including 1 RK), locality and exact unit floors including ground and
  basement. Collapse the multi-floor group initially. Keep selected values
  removable even when absent from options, using applied slugs as fallback.
- Keep filters prominent. Submit search by Enter or button. Clearing an
  applied search keeps filters. Filter changes retain committed search.
  Provide individual removable chips and Clear all including search,
  retaining the city lock. Use API counts directly, never sum options.
  Suggest society, locality and BHK in search and zero-result copy.
  Search returns properties. Furnishing and amenities are not searchable.
- Mobile opens a labelled modal sheet seeded from committed results.
  Reset affects draft filters only. Debounce valid changes about 350 ms
  and fetch facets only. Reuse current metadata for unchanged drafts.
  Show a pending state instead of a stale count. Allow zero-result recovery
  and preview retry. If preview fails, allow Apply without a count.
  Apply cancels preview and requests page one once. Its result supersedes
  preview counts. Cancel, Escape and dismissal discard drafts. Contain
  focus, restore it on close and preserve keyboard access to actions.
- Let the router manage superseded navigations. For preview and append
  fetches abort on cleanup, including Activity hide, and check request
  identity before updating state. A keyed remount alone cannot protect
  successive previews in the same sheet. Pause appends during edits and
  transitions. Cancellation may leave the upstream transaction running.
- Page one supplies items, nextCursor, total, filters and applied. Use
  applied for subsequent requests. Append only items and nextCursor from
  later pages. Allow one request per active cursor, deduplicate by slug,
  preserve order and stop at null even if total has changed. Guard against
  repeated cursors. Restart once on a cursor-specific 400. Never loop.
- Use an IntersectionObserver sentinel plus a keyboard-accessible Load more
  button. Keep footer reachable, announce updates politely and avoid focus
  jumps. Distinguish initial loading, updating, empty, failure and end.
  Preserve cards on append failure with manual retry. Never present old
  cards as matching a failed new query.

## Navigation, freshness and operational limits

Use App Router history and Next 16.4.6 Activity preservation. No custom
snapshot store, popstate listener or native pushState. Test list → detail →
Back with appended pages, focus and window scroll. Up to three routes can
be retained. Accept page one after eviction or reload. Distinguish browser
Back from a direct detail page's generic /properties link. Verify the
explicit return control too. Only add a targeted fallback if tests show
a gap. Restoring a preserved tree can show older availability.

Before launch verify edge rate limits for /properties including RSC requests
and both handlers. Confirm deployment access, actual rules and thresholds
against measured traffic. Handle 429 with retry guidance. Limit speculative
prefetch and avoid generic request pooling. Each upstream request reads
the published snapshots and blocks in a repeatable-read transaction with
a 30-second timeout. A superseded navigation can still consume capacity.

Start with no-store for inventory and retain the server token cache.
Handler-only CDN caching misses page-one traffic and can make previews
disagree with fresh results. Measure repeated identical queries and
acceptable staleness before adopting a shared TTL. Use existing deployment
metrics and admin timings if available, without adding analytics or logging
raw search terms, credentials or cursors. Compare reads and latency for
desktop bursts, previews and a full scroll. Verify deployment capabilities
and API logging separately. Avoid assuming production inventory size.

Legacy details use publish-date availability. Society summaries and cards
can include indefinitely blocked homes. Legacy society links follow the
current building while discovery uses the published building. Preserve
published URLs. Suppress snapshot availability claims
on details and society cards, label counts as published listings and offer
availability confirmation by enquiry. Audit society headings, guide copy
and metadata. No exact slug or society filter exists for reconciliation.
Do not infer availability from text search or crawl the catalog per detail.

## Delivery and verification

1. Build transport and codec. Test invalid queries, duplicate keys, city
   bypass, zero values, money conversion, auth failure and safe errors.
2. Add SSR route, reuse cards and migrate navigation. Inspect initial HTML,
   hydration request counts, old hashes, metadata, sitemap and detail links.
3. Verify GET fallback without JavaScript and fast toggles under latency.
   Add filters, search and mobile previews. Test rapid edits, stale
   responses, zero counts, removed options, keyboard and focus behaviour.
4. Add infinite scroll. Use fixtures exceeding 40 homes.
   Verify Activity restoration. Test repeated observer triggers, changed
   inventory, invalid cursors, partial failures, Back/Forward and reload.
5. Apply neutral legacy messaging. Run pnpm check and production browser
   checks on port 3111 across desktop and mobile. Compare existing cards
   with the live site. Verify request budgets and absence of credentials
   in browser traffic. Stop the server. Flag any shared preview stylesheet
   changes for separate admin sync. Do not run that write here.
