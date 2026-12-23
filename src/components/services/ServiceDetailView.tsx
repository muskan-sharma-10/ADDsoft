import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/types";
import { getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/ui/IconMap";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const related = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-70" />
        <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-violet/20 blur-[120px]" />

        <div className="container-wide relative z-10">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-electric-200">
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
                {service.category}
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl text-balance">
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.overview}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href={`/contact?interest=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
                >
                  Discuss This Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-800/50 p-2 shadow-elevated">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/85 bg-cloud/50 p-7">
              <h2 className="font-display text-xl font-bold text-navy">Core Capabilities</h2>
              <ul className="mt-5 space-y-3">
                {service.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-navy/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200/85 bg-white p-7 shadow-soft">
              <h2 className="font-display text-xl font-bold text-navy">Typical Deliverables</h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-navy p-7 text-white shadow-card">
              <h2 className="font-display text-xl font-bold text-white">Enterprise Advantages</h2>
              <ul className="mt-5 space-y-3">
                {service.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-slate-200/80 bg-cloud/60 py-20">
          <div className="container-wide">
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              Related Services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-2xl border border-slate-200/85 bg-white p-6 transition-all hover:border-electric/40 hover:shadow-card"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric/10 text-electric-600 group-hover:bg-electric group-hover:text-white transition-colors">
                    <ServiceIcon name={item.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">{item.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric-600">
                    Explore More <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
