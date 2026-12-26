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
        {/*
         * Phase 04 background photography slot:
         * Image generation (gemini-nano-banana-3) returned HTTP 503.
         * Optional future asset can be placed at public/images/home/final-cta-linen.webp.
         */}
        <div className="mx-auto max-w-[77.5rem] rounded-xl bg-dark-forest px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <h2
            id="final-cta-heading"
            className="mx-auto max-w-[44rem] text-heading-1 font-heading leading-[1.08] font-medium tracking-[-0.02em] text-white"
          >
            Ready to feel at
            <br />
            home in your body?
          </h2>

          <div className="mt-9 flex justify-center sm:mt-11">
            <Button
              asChild
              size="lg"
              className="bg-white text-charcoal hover:bg-white/90 focus-visible:outline-white active:bg-white/80"
            >
              <Link href="/contact/">Book Consultation</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
