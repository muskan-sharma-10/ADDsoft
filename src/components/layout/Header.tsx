"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { PRIMARY_NAV } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { Logo } from "@/components/ui/Logo";
import { ServiceIcon } from "@/components/ui/IconMap";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<"services" | "products" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<"services" | "products" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solidHeader = scrolled || activeMega !== null || !isHome;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        solidHeader
          ? "border-b border-navy/10 bg-white/90 backdrop-blur-xl shadow-soft"
          : "border-b border-white/10 bg-transparent"
      )}
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="container-wide flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="relative z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-lg"
          aria-label="ADDsoft Technologies Home"
        >
          <Logo variant={solidHeader ? "dark" : "light"} />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {PRIMARY_NAV.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const hasMega = Boolean(item.megaMenu);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  setActiveMega(item.megaMenu ? item.megaMenu : null)
                }
              >
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                    solidHeader
                      ? isActive
                        ? "text-electric-600 bg-electric/5"
                        : "text-navy/80 hover:text-navy hover:bg-slate-100/80"
                      : isActive
                        ? "text-white bg-white/12"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.label}
                  {hasMega && (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        activeMega === item.megaMenu && "rotate-180"
                      )}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200",
              solidHeader
                ? "bg-navy text-white hover:bg-electric-600 shadow-soft"
                : "bg-white text-navy hover:bg-electric-50 shadow-glow"
            )}
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden",
            solidHeader
              ? "border-navy/15 bg-white text-navy hover:bg-slate-50"
              : "border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {activeMega && (
          <motion.div
            key={activeMega}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block border-t border-navy/10 bg-white shadow-elevated"
          >
            <div className="container-wide py-8">
              {activeMega === "services" ? (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-navy p-6 text-white">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-300">
                        Enterprise Services
                      </p>
                      <h3 className="mt-3 font-display text-xl font-bold leading-snug">
                        End-to-End IT, Software & Manufacturing
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        From resilient infrastructure to in-house steel fabrication and connected IoT ecosystems.
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-white transition-colors"
                    >
                      Explore all services
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="col-span-9 grid grid-cols-2 xl:grid-cols-4 gap-3">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group rounded-xl border border-slate-100 bg-cloud/50 p-4 transition-all hover:border-electric/30 hover:bg-white hover:shadow-card"
                      >
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-electric/10 text-electric-600 transition-colors group-hover:bg-electric group-hover:text-white">
                          <ServiceIcon name={service.iconName} className="h-4 w-4" />
                        </span>
                        <h4 className="mt-3 text-sm font-semibold text-navy group-hover:text-electric-600 transition-colors">
                          {service.title}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {service.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-navy via-navy-700 to-navy p-6 text-white">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-300">
                        Hardware & Software
                      </p>
                      <h3 className="mt-3 font-display text-xl font-bold leading-snug">
                        Engineered Product Ecosystem
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        Self-service kiosks, LED video walls, AT-Signage displays, vending automation, ERP & payroll platforms.
                      </p>
                    </div>
                    <Link
                      href="/products"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-white transition-colors"
                    >
                      View full catalog
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="col-span-9 grid grid-cols-2 xl:grid-cols-4 gap-6">
                    {PRODUCT_CATEGORIES.map((category) => {
                      const items = PRODUCTS.filter((p) => p.category === category);
                      return (
                        <div key={category}>
                          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                            {category}
                          </p>
                          <ul className="space-y-1.5">
                            {items.map((product) => (
                              <li key={product.slug}>
                                <Link
                                  href={`/products/${product.slug}`}
                                  className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-navy/85 transition-colors hover:bg-cloud hover:text-electric-600"
                                >
                                  <span className="truncate font-medium">{product.name}</span>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-20 z-40 overflow-y-auto bg-white lg:hidden border-t border-navy/10"
          >
            <nav aria-label="Mobile" className="container-wide py-6 pb-20 space-y-1">
              {PRIMARY_NAV.map((item) => {
                if (!item.megaMenu) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-navy hover:bg-cloud"
                    >
                      {item.label}
                    </Link>
                  );
                }

                const expanded = mobileExpanded === item.megaMenu;
                return (
                  <div key={item.label} className="rounded-xl border border-slate-100 bg-cloud/40">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.megaMenu!)
                      }
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between px-4 py-3 text-base font-semibold text-navy"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 px-4 pb-3 pt-1">
                            <Link
                              href={item.href}
                              className="block rounded-lg px-3 py-2 text-sm font-semibold text-electric-600"
                            >
                              All {item.label} →
                            </Link>
                            {item.megaMenu === "services"
                              ? SERVICES.map((service) => (
                                  <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    className="block rounded-lg px-3 py-2 text-sm text-navy/85 hover:bg-white"
                                  >
                                    {service.title}
                                  </Link>
                                ))
                              : PRODUCTS.map((product) => (
                                  <Link
                                    key={product.slug}
                                    href={`/products/${product.slug}`}
                                    className="block rounded-lg px-3 py-2 text-sm text-navy/85 hover:bg-white"
                                  >
                                    {product.name}
                                  </Link>
                                ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-5">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-electric-600 transition-colors"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="pt-4 grid grid-cols-2 gap-2 text-xs text-ink-muted">
                <Link href="/careers" className="rounded-lg bg-cloud px-3 py-2 text-center font-medium">
                  Careers
                </Link>
                <Link href="/support" className="rounded-lg bg-cloud px-3 py-2 text-center font-medium">
                  Support
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
