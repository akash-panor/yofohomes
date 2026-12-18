import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PropertyChrome } from "@/components/property-chrome";
import { PropertyGallery } from "@/components/property-gallery";
import { Enquiry } from "@/components/enquiry";
import { RevealOnMount } from "@/components/reveal-on-mount";
import { getListing, getListings } from "@/lib/listings";
import { SITE_NAME, WHATSAPP_NUMBER } from "@/lib/site";
import "./property.css";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const listings = await getListings();
  // Cache Components requires at least one param; the placeholder renders notFound().
  return listings.length ? listings.map((l) => ({ id: l.slug })) : [{ id: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const l = await getListing(id);
  if (!l) return {};
  const title = `${l.name}, ${l.location} | ${SITE_NAME}`;
  const description = l.shortDescription ?? l.summary;
  const images = [{ url: l.og || l.img, alt: l.gallery[0]?.alt ?? l.name }];
  const url = `/properties/${l.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      images,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// The chrome is static; the listing streams in, so client navigations stay instant.
export default function Page({ params }: Props) {
  return (
    <PropertyChrome>
      <Suspense fallback={<section className="v2-sec pd-top" />}>
        <Listing params={params} />
      </Suspense>
      <Enquiry />
    </PropertyChrome>
  );
}

async function Listing({ params }: Props) {
  const { id } = await params;
  const l = await getListing(id);
  if (!l) notFound();
  const text = `Hi YoFo Homes! I'm interested in ${l.name} (${l.location}). Please share availability and details.`;
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  return (
    <>
      <section className="v2-sec pd-top">
        <div className="v2-wrap">
          <div className="v2-head rv">
            <p className="eyebrow">Property</p>
            <h1>{l.name}</h1>
            <p className="pd-loc">{l.location}</p>
          </div>
          <div className="rv">
            <PropertyGallery images={l.gallery} position={l.galleryPosition} />
          </div>
        </div>
      </section>
      <section className="v2-sec">
        <div className="v2-wrap pd-body">
          <div className="rv">
            <p className="sec-sub" style={{ marginBottom: 24 }}>
              {l.summary}
            </p>
            <ul className="pd-hl">
              {l.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="rv">
            <dl className="pd-facts">
              {l.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="pd-cta">
              <a className="v2-prop-cta" href={wa} target="_blank" rel="noopener noreferrer">
                Enquire on WhatsApp
              </a>
              {l.mapUrl && (
                <a
                  className="v2-prop-cta"
                  href={l.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on map
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Reveal runs here, not in the chrome: the listing streams in after the chrome mounts. */}
      <RevealOnMount />
    </>
  );
}
