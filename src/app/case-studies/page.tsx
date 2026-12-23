import React from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Explore ADDsoft Technologies' reference solution blueprints covering railway CMS kiosks, industrial safety induction systems, and multi-location AT-Signage deployments.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case Studies"
        title="Deployment Blueprints & Project Architecture"
        description="Structured solution architectures illustrating our end-to-end hardware and software approach. Client-specific names and quantitative metrics are labeled as placeholders pending approved publication."
        breadcrumbs={[{ label: "Case Studies" }]}
      />
      <CaseStudiesSection />
      <ContactCtaSection />
    </>
  );
}
