"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { SUPPORT_EMAIL, WHATSAPP_ENQUIRY_URL } from "@/lib/site";
import { scrollToId } from "@/lib/hooks";
import { Logo } from "@/components/logo";

const terms: { h: string; p: string }[] = [
  {
    h: "1. About these Terms",
    p: "These Terms & Conditions govern the use of the YoFo Homes website and the general description of YoFo Homes services. By using this website or submitting an enquiry, you agree to these terms. The website is a commercial summary only; the executed service agreement between you and YoFo Homes prevails over anything stated here.",
  },
  {
    h: "2. Services",
    p: "YoFo Homes provides assured-rental property management, tenant sourcing and related services for premium residential properties in select locations. All services, payouts, deposits and responsibilities are defined exclusively in the agreement executed with each owner or tenant.",
  },
  {
    h: "3. Assured Rental",
    p: "Assured Rental, including guaranteed rent during vacancy and the 3-month upfront deposit paid to owners on signing, applies only as set out in the executed agreement. Vacancy protection begins after the initial 3-month stabilisation period and remains subject to the terms of that agreement.",
  },
  {
    h: "4. BHuME Pay",
    p: "BHuME Pay is an independent, trusted partner of YoFo Homes and an asset-backed investment firm. Any reference to deposit earnings, yields or protection through BHuME Pay is indicative, product-dependent and subject to BHuME Pay’s own terms, underlying policies, eligibility, exclusions and conditions, available on the BHuME Pay website. YoFo Homes is not an insurer, bank or investment adviser and does not itself offer investment products.",
  },
  {
    h: "5. Figures & Illustrations",
    p: "All figures on this website, including indicative monthly yields of approximately 1.67% and any estimator results, are illustrative only and do not constitute a promise, forecast or guarantee of returns. Actual amounts depend on the specific property, agreement and applicable product terms. Imagery on this website is representative.",
  },
  {
    h: "6. No Advice",
    p: "Nothing on this website constitutes financial, investment, insurance, tax or legal advice. You should consult your own advisers before entering into any agreement.",
  },
  {
    h: "7. Enquiries & Communication",
    p: "Details you submit through forms, WhatsApp or callback requests are used solely to respond to your enquiry and, with your consent, to discuss YoFo Homes services with you.",
  },
  {
    h: "8. Intellectual Property",
    p: "All content on this website, including text, design, imagery and the YoFo Homes brand, is the property of YoFo Homes and may not be reproduced without written permission.",
  },
  {
    h: "9. Limitation of Liability",
    p: "YoFo Homes is not liable for any decision taken in reliance on this website’s content, nor for any indirect or consequential loss arising from use of this website. Liability, if any, is governed by the executed agreement.",
  },
  {
    h: "10. Changes",
    p: "YoFo Homes may update these terms and the website content at any time. The version published on this page at the time of your visit applies.",
  },
  {
    h: "11. Jurisdiction",
    p: "These terms are governed by the laws of India. Courts at Bengaluru, Karnataka have exclusive jurisdiction.",
  },
];

interface FooterProps {
  onTab: (tab: "owners" | "tenants" | "bhumepay") => void;
  onAbout: () => void;
  onHome?: () => void;
  /** Home page only: switch to the Societies view in place (hash-only links do not notify it). */
  onSocieties?: () => void;
}

// Server snapshot is a fixed year so prerender stays deterministic; client corrects on hydrate.
const subscribe = () => () => {};
const clientYear = () => new Date().getFullYear();
const serverYear = () => 2026;

export function Footer({ onTab, onAbout, onHome, onSocieties }: FooterProps) {
  const year = useSyncExternalStore(subscribe, clientYear, serverYear);
  const [showTerms, setShowTerms] = useState(false);
  useEffect(() => {
    document.body.style.overflow = showTerms ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showTerms]);
  return (
    <footer className="v2-foot">
      <div className="v2-wrap">
        <div className="v2-foot-grid">
          <div>
            <Link
              className="v2-brand"
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                if (onHome) {
                  e.preventDefault();
                  onHome();
                }
              }}
            >
              <Logo size={34} />
              <span>
                YoFo Homes
                <i>Your Own Freedom</i>
              </span>
            </Link>
            <p>
              Exclusive. Move. Stay. Belong. Assured rental property management for tier-1 homes.
            </p>
          </div>
          <div>
            <h5>Who it&apos;s for</h5>
            <button onClick={() => onTab("owners")}>For Owners</button>
            <button onClick={() => onTab("tenants")}>For Tenants</button>
            <button onClick={() => onTab("bhumepay")}>BHuME Pay</button>
          </div>
          <div>
            <h5>Company</h5>
            <Link href="/properties">Properties</Link>
            <Link
              href="/#properties"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                if (onSocieties) {
                  e.preventDefault();
                  onSocieties();
                }
              }}
            >
              Societies
            </Link>
            <button onClick={onAbout}>About Us</button>
            <button onClick={() => scrollToId("contact")}>Contact</button>
            <button onClick={() => setShowTerms(true)}>Terms & Conditions</button>
          </div>
          <div>
            <h5>Reach us</h5>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer">
              Chat with us on WhatsApp
            </a>
            <span>Bengaluru, India</span>
          </div>
        </div>
        <div className="v2-foot-legal">
          <p>
            © {year} YoFo Homes. All rights reserved. Indicative yields are
            product-dependent.{" "}
            <button className="v2-legal-link" onClick={() => setShowTerms(true)}>
              Terms & Conditions
            </button>{" "}
            apply.
          </p>
        </div>
      </div>
      {showTerms && (
        <div
          className="v2-terms-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Terms and Conditions"
          onClick={() => setShowTerms(false)}
        >
          <div className="v2-terms" onClick={(e) => e.stopPropagation()}>
            <div className="v2-terms-head">
              <div>
                <p className="eyebrow">YoFo Homes</p>
                <h3>Terms & Conditions</h3>
              </div>
              <button
                className="v2-terms-close"
                onClick={() => setShowTerms(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="v2-terms-body">
              {terms.map((t) => (
                <div key={t.h}>
                  <h4>{t.h}</h4>
                  <p>{t.p}</p>
                </div>
              ))}
              <p className="v2-terms-note">
                Last updated: September 2026 · YoFo Homes, Bengaluru, India
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
