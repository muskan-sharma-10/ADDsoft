import React from "react";
import { buildMetadata } from "@/lib/seo";
import { OFFICES } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Connect with ADDsoft Technologies Limited headquarters in Cuttack and nine regional offices across India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak with our engineering & sales desks."
        description="Enquiries for self-service kiosks, fine-pitch LED walls, AT-Signage networks, enterprise software, or institutional procurement."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <ContactExperienceSection />

      <section id="offices" className="bg-warm-light border-t border-charcoal/10 py-20 lg:py-28">
        <div className="container-editorial">
          <p className="label-mono text-steel">Offices</p>
          <h2 className="mt-3 font-display text-3xl font-light text-charcoal sm:text-4xl">
            Corporate HQ & Nine Regional Locations
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <div key={office.city} className="border-t border-charcoal/15 pt-5">
                <p className="label-mono text-steel">
                  {office.isHeadquarters ? "Headquarters" : office.label}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-light text-charcoal">
                  {office.city}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-dark">
                  {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
