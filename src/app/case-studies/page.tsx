import React from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ApplicationsSection } from "@/components/home/ApplicationsSection";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Applications",
  description:
    "Product application stories illustrating how ADDsoft Technologies integrates kiosks, LED video walls, AT-Signage, and software across railways, manufacturing, and enterprise.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Field Applications"
        title="Integrated architectures across sectors."
        description="Real product deployment patterns demonstrating how our hardware fabrication, self-service systems, and software operate together."
        breadcrumbs={[{ label: "Applications" }]}
      />
      <ApplicationsSection />
      <ContactExperienceSection />
    </>
  );
}
