import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-charcoal px-6 py-32 text-warm">
      <div className="max-w-lg text-center">
        <p className="label-mono text-steel-accent">404</p>
        <h1 className="mt-4 font-display text-5xl font-light tracking-[-0.035em] sm:text-6xl">
          Page not found.
        </h1>
        <p className="mt-4 text-sm text-stonegrey">
          The page you requested may have moved or does not exist.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-warm transition-colors hover:bg-warm hover:text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return Home
        </Link>
      </div>
    </section>
  );
}
