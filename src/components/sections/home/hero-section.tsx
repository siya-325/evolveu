import Image from "next/image";

import { Container } from "@/components/layout/container";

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

      {/* Subtle ambient white wash for guaranteed text contrast on smaller viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/65 sm:bg-white/40 lg:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/75 via-white/30 to-transparent lg:from-white/30 lg:via-transparent lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/35 to-transparent"
      />

      {/* Foreground Editorial Heading */}
      <Container className="relative z-10">
        <div className="max-w-[38rem] lg:max-w-[46rem]">
          <h1 id="hero-heading" className="text-heading-1 text-dark-forest">
            Care designed
            <br />
            for every stage
            <br />
            of womanhood
          </h1>
        </div>
      </Container>
    </section>
  );
}
