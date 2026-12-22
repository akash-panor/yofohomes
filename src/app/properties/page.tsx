import type { Metadata } from "next";
import Link from "next/link";
import { Discovery } from "@/components/discovery/discovery";
import { Enquiry } from "@/components/enquiry";
import { PropertyChrome } from "@/components/property-chrome";
import { RevealOnMount } from "@/components/reveal-on-mount";
import { getFirstPage } from "@/lib/catalog";
import { fromApplied, isDiscoveryVariant, parseDiscoveryParams } from "@/lib/catalog-query";
import type { DiscoveryInitial } from "@/lib/catalog-types";
import { SITE_NAME } from "@/lib/site";
import "./discovery.css";
import "./results.css";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const TITLE = `Homes for rent in Bengaluru | ${SITE_NAME}`;
const DESCRIPTION =
  "Browse homes for rent in Bengaluru that YoFo Homes manages end to end. Filter by locality, BHK, rent, deposit and availability, with the terms up front.";
const PATH = "/properties";

// Blocking on purpose: the first response is the complete page, results included.
// Behind a <Suspense> boundary the results would stream into a hidden container
// that only JavaScript reveals, and the GET form fallback would show nothing
// without it. Filter changes still navigate in a transition, keeping the
// current results (dimmed) on screen until the new ones are ready.
export const instant = false;

// Metadata comes from the URL alone (no inventory read). Search, filter and invalid
// variants are noindex,follow. Next shallow-merges metadata, so `alternates` here
// replaces the root layout's canonical "/"; `canonical: null` leaves no canonical tag.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const variant = isDiscoveryVariant(await searchParams);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: variant ? null : PATH },
    ...(variant && { robots: { index: false, follow: true } }),
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: PATH,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  };
}

async function load(searchParams: Props["searchParams"]): Promise<DiscoveryInitial> {
  const parsed = parseDiscoveryParams(await searchParams);
  if (!parsed.ok) return { status: "invalid", filters: null, issues: parsed.issues };
  const { filters } = parsed;
  const result = await getFirstPage(filters);
  if (result.ok)
    return { status: "ok", filters: fromApplied(result.data.applied), page: result.data };
  switch (result.error) {
    case "invalid":
      return { status: "invalid", filters, issues: result.issues };
    case "rate_limited":
      return { status: "rate_limited", filters };
    default:
      return { status: "unavailable", filters };
  }
}

export default async function Page({ searchParams }: Props) {
  const initial = await load(searchParams);
  return (
    <PropertyChrome back={null}>
      <section className="v2-sec dc-intro">
        <div className="v2-wrap">
          <div className="v2-head">
            <p className="eyebrow">Properties</p>
            <h1>
              Homes for rent in <em>Bengaluru.</em>
            </h1>
            <p className="sec-sub" style={{ maxWidth: "60ch" }}>
              Homes YoFo manages end to end, with the rent, deposit and terms up front. Looking for
              a community first? <Link href="/#properties">Browse our societies.</Link>
            </p>
          </div>
        </div>
      </section>
      {/* Without JavaScript: show the sidebar's GET form inline on small screens (the sheet
          needs JavaScript), skip the scroll reveal and show the form's own submit button. */}
      <noscript>
        <style>{`@media (max-width:1019px){.v2 .dc-side{display:block;position:static;max-height:none;overflow:visible;margin-bottom:8px}.v2 .dc-filter-btn{display:none}}.v2 .rv{opacity:1;transform:none}.v2 .dc-apply-all{display:block}`}</style>
      </noscript>
      <Discovery initial={initial} />
      <Enquiry />
      {/* Reveals the enquiry band whatever the results state; the results re-scan on append. */}
      <RevealOnMount />
    </PropertyChrome>
  );
}
