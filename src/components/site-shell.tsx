"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { Header, type Tab } from "@/components/header";
import { Estimator } from "@/components/estimator";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { AssuredModel } from "@/components/assured-model";
import { OwnerEarnings } from "@/components/earnings-owners";
import { HowItWorks } from "@/components/how-it-works";
import { Process } from "@/components/process";
import { OwnerExtras } from "@/components/owner-extras";
import { CtaBand } from "@/components/cta-band";
import { TenantView } from "@/components/tenant-view";
import { BhumeView } from "@/components/bhume-view";
import { Faq } from "@/components/faq";
import { About } from "@/components/about";
import { Enquiry } from "@/components/enquiry";
import { Footer } from "@/components/footer";
import { Properties, type Kind as PropertiesKind } from "@/components/properties";
import { CallbackModal } from "@/components/callback-modal";
import type { Listing } from "@/lib/listings";
import type { Society } from "@/lib/societies";
import { useReveal, scrollToId } from "@/lib/hooks";

const TAB_TITLES: Record<Tab, string> = {
  owners: "YoFo Homes for Owners: Assured Rentals & Wealth Engine",
  tenants: "YoFo Homes for Tenants: Live in a YoFo Home",
  bhumepay: "BHuME Pay × YoFo Homes: Your Money, Put to Work",
};

type View = Tab | "properties" | "listings" | "about";

function currentView(): View {
  const hash = window.location.hash.slice(1);
  switch (hash) {
    case "tenants":
    case "bhumepay":
    case "properties":
    case "listings":
    case "about":
      return hash;
    default:
      return "owners";
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  window.addEventListener("yofo-view-change", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
    window.removeEventListener("yofo-view-change", notify);
  };
}

const serverView = () => "owners" as const;

function navigate(view: View, scroll = true) {
  const url = new URL(window.location.href);
  url.hash = view === "owners" ? "" : view;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event("yofo-view-change"));
  if (scroll && view !== "about") window.scrollTo({ top: 0, behavior: "instant" });
  if (view === "about") requestAnimationFrame(() => scrollToId("about"));
}

export function SiteShell({ listings, societies }: { listings: Listing[]; societies: Society[] }) {
  const view = useSyncExternalStore(subscribe, currentView, serverView);
  const properties = view === "properties" || view === "listings";
  const tab = view === "tenants" || view === "bhumepay" ? view : "owners";
  useReveal([view]);

  useLayoutEffect(() => {
    document.title = properties
      ? "Properties in Bengaluru | YoFo Homes: Your Own Freedom"
      : `${view === "about" ? "About Us" : TAB_TITLES[tab]} | YoFo Homes: Your Own Freedom`;
  }, [view, properties, tab]);

  useLayoutEffect(() => {
    function scrollToView() {
      const hash = window.location.hash;
      if (hash === "#about") requestAnimationFrame(() => scrollToId("about"));
      else if (hash === "#owners" || currentView() !== "owners") {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
    scrollToView();
    window.addEventListener("hashchange", scrollToView);
    return () => window.removeEventListener("hashchange", scrollToView);
  }, []);

  const onTab = (next: Tab) => navigate(next);
  const onProperties = () => navigate("properties");
  const onAbout = () => navigate("about");
  const onHome = () => navigate("owners");
  const onFooterHome = () => {
    if (view !== "owners") return onHome();
    navigate("owners", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const onKindChange = (kind: PropertiesKind) =>
    navigate(kind === "Properties" ? "listings" : "properties", false);

  return (
    <div className="v2">
      <Header
        tab={tab}
        onTab={onTab}
        onAbout={onAbout}
        onProperties={onProperties}
        onHome={onHome}
        propsActive={properties}
      />
      <main>
        {properties ? (
          <>
            <Properties
              key={view}
              listings={listings}
              societies={societies}
              kind={view === "listings" ? "Properties" : "Societies"}
              onKindChange={onKindChange}
            />
            <Enquiry />
          </>
        ) : (
          <>
            <Hero tab={tab} onTab={onTab} />
            {tab === "owners" && (
              <>
                <Problem />
                <AssuredModel />
                <Estimator
                  kicker="The BHuME Pay Advantage"
                  title={["What this could look like", "for you."]}
                />
                <OwnerEarnings />
                <HowItWorks />
                <Process tab={tab} />
                <OwnerExtras />
                <CtaBand />
              </>
            )}
            {tab === "tenants" && (
              <>
                <TenantView />
                <Estimator
                  kicker="The BHuME Pay Advantage"
                  title={["What this could look like", "for you."]}
                />
                <HowItWorks />
                <Process tab={tab} />
                <CtaBand />
              </>
            )}
            {tab === "bhumepay" && (
              <>
                <BhumeView />
                <Estimator
                  kicker="Land Asset-Backed. Structured. Transparent."
                  title={["See what your deposit", "could earn."]}
                />
                <Process tab={tab} />
                <CtaBand />
              </>
            )}
            <Faq tab={tab} />
            <About />
            <Enquiry />
          </>
        )}
      </main>
      <Footer onTab={onTab} onAbout={onAbout} onProperties={onProperties} onHome={onFooterHome} />
      <CallbackModal />
    </div>
  );
}
