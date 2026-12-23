import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-[length:var(--text-h1)] font-medium">Contact</h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder page. Contact details and enquiry flow pending.
        </p>
      </Container>
    </section>
  );
}
