import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-navy px-6 py-32 text-center text-white">
      <div className="max-w-lg">
        <p className="font-mono text-sm font-semibold text-electric-300">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-slate-300">
          The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-electric-50 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
