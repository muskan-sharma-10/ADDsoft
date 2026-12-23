import React, { Suspense } from "react";
import { COMPANY } from "@/data/company";
import { ContactForm } from "@/components/contact/ContactForm";

export function ContactExperienceSection() {
  return (
    <section className="bg-warm py-24 sm:py-32 lg:py-40">
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="label-mono text-steel">Contact</p>
              <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] tracking-[-0.035em] text-charcoal sm:text-5xl lg:text-6xl">
                Let&apos;s Build What Comes Next.
              </h2>
            </div>

            <div className="space-y-6 border-t border-charcoal/15 pt-8 text-sm">
              <div>
                <p className="label-mono text-steel">Email</p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-1.5 inline-block font-display text-xl text-charcoal hover:underline underline-offset-4"
                >
                  {COMPANY.email}
                </a>
              </div>
              <div>
                <p className="label-mono text-steel">Telephone</p>
                <p className="mt-1.5 font-display text-xl text-charcoal">
                  <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}>
                    {COMPANY.phone}
                  </a>
                </p>
                <p className="mt-0.5 text-xs text-steel">
                  Toll-Free: {COMPANY.tollFree}
                </p>
              </div>
              <div>
                <p className="label-mono text-steel">Headquarters</p>
                <p className="mt-1.5 max-w-sm leading-relaxed text-steel-dark">
                  {COMPANY.headquarters}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <Suspense
              fallback={
                <p className="font-mono text-xs text-steel">Loading form…</p>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
