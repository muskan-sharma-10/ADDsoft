"use client";

import React from "react";
import { ParallaxImage } from "@/components/ui/MotionPrimitives";

export function CinematicInterludeSection() {
  return (
    <section aria-label="In-house hardware manufacturing" className="relative bg-charcoal">
      <div className="relative h-[62vh] min-h-[420px] max-h-[760px] w-full overflow-hidden">
        <ParallaxImage
          src="/images/about-manufacturing.jpg"
          alt="ADDsoft in-house hardware assembly and powder-coated enclosure manufacturing floor"
          className="h-full w-full"
          imgClassName="photo-grade"
          strength={44}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-charcoal/20" />
        <div className="container-editorial absolute bottom-8 left-0 right-0 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <p className="label-mono text-warm/80">
            In-House Assembly — Cuttack, Odisha
          </p>
          <p className="max-w-md text-xs leading-relaxed text-warm/75 sm:text-right">
            Raw steel fabrication, specialized powder coating, electronics integration, and quality assurance executed within one manufacturing workflow.
          </p>
        </div>
      </div>
    </section>
  );
}
