import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

interface PathwayItem {
  readonly number: string;
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly summary: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly href: string;
}

/**
 * Temporary draft placeholder content and stand-in photography ONLY.
 * - Replace copy with approved EVOLVEU programme names and summaries
 *   before launch (see AGENTS.md Rule #20).
 * - Replace temporary pillar images with dedicated Phase 04 pathway assets in
 *   public/images/programmes/.
 */
const pathways: readonly PathwayItem[] = [
  {
    number: "01",
    id: "pathway-one",
    tag: "Foundational",
    title: "Sample Pathway One",
    summary:
      "Placeholder summary describing an initial whole-woman assessment across symptoms, history, and goals.",
    imageSrc: "/images/home/pillar-medical.webp",
    imageAlt:
      "Female physician in a white coat consulting calmly with a patient across a sunlit pale oak desk",
    href: "/programmes/#pathway-one",
  },
  {
    number: "02",
    id: "pathway-two",
    tag: "Structured",
    title: "Sample Pathway Two",
    summary:
      "Placeholder summary aligning personalised nutrition, movement, medical review, and emotional wellbeing.",
    imageSrc: "/images/home/pillar-nutrition.webp",
    imageAlt:
      "Hands in white linen sleeves holding a ceramic bowl of yogurt, fresh berries, figs, granola, and seeds",
    href: "/programmes/#pathway-two",
  },
  {
    number: "03",
    id: "pathway-three",
    tag: "Transitional",
    title: "Sample Pathway Three",
    summary:
      "Placeholder summary for focused support during hormonal or life-stage transitions as needs evolve.",
    imageSrc: "/images/home/pillar-mental.webp",
    imageAlt:
      "Woman seated peacefully in a sunlit cream armchair holding a glass of herbal tea by sheer curtains",
    href: "/programmes/#pathway-three",
  },
  {
    number: "04",
    id: "pathway-four",
    tag: "Long-Term",
    title: "Sample Pathway Four",
    summary:
      "Placeholder summary for proactive preventive care supporting strength, steadiness, and everyday vitality.",
    imageSrc: "/images/home/pillar-physical.webp",
    imageAlt:
      "Woman in soft-sage activewear performing a morning mobility stretch in a sunlit studio",
    href: "/programmes/#pathway-four",
  },
];

export function FourPathwaysSection() {
  return (
    <section
      aria-labelledby="four-pathways-heading"
      className="bg-surface-neutral py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          {/* Section Header */}
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between xl:gap-8">
            <h2
              id="four-pathways-heading"
              className="min-w-0 text-heading-2 leading-[1.08] font-medium tracking-[-0.02em] text-charcoal"
            >
              <span className="block">Four pathways.</span>
              <span className="block md:whitespace-nowrap">
                Built around where you are.
              </span>
            </h2>

            <div className="shrink-0">
              <Button asChild variant="outline">
                <Link href="/programmes/">
                  <span>View all programmes</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>

          {/* 2×2 Grid of Horizontal Split Cards (Image Left / Text Right) */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:mt-14 lg:grid-cols-2 lg:gap-7">
            {pathways.map((pathway) => (
              <article
                key={pathway.id}
                className="group grid h-full grid-cols-1 overflow-hidden border border-soft-border bg-surface-default sm:grid-cols-[42%_1fr]"
              >
                {/* Left Image */}
                <Link
                  href={pathway.href}
                  aria-label={`Explore ${pathway.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-neutral focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring sm:aspect-auto sm:h-full sm:min-h-[15.5rem] lg:min-h-[16.5rem]"
                >
                  <Image
                    src={pathway.imageSrc}
                    alt={pathway.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 38vw, 92vw"
                    className="object-cover object-top transition-transform duration-500 ease-out select-none group-hover:scale-[1.02]"
                  />
                </Link>

                {/* Right Text */}
                <div className="flex min-w-0 flex-col p-6 sm:p-7 lg:p-6 xl:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-caption font-medium tracking-[0.06em] text-secondary-text tabular-nums">
                      {pathway.number}
                    </span>
                    <span className="text-eyebrow tracking-[0.14em] text-secondary-text">
                      {pathway.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-[1.375rem] leading-[1.2] font-normal tracking-[-0.015em] text-charcoal xl:text-[1.5rem]">
                    {pathway.title}
                  </h3>

                  <p className="mt-2.5 text-body-sm leading-[1.6] text-muted-slate">
                    {pathway.summary}
                  </p>

                  <div className="mt-auto pt-5">
                    <Link
                      href={pathway.href}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xs text-body-sm font-medium whitespace-nowrap text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      <span>Explore pathway</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
