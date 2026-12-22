import { filtersToParams } from "@/lib/catalog-query";
import type {
  CatalogFacets,
  CatalogFailure,
  CatalogIssue,
  CatalogNextPage,
  CatalogResult,
  DiscoveryFilters,
} from "@/lib/catalog-types";

// Browser side of the two read-only catalog handlers. Page one never comes
// from here: the /properties server render supplies it.

const FAILURES = new Set<CatalogFailure["error"]>([
  "invalid",
  "cursor",
  "rate_limited",
  "unavailable",
]);

async function get<T>(
  path: string,
  params: URLSearchParams,
  signal: AbortSignal,
): Promise<CatalogResult<T>> {
  let res: Response;
  try {
    res = await fetch(`${path}?${params}`, {
      signal,
      cache: "no-store",
      headers: { accept: "application/json" },
    });
  } catch (e) {
    if (signal.aborted) throw e;
    return { ok: false, error: "unavailable" };
  }
  const body: unknown = await res.json().catch(() => null);
  if (signal.aborted) throw signal.reason ?? new DOMException("Aborted", "AbortError");
  if (res.ok && body && typeof body === "object") return { ok: true, data: body as T };
  const error = (body as { error?: unknown } | null)?.error;
  if (typeof error === "string" && FAILURES.has(error as CatalogFailure["error"])) {
    if (error === "invalid") {
      const issues = (body as { issues?: unknown }).issues;
      return { ok: false, error, issues: Array.isArray(issues) ? (issues as CatalogIssue[]) : [] };
    }
    return { ok: false, error: error as "cursor" | "rate_limited" | "unavailable" };
  }
  return { ok: false, error: res.status === 429 ? "rate_limited" : "unavailable" };
}

/**
 * The next page after `cursor` for the same filters (use the page's `applied`).
 * Resolves with a result; rejects only when `signal` aborts.
 */
export function fetchNextPage(
  filters: DiscoveryFilters,
  cursor: string,
  signal: AbortSignal,
): Promise<CatalogResult<CatalogNextPage>> {
  const params = filtersToParams(filters);
  params.set("cursor", cursor);
  return get<CatalogNextPage>("/api/catalog/listings", params, signal);
}

/** Facet counts, total and bounds for draft filters (no cards). Rejects only when `signal` aborts. */
export function fetchFacets(
  filters: DiscoveryFilters,
  signal: AbortSignal,
): Promise<CatalogResult<CatalogFacets>> {
  return get<CatalogFacets>("/api/catalog/facets", filtersToParams(filters), signal);
}
