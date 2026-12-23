"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { PRIMARY_NAV, COMPANY_DROPDOWN } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { Logo } from "@/components/ui/Logo";
import { ScrollHairline } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<
    "company" | "capabilities" | "products" | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Transparent white nav over dark video hero on homepage; crisp warm-white hairline header on scroll or subpages
  const isTransparent = isHome && !scrolled && !activeDropdown && !mobileOpen;

  return (
    <>
      <ScrollHairline />
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-editorial",
          isTransparent
            ? "bg-transparent border-b border-white/10"
            : "bg-warm/95 backdrop-blur-md border-b border-charcoal/10"
        )}
      >
        <div className="container-editorial flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="ADDsoft Technologies Home" className="shrink-0">
            <Logo variant={isTransparent ? "light" : "dark"} />
          </Link>

          {/* Desktop minimal navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {PRIMARY_NAV.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    setActiveDropdown(item.dropdown ? item.dropdown : null)
                  }
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors",
                      isTransparent
                        ? isActive
                          ? "text-warm"
                          : "text-warm/75 hover:text-warm"
                        : isActive
                          ? "text-charcoal"
                          : "text-charcoal/65 hover:text-charcoal"
                    )}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 opacity-60 transition-transform duration-300",
                          activeDropdown === item.dropdown && "rotate-180"
                        )}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Minimal CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/contact"
              className={cn(
                "group inline-flex items-center gap-2 border px-5 py-2 text-[12px] font-medium uppercase tracking-[0.14em] transition-all duration-300",
                isTransparent
                  ? "border-warm/35 text-warm hover:bg-warm hover:text-charcoal"
                  : "border-charcoal bg-charcoal text-warm hover:bg-transparent hover:text-charcoal"
              )}
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center border lg:hidden transition-colors",
              isTransparent
                ? "border-white/25 text-warm"
                : "border-charcoal/20 text-charcoal"
            )}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Desktop Swiss Dropdown Panel */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              key={activeDropdown}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block border-t border-charcoal/10 bg-warm"
            >
              <div className="container-editorial py-10">
                {activeDropdown === "company" && (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-4 border-r border-charcoal/10 pr-10">
                      <p className="label-mono text-steel">ADDsoft Technologies</p>
                      <p className="mt-4 font-display text-2xl font-normal leading-snug text-charcoal">
                        Engineering connected hardware and enterprise software from Cuttack since 2005.
                      </p>
                    </div>
                    <div className="col-span-8 grid grid-cols-3 gap-x-8 gap-y-6">
                      {COMPANY_DROPDOWN.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="group border-b border-charcoal/10 pb-4 transition-colors hover:border-charcoal"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-lg text-charcoal">{link.label}</span>
                            <ArrowUpRight className="h-4 w-4 text-steel transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-charcoal" />
                          </div>
                          <p className="mt-1.5 text-xs text-steel">{link.meta}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeDropdown === "capabilities" && (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-3 border-r border-charcoal/10 pr-8 flex flex-col justify-between">
                      <div>
                        <p className="label-mono text-steel">Capabilities</p>
                        <p className="mt-3 text-sm leading-relaxed text-steel-dark">
                          Eight integrated disciplines across software engineering, smart systems, and in-house steel manufacturing.
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="editorial-link mt-6 text-xs font-mono uppercase tracking-[0.16em] text-charcoal"
                      >
                        All Capabilities <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="col-span-9 grid grid-cols-4 gap-x-8 gap-y-5">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group border-b border-charcoal/10 pb-4 transition-colors hover:border-charcoal"
                        >
                          <span className="label-mono text-steel">{service.index}</span>
                          <p className="mt-2 font-display text-[15px] font-medium text-charcoal">
                            {service.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeDropdown === "products" && (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-3 border-r border-charcoal/10 pr-8 flex flex-col justify-between">
                      <div>
                        <p className="label-mono text-steel">Product Portfolio</p>
                        <p className="mt-3 text-sm leading-relaxed text-steel-dark">
                          Self-service kiosks, fine-pitch LED walls, AT-Signage displays, vending automation, ERP & payroll.
                        </p>
                      </div>
                      <Link
                        href="/products"
                        className="editorial-link mt-6 text-xs font-mono uppercase tracking-[0.16em] text-charcoal"
                      >
                        View Archive <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="col-span-9 grid grid-cols-4 gap-8">
                      {PRODUCT_CATEGORIES.map((category) => (
                        <div key={category}>
                          <p className="label-mono mb-4 text-steel">{category}</p>
                          <ul className="space-y-2.5">
                            {PRODUCTS.filter((p) => p.category === category).map((product) => (
                              <li key={product.slug}>
                                <Link
                                  href={`/products/${product.slug}`}
                                  className="text-sm text-charcoal/80 transition-colors hover:text-charcoal hover:underline underline-offset-4"
                                >
                                  {product.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-charcoal text-warm lg:hidden"
          >
            <div className="container-editorial py-10 pb-20 space-y-2">
              {PRIMARY_NAV.map((item) => {
                if (!item.dropdown) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between border-b border-white/12 py-4 font-display text-3xl font-light text-warm"
                    >
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 text-steel" />
                    </Link>
                  );
                }

                const open = mobileSection === item.dropdown;
                return (
                  <div key={item.label} className="border-b border-white/12">
                    <button
                      type="button"
                      onClick={() => setMobileSection(open ? null : item.dropdown!)}
                      className="flex w-full items-center justify-between py-4 font-display text-3xl font-light text-warm"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 text-steel transition-transform duration-300",
                          open && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 pb-6 pt-1 pl-2">
                            <Link
                              href={item.href}
                              className="block font-mono text-xs uppercase tracking-[0.18em] text-steel-accent"
                            >
                              Explore all {item.label} →
                            </Link>
                            {item.dropdown === "company" &&
                              COMPANY_DROPDOWN.map((link) => (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  className="block text-base text-warm/80"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            {item.dropdown === "capabilities" &&
                              SERVICES.map((s) => (
                                <Link
                                  key={s.slug}
                                  href={`/services/${s.slug}`}
                                  className="block text-base text-warm/80"
                                >
                                  {s.title}
                                </Link>
                              ))}
                            {item.dropdown === "products" &&
                              PRODUCTS.map((p) => (
                                <Link
                                  key={p.slug}
                                  href={`/products/${p.slug}`}
                                  className="block text-base text-warm/80"
                                >
                                  {p.name}
                                </Link>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-8">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 border border-warm bg-warm px-6 py-4 text-xs font-mono uppercase tracking-[0.18em] text-charcoal"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
