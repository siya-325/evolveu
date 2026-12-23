import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.name,
  path: "/",
});

export default function HomePage() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-heading-1">{siteConfig.name}</h1>
        <p className="mt-4 text-muted-foreground">
          Project boilerplate placeholder. Approved design and content pending.
        </p>
      </Container>
    </section>
  );
}
