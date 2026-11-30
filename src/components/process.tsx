"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/site-image";

interface JourneyStep {
  title: string;
  text: string;
  meta: string;
}

interface Journey {
  id: "owner" | "tenant" | "bhumipe";
  label: string;
  headline: string;
  steps: JourneyStep[];
}

const journeys: Journey[] = [
  {
    id: "owner",
    label: "Owner Onboarding",
    headline: "From property to peace of mind.",
    steps: [
      {
        title: "Assess",
        text: "Tell us about your property. We evaluate the asset, location, rental potential and eligibility.",
        meta: "Day 1–3",
      },
      {
        title: "Structure",
        text: "We recommend the right model. Rent, tenure, settlement cycle, deposit and responsibilities, clearly defined.",
        meta: "Day 4–7",
      },
      {
        title: "Onboard",
        text: "YoFo pays you the 3-month upfront deposit and the property enters the YoFo management system. Protection documentation is validated.",
        meta: "Day 7–10",
      },
      {
        title: "Manage",
        text: "We take over: tenant sourcing, screening, rent collection, maintenance, inspections, compliance and support.",
        meta: "Ongoing",
      },
      {
        title: "Earn",
        text: "Settlements land per your agreement. Where wealth integration applies, eligible capital works in the background.",
        meta: "Monthly",
      },
      {
        title: "Enjoy",
        text: "You retain ownership. We take care of the complexity. That’s Your Own Freedom.",
        meta: "Always",
      },
    ],
  },
  {
    id: "tenant",
    label: "Tenant Journey",
    headline: "A better way in, by design.",
    steps: [
      {
        title: "Find the home",
        text: "Tell us what you want. We match you to a YoFo-managed home, with no broker maze.",
        meta: "Step 01",
      },
      {
        title: "Choose your way in",
        text: "Standard, Invest, or Finance. Pick the path that fits your rent and deposit.",
        meta: "Step 02",
      },
      {
        title: "Move in",
        text: "Agreement, onboarding, keys. Clean documentation, clear terms, zero surprises.",
        meta: "Step 03",
      },
      {
        title: "Live supported",
        text: "Responsive maintenance and a relationship team that stays with you after you settle.",
        meta: "Always",
      },
    ],
  },
  {
    id: "bhumipe",
    label: "How BHuME Pay Works",
    headline: "Idle deposit to working capital.",
    steps: [
      {
        title: "Deposit lands",
        text: "The deposit sitting with your property is placed with BHuME Pay, instead of sitting idle.",
        meta: "Stage 01",
      },
      {
        title: "Backed by land",
        text: "Capital is allocated against curated, real land assets, tangible value underneath every rupee.",
        meta: "Stage 02",
      },
      {
        title: "It earns",
        text: "The deployed capital generates an indicative ~1.67% monthly, roughly 20% over a year.*",
        meta: "Stage 03",
      },
      {
        title: "Credited monthly",
        text: "Earnings accrue automatically, every month, for as long as you’re with YoFo. Nothing to track or manage.",
        meta: "Stage 04",
      },
      {
        title: "Returned intact",
        text: "When the tenancy ends, the deposit is settled per the agreement, and the earnings stay yours.",
        meta: "Stage 05",
      },
    ],
  },
];

const photos: Record<Journey["id"], string[]> = {
  owner: ["/media/hero-owners-4k.jpg", "/media/interior-living.jpg", "/media/dusk-window.jpg"],
  tenant: [
    "/media/interior-kitchen.jpg",
    "/media/interior-bedroom.jpg",
    "/media/hero-tenants-2k.jpg",
  ],
  bhumipe: ["/media/hero-bhume-2k.jpg", "/media/tower-dusk.jpg", "/media/balcony-night.jpg"],
};

const RADIUS = 168;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function Process({ tab }: { tab: string }) {
  const journey =
    journeys.find(
      (j) => j.id === (tab === "owners" ? "owner" : tab === "tenants" ? "tenant" : "bhumipe"),
    ) ?? journeys[0];
  const count = journey.steps.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [fading, setFading] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const progress = CIRCUMFERENCE * (count > 1 ? active / (count - 1) : 1);

  const nodePos = (i: number) => {
    const angle = -Math.PI / 2 + (i / count) * Math.PI * 2;
    return {
      left: `${50 + 38.18 * Math.cos(angle)}%`,
      top: `${50 + 38.18 * Math.sin(angle)}%`,
    };
  };

  const next = useCallback(() => {
    setFading(true);
    window.setTimeout(() => {
      setActive((a) => (a + 1) % count);
      setFading(false);
    }, 180);
  }, [count]);

  const goTo = (i: number) => {
    setPlaying(false);
    setFading(true);
    window.setTimeout(() => {
      setActive(i);
      setFading(false);
    }, 180);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset on tab change, as original
    setActive(0);
  }, [tab]);

  useEffect(() => {
    if (playing) {
      timer.current = window.setInterval(next, 3400);
      return () => window.clearInterval(timer.current);
    }
  }, [playing, next]);

  return (
    <section className="v2-sec band" id="how-it-works">
      <div className="v2-wrap">
        <div className="v2-head center rv">
          <p className="eyebrow">{journey.label} · The Journey, Visualised</p>
          <h2>
            {journey.headline.split(".")[0]}. <em>Step by step.</em>
          </h2>
        </div>
        <div className="cyc-photo rv" aria-hidden="true">
          {photos[journey.id].map((src) => (
            <SiteImage key={src} src={src} alt="" />
          ))}
        </div>
        <div className="cyc-grid rv">
          <div className="cyc-ring" aria-hidden="true">
            <svg viewBox="0 0 440 440">
              <circle className="cyc-track" cx="220" cy="220" r={RADIUS} />
              <circle
                className="cyc-prog"
                cx="220"
                cy="220"
                r={RADIUS}
                strokeDasharray={`${Math.max(progress, 0.001)} ${CIRCUMFERENCE}`}
                transform="rotate(-90 220 220)"
              />
            </svg>
            {journey.steps.map((s, i) => (
              <button
                key={s.title}
                className={`cyc-node ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}
                style={nodePos(i)}
                onClick={() => goTo(i)}
                tabIndex={-1}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
            <div className={`cyc-center ${fading ? "fade" : ""}`}>
              <span className="meta">{journey.steps[active].meta}</span>
              <h4>{journey.steps[active].title}</h4>
              <p>{journey.steps[active].text}</p>
              <button
                className={`cyc-play ${playing ? "is-on" : ""}`}
                onClick={() => (playing ? setPlaying(false) : (setPlaying(true), next()))}
              >
                {playing ? "❚❚ Pause" : "▶ Play"}
              </button>
            </div>
          </div>
          <div>
            <h3 className="serif" style={{ fontSize: "clamp(22px,2.6vw,30px)", marginBottom: 18 }}>
              {journey.headline}
            </h3>
            <div className="cyc-list">
              {journey.steps.map((s, i) => (
                <div
                  key={s.title}
                  className={`cyc-item ${i === active ? "on" : ""}`}
                  onClick={() => goTo(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && goTo(i)}
                >
                  <span className="dot">{i + 1}</span>
                  <div>
                    <h5>{s.title}</h5>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
