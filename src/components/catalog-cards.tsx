import type { CSSProperties } from "react";
import Link from "next/link";
import { Icon, amenityIcon } from "@/components/icons";
import { SiteImage } from "@/components/site-image";
import { rupees, rupeesShort, months } from "@/lib/format";
import type { ListingCardData } from "@/lib/catalog-types";
import { whatsappAbout } from "@/lib/site";
import type { Society } from "@/lib/societies";

const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;

/** Where a card's home is: the locality, else the first part of the address. */
const placeOf = (l: { locality: { name: string } | null; location: string }) =>
  l.locality?.name ?? l.location.split(",")[0]?.trim() ?? "";

/** Amenities people look for first; anything else keeps its own order after these. */
const HEADLINE = [
  "pool", "gym", "clubhouse", "ac", "modular_kitchen", "power_backup", "security", "lift",
  "covered_parking", "washing_machine", "garden", "play_area", "jogging_track",
];
/** Shorter names for the narrow card chips; the detail pages keep the full label. */
const SHORT: Record<string, string> = {
  pool: "Pool", ac: "AC", security: "Security", covered_parking: "Parking", visitor_parking: "Visitor parking",
  modular_kitchen: "Kitchen", washing_machine: "Washer", jogging_track: "Jogging track", play_area: "Play area",
  rainwater_harvesting: "Rainwater", water_purifier: "Purifier", power_backup: "Power backup",
};
const rank = (code: string) => (HEADLINE.indexOf(code) + 1 || HEADLINE.length + 1);

/** The first `n` amenities by HEADLINE, and how many more there are. */
export function headline<T extends { code: string }>(items: T[], n = 3): { shown: T[]; more: number } {
  const unique = [...new Map(items.map((a) => [a.code, a])).values()];
  const sorted = unique.map((a, i) => ({ a, i })).sort((x, y) => rank(x.a.code) - rank(y.a.code) || x.i - y.i);
  return { shown: sorted.slice(0, n).map((x) => x.a), more: Math.max(0, unique.length - n) };
}

function AmenityChips({ items }: { items: { code: string; label: string; category: string }[] }) {
  const { shown, more } = headline(items, 2);
  if (!shown.length) return null;
  return (
    <ul className="yc-amen-strip" aria-label="Amenities">
      {shown.map((a) => (
        <li key={a.code} title={a.label}>
          <Icon name={amenityIcon(a)} size={14} />
          <span>{SHORT[a.code] ?? a.label}</span>
        </li>
      ))}
      {more > 0 && <li className="more">+{more}</li>}
    </ul>
  );
}

function Enquire({ name, where }: { name: string; where: string }) {
  return (
    <a className="yc-wa" href={whatsappAbout(name, where)} target="_blank" rel="noopener noreferrer">
      <Icon name="chat" size={15} />
      Enquire
    </a>
  );
}

function Cover({
  photo,
  name,
  position,
  place,
  badge,
  count,
}: {
  photo: { src: string; alt: string } | null;
  name: string;
  position: string;
  place: string;
  badge: string;
  count: number;
}) {
  return (
    <div className="v2-prop-img yc-card-img">
      {photo ? (
        <SiteImage
          src={photo.src}
          alt={photo.alt || name}
          sizes="(max-width: 700px) 100vw, 400px"
          style={{ objectPosition: position }}
        />
      ) : (
        <span className="yc-card-noimg">
          <Icon name="image" size={28} />
        </span>
      )}
      {badge && <span className="yc-badge">{badge}</span>}
      {count > 1 && (
        <span className="yc-count" aria-label={`${count} photos`}>
          <Icon name="image" size={13} />
          {count}
        </span>
      )}
      {place && (
        <span className="v2-prop-loc yc-loc">
          <Icon name="pin" size={12} />
          {place}
        </span>
      )}
    </div>
  );
}

/**
 * What a card reads: satisfied by the discovery card (`photoCount`) and by the
 * full legacy Listing (`gallery`).
 */
export type CardListing = Omit<ListingCardData, "photoCount"> & {
  photoCount?: number;
  gallery?: readonly unknown[];
};

/**
 * A home for rent: price, the key specs with icons, and where it is.
 * `live` says the availability label was computed live (discovery results);
 * snapshot data (legacy callers) leaves it off so a stale label is never shown.
 */
export function ListingCard({
  listing: l,
  style,
  live = false,
}: {
  listing: CardListing;
  style?: CSSProperties;
  live?: boolean;
}) {
  const place = placeOf(l);
  const specs = [
    l.home.config && { icon: "bed" as const, text: l.home.config },
    l.home.bathrooms != null && { icon: "bath" as const, text: plural(l.home.bathrooms, "bath") },
    l.home.areaSqft && { icon: "area" as const, text: `${l.home.areaSqft.toLocaleString("en-IN")} sq ft` },
    l.home.furnishingLabel && { icon: "sofa" as const, text: l.home.furnishingLabel },
  ].filter(Boolean) as { icon: "bed" | "bath" | "area" | "sofa"; text: string }[];
  const href = `/properties/${l.slug}`;
  return (
    <article className="v2-prop yc-card rv" style={style}>
      <Cover
        photo={l.cover}
        name={l.name}
        position={l.galleryPosition}
        place={place}
        badge={l.badge}
        count={l.photoCount ?? l.gallery?.length ?? 0}
      />
      <div className="v2-prop-body yc-card-body">
        <div className="yc-card-top">
          {l.rent ? (
            <p className="yc-price">
              <b>{rupees(l.rent.monthlyPaise)}</b>
              <span>/month</span>
            </p>
          ) : (
            <p className="yc-price">
              <span>Rent on request</span>
            </p>
          )}
          {live && l.availability.label && (
            <span className={`yc-avail${l.availability.now ? " now" : ""}`}>{l.availability.label}</span>
          )}
        </div>
        <h3>
          <Link className="yc-stretch" href={href}>
            {l.name}
          </Link>
        </h3>
        <p className="yc-sub">
          <Icon name="building" size={14} />
          <span>{[l.society?.name ?? l.building?.name, l.home.typeLabel].filter(Boolean).join(" · ")}</span>
        </p>
        {specs.length > 0 && (
          <ul className="yc-specs">
            {specs.map((s) => (
              <li key={s.icon}>
                <Icon name={s.icon} size={16} />
                {s.text}
              </li>
            ))}
          </ul>
        )}
        <AmenityChips items={[...l.amenities.home, ...l.amenities.society]} />
        <div className="yc-card-foot">
          <span className="yc-terms">
            {l.rent
              ? [
                  `Deposit ${rupeesShort(l.rent.depositPaise)}`,
                  `Min ${months(l.rent.minLeaseMonths)}`,
                ].join(" · ")
              : l.leaseTypeLabel}
          </span>
          <Enquire name={l.name} where={l.location} />
        </div>
      </div>
    </article>
  );
}

/** A society: what it is, its scale, amenities, and the homes in it now. */
export function SocietyCard({ society: s, style }: { society: Society; style?: CSSProperties }) {
  const facts = [
    s.facts.towers && { icon: "towers" as const, text: plural(s.facts.towers, "tower") },
    s.facts.totalHomes && { icon: "home" as const, text: plural(s.facts.totalHomes, "home") },
    s.facts.landAreaAcres && { icon: "map" as const, text: `${+s.facts.landAreaAcres.toFixed(1)} acres` },
    s.facts.yearBuilt && { icon: "calendar" as const, text: `Built ${s.facts.yearBuilt}` },
  ].filter(Boolean) as { icon: "towers" | "home" | "map" | "calendar"; text: string }[];
  const href = `/societies/${s.slug}`;
  return (
    <article className="v2-prop yc-card rv" style={style}>
      <Cover
        photo={s.cover}
        name={s.name}
        position={s.galleryPosition}
        place={s.locality.name}
        badge={s.badge}
        count={s.gallery.length}
      />
      <div className="v2-prop-body yc-card-body">
        <h3>
          <Link className="yc-stretch" href={href}>
            {s.name}
          </Link>
        </h3>
        {(s.tagline || s.facts.developer) && (
          <p className="yc-sub">
            <Icon name="hardHat" size={14} />
            <span>{s.facts.developer ? `By ${s.facts.developer}` : s.tagline}</span>
          </p>
        )}
        {s.tagline && s.facts.developer && <p className="yc-tagline">{s.tagline}</p>}
        {facts.length > 0 && (
          <ul className="yc-specs">
            {facts.map((f) => (
              <li key={f.icon}>
                <Icon name={f.icon} size={16} />
                {f.text}
              </li>
            ))}
          </ul>
        )}
        <AmenityChips items={s.amenities} />
        <div className="yc-card-foot">
          <span className="yc-terms">
            {s.homes.count > 0 ? (
              <>
                <b>{plural(s.homes.count, "home")} listed</b>
                {s.homes.rentFromPaise != null && <> · from {rupeesShort(s.homes.rentFromPaise)}</>}
              </>
            ) : (
              "No homes listed right now"
            )}
          </span>
          <Enquire name={s.name} where={s.locality.name} />
        </div>
      </div>
    </article>
  );
}
