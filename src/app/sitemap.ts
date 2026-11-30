import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// No lastModified: new Date() is a blocking prerender error under cacheComponents.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}
