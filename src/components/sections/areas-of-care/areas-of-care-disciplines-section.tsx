import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { services } from "@/content/services";

/**
 * Section 1 of `/areas-of-care/` — Pure White (`#FFFFFF`) editorial index
 * holding all four disciplines in a calm 2×2 desktop grid (single column on
 * mobile/tablet). Keeps every homepage anchor ID (`#nutrition`,
 * `#physical-wellness`, `#medical-care`, `#mental-emotional-wellbeing`)
 * visible without card boxes, shadows, italics, or coloured accent text.
 */
export function AreasOfCareDisciplinesSection() {
  return (
    <section
      aria-labelledby="disciplines-heading"
      className="bg-surface-default py-16 sm:py-20 lg:py-24"
    >
      <h2 id="disciplines-heading" className="sr-only">
        Our four areas of care
      </h2>

      {/* Open 2×2 editorial grid on desktop, single column on mobile/tablet */}
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          <div className="grid grid-cols-1 gap-y-14 sm:gap-y-16 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-20 xl:gap-x-16">
            {services.map((area) => {
              return (
                <article
                  key={area.id}
                  id={area.slug}
                  className="group flex scroll-mt-24 flex-col"
                >
                  {/* Framed photograph focused on each discipline's main subject across all viewports */}
                  {area.imageSrc ? (
                    <div className="overflow-hidden bg-surface-neutral">
                      <Image
                        src={area.imageSrc}
                        alt={area.imageAlt ?? area.title}
                        width={864}
                        height={1152}
                        sizes="(min-width: 1024px) 44vw, 92vw"
                        style={{
                          objectPosition: area.imagePosition ?? "50% 50%",
                        }}
                        className="aspect-[6/5] h-auto w-full object-cover transition-transform duration-500 ease-out select-none group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : null}

                  {/* Index + Eyebrow */}
                  <div className="mt-6 flex items-center gap-3 text-eyebrow tracking-[0.14em] text-secondary-text">
                    <span className="font-medium text-charcoal tabular-nums">
                      {area.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-soft-border"
                    />
                    <span>{area.category}</span>
                  </div>

                  {/* Upright Lora title */}
                  <h3 className="mt-3 font-heading text-heading-3 leading-[1.16] font-medium tracking-[-0.015em] text-charcoal">
                    {area.title}
                  </h3>

                  {/* Tagline + concise summary */}
                  <p className="mt-3 max-w-[34rem] text-body-sm leading-[1.65] text-muted-slate">
                    {area.tagline ? (
                      <span className="font-medium text-charcoal">
                        {area.tagline}{" "}
                      </span>
                    ) : null}
                    {area.summary}
                  </p>

                  {/* Clean 2×2 bulleted focus areas (no dividing lines) */}
                  {area.focusAreas && area.focusAreas.length > 0 ? (
                    <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {area.focusAreas.map((focus) => (
                        <li
                          key={focus}
                          className="flex items-center gap-2.5 text-caption text-charcoal"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-brand-blue"
                          />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {/* Baseline-aligned quiet action link */}
                  {area.ctaHref && area.ctaLabel ? (
                    <div className="mt-auto pt-6">
                      <Link
                        href={area.ctaHref}
                        className="inline-flex items-center gap-2 rounded-xs text-caption font-medium text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors duration-200 hover:decoration-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        <span>{area.ctaLabel}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5"
                          strokeWidth={1.5}
                        />
                      </Link>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
