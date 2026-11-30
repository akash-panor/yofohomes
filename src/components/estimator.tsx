"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { useTween } from "@/lib/hooks";
import { formatINR } from "@/lib/format";
import { BHUME_URL } from "@/lib/site";

const DEPOSIT_COPY = {
    eyebrow: "Deposit Earnings",
    paras: [
      "Every property owner already has a deposit just sitting idle which has to be returned back to the tenant when they move out. You can now earn an extra passive income instead of having the money that would otherwise just sit there, waiting to be returned. Through BHuME Pay, our trusted asset-backed investment partner, that same deposit goes to work for you instead: earning up to 1.67% every month, roughly 20% over a year*, completely separate from your rent.",
      "For comparison, most savings accounts earn a few percent a year. Your YoFo deposit, through BHuME Pay, earns several times that, automatically, with nothing for you to track or manage. Full structure, terms and risk details are on the BHuME Pay website.",
    ],
    closing:
      "That’s not small change. For many owners, it’s the difference between a rent cheque, and a rent cheque plus a family holiday, a year of school fees, or a healthy addition to savings, every single year.",
    effortless:
      "And you don’t have to do anything to make it happen. The moment your deposit lands with BHuME Pay, it starts earning automatically, every month, for as long as you’re with YoFo.",
    footnote:
      "*Illustrative figures based on indicative returns. Actual deposit and earnings depend on your specific property and agreement.",
};
const MONTHLY_RATE = 0.0167;
const SAVINGS_RATE = 0.03;

const MIN = 1e5;
const MAX = 5e6;
const STEP = 5e4;
const PRESETS = [5e5, 1e6, 15e5, 2e6, 25e5];

// Gauge geometry
const CX = 170;
const CY = 148;
const R = 116;
const START = -210;
const END = 30;
const ARC_LEN = ((END - START) / 360) * 2 * Math.PI * R;

function polar(deg: number, r: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

function arcPath(from: number, to: number, r: number) {
  const [x1, y1] = polar(from, r);
  const [x2, y2] = polar(to, r);
  return `M ${x1} ${y1} A ${r} ${r} 0 1 1 ${x2} ${y2}`;
}

type EstimatorProps = {
  kicker?: string;
  title?: [string, string];
};

export function Estimator({
  kicker = "The BHuME Pay Advantage",
  title = ["What this could look like", "for you."],
}: EstimatorProps) {
  const [deposit, setDeposit] = useState(5e5);
  const monthly = deposit * MONTHLY_RATE;
  const annual = deposit * 0.2;
  const savings = deposit * SAVINGS_RATE;
  const monthlyTween = useTween(monthly);
  const annualTween = useTween(annual);
  const frac = (deposit - MIN) / (MAX - MIN);
  const angle = START + frac * (END - START);
  const dash = ARC_LEN * frac;
  const yofoShare = useMemo(() => Math.max(2, Math.round((annual / (annual + savings)) * 100)), [annual, savings]);

  return (
    <section className="section deep" id="earnings">
      <div className="wrap">
        <div className="sec-head rv">
          <p className="eyebrow">{DEPOSIT_COPY.eyebrow}</p>
          <h2 className="sec-title">
            {title[0]} <em>{title[1]}</em>
          </h2>
        </div>
        <div className="est rv">
          <div className="est-grid">
            <div className="est-copy">
              <p className="eyebrow">{kicker}</p>
              <h3 className="serif">
                Your deposit was always going to sit somewhere. <em>Now it earns.</em>
              </h3>
              {DEPOSIT_COPY.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p>{DEPOSIT_COPY.closing}</p>
              <p>{DEPOSIT_COPY.effortless}</p>
              <p className="foot">{DEPOSIT_COPY.footnote}</p>
            </div>
            <div className="est-meter" aria-label="Deposit earnings estimator">
              <svg className="meter-svg" viewBox="0 0 340 226" role="img" aria-label={`Monthly earning ${formatINR(monthly)}`}>
                <defs>
                  <linearGradient id="meterGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--gold-2)" />
                    <stop offset="100%" stopColor="var(--gold)" />
                  </linearGradient>
                </defs>
                <path className="meter-arc-bg" d={arcPath(START, END, R)} fill="none" strokeWidth="7" strokeLinecap="round" />
                <path
                  className="meter-arc-fill"
                  d={arcPath(START, END, R)}
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${Math.max(dash, 0.001)} ${ARC_LEN}`}
                />
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const a = START + t * (END - START);
                  const [x1, y1] = polar(a, R - 10);
                  const [x2, y2] = polar(a, R - 17);
                  const [tx, ty] = polar(a, R - 27);
                  return (
                    <g key={t}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,.25)" strokeWidth="1.2" />
                      <text className="meter-tick" x={tx} y={ty} textAnchor="middle" dominantBaseline="middle">
                        {t === 0 ? "₹1L" : t === 1 ? "₹50L" : ""}
                      </text>
                    </g>
                  );
                })}
                <g className="meter-needle" style={{ transform: `rotate(${angle + 90}deg)` }}>
                  <line x1={CX} y1={CY} x2={CX} y2={CY - R + 26} stroke="var(--gold)" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx={CX} cy={CY - R + 26} r="4.5" fill="var(--gold)" />
                </g>
                <circle cx={CX} cy={CY} r="6.5" fill="var(--gold)" />
                <text className="meter-lbl" x={CX} y={CY - 62} textAnchor="middle">
                  Est. monthly earning
                </text>
                <text className="meter-val" x={CX} y={CY - 30} textAnchor="middle">
                  {formatINR(monthlyTween)}
                </text>
              </svg>
              <div className="est-range">
                <input
                  type="range"
                  min={MIN}
                  max={MAX}
                  step={STEP}
                  value={deposit}
                  aria-label="Deposit amount"
                  style={{ "--fill": `${frac * 100}%` } as CSSProperties}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                />
              </div>
              <div className="est-chips">
                {PRESETS.map((v) => (
                  <button key={v} className={deposit === v ? "on" : ""} onClick={() => setDeposit(v)}>
                    {formatINR(v).replace("₹", "₹ ")}
                  </button>
                ))}
              </div>
              <div className="meter-rows">
                <div className="mrow">
                  <span>Your deposit</span>
                  <b>{formatINR(deposit)}</b>
                </div>
                <div className="mrow hero-row">
                  <span>Monthly earning (~1.67%)</span>
                  <b>~{formatINR(monthlyTween)}</b>
                </div>
                <div className="mrow">
                  <span>Annual earning (~20%)</span>
                  <b>~{formatINR(annualTween)}</b>
                </div>
              </div>
              <div className="est-vs" aria-label="Comparison with a savings account">
                <div className="vs-bar">
                  <i className="vs-save" style={{ flexGrow: 100 - yofoShare }} />
                  <i className="vs-yofo" style={{ flexGrow: yofoShare }} />
                </div>
                <div className="vs-legend">
                  <span>Typical savings a/c: ~{formatINR(savings)}/yr</span>
                  <span>
                    YoFo ×{" "}
                    <a className="vs-bp-link" href={BHUME_URL} target="_blank" rel="noopener noreferrer">
                      BHuME Pay ↗
                    </a>
                    : <b>~{formatINR(annual)}/yr</b>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
