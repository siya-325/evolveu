import Image from "next/image";

import { Container } from "@/components/layout/container";

/**
 * Contact Us page hero matching the compact height and typography scale of
 * `AreasOfCareHero` (`pt-16 lg:pt-20`, `md:min-h-[23rem] lg:min-h-[26rem]`).
 *
 * Uses the fixed transparent navbar (`/contact/` is registered in `Header`).
 * Copy is strictly an eyebrow and a two-line upright Lora heading — no
 * description paragraph — stacked above the photo on mobile (< md) and
 * sitting over white negative space from tablet upward.
 *
 * Note: Currently uses `public/images/home/pillar-medical.webp` (864x1152) as
 * a temporary stand-in because `gemini-nano-banana-3` returned HTTP 503
 * during generation. Replace with a dedicated widescreen 16:9 asset in
 * `public/images/contact/` once capacity returns or final photography arrives.
 */
export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative isolate flex flex-col overflow-hidden border-b border-soft-border bg-surface-default pt-16 lg:pt-20"
    >
      {/* Editorial copy lockup — matches AreasOfCareHero height and spacing */}
      <Container className="relative z-10">
        <div className="mx-auto flex max-w-[77.5rem] flex-col md:min-h-[23rem] md:flex-row md:items-center lg:min-h-[26rem]">
          <div className="py-14 sm:py-16 md:py-20 lg:py-24">
            <p className="text-eyebrow tracking-[0.14em] text-muted-slate">
              Contact Us
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-4 text-heading-2 leading-[1.06] font-medium tracking-[-0.025em] text-charcoal lg:text-heading-1"
            >
              <span className="block sm:whitespace-nowrap">Every journey</span>
              <span className="block sm:whitespace-nowrap">begins here.</span>
            </h1>
          </div>
        </div>
      </Container>

      {/* Sunlit consultation photograph — below copy on mobile, feathered right backdrop from md upward */}
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:h-full md:w-[54%] lg:w-[50%] xl:w-[48%]">
        <Image
          src="/images/home/pillar-medical.webp"
          alt="A woman seated across from a clinician during a calm, sunlit consultation at a pale wooden table"
          fill
          preload
          sizes="(min-width: 1280px) 48vw, (min-width: 1024px) 50vw, (min-width: 768px) 54vw, 100vw"
          className="object-cover object-[50%_46%] md:object-[50%_42%]"
        />
        {/* Soft white feather along the left edge so the photograph blends seamlessly into the white canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:absolute md:inset-0 md:block md:bg-gradient-to-r md:from-surface-default md:via-surface-default/75 md:via-[16%] md:to-transparent md:to-[46%]"
        />
        {/* Subtle upper veil keeping the transparent navbar crisp across bright window highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:absolute md:inset-x-0 md:top-0 md:block md:h-24 md:bg-gradient-to-b md:from-surface-default/65 md:via-surface-default/20 md:to-transparent"
        />
      </div>
    </section>
  );
}
