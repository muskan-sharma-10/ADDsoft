import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY, CERTIFICATIONS, SOCIAL_LINKS } from "@/data/company";
import { FOOTER_COMPANY_LINKS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-warm border-t border-white/10">
      {/* Top Oversized Editorial Signoff */}
      <div className="container-editorial pt-20 pb-16 lg:pt-28 lg:pb-20 border-b border-white/10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label-mono text-stonegrey/70">ADDsoft Technologies Limited</p>
            <h2 className="mt-5 font-display text-4xl font-light leading-[1.06] tracking-[-0.035em] text-warm sm:text-6xl lg:text-7xl">
              Precision hardware.
              <br />
              Connected software.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 border border-white/25 px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] text-warm transition-colors hover:bg-warm hover:text-charcoal"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Directory Grid */}
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3 space-y-5">
            <p className="text-sm leading-relaxed text-stonegrey">
              Headquartered in Cuttack, Odisha since {COMPANY.foundedYear}. Engineering integrated IT infrastructure, self-service systems, displays, and enterprise software across India.
            </p>
            <p className="font-mono text-[11px] text-steel">
              CIN {COMPANY.cin}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-stonegrey transition-colors hover:text-warm"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="label-mono text-steel">Navigation</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-stonegrey transition-colors hover:text-warm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="label-mono text-steel">Services</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-stonegrey transition-colors hover:text-warm"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="label-mono text-steel">Products</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PRODUCTS.slice(0, 8).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-stonegrey transition-colors hover:text-warm"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="label-mono text-steel">Headquarters</h3>
            <p className="text-sm leading-relaxed text-stonegrey">
              {COMPANY.headquarters}
            </p>
            <div className="space-y-1.5 text-sm">
              <p>
                <a
                  href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                  className="text-warm hover:text-steel-accent transition-colors"
                >
                  {COMPANY.phone}
                </a>
                <span className="ml-2 text-xs text-steel">
                  / Toll-Free {COMPANY.tollFree}
                </span>
              </p>
              <p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-warm hover:text-steel-accent transition-colors"
                >
                  {COMPANY.email}
                </a>
              </p>
            </div>
            <div className="pt-3 flex flex-wrap gap-2">
              {CERTIFICATIONS.map((c) => (
                <span
                  key={c.code}
                  className="border border-white/12 px-2 py-1 font-mono text-[10px] text-stonegrey"
                >
                  {c.code}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline */}
      <div className="border-t border-white/10">
        <div className="container-editorial flex flex-col items-start justify-between gap-4 py-6 text-xs text-steel sm:flex-row sm:items-center">
          <p>© {year} {COMPANY.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/investors" className="hover:text-warm transition-colors">
              Investor Relations
            </Link>
            <Link href="/privacy-policy" className="hover:text-warm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-warm transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
