"use client";

import { useEffect, useState } from "react";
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
import { useReveal, scrollToId } from "@/lib/hooks";

const TAB_TITLES: Record<Tab, string> = {
  owners: "YoFo Homes for Owners: Assured Rentals & Wealth Engine",
  tenants: "YoFo Homes for Tenants: Live in a YoFo Home",
  bhumepay: "BHuME Pay × YoFo Homes: Your Money, Put to Work",
};

export function SiteShell() {
  const [tab, setTab] = useState<Tab>("owners");
  const [properties, setProperties] = useState(false);
  useReveal([tab, properties]);

  const onTab = (next: Tab) => {
    setTab(next);
    setProperties(false);
    document.title = `${TAB_TITLES[next]} | YoFo Homes: Your Own Freedom`;
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const onProperties = () => {
    setProperties(true);
    document.title = "Properties in Bengaluru | YoFo Homes: Your Own Freedom";
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const onAbout = () => {
    setProperties(false);
    requestAnimationFrame(() => scrollToId("about"));
  };

  useEffect(() => {
    // Deep links from standalone routes (/#tenants, /#properties, ...) open the matching view.
    const h = window.location.hash.slice(1);
    if (h === "owners" || h === "tenants" || h === "bhumepay") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read location.hash after hydration
      setTab(h);
    } else if (h === "properties") {
      setProperties(true);
    } else if (h === "about") {
      requestAnimationFrame(() => scrollToId("about"));
    }
  }, []);

  return (
    <div className="v2">
      <Header tab={tab} onTab={onTab} onAbout={onAbout} onProperties={onProperties} propsActive={properties} />
      <main>
        {properties ? (
          <>
            <Properties />
            <Enquiry />
          </>
        ) : (
          <>
            <Hero tab={tab} onTab={onTab} />
            {tab === "owners" && (
              <>
                <Problem />
                <AssuredModel />
                <Estimator kicker="The BHuME Pay Advantage" title={["What this could look like", "for you."]} />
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
                <Estimator kicker="The BHuME Pay Advantage" title={["What this could look like", "for you."]} />
                <HowItWorks />
                <Process tab={tab} />
                <CtaBand />
              </>
            )}
            {tab === "bhumepay" && (
              <>
                <BhumeView />
                <Estimator kicker="Land Asset-Backed. Structured. Transparent." title={["See what your deposit", "could earn."]} />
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
      <Footer onTab={onTab} onAbout={onAbout} onProperties={onProperties} />
      <CallbackModal />
    </div>
  );
}
