import type { Metadata } from "next";

import { ConnectedHealthSection } from "@/components/sections/home/connected-health-section";
import { FourPillarsSection } from "@/components/sections/home/four-pillars-section";
import { HeroSection } from "@/components/sections/home/hero-section";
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
    </>
  );
}
