"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { scrollToId } from "@/lib/hooks";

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
  onHome?: () => void;
  propsActive: boolean;
};

export function Header({ tab, onTab, onAbout, onHome, propsActive }: HeaderProps) {
  const current = usePathname() === "/properties" ? "page" : undefined;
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
    scrollToId("contact");
  };

  return (
    <header className={`v2-hdr ${scrolled || menuOpen || propsActive ? "solid" : ""}`}>
      <div className="v2-hdr-in">
        <Link
          className="v2-brand"
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            setMenuOpen(false);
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
        <nav className="v2-nav" aria-label="Audience">
          {TABS.map((t) => (
            <button key={t.id} className={!propsActive && tab === t.id ? "on" : ""} onClick={() => onTab(t.id)}>
              {t.label}
            </button>
          ))}
          <Link className={`v2-about ${propsActive ? "on" : ""}`} href="/properties" aria-current={current}>
            Properties
          </Link>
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
          <Link
            className={propsActive ? "on" : ""}
            href="/properties"
            aria-current={current}
            onClick={() => setMenuOpen(false)}
          >
            Properties
          </Link>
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
