import type { Metadata } from "next";

import { ContactFormSection } from "@/components/sections/contact/contact-form-section";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactFormSection />
    </>
  );
}
