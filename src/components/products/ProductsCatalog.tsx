"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import type { ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProductCategory;

export function ProductsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.modelCode && product.modelCode.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const tabs: FilterOption[] = ["All", ...PRODUCT_CATEGORIES];

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Product Categories">
          {tabs.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                  active
                    ? "border-navy bg-navy text-white shadow-soft"
                    : "border-slate-200 bg-white text-ink-muted hover:border-electric/40 hover:text-navy"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or models..."
            aria-label="Search products"
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-navy placeholder:text-slate-400 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-6 text-xs font-medium text-ink-subtle">
        Showing <span className="font-semibold text-navy">{filtered.length}</span> of {PRODUCTS.length} product solutions
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-cloud/50 p-14 text-center">
          <p className="font-display text-lg font-bold text-navy">No matching products found</p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search term or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-600 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-elevated"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                  <h2 className="mt-2 font-display text-xl font-bold text-navy group-hover:text-electric-600 transition-colors">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {product.shortDescription}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-electric-600 transition-colors">
                  Explore Product
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
