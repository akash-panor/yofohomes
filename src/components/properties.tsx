"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useReveal } from "@/lib/hooks";
import type { CSSProperties } from "react";
import { SocietyCard } from "@/components/catalog-cards";
import { Icon, placeIcon } from "@/components/icons";
import { distance } from "@/lib/format";
import type { Society } from "@/lib/societies";

const ALL = "All Bengaluru";

const INTRO =
  "Tier-1 gated societies across Bengaluru that YoFo manages homes in. Open one to see its amenities, what is nearby and the homes listed there.";

/** One map pin and list row per place in the area, nearest distance kept. */
interface AreaGuide {
  area: string;
  blurb: string;
  nearby: { name: string; kind: string; kindLabel: string; distanceM: number }[];
}

const PIN_CLASS: Record<string, string> = {
  tech_park: "itpark",
  mall: "mall",
  metro_station: "metro",
  hospital: "hospital",
  school: "leisure",
  airport: "hub",
};

function areaGuide(area: string, societies: Society[]): AreaGuide | null {
  const here = societies.filter((s) => s.locality.name === area);
  if (!here.length) return null;
  const places = new Map<string, AreaGuide["nearby"][number]>();
  for (const s of here)
    for (const p of s.nearby) {
      const seen = places.get(p.name);
      if (!seen || p.distanceM < seen.distanceM)
        places.set(p.name, { name: p.name, kind: p.kind, kindLabel: p.kindLabel, distanceM: p.distanceM });
    }
  const homes = here.reduce((n, s) => n + s.homes.count, 0);
  const blurb = [
    `${here.length} ${here.length === 1 ? "society" : "societies"} in ${area}`,
    homes ? `${homes} ${homes === 1 ? "home" : "homes"} listed` : "no homes listed yet",
  ].join(", ");
  return {
    area,
    blurb: `${blurb}. Distances are from the societies we manage here.`,
    nearby: [...places.values()].sort((a, b) => a.distanceM - b.distanceM).slice(0, 7),
  };
}

const rvd = (ms: number) => ({ "--rvd": `${ms}ms` }) as CSSProperties;

// The Societies view of the home page. The Properties tab is a real link to /properties.
export function Properties({ societies }: { societies: Society[] }) {
  const locations = useMemo(() => {
    const names = societies.map((s) => s.locality.name);
    return [ALL, ...Array.from(new Set(names.filter(Boolean))).sort()];
  }, [societies]);
  const [selected, setSelected] = useState(ALL);
  useReveal([selected]);
  const visible = societies.filter((s) => selected === ALL || s.locality.name === selected);
  const guide = selected !== ALL ? areaGuide(selected, societies) : null;
  return (
    <section className="v2-sec v2-props" id="properties">
      <div className="v2-wrap">
        <div className="v2-head rv">
          <p className="eyebrow">Societies</p>
          <h2>
            Tier-1 homes across <em>Bengaluru.</em>
          </h2>
          <p className="sec-sub" style={{ maxWidth: "60ch" }}>
            {INTRO}
          </p>
        </div>
        <div className="v2-locbar rv" role="group" aria-label="Listing type">
          <button aria-current="page" className="on" onClick={() => setSelected(ALL)}>
            Societies
          </button>
          <Link href="/properties">Properties</Link>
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
        <div className="v2-props-grid">
          <div className="v2-props-list">
            {visible.map((s, i) => (
              <SocietyCard key={s.slug} society={s} style={rvd(i * 70)} />
            ))}
            {visible.length === 0 && (
              <p className="v2-props-none">
                No listed societies here yet. Ask us, we onboard fast.
              </p>
            )}
          </div>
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
                        className={`v2-cmap-pin k-${PIN_CLASS[n.kind] ?? "hub"}`}
                        style={
                          {
                            left: `${left}%`,
                            top: `${top}%`,
                            "--pd": `${i * 90}ms`,
                          } as CSSProperties
                        }
                      >
                        <Icon name={placeIcon(n.kind)} size={11} strokeWidth={2} />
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
                      <Icon name={placeIcon(n.kind)} size={15} />
                      <div>
                        <b>{n.name}</b>
                        <span>{n.kindLabel}</span>
                      </div>
                      <em>{distance(n.distanceM)}</em>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
