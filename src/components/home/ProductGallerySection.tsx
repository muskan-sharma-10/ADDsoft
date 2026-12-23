"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";

export function ProductGallerySection() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const movedRef = useRef(false);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    setDragging(true);
    movedRef.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollStart.current = el.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.15;
    if (Math.abs(walk) > 6) movedRef.current = true;
    trackRef.current.scrollLeft = scrollStart.current - walk;
  };

  const endDrag = () => setDragging(false);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    const step = Math.min(520, trackRef.current.clientWidth * 0.8);
    trackRef.current.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="bg-charcoal text-warm py-24 sm:py-32 lg:py-36 overflow-hidden">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="label-mono text-steel-accent">Product Portfolio</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-warm sm:text-5xl lg:text-6xl">
              Engineered Systems Archive
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount(-1)}
                aria-label="Previous products"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-warm transition-colors hover:bg-warm hover:text-charcoal"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(1)}
                aria-label="Next products"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-warm transition-colors hover:bg-warm hover:text-charcoal"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <Link
              href="/products"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-warm/80 hover:text-warm"
            >
              Index ({PRODUCTS.length})
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Horizontal Draggable Gallery */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        data-cursor="Drag"
        className={`no-scrollbar mt-12 flex gap-8 overflow-x-auto px-5 sm:px-8 lg:px-12 xl:px-16 pb-4 select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {featured.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            onClick={(e) => {
              if (movedRef.current) e.preventDefault();
            }}
            draggable={false}
            className="group flex w-[82vw] shrink-0 flex-col sm:w-[460px] lg:w-[500px]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-soft">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover photo-grade transition-transform duration-1000 ease-cinema group-hover:scale-[1.05]"
              />
            </div>

            <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-white/12 pt-5">
              <div className="min-w-0">
                <p className="label-mono text-stonegrey/75">
                  {product.index} — {product.modelCode || product.category}
                </p>
                <h3 className="mt-2 font-display text-2xl font-light tracking-[-0.025em] text-warm transition-colors group-hover:text-steel-accent sm:text-[1.75rem]">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stonegrey">
                  {product.shortDescription}
                </p>
              </div>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-stonegrey transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-warm" />
            </div>
          </Link>
        ))}
      </div>

      <div className="container-editorial mt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
          Drag horizontally or use arrows to browse — {featured.length} flagship lines
        </p>
      </div>
    </section>
  );
}
