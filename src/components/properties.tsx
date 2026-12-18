"use client";

import { useMemo, useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { useReveal } from "@/lib/hooks";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteImage } from "@/components/site-image";
import type { Listing } from "@/lib/listings";

type NearbyKind = "IT Park" | "Mall" | "Metro" | "Hospital" | "Leisure" | "Hub";

interface Community {
  name: string;
  location: string;
  img: string;
  tags: string[];
}

interface AreaGuide {
  area: string;
  blurb: string;
  mapQuery: string;
  nearby: { name: string; kind: NearbyKind; dist: string }[];
}

const communities: Community[] = [
  {
    name: "Prestige Shantiniketan",
    location: "Whitefield, Bengaluru",
    img: "/media/prestige-shantiniketan.jpg",
    tags: ["Integrated township", "2–4 BHK"],
  },
  {
    name: "Sobha City",
    location: "Thanisandra, Bengaluru",
    img: "/media/sobha-city.jpg",
    tags: ["Gated community", "2–3 BHK"],
  },
  {
    name: "Brigade Gateway",
    location: "Rajajinagar, Bengaluru",
    img: "/media/brigade-gateway.jpg",
    tags: ["City-centre enclave", "2–4 BHK"],
  },
  {
    name: "Sobha Victoria Park",
    location: "Hennur, Bengaluru",
    img: "/media/sobha-victoria-park.jpg",
    tags: ["Victorian-styled", "2–3 BHK"],
  },
  {
    name: "Purva Orient Grand",
    location: "Jayanagar, Bengaluru",
    img: "/media/purva-orient-grand.jpg",
    tags: ["Boutique high-rise", "3–4 BHK"],
  },
  {
    name: "Prestige Shantiniketan (Aerial)",
    location: "Whitefield, Bengaluru",
    img: "/media/shantiniketan-aerial.jpg",
    tags: ["100+ acre township", "Premium towers"],
  },
];

const intro: string =
  "A selection of tier-1 societies across Bengaluru served by YoFo. Imagery is representative of the developments.";

export type Kind = "Societies" | "Properties";

const areaGuides: Record<string, AreaGuide> = {
  Whitefield: {
    area: "Whitefield",
    blurb:
      "Bengaluru’s original IT corridor: tech parks, malls and the Purple Line metro, all within minutes.",
    mapQuery: "IT parks near Whitefield, Bengaluru",
    nearby: [
      {
        name: "ITPL (International Tech Park)",
        kind: "IT Park",
        dist: "5 min",
      },
      { name: "Brigade Tech Park", kind: "IT Park", dist: "8 min" },
      { name: "EPIP Zone", kind: "IT Park", dist: "10 min" },
      { name: "Phoenix Marketcity", kind: "Mall", dist: "8 min" },
      { name: "Forum Neighbourhood Mall", kind: "Mall", dist: "6 min" },
      {
        name: "Whitefield Metro (Purple Line)",
        kind: "Metro",
        dist: "5 min",
      },
      { name: "Manipal Hospital", kind: "Hospital", dist: "7 min" },
    ],
  },
  Thanisandra: {
    area: "Thanisandra",
    blurb:
      "North Bengaluru’s growth corridor, anchored by Manyata Tech Park and fast airport access.",
    mapQuery: "Manyata Tech Park, Thanisandra, Bengaluru",
    nearby: [
      { name: "Manyata Tech Park", kind: "IT Park", dist: "5 min" },
      { name: "Karle Town Centre", kind: "Hub", dist: "8 min" },
      { name: "Elements Mall", kind: "Mall", dist: "8 min" },
      { name: "Nagawara Junction", kind: "Hub", dist: "10 min" },
      { name: "Hebbal Flyover", kind: "Hub", dist: "12 min" },
      { name: "Kempegowda Intl Airport", kind: "Hub", dist: "35 min" },
    ],
  },
  Rajajinagar: {
    area: "Rajajinagar",
    blurb:
      "A central, established address: World Trade Center, Orion Mall and Green Line metro next door.",
    mapQuery: "World Trade Center Bengaluru, Rajajinagar",
    nearby: [
      {
        name: "World Trade Center Bengaluru",
        kind: "IT Park",
        dist: "3 min",
      },
      { name: "Orion Mall", kind: "Mall", dist: "4 min" },
      {
        name: "Rajajinagar Metro (Green Line)",
        kind: "Metro",
        dist: "4 min",
      },
      { name: "ISKCON Temple", kind: "Leisure", dist: "6 min" },
      { name: "Malleshwaram Market", kind: "Hub", dist: "8 min" },
      {
        name: "Manasa / Columbia Asia Hospital",
        kind: "Hospital",
        dist: "6 min",
      },
    ],
  },
  Hennur: {
    area: "Hennur",
    blurb:
      "Leafy, fast-growing North-East corridor between Manyata Tech Park and the airport road.",
    mapQuery: "Hennur, Bengaluru",
    nearby: [
      { name: "Manyata Tech Park", kind: "IT Park", dist: "12 min" },
      { name: "Karle Town Centre", kind: "Hub", dist: "12 min" },
      { name: "Hennur Bagalur Road", kind: "Hub", dist: "4 min" },
      { name: "Elements Mall", kind: "Mall", dist: "14 min" },
      { name: "Byg Brewski Hennur", kind: "Leisure", dist: "8 min" },
      { name: "Kempegowda Intl Airport", kind: "Hub", dist: "30 min" },
    ],
  },
  Jayanagar: {
    area: "Jayanagar",
    blurb:
      "Classic South Bengaluru: tree-lined blocks, Lalbagh, and quick links to Koramangala and Electronic City.",
    mapQuery: "Jayanagar, Bengaluru",
    nearby: [
      { name: "Lalbagh Botanical Garden", kind: "Leisure", dist: "6 min" },
      { name: "Jayanagar 4th Block Complex", kind: "Hub", dist: "4 min" },
      { name: "South End Circle Metro", kind: "Metro", dist: "5 min" },
      { name: "Forum Mall, Koramangala", kind: "Mall", dist: "15 min" },
      { name: "Electronic City", kind: "IT Park", dist: "25 min" },
      { name: "Jayadeva Hospital", kind: "Hospital", dist: "8 min" },
    ],
  },
};

const kindIcons: Record<NearbyKind, string> = {
  "IT Park":
    "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M4 21h16M4 21H2m18 0h-2M14 9h4a2 2 0 0 1 2 2v10M8 7h2m-2 4h2m-2 4h2m6-4h2m-2 4h2",
  Mall: "M3 9l1-5h16l1 5M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9zm6 12v-6h6v6",
  Metro:
    "M7 3h10a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zm0 14l-2 4m14-4l2 4M9 8h6M8.5 13.5h.01M15.5 13.5h.01",
  Hospital: "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4zm-2.5 8h5M12 8.5v5",
  Leisure:
    "M12 3v3m0 12v3m9-9h-3M6 12H3m14.5-5.5l-2 2m-7 7l-2 2m11 0l-2-2m-7-7l-2-2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  Hub: "M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

const firstPart = (location: string) => location.split(",")[0].trim();

const rvd = (ms: number) => ({ "--rvd": `${ms}ms` }) as CSSProperties;

export function Properties({
  listings,
  kind,
  onKindChange,
}: {
  listings: Listing[];
  kind: Kind;
  onKindChange: (kind: Kind) => void;
}) {
  const locations = useMemo(
    () =>
      kind === "Societies"
        ? ["All Bengaluru", ...Object.keys(areaGuides)]
        : ["All Bengaluru", ...Array.from(new Set(listings.map((l) => l.area).filter(Boolean)))],
    [kind, listings],
  );
  const router = useRouter();
  const [selected, setSelected] = useState("All Bengaluru");
  useReveal([selected, kind]);
  const visible = communities.filter(
    (c) => selected === "All Bengaluru" || firstPart(c.location) === selected,
  );
  const visibleListings = listings.filter(
    (l) => selected === "All Bengaluru" || l.area === selected,
  );
  const guide = kind === "Societies" && selected !== "All Bengaluru" ? areaGuides[selected] : null;
  const enquire = (name: string, location: string) => {
    const text = `Hi YoFo Homes! I'm interested in ${name} (${location}). Please share availability and details.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener",
    );
  };
  return (
    <section className="v2-sec v2-props" id="properties">
      <div className="v2-wrap">
        <div className="v2-head rv">
          <p className="eyebrow">{kind}</p>
          <h2>
            Tier-1 homes across <em>Bengaluru.</em>
          </h2>
          <p className="sec-sub" style={{ maxWidth: "60ch" }}>
            {intro}
          </p>
        </div>
        <div className="v2-locbar rv" role="tablist" aria-label="Listing type">
          {(["Societies", "Properties"] as Kind[]).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={kind === k}
              className={kind === k ? "on" : ""}
              onClick={() => {
                onKindChange(k);
                setSelected("All Bengaluru");
              }}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="v2-locbar rv" role="tablist" aria-label="Choose a location">
          {locations.map((l) => (
            <button
              key={l}
              role="tab"
              aria-selected={selected === l}
              className={selected === l ? "on" : ""}
              onClick={() => setSelected(l)}
            >
              {l}
            </button>
          ))}
        </div>
        <div
          className="v2-props-grid"
          style={kind === "Properties" ? { gridTemplateColumns: "1fr" } : undefined}
        >
          <div className="v2-props-list">
            {kind === "Properties" &&
              visibleListings.map((l, i) => (
                <article
                  key={l.slug}
                  className="v2-prop rv"
                  style={{ ...rvd(i * 70), cursor: "pointer" }}
                  onClick={(e) => {
                    // Buttons and links inside the card keep their own action.
                    if ((e.target as HTMLElement).closest("a, button")) return;
                    router.push(`/properties/${l.slug}`);
                  }}
                >
                  <div className="v2-prop-img">
                    <SiteImage src={l.img} alt={l.name} sizes="(max-width: 700px) 100vw, 400px" />
                    <span className="v2-prop-loc">{l.location}</span>
                  </div>
                  <div className="v2-prop-body">
                    <h3>{l.name}</h3>
                    <div className="v2-prop-tags">
                      {l.badge && (
                        <span
                          style={{
                            color: "var(--ink)",
                            fontWeight: 700,
                            background: "color-mix(in srgb, var(--gold) 14%, #fff)",
                            border: "1.5px solid var(--gold)",
                            boxShadow:
                              "0 4px 12px -4px color-mix(in srgb, var(--gold) 45%, transparent), 0 1px 2px rgba(30, 23, 16, 0.08)",
                          }}
                        >
                          {l.badge}
                        </span>
                      )}
                      {l.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px 16px",
                        alignItems: "center",
                      }}
                    >
                      <button className="v2-prop-cta" onClick={() => enquire(l.name, l.location)}>
                        Enquire on WhatsApp
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 14 14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <path d="M3 11L11 3M5 3h6v6" strokeLinecap="round" />
                        </svg>
                      </button>
                      <Link
                        className="v2-prop-cta"
                        style={{ textDecoration: "none" }}
                        href={`/properties/${l.slug}`}
                      >
                        View details
                      </Link>
                      {l.mapUrl && (
                        <a
                          className="v2-prop-cta"
                          style={{ textDecoration: "none" }}
                          href={l.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View on map
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            {kind === "Societies" &&
              visible.map((c, i) => (
                <article key={c.name + i} className="v2-prop rv" style={rvd(i * 70)}>
                  <div className="v2-prop-img">
                    <SiteImage src={c.img} alt={c.name} sizes="(max-width: 700px) 100vw, 400px" />
                    <span className="v2-prop-loc">{c.location}</span>
                  </div>
                  <div className="v2-prop-body">
                    <h3>{c.name}</h3>
                    <div className="v2-prop-tags">
                      {c.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <button className="v2-prop-cta" onClick={() => enquire(c.name, c.location)}>
                      Enquire on WhatsApp
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M3 11L11 3M5 3h6v6" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </article>
              ))}
            {((kind === "Societies" && visible.length === 0) ||
              (kind === "Properties" && visibleListings.length === 0)) && (
              <p className="v2-props-none">
                No listed {kind.toLowerCase()} here yet. Ask us, we onboard fast.
              </p>
            )}
          </div>
          {kind === "Societies" && (
            <aside key={selected} className="v2-mapcol rv">
              <div className="v2-map">
                <div className="v2-cmap" aria-hidden="true">
                  <svg
                    className="v2-cmap-grid"
                    viewBox="0 0 400 300"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <rect width="400" height="300" fill="#efe9dd" />
                    <path
                      d="M0 74 C 90 60, 210 96, 400 70 M0 158 C 120 140, 260 178, 400 150 M0 240 C 100 226, 280 256, 400 232 M84 0 C 70 90, 96 200, 78 300 M196 0 C 208 100, 184 210, 202 300 M312 0 C 300 110, 326 200, 308 300"
                      stroke="#ded5c2"
                      strokeWidth="7"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 74 C 90 60, 210 96, 400 70 M0 158 C 120 140, 260 178, 400 150 M0 240 C 100 226, 280 256, 400 232 M84 0 C 70 90, 96 200, 78 300 M196 0 C 208 100, 184 210, 202 300 M312 0 C 300 110, 326 200, 308 300"
                      stroke="#f7f2e8"
                      strokeWidth="2.4"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="330" cy="44" r="30" fill="#dde4cf" />
                    <circle cx="52" cy="262" r="26" fill="#dde4cf" />
                    <circle cx="140" cy="120" r="14" fill="#dde4cf" />
                    <circle cx="272" cy="216" r="18" fill="#d9e0e8" opacity="0.8" />
                  </svg>
                  <span className="v2-cmap-center">
                    <i />
                    {guide ? guide.area : "Bengaluru"}
                  </span>
                  {guide &&
                    guide.nearby.map((n, i) => {
                      const angle = (i / guide.nearby.length) * Math.PI * 2 - Math.PI / 2;
                      const radius = 26 + (i % 2) * 8;
                      const left = Math.min(88, Math.max(14, 50 + radius * 1.55 * Math.cos(angle)));
                      const top = Math.min(84, Math.max(16, 50 + radius * Math.sin(angle)));
                      return (
                        <span
                          key={n.name}
                          className={`v2-cmap-pin k-${n.kind.replace(" ", "").toLowerCase()}`}
                          style={
                            {
                              left: `${left}%`,
                              top: `${top}%`,
                              "--pd": `${i * 90}ms`,
                            } as CSSProperties
                          }
                        >
                          <svg
                            width="11"
                            height="11"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d={kindIcons[n.kind]} />
                          </svg>
                          {n.name}
                        </span>
                      );
                    })}
                </div>
                <span className="v2-map-pin">{guide ? "Live area guide" : "Pick a location"}</span>
              </div>
              <div className="v2-nearby">
                <p className="v2-nearby-k">
                  {guide ? `In & around ${guide.area}` : "Pick a location to see what is nearby"}
                </p>
                {guide && <p className="v2-nearby-blurb">{guide.blurb}</p>}
                {guide && (
                  <ul>
                    {guide.nearby.map((n) => (
                      <li key={n.name}>
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d={kindIcons[n.kind]} />
                        </svg>
                        <div>
                          <b>{n.name}</b>
                          <span>{n.kind}</span>
                        </div>
                        <em>{n.dist}</em>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
