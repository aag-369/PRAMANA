"use client";

import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { ExposureFigure, scoreColour } from "../ui/ExposureFigure";
import { BY_ARCHITECTURE, DIVERGENCE, EXPOSURE, TRAJECTORY } from "@/data/pramana";

/**
 * The output, on a real assessed estate.
 *
 * The point of the table is the three RSA-2048 rows. They are the same key length, the same
 * synthesised circuit and the same break-year distribution, and they score 64, 11 and 0.05 —
 * because the score is the probability that the distribution crosses that asset's own
 * migration deadline, and the deadlines differ by retention and criticality. A severity label
 * attached to the string "rsa-2048" cannot express that.
 */
export function Exposure() {
  return (
    <Section
      id="exposure"
      index="06"
      eyebrow="The output"
      title={
        <>
          Three identical RSA-2048 certificates. Scores of{" "}
          <span className="text-alarm">64</span>,{" "}
          <span className="text-viridis-300">11</span> and{" "}
          <span className="text-viridis-500">0.05</span>.
        </>
      }
      standfirst={
        <>
          Same key length, same circuit, same break-year distribution. What differs is how long
          each one&rsquo;s plaintext must stay secret, so what differs is the deadline the
          distribution has to be compared against.
        </>
      }
    >
      <Reveal>
        <ExposureFigure />
        <figcaption className="mt-4 text-xs leading-relaxed text-bone-faint">
          Figure 1, drawn from the system&rsquo;s own exposure output: {TRAJECTORY.samples.toLocaleString()}{" "}
          Monte Carlo samples at seed {TRAJECTORY.seed}, capability growth{" "}
          {TRAJECTORY.growthPerYear.toFixed(2)}×/year fitted on {TRAJECTORY.points} verified
          points with a {TRAJECTORY.slipMeanYears}-year mean schedule slip. The band is the
          computed break-year interval, the diamond that asset&rsquo;s migration deadline, and
          the hatched span the window in which the key is breakable but not yet replaced. The
          system also emits a publication version of this figure as a standalone, greyscale-safe
          density ridgeline (<span className="font-mono">make figure</span>).
        </figcaption>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-12 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <table className="tabular w-full min-w-[880px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-bone/15 text-left text-[11px] uppercase tracking-[0.14em] text-bone-faint">
                <th className="py-3 pr-4 font-medium">Asset</th>
                <th className="py-3 pr-4 font-medium">Algorithm</th>
                <th className="py-3 pr-4 font-medium">Pipeline</th>
                <th className="py-3 pr-4 text-right font-medium">Logical</th>
                <th className="py-3 pr-4 text-right font-medium">p05</th>
                <th className="py-3 pr-4 text-right font-medium">p50</th>
                <th className="py-3 pr-4 text-right font-medium">p95</th>
                <th className="py-3 pr-4 text-right font-medium">Deadline</th>
                <th className="py-3 font-medium">Score (95% CI)</th>
              </tr>
            </thead>
            <tbody>
              {EXPOSURE.map((e) => (
                <tr
                  key={e.asset}
                  className="border-b border-bone/[0.07] transition-colors hover:bg-bone/[0.03]"
                  title={e.formula}
                >
                  <td className="py-3 pr-4 font-mono text-[12px] text-bone">{e.asset}</td>
                  <td className="py-3 pr-4 font-mono text-[12px] text-bone/55">{e.algo}</td>
                  <td className="py-3 pr-4 font-mono text-[10px] text-viridis-500/80">
                    {e.pipeline}
                  </td>
                  <td className="py-3 pr-4 text-right text-bone/60">
                    {e.logical.toLocaleString()}
                  </td>
                  <td className="py-3 pr-4 text-right text-bone/45">{e.p05}</td>
                  <td className="py-3 pr-4 text-right text-bone">{e.p50}</td>
                  <td className="py-3 pr-4 text-right text-bone/45">{e.p95}</td>
                  <td className="py-3 pr-4 text-right text-bone/70">{e.deadline}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-[6px] w-[64px] overflow-hidden rounded-full bg-bone/[0.07]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.max(e.score, 1.5)}%`,
                            background: scoreColour(e.score),
                          }}
                        />
                      </div>
                      <span
                        className="w-[38px] text-right font-mono text-[12px]"
                        style={{ color: scoreColour(e.score) }}
                      >
                        {e.score.toFixed(2)}
                      </span>
                      <span className="font-mono text-[10px] text-bone-faint">
                        {e.scoreLo.toFixed(2)}–{e.scoreHi.toFixed(2)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-bone-faint">
          Every score carries an interval, because it is estimated from a finite sample and a
          point estimate would hide that. Hover a row for the scoring expression the system
          emitted for it.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="panel h-full rounded-2xl p-7">
            <h3 className="font-display text-lg">Does computing it change the order?</h3>
            <p className="mt-4 text-sm leading-relaxed text-bone/65">
              Ranking this estate by computed exposure against ranking it by criticality alone
              gives Kendall{" "}
              <span className="font-mono text-viridis-100">
                τ = {DIVERGENCE.kendallTau}
              </span>{" "}
              and Spearman{" "}
              <span className="font-mono text-viridis-100">
                ρ = {DIVERGENCE.spearmanRho}
              </span>{" "}
              over {DIVERGENCE.n} assets. Correlated, but far from the same sequence.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-bone/65">
              {DIVERGENCE.interpretation}
            </p>
            <div className="mt-5 rounded-xl border border-bone/10 bg-bone/[0.03] p-4">
              <p className="text-[13px] leading-relaxed text-bone/70">
                The biggest mover is{" "}
                <span className="font-mono text-bone">{DIVERGENCE.biggestMover.label}</span>:
                criticality rank {DIVERGENCE.biggestMover.criticalityRank}, computed rank{" "}
                {DIVERGENCE.biggestMover.computedRank}. It is a trust anchor, so it is
                maximally critical — and its threat mode is authenticity, which cannot be
                harvested now and decrypted later. A forged signature has to be made while the
                key is still trusted, and the key expires first.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="panel h-full rounded-2xl p-7">
            <h3 className="font-display text-lg">The same asset, three architectures</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/60">
              {BY_ARCHITECTURE.asset}. One circuit, one trajectory, three fault-tolerance
              models — reported side by side rather than collapsed into one number.
            </p>
            <div className="mt-6 space-y-4">
              {BY_ARCHITECTURE.rows.map((r) => (
                <div key={r.arch} className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[12px] text-bone/70">{r.arch}</span>
                  <span className="tabular font-display text-2xl text-viridis-300">
                    {r.year}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-bone/10 pt-4 text-xs leading-relaxed text-bone-faint">
              Three years of spread from a modelling choice alone. Reporting the median without
              the spread would be reporting a preference as a prediction.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
