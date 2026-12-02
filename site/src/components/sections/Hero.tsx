"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { CSSProperties, useRef } from "react";
import { SurfaceCodeScene } from "../three/lazy";
import { META } from "@/data/pramana";

/**
 * The hero is the surface code, because the surface code is the answer to the question the
 * whole system asks: not "can Shor's algorithm factor RSA" (it can) but "what does it cost
 * to run it on hardware that makes errors". The volume on screen is qubit-rounds — the unit
 * the estimate is actually denominated in.
 *
 * The text entrance is CSS (`.rise` in globals.css), not Framer. A JavaScript animation
 * starting from `opacity: 0` makes invisibility the resting state whenever the animation
 * fails to run, and on this page it did: after hydration the title, the standfirst and the
 * statistics all stayed at the server-rendered `opacity:0`, leaving a lattice with no words
 * on it. A CSS animation with `fill-mode: both` lands on its final keyframe regardless.
 *
 * Framer still drives the scroll parallax, where failing to run costs only the effect.
 */

/** Stagger without a JavaScript timeline: each element carries its own delay. */
const rise = (delay: number, from = 18): CSSProperties =>
  ({ "--rise-delay": `${delay}s`, "--rise-from": `${from}px` }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0">
        <div className="absolute inset-0 lg:left-[22%]">
          <SurfaceCodeScene />
        </div>
      </motion.div>

      <div className="grid-field grid-fade pointer-events-none absolute inset-0 opacity-60" />
      {/* Vertical falloff, then a left-hand scrim: the lattice is the subject, but the
          sentence that explains the project has to be readable over it at every width. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/25 to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent sm:via-ink/55 lg:via-ink/35" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1180px] flex-col justify-center px-6 sm:px-8"
      >
        <p
          className="rise font-display text-[clamp(1.6rem,3.4vw,2.3rem)] text-viridis-500"
          style={rise(0.15, 14)}
        >
          {META.devanagari}
        </p>

        <h1
          className="rise mt-3 font-display text-[clamp(3.2rem,11vw,8.5rem)] font-semibold leading-[0.9] tracking-tightest"
          style={rise(0.25, 22)}
        >
          PRAMANA
        </h1>

        <p
          className="rise text-balance mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-bone/70 sm:text-lg"
          style={rise(0.4)}
        >
          <span className="italic text-bone/90">{META.transliteration}</span> — {META.gloss}.
          A cryptographic resource-estimation and migration-triage engine. It computes the year
          each of your keys breaks by synthesising the attack circuit and costing the error
          correction, instead of assuming a date.
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          style={rise(0.55)}
        >
          <a
            href="#proof"
            className="group inline-flex items-center gap-2 rounded-full bg-viridis-500 px-6 py-3 text-sm font-medium text-ink transition hover:bg-viridis-300"
          >
            See the proof
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#chain"
            className="inline-flex items-center gap-2 text-sm text-bone/70 underline decoration-bone/20 underline-offset-[6px] transition hover:text-bone hover:decoration-viridis-300"
          >
            How a break year is computed
          </a>
        </div>

        <dl
          className="rise tabular mt-16 flex flex-wrap gap-x-10 gap-y-4 text-xs text-bone-dim"
          style={rise(0.7)}
        >
          {[
            [`${META.papersReproduced}`, "papers reproduced"],
            [`${META.tests.total}`, "tests passing"],
            [`${META.crates}`, "Rust crates"],
            [`${META.linesOfRust.toLocaleString()}`, "lines of Rust"],
          ].map(([n, label]) => (
            <div key={label} className="flex items-baseline gap-2">
              <dt className="font-mono text-sm text-bone">{n}</dt>
              <dd className="uppercase tracking-[0.14em]">{label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-bone-faint"
      >
        scroll
      </motion.div>
    </div>
  );
}
