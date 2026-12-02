"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { ARCHITECTURES, CRATES, LAWS, META } from "@/data/pramana";

/**
 * How the thing is actually built, and the rules the build enforces on itself.
 *
 * The architecture list and the laws belong in the same section because they are the same
 * claim from two directions: six QEC architectures behind one trait is only credible if
 * something mechanically prevents a seventh from being special-cased.
 */
export function SystemArchitecture() {
  const [open, setOpen] = useState<string | null>(ARCHITECTURES[0].id);

  return (
    <Section
      id="system"
      index="08"
      eyebrow="The system"
      title={<>Seven crates, six architectures, and laws the CI enforces.</>}
      standfirst={
        <>
          {META.linesOfRust.toLocaleString()} lines of Rust with {META.tests.rust} tests, a thin
          PyO3 binding layer, a FastAPI service and a React console. The interesting part is not
          the size — it is which invariants are checked by a machine rather than by intent.
        </>
      }
    >
      <Reveal>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
          Fault-tolerant architectures
        </h3>
      </Reveal>
      <div className="mt-5 divide-y divide-bone/[0.08] border-y border-bone/[0.08]">
        {ARCHITECTURES.map((a, i) => {
          const isOpen = open === a.id;
          return (
            <Reveal key={a.id} delay={i * 0.04}>
              <button
                onClick={() => setOpen(isOpen ? null : a.id)}
                className="group w-full py-5 text-left"
                aria-expanded={isOpen}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`font-display text-lg transition-colors ${
                      isOpen ? "text-viridis-300" : "text-bone group-hover:text-bone/80"
                    }`}
                  >
                    {a.name}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-xs transition-transform ${
                      isOpen ? "rotate-45 text-viridis-300" : "text-bone-faint"
                    }`}
                  >
                    +
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-bone/60">{a.detail}</p>
                      <p className="pt-2 font-mono text-[11px] text-viridis-500/80">
                        {a.source}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.06}>
        <div className="mt-20">
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
            Crate structure
          </h3>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/[0.05] sm:grid-cols-2 lg:grid-cols-3">
            {CRATES.map((c) => (
              <div key={c.name} className="bg-ink-soft/90 p-6">
                <div className="font-mono text-[12px] text-viridis-300">{c.name}</div>
                <div className="mt-2 font-display text-base">{c.role}</div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-bone/55">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-16">
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
            Laws the build enforces on itself
          </h3>
          <div className="mt-6 space-y-5">
            {LAWS.map((l) => (
              <div key={l.n} className="flex gap-5 border-l border-viridis-500/30 pl-5">
                <span className="shrink-0 font-mono text-[11px] text-viridis-500">
                  L{l.n}
                </span>
                <div>
                  <div className="font-display text-base text-bone">{l.title}</div>
                  <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-bone/55">
                    {l.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
