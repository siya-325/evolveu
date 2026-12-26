import type { Metadata } from "next";

import {
  FaqSection,
  type FaqEntry,
} from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Areas of Care",
  path: "/areas-of-care/",
});

/**
 * Draft FAQ copy grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Review with client before launch.
 */
const areasOfCareFaqs: readonly FaqEntry[] = [
  {
    id: "areas-connected",
    question: "How do the four areas of care work together?",
    answer:
      "Nutrition, physical wellness, medical care, and mental and emotional wellbeing are treated as connected disciplines rather than separate referrals — helping recommendations reinforce each other.",
  },
  {
    id: "areas-all-four",
    question: "Do I need support across all four disciplines?",
    answer:
      "Not necessarily. Every plan reflects your current priorities, symptoms, and capacity — bringing in the areas that are most relevant right now and adjusting as needs change.",
  },
  {
    id: "areas-shift",
    question: "Can my focus shift from one area to another over time?",
    answer:
      "Yes. Health priorities change across seasons and life stages. Your plan can lean more on one area early on and gradually rebalance as you progress.",
  },
  {
    id: "areas-start",
    question: "Where should I begin if I am unsure which area applies?",
    answer:
      "Start with an initial conversation. You do not need to diagnose or choose a discipline on your own — we listen to the full picture first and guide the right starting point.",
  },
];

export default function AreasOfCarePage() {
  return (
    <>
      <PageHero
        eyebrow="Areas of Care"
        headingLines={["Four disciplines.", "One connected view."]}
        description="Nutrition, physical wellness, medical care, and mental and emotional wellbeing brought together around the whole woman."
        secondaryCta={{ label: "Our approach", href: "/our-approach/" }}
      />
      <FaqSection
        items={areasOfCareFaqs}
        intro="A few common questions about how EVOLVEU's four disciplines come together."
        secondaryCta={{ label: "Who we support", href: "/who-we-support/" }}
        className="bg-surface-neutral"
      />
      <FinalCtaSection />
    </>
  );
}
