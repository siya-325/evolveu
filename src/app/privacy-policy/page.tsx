import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-[length:var(--text-h1)] font-medium">
          Privacy Policy
        </h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder page. Approved legal content pending.
        </p>
      </Container>
    </section>
  );
}
