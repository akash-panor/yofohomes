"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Header, type Tab } from "@/components/header";
import { Footer } from "@/components/footer";
import { CallbackModal } from "@/components/callback-modal";

// Header/footer for standalone routes: nav actions go to /properties or back to a home-page view via the hash.
export function PropertyChrome({
  children,
  back = { href: "/properties", label: "Back to properties" },
}: {
  children: ReactNode;
  /** null: no back control (the discovery page itself). */
  back?: { href: string; label: string } | null;
}) {
  const router = useRouter();
  const go = (hash: string) => router.push(`/#${hash}`);
  const onTab = (t: Tab) => go(t);
  const onAbout = () => go("about");
  return (
    <div className="v2 pd-page">
      <Header tab="owners" onTab={onTab} onAbout={onAbout} propsActive />
      <main>{children}</main>
      <Footer onTab={onTab} onAbout={onAbout} />
      <CallbackModal backHref={back?.href} backLabel={back?.label} />
    </div>
  );
}
