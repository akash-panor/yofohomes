import type { CSSProperties } from "react";
import { SiteImage } from "@/components/site-image";

const pains = [
  {
    n: "01",
    title: "Vacancies",
    text: "Every empty month is income gone for good. Ads go stale, brokers go quiet, and the EMI, maintenance and taxes keep arriving right on schedule.",
  },
  {
    n: "02",
    title: "Tenant Management",
    text: "Screening, background checks, negotiations, agreements, renewals, move-outs and the endless follow-ups in between. It is a part-time job nobody hired you for.",
  },
  {
    n: "03",
    title: "Maintenance",
    text: "A leaking tap becomes ten calls: finding a vendor, comparing quotes, coordinating timings, checking the work. Multiply that by every repair, every year.",
  },
  {
    n: "04",
    title: "Cash-flow Uncertainty",
    text: "Late rent, awkward reminders, reconciliation across accounts and deposits sitting idle. You own a premium asset but never quite know what lands, or when.",
  },
];

const painImages: Record<string, string> = {
  "01": "/media/dusk-window.jpg",
  "02": "/media/interior-bedroom-dark.jpg",
  "03": "/media/editorial-1.jpg",
  "04": "/media/balcony-night.jpg",
  "05": "/media/golden-light.jpg",
};

export function Problem() {
  return (
    <section className="v2-sec" id="problem">
      <div className="v2-wrap">
        <div className="v2-head rv">
          <p className="eyebrow">The Problem</p>
          <h2>
            Owning a rental home shouldn&apos;t feel like <em>a second job.</em>
          </h2>
        </div>
        <div className="v2-pains-v">
          {pains.map((pain, i) => (
            <figure
              key={pain.n}
              className="v2-pain-v rv"
              style={{ "--rvd": `${i * 70}ms` } as CSSProperties}
            >
              <SiteImage src={painImages[pain.n]} alt={pain.title} sizes="(max-width: 900px) 100vw, 25vw" />
              <figcaption>
                <span className="n">{pain.n}</span>
                <h4>{pain.title}</h4>
                <p>{pain.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
