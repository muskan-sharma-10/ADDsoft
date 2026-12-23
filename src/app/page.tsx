import React from "react";
import { buildMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ExpertiseSection } from "@/components/home/ExpertiseSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { CertificationsSection } from "@/components/home/CertificationsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "ADDsoft Technologies — Technology That Connects. Innovation That Transforms.",
  description:
    "ADDsoft Technologies Limited delivers IT infrastructure, enterprise software, self-service kiosks, AT-Signage digital displays, LED video walls, vending automation, IoT solutions, and in-house hardware manufacturing across India.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactSection />
      <AboutSection />
      <ExpertiseSection />
      <FeaturedProductsSection />
      <IndustriesSection />
      <WhyChooseSection />
      <CaseStudiesSection />
      <ClientsSection />
      <CertificationsSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
}
