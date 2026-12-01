"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Header, type Tab } from "@/components/header";
import { Footer } from "@/components/footer";
import { CallbackModal } from "@/components/callback-modal";
import { useReveal } from "@/lib/hooks";

// Header/footer for standalone routes: every nav action goes back to a home-page view via the hash.
export function PropertyChrome({ children }: { children: ReactNode }) {
  const router = useRouter();
  const go = (hash: string) => router.push(`/#${hash}`);
  useReveal([]);
  const onTab = (t: Tab) => go(t);
  const onProperties = () => go("properties");
  const onAbout = () => go("about");
  return (
    <div className="v2 pd-page">
      <Header tab="owners" onTab={onTab} onAbout={onAbout} onProperties={onProperties} propsActive />
      <main>{children}</main>
      <Footer onTab={onTab} onAbout={onAbout} onProperties={onProperties} />
      <CallbackModal backHref="/#listings" backLabel="Back to properties" />
    </div>
  );
}
