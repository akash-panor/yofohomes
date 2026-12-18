import { cacheLife, cacheTag } from "next/cache";
import { load } from "@/lib/api";
import { isCurrent, type Amenity, type Fact, type Geo, type Listing, type Locality, type Photo, type Place } from "@/lib/listings";

export interface HomesSummary {
  count: number;
  /** Lowest monthly rent of the published homes, null when there are none. */
  rentFromPaise: number | null;
  /** Such as ["2 BHK", "3 BHK"]. */
  configs: string[];
}

export interface Society {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  badge: string;
  locality: Locality;
  location: string;
  pincode: string;
  geo: Geo | null;
  cover: Photo | null;
  og: string;
  galleryPosition: string;
  gallery: Photo[];
  facts: {
    developer: string;
    yearBuilt: number | null;
    totalFloors: number | null;
    towers: number | null;
    totalHomes: number | null;
    landAreaAcres: number | null;
  };
  amenities: Amenity[];
  nearby: Place[];
  highlights: string[];
  tags: string[];
  extraFacts: Fact[];
  publishedOn: string;
  homes: HomesSummary;
}

export type SocietyPage = Society & { listings: Listing[] };

export async function getSocieties(): Promise<Society[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("societies");
  return load<Society[]>("/public/societies", []);
}

export async function getSociety(slug: string): Promise<SocietyPage | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("societies");
  cacheTag("listings");
  const s = await load<SocietyPage | null>(`/public/societies/${encodeURIComponent(slug)}`, null);
  return s && { ...s, listings: s.listings.filter(isCurrent) };
}
