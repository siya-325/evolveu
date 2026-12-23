import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import type { JsonLdSchema, PageMetadataInput } from "@/types/seo";

function normalizePath(path: string): string {
  if (!path || path === "/") {
    return "/";
  }

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  return withLeadingSlash.endsWith("/")
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
}

/**
 * Generates baseline metadata compatible with static export.
 * Canonical and Open Graph URLs are omitted until NEXT_PUBLIC_SITE_URL is set.
 */
export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const resolvedDescription = description ?? siteConfig.seo.defaultDescription;
  const normalizedPath = normalizePath(path);
  const absoluteUrl = siteConfig.url
    ? `${siteConfig.url}${normalizedPath}`
    : undefined;
  const shouldIndex = siteConfig.enableIndexing && !noIndex;

  return {
    title,
    description: resolvedDescription,
    ...(absoluteUrl ? { alternates: { canonical: absoluteUrl } } : {}),
    openGraph: {
      title,
      description: resolvedDescription,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      ...(absoluteUrl ? { url: absoluteUrl } : {}),
    },
    robots: {
      index: shouldIndex,
      follow: shouldIndex,
    },
  };
}

/**
 * Serialises structured data safely for inline JSON-LD script tags.
 */
export function serializeJsonLd(data: JsonLdSchema): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
