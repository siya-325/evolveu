import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-surface-botanical pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Full-bleed background photograph */}
      <Image
        src="/images/home/hero-north-indian.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-[74%_0%] select-none sm:object-[72%_0%] lg:object-[70%_0%]"
      />

      {/* Ambient white wash on mobile/tablet only — keeps desktop curtains crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/70 sm:bg-white/45 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/80 via-white/35 to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/30 to-transparent"
      />

      {/* Foreground Editorial Lockup */}
      <Container className="relative z-10">
        <div className="max-w-[34rem] lg:max-w-[38rem]">
          <p className="mb-5 text-eyebrow tracking-[0.16em] text-charcoal sm:mb-6">
            Free to be her.
          </p>

          <h1
            id="hero-heading"
            className="text-heading-1 leading-[1.03] font-medium tracking-[-0.025em] text-charcoal"
          >
            <span className="block">Strong in body.</span>
            <span className="mt-1 block sm:mt-1.5">At ease in mind.</span>
            <span className="mt-1 block sm:mt-1.5">
              Own your{" "}
              <span className="inline-flex items-center whitespace-nowrap">
                <span>health</span>
                <span
                  aria-hidden="true"
                  className="ml-3.5 inline-block h-[2px] w-10 shrink-0 bg-charcoal sm:ml-4 sm:h-[2.5px] sm:w-14 lg:ml-5 lg:h-[3px] lg:w-16"
                />
              </span>
            </span>
          </h1>

          {/* Generous breathing room between statement and single action row */}
          <div className="mt-9 flex flex-col items-start gap-5 sm:mt-11 sm:flex-row sm:items-center sm:gap-7 lg:mt-12 lg:gap-8">
            <Button asChild size="lg">
              <Link href="/contact/">Start Your Journey</Link>
            </Button>

            <div className="flex flex-col gap-0.5 sm:border-l sm:border-charcoal/25 sm:pl-7 lg:pl-8">
              <p className="text-body-sm font-medium text-charcoal">
                From Menarche to Menopause
              </p>
              <p className="text-caption text-muted-slate">
                Mind, Body and Beyond.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
