import "server-only";
import { apiBase } from "@/lib/api";
import { apiAuthHeaders, authMode } from "@/lib/api-auth";
import { apiParams } from "@/lib/catalog-query";
import type {
  CatalogFacets,
  CatalogFailure,
  CatalogFirstPage,
  CatalogIssue,
  CatalogNextPage,
  CatalogResult,
  DiscoveryFilters,
} from "@/lib/catalog-types";

// Server-only client for the admin API's discovery routes, used by the
// /properties render and the two catalog handlers. Live inventory: never
// cached, never redirected, bounded in time, fail closed.
//
// - Fixed upstream paths; the query comes only from apiParams (city locked).
// - Only `accept` and the auth header go upstream, no browser headers.
// - Missing LISTINGS_API_URL, missing production auth (auth mode "none" while
//   running on Vercel), a network error, a timeout, an upstream 5xx, a
//   redirect or an unexpected response shape are all `unavailable`. Empty
//   results are never a fallback.
// - Logs carry the route and the status or kind only: no query values,
//   search text, cursors, tokens, URLs or upstream bodies, and none of that is
//   returned to the caller.

const TIMEOUT_MS = 10_000;
const MAX_ISSUES = 10;
const MAX_MESSAGE = 200;

type Route = "listings" | "facets";
type Kind = "config" | "auth" | "network" | "timeout" | "status" | "shape" | "redirect";

const unavailable = { ok: false, error: "unavailable" } as const;

function fail(route: Route, kind: Kind, status?: number) {
  console.error(`catalog ${route}: ${kind}${status ? ` ${status}` : ""}`);
  return unavailable;
}

const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const isArr = (v: unknown): v is unknown[] => Array.isArray(v);
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const objOrNull = (v: unknown) => v === null || isObj(v);
const optional = (v: unknown, test: (v: unknown) => boolean) => v === undefined || test(v);
const arrOf = (test: (v: unknown) => boolean) => (v: unknown) => isArr(v) && v.every(test);
const isStr = (v: unknown) => typeof v === "string";

// `applied` drives every later request (chips, cursors, previews): a drifted
// shape here would silently widen the committed filters, so check its types.
function validApplied(a: unknown): boolean {
  return (
    isObj(a) &&
    optional(a.q, isStr) &&
    optional(a.locality, arrOf(isStr)) &&
    optional(a.bhk, arrOf(isNum)) &&
    optional(a.floor, arrOf(isNum)) &&
    optional(a.rentMin, isNum) &&
    optional(a.rentMax, isNum) &&
    optional(a.depositMax, isNum) &&
    optional(a.availability, isStr)
  );
}

function validCard(c: unknown): boolean {
  return (
    isObj(c) &&
    typeof c.slug === "string" &&
    c.slug !== "" &&
    typeof c.name === "string" &&
    isObj(c.home) &&
    isObj(c.availability) &&
    typeof c.availability.label === "string" &&
    isNum(c.photoCount) &&
    isObj(c.amenities) &&
    isArr(c.amenities.home) &&
    isArr(c.amenities.society) &&
    (c.cover === null || (isObj(c.cover) && typeof c.cover.src === "string")) &&
    objOrNull(c.locality) &&
    (c.rent === null || (isObj(c.rent) && isNum(c.rent.monthlyPaise))) &&
    objOrNull(c.society) &&
    objOrNull(c.building)
  );
}

function validFacets(b: Record<string, unknown>): boolean {
  const f = b.filters;
  return (
    isNum(b.total) &&
    isObj(f) &&
    isArr(f.cities) &&
    isArr(f.localities) &&
    isArr(f.bhk) &&
    isArr(f.floor) &&
    isArr(f.availability) &&
    objOrNull(f.rent) &&
    objOrNull(f.deposit) &&
    validApplied(b.applied)
  );
}

function validPage(b: Record<string, unknown>): boolean {
  return (
    isArr(b.items) &&
    b.items.every(validCard) &&
    (b.nextCursor === null || typeof b.nextCursor === "string")
  );
}

/** Safe visitor-facing issues from an upstream problem+json body; null when it names the cursor. */
function issuesOf(body: unknown): CatalogIssue[] | null {
  const raw = isObj(body) && isArr(body.issues) ? body.issues : [];
  const issues: CatalogIssue[] = [];
  for (const i of raw) {
    if (!isObj(i)) continue;
    const path = isArr(i.path) ? i.path : [];
    if (path[0] === "cursor") return null;
    if (issues.length < MAX_ISSUES && typeof i.message === "string")
      issues.push({ field: String(path[0] ?? ""), message: i.message.slice(0, MAX_MESSAGE) });
  }
  return issues.length ? issues : [{ field: "", message: "This search is not valid" }];
}

async function read(
  route: Route,
  path: "/public/catalog/listings" | "/public/catalog/facets",
  params: URLSearchParams,
  signal: AbortSignal | undefined,
  accept: (body: Record<string, unknown>) => boolean,
): Promise<CatalogResult<Record<string, unknown>>> {
  const api = apiBase();
  if (!api) return fail(route, "config");

  // Production must be authenticated: the API is private on Cloud Run.
  if (process.env.VERCEL && authMode() === "none") return fail(route, "auth");
  let headers: Record<string, string>;
  try {
    // The token exchange is bounded by its own timeouts in api-auth.ts.
    headers = { accept: "application/json", ...(await apiAuthHeaders(api)) };
  } catch {
    return fail(route, "auth");
  }
  if (signal?.aborted) return unavailable;

  let res: Response;
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  try {
    res = await fetch(`${api}${path}?${params}`, {
      headers,
      cache: "no-store",
      redirect: "manual",
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
  } catch {
    // The visitor moved on (a newer preview or query): routine, not an outage.
    if (signal?.aborted) return unavailable;
    return fail(route, timeout.aborted ? "timeout" : "network");
  }

  if (res.status >= 300 && res.status < 400) return fail(route, "redirect", res.status);
  if (res.status === 429) {
    console.warn(`catalog ${route}: rate limited`);
    return { ok: false, error: "rate_limited" };
  }
  let body: unknown;
  try {
    body = await res.json();
  } catch {
    body = undefined;
  }
  if (res.status === 400) {
    const issues = issuesOf(body);
    console.warn(`catalog ${route}: rejected 400${issues ? "" : " (cursor)"}`);
    return issues ? { ok: false, error: "invalid", issues } : { ok: false, error: "cursor" };
  }
  if (res.status !== 200) return fail(route, "status", res.status);
  if (!isObj(body) || !accept(body)) return fail(route, "shape");
  return { ok: true, data: body };
}

/** Page one for the filters: items, nextCursor, total, filters and applied. */
export async function getFirstPage(
  filters: DiscoveryFilters,
  signal?: AbortSignal,
): Promise<CatalogResult<CatalogFirstPage>> {
  const r = await read(
    "listings",
    "/public/catalog/listings",
    apiParams(filters),
    signal,
    (b) => validPage(b) && validFacets(b),
  );
  if (!r.ok) return r;
  const b = r.data as unknown as CatalogFirstPage;
  return {
    ok: true,
    data: {
      items: b.items,
      nextCursor: b.nextCursor,
      total: b.total,
      filters: b.filters,
      applied: b.applied,
    },
  };
}

/** The page after `cursor`, for the `applied` filters of page one: items and nextCursor only. */
export async function getNextPage(
  filters: DiscoveryFilters,
  cursor: string,
  signal?: AbortSignal,
): Promise<CatalogResult<CatalogNextPage>> {
  const r = await read(
    "listings",
    "/public/catalog/listings",
    apiParams(filters, cursor),
    signal,
    validPage,
  );
  if (!r.ok) return r;
  const b = r.data as unknown as CatalogNextPage;
  return { ok: true, data: { items: b.items, nextCursor: b.nextCursor } };
}

/** Total, option counts and bounds for the filters, without cards. */
export async function getFacets(
  filters: DiscoveryFilters,
  signal?: AbortSignal,
): Promise<CatalogResult<CatalogFacets>> {
  const r = await read("facets", "/public/catalog/facets", apiParams(filters), signal, validFacets);
  if (!r.ok) return r;
  const b = r.data as unknown as CatalogFacets;
  return { ok: true, data: { total: b.total, filters: b.filters, applied: b.applied } };
}

const HEADERS = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
const STATUS = { invalid: 400, cursor: 400, rate_limited: 429, unavailable: 503 } as const;

/** The handlers' JSON response: the data itself, or a CatalogFailure body with its status. */
export function catalogResponse(result: CatalogResult<unknown>): Response {
  if (result.ok) return Response.json(result.data, { headers: HEADERS });
  const failure: CatalogFailure =
    result.error === "invalid"
      ? { error: "invalid", issues: result.issues }
      : { error: result.error };
  const headers: Record<string, string> = { ...HEADERS };
  if (result.error === "rate_limited") headers["Retry-After"] = "10";
  return Response.json(failure, { status: STATUS[result.error], headers });
}
