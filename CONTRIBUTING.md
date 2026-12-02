# Contributing to PRAMANA

Thank you for considering it. This document is short on ceremony and long on the two or
three rules that actually matter here, because PRAMANA is a measuring instrument and an
instrument that quietly stops measuring is worse than one that is obviously broken.

## The prime directive

**PRAMANA computes; it does not look up.**

Every number reported to a user must be traceable to a computation performed on that user's
own asset. Published figures from papers live in exactly one place — `verification/golden/`
— and are read by exactly one consumer, the verification harness in `crates/pramana-verify`.

CI greps production code for published constants and fails the build on a hit. It found
nineteen violations the first time it ran, all of them written by someone who thought they
were being helpful. If your change needs a published number in the estimation path, the
change is wrong; find the construction that produces it.

## The laws

These are checked mechanically where that is possible. `make laws` runs the checker.

| Law | Rule | How it is enforced |
|---|---|---|
| 1 | No lookup tables of results | `scripts/check_laws.py`, run in CI |
| 2 | Every reported number is computed | provenance chain on every exposure record |
| 3 | Uncertainty is structural | a point estimate without an interval is a bug |
| 5 | Determinism | `make determinism`: same manifest, byte-identical output |
| 6 | Units are typed | the compiler; `compile_fail` doctests in `pramana-units` |
| 9 | No silent fallbacks | an unparseable asset is `INDETERMINATE`, never defaulted |

Law 6 is worth a sentence of its own. Mixing logical and physical qubits, or code cycles
and seconds, is the most common error class in published resource estimates. In this
codebase it does not compile. Do not add a conversion that launders one into the other.

## Getting set up

```bash
make bootstrap     # provision the pinned Rust toolchain (1.75)
make test          # Rust test suite
make backend-test  # Python tests over the API
make ci            # everything CI runs, locally
```

Node 20 or newer for `frontend/` and `site/`. Python 3.11 for the backend.

## Before you open a pull request

```bash
make fmt        # rustfmt
make clippy     # clippy with -D warnings; CI does not accept warnings
make ci         # laws, tests, verification, determinism, backend
```

A pull request that changes estimation behaviour must say what happened to the
reproduction report. `make verify` writes `verification/reports/report.md`; if your change
moves a ratio, commit the new report and explain the movement in the pull request body.
Moving a ratio *towards* a published figure is a result. Moving one away from it without
explanation is a regression, and CI will treat it as one.

## Commit messages

Conventional Commits, because the changelog is generated from them:

```
feat(circuit): add Litinski 2023 ECDLP pipeline
fix(qec): charge the real AND count for QROM uncompute
docs(assumptions): classify the improvement-rate prior as calibrated
perf(risk): binary search the earliest feasible year
```

Scopes follow the crate or directory: `units`, `circuit`, `qec`, `hardware`, `risk`,
`verify`, `py`, `backend`, `frontend`, `site`, `docs`, `ci`.

## What a good contribution looks like

**Adding a construction.** Implement it as a pipeline in `crates/pramana-circuit`, with the
paper cited at the point of implementation. Add a golden file in `verification/golden/`
declaring the published figures. Let the harness tell you how close you are — and if it is
not close, keep the failure and diagnose it rather than tuning a constant until it passes.
There is already one deliberate failure in the report (Roetteler's absolute Toffoli count,
ratio 0.467) precisely because a harness that only shows passes is not evidence.

**Adding a fault-tolerant architecture.** Implement `QecArchitecture` in
`crates/pramana-qec`. If adding it requires touching anything outside that crate, the trait
is wrong and we should fix the trait instead.

**Adding an assumption.** Every assumption goes in `docs/ASSUMPTIONS.md`, classified as
*derived*, *sourced*, *calibrated* or *judgement*, with its source. §9 names the weakest
assumptions in the system deliberately. If your change makes something weaker, say so there.

**Changing the site.** `site/src/data/pramana.ts` holds only real output from a run of the
engine. If you add a figure to the site, add the command that regenerates it to the comment
above it. Hand-written illustrative numbers do not belong on that page any more than in the
estimation path.

## Reporting things

- A bug in the code: the bug report form.
- A number you believe is wrong: the **reproduction divergence** form. Bring the
  construction, the published figure and the command you ran.
- A security issue: **not** a public issue. See [SECURITY.md](SECURITY.md).

## Code of conduct

Participation is governed by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Licensing of contributions

Contributions are accepted under the [Apache License 2.0](LICENSE), the licence of the
project. By submitting a pull request you confirm you have the right to license your
contribution on those terms. There is no separate CLA.
