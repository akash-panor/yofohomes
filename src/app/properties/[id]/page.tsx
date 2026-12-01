import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyChrome } from "@/components/property-chrome";
import { PropertyGallery } from "@/components/property-gallery";
import { Enquiry } from "@/components/enquiry";
import { imageSizes } from "@/lib/image-sizes";
import { listings } from "@/lib/listings";
import { SITE_NAME, WHATSAPP_NUMBER } from "@/lib/site";
import "./property.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listings.map((l) => ({ id: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const l = listings.find((x) => x.slug === id);
  if (!l) return {};
  const title = `${l.name}, ${l.location} | ${SITE_NAME}`;
  const shareImage = `/media/properties/${l.slug}-share.jpg`;
  const description = l.shortDescription ?? l.summary;
  const urlForImage = imageSizes[shareImage] ? shareImage : l.gallery[0].src;
  const [width, height] = imageSizes[urlForImage];
  const images = [{ url: urlForImage, width, height, alt: l.gallery[0].alt }];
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

export default async function Page({ params }: Props) {
  const { id } = await params;
  const l = listings.find((x) => x.slug === id);
  if (!l) notFound();
  const text = `Hi YoFo Homes! I'm interested in ${l.name} (${l.location}). Please share availability and details.`;
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  return (
    <PropertyChrome>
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
      <Enquiry />
    </PropertyChrome>
  );
}
