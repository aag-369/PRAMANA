# Changelog

All notable changes to PRAMANA are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

PRAMANA is pre-1.0: minor versions may contain breaking changes, and a change to a
*computed figure* is treated as a breaking change even when the API is unchanged, because
the number is the product.

## [Unreleased]

### Added

- **Showcase site** (`site/`) — a Next.js 15 page carrying the engine's real output, with
  four WebGL scenes drawn from objects the system reasons about and a scroll narrative in
  nine movements. Deployed at <https://pramana-sable.vercel.app>.
- **Repository governance** — Apache-2.0 `LICENSE` and `NOTICE` crediting every
  construction implemented; `CONTRIBUTING.md`; `SECURITY.md` documenting the design
  constraints that are security properties; `CODE_OF_CONDUCT.md`; `CITATION.cff`.
- `make site` and `make site-dev`.

### Changed

- **Relicensed from MIT to Apache-2.0.** The explicit patent grant matters for a project
  implementing published cryptanalytic constructions, and the `NOTICE` file it enables is
  how those constructions are credited. The project has a single copyright holder and no
  third-party contributions, so the change required no one else's consent. Code obtained
  under the previous MIT licence remains available on those terms.
- The reproduction count in the README is five papers, not four: Schrottenloher 2026 was
  added and its logical-qubit figure reproduces at ratio 0.995.

### Fixed

- **Scroll reveals could stick permanently.** The site's reveal animations were built on
  `whileInView`, which is IntersectionObserver-backed and therefore reports nothing when an
  element moves from below the viewport to above it between frames — which is exactly what
  the site's own anchor navigation does. Measured on the deployed page, 32 of 38 bars were
  left at `width: 0px` after a single large scroll, and an empty bar reads as a value of
  zero. Replaced with a rect-against-viewport check that cannot miss the case.
- **Two unearned claims corrected against the engine.** The prioritisation divergence is
  Kendall τ = 0.3223 over the six-asset estate, not the τ = 0 recorded earlier against a
  different certificate set. Finding 02 is now a controlled experiment — same asset, same
  seed, pipeline swapped — giving 807× fewer Toffolis for one year of break-year movement,
  rather than a remembered figure.
- `SECURITY.md` describes the scanning posture accurately: assessment is entirely offline
  and no scanning path exists, with `scan_allowlist` reserved for a feature that is not yet
  implemented.

## [0.1.0] — 2026-12-03

First complete build of the estimation engine.

### Added

- **`pramana-units`** — dimensional safety enforced by the compiler. Mixing logical and
  physical qubits, or code cycles and seconds, does not compile; proven by `compile_fail`
  doctests rather than asserted in prose.
- **`pramana-circuit`** — attack synthesis. Windowed modular exponentiation, QROM/QROAM
  table lookup, Gidney temporary-AND adders, residue arithmetic, and a split extended
  Euclidean inversion. Six pipelines: Gidney–Ekerå 2019, Gidney 2025, Roetteler 2017,
  Schrottenloher 2026, and Grover over symmetric primitives. Counts emerge from assembling
  gates, never from a formula.
- **`pramana-qec`** — six fault-tolerant architectures behind one trait: rotated surface
  code with lattice surgery, yoked surface codes, repetition cat codes, bivariate bicycle
  qLDPC with its parameters derived by GF(2) rank, neutral-atom transversal gates with
  correlated decoding, and Gidney 2025's three-region layout.
- **`pramana-hardware`** — capability trajectories fitted on *verified, delivered*
  logical-qubit demonstrations, with a schedule-slip prior derived from roadmap milestones
  that were announced and missed.
- **`pramana-risk`** — seeded Monte Carlo over improvement rates, slip and architecture
  choice; Mosca resolution against a distribution; exposure scoring with intervals.
- **`pramana-verify`** — the reproduction harness. Nine quantities across five papers,
  recomputed through the production path, including the keystone: RSA-2048 at
  9.26 × 10⁵ physical qubits and 4.02 days, inside both of Gidney 2025's published bounds.
- **`pramana-py`**, FastAPI backend, X.509 ingestion, agility scoring, standards-cited
  migration recommendations, and a React console.
- Law enforcement in CI: no published results in production code, determinism at the
  artefact level, typed units, and no silent fallbacks.

### Known divergences

Carried deliberately rather than tuned away; both are detailed in `docs/STATUS.md`.

- Roetteler's **absolute** Toffoli count reproduces at ratio 0.467. The leading coefficient
  (448) reproduces exactly and emerges from counting; the published absolute figure is a
  width-optimised Pareto point against our gate-optimised one. The harness reports the gap.
- Hardware trajectory extrapolation is the weakest part of the system — a fit over fewer
  than a dozen verified demonstrations. `docs/ASSUMPTIONS.md` §9 names it.

[Unreleased]: https://github.com/aag-369/PRAMANA/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/aag-369/PRAMANA/releases/tag/v0.1.0
