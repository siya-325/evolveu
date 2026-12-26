import type { Metadata } from "next";

import { ConnectedHealthSection } from "@/components/sections/home/connected-health-section";
import { FaqSection } from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { FourPathwaysSection } from "@/components/sections/home/four-pathways-section";
import { FourPillarsSection } from "@/components/sections/home/four-pillars-section";
import { HeroSection } from "@/components/sections/home/hero-section";
import { LifeStagesSection } from "@/components/sections/home/life-stages-section";
import { TestimonialsSection } from "@/components/sections/home/testimonials-section";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.name,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ConnectedHealthSection />
      <FourPillarsSection />
      <LifeStagesSection />
      <FourPathwaysSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
