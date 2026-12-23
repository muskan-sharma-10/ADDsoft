import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { CERTIFICATIONS, COMPANY, HERITAGE_FACTS, OFFICES } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Company",
  description:
    "ADDsoft Technologies Limited — founded in 2005 in Cuttack, Odisha, delivering software engineering, IT infrastructure, and in-house hardware manufacturing across India.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="Engineered in India since 2005."
        description="Uniting software engineering, enterprise IT infrastructure, and precision steel manufacturing under one accountable organization."
        breadcrumbs={[{ label: "Company" }]}
      />

      <section className="bg-warm py-20 lg:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="label-mono text-steel">Overview</p>
              <h2 className="font-display text-3xl font-light tracking-[-0.03em] text-charcoal sm:text-4xl">
                {COMPANY.legalName}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {COMPANY.aboutSummary}
              </p>
              <p className="font-mono text-xs text-steel">
                Corporate Identification Number: {COMPANY.cin}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden bg-warm-muted">
                <img
                  src="/assets/editorial/steel-fabrication.jpg"
                  alt="ADDsoft steel fabrication and enclosure manufacturing floor"
                  className="h-full w-full object-cover photo-grade"
                />
              </div>
            </div>
          </div>

          {/* Heritage Facts */}
          <div className="mt-24 grid grid-cols-1 gap-10 border-t border-charcoal/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_FACTS.map((fact) => (
              <div key={fact.label}>
                <p className="label-mono text-steel">{fact.label}</p>
                <p className="mt-2 font-display text-4xl font-light text-charcoal">{fact.value}</p>
                <p className="mt-2 text-xs leading-relaxed text-steel-dark">{fact.detail}</p>
              </div>
            ))}
          </div>

          {/* Vision / Mission */}
          <div className="mt-20 grid grid-cols-1 gap-12 border-t border-charcoal/15 pt-12 md:grid-cols-2">
            <div>
              <p className="label-mono text-steel">Vision</p>
              <p className="mt-4 font-display text-xl font-light leading-relaxed text-charcoal">
                {COMPANY.vision}
              </p>
            </div>
            <div>
              <p className="label-mono text-steel">Mission</p>
              <p className="mt-4 font-display text-xl font-light leading-relaxed text-charcoal">
                {COMPANY.mission}
              </p>
            </div>
          </div>

          {/* ISO Certifications */}
          <div className="mt-24 border-t border-charcoal/15 pt-12">
            <p className="label-mono text-steel">Certifications</p>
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

          {/* Offices Directory */}
          <div id="offices" className="mt-24 border-t border-charcoal/15 pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="label-mono text-steel">Pan-India Footprint</p>
                <h2 className="mt-3 font-display text-3xl font-light text-charcoal">
                  Headquarters & Regional Offices
                </h2>
              </div>
              <Link
                href="/contact"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
              >
                Contact Desk <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {OFFICES.map((office) => (
                <div key={office.city} className="border-t border-charcoal/12 pt-5">
                  <p className="label-mono text-steel">
                    {office.isHeadquarters ? "Headquarters" : office.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-normal text-charcoal">
                    {office.city}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-steel-dark">{office.address}</p>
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
