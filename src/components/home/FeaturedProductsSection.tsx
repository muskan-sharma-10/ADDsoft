"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function FeaturedProductsSection() {
  const infoKiosk = getProductBySlug("information-kiosk");
  const railwayKiosk = getProductBySlug("railway-cms-kiosk");
  const ledWall = getProductBySlug("led-video-wall");
  const signage = getProductBySlug("digital-signage");
  const safetyKiosk = getProductBySlug("safety-training-kiosk");
  const billPayment = getProductBySlug("bill-payment-kiosk");
  const bfsiKiosk = getProductBySlug("bfsi-kiosk");
  const orderingKiosk = getProductBySlug("restaurant-self-ordering-kiosk");
  const vending = getProductBySlug("vending-machines");
  const erp = getProductBySlug("erp-solutions");
  const payroll = getProductBySlug("payroll-solutions");

  return (
    <section className="relative bg-cloud/70 py-20 lg:py-28 border-y border-slate-200/70">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Products"
            title="Flagship Hardware & Enterprise Software"
            description="Purpose-built self-service kiosks, commercial LED video walls, AT-Signage displays, vending automation, and enterprise management suites fabricated and engineered by ADDsoft."
          />
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600 md:self-auto"
          >
            View Full Catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Row 1: Asymmetric Editorial Showcase — LED Video Wall (7 cols) + Digital Signage (5 cols) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {ledWall && (
            <Reveal className="lg:col-span-7">
              <Link
                href={`/products/${ledWall.slug}`}
                className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-7 shadow-card sm:p-9 lg:min-h-[460px]"
              >
                <Image
                  src={ledWall.image}
                  alt={ledWall.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                <div className="relative z-10 max-w-xl">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-electric-200 backdrop-blur-md">
                    {ledWall.category}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {ledWall.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    {ledWall.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Explore Product
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {signage && (
            <Reveal delay={0.08} className="lg:col-span-5">
              <Link
                href={`/products/${signage.slug}`}
                className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-7 shadow-card sm:p-9 lg:min-h-[460px]"
              >
                <Image
                  src={signage.image}
                  alt={signage.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                <div className="relative z-10">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-electric-200 backdrop-blur-md">
                    {signage.modelCode}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {signage.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {signage.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Explore Product
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Row 2: Three Editorial White Visual Cards — Info Kiosk, Railway CMS, Safety Training */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[infoKiosk, railwayKiosk, safetyKiosk].map(
            (product, idx) =>
              product && (
                <Reveal key={product.slug} delay={idx * 0.06}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {product.modelCode && (
                        <span className="absolute top-4 left-4 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                          {product.modelCode}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-electric-600">
                          {product.category}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-bold text-navy group-hover:text-electric-600 transition-colors">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {product.shortDescription}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-electric-600 transition-colors">
                        Explore Product
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
          )}
        </div>

        {/* Row 3: Split Feature — BFSI + Bill Payment & Restaurant Ordering + Vending */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {bfsiKiosk && (
            <Reveal className="lg:col-span-6">
              <Link
                href={`/products/${bfsiKiosk.slug}`}
                className="group grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-soft transition-all hover:shadow-elevated sm:grid-cols-12"
              >
                <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-5 overflow-hidden bg-slate-100">
                  <Image
                    src={bfsiKiosk.image}
                    alt={bfsiKiosk.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-electric-600">
                      Banking & Payments
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy group-hover:text-electric-600 transition-colors">
                      {bfsiKiosk.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {bfsiKiosk.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-electric-600 transition-colors">
                    Explore Product
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {orderingKiosk && (
            <Reveal delay={0.08} className="lg:col-span-6">
              <Link
                href={`/products/${orderingKiosk.slug}`}
                className="group grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-soft transition-all hover:shadow-elevated sm:grid-cols-12"
              >
                <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-5 overflow-hidden bg-slate-100">
                  <Image
                    src={orderingKiosk.image}
                    alt={orderingKiosk.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-electric-600">
                      QSR & Retail
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy group-hover:text-electric-600 transition-colors">
                      {orderingKiosk.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {orderingKiosk.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-electric-600 transition-colors">
                    Explore Product
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Row 4: Dark Editorial Enterprise Software Spotlight + Bill Payment + Vending */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {vending && (
            <Reveal className="lg:col-span-4">
              <Link
                href={`/products/${vending.slug}`}
                className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-6 shadow-card"
              >
                <Image
                  src={vending.image}
                  alt={vending.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-electric-200">
                    {vending.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                    {vending.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-200">
                    {vending.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    Explore Product <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {billPayment && (
            <Reveal delay={0.06} className="lg:col-span-3">
              <Link
                href={`/products/${billPayment.slug}`}
                className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/85 bg-white p-6 shadow-soft transition-all hover:border-electric/40 hover:shadow-card"
              >
                <div>
                  <span className="inline-flex rounded-full bg-electric/10 px-3 py-1 text-[11px] font-semibold text-electric-600">
                    Self-Service
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy group-hover:text-electric-600 transition-colors">
                    {billPayment.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {billPayment.shortDescription}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-electric-600">
                  Explore Product
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          )}

          {erp && payroll && (
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-card sm:p-7">
                <Image
                  src={erp.image}
                  alt="Enterprise ERP and Payroll software interface"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/85 to-electric-700/40" />
                <div className="relative z-10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-electric-300">
                    Enterprise Software Suite
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    ERP, Warehouse & Payroll Systems
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Streamline operations, inventory, and workforce compensation with ADDsoft software tailored to your enterprise.
                  </p>
                </div>
                <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/products/${erp.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-electric-50"
                  >
                    ERP Solutions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/products/${payroll.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    Payroll Solutions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
