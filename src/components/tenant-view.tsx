"use client";

import { BHUME_URL } from "@/lib/site";
import { scrollToId } from "@/lib/hooks";
import type { CSSProperties } from "react";

interface TenantSolution {
  id: "standard" | "invest" | "finance";
  tag: string;
  title: string;
  text: string;
  steps: string[];
  cta: string;
}

interface TenantContent {
  eyebrow: string;
  title: string;
  question: string;
  solutions: TenantSolution[];
}

const tenant: TenantContent = {
  eyebrow: "For Tenants",
  title: "Love the home. Not the numbers?",
  question: "What’s stopping you from moving in?",
  solutions: [
    {
      id: "standard",
      tag: "Solution 01 · YoFo Standard Deposit Plan",
      title: "Simple when it’s simple.",
      text: "The classic route: pay the standard deposit and rent, and move straight in. Everything is handled professionally so you never chase paperwork or vendors.",
      steps: [
        "Pay the standard deposit and first month’s rent.",
        "We complete documentation, verification and the agreement.",
        "Move in. Maintenance and support stay with us throughout.",
      ],
      cta: "Proceed with Standard",
    },
    {
      id: "invest",
      tag: "Solution 02 · YoFo Earning through BHuME Pay Investment Plan",
      title: "Make your money work alongside your home.",
      text: "Instead of letting your deposit sit idle, an eligible amount is placed with BHuME Pay, our land asset-backed platform. The indicative earnings can offset a meaningful part of your rent every month.",
      steps: [
        "Choose an eligible amount to place with BHuME Pay.",
        "It is deployed against curated, documented land assets.",
        "Earnings accrue at an indicative ~1.67% per month (~20% a year).",
        "Use the earnings to offset your rent, or let them compound.",
      ],
      cta: "Explore BHuME Pay Invest",
    },
    {
      id: "finance",
      tag: "Solution 03 · YoFo Deposit Financing Plan",
      title: "Don’t let the deposit stop you from moving in.",
      text: "Pay only a part of the deposit upfront; the balance is financed through our lending partners and repaid in easy monthly instalments alongside your rent.",
      steps: [
        "Share a few details for a quick eligibility check.",
        "Pay a part upfront (for example ₹2L on a ₹5L deposit).",
        "Our lending partner finances the balance directly.",
        "Repay in easy EMIs bundled with your monthly rent.",
      ],
      cta: "Check my eligibility",
    },
  ],
};

const rvd = (ms: number) => ({ "--rvd": `${ms}ms` }) as CSSProperties;

export function TenantView() {
  const o = tenant;
  return (
    <section className="v2-sec" id="ways-in">
      <div className="v2-wrap">
        <div className="v2-head rv">
          <p className="eyebrow">{o.eyebrow}</p>
          <h2>
            {o.title.split("?")[0]}
            <em>?</em>
          </h2>
          <p className="sec-sub">{o.question}</p>
        </div>
        <div className="v2-tcards">
          {o.solutions.map((s, i) => (
            <article key={s.id} className="v2-tcard rv" style={rvd(i * 90)}>
              <span className="tag">{s.tag}</span>
              <h3 className="serif">{s.title}</h3>
              <p>{s.text}</p>
              <div className="how">
                <span className="how-k">How it works</span>
                <ol>
                  {s.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="figs">
                {s.id === "standard" && (
                  <>
                    <div>
                      <span>Monthly rent</span>
                      <b>₹1,00,000</b>
                    </div>
                    <div>
                      <span>Standard deposit</span>
                      <b>₹5,00,000</b>
                    </div>
                  </>
                )}
                {s.id === "invest" && (
                  <>
                    <div>
                      <span>Illustrative monthly return</span>
                      <b>Up to 1.67%</b>
                    </div>
                    <div>
                      <span>Illustrative annual return</span>
                      <b>~20%</b>
                    </div>
                  </>
                )}
                {s.id === "finance" && (
                  <>
                    <div>
                      <span>Required deposit</span>
                      <b>₹5,00,000</b>
                    </div>
                    <div>
                      <span>Your upfront / financed</span>
                      <b>₹2L / ₹3L</b>
                    </div>
                  </>
                )}
              </div>
              <button
                className="btn"
                onClick={() => scrollToId(s.id === "invest" ? "earnings" : "contact")}
              >
                {s.cta}
              </button>
              {s.id === "invest" && (
                <a className="tcard-ext" href={BHUME_URL} target="_blank" rel="noopener noreferrer">
                  Visit the BHuME Pay website ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
