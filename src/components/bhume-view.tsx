"use client";

import { BHUME_URL } from "@/lib/site";
import { scrollToId } from "@/lib/hooks";

interface TitleText {
  title: string;
  text: string;
}

interface BhumeContent {
  statement: string;
  statementCta: string;
  features: TitleText[];
  note: string;
  engineStructure: TitleText[];
}

const bhume: BhumeContent = {
  statement:
    "BHuME Pay is our trusted partner, a land asset-backed investment firm through which your deposit earns high returns. Your investment is secured against real land assets.",
  statementCta: "Full structure, terms and risk details: visit the BHuME Pay website",
  features: [
    {
      title: "Real land assets",
      text: "An underlying real-asset approach: tangible value beneath every deployment.",
    },
    {
      title: "Structured protection",
      text: "Subject to the applicable policy or contractual arrangement.",
    },
    {
      title: "Recurring income",
      text: "Designed around structured, recurring income flows.",
    },
    {
      title: "Transparency",
      text: "Clear terms, documentation and applicable conditions.",
    },
  ],
  engineStructure: [
    {
      title: "Source of capital",
      text: "The security deposit sitting with your property is placed with BHuME Pay, instead of lying idle until the tenancy ends.",
    },
    {
      title: "Backed by land",
      text: "Deployed capital is secured against curated, real land assets: tangible, documented value underneath every rupee.",
    },
    {
      title: "The yield",
      text: "The deployment generates an indicative ~1.67% every month, roughly 20% over a year, separate from your rent.",
    },
    {
      title: "Credit & settlement",
      text: "Earnings accrue automatically, every month. When the tenancy ends, the deposit is settled per the agreement and the earnings stay yours.",
    },
  ],
  note: "YoFo Homes is an independent property-management company; it is not the insurer. Any reference to BHuME Pay protection is subject to the applicable underlying policy/contract, eligibility, exclusions, limits, conditions and claims process.",
};

export function BhumeView() {
  return (
    <>
      <section className="v2-sec" id="protection">
        <div className="v2-wrap">
          <div className="v2-bp rv">
            <p className="eyebrow">BHuME Pay × YoFo Homes</p>
            <h3 className="serif">{bhume.statement}</h3>
            <p>
              Every rupee placed with BHuME Pay is secured against curated, real land assets:
              tangible value underneath your capital, with structured income flows and complete
              documentation. Nothing to track. Nothing to manage.
            </p>
            <div className="v2-bp-ctas">
              <button className="btn gold" onClick={() => scrollToId("structure")}>
                See the BHuME Pay wealth-engine structure
              </button>
              <a className="btn ghost" href={BHUME_URL} target="_blank" rel="noopener noreferrer">
                {bhume.statementCta}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M3 11L11 3M5 3h6v6" strokeLinecap="round" />
                </svg>
              </a>
            </div>
          </div>
          <div className="v2-bp-feats rv">
            {bhume.features.map((f) => (
              <div key={f.title}>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <p className="v2-bp-note rv">{bhume.note}</p>
        </div>
      </section>
      <section className="v2-sec" id="structure">
        <div className="v2-wrap">
          <div className="v2-head rv">
            <p className="eyebrow">Wealth-Engine Structure</p>
            <h2>
              How idle capital becomes <em>working capital.</em>
            </h2>
          </div>
          <div className="v2-engine rv">
            {bhume.engineStructure.map((s, i) => (
              <div key={s.title} className="v2-engine-step">
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
