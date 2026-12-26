import Image from "next/image";

import { Container } from "@/components/layout/container";

/**
 * Section 2 of `/about/` — Soft Botanical (`#F6F9F0`) unified manifesto band
 * synthesizing Vision, Mission, Purpose, and Philosophy from page 4 of the
 * client website copy into one headline and a single calm paragraph.
 *
 * Alternates horizontally against Section 1 (photo left, copy right) by placing
 * copy left and a serene portrait right.
 *
 * Imagery note: currently uses `public/images/home/pillar-mental.webp` as a
 * cohesive stand-in while bespoke photography in `public/images/about/` is
 * pending (`gemini-nano-banana-3` returned HTTP 503 during generation).
 */
export function OurStandSection() {
  return (
    <section
      aria-labelledby="our-stand-heading"
      className="bg-surface-botanical py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto grid max-w-[77.5rem] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14 xl:gap-16">
          {/* Left column: Eyebrow, Vision headline, and single unified paragraph */}
          <div className="lg:col-span-7">
            <p className="text-eyebrow tracking-[0.14em] text-secondary-text">
              What We Stand For
            </p>
            <h2
              id="our-stand-heading"
              className="mt-3 font-heading text-heading-2 leading-[1.12] font-medium tracking-[-0.02em] text-charcoal"
            >
              <span className="block">Health that enables</span>
              <span className="block">the life she wants.</span>
            </h2>

            <p className="mt-6 max-w-[40rem] text-body leading-[1.75] text-muted-slate">
              Because there is so much more to her life than getting through
              the day, EVOLVEU exists to make better health a part of how women
              live — not another responsibility they struggle to keep up with.
              We look beyond a single symptom, diagnosis, or number on a scale
              to consider her biology, medical history, nutrition, physical
              capacity, emotional wellbeing, and daily demands. By bringing
              together the right combination of expertise around her, care
              becomes individualised, coordinated, and built for the energy,
              strength, and confidence to embrace every stage ahead.
            </p>
          </div>

          {/* Right column: Serene editorial portrait balanced beside the manifesto */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-neutral sm:aspect-square lg:col-span-5 lg:aspect-[5/4]">
            <Image
              src="/images/home/pillar-mental.webp"
              alt="A calm Indian woman seated by a sunlit window holding a warm cup of herbal tea"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-[50%_40%] select-none"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
