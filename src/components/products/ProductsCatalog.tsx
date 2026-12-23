"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import type { ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProductCategory;

export function ProductsCatalog() {
  const [selected, setSelected] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const cat = selected === "All" || p.category === selected;
      const text =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.modelCode && p.modelCode.toLowerCase().includes(q));
      return cat && text;
    });
  }, [selected, query]);

  const tabs: FilterOption[] = ["All", ...PRODUCT_CATEGORIES];

  return (
    <div>
      {/* Minimal Hairline Toolbar */}
      <div className="flex flex-col gap-6 border-b border-charcoal/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-1" role="tablist">
          {tabs.map((tab) => {
            const active = selected === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(tab)}
                className={cn(
                  "shrink-0 pb-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors border-b",
                  active
                    ? "border-charcoal text-charcoal"
                    : "border-transparent text-steel hover:text-charcoal"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-steel" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by product or model…"
            aria-label="Filter products"
            className="w-full border-b border-charcoal/20 bg-transparent py-2 pl-6 pr-6 text-sm text-charcoal placeholder:text-steel focus:border-charcoal focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-steel hover:text-charcoal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-2xl font-light text-charcoal">No matching products found.</p>
          <button
            type="button"
            onClick={() => {
              setSelected("All");
              setQuery("");
            }}
            className="editorial-link mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
          >
            Reset Archive
          </button>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              data-cursor="View"
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover photo-grade transition-transform duration-700 ease-cinema group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col justify-between border-b border-charcoal/12 pb-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="label-mono text-steel">
                      {product.index} — {product.modelCode || product.category}
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-steel transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-charcoal" />
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-light tracking-[-0.025em] text-charcoal">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-steel-dark">
                    {product.shortDescription}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
