import React from "react";
import { buildMetadata } from "@/lib/seo";
import { HeroVideoSection } from "@/components/home/HeroVideoSection";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ProductGallerySection } from "@/components/home/ProductGallerySection";
import { CinematicInterludeSection } from "@/components/home/CinematicInterludeSection";
import { HeritageSection } from "@/components/home/HeritageSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ClientsTrustSection } from "@/components/home/ClientsTrustSection";
import { ApplicationsSection } from "@/components/home/ApplicationsSection";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "ADDsoft Technologies — Engineering the Future of Connected Technology",
  description:
    "ADDsoft Technologies Limited engineers self-service kiosks, fine-pitch LED video walls, AT-Signage displays, enterprise software, and precision steel enclosures across India since 2005.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroVideoSection />
      <BrandStatementSection />
      <CapabilitiesSection />
      <ProductGallerySection />
      <CinematicInterludeSection />
      <HeritageSection />
      <IndustriesSection />
      <ClientsTrustSection />
      <ApplicationsSection />
      <ContactExperienceSection />
    </>
  );
}
