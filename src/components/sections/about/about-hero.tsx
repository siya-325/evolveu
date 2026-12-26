import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

/**
 * Dedicated About page hero featuring a front-facing, waist-up portrait of a
 * confident Indian doctor/dietitian on the right side of a bright alabaster
 * plaster backdrop.
 *
 * Uses the transparent fixed navbar (`/about/` is registered in `Header`),
 * with generous headroom above the subject so navigation items remain clear
 * across breakpoints. Copy stacks above the portrait on mobile (< md) and
 * overlays the left negative space from tablet upward behind a subtle
 * white wash (`bg-surface-default`) that ensures WCAG 2.2 AA contrast.
 */
export function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative isolate flex flex-col overflow-hidden border-b border-soft-border bg-surface-default md:min-h-[27rem] md:flex-row md:items-center lg:min-h-[34rem] xl:min-h-[38rem] 2xl:min-h-[46rem]"
    >
      {/* Editorial copy lockup — stacked below transparent navbar on mobile, left-aligned over negative space from md upward */}
      <Container className="relative z-10 pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-24 md:pb-12 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-[77.5rem]">
          <div className="max-w-[34rem] md:max-w-[26rem] lg:max-w-[36rem] xl:max-w-[44rem] 2xl:max-w-[48rem]">
            <p className="text-eyebrow tracking-[0.14em] text-muted-slate">
              About EVOLVEU
            </p>
            <h1
              id="about-hero-heading"
              className="mt-4 text-heading-2 leading-[1.06] font-medium tracking-[-0.025em] text-charcoal lg:text-heading-1"
            >
              <span className="block">Built around the</span>
              <span className="block">woman behind the symptoms.</span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9">
              <Button asChild size="default">
                <Link href="/contact/">Book Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="default">
                <Link href="/our-experts/">
                  <span>Our experts</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>

      {/* Upper-body front-facing editorial portrait — below copy on mobile, edge-to-edge background from md upward */}
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] md:absolute md:inset-0 md:aspect-auto md:h-full">
        <Image
          src="/images/about/about-hero-dietitian.webp"
          alt="Confident, front-facing Indian doctor standing upright in a tailored ivory blazer against a calm, sunlit wall"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[95%_0%] md:object-[50%_34%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:absolute md:inset-0 md:block md:bg-gradient-to-r md:from-surface-default/80 md:via-surface-default/55 md:via-[48%] md:to-transparent md:to-[62%]"
        />
      </div>
    </section>
  );
}
