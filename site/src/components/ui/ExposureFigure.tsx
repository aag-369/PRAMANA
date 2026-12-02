"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useRevealed } from "./useRevealed";
import { EXPOSURE } from "@/data/pramana";

/**
 * The exposure timeline, redrawn for the web.
 *
 * The system emits a publication version of this figure as standalone SVG (`make figure`) —
 * white paper stock, a full Monte Carlo density ridge per asset, greyscale-safe. This is the
 * same output plotted as percentile bands instead: it scales with the viewport, carries the
 * site's palette, and is readable by a screen reader through the table that follows it.
 *
 * Three things are drawn deliberately rather than left to be inferred:
 *   - the band is p05–p95, so the width *is* the uncertainty;
 *   - the diamond is that asset's own migration deadline, not a shared Q-Day;
 *   - the hatched span is the overlap, which is the finding — a deadline later than the
 *     distribution's early tail means the key is breakable before it is replaced.
 *
 * The milestone rules are the regulatory dates the same figure marks: the CNSA 2.0
 * procurement gate, and NIST IR 8547 deprecation and disallowance.
 */

const FIRST = 2025;
const LAST = 2060;
const MILESTONES: [number, string][] = [
  [2027, "CNSA 2.0 gate"],
  [2030, "IR 8547 deprecated"],
  [2035, "IR 8547 disallowed"],
];

const W = 1000;
const LEFT = 232;
const RIGHT = 44;
const TOP = 58;
const ROW_H = 46;
const PLOT_W = W - LEFT - RIGHT;
const H = TOP + EXPOSURE.length * ROW_H + 52;

const x = (year: number) => LEFT + ((year - FIRST) / (LAST - FIRST)) * PLOT_W;

/**
 * One colour scale, shared with the table below.
 *
 * The same quantity shown two ways on one page has to be the same colour in both, so this
 * ramp is the single definition of it. Alarm red is therefore spent on the score and not on
 * the overlap marker, which uses a hatch instead.
 */
export function scoreColour(score: number) {
  if (score >= 80) return "#ff5a4e";
  if (score >= 40) return "#fde725";
  if (score >= 5) return "#5ec962";
  return "#21918c";
}

export function ExposureFigure() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const revealed = useRevealed(ref);
  const grown = reduced || revealed;

  return (
    <figure
      ref={ref}
      className="overflow-hidden rounded-2xl border border-bone/10 bg-ink-soft/70 p-4 sm:p-6"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full"
        role="img"
        aria-label="Computed break-year distributions per asset, with each asset's migration deadline marked. Full values are given in the table below."
      >
        <defs>
          <pattern
            id="overlap-hatch"
            width={6}
            height={6}
            patternTransform="rotate(45)"
            patternUnits="userSpaceOnUse"
          >
            <line x1={0} y1={0} x2={0} y2={6} stroke="rgba(232,236,244,0.22)" strokeWidth={1.4} />
          </pattern>
        </defs>

        {/* Decade grid and axis labels */}
        {Array.from({ length: (LAST - FIRST) / 5 + 1 }, (_, i) => FIRST + i * 5).map((yr) => (
          <g key={yr}>
            <line
              x1={x(yr)}
              x2={x(yr)}
              y1={TOP - 14}
              y2={TOP + EXPOSURE.length * ROW_H - 4}
              stroke="rgba(232,236,244,0.08)"
              strokeWidth={1}
            />
            <text
              x={x(yr)}
              y={TOP + EXPOSURE.length * ROW_H + 16}
              fill="#5b6478"
              fontSize={11}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
            >
              {yr}
            </text>
          </g>
        ))}

        {/* Regulatory milestones */}
        {MILESTONES.map(([yr, label], i) => (
          <g key={yr}>
            <line
              x1={x(yr)}
              x2={x(yr)}
              y1={TOP - 32}
              y2={TOP + EXPOSURE.length * ROW_H - 4}
              stroke="rgba(94,201,98,0.3)"
              strokeWidth={1}
              strokeDasharray="3 4"
            />
            <text
              x={x(yr) + 5}
              y={TOP - 36 + (i % 2) * 14}
              fill="rgba(94,201,98,0.75)"
              fontSize={10}
              fontFamily="var(--font-mono)"
            >
              {label}
            </text>
          </g>
        ))}

        {EXPOSURE.map((e, i) => {
          const yTop = TOP + i * ROW_H;
          const cy = yTop + ROW_H / 2 - 6;
          const x0 = x(e.p05);
          const x1 = x(e.p95);
          const xm = x(e.p50);
          const xd = x(e.deadline);
          const colour = scoreColour(e.score);
          const exposed = e.deadline > e.p05;

          return (
            <g key={e.asset}>
              {/* Asset label */}
              <text
                x={LEFT - 16}
                y={cy + 1}
                fill="#e8e9ee"
                fontSize={13}
                textAnchor="end"
                fontFamily="var(--font-mono)"
              >
                {e.asset}
              </text>
              <text
                x={LEFT - 16}
                y={cy + 15}
                fill="#5b6478"
                fontSize={10}
                textAnchor="end"
                fontFamily="var(--font-mono)"
              >
                {e.algo}
              </text>

              {/* Overlap — the part of the distribution that precedes the deadline */}
              {exposed && (
                <rect
                  x={x0}
                  y={cy - 15}
                  width={Math.max(0, Math.min(xd, x1) - x0)}
                  height={30}
                  fill="url(#overlap-hatch)"
                  stroke="rgba(232,236,244,0.28)"
                  strokeWidth={1}
                  rx={3}
                />
              )}

              {/* p05–p95 band */}
              <motion.rect
                y={cy - 7}
                height={14}
                rx={7}
                fill={colour}
                fillOpacity={0.5}
                initial={{ x: xm, width: 0 }}
                animate={grown ? { x: x0, width: x1 - x0 } : { x: xm, width: 0 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.8, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }
                }
              />

              {/* Median */}
              <line
                x1={xm}
                x2={xm}
                y1={cy - 11}
                y2={cy + 11}
                stroke={colour}
                strokeWidth={2.5}
                strokeLinecap="round"
              />

              {/* Deadline diamond */}
              <g transform={`translate(${xd} ${cy}) rotate(45)`}>
                <rect
                  x={-5}
                  y={-5}
                  width={10}
                  height={10}
                  fill="#070910"
                  stroke="#e8e9ee"
                  strokeWidth={1.8}
                />
              </g>

              {/* Score */}
              <text
                x={W - RIGHT + 8}
                y={cy + 4}
                fill={colour}
                fontSize={12}
                textAnchor="end"
                fontFamily="var(--font-mono)"
              >
                {e.score.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/*
          The legend sits under the axis, not above it. Above, it shared a band with the
          regulatory milestone labels and the two collided at common widths.
        */}
        <g
          transform={`translate(${LEFT} ${H - 10})`}
          fontFamily="var(--font-mono)"
          fontSize={10}
        >
          <rect x={0} y={-7} width={26} height={11} rx={5.5} fill="#21918c" fillOpacity={0.5} />
          <text x={32} y={2} fill="#9aa1b4">
            p05–p95 break year
          </text>
          <g transform="translate(168 -1) rotate(45)">
            <rect x={-4} y={-4} width={8} height={8} fill="#070910" stroke="#e8e9ee" strokeWidth={1.6} />
          </g>
          <text x={182} y={2} fill="#9aa1b4">
            migration deadline
          </text>
          <rect x={312} y={-7} width={22} height={11} fill="url(#overlap-hatch)" stroke="rgba(232,236,244,0.28)" />
          <text x={342} y={2} fill="#9aa1b4">
            exposed window
          </text>
        </g>
      </svg>
    </figure>
  );
}
