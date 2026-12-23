"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Minimal, restrained custom cursor strictly on pointer-fine desktop devices.
 * Expands subtly over links/buttons/draggable galleries; hidden on touch devices.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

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
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        setHoverLabel(cursorEl.getAttribute("data-cursor"));
        setIsInteractive(true);
        return;
      }

      const clickable = target.closest("a, button, input, select, textarea");
      setHoverLabel(null);
      setIsInteractive(Boolean(clickable));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hoverLabel ? 1 : isInteractive ? 1.85 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={
        hoverLabel
          ? "pointer-events-none fixed top-0 left-0 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-warm text-charcoal font-mono text-[10px] uppercase tracking-[0.14em] mix-blend-difference"
          : "pointer-events-none fixed top-0 left-0 z-[100] h-3 w-3 rounded-full bg-warm mix-blend-difference"
      }
    >
      {hoverLabel}
    </motion.div>
  );
}
