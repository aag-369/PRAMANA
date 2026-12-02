"use client";

import { Section } from "../ui/Section";
import { GrowBar, Reveal } from "../ui/Reveal";
import { LatticeScene } from "../three/lazy";
import { AGILITY, MIGRATION } from "@/data/pramana";

/**
 * Triage, not just estimation.
 *
 * A break year on its own is a fact, not a plan. For each exposed asset the system names the
 * replacement, the clauses that oblige it, what it costs in bytes, and how hard the asset
 * will be to change — because the last of those is usually what decides the order of work.
 */
export function Migration() {
  return (
    <Section
      id="migration"
      index="07"
      eyebrow="Triage"
      title={<>A break year is not a plan. This is the other half.</>}
      standfirst={
        <>
          For every asset the engine names a concrete replacement, the standard clauses that
          require it, the size cost of adopting it, and an agility score for the system that
          has to adopt it. Two of the six assets in this estate get different answers, and the
          reason is in the rationale, not the key length.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {MIGRATION.map((m, i) => (
          <Reveal key={m.asset} delay={i * 0.08}>
            <div className="panel h-full rounded-2xl p-7">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-[12px] text-bone-dim">{m.from}</span>
                <span className="text-bone-faint">→</span>
                <span className="font-display text-xl text-viridis-300">{m.target}</span>
                <span className="rounded-full border border-viridis-300/30 px-2 py-[2px] text-[10px] uppercase tracking-[0.12em] text-viridis-300">
                  {m.status}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-bone-faint">{m.asset}</p>

              <p className="mt-4 text-sm leading-relaxed text-bone/65">{m.rationale}</p>

              <dl className="tabular mt-6 grid grid-cols-3 gap-4 border-y border-bone/10 py-4 text-center">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-bone-faint">
                    key
                  </dt>
                  <dd className="mt-1 font-mono text-base text-bone">{m.keyGrowth}×</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-bone-faint">
                    signature
                  </dt>
                  <dd className="mt-1 font-mono text-base text-bone">{m.sigGrowth}×</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-bone-faint">
                    agility
                  </dt>
                  <dd className="mt-1 font-mono text-base text-viridis-300">{m.agility}</dd>
                </div>
              </dl>

              <p className="mt-4 flex gap-2 text-[12px] leading-relaxed text-viridis-100/85">
                <span aria-hidden>▲</span>
                <span>{m.warning}</span>
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {m.citations.map((c) => (
                  <span
                    key={c}
                    className="rounded-md border border-bone/10 bg-bone/[0.04] px-2 py-1 font-mono text-[10px] text-bone/55"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {m.alternatives.length > 0 && (
                <div className="mt-5 border-t border-bone/10 pt-4">
                  {m.alternatives.map((a) => (
                    <p key={a.parameterSet} className="text-[12px] leading-relaxed text-bone/55">
                      <span className="font-mono text-bone/80">{a.parameterSet}</span> — {a.why}
                    </p>
                  ))}
                </div>
              )}

              <p className="mt-5 text-[12px] text-bone-faint">
                Estimated migration effort:{" "}
                <span className="font-mono text-bone/70">{m.migrationYears} years</span>
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <Reveal>
          <div>
            <h3 className="font-display text-xl">
              Why that trust anchor is the hard one
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/60">
              Agility {AGILITY.score} out of 100, {AGILITY.migrationYears} years of effort, on
              an asset whose computed exposure score is zero. Low exposure and low agility is
              the combination that gets deferred until it cannot be done in time — which is
              exactly the sequencing error a break year alone would cause.
            </p>
            <div className="mt-7 space-y-3">
              {AGILITY.dimensions.map((d, i) => (
                <div key={d.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] text-bone/75">{d.name}</span>
                    <span className="tabular font-mono text-[11px] text-bone-faint">
                      {d.score} · w{d.weight.toFixed(2)}
                    </span>
                  </div>
                  <GrowBar
                    className="mt-1.5"
                    pct={d.score}
                    colour={
                      d.score >= 70 ? "#5ec962" : d.score >= 40 ? "#fde725" : "#ff5a4e"
                    }
                    delay={i * 0.05}
                  />
                  <p className="mt-1 font-mono text-[10px] text-bone-faint">{d.evidence}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="relative">
          <div className="pointer-events-none h-[280px]">
            <LatticeScene />
          </div>
          <Reveal>
            <div className="mt-2">
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
                Where you migrate to
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-bone/60">
                The lattice above is the hard problem under ML-KEM and ML-DSA. The engine does
                not recommend &ldquo;post-quantum&rdquo;; it names a parameter set, cites the
                clause that requires it, and shows what it costs on the wire.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-7 rounded-2xl border border-viridis-500/25 bg-viridis-500/[0.05] p-6">
              <h4 className="text-[11px] uppercase tracking-[0.2em] text-viridis-300">
                Cheapest points to recover first
              </h4>
              <ul className="mt-4 space-y-3">
                {AGILITY.cheapest.map((c) => (
                  <li key={c.dimension} className="text-[13px] leading-relaxed text-bone/70">
                    <span className="font-mono text-viridis-100">
                      +{c.recoverable.toFixed(1)}
                    </span>{" "}
                    — {c.action}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-bone-faint">
                Ranked by points recoverable per dimension weight, so the list is an order of
                work rather than a list of complaints.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
