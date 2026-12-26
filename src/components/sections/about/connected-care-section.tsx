import Image from "next/image";

import { Container } from "@/components/layout/container";

const connectedDimensions = [
  "Nutrition",
  "Physical Wellness",
  "Medical Care",
  "Mental & Emotional Wellbeing",
] as const;

/**
 * Section 1 of `/about/` — Pure White (`#FFFFFF`) editorial split grounded in
 * pages 3–4 of the client website copy ("A more connected way to care for
 * women."). Uses Option 1 (Typographic Editorial Split) with a calm editorial
 * photograph placed beneath the signature charcoal rule in the left column.
 *
 * Imagery note: currently uses `public/images/home/pillar-medical.webp` as a
 * cohesive stand-in while bespoke photography in `public/images/about/` is
 * pending (`gemini-nano-banana-3` returned HTTP 503 during generation).
 */
export function ConnectedCareSection() {
  return (
    <section
      aria-labelledby="connected-care-heading"
      className="bg-surface-default py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          {/* Section heading spanning cleanly above the aligned editorial split */}
          <div className="max-w-[44rem]">
            <p className="text-eyebrow tracking-[0.14em] text-secondary-text">
              Our Philosophy
            </p>
            <h2
              id="connected-care-heading"
              className="mt-3 font-heading text-heading-2 leading-[1.12] font-medium tracking-[-0.02em] text-charcoal"
            >
              A more connected way to care for women.
            </h2>
          </div>

          {/* Aligned 2-column editorial row: top and bottom edges lock cleanly on desktop */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-16">
            {/* Left column: Sharp-edged consultation photograph */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-neutral lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[21rem]">
              <Image
                src="/images/home/pillar-medical.webp"
                alt="An Indian physician in a warm, sunlit room listening attentively to a woman across a wooden consultation table"
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover object-[50%_48%] select-none"
              />
            </div>

            {/* Right column: Calm narrative prose + four connected dimensions strip */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="space-y-5">
                <p className="text-body leading-[1.72] text-muted-slate">
                  From a woman&rsquo;s first cycle through adolescence,
                  reproductive years, motherhood, midlife, perimenopause, and
                  menopause, her body is in continuous evolution. Yet
                  women&rsquo;s healthcare is often approached in fragments —
                  nutrition separate from fitness, hormonal concerns separate
                  from lifestyle, physical symptoms separate from emotional
                  wellbeing.
                </p>
                <p className="text-body leading-[1.72] text-muted-slate">
                  Every woman has a health story that extends beyond her medical
                  reports. Whether she is navigating PCOS, thyroid dysfunction,
                  fatigue, insulin resistance, irregular periods, joint pain,
                  disturbed sleep, or menopausal symptoms, her stress,
                  relationships, and responsibilities belong in the conversation
                  too.
                </p>
              </div>

              <div className="mt-8 border-t border-soft-border pt-6">
                <p className="text-eyebrow tracking-[0.12em] text-secondary-text">
                  Four dimensions, brought together
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {connectedDimensions.map((dimension) => (
                    <li
                      key={dimension}
                      className="flex items-center gap-2.5 text-body-sm font-medium text-charcoal"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-brand-blue"
                      />
                      <span>{dimension}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
