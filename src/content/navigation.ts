import type { NavigationConfig } from "@/types/content";

/**
 * Preliminary route navigation for Phase 01 scaffolding.
 * Update once the final sitemap and navigation hierarchy are approved.
 */
export const navigation: NavigationConfig = {
  primary: [
    { label: "About", href: "/about/" },
    { label: "Areas of Care", href: "/areas-of-care/" },
    { label: "Who We Support", href: "/who-we-support/" },
    { label: "Our Approach", href: "/our-approach/" },
    { label: "Programmes", href: "/programmes/" },
    { label: "Our Experts", href: "/our-experts/" },
    { label: "Contact", href: "/contact/" },
  ],
  footer: [
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
    { label: "Privacy Policy", href: "/privacy-policy/" },
  ],
};

/**
 * Preliminary static routes used for sitemap generation once a domain is set.
 */
export const staticRoutes: readonly string[] = [
  "/",
  "/about/",
  "/areas-of-care/",
  "/who-we-support/",
  "/our-approach/",
  "/programmes/",
  "/our-experts/",
  "/contact/",
  "/privacy-policy/",
];
