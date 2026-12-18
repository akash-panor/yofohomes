import { cacheLife, cacheTag } from "next/cache";

export interface Listing {
  slug: string;
  name: string;
  area: string;
  location: string;
  img: string;
  og?: string;
  tags: string[];
  badge?: string;
  mapUrl?: string;
  summary: string;
  shortDescription?: string;
  galleryPosition?: string;
  highlights: string[];
  facts: { label: string; value: string }[];
  gallery: { src: string; alt: string }[];
}

const API = () => process.env.LISTINGS_API_URL?.replace(/\/$/, "");

async function load<T>(path: string, empty: T): Promise<T> {
  const base = API();
  if (!base) {
    console.error("LISTINGS_API_URL is not set");
    cacheLife({ stale: 60, revalidate: 30, expire: 300 }); // retry soon, but stay prerenderable
    return empty;
  }
  try {
    // fetch follows redirects, so retired slugs resolve to the current listing.
    const res = await fetch(`${base}${path}`);
    if (res.status === 404) return empty;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (e) {
    console.error(`Listings fetch failed for ${path}:`, e);
    cacheLife({ stale: 60, revalidate: 30, expire: 300 }); // retry soon, but stay prerenderable
    return empty;
  }
}

export async function getListings(): Promise<Listing[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("listings");
  return load<Listing[]>("/public/listings", []);
}

export async function getListing(slug: string): Promise<Listing | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("listings");
  return load<Listing | null>(`/public/listings/${encodeURIComponent(slug)}`, null);
}
