import type { Metadata } from "next";

import {
  FaqSection,
  type FaqEntry,
} from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Who We Support",
  path: "/who-we-support/",
});

/**
 * Draft FAQ copy grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Review with client before launch.
 */
const whoWeSupportFaqs: readonly FaqEntry[] = [
  {
    id: "support-stages",
    question: "Which life stages does EVOLVEU support?",
    answer:
      "EVOLVEU supports women from menarche to menopause and beyond — spanning early cycle foundations, reproductive years, pregnancy and postpartum, perimenopause, and healthy longevity.",
  },
  {
    id: "support-changing-needs",
    question: "Is care adapted as my symptoms or priorities change?",
    answer:
      "Yes. Women's health is not static, so support is designed to evolve alongside changing rhythms, work demands, recovery periods, and long-term goals.",
  },
  {
    id: "support-unsure",
    question: "Can I reach out even if I feel between stages or unsure?",
    answer:
      "Of course. You do not need a clear label or diagnosis to begin — many women reach out simply because something feels off and they want calm, coordinated clarity.",
  },
  {
    id: "support-personalised",
    question: "How is care personalised for different age groups?",
    answer:
      "Conversations consider your stage of life, personal history, everyday routine, and emotional bandwidth so recommendations remain realistic, respectful, and relevant.",
  },
];

export default function WhoWeSupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Support"
        headingLines={["Care shaped for", "every stage of life."]}
        description="Supporting women from menarche to menopause and beyond — with thoughtful attention to how health needs evolve over time."
        secondaryCta={{ label: "Areas of care", href: "/areas-of-care/" }}
      />
      <FaqSection
        items={whoWeSupportFaqs}
        intro="Answers to common questions about the women and life stages EVOLVEU supports."
        secondaryCta={{ label: "View programmes", href: "/programmes/" }}
        className="bg-surface-neutral"
      />
      <FinalCtaSection />
    </>
  );
}
