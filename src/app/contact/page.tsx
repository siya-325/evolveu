import type { Metadata } from "next";

import { ContactHero } from "@/components/sections/contact/contact-hero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  path: "/contact/",
});

export default function ContactPage() {
  return <ContactHero />;
}
