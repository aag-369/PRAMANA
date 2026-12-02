"use client";

import { Section } from "../ui/Section";
import { GrowBar, Reveal } from "../ui/Reveal";
import { ARCHITECTURE_SPREAD, ECDLP_DESCENT, ECDLP_IMPACT } from "@/data/pramana";

/** log10 of a value mapped onto a 0–1 bar width across the spread's real range. */
function logWidth(v: number, lo: number, hi: number) {
  const l = Math.log10(v);
  return Math.max(0.04, (l - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo)));
}

const COLOURS = ["#440154", "#3b528b", "#21918c", "#5ec962", "#fde725"];

/** The largest reduction factor in the descent, so the bars are scaled by the data. */
const DESCENT_MAX = Math.max(...ECDLP_DESCENT.map((d) => d.factor));

/**
 * Findings — the things that only became visible once the chain was computable.
 *
 * Each of these is a claim PRAMANA can make that neither a resource estimator nor a scanner
 * could make alone, which is the argument for building the bridge at all.
 */
export function Findings() {
  const all = ARCHITECTURE_SPREAD.rows.flatMap((r) => r.values);
  const lo = Math.min(...all);
  const hi = Math.max(...all);

  return (
    <Section
      id="findings"
      index="05"
      eyebrow="What became visible"
      title={<>Three findings that need the whole chain to see.</>}
      standfirst={
        <>
          None of these can be read off a paper or a scan. They appear only once the same
          circuit can be costed under several architectures and carried through to a year.
        </>
      }
    >
      {/* Finding 1 — architecture spread */}
      <Reveal>
        <div className="panel rounded-2xl p-7 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
                Finding 01
              </div>
              <h3 className="mt-3 font-display text-2xl leading-snug">
                The architecture you assume moves the answer by{" "}
                <span className="text-viridis-100">
                  {ARCHITECTURE_SPREAD.maxSpread}×
                </span>
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-bone/55">
              Identical circuits, identical physical error rate, five implemented
              architectures. Only about {ARCHITECTURE_SPREAD.structuralShare}% of the spread is
              structural; the rest is a modelling choice most reports never state.
            </p>
          </div>

          <div className="mt-9 space-y-7">
            {ARCHITECTURE_SPREAD.rows.map((row, ri) => (
              <div key={row.asset}>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[13px] text-bone">{row.asset}</span>
                  <span className="tabular text-[11px] text-bone-faint">
                    spread {row.spread}×
                  </span>
                </div>
                <div className="mt-3 space-y-[7px]">
                  {row.values.map((v, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-[52px] shrink-0 text-right font-mono text-[10px] text-bone-faint">
                        {ARCHITECTURE_SPREAD.columns[i]}
                      </span>
                      <GrowBar
                        className="flex-1"
                        height={9}
                        pct={logWidth(v, lo, hi) * 100}
                        colour={COLOURS[i]}
                        delay={0.06 * i + 0.04 * ri}
                      />
                      <span className="tabular w-[72px] shrink-0 text-right font-mono text-[11px] text-bone/60">
                        {v.toExponential(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-7 border-t border-bone/10 pt-5 text-xs leading-relaxed text-bone-faint">
            Bars are logarithmic in physical qubits. Repetition cat codes look dramatic because
            a 1-D repetition code needs 2d−1 qubits where a surface code needs 2d²−1 — the
            saving is real, and it is bought with a noise-bias assumption that may not hold.
          </p>
        </div>
      </Reveal>

      {/* Finding 2 — ECC is space-bound */}
      <Reveal delay={0.06}>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="panel rounded-2xl p-7 sm:p-9">
            <div className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
              Finding 02
            </div>
            <h3 className="mt-3 font-display text-2xl leading-snug">
              Elliptic-curve exposure is{" "}
              <span className="text-viridis-300">space-bound, not time-bound</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-bone/65">
              A controlled experiment: the same P-256 asset, the same trajectory, the same seed
              and {ECDLP_IMPACT.samples.toLocaleString()} samples, with only the attack
              pipeline swapped. Nine years of algorithmic work cut total Toffoli by{" "}
              <span className="font-mono text-viridis-100">{ECDLP_IMPACT.gateFactor}×</span> and
              moved the median break year by{" "}
              <span className="font-mono text-viridis-100">
                {ECDLP_IMPACT.yearsMoved} year
              </span>
              .
            </p>
            <div className="mt-6 space-y-3">
              {ECDLP_IMPACT.rows.map((r) => (
                <div
                  key={r.pipeline}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-bone/10 pt-3"
                >
                  <span className="text-[13px] text-bone/80">{r.label}</span>
                  <span className="tabular font-mono text-[11px] text-bone-faint">
                    {r.logical.toLocaleString()} logical · {r.toffoliAllRuns.toExponential(2)}{" "}
                    Toffoli
                  </span>
                  <span className="tabular font-mono text-[13px] text-viridis-300">
                    {r.p50} <span className="text-bone-faint">({r.p05}–{r.p95})</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-bone/65">
              What binds is the {ECDLP_IMPACT.qubitFactor}× reduction in qubits, not the three
              orders of magnitude in gates — so elliptic-curve exposure is set by how many
              physical qubits can exist at once. Which inverts the usual advice: watch qubit
              counts, not gate-count records.
            </p>
          </div>

          <div className="panel rounded-2xl p-7 sm:p-9">
            <div className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
              Finding 03
            </div>
            <h3 className="mt-3 font-display text-xl leading-snug">
              The ECDLP descent, {ECDLP_DESCENT[ECDLP_DESCENT.length - 1].factor}× in nine years
            </h3>
            <div className="mt-6 space-y-4">
              {ECDLP_DESCENT.map((d, i) => (
                <div key={i}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] text-bone/80">
                      <span className="font-mono text-bone-faint">{d.year}</span> {d.label}
                    </span>
                    <span className="tabular font-mono text-[11px] text-viridis-300">
                      {d.factor}×
                    </span>
                  </div>
                  <GrowBar
                    className="mt-2"
                    height={7}
                    pct={(Math.log10(d.factor) / Math.log10(DESCENT_MAX)) * 100}
                    colour="linear-gradient(90deg, #3b528b, #21918c 55%, #5ec962)"
                    delay={i * 0.08}
                  />
                  <div className="tabular mt-1.5 flex gap-4 font-mono text-[10px] text-bone-faint">
                    <span>{d.qubits.toLocaleString()} logical</span>
                    <span>{d.toffoli.toExponential(2)} Toffoli</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
