import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Areas of Care",
  path: "/areas-of-care/",
});

export default function AreasOfCarePage() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-heading-1">Areas of Care</h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder page. Content pending.
        </p>
      </Container>
    </section>
  );
}
