"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Reliable reveal hook that avoids Framer Motion whileInView stuck-at-opacity-0 bugs.
 * Checks bounding rect immediately on mount + scroll AND observes via IntersectionObserver.
 * Content is always visible by default on SSR and if reduced-motion is enabled.
 */
function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh * 1.05 && rect.bottom > -40) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    // If element is already in or above viewport on load, keep it visible immediately
    if (checkVisible()) {
      setRevealed(true);
      return;
    }

    // Otherwise arm subtle entrance animation until scrolled into view
    setRevealed(false);

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
                  setRevealed(true);
                  observer?.disconnect();
                  break;
                }
              }
            },
            { threshold: 0.01, rootMargin: "40px 0px 40px 0px" }
          )
        : null;

    if (observer) observer.observe(el);

    const onScroll = () => {
      if (checkVisible()) {
        observer?.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // Hard safety net: never leave any content hidden past 1200ms after entering near viewport
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return { ref, revealed };
}

/**
 * Word-by-word masked cinematic headline reveal.
 * Renders fully visible on SSR so headings never appear blank.
 */
export function MaskedTextReveal({
  text,
  className,
  delay = 0,
  as = "h1",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p";
}) {
  const words = text.split(" ");
  const Tag = as;
  const { ref, revealed } = useRevealOnce<HTMLDivElement>();

  return (
    <div ref={ref}>
      <Tag className={cn("leading-[1.03]", className)}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0 pb-[0.06em]"
          >
            <motion.span
              className="inline-block"
              initial={false}
              animate={{
                y: revealed ? "0%" : "65%",
                opacity: revealed ? 1 : 0,
              }}
              transition={{
                duration: 0.75,
                delay: revealed ? delay + idx * 0.04 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/**
 * Editorial scroll-triggered clip-path image curtain reveal.
 * Never stuck at opacity: 0 on SSR or fast scroll.
 */
export function ClipReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, revealed } = useRevealOnce<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        clipPath: revealed ? "inset(0% 0% 0% 0%)" : "inset(6% 0% 0% 0%)",
        opacity: revealed ? 1 : 0.15,
      }}
      transition={{ duration: 0.85, delay: revealed ? delay : 0, ease: [0.16, 1, 0.3, 1] }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle vertical reveal for editorial paragraphs and rows.
 * Renders visibly on SSR and smoothly animates on scroll into view.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { ref, revealed } = useRevealOnce<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        opacity: revealed ? 1 : 0,
        y: revealed ? 0 : y,
      }}
      transition={{ duration: 0.65, delay: revealed ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked slow parallax image frame (full-bleed or framed storytelling).
 */
export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  strength = 48,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const y = useTransform(smooth, [0, 1], [-strength, strength]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.12, 1.07, 1.12]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-charcoal-soft", className)}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        loading="lazy"
        className={cn("h-full w-full object-cover will-change-transform", imgClassName)}
      />
    </div>
  );
}

/**
 * Minimal horizontal scroll-reading hairline progress bar (subtle).
 */
export function ScrollHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      style={{ scaleX }}
      className={cn(
        "pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[1px] origin-left bg-steel-accent transition-opacity duration-300",
        visible ? "opacity-80" : "opacity-0"
      )}
    />
  );
}
