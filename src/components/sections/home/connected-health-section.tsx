import Image from "next/image";

import { Container } from "@/components/layout/container";

export function ConnectedHealthSection() {
  return (
    <section
      aria-label="Connected health philosophy"
      className="bg-surface-default section-space-standard"
    >
      <Container variant="compact">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Transparent Cutout Bowl (floats directly on pure white) */}
          <div className="mx-auto w-full max-w-[26rem] sm:max-w-[31rem] lg:col-span-6 lg:max-w-none">
            <Image
              src="/images/home/FreshlyPreparedVegetableSaladPhotoroom.png"
              alt="Overhead bowl of fresh vegetable salad with microgreens, radish, cucumber, red pepper, and tomato lined with white parchment"
              width={1200}
              height={1200}
              sizes="(min-width: 1024px) 44vw, 90vw"
              className="aspect-square h-auto w-full object-contain select-none"
            />
          </div>

          {/* Right Editorial Quote (serious, direct, zero clutter) */}
          <figure className="lg:col-span-6 lg:pl-4 xl:pl-8">
            <blockquote className="text-heading-3 font-heading leading-[1.32] font-medium tracking-[-0.015em] text-charcoal">
              &ldquo;Your health should enable the life you want to live — not
              become another thing your life has to work around.&rdquo;
            </blockquote>

            <div
              aria-hidden="true"
              className="mt-7 h-[2px] w-10 bg-charcoal sm:mt-8"
            />

            <figcaption className="mt-5 text-body-sm font-medium text-muted-slate">
              We see the woman behind the symptoms.
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
