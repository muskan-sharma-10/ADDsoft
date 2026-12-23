"use client";

import React from "react";
import { CERTIFICATIONS } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertIcon } from "@/components/ui/IconMap";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function CertificationsSection() {
  return (
    <section className="relative bg-white py-20 lg:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Certifications & Credentials"
          title="Verified ISO Management Standards"
          description="ADDsoft Technologies Limited operates under four independently certified international management system standards spanning quality, environment, IT service delivery, and information security."
          align="center"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem key={cert.code}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-cloud/50 p-6 transition-all duration-300 hover:border-electric/40 hover:bg-white hover:shadow-card">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-electric-300">
                  <CertIcon name={cert.iconName} className="h-5 w-5" />
                </span>
                <p className="mt-5 font-mono text-sm font-bold text-electric-600">
                  {cert.code}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-navy">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {cert.scope}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
