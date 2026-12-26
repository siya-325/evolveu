import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

const differencePoints = [
  {
    number: "01",
    title: "We look at the whole woman.",
    description:
      "We consider more than a symptom, a diagnosis, or a number. Her biology, lifestyle, medical history, environment, relationships, responsibilities, and emotional experiences all form part of her health story.",
  },
  {
    number: "02",
    title: "We connect the dots.",
    description:
      "Nutrition, physical wellness, medical care, and emotional wellbeing are not competing approaches. They are complementary dimensions of health that may need to work together.",
  },
  {
    number: "03",
    title: "We personalise the journey.",
    description:
      "Every woman has different needs, priorities, and circumstances. The right approach is the one that makes sense for her. Not every woman needs every service or every professional.",
  },
  {
    number: "04",
    title: "We make health work in real life.",
    description:
      "Health recommendations should support the life a woman wants to live. We value practical, sustainable steps that can fit into her everyday routines and responsibilities.",
  },
  {
    number: "05",
    title: "We think beyond today.",
    description:
      "Our focus extends beyond short-term outcomes to prevention, strength, resilience, functional independence, healthy ageing, and long-term wellbeing.",
  },
] as const;

/**
 * Section 3 of `/about/` — Pure White (`#FFFFFF`) open 3×2 editorial grid
 * presenting the five principles from pages 5–6 of the client website copy
 * ("The EVOLVEU difference."). Slot 6 completes the grid cleanly with a
 * sharp-edged sunlit photograph, and the top header links subtly to
 * `/our-experts/` (where the founders' story and disciplines live).
 *
 * Imagery note: currently uses `public/images/home/pillar-physical.webp` as a
 * cohesive stand-in while bespoke photography in `public/images/about/` is
 * pending (`gemini-nano-banana-3` returned HTTP 503 during generation).
 */
export function EvolveuDifferenceSection() {
  return (
    <section
      aria-labelledby="evolveu-difference-heading"
      className="bg-surface-default py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          {/* Balanced header row: title left, closing manifesto + experts link right */}
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-12">
            <div>
              <p className="text-eyebrow tracking-[0.14em] text-secondary-text">
                Why EVOLVEU
              </p>
              <h2
                id="evolveu-difference-heading"
                className="mt-3 font-heading text-heading-2 leading-[1.12] font-medium tracking-[-0.02em] text-charcoal"
              >
                The EVOLVEU difference.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:max-w-[24rem] lg:items-end lg:text-right">
              <p className="text-body-sm leading-[1.65] text-muted-slate">
                Your health is not one-dimensional. Your care should not be
                either.
              </p>
              <Button asChild variant="outline" size="default">
                <Link href="/our-experts/">
                  <span>Meet our experts</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>

          {/* Open 3×2 editorial grid: 5 unboxed hairline-topped points + 1 clean photo slot */}
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-12">
            {differencePoints.map((point) => (
              <article
                key={point.number}
                className="flex flex-col border-t border-soft-border pt-6"
              >
                <div className="flex items-center gap-2.5 text-caption font-medium text-charcoal tabular-nums">
                  <span>{point.number}</span>
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-brand-blue"
                  />
                </div>
                <h3 className="mt-4 font-heading text-heading-3 leading-[1.2] font-medium tracking-[-0.012em] text-charcoal">
                  {point.title}
                </h3>
                <p className="mt-3 text-body-sm leading-[1.7] text-muted-slate">
                  {point.description}
                </p>
              </article>
            ))}

            {/* Slot 6: Clean unobstructed editorial photograph balancing the 3×2 grid */}
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface-neutral md:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[15rem]">
              <Image
                src="/images/home/pillar-physical.webp"
                alt="An Indian woman in sage activewear stretching calmly in a bright sunlit studio"
                fill
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
                className="object-cover object-[50%_40%] select-none"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
