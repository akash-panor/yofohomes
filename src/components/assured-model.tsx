"use client";

import type { CSSProperties } from "react";
import { scrollToId } from "@/lib/hooks";
import { SiteImage } from "@/components/site-image";

const modelImages = [
  { img: "/media/hero-tenants-2k.jpg", chip: "Premium furnished interiors" },
  { img: "/media/hero-owners-4k.jpg", chip: "Tier-1 communities only" },
];

const assured = {
  eyebrow: "Our Solution · Only at YoFo",
  title: ["Assured Rental.", "No one else offers it."],
  sub: "Every pain above, answered contractually. One agreement that guarantees your rent, pays you upfront, furnishes your home and puts your deposit to work, all documented, all YoFo.",
  features: [
    {
      k: "Guaranteed Rent, Even in Vacancy",
      v: "Your payout arrives whether the home is occupied or not.",
      icon: "shield",
    },
    {
      k: "3-Month Upfront Deposit to You",
      v: "Paid by YoFo into your account on signing day.",
      icon: "cash",
    },
    {
      k: "100% Vacancy Risk Absorbed",
      v: "After the 3-month stabilisation period, empty months are our problem, not yours.",
      icon: "home",
    },
    {
      k: "1.67% Indicative Monthly Earnings",
      v: "Your deposit earns through our trusted partner, BHuME Pay.",
      icon: "growth",
    },
    {
      k: "Premium Furnishing & Styling",
      v: "Hotel-grade interiors that attract better tenants and better rent.",
      icon: "sofa",
    },
    {
      k: "Verified Listings, Premium Tenants",
      v: "Corporate-grade screening before anyone gets your keys.",
      icon: "badge",
    },
    {
      k: "10% Flat, Transparent Fee",
      v: "One clean structure. No hidden charges, no reconciliation gaps.",
      icon: "percent",
    },
    {
      k: "Full Management & Dashboard",
      v: "Tenant, rent, maintenance, compliance, tracked live in one place.",
      icon: "dash",
    },
  ],
  cta: "Get your free property assessment",
};

const featureIcons: Record<string, string> = {
  shield: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zm-2.5 8.5l2 2 3.5-4",
  cash: "M3 7h18v10H3zM3 7c2 0 3-1.5 3-3h12c0 1.5 1 3 3 3M3 17c2 0 3 1.5 3 3h12c0-1.5 1-3 3-3M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  home: "M3 11l9-8 9 8M5 10v10h14V10M9 20v-6h6v6",
  growth: "M3 17l6-6 4 4 8-8M15 7h6v6",
  sofa: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 1 1 4 0v5H3v-5zm2 7v-2m14 2v-2",
  badge:
    "M12 3l2.4 2.4 3.3-.5 1 3.2L21 10l-2.3 2.4.5 3.3-3.2 1L14.5 19 12 17.6 9.5 19l-1.5-2.9-3.2-1 .5-3.3L3 10l2.3-1.5 1-3.2 3.3.5L12 3zm-2 8l2 2 3.5-4",
  percent: "M19 5L5 19M7.5 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm9 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  dash: "M4 4h16v16H4zM4 9h16M9 9v11",
};

export function AssuredModel() {
  return (
    <section className="v2-sec" id="models">
      <div className="v2-wrap">
        <div className="v2-assured rv">
          <div className="v2-assured-media" aria-hidden="true">
            {modelImages.map((item, i) => (
              <figure key={item.img} className={i === 0 ? "main" : "float"}>
                <SiteImage src={item.img} alt="" />
                <figcaption>{item.chip}</figcaption>
              </figure>
            ))}
            <span className="v2-assured-chip">The YoFo Model</span>
          </div>
          <div className="v2-assured-body">
            <p className="eyebrow">{assured.eyebrow}</p>
            <h2>
              {assured.title[0]} <em>{assured.title[1]}</em>
            </h2>
            <p className="sub">{assured.sub}</p>
            <div className="v2-assured-grid">
              {assured.features.map((feature, i) => (
                <div
                  key={feature.k}
                  className="v2-feat"
                  style={{ "--rvd": `${i * 60}ms` } as CSSProperties}
                >
                  <span className="ic">
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={featureIcons[feature.icon]} />
                    </svg>
                  </span>
                  <b>{feature.k}</b>
                  <span className="d">{feature.v}</span>
                </div>
              ))}
            </div>
            <div className="v2-assured-ctas">
              <button className="btn gold" onClick={() => scrollToId("contact")}>
                {assured.cta}
              </button>
              <button className="btn ghost light" onClick={() => scrollToId("difference")}>
                Compare with typical rental
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
