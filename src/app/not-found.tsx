import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="py-[var(--section-spacing-y)]">
      <Container>
        <h1 className="text-[length:var(--text-h1)] font-medium">
          Page not found
        </h1>
        <p className="mt-4 text-muted-foreground">
          The page you requested could not be found.
        </p>
        <p className="mt-6">
          <Link href="/" className="underline underline-offset-4">
            Return to home
          </Link>
        </p>
      </Container>
    </section>
  );
}
