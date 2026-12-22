import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getListings } from "@/lib/listings";
import { getSocieties } from "@/lib/societies";

// No lastModified: new Date() is a blocking prerender error under cacheComponents.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [listings, societies] = await Promise.all([getListings(), getSocieties()]);
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/properties`, changeFrequency: "daily", priority: 0.9 },
    ...listings.map((l) => ({
      url: `${SITE_URL}/properties/${l.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...societies.map((s) => ({
      url: `${SITE_URL}/societies/${s.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
