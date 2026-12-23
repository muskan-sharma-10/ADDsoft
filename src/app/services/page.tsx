import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Capabilities",
  description:
    "Software & digital engineering, IT infrastructure, AT-Signage displays, IoT solutions, web hosting, consulting, and in-house steel manufacturing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Eight disciplines engineered to work as one."
        description="From software architecture and enterprise IT infrastructure to powder-coated steel enclosures and connected signage systems."
        breadcrumbs={[{ label: "Capabilities" }]}
      />

      <section className="bg-warm py-20 lg:py-28">
        <div className="container-editorial">
          <div className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group grid grid-cols-1 gap-6 py-10 transition-colors hover:bg-warm-light lg:grid-cols-12 lg:items-center lg:px-4"
              >
                <div className="lg:col-span-2">
                  <p className="label-mono text-steel">{service.index}</p>
                  <p className="mt-1 text-xs text-steel-dark">{service.category}</p>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="font-display text-2xl font-light tracking-[-0.025em] text-charcoal sm:text-3xl">
                    {service.title}
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-steel-dark">
                    {service.summary}
                  </p>
                </div>
                <div className="flex lg:justify-end lg:col-span-1">
                  <ArrowUpRight className="h-5 w-5 text-steel transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-charcoal" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactExperienceSection />
    </>
  );
}
