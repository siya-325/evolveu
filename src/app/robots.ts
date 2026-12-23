import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

/**
 * Disallows indexing until NEXT_PUBLIC_ENABLE_INDEXING="true" and
 * NEXT_PUBLIC_SITE_URL are both configured.
 */
export default function robots(): MetadataRoute.Robots {
  const canIndex = siteConfig.enableIndexing && Boolean(siteConfig.url);

  if (!canIndex) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
