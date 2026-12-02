<div align="center">

# प्रमाण &nbsp;·&nbsp; PRAMANA

**Cryptographic Resource Estimation & Migration Triage Engine**

*pramāṇa — "means of valid knowledge; proof"*

### The year your keys break is not a press release. It is a calculation.

[![CI](https://github.com/aag-369/PRAMANA/actions/workflows/ci.yml/badge.svg)](https://github.com/aag-369/PRAMANA/actions/workflows/ci.yml)
[![Licence: Apache 2.0](https://img.shields.io/badge/licence-Apache--2.0-3b528b.svg)](LICENSE)
[![Rust 1.75](https://img.shields.io/badge/rust-1.75-21918c.svg)](rust-toolchain.toml)
[![Papers reproduced: 5](https://img.shields.io/badge/papers%20reproduced-5-5ec962.svg)](verification/reports/report.md)
[![Tests: 267](https://img.shields.io/badge/tests-267-5ec962.svg)](#verifying-it-yourself)

**[Live site](https://pramana-sable.vercel.app)** · [Architecture](docs/ARCHITECTURE.md) ·
[Assumptions](docs/ASSUMPTIONS.md) · [Research notes](docs/RESEARCH.md) ·
[Build status](docs/STATUS.md) · [Security](SECURITY.md)

<a href="https://pramana-sable.vercel.app">
  <img src="docs/images/site-hero.jpg" alt="The PRAMANA site: a surface-code spacetime lattice behind the project's claim" width="860">
</a>

</div>

---

## What this is

Ask any organisation when its RSA-2048 certificates stop being safe and you will get a year
someone read in a press release. PRAMANA computes it instead.

For each cryptographic asset — a certificate, a public key, a CBOM entry — it **synthesises
the attack circuit**, **costs that circuit's error correction** under six fault-tolerant
architectures, **fits hardware capability** on verified logical-qubit demonstrations with a
schedule-slip prior, and resolves **Mosca's inequality against a distribution** over the
break year rather than a single assumed Q-Day.

The output is not a severity label. It is a probability, with an interval, traceable back to
the gates it came from.

## The gap this fills

Two mature toolchains exist and neither touches the other:

| | Quantum resource estimators | Cryptographic discovery |
|---|---|---|
| Examples | Azure QRE, Qualtran, Bench-Q | CBOM generators, TLS scanners |
| They know | what a 2048-bit factoring circuit costs | every RSA-2048 certificate you own |
| They don't know | what you actually deployed | what breaking it would cost |
| So they output | a figure you must apply by hand | `rsa-2048 → high`. High until when? |

PRAMANA is the bridge, in the hard direction: **asset → circuit → machine → year.**

## Why you should believe it

An estimator is only as good as its evidence. PRAMANA's evidence is that it reproduces other
people's published figures **through the same code path that serves a live assessment** —
not a parallel implementation that happens to agree.

```
$ make verify
```

| Target | Problem | Quantity | PRAMANA | Published | Ratio | |
|---|---|---|---|---|---|---|
| Gidney–Ekerå 2019 | RSA-2048 | logical qubits | 6,183 | 6,189 | 0.999 | pass |
| Gidney–Ekerå 2019 | RSA-2048 | Toffoli count | 2.643e9 | 2.624e9 | 1.007 | pass |
| Gidney–Ekerå 2019 | RSA-2048 | physical qubits | 2.420e7 | 2.000e7 | 1.210 | pass |
| **Gidney 2025** | RSA-2048 | **physical qubits** | **9.263e5** | **< 1.0e6** | 0.926 | **keystone** |
| **Gidney 2025** | RSA-2048 | **wall clock** | **4.02 days** | **< 7 days** | 0.574 | **keystone** |
| Roetteler et al. 2017 | P-256 | logical qubits | 2,330 | 2,330 | 1.000 | pass |
| Roetteler et al. 2017 | P-256 | leading coefficient | 448.0 | 448 | 1.000 | pass |
| Gouzien et al. 2023 | P-256 (cat) | physical qubits | 1.178e5 | 1.261e5 | 0.934 | pass |
| Schrottenloher 2026 | secp256k1 | logical qubits | 1,454 | 1,462 | 0.995 | pass |
| Roetteler et al. 2017 | P-256 | absolute Toffoli | 6.013e10 | 1.287e11 | 0.467 | **diagnosed** |

<div align="center">
  <img src="docs/images/site-reproduction.jpg" alt="The reproduction table on the site, showing nine quantities across five papers with their ratios" width="860">
</div>

The keystone is the hardest result in the field to reproduce: RSA-2048 in under a million
noisy qubits and under a week. It needs residue arithmetic, magic-state cultivation, yoked
cold storage and a three-region layout costed together. PRAMANA lands inside both bounds,
from synthesis.

**The last row fails on purpose and stays red.** Roetteler's leading coefficient reproduces
exactly — 448, and it emerges from counting rather than being asserted — but the absolute
count does not, because the published figure is a width-optimised Pareto point against our
gate-optimised one. A two-term `a·n³ + b·n²` fit localises the gap to the sub-leading term.
It remains in the report, diagnosed, because *a harness that only shows passes is not
evidence.*

## Three findings that need the whole chain

**The architecture you assume moves the answer by 101×.** Identical circuits, identical
physical error rate, five implemented architectures. Only about 21% of the spread is
structural; the rest is a modelling choice most reports never state.

**Elliptic-curve exposure is space-bound, not time-bound.** A controlled experiment — same
P-256 asset, same trajectory, same seed, only the pipeline swapped — cuts total Toffoli by
**807×** and moves the median break year by **one year** (2042 → 2041). What binds is the
1.6× reduction in logical qubits. Watch qubit counts, not gate-count records.

**Computing the order changes the order.** On a six-asset estate, ranking by computed
exposure against ranking by criticality alone gives Kendall **τ = 0.3223**. Three identical
RSA-2048 certificates score **64.01**, **11.46** and **0.05** — same key length, same
circuit, same break-year distribution, different deadlines.

<div align="center">
  <img src="docs/images/site-exposure.jpg" alt="Per-asset break-year intervals with migration deadlines and the exposed window hatched" width="860">
  <br>
  <sub>Each band is that asset's computed break-year interval; the diamond is its own
  migration deadline; the hatched span is the window in which the key is breakable but not
  yet replaced.</sub>
</div>

## Quick start

```bash
make bootstrap     # provision the pinned Rust toolchain (1.75)
make test          # 249 Rust tests
make backend-test  # 18 Python tests over the API
make verify        # reproduce published figures from 5 papers
make exposure      # full chain: asset → circuit → QEC → trajectory → exposure score
make ci            # everything CI runs, locally
```

Then any of:

```bash
make serve         # the API on :8000, OpenAPI docs at /docs
make frontend      # build the React console
make site          # build the showcase site
make figure        # regenerate the paper figure, deterministically
make determinism   # Law 5: identical manifests reproduce byte-identical results
```

Requirements: Rust 1.75 (pinned), Python 3.11, Node 20+.

## Repository map

```
crates/                 the engine
  pramana-units/        typed quantities — mixing them is a compile error
  pramana-circuit/      attack synthesis: modexp, QROM, point addition, split Euclid
  pramana-qec/          six fault-tolerant architectures behind one trait
  pramana-hardware/     capability trajectories + schedule-slip prior
  pramana-risk/         seeded Monte Carlo, Mosca resolution, exposure scoring
  pramana-verify/       the reproduction harness — the ONLY crate that may read
                        published figures
  pramana-py/           thin PyO3 bindings

backend/                FastAPI: ingestion, persistence, recommendations, figures
frontend/               React + Vite console over a running backend
site/                   Next.js showcase page — real output, 3D, scroll narrative

data/                   trajectory inputs and improvement series
verification/golden/    published figures, by paper — their only legal home
verification/reports/   the harness output; report.md is committed as evidence
docs/                   architecture, assumptions, research notes, deployment, status
scripts/                law checker and determinism harness
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for why the boundaries are where they are.

## The laws

PRAMANA computes; it does not look up. These are enforced mechanically where that is
possible — `make laws` runs the checker, and CI runs it on every push.

| Law | Rule |
|---|---|
| 1 | **No lookup tables of results.** Published figures live only in `verification/golden/`. CI greps production code and fails on a hit — it found nineteen violations the first time it ran. |
| 2 | **Every reported number is computed**, carrying its provenance chain: circuit → resources → architecture → trajectory → year. |
| 3 | **Uncertainty is structural.** A point estimate without an interval is a bug. |
| 5 | **Determinism.** Same manifest, byte-identical output, checked at the artefact level. |
| 6 | **Units are typed**, enforced by the compiler rather than by convention. |
| 9 | **No silent fallbacks.** An unparseable asset is `INDETERMINATE`, never a plausible default. |

Law 6 in practice — none of these compile:

```rust
let _ = LogicalQubits::new(10) + PhysicalQubits::new(10);
let _ = ToffoliCount::new(4) + TCount::new(4);
let _ = CodeCycles::new(1000) + Seconds::new(1.0);
```

Conflating logical with physical qubits, or code cycles with seconds, is the most common
error class in published resource estimates. Here it cannot be written.

## Verifying it yourself

Nothing in this README asks to be taken on trust:

| Claim | Command |
|---|---|
| Five papers reproduce | `make verify` → `verification/reports/report.md` |
| 249 Rust + 18 Python tests pass | `make test && make backend-test` |
| Results are deterministic | `make determinism` |
| No published figure reaches production code | `make laws` |
| The 101× architecture spread | `make spread` |
| The elliptic-curve descent | `make ecdlp-descent` |
| The per-asset causal chain | `make exposure` |
| Figure 1 | `make figure` |

## What this does not tell you

Stated before the summary, because a tool whose argument is *stop asserting things you have
not computed* cannot end on an unqualified claim.

- **The hardware trajectory is the weak link.** Circuit synthesis and QEC costing are
  checkable against published work. Extrapolation is not — it is a fit over fewer than a
  dozen verified logical-qubit demonstrations. Every assumption is classified in
  [`docs/ASSUMPTIONS.md`](docs/ASSUMPTIONS.md) as *derived*, *sourced*, *calibrated* or
  *judgement*, and §9 names the weakest deliberately.
- **No cryptanalytic surprise is modelled.** The improvement-rate prior covers the pace of
  known refinements, not a discontinuity.
- **It refuses rather than guesses.** Private key material is rejected before parsing, not
  after. Assessment is entirely offline — no code path opens a socket to inspect a host's
  cryptography. An unidentifiable asset returns `INDETERMINATE`.

## Standards

PRAMANA implements the engine NIST CSWP 39 describes: a cryptographic policy-informed risk
assessment engine that analyses an inventory and recommends mitigations by policy and risk.
Recommendations cite NIST IR 8547, FIPS 203/204/205, NIST SP 800-208 and CNSA 2.0 clauses.
It is not endorsed by, and carries no validation from, NIST or the NSA.

## Contributing

[`CONTRIBUTING.md`](CONTRIBUTING.md) covers the rules that matter. The most valuable issue
you can open is a **reproduction divergence**: a figure PRAMANA computes that disagrees with
a published one, with the construction and the command. A divergence is a result until it is
explained.

## Licence

[Apache License 2.0](LICENSE). The explicit patent grant is deliberate for a project
implementing published cryptanalytic constructions. Attribution for the scientific work this
software implements is in [NOTICE](NOTICE); none of those authors are affiliated with this
project, and any error in the implementation is the implementer's.
