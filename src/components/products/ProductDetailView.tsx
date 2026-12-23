import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { ProductItem } from "@/types";
import { getProductBySlug } from "@/data/products";

export function ProductDetailView({ product }: { product: ProductItem }) {
  const related = product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is ProductItem => Boolean(item));

  return (
    <>
      {/* Product Hero */}
      <section className="relative overflow-hidden bg-navy pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-70" />
        <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-electric/20 blur-[120px]" />

        <div className="container-wide relative z-10">
          <Link
            href="/products"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-electric-200 backdrop-blur-md">
                  {product.category}
                </span>
                {product.modelCode && (
                  <span className="rounded-full border border-electric/30 bg-electric/20 px-3 py-1 font-mono text-xs font-semibold text-white">
                    {product.modelCode}
                  </span>
                )}
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl text-balance">
                {product.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-electric-200">
                {product.tagline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {product.overview}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href={`/contact?interest=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/12"
                >
                  Technical Support
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-800/50 p-2 shadow-elevated backdrop-blur-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-navy-950">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Key Features */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  Key Features
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-cloud/50 p-4 text-sm text-navy/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specifications */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                    Technical Specifications
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-subtle">
                    <Info className="h-3.5 w-3.5 text-electric" />
                    Verified company details only
                  </span>
                </div>
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/90">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-slate-200/80">
                      {product.specifications.map((spec) => (
                        <tr key={spec.label} className="bg-white hover:bg-cloud/40 transition-colors">
                          <th className="w-2/5 px-5 py-4 font-semibold text-navy">
                            {spec.label}
                          </th>
                          <td className="px-5 py-4 text-ink-muted">
                            <span>{spec.value}</span>
                            {!spec.verified && (
                              <span className="ml-2 inline-block rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                                On Request
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar: Applications + Benefits */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/85 bg-cloud/60 p-7">
                <div className="flex items-center gap-2.5 text-electric-600">
                  <Layers className="h-5 w-5" />
                  <h3 className="font-display text-lg font-bold text-navy">
                    Applications
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-navy p-7 text-white shadow-card">
                <div className="flex items-center gap-2.5 text-electric-300">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-display text-lg font-bold text-white">
                    Key Benefits
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?interest=${encodeURIComponent(product.name)}`}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-electric-50"
                >
                  Request Official Datasheet & Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-slate-200/80 bg-cloud/60 py-20">
          <div className="container-wide">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-600">
                  Explore Further
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Related Products
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
              >
                All Products →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric-600">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-navy group-hover:text-electric-600">
                      {item.name}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                      View Details
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
