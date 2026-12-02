# PRAMANA — showcase site

The public face of the estimation engine: a single scrolling page that makes the project's
argument in order, and carries its real output rather than a description of it.

**Live:** <https://pramana-sable.vercel.app> ·
[repository root](../README.md) · [deployment](../docs/DEPLOYMENT.md)

## What is on the page

Nine movements, numbered so a reader who lands mid-scroll can see where they are:

1. **Premise** — harvest-now-decrypt-later, and the three terms of Mosca's inequality.
2. **Gap** — resource estimators and discovery scanners, and the question that falls between.
3. **Mechanism** — asset → circuit → fault tolerance → trajectory → break year, plus the
   end-to-end table from `make exposure`.
4. **Proof** — the reproduction table from `make verify`: five papers, nine quantities, one
   deliberate failure kept red with its diagnosis.
5. **Findings** — the 101× architecture spread, the controlled ECDLP experiment (807× fewer
   Toffolis, one year of movement), the 1,144× descent.
6. **Output** — Figure 1 redrawn for the web, the per-asset table, and the divergence against
   ranking by criticality alone.
7. **Triage** — the recommendations, their standard clauses, their size cost, and the agility
   breakdown for the hardest asset in the estate.
8. **System** — six fault-tolerant architectures, seven crates, the laws CI enforces.
9. **Limits** — what the system cannot tell you, before the summary rather than after it.

## Where the numbers come from

`src/data/pramana.ts` is the single data module, and every figure in it is output from a run
of the engine — `make verify`, `make spread`, `make ecdlp-descent`, `make exposure`, and the
assessment behind `make figure`. Nothing on the page is a hand-written illustration of a
result. Regenerating any block is one command in the repository root.

## 3D

Four scenes, each one an object the system actually reasons about rather than decoration:

- **Surface code** (hero) — a spacetime lattice, depth being rounds of syndrome extraction,
  so the volume on screen is the qubit-rounds the estimator reports.
- **Bloch spheres** (premise) — the logical layer, before any question of encoding.
- **Elliptic curve** (mechanism) — `y² = x³ + ax + b` with points walking it; the ECDLP target.
- **Lattice** (triage) — the short-vector problem under ML-KEM and ML-DSA; the destination.

All four sit behind `dynamic(..., { ssr: false })` in `src/components/three/lazy.tsx`: React
Three Fiber builds its reconciler at module-evaluation time and there is no WebGL context on
the server. They are skipped entirely under `prefers-reduced-motion`.

## Animation, and why it is built defensively

Two failures on this page came from the same mistake — making invisibility the resting
state of an animation that might not run — so both are now built so that the worst case is
"appears without animating".

**Scroll reveals.** `useRevealed` drives every reveal instead of Framer's `whileInView`.
IntersectionObserver only reports intersections it observes between frames, so an
anchor-link jump — which this page's own nav performs — can move an element from below the
viewport to above it without one. Measured on the deployed page, that left 32 of 38 bars at
`width: 0px`, and an empty bar reads as a value of zero. Comparing the element's rect
against the viewport on each scroll cannot miss the case.

**The hero.** Its entrance is CSS (`.rise`), not Framer. The title, standfirst and
statistics were once left at the server-rendered `opacity:0` after hydration — a lattice
with no words on it. A CSS animation with `fill-mode: both` lands on its final keyframe
regardless of what JavaScript does.

**No script at all.** A `<noscript>` rule pins revealed blocks visible, so the page degrades
to unanimated rather than blank.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Node 20 or newer. Dependencies are pinned exactly, with `overrides` for the transitive
packages (`motion-dom`, `motion-utils`, `react`, `three`) whose carets would otherwise drift
into incompatible majors.

## Deployment

Vercel, framework preset `nextjs`, project `pramana`. The page is fully static (`○ Static` in
the build output); there is no server component doing work at request time.
