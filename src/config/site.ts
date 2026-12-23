function normalizeSiteUrl(rawUrl: string | undefined): string {
  if (!rawUrl) {
    return "";
  }

  return rawUrl.trim().replace(/\/+$/, "");
}

export interface SiteSocialLinks {
  readonly instagram: string;
  readonly linkedin: string;
  readonly youtube: string;
  readonly facebook: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly locale: string;
  readonly language: string;
  readonly enableIndexing: boolean;
  readonly contact: {
    readonly email: string;
    readonly phone: string;
    readonly whatsapp: string;
  };
  readonly social: SiteSocialLinks;
  readonly seo: {
    readonly titleTemplate: string;
    readonly defaultTitle: string;
    readonly defaultDescription: string;
  };
}

/**
 * Centralised site configuration.
 * Values not yet approved remain intentionally empty until provided.
 */
export const siteConfig: SiteConfig = {
  name: "EVOLVEU",
  description:
    "EVOLVEU — preliminary website boilerplate. Approved description pending.",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "en_IN",
  language: "en-IN",
  enableIndexing: process.env.NEXT_PUBLIC_ENABLE_INDEXING === "true",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
  },
  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
    facebook: "",
  },
  seo: {
    titleTemplate: "%s | EVOLVEU",
    defaultTitle: "EVOLVEU",
    defaultDescription:
      "EVOLVEU — preliminary website boilerplate. Approved description pending.",
  },
};
