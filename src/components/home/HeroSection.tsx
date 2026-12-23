"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, MonitorCheck, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-20 sm:pt-32 sm:pb-24 lg:min-h-[92vh] lg:pt-36 lg:pb-28 flex items-center">
      {/* Background atmospheric layers */}
      <div className="pointer-events-none absolute inset-0 bg-navy-gradient" />
      <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-70" />
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 right-[10%] h-[520px] w-[520px] rounded-full bg-electric/25 blur-[130px]"
      />
      <motion.div
        animate={{ opacity: [0.22, 0.4, 0.22], scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[440px] w-[440px] rounded-full bg-violet/25 blur-[130px]"
      />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-electric-200 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-electric animate-pulse" />
              Enterprise IT, Smart Kiosks & Hardware Engineering • Est. 2005
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl xl:text-[3.85rem] text-balance"
            >
              Technology That Connects.{" "}
              <span className="gradient-text-light">Innovation That Transforms.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Empowering businesses with intelligent IT infrastructure, enterprise software, smart automation and next-generation digital solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:brightness-110"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/12 hover:border-white/35"
              >
                Talk to Our Experts
              </Link>
            </motion.div>

            {/* Verified Credentials Micro-Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium text-slate-400"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-electric-300" />
                4 ISO Certifications
              </span>
              <span className="inline-flex items-center gap-2">
                <MonitorCheck className="h-4 w-4 text-violet-400" />
                In-House Manufacturing
              </span>
              <span className="inline-flex items-center gap-2">
                <Cpu className="h-4 w-4 text-electric-300" />
                10 Offices Across India
              </span>
            </motion.div>
          </div>

          {/* Right visual showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-white/15 bg-navy-800/50 p-2 shadow-elevated backdrop-blur-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-navy-950">
                <Image
                  src="/images/hero-ecosystem.jpg"
                  alt="Connected ADDsoft Technologies ecosystem featuring LED video wall, interactive self-service kiosk, and digital signage"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              </div>

              {/* Subtle Floating Glass UI Card — Bottom Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -bottom-5 -left-5 items-center gap-3 rounded-2xl border border-white/15 bg-navy-900/85 px-4 py-3 text-white shadow-elevated backdrop-blur-xl"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/20 text-electric-300">
                  <MonitorCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Unified Ecosystem</p>
                  <p className="text-[11px] text-slate-300">Kiosks • Signage • LED • ERP</p>
                </div>
              </motion.div>

              {/* Subtle Floating Glass UI Card — Top Right */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="hidden sm:flex absolute -top-4 -right-4 items-center gap-2.5 rounded-2xl border border-white/15 bg-navy-900/85 px-4 py-2.5 text-white shadow-elevated backdrop-blur-xl"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold">ISO 9001 • 14001 • 20000 • 27001</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade edge into next clean white band */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />
    </section>
  );
}
