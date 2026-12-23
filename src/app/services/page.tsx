import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServiceIcon } from "@/components/ui/IconMap";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Explore ADDsoft Technologies' enterprise services: IT Infrastructure, Application Development, Web Development, Digital Signage, IoT Solutions, Manufacturing, Web Hosting, and Technology Consulting.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Integrated IT, Software, IoT & Manufacturing Services"
        description="From resilient enterprise infrastructure and custom application engineering to AT-Signage deployment and in-house steel enclosure fabrication."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-elevated"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cloud text-electric-600 transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-cloud px-3 py-1 text-[11px] font-semibold text-ink-subtle">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-navy group-hover:text-electric-600 transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-1.5 text-xs text-ink-subtle">
                    {service.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600">
                  View Service Details
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
