import type { Metadata } from "next";
import { Suspense, type CSSProperties } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { PropertyChrome } from "@/components/property-chrome";
import { PropertyGallery } from "@/components/property-gallery";
import { Enquiry } from "@/components/enquiry";
import { Icon } from "@/components/icons";
import { RevealOnMount } from "@/components/reveal-on-mount";
import { ListingCard } from "@/components/catalog-cards";
import {
  AmenitiesByCategory,
  Block,
  ExtraFacts,
  Highlights,
  KeyFacts,
  Nearby,
  Prose,
  present,
} from "@/components/catalog-detail";
import { getSocieties, getSociety } from "@/lib/societies";
import { rupees } from "@/lib/format";
import { SITE_NAME, whatsappAbout } from "@/lib/site";
import "../../properties/[id]/property.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const societies = await getSocieties();
  // Cache Components requires at least one param; the placeholder renders notFound().
  return societies.length ? societies.map((s) => ({ slug: s.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await getSociety(slug);
  if (!s) return {};
  const title = `${s.name}, ${s.locality.name}: homes for rent | ${SITE_NAME}`;
  const description = s.tagline ? `${s.tagline}. ${s.summary}` : s.summary;
  const image = s.og || s.cover?.src;
  const images = image ? [{ url: image, alt: s.cover?.alt || s.name }] : undefined;
  const url = `/societies/${s.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: "en_US", images, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Page({ params }: Props) {
  return (
    <PropertyChrome back={{ href: "/#properties", label: "Back to societies" }}>
      <Suspense fallback={<section className="v2-sec pd-top" />}>
        <SocietyPage params={params} />
      </Suspense>
      <Enquiry />
    </PropertyChrome>
  );
}

const count = (n: number | null) => (n ? n.toLocaleString("en-IN") : "");

async function SocietyPage({ params }: Props) {
  const { slug } = await params;
  const s = await getSociety(slug);
  if (!s) notFound();
  // A retired slug resolves to the society: send visitors to its current address.
  if (s.slug !== slug) permanentRedirect(`/societies/${s.slug}`);
  const f = s.facts;
  const facts = present([
    { icon: "hardHat", label: "Developer", value: f.developer },
    { icon: "towers", label: "Towers", value: count(f.towers) },
    { icon: "home", label: "Homes", value: count(f.totalHomes) },
    { icon: "map", label: "Land area", value: f.landAreaAcres ? `${+f.landAreaAcres.toFixed(2)} acres` : "" },
    { icon: "floor", label: "Floors", value: count(f.totalFloors) },
    { icon: "calendar", label: "Completed", value: f.yearBuilt ? String(f.yearBuilt) : "" },
  ]);
  const homes = s.homes;
  const wa = whatsappAbout(s.name, s.locality.name);
  return (
    <>
      <section className="v2-sec pd-top">
        <div className="v2-wrap">
          <div className="v2-head rv">
            <p className="eyebrow">Society in {s.locality.name}</p>
            <h1>{s.name}</h1>
            {s.tagline && <p className="yc-tagline-lg">{s.tagline}</p>}
            <p className="pd-loc">
              <Icon name="pin" size={16} />
              <span>{s.location}</span>
            </p>
            {(s.badge || s.tags.length > 0) && (
              <div className="yc-chips">
                {s.badge && <span className="yc-chip gold">{s.badge}</span>}
                {s.tags.map((t) => (
                  <span key={t} className="yc-chip">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="rv">
            <PropertyGallery images={s.gallery} position={s.galleryPosition} />
          </div>
        </div>
      </section>
      <section className="v2-sec" style={{ paddingTop: "clamp(40px,5vw,64px)" }}>
        <div className="v2-wrap yc-detail">
          <div className="yc-main">
            <div className="rv">
              <KeyFacts facts={facts} label="The society" />
            </div>
            {(s.summary || s.description) && (
              <div className="rv">
                <Block title={`About ${s.name}`}>
                  <Prose summary={s.summary} description={s.description} />
                </Block>
              </div>
            )}
            {s.highlights.length > 0 && (
              <div className="rv">
                <Block title="Highlights">
                  <Highlights items={s.highlights} />
                </Block>
              </div>
            )}
            {s.amenities.length > 0 && (
              <div className="rv">
                <Block title="Amenities">
                  <AmenitiesByCategory items={s.amenities} />
                </Block>
              </div>
            )}
            {(s.nearby.length > 0 || s.geo) && (
              <div className="rv">
                <Block title={`Around ${s.locality.name}`}>
                  <Nearby places={s.nearby} geo={s.geo} name={s.name} />
                </Block>
              </div>
            )}
            {s.extraFacts.length > 0 && (
              <div className="rv">
                <Block title="More details">
                  <ExtraFacts facts={s.extraFacts} />
                </Block>
              </div>
            )}
          </div>
          <aside className="yc-aside rv" aria-label="Homes and enquiry">
            <div className="yc-pricecard">
              <p className="eyebrow">Homes for rent</p>
              {homes.count > 0 ? (
                <>
                  <p className="yc-big">
                    {homes.count}
                    <small>{homes.count === 1 ? "home available" : "homes available"}</small>
                  </p>
                  {homes.rentFromPaise != null && (
                    <p className="yc-big-sub">From {rupees(homes.rentFromPaise)} a month</p>
                  )}
                  {homes.configs.length > 0 && (
                    <div className="yc-configs">
                      {homes.configs.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <p className="yc-big-sub" style={{ fontSize: 14.5 }}>
                  No homes listed right now. Tell us what you need and we will let you know when one opens up.
                </p>
              )}
              <div className="yc-actions">
                {homes.count > 0 && (
                  <a className="btn ghost" href="#homes">
                    <Icon name="home" size={17} />
                    See the homes
                  </a>
                )}
                <a className="btn gold" href={wa} target="_blank" rel="noopener noreferrer">
                  <Icon name="chat" size={17} />
                  Enquire on WhatsApp
                </a>
                {s.geo && (
                  <a className="btn ghost" href={s.geo.mapUrl} target="_blank" rel="noopener noreferrer">
                    <Icon name="map" size={17} />
                    View on map
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
      <section className="v2-sec band" id="homes" style={{ scrollMarginTop: 80 }}>
        <div className="v2-wrap">
          <div className="v2-head rv">
            <p className="eyebrow">Available now and soon</p>
            <h2>
              Homes in <em>{s.name}</em>
            </h2>
          </div>
          {s.listings.length > 0 ? (
            <div className="yc-homes-grid">
              {s.listings.map((l, i) => (
                <ListingCard key={l.slug} listing={l} style={{ "--rvd": `${i * 70}ms` } as CSSProperties} />
              ))}
            </div>
          ) : (
            <p className="yc-empty rv">
              <Icon name="home" size={22} />
              <span>
                Nothing listed here at the moment.{" "}
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  Ask us on WhatsApp
                </a>{" "}
                and we will tell you first.
              </span>
            </p>
          )}
        </div>
      </section>
      <RevealOnMount />
    </>
  );
}
