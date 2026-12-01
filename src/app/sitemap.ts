import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { listings } from "@/lib/listings";

// No lastModified: new Date() is a blocking prerender error under cacheComponents.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...listings.map((l) => ({
      url: `${SITE_URL}/properties/${l.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
