"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";

export type Tab = "owners" | "tenants" | "bhumepay";

export const TABS: { id: Tab; label: string }[] = [
  { id: "owners", label: "For Owners" },
  { id: "tenants", label: "For Tenants" },
  { id: "bhumepay", label: "BHuME Pay" },
];

type HeaderProps = {
  tab: Tab;
  onTab: (tab: Tab) => void;
  onAbout: () => void;
  onProperties: () => void;
  propsActive: boolean;
};

export function Header({ tab, onTab, onAbout, onProperties, propsActive }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goContact = () => {
    setMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`v2-hdr ${scrolled || menuOpen || propsActive ? "solid" : ""}`}>
      <div className="v2-hdr-in">
        <a className="v2-brand" href="#top" onClick={(e) => e.preventDefault()}>
          <Logo size={34} />
          <span>
            YoFo Homes
            <i>Your Own Freedom</i>
          </span>
        </a>
        <nav className="v2-nav" aria-label="Audience">
          {TABS.map((t) => (
            <button key={t.id} className={!propsActive && tab === t.id ? "on" : ""} onClick={() => onTab(t.id)}>
              {t.label}
            </button>
          ))}
          <button className={`v2-about ${propsActive ? "on" : ""}`} onClick={onProperties}>
            Properties
          </button>
          <button className="v2-about" onClick={onAbout}>
            About Us
          </button>
        </nav>
        <div className="v2-hdr-right">
          <button className="v2-cta" onClick={goContact}>
            Request Callback
          </button>
          <button
            className={`v2-burger ${menuOpen ? "open" : ""}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="v2-mnav">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={!propsActive && tab === t.id ? "on" : ""}
              onClick={() => {
                onTab(t.id);
                setMenuOpen(false);
              }}
            >
              {t.label}
            </button>
          ))}
          <button
            className={propsActive ? "on" : ""}
            onClick={() => {
              onProperties();
              setMenuOpen(false);
            }}
          >
            Properties
          </button>
          <button
            onClick={() => {
              onAbout();
              setMenuOpen(false);
            }}
          >
            About Us
          </button>
          <button onClick={goContact}>Request Callback</button>
        </div>
      )}
    </header>
  );
}
