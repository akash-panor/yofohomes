import type { ReactNode } from "react";
import { Icon, amenityIcon, placeIcon, type IconName } from "@/components/icons";
import { distance } from "@/lib/format";
import type { Amenity, Fact, Geo, Place } from "@/lib/listings";

export type KeyFact = { icon: IconName; label: string; value: string; note?: string };

/** Drops facts with no value, so a blank field never shows as a dash. */
export const present = (facts: (KeyFact | false | null | undefined | "" | 0)[]) =>
  facts.filter((f): f is KeyFact => !!f && !!f.value);

export function Block({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section className="yc-block" id={id} aria-label={title}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function KeyFacts({ facts, label }: { facts: KeyFact[]; label: string }) {
  if (!facts.length) return null;
  return (
    <ul className="yc-keyfacts" aria-label={label}>
      {facts.map((f) => (
        <li key={f.label}>
          <Icon name={f.icon} size={22} />
          <span>{f.label}</span>
          <b>
            {f.value}
            {f.note && <small>{f.note}</small>}
          </b>
        </li>
      ))}
    </ul>
  );
}

/** Summary as the lead paragraph, then the description split on blank lines. */
export function Prose({ summary, description }: { summary: string; description: string }) {
  const paras = description.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  if (!summary && !paras.length) return null;
  return (
    <div className="yc-prose">
      {summary && <p className="lead">{summary}</p>}
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function Highlights({ items }: { items: string[] }) {
  const list = items.filter((h) => h.trim());
  if (!list.length) return null;
  return (
    <ul className="yc-hl">
      {list.map((h) => (
        <li key={h}>
          <Icon name="check" size={16} />
          {h}
        </li>
      ))}
    </ul>
  );
}

export function Amenities({ items, label }: { items: Amenity[]; label: string }) {
  if (!items.length) return null;
  return (
    <ul className="yc-amen" aria-label={label}>
      {items.map((a) => (
        <li key={a.code}>
          <Icon name={amenityIcon(a)} size={19} />
          {a.label}
        </li>
      ))}
    </ul>
  );
}

/** Amenities under a heading per category, in the order they come. */
export function AmenitiesByCategory({ items }: { items: Amenity[] }) {
  const groups = new Map<string, Amenity[]>();
  for (const a of items) groups.set(a.category, [...(groups.get(a.category) ?? []), a]);
  // Headings only pay off when the groups have a few items each.
  if (groups.size <= 1 || items.length < groups.size * 3) return <Amenities items={items} label="Amenities" />;
  return (
    <>
      {[...groups].map(([category, list]) => (
        <div key={category}>
          <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
          <Amenities items={list} label={category} />
        </div>
      ))}
    </>
  );
}

export function Nearby({ places, geo, name }: { places: Place[]; geo: Geo | null; name: string }) {
  if (!places.length && !geo) return null;
  return (
    <>
      {places.length > 0 && (
        <ul className="yc-near" aria-label={`Places near ${name}`}>
          {places.map((p) => (
            <li key={`${p.kind}:${p.name}`}>
              <i>
                <Icon name={placeIcon(p.kind)} size={19} />
              </i>
              <div>
                <b>{p.name}</b>
                <span>{p.kindLabel}</span>
              </div>
              <em>{distance(p.distanceM)}</em>
            </li>
          ))}
        </ul>
      )}
      {geo && (
        <a className="yc-maplink" href={geo.mapUrl} target="_blank" rel="noopener noreferrer">
          <Icon name="map" size={15} />
          Open in Google Maps
        </a>
      )}
    </>
  );
}

export function ExtraFacts({ facts }: { facts: Fact[] }) {
  if (!facts.length) return null;
  return (
    <dl className="pd-facts">
      {facts.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** "Published 12 Dec 2026" from an ISO date, without reading the clock. */
export function publishedLabel(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return month ? `Listed ${d} ${month} ${y}` : "";
}
