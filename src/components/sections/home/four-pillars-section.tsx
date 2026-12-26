import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";

interface PillarItem {
  readonly id: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly href: string;
}

const pillars: readonly PillarItem[] = [
  {
    id: "nutrition",
    title: "Nutrition",
    tagline: "Nourish. Restore. Optimise.",
    summary:
      "Personalised nutrition supporting hormonal, gut and metabolic health across every stage of life.",
    imageSrc: "/images/home/pillar-nutrition.webp",
    imageAlt:
      "Hands in white linen sleeves holding a ceramic bowl of yogurt, fresh berries, figs, granola, and seeds by a sunlit window",
    href: "/areas-of-care/#nutrition",
  },
  {
    id: "physical-wellness",
    title: "Physical Wellness",
    tagline: "Move. Strengthen. Rebuild.",
    summary:
      "Strength, mobility and physical confidence that supports the life you want to live.",
    imageSrc: "/images/home/pillar-physical.webp",
    imageAlt:
      "Woman in soft-sage activewear performing a morning mobility lunge stretch on a pale mat inside a sunlit studio",
    href: "/areas-of-care/#physical-wellness",
  },
  {
    id: "medical-care",
    title: "Medical Care",
    tagline: "Assess. Prevent. Treat.",
    summary:
      "Clinical evaluation, diagnosis and preventive care guided by your symptoms, history and risk factors.",
    imageSrc: "/images/home/pillar-medical.webp",
    imageAlt:
      "Female physician in a tailored white coat consulting calmly with a patient across a sunlit pale oak desk",
    href: "/areas-of-care/#medical-care",
  },
  {
    id: "mental-emotional-wellbeing",
    title: "Mental & Emotional Wellbeing",
    tagline: "Understand. Heal. Thrive.",
    summary:
      "Support for stress, relationships and emotional pressures as part of whole-person care.",
    imageSrc: "/images/home/pillar-mental.webp",
    imageAlt:
      "Woman seated peacefully in a sunlit cream armchair holding a clear glass of herbal tea near sheer window curtains",
    href: "/areas-of-care/#mental-emotional-wellbeing",
  },
];

export function FourPillarsSection() {
  return (
    <section
      aria-labelledby="four-pillars-heading"
      className="bg-surface-botanical section-space-compact"
    >
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          <h2
            id="four-pillars-heading"
            className="mx-auto mb-8 max-w-[34rem] text-center text-heading-2 leading-[1.1] font-medium tracking-[-0.02em] text-charcoal sm:mb-10 lg:mb-12 lg:max-w-none"
          >
            Four pillars. One connected approach.
          </h2>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-6 xl:gap-7">
            {pillars.map((pillar) => (
              <article key={pillar.id} className="group flex h-full flex-col">
                <Link
                  href={pillar.href}
                  className="block overflow-hidden bg-surface-neutral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  aria-label={`Learn more about ${pillar.title}`}
                >
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    width={864}
                    height={1152}
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 44vw, 92vw"
                    className="aspect-[3/4] h-auto w-full object-cover object-top transition-transform duration-500 ease-out select-none group-hover:scale-[1.02]"
                  />
                </Link>

                <h3 className="mt-5 font-heading text-[1.375rem] leading-[1.2] font-medium tracking-[-0.01em] text-charcoal">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-body-sm leading-[1.6] text-muted-slate">
                  <span className="font-medium text-charcoal">
                    {pillar.tagline}
                  </span>{" "}
                  {pillar.summary}
                </p>

                <div className="mt-auto pt-5">
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center rounded-xs text-eyebrow tracking-[0.14em] text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors duration-200 hover:decoration-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    Learn More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
