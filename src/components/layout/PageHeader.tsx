import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative bg-charcoal pt-32 pb-20 lg:pt-44 lg:pb-28 border-b border-white/10">
      <div className="container-editorial">
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-steel"
        >
          <Link href="/" className="transition-colors hover:text-warm">
            Home
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              <ArrowRight className="h-3 w-3 opacity-50" />
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-warm">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-warm/85">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label-mono text-steel-accent">{eyebrow}</p>
            <h1 className="mt-5 font-display text-4xl font-light leading-[1.04] tracking-[-0.035em] text-warm sm:text-5xl lg:text-6xl xl:text-[4.25rem] text-balance">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-stonegrey">
              {description}
            </p>
            {children && <div className="mt-6">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
