"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { CurveScene } from "../three/lazy";
import { CAUSAL_CHAIN } from "@/data/pramana";

const STEPS = [
  {
    n: "01",
    name: "Asset",
    detail:
      "An X.509 certificate, a JWK, a CBOM entry, an SSH host key. Parsed, never guessed. A key whose algorithm cannot be identified is reported INDETERMINATE rather than assigned a plausible default.",
    unit: "rsa-2048 · ecdsa-p256",
  },
  {
    n: "02",
    name: "Circuit",
    detail:
      "The attack is synthesised, not looked up. Windowed modular exponentiation for factoring; point addition over a split extended Euclidean inversion for ECDLP. The gate count emerges from assembling the gates.",
    unit: "Toffoli · logical qubits",
  },
  {
    n: "03",
    name: "Fault tolerance",
    detail:
      "The logical circuit is costed under a concrete architecture: code distance chosen against the required logical error rate, magic states distilled or cultivated, routing and factory footprint charged.",
    unit: "physical qubits · distance",
  },
  {
    n: "04",
    name: "Trajectory",
    detail:
      "Hardware capability is fitted on verified, delivered logical-qubit demonstrations, with a schedule-slip prior derived from roadmap milestones that were announced and missed.",
    unit: "qubits/year · ×1.51",
  },
  {
    n: "05",
    name: "Break year",
    detail:
      "Monte Carlo over algorithmic-improvement rates, slip, and architecture choice. The output is a distribution with a 5th, 50th and 95th percentile — never a single year.",
    unit: "p05 · p50 · p95",
  },
];

export function Chain() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.35"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative">
      <motion.div className="pointer-events-none absolute left-0 top-[26%] hidden h-[440px] w-[36%] lg:block">
        <CurveScene />
      </motion.div>

      <Section
        id="chain"
        index="03"
        eyebrow="The mechanism"
        title={<>Five steps, each one computed from the last.</>}
        standfirst={
          <>
            Every number PRAMANA reports carries this chain as provenance. If a step cannot be
            computed, the result is withheld — there is no stage at which a plausible constant is
            substituted for a calculation.
          </>
        }
      >
        <div ref={ref} className="relative pl-10 sm:pl-14 lg:ml-auto lg:w-[62%]">
          <div className="absolute left-[11px] top-2 h-[calc(100%-2rem)] w-px bg-bone/10 sm:left-[15px]" />
          <motion.div
            style={{ height }}
            className="absolute left-[11px] top-2 w-px bg-gradient-to-b from-viridis-500 via-viridis-300 to-viridis-100 sm:left-[15px]"
          />

          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <div className="relative pb-12 last:pb-0">
                <div className="absolute left-[-39px] top-1.5 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-bone/15 bg-ink sm:left-[-55px] sm:h-[31px] sm:w-[31px]">
                  <span className="font-mono text-[9px] text-viridis-300 sm:text-[10px]">
                    {s.n}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl">{s.name}</h3>
                  <span className="font-mono text-[11px] text-viridis-500/80">{s.unit}</span>
                </div>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-bone/60">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-lg">The chain, run end to end</h3>
              <span className="font-mono text-[11px] text-bone-faint">
                rotated surface code · p = 1e-3 · make exposure
              </span>
            </div>
            <div className="mt-5 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
              <table className="tabular w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-bone/15 text-left text-[11px] uppercase tracking-[0.14em] text-bone-faint">
                    <th className="py-3 pr-4 font-medium">Asset</th>
                    <th className="py-3 pr-4 text-right font-medium">Logical</th>
                    <th className="py-3 pr-4 text-right font-medium">Toffoli</th>
                    <th className="py-3 pr-4 text-right font-medium">Physical</th>
                    <th className="py-3 pr-4 text-right font-medium">d</th>
                    <th className="py-3 pr-4 text-right font-medium">Runtime</th>
                    <th className="py-3 font-medium">Bound by</th>
                  </tr>
                </thead>
                <tbody>
                  {CAUSAL_CHAIN.map((r) => (
                    <tr
                      key={r.asset}
                      className="border-b border-bone/[0.07] transition-colors hover:bg-bone/[0.03]"
                    >
                      <td className="py-3 pr-4 font-mono text-[13px] text-bone">{r.asset}</td>
                      <td className="py-3 pr-4 text-right text-bone/70">
                        {r.logical.toLocaleString()}
                      </td>
                      <td className="py-3 pr-4 text-right text-bone/70">
                        {r.toffoli.toExponential(3)}
                      </td>
                      <td className="py-3 pr-4 text-right text-bone/70">
                        {r.physical.toExponential(3)}
                      </td>
                      <td className="py-3 pr-4 text-right text-bone/70">{r.d}</td>
                      <td className="py-3 pr-4 text-right text-viridis-300">{r.runtime}</td>
                      <td className="py-3 text-bone/50">{r.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-bone-faint">
              &ldquo;Bound by&rdquo; names what actually sets the wall-clock: the reaction limit
              (how fast measurement results can be fed back) or the magic-state factory. Knowing
              which one binds is what tells you whether a hardware improvement would help.
            </p>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
