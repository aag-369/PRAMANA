"use client";

import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";

/**
 * The gap: two mature tool categories exist, and neither one touches the other.
 */
export function Gap() {
  return (
    <Section
      id="gap"
      index="02"
      eyebrow="The gap"
      title={
        <>
          Two mature toolchains exist. Nothing joins them.
        </>
      }
      standfirst={
        <>
          Quantum resource estimators cost circuits but never see a certificate. Discovery
          scanners inventory certificates but never cost a circuit. The question an organisation
          actually has — <span className="italic">when does this key break</span> — falls exactly
          between them.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
        <Reveal>
          <div className="panel h-full rounded-2xl p-7">
            <div className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
              Category A
            </div>
            <h3 className="mt-3 font-display text-xl">Quantum resource estimators</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/60">
              Azure QRE, Qualtran, Bench-Q. They will tell you a 2048-bit factoring circuit needs
              a given number of physical qubits for a given error rate.
            </p>
            <p className="mt-5 border-t border-bone/10 pt-5 text-sm leading-relaxed text-alarm/80">
              They have no idea what you deployed. You hand them a bit-length, by hand.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full items-center justify-center py-4 lg:px-2">
            <div className="flex flex-col items-center gap-3">
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-alarm/60 to-transparent lg:h-28 lg:w-px lg:bg-gradient-to-b" />
              <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.24em] text-alarm/70">
                no bridge
              </span>
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-alarm/60 to-transparent lg:h-28 lg:w-px lg:bg-gradient-to-b" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="panel h-full rounded-2xl p-7">
            <div className="text-[11px] uppercase tracking-[0.2em] text-bone-faint">
              Category B
            </div>
            <h3 className="mt-3 font-display text-xl">Cryptographic discovery</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/60">
              CBOM generators, TLS inventory scanners, certificate managers. They will tell you
              every RSA-2048 certificate in your estate.
            </p>
            <p className="mt-5 border-t border-bone/10 pt-5 text-sm leading-relaxed text-alarm/80">
              Then they sort by a hardcoded severity label. &ldquo;RSA-2048 — high.&rdquo; High
              until when?
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <p className="text-balance mx-auto mt-14 max-w-2xl text-center font-display text-[clamp(1.2rem,2.4vw,1.65rem)] leading-snug text-bone/85">
          PRAMANA is the bridge, and it is the hard direction of the bridge: an
          <span className="text-viridis-300"> asset </span>
          becomes a
          <span className="text-viridis-300"> circuit </span>
          becomes a
          <span className="text-viridis-300"> machine </span>
          becomes a
          <span className="text-viridis-300"> year</span>.
        </p>
      </Reveal>
    </Section>
  );
}
