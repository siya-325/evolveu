import type { Metadata } from "next";

import {
  FaqSection,
  type FaqEntry,
} from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Programmes",
  path: "/programmes/",
});

/**
 * Draft FAQ copy grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Review with client before launch.
 */
const programmesFaqs: readonly FaqEntry[] = [
  {
    id: "programmes-choose",
    question: "How do I know which pathway fits me best?",
    answer:
      "You do not have to decide alone. An initial conversation helps clarify your priorities and recommends the pathway that best fits where you are today.",
  },
  {
    id: "programmes-flexible",
    question: "Are programmes fixed or adjusted to individual goals?",
    answer:
      "Pathways provide structure and steady pacing, while specific recommendations are personalised around your symptoms, history, lifestyle, and evolving goals.",
  },
  {
    id: "programmes-disciplines",
    question: "Can a programme bring together multiple disciplines?",
    answer:
      "Yes. Bringing nutrition, physical wellness, medical care, and emotional wellbeing together is central to EVOLVEU's coordinated model.",
  },
  {
    id: "programmes-details",
    question: "When are programme details and availability confirmed?",
    answer:
      "Reach out through the contact page to share what you are looking for. Final pathway details, scope, and scheduling are confirmed directly with our team.",
  },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        headingLines={["Structured pathways", "built around you."]}
        description="Thoughtful, paced ways to begin connected care — whether you are looking for clarity, steadier rhythm, or long-term support."
        secondaryCta={{ label: "Areas of care", href: "/areas-of-care/" }}
      />
      <FaqSection
        items={programmesFaqs}
        intro="Key questions about choosing and beginning an EVOLVEU pathway."
        secondaryCta={{ label: "Who we support", href: "/who-we-support/" }}
        className="bg-surface-neutral"
      />
      <FinalCtaSection />
    </>
  );
}
