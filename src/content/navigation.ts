import type { NavigationConfig } from "@/types/content";

/**
 * Navigation configuration aligned with the approved Option A single-row
 * editorial header (5 concise primary links + single primary CTA).
 * Secondary pages remain accessible in the mobile menu and footer.
 */
export const navigation: NavigationConfig = {
  primary: [
    { label: "Areas of Care", href: "/areas-of-care/" },
    { label: "Who We Support", href: "/who-we-support/" },
    { label: "Our Approach", href: "/our-approach/" },
    { label: "Programmes", href: "/programmes/" },
    { label: "About", href: "/about/" },
  ],
  secondary: [{ label: "Our Experts", href: "/our-experts/" }],
  cta: {
    label: "Book Consultation",
    href: "/contact/",
  },
  footer: [
    { label: "About", href: "/about/" },
    { label: "Our Experts", href: "/our-experts/" },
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
