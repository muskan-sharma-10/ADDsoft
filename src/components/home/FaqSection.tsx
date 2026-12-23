"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative bg-cloud/60 py-20 lg:py-28 border-t border-slate-200/70">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Answers About Our Products, Services & Support"
              description="Quick clarity on custom kiosk fabrication, AT-Signage deployment, enterprise software, government procurement, and ongoing technical assistance."
            />
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white transition-all duration-200",
                    isOpen ? "border-electric/35 shadow-soft" : "border-slate-200/85 hover:border-slate-300"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-electric-600">
                        {faq.category}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-navy sm:text-[17px]">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                        isOpen
                          ? "border-electric bg-electric text-white rotate-45"
                          : "border-slate-200 text-navy"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-ink-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
