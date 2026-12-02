"use client";

import { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Section chrome: a numbered eyebrow, a title, a standfirst, and the body.
 *
 * The numbering is load-bearing. The page makes an argument in order — premise, gap,
 * mechanism, proof, findings — and a reader who lands mid-scroll should be able to see
 * where they are in it.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  standfirst,
  children,
  className = "",
}: {
  id: string;
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  standfirst?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[1180px] px-6 py-24 sm:px-8 sm:py-32 ${className}`}
    >
      <Reveal>
        <div className="flex items-baseline gap-4">
          {index && (
            <span className="tabular text-[11px] font-medium tracking-[0.22em] text-viridis-300/70">
              {index}
            </span>
          )}
          {eyebrow && (
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-bone-dim">
              {eyebrow}
            </span>
          )}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-balance mt-5 max-w-3xl font-display text-[clamp(1.85rem,4.2vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
          {title}
        </h2>
      </Reveal>
      {standfirst && (
        <Reveal delay={0.1}>
          <p className="text-balance mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-bone/65">
            {standfirst}
          </p>
        </Reveal>
      )}
      {children && <div className="mt-14">{children}</div>}
    </section>
  );
}
