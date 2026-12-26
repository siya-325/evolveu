import Image from "next/image";

import { Container } from "@/components/layout/container";

export function ConnectedHealthSection() {
  return (
    <section
      aria-label="Connected health philosophy"
      className="bg-surface-default py-14 sm:py-8 lg:py-10"
    >
      <Container>
        <div className="mx-auto grid max-w-[77.5rem] grid-cols-1 items-center gap-8 sm:grid-cols-12 sm:gap-8 lg:gap-12 xl:gap-16">
          {/* Left Transparent Cutout Bowl (hidden on mobile; horizontal side-by-side from tablet upward) */}
          <div className="mx-auto hidden w-full sm:col-span-5 sm:block sm:max-w-[18rem] md:max-w-[22rem] lg:col-span-6 lg:max-w-[31rem]">
            <Image
              src="/images/home/FreshlyPreparedVegetableSaladPhotoroom.png"
              alt="Overhead bowl of fresh vegetable salad with microgreens, radish, cucumber, red pepper, and tomato lined with white parchment"
              width={1200}
              height={1200}
              sizes="(min-width: 1024px) 496px, (min-width: 768px) 352px, 288px"
              className="aspect-square h-auto w-full object-contain select-none"
            />
          </div>

          {/* Right Editorial Quote (serious, direct, zero clutter) */}
          <figure className="sm:col-span-7 lg:col-span-6 lg:pl-4 xl:pl-8">
            <blockquote className="text-heading-3 font-heading leading-[1.32] font-medium tracking-[-0.015em] text-charcoal">
              &ldquo;Your health should enable the life you want to live — not
              become another thing your life has to work around.&rdquo;
            </blockquote>

            <div
              aria-hidden="true"
              className="mt-7 h-[2px] w-10 bg-charcoal sm:mt-8"
            />

            <figcaption className="mt-5 text-body-sm font-medium text-deep-teal">
              We see the woman behind the symptoms.
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
