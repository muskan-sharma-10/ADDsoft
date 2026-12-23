"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Contextual gallery badge cursor — appears ONLY when hovering elements with data-cursor ("View" / "Drag").
 * No ambient dot over text or empty sections.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 36, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 420, damping: 36, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      setHoverLabel(cursorEl ? cursorEl.getAttribute("data-cursor") : null);
    };

    const onLeave = () => setHoverLabel(null);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled || !hoverLabel) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-charcoal text-warm font-mono text-[10px] uppercase tracking-[0.14em] border border-white/20"
    >
      {hoverLabel}
    </motion.div>
  );
}
