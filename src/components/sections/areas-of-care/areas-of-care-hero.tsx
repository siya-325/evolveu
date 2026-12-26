import Image from "next/image";

import { Container } from "@/components/layout/container";

/**
 * Dedicated Areas of Care hero matching the compact height of `PageHero`.
 *
 * Uses EVOLVEU's Soft Botanical (`bg-surface-botanical`, `#F6F9F0`) — off-white
 * with a hint of green — paired with the transparent `VibrantHealthyFoodBowl.png`
 * cutout anchored flush to the bottom-right so the wrist emerges naturally
 * from the lower edge of the section. Contrast: `charcoal` 14.13:1 AAA,
 * `muted-slate` 6.39:1 AA per docs/02-design-system.md.
 */
export function AreasOfCareHero() {
  return (
    <section
      aria-labelledby="areas-of-care-hero-heading"
      className="relative isolate overflow-hidden bg-surface-botanical pt-16 lg:pt-20"
    >
      <Container>
        <div className="mx-auto flex max-w-[77.5rem] flex-col md:min-h-[23rem] md:flex-row md:items-center md:justify-between md:gap-8 lg:min-h-[26rem]">
          {/* Left: Editorial copy lockup on Soft Botanical */}
          <div className="relative z-10 py-14 sm:py-16 md:py-20 lg:py-24">
            <p className="text-eyebrow tracking-[0.14em] text-muted-slate">
              Areas of Care
            </p>
            <h1
              id="areas-of-care-hero-heading"
              className="mt-4 text-heading-2 leading-[1.06] font-medium tracking-[-0.025em] text-charcoal lg:text-heading-1"
            >
              <span className="block sm:whitespace-nowrap">
                Four disciplines.
              </span>
              <span className="block sm:whitespace-nowrap">
                One connected view.
              </span>
            </h1>
          </div>

          {/* Right: Transparent bowl-in-hand cutout anchored to the bottom edge */}
          <div className="pointer-events-none flex shrink-0 justify-center self-center select-none md:-mt-8 md:self-end lg:-mt-10">
            <Image
              src="/images/services/VibrantHealthyFoodBowl.png"
              alt="Hand holding a speckled ceramic bowl of soft-boiled egg, edamame, kale, cherry tomatoes, grains, and sesame seeds"
              width={452}
              height={600}
              preload
              className="h-auto w-[15rem] object-contain object-bottom sm:w-[17rem] md:w-[18.5rem] lg:w-[21rem] xl:w-[22.5rem]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
