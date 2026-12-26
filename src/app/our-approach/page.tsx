import type { Metadata } from "next";

import {
  FaqSection,
  type FaqEntry,
} from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Our Approach",
  path: "/our-approach/",
});

/**
 * Draft FAQ copy grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Review with client before launch.
 */
const ourApproachFaqs: readonly FaqEntry[] = [
  {
    id: "approach-first",
    question: "What happens first when I connect with EVOLVEU?",
    answer:
      "Every journey begins by listening — taking time to understand your story, symptoms, context, and goals before shaping a personalised path forward.",
  },
  {
    id: "approach-silos",
    question: "Why does EVOLVEU avoid treating symptoms in isolation?",
    answer:
      "Nutrition, movement, medical factors, and emotional stress constantly influence one another. Looking at them together brings clearer insight and calmer, more sustainable guidance.",
  },
  {
    id: "approach-real-life",
    question: "How does a care plan adapt to everyday life?",
    answer:
      "Recommendations are paced around real schedules, energy levels, and personal preferences — designed to support the life you want to live rather than compete with it.",
  },
  {
    id: "approach-urgent",
    question: "Does EVOLVEU replace conventional hospital or emergency care?",
    answer:
      "No. EVOLVEU offers coordinated, personalised support across four disciplines. Urgent or emergency medical concerns should always be addressed directly by emergency services or a hospital.",
  },
];

export default function OurApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        headingLines={["Calm, coordinated", "whole-woman care."]}
        description="We listen first, look at the full picture, and bring four disciplines into a plan shaped for real life."
        secondaryCta={{ label: "View programmes", href: "/programmes/" }}
      />
      <FaqSection
        items={ourApproachFaqs}
        intro="How our integrated process works from the first conversation onward."
        secondaryCta={{ label: "Areas of care", href: "/areas-of-care/" }}
        className="bg-surface-neutral"
      />
      <FinalCtaSection />
    </>
  );
}
