"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CaseStudiesSection() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Solution Blueprints & Deployment Architecture"
            description="Reference implementation patterns illustrating how ADDsoft integrates hardware, software, and infrastructure. Client-specific names and KPIs are intentionally held as placeholders pending approved publication."
          />
          <Link
            href="/case-studies"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-electric hover:text-electric-600 md:self-auto"
          >
            View Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 space-y-6">
          {CASE_STUDIES.map((study, idx) => (
            <Reveal key={study.slug} delay={idx * 0.06}>
              <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/85 bg-cloud/40 transition-all duration-300 hover:border-electric/35 hover:shadow-card lg:grid-cols-12">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-4 overflow-hidden bg-navy">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {study.industry}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
                        <FileText className="h-3 w-3" />
                        {study.statusLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-navy">
                      {study.title}
                    </h3>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="rounded-xl bg-white p-4 border border-slate-100">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                          Challenge
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {study.challenge}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white p-4 border border-slate-100">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-electric-600">
                          Solution
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {study.solution}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white p-4 border border-dashed border-slate-300">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                          Outcome (Placeholder)
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                          {study.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/70 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-navy/80 border border-slate-200/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
                    >
                      Request Similar Architecture
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
