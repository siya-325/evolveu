import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-background py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="relative isolate mx-auto max-w-[77.5rem] overflow-hidden rounded-xl border border-soft-border bg-surface-aqua px-6 py-20 text-center sm:px-12 sm:py-24 lg:px-16 lg:py-28">
          <Image
            src="/images/home/final-cta-flatlay.webp"
            alt=""
            fill
            sizes="(min-width: 1408px) 1240px, (min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 40px)"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center select-none"
          />

          {/* Subtle veil on smaller viewports so edge bowls stay soft behind centered text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-surface-aqua/50 lg:hidden"
          />

          <div className="relative z-10">
            <h2
              id="final-cta-heading"
              className="mx-auto max-w-[40rem] font-heading text-heading-1 leading-[1.08] font-medium tracking-[-0.02em] text-charcoal"
            >
              Ready to feel at
              <br />
              home in your body?
            </h2>

            <div className="mt-9 flex justify-center sm:mt-11">
              <Button asChild size="lg">
                <Link href="/contact/">Book Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
