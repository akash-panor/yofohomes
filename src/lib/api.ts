import { cacheLife } from "next/cache";
import { apiAuthHeaders } from "@/lib/api-auth";

// Server-only. Reads the admin API's public catalog (LISTINGS_API_URL). Every
// caller is a "use cache" function, so a failure is cached briefly and the
// page still prerenders with empty data instead of erroring.

/** The admin API origin without a trailing slash; undefined when LISTINGS_API_URL is unset. */
export const apiBase = () => process.env.LISTINGS_API_URL?.replace(/\/+$/, "");

const retrySoon = () => cacheLife({ stale: 60, revalidate: 30, expire: 300 });

export async function load<T>(path: string, empty: T): Promise<T> {
  const api = apiBase();
  if (!api) {
    console.error("LISTINGS_API_URL is not set");
    retrySoon();
    return empty;
  }
  try {
    // fetch follows redirects: a retired slug resolves to the current page,
    // and the page redirects to the slug in the data.
    const res = await fetch(`${api}${path}`, { headers: await apiAuthHeaders(api) });
    if (res.status === 404) return empty;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (e) {
    console.error(`Catalog fetch failed for ${path}:`, e);
    retrySoon();
    return empty;
  }
}
