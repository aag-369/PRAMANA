"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { BlochScene } from "../three/lazy";

/**
 * The premise: the deadline is not the day the machine is built, it is the day the data
 * stops mattering — and for a lot of data that day is already behind the machine.
 */
export function Premise() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className="relative">
      <motion.div
        style={{ x }}
        className="pointer-events-none absolute right-[-4%] top-28 hidden h-[420px] w-[44%] lg:block"
      >
        <BlochScene />
      </motion.div>

      <Section
        id="premise"
        index="01"
        eyebrow="The premise"
        title={
          <>
            Encrypted traffic recorded today is decrypted{" "}
            <span className="text-viridis-300">on the attacker&rsquo;s schedule</span>, not yours.
          </>
        }
        standfirst={
          <>
            Harvest-now-decrypt-later needs no quantum computer to begin. It needs storage. The
            consequence is that a key&rsquo;s exposure depends on two dates the key itself never
            tells you: how long its plaintext stays sensitive, and when a machine capable of
            breaking it exists.
          </>
        }
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/[0.04] sm:grid-cols-3">
          {[
            {
              k: "X",
              t: "Migration time",
              d: "How long it takes you to replace the algorithm, across every system that uses it.",
            },
            {
              k: "Y",
              t: "Shelf life",
              d: "How long the plaintext must stay secret after it is captured. Set by the data, not by IT.",
            },
            {
              k: "Z",
              t: "Break year",
              d: "When a machine can run the attack. The only one of the three that is a physics question — and the one PRAMANA computes.",
            },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 0.08}>
              <div className="h-full bg-ink-soft/80 p-7">
                <div className="font-mono text-xs text-viridis-300">{c.k}</div>
                <div className="mt-3 font-display text-xl">{c.t}</div>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex items-start gap-4 rounded-xl border border-viridis-500/25 bg-viridis-500/[0.06] p-6">
            <span className="mt-0.5 whitespace-nowrap font-mono text-sm text-viridis-100">
              X + Y &gt; Z
            </span>
            <p className="text-sm leading-relaxed text-bone/70">
              Mosca&rsquo;s inequality. Every tool in this space quotes it; almost none of them
              compute <span className="font-mono text-viridis-100">Z</span>. PRAMANA resolves the
              inequality against a <span className="italic">distribution</span> over Z derived
              from circuit synthesis and hardware trajectories, and reports the probability that
              it holds — not a yes or a no.
            </p>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
