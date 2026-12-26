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
import { Button } from "@/components/ui/button";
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
  "inline-flex items-center gap-1.5 rounded-xs py-0.5 font-body text-body-sm font-normal leading-snug whitespace-nowrap text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const infoRowClassName =
  "flex items-start gap-2.5 py-0.5 font-body text-body-sm font-normal leading-snug text-charcoal";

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
    <footer className="bg-background">
      {/* Upper Editorial Columns */}
      <Container className="pt-12 pb-4 lg:pt-14 lg:pb-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.75fr_1.25fr] lg:gap-10">
          {/* Brand Statement Column (avoids echoing a small logo directly above the watermark) */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block rounded-xs text-heading-3 font-heading leading-tight font-medium tracking-[-0.015em] text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              From Menarche
              <br />
              to Menopause.
            </Link>
            <p className="mt-3 text-body-sm text-muted-slate">
              Mind, Body and Beyond.
              <br />
              Every Stage, Every Woman.
            </p>
            {socialLinks.length > 0 && (
              <ul
                aria-label="Social links"
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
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
                        className="size-4 text-muted-slate"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Sitemap Columns */}
          {footerLinkColumns.map((column) => (
            <nav key={column.heading} aria-label={`${column.heading} links`}>
              <h2 className="text-eyebrow font-body tracking-[0.14em] text-secondary-text">
                {column.heading}
              </h2>
              <ul className="mt-3.5 space-y-2">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClassName}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Connect Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-eyebrow font-body tracking-[0.14em] text-secondary-text">
              Connect
            </h2>
            <ul className="mt-3.5 space-y-2">
              <li className={infoRowClassName}>
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-muted-slate"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{placeholderContact.address}</span>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 rounded-xs py-0.5 text-body-sm font-body leading-snug font-normal text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <Mail
                    className="size-4 shrink-0 text-muted-slate"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-2.5 rounded-xs py-0.5 text-body-sm font-body leading-snug font-normal text-charcoal transition-colors duration-200 hover:text-muted-slate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <Phone
                    className="size-4 shrink-0 text-muted-slate"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{phone}</span>
                </a>
              </li>
              <li className={infoRowClassName}>
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-muted-slate"
                  strokeWidth={1.5}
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
                      className="size-4 shrink-0 text-muted-slate"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-6">
              <Button asChild variant="outline" size="default">
                <Link href={navigation.cta.href}>
                  <span>{navigation.cta.label}</span>
                  <ArrowUpRight
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>

      {/* Oversized Brand Logo Watermark (Original Brand Colours with Subtle Bottom Fade) */}
      <Container
        variant="wide"
        className="overflow-hidden pt-2 pb-4 sm:pt-3 sm:pb-5 lg:pt-4 lg:pb-6"
        aria-hidden="true"
      >
        <Image
          src="/images/brand/logo/logo.png"
          alt=""
          width={2400}
          height={489}
          className="pointer-events-none mx-auto h-auto w-full max-w-full select-none"
          style={{
            maskImage:
              "linear-gradient(to bottom, #000 32%, rgb(0 0 0 / 0.2) 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 32%, rgb(0 0 0 / 0.2) 100%)",
          }}
        />
      </Container>

      {/* Bottom Legal Bar */}
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-5 text-caption text-secondary-text">
          <p>
            &copy; {currentYear} {siteConfig.name}
          </p>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-6">
              <li>
                <Link
                  href="/privacy-policy/"
                  className="inline-flex items-center rounded-xs py-1 font-body font-normal text-muted-slate transition-colors duration-200 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="inline-flex items-center rounded-xs py-1 font-body font-normal text-muted-slate transition-colors duration-200 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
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
