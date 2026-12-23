import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Factory, MapPin, ShieldCheck, Target } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { CERTIFICATIONS, COMPANY, OFFICES } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { CertIcon } from "@/components/ui/IconMap";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about ADDsoft Technologies Limited — founded in 2005 in Cuttack, Odisha, combining IT services, enterprise software, and in-house hardware manufacturing across India.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About ADDsoft"
        title="Engineering IT, Software & Hardware Since 2005."
        description="ADDsoft Technologies Limited brings together business process expertise, software engineering, and in-house steel manufacturing to deliver dependable systems across India."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Story Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-600">
              Company Profile
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
              {COMPANY.legalName}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              {COMPANY.aboutSummary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              With corporate headquarters in Cuttack, Odisha and regional offices across 9 major Indian cities, our engineers manage everything from rapid industrial design and sheet-metal fabrication to specialized powder coating, software testing, and field deployment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-navy/80">
              <span className="rounded-full bg-cloud px-4 py-2 border border-slate-200">
                Founded: <strong>{COMPANY.foundedYear}</strong>
              </span>
              <span className="rounded-full bg-cloud px-4 py-2 border border-slate-200 font-mono">
                CIN: {COMPANY.cin}
              </span>
              <span className="rounded-full bg-cloud px-4 py-2 border border-slate-200">
                Offices: <strong>{OFFICES.length} Across India</strong>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy shadow-elevated">
              <Image
                src="/images/about-manufacturing.jpg"
                alt="ADDsoft Technologies manufacturing facility"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-cloud/70 py-20 border-y border-slate-200/70">
        <div className="container-wide grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/85 bg-white p-8 shadow-soft sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-electric/10 text-electric-600">
              <Target className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-navy">Our Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{COMPANY.vision}</p>
          </div>
          <div className="rounded-3xl border border-slate-200/85 bg-white p-8 shadow-soft sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet-600">
              <Compass className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-navy">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{COMPANY.mission}</p>
          </div>
        </div>
      </section>

      {/* Manufacturing & Quality */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-600">
              Certifications & Manufacturing Discipline
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
              In-House Precision Backed by ISO Standards
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Our hardware enclosures use superior-grade steel finished with specialized powder coatings for long-term durability in high-footfall public, railway, and industrial environments.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="rounded-2xl border border-slate-200/85 bg-cloud/50 p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-electric-300">
                  <CertIcon name={cert.iconName} className="h-5 w-5" />
                </span>
                <p className="mt-4 font-mono text-sm font-bold text-electric-600">{cert.code}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-navy">{cert.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{cert.scope}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
              <Factory className="h-6 w-6 text-electric-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy">In-House Fabrication</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Rapid prototyping, steel cabinets, powder coating, and electromechanical assembly under direct quality oversight.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
              <ShieldCheck className="h-6 w-6 text-electric-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy">Quality & Security</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Processes structured around ISO 9001, ISO 14001, ISO/IEC 20000-1, and ISO/IEC 27001 management frameworks.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
              <MapPin className="h-6 w-6 text-electric-600" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy">10-City Footprint</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Corporate HQ in Cuttack plus branch presence across Mumbai, Delhi, Bengaluru, Pune, Chennai, Hyderabad, Kolkata, Ahmedabad, and Vizag.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/contact#offices"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
            >
              View All Branch Office Addresses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
