import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";

interface LifeStageItem {
  readonly number: string;
  readonly id: string;
  readonly title: string;
  readonly theme: string;
  readonly summary: string;
  readonly href: string;
}

/**
 * Draft life-stage structure aligned with EVOLVEU's positioning
 * ("from menarche to menopause and beyond"). Refine copy once final
 * client-approved wording is supplied.
 */
const lifeStages: readonly LifeStageItem[] = [
  {
    number: "01",
    id: "menarche-early-years",
    title: "Menarche & Early Years",
    theme: "Foundations",
    summary:
      "Build cycle literacy, nourishing habits and emotional confidence as your body begins to change.",
    href: "/who-we-support/#menarche-early-years",
  },
  {
    number: "02",
    id: "reproductive-years",
    title: "Reproductive Years",
    theme: "Balance",
    summary:
      "Coordinated care for hormones, energy, gut health and stress through demanding decades.",
    href: "/who-we-support/#reproductive-years",
  },
  {
    number: "03",
    id: "pregnancy-postpartum",
    title: "Pregnancy & Postpartum",
    theme: "Maternal",
    summary:
      "Align trimester nutrition, safe movement, clinical guidance and postpartum recovery.",
    href: "/who-we-support/#pregnancy-postpartum",
  },
  {
    number: "04",
    id: "perimenopause-midlife",
    title: "Perimenopause & Midlife",
    theme: "Transition",
    summary:
      "Support sleep, metabolic steadiness, strength and mental clarity as rhythms shift.",
    href: "/who-we-support/#perimenopause-midlife",
  },
  {
    number: "05",
    id: "menopause-beyond",
    title: "Menopause & Beyond",
    theme: "Longevity",
    summary:
      "Protect bone, heart and metabolic health for sustained mobility and everyday vitality.",
    href: "/who-we-support/#menopause-beyond",
  },
];

export function LifeStagesSection() {
  return (
    <section
      aria-labelledby="life-stages-heading"
      className="bg-surface-default py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto grid max-w-[77.5rem] grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Sharp-Edged Editorial Portrait with Bottom Scrim & Headline */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-neutral lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[38rem]">
            {/* Temporary unused studio image; swap src for dedicated vertical portrait in Phase 04 */}
            <Image
              src="/images/home/connected-detail.webp"
              alt="Sunlit marble counter with a glass carafe of cucumber-lemon water and a ceramic bowl of fresh greens and berries by an open window"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-center select-none"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-9">
              <p className="text-eyebrow tracking-[0.14em] text-white/90">
                Who we support
              </p>
              <h2
                id="life-stages-heading"
                className="mt-2.5 max-w-[22rem] text-heading-3 font-heading leading-[1.2] font-normal tracking-[-0.015em] text-white"
              >
                Care shaped for every stage — from first cycle to longevity.
              </h2>
            </div>
          </div>

          {/* Right Ruled Editorial Index */}
          <div className="lg:col-span-7">
            <ul>
              {lifeStages.map((stage, index) => (
                <li
                  key={stage.id}
                  className="border-b border-soft-border last:border-b-0"
                >
                  <Link
                    href={stage.href}
                    className={`group flex items-start gap-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-6 ${
                      index === 0
                        ? "pt-0 pb-6 sm:pb-7 lg:pb-8"
                        : index === lifeStages.length - 1
                          ? "pt-6 pb-0 sm:pt-7 lg:pt-8"
                          : "py-6 sm:py-7 lg:py-8"
                    }`}
                  >
                    <span className="w-6 shrink-0 pt-2 text-caption text-secondary-text tabular-nums">
                      {stage.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <h3 className="font-heading text-[1.5rem] leading-[1.18] font-normal tracking-[-0.015em] text-charcoal sm:text-[1.875rem] xl:text-[2.125rem]">
                          {stage.title}
                        </h3>
                        <span className="shrink-0 font-heading text-[1.125rem] leading-[1.2] font-normal tracking-[-0.01em] text-secondary-text sm:text-right sm:text-[1.375rem] sm:text-charcoal">
                          {stage.theme}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-col gap-3 sm:mt-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                        <p className="max-w-[26rem] text-body-sm leading-[1.6] text-muted-slate">
                          {stage.summary}
                        </p>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-body-sm font-medium whitespace-nowrap text-charcoal">
                          <span>Explore</span>
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
