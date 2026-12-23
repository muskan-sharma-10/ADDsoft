"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { APPLICATION_STORIES } from "@/data/caseStudies";
import { ClipReveal, EditorialReveal } from "@/components/ui/MotionPrimitives";

export function ApplicationsSection() {
  return (
    <section className="bg-charcoal text-warm py-24 sm:py-32 lg:py-40">
      <div className="container-editorial">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-24">
          <div>
            <p className="label-mono text-steel-accent">Field Applications</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-warm sm:text-5xl">
              How our systems work together.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-warm/80 hover:text-warm"
          >
            View All Applications
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-white/12 border-y border-white/12">
          {APPLICATION_STORIES.map((story, idx) => (
            <article
              key={story.slug}
              className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <ClipReveal className="aspect-[16/11] w-full bg-charcoal-soft">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="h-full w-full object-cover photo-grade-dark transition-transform duration-1000 ease-cinema hover:scale-[1.03]"
                  />
                </ClipReveal>
              </div>

              <EditorialReveal
                delay={0.08}
                className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`}
              >
                <p className="label-mono text-steel-accent">
                  {story.index} — {story.sector}
                </p>
                <h3 className="mt-4 font-display text-2xl font-light leading-snug tracking-[-0.025em] text-warm sm:text-4xl">
                  {story.title}
                </h3>
                <p className="mt-5 max-w-2xl text-sm leading-[1.75] text-stonegrey sm:text-[15px]">
                  {story.context}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-warm/80 sm:text-[15px]">
                  {story.architecture}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stonegrey">
                    {story.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-warm"
                  >
                    Request Architecture
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </EditorialReveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
