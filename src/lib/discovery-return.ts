// Remembers which discovery URL opened a property page, so the page's back
// control can step back through history (restoring the preserved results,
// filters and scroll) instead of pushing a fresh /properties. In memory only:
// a reload or a direct visit falls back to a plain link.

import { DISCOVERY_PATH } from "@/lib/catalog-query";

let last: { detail: string; from: string } | null = null;

/** Call when a result link to `detailPath` (such as /properties/lake-view) is followed. */
export function rememberDiscoveryReturn(detailPath: string): void {
  last = { detail: detailPath, from: window.location.pathname + window.location.search };
}

/** The discovery URL that opened `detailPath`, when the last followed result was this page. */
export function discoveryReturnFor(detailPath: string): string | null {
  return last?.detail === detailPath ? last.from : null;
}

/** Call on every route shown: once the visitor leaves the discovery → detail pair, Back would no longer land on discovery. */
export function keepDiscoveryReturn(path: string): void {
  if (last && path !== last.detail && path !== DISCOVERY_PATH) last = null;
}
