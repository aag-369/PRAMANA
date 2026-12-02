# Security policy

PRAMANA reasons about cryptography and ingests cryptographic material, so it has two
distinct security surfaces: the usual one, and the one created by what it is *for*. Both
are covered here.

## Reporting a vulnerability

Report privately through [GitHub Security Advisories][advisories] — "Report a
vulnerability" on the Security tab. That opens a private thread visible only to the
maintainers.

**Do not open a public issue for a vulnerability**, and do not include real private keys,
real certificates from a production estate, or a customer's inventory in a report. A
redacted reproduction is always enough; if it is not, say so and we will arrange something.

What to expect:

| Stage | Target |
|---|---|
| Acknowledgement | 3 working days |
| Initial assessment | 10 working days |
| Fix or documented mitigation | 90 days, or sooner for anything exploitable remotely |

Credit is given in the advisory and the changelog unless you ask us not to.

[advisories]: https://github.com/aag-369/PRAMANA/security/advisories/new

## Supported versions

PRAMANA is pre-1.0. Only `main` receives fixes. Pin a commit if you need stability, and
read `CHANGELOG.md` before upgrading.

## Design constraints that are security properties

These are not configuration options. They are enforced in code, and changing them is a
breaking change that needs an explicit decision, not a pull request that quietly relaxes a
check.

### Private key material is never accepted

PEM blocks containing private keys are rejected **before parsing**, not after. PRAMANA
needs the algorithm and the parameter size, both of which are present in the public key or
the certificate; a private key adds nothing it can use and everything it can leak. The
check lives in the ingestion path (`backend/app/services/x509_ingest.py`) and a test
asserts the rejection.

If you find an input shape that reaches a parser with private key material in it, that is a
vulnerability under this policy. Report it.

### PRAMANA makes no outbound connections to assess an asset

Assessment is entirely offline. An asset is ingested from material you supply — a
certificate, a public key, a CBOM entry — and everything after that is computation. There
is no code path in this repository that opens a socket to a host in order to inspect its
cryptography.

A `scan_allowlist` setting exists (`PRAMANA_SCAN_ALLOWLIST`, empty by default) and is
reserved for a live-scanning feature that **is not implemented**. It is declared ahead of
the feature deliberately, so that scanning can only ever be added behind an explicit
allowlist rather than acquiring a "scan this CIDR" convenience path later. Treat the
absence of scanning as the current guarantee; treat the allowlist as the shape the
guarantee will keep if scanning is ever added.

### An unidentifiable asset is reported, never guessed

Law 9. If PRAMANA cannot determine an asset's algorithm and parameters, it returns
`INDETERMINATE` and says why. It does not assign a plausible default. A silent default in a
risk tool is a security bug: it converts "we do not know" into "this is fine", which is the
one transformation a triage engine must never perform.

### Results are computed, never looked up

Law 1. Published figures live only in `verification/golden/` and are read only by the
verification harness. CI greps production code for them and fails the build on a hit. A
lookup table that shadows the estimation path would let a wrong answer look authoritative.

## What is *not* a vulnerability

- **An estimate you disagree with.** Break-year estimates are modelled, uncertain, and
  documented as such in `docs/ASSUMPTIONS.md`. Open a normal issue, ideally the
  "Reproduction divergence" form, with the construction and figures you are comparing
  against.
- **The deliberate reproduction failure.** `make verify` reports Roetteler's absolute
  Toffoli count at ratio 0.467, with its diagnosis. That is evidence the harness is honest,
  not a defect.
- **Dependency advisories with no reachable path.** Report them as issues; `cargo audit`
  and `pip-audit` already run in CI.

## Operational guidance for deployments

- Serve the API behind authentication. PRAMANA ships no auth layer, and an inventory of
  every weak key in an estate is exactly the document an attacker would most like to read.
- Treat the database as sensitive at the level of the estate it describes.
- Keep the allowlist and consent records under the same review as firewall rules.
- The showcase site in `site/` is a static marketing page over committed figures. It holds
  no customer data, makes no network calls at runtime, and is safe to deploy publicly.
