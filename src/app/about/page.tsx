import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/about/about-hero";
import { ConnectedCareSection } from "@/components/sections/about/connected-care-section";
import { EvolveuDifferenceSection } from "@/components/sections/about/evolveu-difference-section";
import { OurStandSection } from "@/components/sections/about/our-stand-section";
import {
  FaqSection,
  type FaqEntry,
} from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  path: "/about/",
});

/**
 * Draft FAQ copy grounded in EVOLVEU's approved positioning
 * (docs/01-creative-direction.md). Review with client before launch.
 */
const aboutFaqs: readonly FaqEntry[] = [
  {
    id: "about-philosophy",
    question: "What is EVOLVEU's core philosophy?",
    answer:
      "EVOLVEU believes health should enable the life you want to live — bringing clinical credibility, warmth, and personalised whole-woman support into one calm experience.",
  },
  {
    id: "about-what-it-is",
    question: "Is EVOLVEU a nutrition clinic, fitness app, or hospital?",
    answer:
      "None of those alone. EVOLVEU is an integrated women's health, wellness, and longevity platform uniting nutrition, physical wellness, medical care, and mental and emotional wellbeing.",
  },
  {
    id: "about-values",
    question: "What values guide the care experience?",
    answer:
      "Clarity, empathy, personalisation, and respect across age groups — ensuring every woman feels heard, supported, and never rushed or reduced to a single symptom.",
  },
  {
    id: "about-contact",
    question: "How can I get in touch with the team?",
    answer:
      "Visit the contact page to start a conversation or request a consultation. We will follow up directly with next steps.",
  },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ConnectedCareSection />
      <OurStandSection />
      <EvolveuDifferenceSection />
      <FaqSection
        items={aboutFaqs}
        intro="A quick look at what shapes EVOLVEU and how we work."
        secondaryCta={{ label: "Who we support", href: "/who-we-support/" }}
        className="bg-surface-neutral"
      />
      <FinalCtaSection />
    </>
  );
}
