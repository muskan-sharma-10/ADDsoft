"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HeroVideoSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[680px] max-h-[1120px] w-full overflow-hidden bg-charcoal"
    >
      {/* Full-bleed background video with cinematic poster fallback */}
      <motion.div
        style={{ scale: mediaScale, y: mediaY }}
        className="absolute inset-0 will-change-transform"
      >
        {!videoFailed ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/editorial/steel-fabrication.jpg"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover photo-grade-dark"
            aria-hidden="true"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/assets/editorial/steel-fabrication.jpg"
            alt="ADDsoft precision industrial manufacturing facility"
            className="h-full w-full object-cover photo-grade-dark"
          />
        )}

        {/* Restrained architectural dark overlays for effortless contrast */}
        <div className="absolute inset-0 bg-charcoal/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-charcoal/55" />
      </motion.div>

      {/* Editorial Foreground */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="container-editorial relative z-10 flex h-full flex-col justify-end pb-14 pt-28 sm:pb-20 lg:pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-warm/75"
        >
          <span className="h-[1px] w-8 bg-warm/50" />
          Cuttack, India — Est. 2005
        </motion.div>

        <h1 className="max-w-5xl font-display text-[2.7rem] font-light leading-[1.02] tracking-[-0.04em] text-warm sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          {["Engineering", "the", "Future", "of"].map((word, idx) => (
            <span
              key={word}
              className="inline-block overflow-hidden align-top mr-[0.24em] pb-[0.06em]"
            >
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
          <br className="hidden sm:block" />
          {["Connected", "Technology."].map((word, idx) => (
            <span
              key={word}
              className="inline-block overflow-hidden align-top mr-[0.24em] pb-[0.06em]"
            >
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.44 + idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block text-steel-accent"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end"
        >
          <div className="max-w-md space-y-5">
            <p className="text-base leading-relaxed text-warm/80 sm:text-lg">
              Intelligent systems. Engineered hardware. Connected experiences.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#capabilities"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-warm"
              >
                Explore Our Capabilities
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/products"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-warm/70 hover:text-warm"
              >
                Discover Our Products
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Minimal Scroll Indicator */}
          <a
            href="#who-we-are"
            aria-label="Scroll to introduction"
            className="hidden sm:inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-warm/65 transition-colors hover:text-warm"
          >
            Scroll
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
