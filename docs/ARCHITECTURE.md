# Architecture

PRAMANA is one computation expressed as five layers, each of which must be able to fail
loudly rather than return a plausible number. This document explains the shape and, more
importantly, *why the boundaries are where they are*.

## The chain

```
   asset                  circuit                fault tolerance
┌───────────┐          ┌───────────┐            ┌───────────────┐
│ X.509     │          │ synthesis │            │ code distance │
│ JWK       │─────────▶│ windowed  │───────────▶│ distillation  │────┐
│ CBOM      │  algo +  │ modexp /  │  Toffoli,  │ or cultivation│    │
│ SSH key   │  params  │ ECDLP     │  logical   │ routing,      │    │
└───────────┘          └───────────┘  qubits    │ factories     │    │
                                                └───────────────┘    │
                                                                     ▼
   break year                   risk                        physical qubits,
┌──────────────────┐     ┌────────────────────┐             code cycles
│ p05 / p50 / p95  │◀────│ Monte Carlo over   │◀────────────────┐
│ P(exposed)       │     │ improvement rates, │                 │
│ Mosca resolution │     │ slip, architecture │      ┌──────────────────────┐
└──────────────────┘     └────────────────────┘      │ hardware trajectory  │
                                                     │ fitted on verified   │
                                                     │ logical-qubit demos  │
                                                     │ + schedule-slip prior│
                                                     └──────────────────────┘
```

Each arrow is a typed boundary. Nothing crosses it that has not been computed on the left.

## Crates

| Crate | Responsibility | Why it is separate |
|---|---|---|
| `pramana-units` | Typed quantities: logical vs physical qubits, Toffoli vs T, code cycles vs seconds | So that conflating them is a compile error rather than a review comment. `compile_fail` doctests prove it. |
| `pramana-circuit` | Attack synthesis: adders, QROM/QROAM lookup, modular exponentiation, point addition, split extended Euclid | The gate count has to *emerge* from assembling gates. A crate that could also read a published count would make that unverifiable. |
| `pramana-qec` | Six fault-tolerant architectures behind one `QecArchitecture` trait | Adding a seventh must touch nothing else. If it does, the trait is wrong. |
| `pramana-hardware` | Capability trajectories and the schedule-slip prior | Extrapolation is the weakest link; isolating it means its uncertainty cannot leak into the parts that are checkable. |
| `pramana-risk` | Seeded Monte Carlo, Mosca resolution, exposure scoring | Uncertainty is produced in exactly one place, so it cannot be quietly dropped elsewhere. |
| `pramana-verify` | The reproduction harness | **The only crate permitted to read published figures.** CI enforces this. |
| `pramana-py` | PyO3 bindings | Deliberately thin. Business logic here would be invisible to the Rust test suite. |

## Why the verification crate is a boundary, not a test

The usual arrangement puts reproduction checks in `#[cfg(test)]` beside the code they check.
That was rejected here for a specific reason: a published figure living next to the
estimation path is a figure that can be reached from it, and the single most damaging
failure this system has is "returns a published number that looks computed".

So published figures live in `verification/golden/*.toml`, `pramana-verify` is the only
consumer, and `scripts/check_laws.py` greps production code for them in CI. The first time
that check ran it found nineteen violations.

The harness runs the published problems through **the same code path that serves a live
assessment** — not a parallel implementation that happens to agree.

## Service layers

```
site/        Next.js 15 static page — the public explanation, real output, no API calls
frontend/    React + Vite console — interactive assessment against a running backend
backend/     FastAPI + SQLAlchemy — ingestion, persistence, recommendations, figures
crates/      the engine; everything above is a presentation of what it computes
```

The backend holds no estimation logic. It parses assets, calls the core through
`pramana-py`, stores results, and renders them. If a number can be traced to Python, that is
a bug.

## Data and evidence directories

| Path | Contents | Committed? |
|---|---|---|
| `data/roadmaps/` | Verified demonstrations, announced targets, delivery history | Yes — inputs to the trajectory fit |
| `data/improvement_series.toml` | Algorithmic improvement observations per problem family | Yes |
| `verification/golden/` | Published figures, by paper | Yes — the only legal home for them |
| `verification/reports/report.md` | The latest harness output | Yes — it is the evidence |
| `verification/reports/report.json` | Machine form of the same | No — regenerated every run |
| `build/` | Compiled extension and regenerated figures | No — reproducible by one command |

## Determinism

Law 5. The same manifest must reproduce byte-identical output, and `make determinism`
checks it at the artefact level rather than by unit test, because a unit test can pass while
an assembled report still differs. Monte Carlo is seeded; the seed is reported in the
provenance block of every assessment.

## Extending it

Adding a construction, an architecture or an assumption is described in
[`CONTRIBUTING.md`](../CONTRIBUTING.md). The short version: implement it, declare the
published figures in `verification/golden/`, and let the harness tell you how close you are
— then keep the gap and diagnose it rather than tuning a constant until it disappears.
