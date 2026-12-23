import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { staticRoutes } from "@/content/navigation";

export const dynamic = "force-static";

/**
 * Generates sitemap entries only when a production domain is configured and
 * indexing is explicitly enabled.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url || !siteConfig.enableIndexing) {
    return [];
  }

  return staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
  }));
}
