## What this changes

<!-- One paragraph. What question does the system answer differently afterwards? -->

## Why

<!-- Link the issue, or cite the paper. -->

## Effect on computed figures

<!--
Delete this section only if the change cannot touch estimation — docs, CI, site copy.

Otherwise: run `make verify` and say what happened to the reproduction report.
A ratio moving towards a published figure is a result; one moving away without an
explanation is a regression.
-->

| Target | Quantity | Ratio before | Ratio after |
|---|---|---|---|
|  |  |  |  |

- [ ] `verification/reports/report.md` is committed with this change.

## Checklist

- [ ] `make ci` passes locally (laws, tests, verification, determinism, backend).
- [ ] `cargo fmt --all` and `cargo clippy -- -D warnings` are clean.
- [ ] No published figure has entered production code (Law 1 — CI greps for this).
- [ ] Units are typed; no conversion launders logical into physical qubits (Law 6).
- [ ] Any new uncertainty is reported as an interval, not a point (Law 3).
- [ ] New assumptions are recorded in `docs/ASSUMPTIONS.md` with their classification.
- [ ] Any figure added to `site/` is real output, with the command that regenerates it.
- [ ] Commit messages follow Conventional Commits.
