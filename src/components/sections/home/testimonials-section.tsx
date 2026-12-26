"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import { Container } from "@/components/layout/container";

interface TestimonialItem {
  readonly id: string;
  readonly number: string;
  readonly quote: string;
  readonly attribution: string;
  readonly meta: string;
}

/**
 * Temporary layout placeholders ONLY — replace with approved, consented
 * EVOLVEU client stories before launch. Do not publish fabricated patient
 * testimonials, ratings, or clinical outcome claims as factual content.
 */
const placeholderStories: readonly TestimonialItem[] = [
  {
    id: "placeholder-story-1",
    number: "01",
    quote:
      "For the first time, nobody looked at my fatigue, my cycle, and my stress in separate silos. Having one team connect the dots made every recommendation feel realistic for my week.",
    attribution: "Sample Story A",
    meta: "Placeholder · Perimenopause",
  },
  {
    id: "placeholder-story-2",
    number: "02",
    quote:
      "Postpartum felt overwhelming because every specialist gave me a different list. The calm pacing and clear follow-ups helped me rebuild strength without guilt.",
    attribution: "Sample Story B",
    meta: "Placeholder · Pregnancy & Postpartum",
  },
  {
    id: "placeholder-story-3",
    number: "03",
    quote:
      "I arrived expecting a strict diet chart and left with a grounded plan that actually respected my work hours, sleep, and emotional bandwidth.",
    attribution: "Sample Story C",
    meta: "Placeholder · Reproductive Years",
  },
  {
    id: "placeholder-story-4",
    number: "04",
    quote:
      "Understanding what was changing in my body took away half the anxiety. Every conversation felt unrushed, respectful, and tailored to where I am today.",
    attribution: "Sample Story D",
    meta: "Placeholder · Menopause & Beyond",
  },
];

const totalStories = placeholderStories.length;
const totalStoriesLabel = String(totalStories).padStart(2, "0");

// Temporary rough layout figures — replace with verified rating & review count before launch (see AGENTS.md Rule #20).
const placeholderRatingSummary = {
  starCount: 5,
  averageLabel: "4.9 average",
  countLabel: "from 120 reviews",
} as const;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStory = placeholderStories[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === totalStories - 1;

  const showPrevious = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const showNext = () => {
    setActiveIndex((prev) => Math.min(totalStories - 1, prev + 1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft" && !isFirst) {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight" && !isLast) {
      event.preventDefault();
      showNext();
    }
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      className="bg-surface-neutral py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-[77.5rem]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <h2
              id="testimonials-heading"
              className="text-heading-2 font-heading leading-[1.1] font-medium tracking-[-0.02em] text-charcoal"
            >
              From women, in their own words.
            </h2>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:pb-1">
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-1"
              >
                {Array.from(
                  { length: placeholderRatingSummary.starCount },
                  (_, index) => (
                    <Star
                      key={index}
                      className="size-4 fill-brand-green-accent text-brand-green-accent"
                      strokeWidth={1.5}
                    />
                  ),
                )}
              </div>
              <p className="text-caption leading-snug text-secondary-text">
                <span className="font-medium text-charcoal">
                  {placeholderRatingSummary.averageLabel}
                </span>{" "}
                {placeholderRatingSummary.countLabel}
              </p>
            </div>
          </div>

          {/* White Editorial Review Surface on Off-White Section */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="mt-8 bg-surface-default p-8 sm:mt-10 sm:p-12 lg:mt-12 lg:p-16"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[auto_1fr_auto] sm:gap-8 lg:gap-12">
              <span
                aria-hidden="true"
                className="self-start font-heading text-[4.5rem] leading-[0.72] font-normal text-brand-green-accent select-none sm:text-[5.5rem] lg:pt-1 lg:text-[6.5rem]"
              >
                &ldquo;
              </span>

              <figure
                key={activeStory.id}
                aria-roledescription="slide"
                aria-label={`Story ${activeStory.number} of ${totalStoriesLabel}`}
                className="max-w-[50rem] min-w-0"
              >
                <blockquote className="font-heading text-[1.4375rem] leading-[1.38] font-normal tracking-[-0.012em] text-charcoal sm:text-[1.75rem] lg:text-[2rem] lg:leading-[1.36]">
                  {activeStory.quote}
                </blockquote>

                <figcaption className="mt-7 flex flex-col gap-0.5 sm:mt-8">
                  <span className="text-body-sm leading-snug font-medium text-charcoal">
                    {activeStory.attribution}
                  </span>
                  <span className="text-caption leading-snug text-secondary-text">
                    {activeStory.meta}
                  </span>
                </figcaption>
              </figure>

              <span
                aria-hidden="true"
                className="self-end justify-self-end font-heading text-[4.5rem] leading-[0.5] font-normal text-brand-green-accent select-none sm:text-[5.5rem] lg:pb-1 lg:text-[6.5rem]"
              >
                &rdquo;
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4 sm:mt-10">
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={showPrevious}
                disabled={isFirst}
                aria-label="Previous story"
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-interactive-border bg-transparent text-charcoal transition-colors duration-200 hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:border-soft-border disabled:text-disabled-text disabled:hover:border-soft-border disabled:hover:bg-transparent disabled:hover:text-disabled-text"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.5}
                />
              </button>
              <button
                type="button"
                onClick={showNext}
                disabled={isLast}
                aria-label="Next story"
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-interactive-border bg-transparent text-charcoal transition-colors duration-200 hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:border-soft-border disabled:text-disabled-text disabled:hover:border-soft-border disabled:hover:bg-transparent disabled:hover:text-disabled-text"
              >
                <ArrowRight
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.5}
                />
              </button>
            </div>

            <span
              aria-label={`Story ${activeIndex + 1} of ${totalStories}`}
              className="shrink-0 text-caption font-medium tracking-[0.06em] text-charcoal tabular-nums"
            >
              {activeStory.number} / {totalStoriesLabel}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
