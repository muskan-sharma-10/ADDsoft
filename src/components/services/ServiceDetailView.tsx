import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types";
import { getServiceBySlug } from "@/data/services";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const related = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <>
      <section className="bg-charcoal pt-32 pb-20 lg:pt-40 lg:pb-24 text-warm border-b border-white/10">
        <div className="container-editorial">
          <Link
            href="/services"
            className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stonegrey hover:text-warm transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Capabilities
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="label-mono text-steel-accent">
                {service.index} — {service.category}
              </p>
              <h1 className="mt-4 font-display text-4xl font-light leading-[1.04] tracking-[-0.035em] text-warm sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-[1.7] text-stonegrey">
                {service.overview}
              </p>
              <div className="mt-9">
                <Link
                  href={`/contact?interest=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 border border-warm bg-warm px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-transparent hover:text-warm"
                >
                  Discuss Requirement
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden bg-charcoal-soft">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover photo-grade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm py-24 lg:py-28">
        <div className="container-editorial grid grid-cols-1 gap-14 lg:grid-cols-3">
          <div className="border-t border-charcoal/15 pt-6">
            <p className="label-mono text-steel">Core Capabilities</p>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/90">
              {service.capabilities.map((item) => (
                <li key={item} className="border-b border-charcoal/10 pb-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-charcoal/15 pt-6">
            <p className="label-mono text-steel">Deliverables</p>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-steel-dark">
              {service.deliverables.map((item) => (
                <li key={item} className="border-b border-charcoal/10 pb-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-charcoal/15 pt-6">
            <p className="label-mono text-steel">Standards & Advantages</p>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/90">
              {service.benefits.map((item) => (
                <li key={item} className="border-b border-charcoal/10 pb-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-warm-light border-t border-charcoal/10 py-20 lg:py-24">
          <div className="container-editorial">
            <p className="label-mono text-steel">Related Capabilities</p>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group border-t border-charcoal/15 pt-6 transition-colors hover:border-charcoal"
                >
                  <p className="label-mono text-steel">{item.index}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-light text-charcoal">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-steel group-hover:text-charcoal" />
                  </div>
                  <p className="mt-3 text-sm text-steel-dark">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
