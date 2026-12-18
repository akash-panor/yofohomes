import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getListings } from "@/lib/listings";

// No lastModified: new Date() is a blocking prerender error under cacheComponents.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await getListings();
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...listings.map((l) => ({
      url: `${SITE_URL}/properties/${l.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
