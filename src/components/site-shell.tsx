"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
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
import { Properties } from "@/components/properties";
import { CallbackModal } from "@/components/callback-modal";
import type { Society } from "@/lib/societies";
import { useReveal, scrollToId } from "@/lib/hooks";

const TAB_TITLES: Record<Tab, string> = {
  owners: "YoFo Homes for Owners: Assured Rentals & Wealth Engine",
  tenants: "YoFo Homes for Tenants: Live in a YoFo Home",
  bhumepay: "BHuME Pay × YoFo Homes: Your Money, Put to Work",
};

type View = Tab | "properties" | "about";

function currentView(): View {
  const hash = window.location.hash.slice(1);
  switch (hash) {
    case "tenants":
    case "bhumepay":
    case "properties":
    case "about":
      return hash;
    case "listings": // legacy link; the effect below replaces it with /properties
      return "properties";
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

export function SiteShell({ societies }: { societies: Society[] }) {
  const router = useRouter();
  const view = useSyncExternalStore(subscribe, currentView, serverView);
  const properties = view === "properties";
  const tab = view === "tenants" || view === "bhumepay" ? view : "owners";
  useReveal([view]);

  useLayoutEffect(() => {
    document.title = properties
      ? "Societies in Bengaluru | YoFo Homes: Your Own Freedom"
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

  useEffect(() => {
    // Old /#listings links (servers never see hashes) now live at /properties.
    const legacy = () => {
      if (window.location.hash === "#listings") router.replace("/properties");
    };
    legacy();
    window.addEventListener("hashchange", legacy);
    return () => window.removeEventListener("hashchange", legacy);
  }, [router]);

  const onTab = (next: Tab) => navigate(next);
  const onAbout = () => navigate("about");
  const onHome = () => navigate("owners");
  const onFooterHome = () => {
    if (view !== "owners") return onHome();
    navigate("owners", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="v2">
      <Header tab={tab} onTab={onTab} onAbout={onAbout} onHome={onHome} propsActive={properties} />
      <main>
        {properties ? (
          <>
            <Properties key={view} societies={societies} />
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
      <Footer
        onTab={onTab}
        onAbout={onAbout}
        onHome={onFooterHome}
        onSocieties={() => navigate("properties")}
      />
      <CallbackModal />
    </div>
  );
}
