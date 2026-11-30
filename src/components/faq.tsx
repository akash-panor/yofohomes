"use client";

import { useEffect, useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    q: "What does YOFO stand for?",
    a: "Your Own Freedom. It represents the experience we aim to create for property owners: ownership without the operational burden.",
  },
  {
    q: "What properties does YoFo accept?",
    a: "YoFo focuses on premium, tier-1 residential developments. Every property is evaluated and verified before onboarding.",
  },
  {
    q: "Does YoFo guarantee rent?",
    a: "Yes. Under Assured Rental, your rent is guaranteed even in vacancy. After the initial 3-month stabilisation period, YoFo absorbs 100% of vacancy risk, per the executed agreement.",
  },
  {
    q: "What is the 1.67% monthly yield?",
    a: "Under the applicable wealth arrangement with BHuME Pay, our trusted asset-backed investment partner, eligible deployed capital earns an indicative additional yield of approximately 1.67% monthly, roughly 20% over a year. Full structure, terms and risk details are on the BHuME Pay website.",
  },
  {
    q: "What happens if my property is vacant?",
    a: "Under Assured Rental, YoFo absorbs 100% of vacancy risk after the initial 3-month stabilisation period, and your monthly payout continues uninterrupted, per the executed agreement.",
  },
  {
    q: "How much is the upfront deposit, and who pays it?",
    a: "YoFo pays you, the owner, a 3-month upfront deposit immediately upon signing, subject to the final agreement.",
  },
  {
    q: "Do I still own my property?",
    a: "Absolutely. YoFo manages the property and its rental ecosystem; ownership remains entirely with you.",
  },
  {
    q: "Is YoFo part of BHuME Pay?",
    a: "No. YoFo Homes is an independent assured-rental property-management company. BHuME Pay is our trusted partner, an asset-backed investment firm through which eligible deposits earn high returns, subject to its underlying terms.",
  },
  {
    q: "How do I get started?",
    a: "Start with a free property assessment. We evaluate your asset, validate its market positioning and recommend the appropriate YoFo model, with no obligation.",
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "owners", label: "For Owners" },
  { id: "tenants", label: "For Tenants" },
  { id: "bhumepay", label: "BHuME Pay" },
];

function categoryOf(q: string) {
  const s = q.toLowerCase();
  return s.includes("bhume") || s.includes("deposit") || s.includes("yield")
    ? "bhumepay"
    : s.includes("tenant") || s.includes("rent a") || s.includes("move in")
      ? "tenants"
      : "owners";
}

export function Faq({ tab }: { tab: string }) {
  const [open, setOpen] = useState(0);
  const [filter, setFilter] = useState(tab);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset on tab change, as original
    setFilter(tab);
    setOpen(0);
  }, [tab]);
  const items = faqs.filter((f) => filter === "all" || categoryOf(f.q) === filter);
  return (
    <section className="v2-sec band" id="faq">
      <div className="v2-wrap">
        <div className="v2-head center rv">
          <p className="eyebrow">You Have Questions</p>
          <h2>
            We have <em>answers.</em>
          </h2>
        </div>
        <div className="v2-faq-filters rv">
          {filters.map((f) => (
            <button
              key={f.id}
              className={filter === f.id ? "on" : ""}
              onClick={() => {
                setFilter(f.id);
                setOpen(0);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="v2-faq-list rv">
          {items.map((f, i) => (
            <div key={f.q} className={`v2-faq ${open === i ? "on" : ""}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span>{open === i ? "−" : "+"}</span>
              </button>
              <div className="ans">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
