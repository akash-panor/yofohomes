"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { SiteImage } from "@/components/site-image";

export type Tab = "owners" | "tenants" | "bhumepay";

const heroCopy = {
  owner: {
    eyebrow: "For Property Owners",
    title: ["Assured rent.", "A deposit that earns."],
    sub: "Guaranteed rent, even in vacancy, plus a 3-month upfront deposit paid to you on signing. YoFo manages everything: tenant, rent, maintenance, compliance.",
    primary: "Get Your Free Property Assessment",
    secondary: "See how it works",
    note: "For premium residential properties in select locations.",
    badge: "Assured Rental. A model no other company offers",
  },
  tenant: {
    eyebrow: "For Tenants",
    title: ["Love the home.", "Not the numbers?"],
    sub: "YoFo gives you more ways to move into the home you want, with flexible solutions designed around your rent and upfront deposit.",
    primary: "Explore your options",
    secondary: "How it works",
    note: "Verified, professionally managed homes only.",
  },
  bhumipe: {
    eyebrow: "The BHuME Pay Advantage",
    title: ["Your money,", "put to work."],
    sub: "Through BHuME Pay, the deposit sitting with your property goes to work, earning up to 1.67% every month, completely separate from your rent.",
    primary: "See what it could earn",
    secondary: "How BHuME Pay works",
    note: "Land asset-backed. Structured. Transparent.",
  },
};

const tabContentKey: Record<Tab, "owner" | "tenant" | "bhumipe"> = {
  owners: "owner",
  tenants: "tenant",
  bhumepay: "bhumipe",
};

const locations = ["Whitefield", "Rajajinagar", "Hennur", "Indiranagar", "Other"];

const propertyTypes = ["Apartment", "Villa", "Penthouse", "Plot"];

const configurations = ["1 BHK", "2 BHK", "3 BHK", "4 BHK+"];

const rentRanges = ["Under ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹2,00,000", "₹2,00,000+"];

const investmentRanges = ["₹5L – ₹10L", "₹10L – ₹25L", "₹25L – ₹50L", "₹50L+"];

const tabLabels: Record<Tab, string> = {
  owners: "For Owners",
  tenants: "For Tenants",
  bhumepay: "BHuME Pay",
};

const heroImages: Record<Tab, string> = {
  owners: "/media/hero-owners-4k.jpg",
  tenants: "/media/hero-tenants-2k.jpg",
  bhumepay: "/media/hero-bhume-2k.jpg",
};

const TABS: Tab[] = ["owners", "tenants", "bhumepay"];

const ArrowIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M3 11L11 3M5 3h6v6" strokeLinecap="round" />
  </svg>
);

export function Hero({ tab, onTab }: { tab: Tab; onTab: (tab: Tab) => void }) {
  const copy = heroCopy[tabContentKey[tab]];
  const [location, setLocation] = useState(locations[0]);
  const [propertyType, setPropertyType] = useState(propertyTypes[0]);
  const [rentRange, setRentRange] = useState(rentRanges[1]);
  const [investmentRange, setInvestmentRange] = useState(investmentRanges[1]);
  const [configuration, setConfiguration] = useState(configurations[1]);

  const enquire = () => {
    const who =
      tab === "owners"
        ? "a property owner"
        : tab === "tenants"
          ? "a tenant"
          : "an investor (BHuME Pay)";
    const details =
      tab === "bhumepay"
        ? `Investment range: ${investmentRange}.`
        : `Location: ${location}. Property type: ${propertyType}. ${tab === "owners" ? "Expected rent" : "Rent range"}: ${rentRange}. Configuration: ${configuration}.`;
    const message = `Hi YoFo Homes! I am ${who}. ${details} I'd like to enquire.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener",
    );
  };

  const scrollToEarnings = () => {
    document.getElementById("earnings")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="v2-hero" id="top">
      <div className="v2-hero-bgs">
        {TABS.map((t) => (
          <SiteImage
            key={t}
            src={heroImages[t]}
            alt=""
            sizes="100vw"
            quality={80}
            className={tab === t ? "on" : ""}
            priority={t === "owners"}
          />
        ))}
      </div>
      <div className="v2-hero-veil" />
      <div className="v2-hero-in">
        <div className="v2-hero-copy" key={tab}>
          <h1>
            {copy.title[0]}
            <br />
            {copy.title[1]}
          </h1>
          {tab === "owners" ? (
            <>
              <p className="v2-promise">
                <mark>Guaranteed rent</mark>, even in vacancy, plus a{" "}
                <mark>3-month upfront deposit</mark> paid to you on signing.
              </p>
              <div className="v2-proof">
                <span>
                  <b>100%</b> vacancy risk absorbed*
                </span>
                <span>
                  <b>10%</b> flat, transparent fee
                </span>
                <span>
                  <b>1.67%</b> monthly deposit earnings
                </span>
              </div>
              <p className="v2-sub">
                YoFo manages everything: tenant, rent, maintenance, compliance.
              </p>
            </>
          ) : (
            <p className="v2-sub">{copy.sub}</p>
          )}
        </div>
        <div className="v2-bar" key={`bar-${tab}`}>
          <div className="v2-bar-tabs" role="tablist" aria-label="I am">
            {TABS.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                className={tab === t ? "on" : ""}
                onClick={() => onTab(t)}
              >
                {tabLabels[t]}
              </button>
            ))}
          </div>
          <div className="v2-bar-fields">
            {tab !== "bhumepay" ? (
              <>
                <label className="v2-field">
                  <span>Location</span>
                  <select
                    name="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  >
                    {locations.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label className="v2-field">
                  <span>Property Type</span>
                  <select
                    name="propertyType"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                  >
                    {propertyTypes.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label className="v2-field">
                  <span>{tab === "owners" ? "Expected Rent" : "Rent Range"}</span>
                  <select
                    name="rentRange"
                    value={rentRange}
                    onChange={(e) => setRentRange(e.target.value)}
                  >
                    {rentRanges.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label className="v2-field">
                  <span>Configuration</span>
                  <select
                    name="configuration"
                    value={configuration}
                    onChange={(e) => setConfiguration(e.target.value)}
                  >
                    {configurations.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <label className="v2-field grow">
                <span>Investment Range</span>
                <select
                  name="investmentRange"
                  value={investmentRange}
                  onChange={(e) => setInvestmentRange(e.target.value)}
                >
                  {investmentRanges.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            )}
            {tab === "bhumepay" ? (
              <button className="v2-bar-cta" onClick={scrollToEarnings}>
                See what it earns
                <ArrowIcon />
              </button>
            ) : (
              <button className="v2-bar-cta" onClick={enquire}>
                Enquire on WhatsApp
                <ArrowIcon />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
