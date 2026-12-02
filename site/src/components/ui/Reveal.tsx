"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode, useRef } from "react";
import { useRevealed } from "./useRevealed";

/**
 * The page's single scroll-reveal primitive.
 *
 * One primitive rather than many: every section enters the same way, so the scroll reads as
 * one continuous argument instead of a sequence of unrelated effects.
 *
 * It is driven by `useRevealed` rather than Framer's `whileInView` because the nav jumps
 * between sections, and an IntersectionObserver that never sees an intersecting frame
 * leaves the content invisible rather than merely un-animated. Reveals happen once; a
 * reader who scrolls back up is not animated at again.
 */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useRevealed(ref);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered children, for lists where the order carries meaning. */
export function RevealList({
  children,
  className = "",
  stagger = 0.07,
}: {
  children: ReactNode[];
  className?: string;
  stagger?: number;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * stagger}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/**
 * A bar that grows to `pct` once reached. Shares the reveal rule above, so a bar can never
 * be left at zero width by a jump — an empty bar would read as a value of zero, which is a
 * worse failure than no animation at all.
 */
export function GrowBar({
  pct,
  colour,
  delay = 0,
  height = 6,
  className = "",
}: {
  pct: number;
  colour: string;
  delay?: number;
  height?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useRevealed(ref);
  const width = `${Math.max(pct, 0)}%`;

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-full bg-bone/[0.06] ${className}`}
      style={{ height }}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: colour }}
        initial={{ width: reduced ? width : 0 }}
        animate={{ width: reduced || revealed ? width : 0 }}
        transition={
          reduced ? { duration: 0 } : { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }
        }
      />
    </div>
  );
}
