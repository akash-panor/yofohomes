import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { PropertyChrome } from "@/components/property-chrome";
import { PropertyGallery } from "@/components/property-gallery";
import { Enquiry } from "@/components/enquiry";
import { Icon } from "@/components/icons";
import { RevealOnMount } from "@/components/reveal-on-mount";
import {
  Amenities,
  Block,
  ExtraFacts,
  Highlights,
  KeyFacts,
  Nearby,
  Prose,
  present,
  publishedLabel,
} from "@/components/catalog-detail";
import { getListing, getListings, type Listing } from "@/lib/listings";
import { months, rupees } from "@/lib/format";
import { SITE_NAME, whatsappAbout } from "@/lib/site";
import "./property.css";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const listings = await getListings();
  // Cache Components requires at least one param; the placeholder renders notFound().
  return listings.length ? listings.map((l) => ({ id: l.slug })) : [{ id: "_" }];
}

const titleOf = (l: Listing) =>
  [l.name, l.locality?.name ?? l.location.split(",")[0]].filter(Boolean).join(", ");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const l = await getListing(id);
  if (!l) return {};
  const title = `${titleOf(l)} | ${SITE_NAME}`;
  const description = l.shortDescription || l.summary;
  const image = l.og || l.cover?.src;
  const images = image ? [{ url: image, alt: l.cover?.alt || l.name }] : undefined;
  const url = `/properties/${l.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: "en_US", images, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// The chrome is static; the listing streams in, so client navigations stay instant.
export default function Page({ params }: Props) {
  return (
    <PropertyChrome>
      <Suspense fallback={<section className="v2-sec pd-top" />}>
        <ListingPage params={params} />
      </Suspense>
      <Enquiry />
    </PropertyChrome>
  );
}

async function ListingPage({ params }: Props) {
  const { id } = await params;
  const l = await getListing(id);
  if (!l) notFound();
  // A retired slug resolves to the listing: send visitors to its current address.
  if (l.slug !== id) permanentRedirect(`/properties/${l.slug}`);
  const h = l.home;
  const place = l.locality?.name ?? "";
  const specs = present([
    { icon: "bed", label: "Configuration", value: h.config },
    { icon: "bath", label: "Bathrooms", value: h.bathrooms != null ? String(h.bathrooms) : "" },
    {
      icon: "area",
      label: "Area",
      value: h.areaSqft ? `${h.areaSqft.toLocaleString("en-IN")} sq ft` : "",
      note: h.areaBasisLabel,
    },
    { icon: "floor", label: "Floor", value: h.floorLabel },
    { icon: "sofa", label: "Furnishing", value: h.furnishingLabel },
    { icon: "compass", label: "Facing", value: h.facingLabel },
    { icon: "balcony", label: "Balconies", value: h.balconies ? String(h.balconies) : "" },
    {
      icon: "car",
      label: "Parking",
      value: [h.parkingCar && `${h.parkingCar} car`, h.parkingBike && `${h.parkingBike} bike`].filter(Boolean).join(", "),
    },
  ]);
  const r = l.rules;
  const tenants = r.tenants.length ? r.tenants.map((t) => t.label).join(", ") : "Anyone";
  const b = l.building;
  const societyFacts = present([
    b?.developer && { icon: "hardHat", label: "Developer", value: b.developer },
    b?.yearBuilt && { icon: "calendar", label: "Built", value: String(b.yearBuilt) },
    b?.totalFloors && { icon: "floor", label: "Floors", value: String(b.totalFloors) },
  ]);
  const wa = whatsappAbout(l.name, l.location);
  return (
    <>
      <section className="v2-sec pd-top">
        <div className="v2-wrap">
          <div className="v2-head rv">
            <p className="eyebrow">{[h.typeLabel || "Home", "for rent", place && `in ${place}`].filter(Boolean).join(" ")}</p>
            <h1>{l.name}</h1>
            <p className="pd-loc">
              <Icon name="pin" size={16} />
              {l.society ? (
                <>
                  <Link href={`/societies/${l.society.slug}`}>{l.society.name}</Link>
                  <span>·</span>
                </>
              ) : (
                b?.name && <span>{b.name} ·</span>
              )}
              <span>{l.location}</span>
            </p>
            <div className="yc-chips">
              {l.badge && <span className="yc-chip gold">{l.badge}</span>}
              {l.availability.label && (
                <span className="yc-chip">
                  <Icon name="calendar" size={14} />
                  {l.availability.label}
                </span>
              )}
              {l.leaseTypeLabel && (
                <span className="yc-chip">
                  <Icon name="file" size={14} />
                  {l.leaseTypeLabel}
                </span>
              )}
              {l.tags.map((t) => (
                <span key={t} className="yc-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="rv">
            <PropertyGallery images={l.gallery} position={l.galleryPosition} />
          </div>
        </div>
      </section>
      <section className="v2-sec" style={{ paddingTop: "clamp(40px,5vw,64px)" }}>
        <div className="v2-wrap yc-detail">
          <div className="yc-main">
            <div className="rv">
              <KeyFacts facts={specs} label="The home" />
            </div>
            {(l.summary || l.description) && (
              <div className="rv">
                <Block title="About this home">
                  <Prose summary={l.summary} description={l.description} />
                </Block>
              </div>
            )}
            {l.highlights.length > 0 && (
              <div className="rv">
                <Block title="Why you will like it">
                  <Highlights items={l.highlights} />
                </Block>
              </div>
            )}
            {l.amenities.home.length > 0 && (
              <div className="rv">
                <Block title="In the home">
                  <Amenities items={l.amenities.home} label="In the home" />
                </Block>
              </div>
            )}
            {b && (
              <div className="rv">
                <Block title="The society">
                  <div className="yc-society">
                    <div className="yc-society-head">
                      <div>
                        <h3>{l.society?.name ?? b.name}</h3>
                        <p>{l.society?.tagline || place}</p>
                      </div>
                      {l.society && (
                        <Link className="v2-prop-cta" href={`/societies/${l.society.slug}`} style={{ textDecoration: "none" }}>
                          View society
                          <Icon name="arrow" size={12} />
                        </Link>
                      )}
                    </div>
                    <div className="yc-society-body">
                      {societyFacts.length > 0 && (
                        <ul className="yc-inline-facts">
                          {societyFacts.map((f) => (
                            <li key={f.label}>
                              <Icon name={f.icon} size={16} />
                              {f.label} <b>{f.value}</b>
                            </li>
                          ))}
                        </ul>
                      )}
                      {l.amenities.society.length > 0 && (
                        <>
                          <h3>Amenities</h3>
                          <Amenities items={l.amenities.society} label="Society amenities" />
                        </>
                      )}
                    </div>
                  </div>
                </Block>
              </div>
            )}
            {(l.nearby.length > 0 || l.geo) && (
              <div className="rv">
                <Block title="Around the home">
                  <Nearby places={l.nearby} geo={l.geo} name={l.name} />
                </Block>
              </div>
            )}
            <div className="rv">
              <Block title="House rules">
                <ul className="yc-rules">
                  <li>
                    <Icon name="users" size={20} />
                    <div>
                      <span>Who can rent</span>
                      <b>{tenants}</b>
                    </div>
                  </li>
                  {r.maxOccupants && (
                    <li>
                      <Icon name="home" size={20} />
                      <div>
                        <span>Occupants</span>
                        <b>Up to {r.maxOccupants}</b>
                      </div>
                    </li>
                  )}
                  <li className={r.pets === "not_allowed" ? "no" : undefined}>
                    <Icon name="paw" size={20} />
                    <div>
                      <span>Pets</span>
                      <b>{r.petsLabel}</b>
                    </div>
                  </li>
                  <li className={r.smoking ? undefined : "no"}>
                    <Icon name={r.smoking ? "smoke" : "noSmoke"} size={20} />
                    <div>
                      <span>Smoking</span>
                      <b>{r.smoking ? "Allowed" : "Not allowed"}</b>
                    </div>
                  </li>
                  <li>
                    <Icon name={r.nonVeg ? "utensils" : "leaf"} size={20} />
                    <div>
                      <span>Food</span>
                      <b>{r.nonVeg ? "Non-veg allowed" : "Vegetarian only"}</b>
                    </div>
                  </li>
                </ul>
                {r.note && <p className="yc-note">{r.note}</p>}
              </Block>
            </div>
            {l.facts.length > 0 && (
              <div className="rv">
                <Block title="More details">
                  <ExtraFacts facts={l.facts} />
                </Block>
              </div>
            )}
          </div>
          <aside className="yc-aside rv" aria-label="Rent and enquiry">
            <div className="yc-pricecard">
              <p className="eyebrow">Monthly rent</p>
              {l.rent ? (
                <p className="yc-big">
                  {rupees(l.rent.monthlyPaise)}
                  <small>/month</small>
                </p>
              ) : (
                <p className="yc-big" style={{ fontSize: 26 }}>
                  On request
                </p>
              )}
              {l.rent && (
                <p className="yc-big-sub">
                  {l.rent.maintenanceIncluded
                    ? "Maintenance included"
                    : l.rent.maintenancePaise > 0
                      ? `+ ${rupees(l.rent.maintenancePaise)} maintenance`
                      : "No maintenance charge"}
                </p>
              )}
              {l.rent && (
                <dl className="yc-terms-list">
                  <div>
                    <Icon name="shield" size={18} />
                    <dt>Security deposit</dt>
                    <dd>{rupees(l.rent.depositPaise)}</dd>
                  </div>
                  <div>
                    <Icon name="file" size={18} />
                    <dt>Lease</dt>
                    <dd>
                      {l.rent.maxLeaseMonths
                        ? `${l.rent.minLeaseMonths}–${months(l.rent.maxLeaseMonths)}`
                        : `Min ${months(l.rent.minLeaseMonths)}`}
                    </dd>
                  </div>
                  {l.rent.lockInMonths > 0 && (
                    <div>
                      <Icon name="lock" size={18} />
                      <dt>Lock-in</dt>
                      <dd>{months(l.rent.lockInMonths)}</dd>
                    </div>
                  )}
                  {l.rent.noticeDays > 0 && (
                    <div>
                      <Icon name="clock" size={18} />
                      <dt>Notice period</dt>
                      <dd>{l.rent.noticeDays} days</dd>
                    </div>
                  )}
                </dl>
              )}
              {l.availability.label && (
                <p className="yc-avail-box">
                  <Icon name="calendar" size={18} />
                  {l.availability.label}
                </p>
              )}
              <div className="yc-actions">
                <a className="btn gold" href={wa} target="_blank" rel="noopener noreferrer">
                  <Icon name="chat" size={17} />
                  Enquire on WhatsApp
                </a>
                {l.geo && (
                  <a className="btn ghost" href={l.geo.mapUrl} target="_blank" rel="noopener noreferrer">
                    <Icon name="map" size={17} />
                    View on map
                  </a>
                )}
              </div>
              <p className="yc-published">{publishedLabel(l.publishedOn)}</p>
            </div>
          </aside>
        </div>
      </section>
      <RevealOnMount />
    </>
  );
}

