import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ProductItem } from "@/types";
import { getProductBySlug } from "@/data/products";

export function ProductDetailView({ product }: { product: ProductItem }) {
  const related = product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is ProductItem => Boolean(item));

  return (
    <>
      {/* Editorial Charcoal Product Hero */}
      <section className="bg-charcoal pt-32 pb-20 lg:pt-40 lg:pb-24 text-warm border-b border-white/10">
        <div className="container-editorial">
          <Link
            href="/products"
            className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stonegrey hover:text-warm transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Product Archive
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="label-mono text-steel-accent">
                {product.index} — {product.category}
                {product.modelCode ? ` / ${product.modelCode}` : ""}
              </p>
              <h1 className="mt-4 font-display text-4xl font-light leading-[1.04] tracking-[-0.035em] text-warm sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>
              <p className="mt-5 text-lg font-light text-warm/85">
                {product.tagline}
              </p>
              <p className="mt-5 max-w-xl text-sm leading-[1.75] text-stonegrey sm:text-[15px]">
                {product.overview}
              </p>

              <div className="mt-9 flex flex-wrap gap-6">
                <Link
                  href={`/contact?interest=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 border border-warm bg-warm px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-transparent hover:text-warm"
                >
                  Request Specification
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/support"
                  className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-warm/75 hover:text-warm self-center"
                >
                  Technical Support
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden bg-charcoal-soft">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover photo-grade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details & Specifications Ledger */}
      <section className="bg-warm py-24 lg:py-32">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-16">
              <div>
                <p className="label-mono text-steel">Specifications</p>
                <div className="mt-6 border-t border-charcoal/15">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-2 border-b border-charcoal/12 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                        {spec.label}
                      </dt>
                      <dd className="sm:col-span-8 text-sm text-charcoal">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="label-mono text-steel">Key Capabilities</p>
                <ul className="mt-6 divide-y divide-charcoal/12 border-y border-charcoal/12">
                  {product.features.map((f, idx) => (
                    <li key={f} className="flex items-baseline gap-6 py-5 text-sm text-charcoal/90 sm:text-base">
                      <span className="font-mono text-[11px] text-steel">0{idx + 1}</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-10 space-y-12">
              <div className="border-t border-charcoal/15 pt-6">
                <p className="label-mono text-steel">Applications</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-steel-dark">
                  {product.applications.map((app) => (
                    <li key={app} className="border-b border-charcoal/8 pb-3">
                      {app}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-charcoal/15 pt-6">
                <p className="label-mono text-steel">Key Advantages</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-charcoal/85">
                  {product.benefits.map((b) => (
                    <li key={b} className="border-b border-charcoal/8 pb-3">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Systems */}
      {related.length > 0 && (
        <section className="bg-warm-light border-t border-charcoal/10 py-20 lg:py-28">
          <div className="container-editorial">
            <div className="flex items-end justify-between gap-4 border-b border-charcoal/12 pb-6">
              <p className="label-mono text-steel">Related Systems</p>
              <Link
                href="/products"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
              >
                Full Archive
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group block"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-warm-muted">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover photo-grade transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="label-mono text-steel">{item.category}</p>
                      <h3 className="mt-1 font-display text-xl font-light text-charcoal">
                        {item.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-steel group-hover:text-charcoal" />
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
