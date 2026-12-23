"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/IconMap";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function ExpertiseSection() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Integrated Services Across IT, Software & Hardware"
            description="Eight core practice areas engineered to deliver resilient enterprise infrastructure, bespoke software platforms, connected IoT ecosystems, and precision steel manufacturing."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-electric hover:text-electric-600 md:self-auto"
          >
            View All Services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cloud text-electric-600 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-medium text-ink-subtle">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy transition-colors group-hover:text-electric-600">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-electric-600">
                  Explore More
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
