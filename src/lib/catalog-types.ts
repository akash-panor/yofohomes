import type { Amenity, Listing, Locality, Photo, SocietyLink } from "@/lib/listings";

// The discovery contract (GET /public/catalog/listings and /public/catalog/facets),
// mirrored from yofohomes-admin packages/shared/src/public.ts. Types only: the API
// owns matching, availability, counts, bounds and cursor validation.

export const AVAILABILITY_WINDOWS = ["now", "15d", "30d"] as const;
export type AvailabilityWindow = (typeof AVAILABILITY_WINDOWS)[number];

/** The API's normalized query, as `applied` echoes it. Money in paise. */
export interface DiscoveryQuery {
  q?: string;
  city?: string;
  locality?: string[];
  /** Bedrooms, 0 = 1 RK. */
  bhk?: number[];
  /** 0 = ground, negative = basement. */
  floor?: number[];
  rentMin?: number;
  rentMax?: number;
  depositMax?: number;
  availability?: AvailabilityWindow;
}

export interface FacetOption<T> {
  value: T;
  label: string;
  count: number;
}
export interface CatalogLocalityOption {
  slug: string;
  name: string;
  city: string;
  count: number;
}
export interface CatalogFilters {
  cities: FacetOption<string>[];
  localities: CatalogLocalityOption[];
  bhk: FacetOption<number>[];
  floor: FacetOption<number>[];
  availability: FacetOption<AvailabilityWindow>[];
  rent: { minPaise: number; maxPaise: number } | null;
  deposit: { maxPaise: number } | null;
}

/** A discovery result card: snapshot fields, availability computed live by the API. */
export interface ListingCardData {
  slug: string;
  name: string;
  badge: string;
  cover: Photo | null;
  galleryPosition: string;
  leaseTypeLabel: string;
  locality: Locality | null;
  location: string;
  rent: Listing["rent"];
  availability: Listing["availability"];
  amenities: { home: Amenity[]; society: Amenity[] };
  building: { name: string } | null;
  home: Pick<
    Listing["home"],
    | "typeLabel"
    | "config"
    | "bedrooms"
    | "bathrooms"
    | "areaSqft"
    | "furnishingLabel"
    | "floor"
    | "floorLabel"
  >;
  photoCount: number;
  society: SocietyLink | null;
}

export interface CatalogFacets {
  total: number;
  filters: CatalogFilters;
  applied: DiscoveryQuery;
}
/** Page one: items plus the facet metadata for the same query. */
export interface CatalogFirstPage extends CatalogFacets {
  items: ListingCardData[];
  nextCursor: string | null;
}
/** A continuation page: items only. */
export interface CatalogNextPage {
  items: ListingCardData[];
  nextCursor: string | null;
}

/** A problem safe to show a visitor. `field` is a discovery key, or "" for the query as a whole. */
export interface CatalogIssue {
  field: string;
  message: string;
}

/**
 * Why a catalog read failed, as the server client returns it and the two
 * handlers send it (status 400, 400, 429 and 503).
 * - invalid: the query is wrong; show the issues and a reset link, never broader results.
 * - cursor: the cursor was rejected; restart from page one (once).
 * - rate_limited: try again shortly.
 * - unavailable: upstream down, timed out, misconfigured or returned an unexpected shape.
 */
export type CatalogFailure =
  | { error: "invalid"; issues: CatalogIssue[] }
  | { error: "cursor" }
  | { error: "rate_limited" }
  | { error: "unavailable" };

export type CatalogResult<T> = { ok: true; data: T } | ({ ok: false } & CatalogFailure);

/**
 * The website's filter model (the committed URL state). The city is not part of
 * it: every read is locked to DISCOVERY_CITY. Lists are sorted and deduplicated.
 */
export interface DiscoveryFilters {
  q?: string;
  locality?: string[];
  /** One BHK value; 0 = 1 RK. */
  bhk?: number;
  floor?: number[];
  /** Paise. */
  rentMin?: number;
  rentMax?: number;
  depositMax?: number;
  availability?: AvailabilityWindow;
}

/** What /properties renders from: page one, or why there is none. */
export type DiscoveryInitial =
  | { status: "ok"; filters: DiscoveryFilters; page: CatalogFirstPage }
  | { status: "invalid"; filters: DiscoveryFilters | null; issues: CatalogIssue[] }
  | { status: "unavailable" | "rate_limited"; filters: DiscoveryFilters };
