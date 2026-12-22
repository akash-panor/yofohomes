import {
  AVAILABILITY_WINDOWS,
  type AvailabilityWindow,
  type CatalogIssue,
  type DiscoveryFilters,
  type DiscoveryQuery,
} from "@/lib/catalog-types";

// The one codec for discovery URLs, shared by /properties, the two catalog
// handlers and the browser. It checks only what the website needs to build its
// model: value types, the single BHK and availability choice and the Bengaluru
// lock. The API validates ranges, slugs, search words and cursors, and a query
// it rejects is shown as invalid, never widened.

export const DISCOVERY_CITY = "Bengaluru";
export const DISCOVERY_PATH = "/properties";

/** Canonical URL and API keys, in serialization order. Money is in paise. */
export const FILTER_KEYS = [
  "q",
  "locality",
  "bhk",
  "floor",
  "rentMin",
  "rentMax",
  "depositMax",
  "availability",
] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

/**
 * Field names of the no-JavaScript GET form, mapped to canonical keys. Lists
 * repeat the field (`loc=a&loc=b`) and money is in whole rupees, so a shared
 * link never confuses rupees with paise. `q`, `bhk` and `availability` keep
 * their canonical names.
 */
export const FORM_FIELDS = {
  loc: "locality",
  fl: "floor",
  rent_min: "rentMin",
  rent_max: "rentMax",
  deposit_max: "depositMax",
} as const satisfies Record<string, FilterKey>;
export type FormField = keyof typeof FORM_FIELDS;

/** Longest handler query string accepted; the API bounds every value well below this. */
/** The API takes at most this many localities and floors (yofohomes-admin public.ts `list(…, 20)`). */
export const MAX_PICKS = 20;

/**
 * Upper bound on a handler's query string. The longest valid query: 20 locality
 * slugs of 80 characters (~1,700 encoded), 100 characters of search text (up to
 * ~900 percent-encoded), 20 floors, three amounts, availability and a cursor of
 * up to 256 characters (~770 encoded) come to under 4,000; this leaves headroom.
 */
export const MAX_QUERY_LENGTH = 8192;

const LABEL: Record<FilterKey | "city", string> = {
  q: "Search",
  locality: "Locality",
  bhk: "BHK",
  floor: "Floor",
  rentMin: "Minimum rent",
  rentMax: "Maximum rent",
  depositMax: "Maximum deposit",
  availability: "Availability",
  city: "City",
};

type Params = URLSearchParams | Record<string, string | string[] | undefined>;

function collect(params: Params): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const add = (k: string, v: string) => {
    const list = out.get(k);
    if (list) list.push(v);
    else out.set(k, [v]);
  };
  if (params instanceof URLSearchParams) params.forEach((v, k) => add(k, v));
  else
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined) continue;
      for (const x of Array.isArray(v) ? v : [v]) add(k, x);
    }
  return out;
}

const UINT = /^\d+$/;
const INT = /^-?\d+$/;

function int(raw: string, signed: boolean): number | null {
  const s = raw.trim();
  if (!(signed ? INT : UINT).test(s)) return null;
  const n = Number(s);
  return Number.isSafeInteger(n) ? n : null;
}

/** "a,b" -> ["a", "b"]; null when an entry is empty ("a,", ",b"). */
function csv(raw: string): string[] | null {
  const parts = raw.split(",").map((p) => p.trim());
  return parts.some((p) => p === "") ? null : parts;
}

const isWindow = (v: string): v is AvailabilityWindow =>
  (AVAILABILITY_WINDOWS as readonly string[]).includes(v);

/**
 * "25,000", "₹25000" or "25000" -> 2500000 paise; "25000.5" -> 2500050 (up to two
 * decimals, so a shared URL with odd paise survives the form); "" -> undefined;
 * more decimals, signs or junk -> null.
 */
export function rupeesToPaise(input: string): number | undefined | null {
  const s = input.replace(/[\s,₹]/g, "");
  if (s === "") return undefined;
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(s);
  if (!m) return null;
  const n = Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(n) ? n : null;
}

/** Paise as a rupee input value: 2500000 -> "25000". Odd paise keep their decimals (2500050 -> "25000.5"). */
export const paiseToRupeesInput = (paise: number | undefined): string =>
  paise === undefined ? "" : String(paise / 100);

const byNumber = (a: number, b: number) => a - b;
const byString = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** Sorted, deduplicated lists; empty lists, empty search and unset values dropped. */
export function normalizeFilters(f: DiscoveryFilters): DiscoveryFilters {
  const out: DiscoveryFilters = {};
  const q = f.q?.trim();
  if (q) out.q = q;
  if (f.locality?.length) out.locality = [...new Set(f.locality)].sort(byString);
  if (f.bhk !== undefined) out.bhk = f.bhk;
  if (f.floor?.length) out.floor = [...new Set(f.floor)].sort(byNumber);
  if (f.rentMin !== undefined) out.rentMin = f.rentMin;
  if (f.rentMax !== undefined) out.rentMax = f.rentMax;
  if (f.depositMax !== undefined) out.depositMax = f.depositMax;
  if (f.availability !== undefined) out.availability = f.availability;
  return out;
}

/** Reads one canonical value into `out`; pushes an issue when its type is wrong. */
function readValue(key: FilterKey, raw: string, out: DiscoveryFilters, issues: CatalogIssue[]) {
  const bad = (message: string) =>
    issues.push({ field: key, message: `${LABEL[key]}: ${message}` });
  switch (key) {
    case "q":
      if (raw.trim()) out.q = raw.trim();
      return;
    case "locality": {
      const list = csv(raw);
      if (!list) return bad("remove the empty entry");
      out.locality = list;
      return;
    }
    case "bhk": {
      const list = csv(raw);
      if (!list) return bad("remove the empty entry");
      if (list.length > 1) return bad("choose one");
      const n = int(list[0], false);
      if (n === null) return bad("use a whole number");
      out.bhk = n;
      return;
    }
    case "floor": {
      const list = csv(raw);
      if (!list) return bad("remove the empty entry");
      const floors = list.map((v) => int(v, true));
      if (floors.some((n) => n === null)) return bad("use whole numbers");
      out.floor = floors as number[];
      return;
    }
    case "rentMin":
    case "rentMax":
    case "depositMax": {
      const n = int(raw, false);
      if (n === null) return bad("use a whole number of paise");
      out[key] = n;
      return;
    }
    case "availability":
      if (!isWindow(raw.trim())) return bad("choose now, 15 days or 30 days");
      out.availability = raw.trim() as AvailabilityWindow;
      return;
  }
}

export type ParsedPage =
  { ok: true; filters: DiscoveryFilters } | { ok: false; issues: CatalogIssue[] };

/**
 * Parses /properties search params: canonical keys (what the site links to)
 * or the GET form's fields, never both for one filter. Unrelated keys such as
 * utm_source are ignored. An empty value counts as unset. A city other than
 * Bengaluru is an issue, and the city is never part of the result.
 */
export function parseDiscoveryParams(params: Params): ParsedPage {
  const values = collect(params);
  const issues: CatalogIssue[] = [];
  const out: DiscoveryFilters = {};
  const present = (k: string) => (values.get(k) ?? []).some((v) => v.trim() !== "");

  const city = values.get("city") ?? [];
  if (city.length > 1)
    issues.push({ field: "city", message: `${LABEL.city} is given more than once` });
  else if (city[0]?.trim() && city[0].trim().toLowerCase() !== DISCOVERY_CITY.toLowerCase())
    issues.push({ field: "city", message: `Only homes in ${DISCOVERY_CITY} are listed for now` });

  for (const key of FILTER_KEYS) {
    const raw = values.get(key) ?? [];
    if (raw.length > 1) {
      issues.push({ field: key, message: `${LABEL[key]} is given more than once` });
      continue;
    }
    if (raw[0]?.trim()) readValue(key, raw[0], out, issues);
  }

  for (const [field, key] of Object.entries(FORM_FIELDS) as [FormField, FilterKey][]) {
    if (!present(field)) continue;
    if (present(key)) {
      issues.push({ field: key, message: `${LABEL[key]} is given twice in different forms` });
      continue;
    }
    const raw = (values.get(field) ?? []).map((v) => v.trim()).filter(Boolean);
    if (key === "locality") out.locality = raw;
    else if (key === "floor") {
      const floors = raw.map((v) => int(v, true));
      if (floors.some((n) => n === null))
        issues.push({ field: key, message: `${LABEL[key]}: use whole numbers` });
      else out.floor = floors as number[];
    } else if (raw.length > 1)
      issues.push({ field: key, message: `${LABEL[key]} is given more than once` });
    else {
      const paise = rupeesToPaise(raw[0]);
      if (paise === null) issues.push({ field: key, message: `${LABEL[key]}: use whole rupees` });
      else if (paise !== undefined) out[key as "rentMin" | "rentMax" | "depositMax"] = paise;
    }
  }

  return issues.length ? { ok: false, issues } : { ok: true, filters: normalizeFilters(out) };
}

/** True when the URL carries any discovery key (filtered, searched or invalid): such pages are noindex. */
export function isDiscoveryVariant(params: Params): boolean {
  const values = collect(params);
  return ["city", ...FILTER_KEYS, ...Object.keys(FORM_FIELDS)].some((k) => values.has(k));
}

export type ParsedHandler =
  { ok: true; filters: DiscoveryFilters; cursor?: string } | { ok: false; issues: CatalogIssue[] };

/**
 * Strict parse for GET /api/catalog/listings and /api/catalog/facets: canonical
 * keys only, each once. `cursor` is required on listings (page one always comes
 * from the server page) and rejected on facets. `city` and `limit` are never
 * accepted: the server adds the city and the API default page size applies.
 */
export function parseHandlerParams(
  search: URLSearchParams,
  route: "listings" | "facets",
): ParsedHandler {
  if (search.toString().length > MAX_QUERY_LENGTH)
    return { ok: false, issues: [{ field: "", message: "The request is too long" }] };
  const values = collect(search);
  const issues: CatalogIssue[] = [];
  const out: DiscoveryFilters = {};
  let cursor: string | undefined;
  for (const [key, raw] of values) {
    const known =
      (FILTER_KEYS as readonly string[]).includes(key) ||
      (route === "listings" && key === "cursor");
    if (!known) {
      issues.push({ field: "", message: "The request has an unsupported parameter" });
      continue;
    }
    if (raw.length > 1) {
      issues.push({ field: key, message: "Give each parameter once" });
      continue;
    }
    if (key === "cursor") cursor = raw[0];
    else if (raw[0].trim()) readValue(key as FilterKey, raw[0], out, issues);
  }
  if (route === "listings" && !cursor)
    issues.push({ field: "cursor", message: "A cursor is required" });
  return issues.length
    ? { ok: false, issues }
    : { ok: true, filters: normalizeFilters(out), cursor };
}

/** Canonical search params for a share URL or a handler request. Never includes the city. */
export function filtersToParams(filters: DiscoveryFilters): URLSearchParams {
  const f = normalizeFilters(filters);
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.locality) p.set("locality", f.locality.join(","));
  if (f.bhk !== undefined) p.set("bhk", String(f.bhk));
  if (f.floor) p.set("floor", f.floor.join(","));
  if (f.rentMin !== undefined) p.set("rentMin", String(f.rentMin));
  if (f.rentMax !== undefined) p.set("rentMax", String(f.rentMax));
  if (f.depositMax !== undefined) p.set("depositMax", String(f.depositMax));
  if (f.availability) p.set("availability", f.availability);
  return p;
}

/** A stable identity for a query: equal filters give equal keys. */
export const filtersKey = (filters: DiscoveryFilters): string =>
  filtersToParams(filters).toString();

/** The /properties URL for these filters. */
export function discoveryHref(filters: DiscoveryFilters): string {
  const qs = filtersKey(filters);
  return qs ? `${DISCOVERY_PATH}?${qs}` : DISCOVERY_PATH;
}

/** Upstream query: always city=Bengaluru, then the canonical filters, then the cursor. No limit (API default 20). */
export function apiParams(filters: DiscoveryFilters, cursor?: string): URLSearchParams {
  const p = new URLSearchParams({ city: DISCOVERY_CITY });
  filtersToParams(filters).forEach((v, k) => p.set(k, v));
  if (cursor) p.set("cursor", cursor);
  return p;
}

/** The API's normalized `applied` as website filters (city dropped). Use it for every later request. */
export function fromApplied(applied: DiscoveryQuery): DiscoveryFilters {
  return normalizeFilters({
    q: applied.q,
    locality: applied.locality,
    bhk: applied.bhk?.[0],
    floor: applied.floor,
    rentMin: applied.rentMin,
    rentMax: applied.rentMax,
    depositMax: applied.depositMax,
    availability: applied.availability,
  });
}
