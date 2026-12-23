"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Word-by-word masked cinematic headline reveal.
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

  return (
    <Tag className={cn("leading-[1.03]", className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0 pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0.2 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.85,
              delay: delay + idx * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Editorial scroll-triggered clip-path image curtain reveal.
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
  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle vertical reveal for editorial paragraphs and rows.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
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
        className={cn(
          "h-full w-full object-cover will-change-transform",
          imgClassName
        )}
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
