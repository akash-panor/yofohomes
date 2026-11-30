"use client";

import { useTween } from "@/lib/hooks";
import { SiteImage } from "@/components/site-image";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const stats: Stat[] = [
  { value: 40, suffix: "+", label: "Homes under YoFo care" },
  {
    value: 25,
    suffix: " Cr+",
    prefix: "₹",
    label: "Assets guided through YoFo",
  },
  { value: 96, suffix: "%", label: "On-time settlement rate" },
  { value: 14, suffix: " days", label: "Average time to tenant" },
];

const values: { title: string; text: string }[] = [
  {
    title: "Real Assets",
    text: "Every strategy is backed by tangible value: homes you can walk through, land you can stand on.",
  },
  {
    title: "Technology & Transparency",
    text: "Real-time dashboards, automated reporting, zero black boxes.",
  },
  {
    title: "Trust & Security",
    text: "Your property. Our responsibility. Your freedom.",
  },
];

const story: string[] = [
  "YoFo began with a simple observation: owning a premium home in India’s top cities had quietly become a second job. Between finding tenants, chasing rent, coordinating repairs and watching deposits sit idle, the asset that was meant to create freedom was doing the opposite.",
  "So we built YoFo (Your Own Freedom) as a single, accountable relationship that wraps property management, assured rentals and wealth integration into one ecosystem. Owners keep the asset and the upside; we absorb the operational weight.",
  "Today, YoFo serves owners and tenants across Bengaluru’s tier-1 communities, from Whitefield to Rajajinagar, with a simple promise: real estate is the asset; freedom is the product.",
];

const leader: { name: string; role: string; quote: string; about: string } = {
  name: "Poojaa Gopinath",
  role: "Director & CXO, YoFo Homes",
  quote:
    "Every key we hold carries a family’s trust. I built YoFo so that handing over your home feels like gaining a partner, not losing control. Your peace of mind is the only return I measure personally.",
  about:
    "For Poojaa, property has never been about square footage; it is about the quiet confidence of owners who know their home is cared for and their capital is working. As Director & CXO, she walks every property YoFo onboards, meets owners personally before the first agreement is signed, and reviews each month’s settlements herself. Under her leadership, YoFo pairs meticulous, hotel-grade asset care with the discipline of the BHuME Pay land-backed engine, so that every family who trusts us with a home, or moves into one, feels genuinely looked after. Her door, and her WhatsApp, stay open.",
};

const vision: { eyebrow: string; title: string; paras: string[] } = {
  eyebrow: "Our Vision",
  title: "Real estate is the asset. Freedom is the product.",
  paras: [
    "We envision a future where owning a premium home never feels like a second job, where every rupee attached to that home, including the deposit that would otherwise sit idle, works as hard as the people who earned it.",
    "Over the coming years, YoFo will grow into India’s most trusted residential ecosystem: assured rentals, professional management and land-backed wealth integration, unified under one accountable relationship, for owners and for the tenants who call these homes their own.",
  ],
};

function Counter({ value, suffix, prefix, label }: Stat) {
  const shown = useTween(value, 900);
  return (
    <div className="v2-stat">
      <b>
        {prefix}
        {shown}
        {suffix}
      </b>
      <span>{label}</span>
    </div>
  );
}

export function About() {
  return (
    <section className="v2-sec" id="about">
      <div className="v2-wrap">
        <div className="v2-vision rv">
          <div className="v2-vision-copy">
            <p className="eyebrow">{vision.eyebrow}</p>
            <h2>
              {vision.title.split(".")[0]}. <em>{vision.title.split(".")[1].trim()}.</em>
            </h2>
            <p className="sec-sub" style={{ maxWidth: "56ch" }}>
              {vision.paras[0]}
            </p>
          </div>
          <div className="v2-vision-collage" aria-hidden="true">
            <figure className="a">
              <SiteImage src="/media/sunrise-window.jpg" alt="" />
            </figure>
            <figure className="b">
              <SiteImage src="/media/interior-kitchen.jpg" alt="" />
            </figure>
            <figure className="c">
              <SiteImage src="/media/midday-lake.jpg" alt="" />
            </figure>
          </div>
        </div>
        <div className="v2-stats rv">
          {stats.map((s) => (
            <Counter key={s.label} {...s} />
          ))}
        </div>
        <div className="v2-story rv">
          {story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="v2-values rv">
          {values.map((v) => (
            <div key={v.title}>
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
        <div className="v2-leader rv">
          <span className="av" aria-hidden="true">
            {leader.name.charAt(0)}
          </span>
          <div>
            <blockquote className="v2-leader-quote">“{leader.quote}”</blockquote>
            <b>{leader.name}</b>
            <span>{leader.role}</span>
            <p>{leader.about}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
