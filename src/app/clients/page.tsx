import React from "react";
import { buildMetadata } from "@/lib/seo";
import { CERTIFICATIONS, CLIENT_LOGOS, COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Clients & Trust",
  description:
    "Verified clients, public-sector procurement channels, and ISO management certifications of ADDsoft Technologies Limited.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Clients & Trust"
        title="Long-standing relationships across industry & public sector."
        description="Selected organizations sourced from ADDsoft Technologies' official client directory, alongside verified procurement channels and ISO standards."
        breadcrumbs={[{ label: "Clients" }]}
      />

      <section className="bg-warm py-20 lg:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-2 border-l border-t border-charcoal/12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="group flex h-32 flex-col items-center justify-center gap-2 border-r border-b border-charcoal/12 bg-white/70 p-5 transition-colors hover:bg-white"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-11 max-w-full object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                />
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-steel opacity-0 transition-opacity group-hover:opacity-100">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 border-t border-charcoal/15 pt-12 md:grid-cols-3">
            {COMPANY.procurementChannels.map((ch) => (
              <div key={ch.name}>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-charcoal">
                  {ch.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel-dark">{ch.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 border-t border-charcoal/15 pt-12">
            <p className="label-mono text-steel">Verified ISO Standards</p>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {CERTIFICATIONS.map((c) => (
                <div key={c.code} className="border-t border-charcoal/12 pt-5">
                  <p className="font-mono text-xs text-charcoal">{c.code}</p>
                  <h3 className="mt-2 font-display text-lg font-medium text-charcoal">{c.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-steel-dark">{c.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactExperienceSection />
    </>
  );
}
