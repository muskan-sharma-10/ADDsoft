"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { EditorialReveal, MaskedTextReveal } from "@/components/ui/MotionPrimitives";

export function BrandStatementSection() {
  return (
    <section id="who-we-are" className="bg-warm py-24 sm:py-32 lg:py-40">
      <div className="container-editorial">
        <p className="label-mono text-steel">Who We Are</p>

        <MaskedTextReveal
          as="h2"
          text="We turn complex business challenges into intelligent technology."
          className="mt-8 max-w-5xl font-display text-[2.25rem] font-light leading-[1.06] tracking-[-0.035em] text-charcoal sm:text-5xl lg:text-6xl xl:text-[4.5rem]"
        />

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-charcoal/12 pt-10 lg:grid-cols-12">
          <EditorialReveal className="lg:col-span-5">
            <p className="font-mono text-xs text-steel">
              ADDsoft Technologies Limited — CIN {COMPANY.cin}
            </p>
          </EditorialReveal>
          <EditorialReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <p className="max-w-2xl text-base leading-[1.7] text-charcoal/80 sm:text-lg">
              {COMPANY.aboutSummary}
            </p>
            <Link
              href="/about"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
            >
              Read Company Overview
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
