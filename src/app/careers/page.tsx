import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, Mail, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { CAREER_ROLES } from "@/data/careers";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Build your career with ADDsoft Technologies Limited across software engineering, embedded hardware systems, digital marketing, and enterprise business development.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build Real-World Technology That Scales Across India."
        description="Join engineers, designers, embedded specialists, and enterprise leaders shaping self-service kiosks, digital signage, IoT platforms, and mission-critical IT systems."
        breadcrumbs={[{ label: "Careers" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                Representative Open Functions
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                Roles aligned with the hiring domains listed on addsofttech.com. Contact our team to confirm current vacancy availability before applying.
              </p>
            </div>
            <a
              href={`mailto:${COMPANY.email}?subject=Career%20Application%20%E2%80%94%20ADDsoft%20Technologies`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-600 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email Your Resume
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-cloud/40 p-7 shadow-soft"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-electric/10 px-3 py-1 text-electric-600">
                      {role.department}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-ink-subtle border border-slate-200">
                      {role.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-ink-subtle">
                    <MapPin className="h-3.5 w-3.5 text-electric" />
                    {role.location}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {role.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-navy/85">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?interest=${encodeURIComponent("Careers & Recruitment")}`}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
                >
                  Apply / Enquire About Role
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                <Briefcase className="h-4 w-4" />
                General Applications
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Don&apos;t see your exact specialty?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Share your profile with us at{" "}
                <a href={`mailto:${COMPANY.email}`} className="font-semibold text-white underline">
                  {COMPANY.email}
                </a>{" "}
                mentioning your preferred domain and city.
              </p>
            </div>
            <Link
              href="/contact?interest=Careers%20%26%20Recruitment"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-electric-50 transition-colors"
            >
              Contact Recruitment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
