import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { COMPANY, CERTIFICATIONS } from "@/data/company";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300 border-t border-white/10">
      <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-electric/10 blur-[120px]" />

      {/* Main Footer Grid */}
      <div className="container-wide relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Company column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="ADDsoft Technologies Home">
              <Logo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {COMPANY.legalName} — an IT/ITES, enterprise software, and in-house hardware manufacturing company established in {COMPANY.foundedYear}, delivering self-service kiosks, digital signage, LED displays, and connected infrastructure across India.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              CIN: <span className="font-mono text-slate-400">{COMPANY.cin}</span>
            </p>

            {/* Verified ISO Badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CERTIFICATIONS.map((cert) => (
                <span
                  key={cert.code}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-electric-300" />
                  {cert.code}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Company
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Products
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PRODUCTS.slice(0, 7).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Corporate HQ
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />
                <span className="leading-relaxed text-slate-400">
                  {COMPANY.headquarters}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />
                <div className="flex flex-col space-y-1">
                  <a
                    href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {COMPANY.phone}
                  </a>
                  <a
                    href={`tel:${COMPANY.tollFree}`}
                    className="text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    Toll-Free: {COMPANY.tollFree}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-electric-300" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="truncate text-slate-300 hover:text-white transition-colors"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[11px] leading-relaxed text-slate-500">
              Official social profiles can be linked here once verified handles are confirmed.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 border-t border-white/10 bg-navy-950/60">
        <div className="container-wide flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {currentYear} {COMPANY.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/investors" className="hover:text-slate-300 transition-colors">
              Investor Relations
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
