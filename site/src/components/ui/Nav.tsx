"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "premise", label: "Premise" },
  { id: "gap", label: "Gap" },
  { id: "chain", label: "Mechanism" },
  { id: "proof", label: "Proof" },
  { id: "findings", label: "Findings" },
  { id: "exposure", label: "Output" },
  { id: "migration", label: "Triage" },
  { id: "system", label: "System" },
];

/**
 * A reading-position bar and section rail.
 *
 * The active section is tracked with an IntersectionObserver rather than by measuring scroll
 * offsets, so it stays correct when a section's height changes with the viewport.
 */
export function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });
  const [active, setActive] = useState<string>("");
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6, 1] },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    const onScroll = () => setLifted(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-viridis-700 via-viridis-500 to-viridis-100"
      />

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          lifted ? "border-b border-bone/10 bg-ink/80 backdrop-blur-xl" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-4 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="font-display text-base text-viridis-500">प्रमाण</span>
            <span className="font-display text-[13px] tracking-[0.14em] text-bone/80">
              PRAMANA
            </span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                  active === l.id
                    ? "bg-bone/10 text-bone"
                    : "text-bone-dim hover:text-bone/90"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#honesty"
            className="rounded-full border border-bone/15 px-4 py-1.5 text-[12px] text-bone/80 transition hover:border-viridis-300/50 hover:text-bone"
          >
            Limits
          </a>
        </div>
      </header>
    </>
  );
}
