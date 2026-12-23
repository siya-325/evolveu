import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Our Approach",
  path: "/our-approach/",
});

export default function OurApproachPage() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-[length:var(--text-h1)] font-medium">
          Our Approach
        </h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder page. Content pending.
        </p>
      </Container>
    </section>
  );
}
