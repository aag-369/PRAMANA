"use client";

import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { META, REPRODUCTIONS } from "@/data/pramana";

const BADGE = {
  pass: { label: "pass", cls: "border-viridis-300/35 bg-viridis-300/10 text-viridis-300" },
  keystone: { label: "keystone", cls: "border-viridis-100/40 bg-viridis-100/10 text-viridis-100" },
  diagnosed: { label: "diagnosed", cls: "border-alarm/40 bg-alarm/10 text-alarm" },
} as const;

/**
 * The section the name refers to.
 *
 * *Pramāṇa* is the Nyāya term for a means by which a claim becomes knowledge rather than
 * opinion. A resource estimator's pramāṇa is reproduction: run the published problem through
 * the production code path and see whether the published number comes back out.
 */
export function Proof() {
  return (
    <Section
      id="proof"
      index="04"
      eyebrow="प्रमाण · the proof"
      title={
        <>
          The estimator is validated by reproducing{" "}
          <span className="text-viridis-300">other people&rsquo;s published numbers</span> —
          through the production code path.
        </>
      }
      standfirst={
        <>
          Not a test suite that checks the code against itself. {META.papersReproduced} papers,
          nine quantities, each one recomputed from the same synthesis and costing path that
          serves a live assessment. A tenth target is kept deliberately failing, with its
          divergence diagnosed rather than tuned away.
        </>
      }
    >
      <Reveal>
        <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <table className="tabular w-full min-w-[840px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-bone/15 text-left text-[11px] uppercase tracking-[0.14em] text-bone-faint">
                <th className="py-3 pr-4 font-medium">Target</th>
                <th className="py-3 pr-4 font-medium">Problem</th>
                <th className="py-3 pr-4 font-medium">Quantity</th>
                <th className="py-3 pr-4 text-right font-medium">PRAMANA</th>
                <th className="py-3 pr-4 text-right font-medium">Published</th>
                <th className="py-3 pr-4 text-right font-medium">Ratio</th>
                <th className="py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {REPRODUCTIONS.map((r, i) => {
                const b = BADGE[r.status];
                return (
                  <tr
                    key={i}
                    className={`border-b border-bone/[0.07] transition-colors hover:bg-bone/[0.03] ${
                      r.status === "keystone" ? "bg-viridis-100/[0.03]" : ""
                    }`}
                  >
                    <td className="py-3 pr-4">
                      <span className="text-bone">{r.target}</span>
                      <span className="ml-2 font-mono text-[10px] text-bone-faint">
                        arXiv:{r.arxiv}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-mono text-[12px] text-bone/60">{r.problem}</td>
                    <td className="py-3 pr-4 text-bone/60">{r.quantity}</td>
                    <td className="py-3 pr-4 text-right font-mono text-[13px] text-viridis-300">
                      {r.computed}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-[13px] text-bone/60">
                      {r.published}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-[13px] text-bone/80">
                      {r.ratio.toFixed(3)}
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-[3px] text-[10px] uppercase tracking-[0.12em] ${b.cls}`}
                      >
                        {b.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="panel glow-teal h-full rounded-2xl p-7">
            <div className="text-[11px] uppercase tracking-[0.2em] text-viridis-100">
              The keystone
            </div>
            <h3 className="mt-3 font-display text-xl leading-snug">
              Gidney 2025 — the sub-million-qubit factoring claim
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-bone/65">
              The hardest result to reproduce in the field: RSA-2048 in under a million noisy
              qubits and under a week, which requires residue arithmetic, magic-state
              cultivation, yoked cold storage and a three-region layout all costed together.
              PRAMANA lands at{" "}
              <span className="font-mono text-viridis-100">9.26 × 10⁵ qubits</span> and{" "}
              <span className="font-mono text-viridis-100">4.02 days</span> — inside both
              published bounds, from synthesis.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="panel h-full rounded-2xl border-alarm/25 p-7">
            <div className="text-[11px] uppercase tracking-[0.2em] text-alarm/80">
              The deliberate failure
            </div>
            <h3 className="mt-3 font-display text-xl leading-snug">
              Roetteler&rsquo;s absolute Toffoli count — ratio 0.467, kept red
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-bone/65">
              The leading coefficient reproduces exactly (448, and it emerges from counting
              rather than being asserted). The absolute count does not, because the published
              figure is a width-optimised Pareto point and ours is gate-optimised. A two-term
              <span className="font-mono"> a·n³ + b·n² </span>
              fit localises the gap to the sub-leading term. It stays in the report, in red,
              because a harness that only shows passes is not evidence.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
