import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";
import { navigation } from "@/content/navigation";

const footerLinkColumns = [
  {
    heading: "Care",
    links: [
      { label: "Areas of Care", href: "/areas-of-care/" },
      { label: "Who We Support", href: "/who-we-support/" },
      { label: "Our Approach", href: "/our-approach/" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Programmes", href: "/programmes/" },
      { label: "About", href: "/about/" },
      { label: "Our Experts", href: "/our-experts/" },
    ],
  },
] as const;

const linkClassName =
  "inline-flex items-center gap-1.5 rounded-xs py-1 font-body text-[length:var(--font-size-nav)] font-normal leading-snug whitespace-nowrap text-dark-forest transition-colors duration-200 hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const infoRowClassName =
  "flex items-start gap-2.5 py-1 font-body text-[length:var(--font-size-nav)] font-normal leading-snug text-dark-forest";

// Temporary layout placeholders — replace with approved details via .env.local / siteConfig before launch.
const placeholderContact = {
  address: "14 Wellness Lane, Indiranagar, Bengaluru 560038",
  email: "hello@evolveu.example",
  phone: "+91 98000 00000",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM",
} as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  const email = siteConfig.contact.email || placeholderContact.email;
  const phone = siteConfig.contact.phone || placeholderContact.phone;

  const socialLinks = [
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "YouTube", href: siteConfig.social.youtube },
    { label: "Facebook", href: siteConfig.social.facebook },
  ].filter((item) => item.href.trim().length > 0);

  return (
    <footer className="border-t border-border bg-background">
      {/* Upper Editorial Columns */}
      <Container className="pt-14 pb-8 lg:pt-20 lg:pb-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              className="inline-flex items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <Image
                src="/images/brand/logo/logo.png"
                alt={siteConfig.name}
                width={2400}
                height={489}
                className="h-7 w-auto lg:h-8"
              />
            </Link>
            <p className="mt-4 max-w-[30ch] text-body-sm text-muted-slate">
              Integrated women&rsquo;s health, wellness, and longevity across
              every stage of life.
            </p>
            {socialLinks.length > 0 && (
              <ul
                aria-label="Social links"
                className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5"
              >
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClassName}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="size-4 text-deep-teal"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Sitemap Columns */}
          <nav
            aria-label="Footer sitemap"
            className="grid grid-cols-2 gap-8 sm:col-span-2 lg:col-span-4"
          >
            {footerLinkColumns.map((column) => (
              <div key={column.heading}>
                <h2 className="text-eyebrow font-body text-deep-teal">
                  {column.heading}
                </h2>
                <ul className="mt-3 space-y-1">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClassName}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Connect Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="text-eyebrow font-body text-deep-teal">Connect</h2>
            <ul className="mt-3 space-y-1">
              <li className={infoRowClassName}>
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-deep-teal"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{placeholderContact.address}</span>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 rounded-xs py-1 font-body text-[length:var(--font-size-nav)] leading-snug font-normal text-dark-forest transition-colors duration-200 hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <Mail
                    className="size-4 shrink-0 text-deep-teal"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-2.5 rounded-xs py-1 font-body text-[length:var(--font-size-nav)] leading-snug font-normal text-dark-forest transition-colors duration-200 hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <Phone
                    className="size-4 shrink-0 text-deep-teal"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{phone}</span>
                </a>
              </li>
              <li className={infoRowClassName}>
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-deep-teal"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{placeholderContact.hours}</span>
              </li>
              {siteConfig.contact.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                  >
                    <MessageCircle
                      className="size-4 shrink-0 text-deep-teal"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-3">
              <Link href={navigation.cta.href} className={linkClassName}>
                <span>{navigation.cta.label}</span>
                <ArrowUpRight
                  className="size-4 text-deep-teal"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Oversized Brand Logo Watermark (Pure White Editorial Anchor) */}
      <Container
        variant="wide"
        className="overflow-hidden pt-2 pb-4 sm:pt-4 sm:pb-6 lg:pt-6 lg:pb-8"
        aria-hidden="true"
      >
        <Image
          src="/images/brand/logo/logo.png"
          alt=""
          width={2400}
          height={489}
          className="pointer-events-none mx-auto h-auto w-full max-w-full opacity-[0.28] select-none"
        />
      </Container>

      {/* Bottom Legal Bar */}
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-caption text-secondary-text">
          <p>
            &copy; {currentYear} {siteConfig.name}
          </p>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-6">
              <li>
                <Link
                  href="/privacy-policy/"
                  className="inline-flex items-center rounded-xs py-1 font-body font-normal text-dark-forest transition-colors duration-200 hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="inline-flex items-center rounded-xs py-1 font-body font-normal text-dark-forest transition-colors duration-200 hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
