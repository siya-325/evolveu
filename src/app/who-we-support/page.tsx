import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Who We Support",
  path: "/who-we-support/",
});

export default function WhoWeSupportPage() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-[length:var(--text-h1)] font-medium">
          Who We Support
        </h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder page. Content pending.
        </p>
      </Container>
    </section>
  );
}
