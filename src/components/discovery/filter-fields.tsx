import type { ReactNode } from "react";
import { DISCOVERY_CITY, MAX_PICKS, paiseToRupeesInput, rupeesToPaise } from "@/lib/catalog-query";
import type { AvailabilityWindow, CatalogFilters, DiscoveryFilters } from "@/lib/catalog-types";
import { rupees } from "@/lib/format";

// Shared filter controls for the desktop sidebar (native GET form fields) and the
// mobile sheet (draft only). Controlled: the caller owns every value.

/** The no-JavaScript GET form; sidebar controls attach to it with the `form` attribute. */
export const FORM_ID = "dc-form";

export type PriceKey = "rentMin" | "rentMax" | "depositMax";
export const PRICE_KEYS: PriceKey[] = ["rentMin", "rentMax", "depositMax"];
export type PriceText = Record<PriceKey, string>;
export type PriceErrors = Partial<Record<PriceKey, string>>;

const MAX_PAISE = 2147483647;

export const bhkLabel = (n: number) => (n === 0 ? "1 RK" : `${n} BHK`);
export function floorLabel(n: number): string {
  if (n === 0) return "Ground floor";
  if (n < 0) return n === -1 ? "Basement" : `Basement ${-n}`;
  const r = n % 100;
  const suffix =
    r >= 11 && r <= 13
      ? "th"
      : (({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th");
  return `${n}${suffix} floor`;
}
export const localityName = (slug: string) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ") || slug;
export const availabilityLabel = (v: AvailabilityWindow) =>
  v === "now" ? "Available now" : v === "15d" ? "Within 15 days" : "Within 30 days";

export const priceTextOf = (f: DiscoveryFilters, edits: Partial<PriceText> = {}): PriceText => ({
  rentMin: edits.rentMin ?? paiseToRupeesInput(f.rentMin),
  rentMax: edits.rentMax ?? paiseToRupeesInput(f.rentMax),
  depositMax: edits.depositMax ?? paiseToRupeesInput(f.depositMax),
});

/**
 * Whole-rupee text to paise. A field whose text equals the base value's own rupee
 * text keeps that exact paise. Errors name the field; values hold the valid ones.
 */
export function validatePrices(text: PriceText, base: DiscoveryFilters) {
  const values: Partial<Record<PriceKey, number | undefined>> = {};
  const errors: PriceErrors = {};
  for (const k of PRICE_KEYS) {
    if (text[k] === paiseToRupeesInput(base[k])) {
      values[k] = base[k];
      continue;
    }
    const p = rupeesToPaise(text[k]);
    if (p === null || (p !== undefined && p > MAX_PAISE))
      errors[k] = "Enter a whole number of rupees, like 25000.";
    else values[k] = p;
  }
  const { rentMin, rentMax } = values;
  if (
    !errors.rentMin &&
    !errors.rentMax &&
    rentMin !== undefined &&
    rentMax !== undefined &&
    rentMin > rentMax
  )
    errors.rentMax = "Maximum rent must be at least the minimum.";
  return { values, errors };
}

interface Opt<T> {
  value: T;
  label: string;
  count: number | null;
}

/** API options plus any selected value the API no longer lists (fallback label, no count). */
function merge<T>(options: Opt<T>[], selected: T[], label: (v: T) => string): Opt<T>[] {
  const have = new Set(options.map((o) => o.value));
  return [
    ...options,
    ...selected
      .filter((v) => !have.has(v))
      .map((v) => ({ value: v, label: label(v), count: null })),
  ];
}

function Option({
  type,
  name,
  form,
  value,
  checked,
  dim,
  label,
  count,
  describedBy,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  form?: string;
  value: string;
  checked: boolean;
  dim?: boolean;
  label: string;
  count?: number | null;
  describedBy?: string;
  onChange: () => void;
}) {
  return (
    <label className={`dc-opt${dim ? " is-dim" : ""}`}>
      {/* aria-disabled, not disabled: an option that empties while focused must keep keyboard focus. */}
      <input
        type={type}
        name={name}
        form={form}
        value={value}
        checked={checked}
        aria-disabled={dim || undefined}
        aria-describedby={describedBy}
        onChange={dim ? () => {} : onChange}
      />
      <span>{label}</span>
      {count != null && <em>{count}</em>}
    </label>
  );
}

export function FilterFields({
  filters,
  facets,
  onChange,
  priceText,
  onPriceChange,
  priceErrors,
  native,
  idp,
  priceAction,
}: {
  filters: DiscoveryFilters;
  facets: CatalogFilters;
  onChange: (next: DiscoveryFilters) => void;
  priceText: PriceText;
  onPriceChange: (key: PriceKey, text: string) => void;
  priceErrors: PriceErrors;
  /** Sidebar: native field names and the GET form. Sheet: neutral names. */
  native: boolean;
  idp: string;
  priceAction?: ReactNode;
}) {
  const form = native ? FORM_ID : undefined;
  const nm = (nat: string, other: string) => (native ? nat : `${idp}-${other}`);
  const localities = merge<string>(
    facets.localities
      .filter((l) => l.city.toLowerCase() === DISCOVERY_CITY.toLowerCase())
      .map((l) => ({ value: l.slug, label: l.name, count: l.count })),
    filters.locality ?? [],
    localityName,
  );
  const bhks = merge<number>(facets.bhk, filters.bhk === undefined ? [] : [filters.bhk], bhkLabel);
  const floors = merge<number>(facets.floor, filters.floor ?? [], floorLabel);
  const picked = (list: number[] | string[] | undefined) => (list ?? []).length;
  const toggle = <T extends string | number>(list: T[] | undefined, v: T) =>
    (list ?? []).includes(v) ? (list ?? []).filter((x) => x !== v) : [...(list ?? []), v];
  // At the API's limit, unpicked options stop accepting picks; removing one frees a slot.
  const locFull = picked(filters.locality) >= MAX_PICKS;
  const floorFull = picked(filters.floor) >= MAX_PICKS;
  const limitNote = (id: string, what: string) => (
    <p className="dc-hint dc-limit" id={id}>
      {`You can pick up to ${MAX_PICKS} ${what}. Remove one to pick another.`}
    </p>
  );

  const priceInput = (key: PriceKey, field: string, label: string, placeholder: string) => {
    const err = priceErrors[key];
    return (
      <div className="dc-price-field">
        <label htmlFor={`${idp}-${key}`}>{label}</label>
        <input
          id={`${idp}-${key}`}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          name={native ? field : undefined}
          form={form}
          value={priceText[key]}
          placeholder={placeholder}
          aria-invalid={err ? true : undefined}
          aria-describedby={`${idp}-price-hint${err ? ` ${idp}-${key}-err` : ""}`}
          onChange={(e) => onPriceChange(key, e.target.value)}
        />
        {err && (
          <p className="dc-err" id={`${idp}-${key}-err`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  };

  const hints = [
    facets.rent &&
      `Rents here run from ${rupees(facets.rent.minPaise)} to ${rupees(facets.rent.maxPaise)} a month.`,
    facets.deposit && `Deposits go up to ${rupees(facets.deposit.maxPaise)}.`,
  ].filter(Boolean);

  return (
    <>
      <fieldset className="dc-group">
        <legend>Availability</legend>
        <Option
          type="radio"
          name={nm("availability", "availability")}
          form={form}
          value=""
          checked={filters.availability === undefined}
          label="Any"
          onChange={() => onChange({ ...filters, availability: undefined })}
        />
        {facets.availability.map((o) => (
          <Option
            key={o.value}
            type="radio"
            name={nm("availability", "availability")}
            form={form}
            value={o.value}
            checked={filters.availability === o.value}
            dim={o.count === 0 && filters.availability !== o.value}
            label={o.label}
            count={o.count}
            onChange={() => onChange({ ...filters, availability: o.value })}
          />
        ))}
      </fieldset>

      <fieldset className="dc-group">
        <legend>Bedrooms</legend>
        <Option
          type="radio"
          name={nm("bhk", "bhk")}
          form={form}
          value=""
          checked={filters.bhk === undefined}
          label="Any"
          onChange={() => onChange({ ...filters, bhk: undefined })}
        />
        {bhks.map((o) => (
          <Option
            key={o.value}
            type="radio"
            name={nm("bhk", "bhk")}
            form={form}
            value={String(o.value)}
            checked={filters.bhk === o.value}
            dim={o.count === 0 && filters.bhk !== o.value}
            label={o.label}
            count={o.count}
            onChange={() => onChange({ ...filters, bhk: o.value })}
          />
        ))}
      </fieldset>

      {localities.length > 0 && (
        <fieldset className="dc-group">
          <legend>Locality</legend>
          {localities.map((o) => {
            const on = (filters.locality ?? []).includes(o.value);
            return (
              <Option
                key={o.value}
                type="checkbox"
                name={nm("loc", "loc")}
                form={form}
                value={o.value}
                checked={on}
                dim={(o.count === 0 || locFull) && !on}
                describedBy={locFull && !on ? `${idp}-loc-limit` : undefined}
                label={o.label}
                count={o.count}
                onChange={() =>
                  onChange({ ...filters, locality: toggle(filters.locality, o.value) })
                }
              />
            );
          })}
          {locFull && limitNote(`${idp}-loc-limit`, "localities")}
        </fieldset>
      )}

      <fieldset className="dc-group">
        <legend>Price</legend>
        {priceInput(
          "rentMin",
          "rent_min",
          "Rent from (₹ / month)",
          facets.rent ? rupees(facets.rent.minPaise) : "No minimum",
        )}
        {priceInput(
          "rentMax",
          "rent_max",
          "Rent up to (₹ / month)",
          facets.rent ? rupees(facets.rent.maxPaise) : "No maximum",
        )}
        {priceInput(
          "depositMax",
          "deposit_max",
          "Deposit up to (₹)",
          facets.deposit ? rupees(facets.deposit.maxPaise) : "No maximum",
        )}
        <p className="dc-hint" id={`${idp}-price-hint`}>
          Whole rupees, rent without maintenance. {hints.join(" ")}
        </p>
        {priceAction}
      </fieldset>

      {floors.length > 0 && (
        <fieldset className="dc-group dc-floor">
          <legend className="yc-sr">Floor</legend>
          <details>
            <summary>
              <span className="dc-legend">Floor</span>
              {picked(filters.floor) > 0 && (
                <span className="dc-sel">{picked(filters.floor)} selected</span>
              )}
            </summary>
            {floors.map((o) => {
              const on = (filters.floor ?? []).includes(o.value);
              return (
                <Option
                  key={o.value}
                  type="checkbox"
                  name={nm("fl", "fl")}
                  form={form}
                  value={String(o.value)}
                  checked={on}
                  dim={(o.count === 0 || floorFull) && !on}
                  describedBy={floorFull && !on ? `${idp}-fl-limit` : undefined}
                  label={o.label}
                  count={o.count}
                  onChange={() => onChange({ ...filters, floor: toggle(filters.floor, o.value) })}
                />
              );
            })}
            {floorFull && limitNote(`${idp}-fl-limit`, "floors")}
          </details>
        </fieldset>
      )}
    </>
  );
}
