import { cacheLife, cacheTag } from "next/cache";
import { load } from "@/lib/api";

// The public catalog contract, mirrored from yofohomes-admin
// packages/shared/src/public.ts. Snapshots are frozen on publish and carry
// display labels; empty strings and nulls mean "not set".

export interface Photo {
  src: string;
  /** Small preview, "" when there is none. */
  thumb: string;
  alt: string;
  room: string | null;
  roomLabel: string;
  width: number | null;
  height: number | null;
}
export interface Amenity {
  code: string;
  label: string;
  category: string;
}
export type PlaceKind = "metro_station" | "tech_park" | "school" | "hospital" | "mall" | "airport";
export interface Place {
  kind: PlaceKind;
  kindLabel: string;
  name: string;
  distanceM: number;
}
export interface Locality {
  slug: string;
  name: string;
  city: string;
}
export interface Geo {
  lat: number;
  lng: number;
  mapUrl: string;
}
export interface Fact {
  label: string;
  value: string;
}
export interface SocietyLink {
  slug: string;
  name: string;
  tagline: string;
}

export interface Listing {
  slug: string;
  name: string;
  summary: string;
  description: string;
  shortDescription: string;
  badge: string;
  leaseType: string;
  leaseTypeLabel: string;
  locality: Locality | null;
  location: string;
  pincode: string;
  geo: Geo | null;
  building: { name: string; developer: string; yearBuilt: number | null; totalFloors: number | null } | null;
  cover: Photo | null;
  og: string;
  galleryPosition: string;
  gallery: Photo[];
  home: {
    type: string | null;
    typeLabel: string;
    config: string;
    bedrooms: number | null;
    bathrooms: number | null;
    balconies: number | null;
    furnishing: string | null;
    furnishingLabel: string;
    areaSqft: number | null;
    areaBasis: string | null;
    areaBasisLabel: string;
    floor: number | null;
    floorLabel: string;
    facing: string | null;
    facingLabel: string;
    parkingCar: number;
    parkingBike: number;
  };
  rent: {
    monthlyPaise: number;
    depositPaise: number;
    maintenancePaise: number;
    maintenanceIncluded: boolean;
    minLeaseMonths: number;
    maxLeaseMonths: number | null;
    lockInMonths: number;
    noticeDays: number;
  } | null;
  availability: { from: string | null; now: boolean; label: string };
  rules: {
    tenants: { code: string; label: string }[];
    maxOccupants: number | null;
    pets: string;
    petsLabel: string;
    smoking: boolean;
    nonVeg: boolean;
    note: string;
  };
  amenities: { home: Amenity[]; society: Amenity[] };
  /** Nearest first. */
  nearby: Place[];
  highlights: string[];
  tags: string[];
  facts: Fact[];
  publishedOn: string;
  /** The society page, while it is published. */
  society: SocietyLink | null;
}

/**
 * True for a snapshot in the current shape. One published before the catalog
 * contract changed lacks `home`; it stays hidden until it is republished.
 */
export const isCurrent = (l: unknown): l is Listing =>
  !!l && typeof (l as Listing).home === "object" && Array.isArray((l as Listing).gallery);

export async function getListings(): Promise<Listing[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("listings");
  return (await load<unknown[]>("/public/listings", [])).filter(isCurrent);
}

export async function getListing(slug: string): Promise<Listing | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("listings");
  const l = await load<unknown>(`/public/listings/${encodeURIComponent(slug)}`, null);
  return isCurrent(l) ? l : null;
}
