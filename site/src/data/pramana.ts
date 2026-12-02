/**
 * Real output from the PRAMANA estimation core.
 *
 * Every figure here was produced by running the system, not written by hand. The
 * reproduction table comes from `make verify`, the architecture spread from `make spread`,
 * the elliptic-curve descent from `make ecdlp-descent`, and the end-to-end chain from
 * `make exposure`. Regenerating them is a single command each.
 */

export const META = {
  name: "PRAMANA",
  devanagari: "प्रमाण",
  transliteration: "pramāṇa",
  gloss: "means of valid knowledge; proof",
  tagline: "The year your keys break — computed, not assumed.",
  tests: { rust: 249, python: 18, total: 267 },
  linesOfRust: 11160,
  crates: 7,
  papersReproduced: 5,
};

/** Reproduction results. `make verify` writes these to verification/reports/report.md. */
export const REPRODUCTIONS = [
  {
    target: "Gidney–Ekerå 2019",
    arxiv: "1905.09749",
    problem: "RSA-2048",
    quantity: "logical qubits",
    computed: "6,183",
    published: "6,189",
    ratio: 0.999,
    status: "pass" as const,
  },
  {
    target: "Gidney–Ekerå 2019",
    arxiv: "1905.09749",
    problem: "RSA-2048",
    quantity: "Toffoli count",
    computed: "2.643e9",
    published: "2.624e9",
    ratio: 1.007,
    status: "pass" as const,
  },
  {
    target: "Gidney–Ekerå 2019",
    arxiv: "1905.09749",
    problem: "RSA-2048",
    quantity: "physical qubits",
    computed: "2.420e7",
    published: "2.000e7",
    ratio: 1.21,
    status: "pass" as const,
  },
  {
    target: "Gidney 2025",
    arxiv: "2505.15917",
    problem: "RSA-2048",
    quantity: "physical qubits",
    computed: "9.263e5",
    published: "< 1.0e6",
    ratio: 0.926,
    status: "keystone" as const,
  },
  {
    target: "Gidney 2025",
    arxiv: "2505.15917",
    problem: "RSA-2048",
    quantity: "wall clock",
    computed: "4.02 days",
    published: "< 7 days",
    ratio: 0.574,
    status: "keystone" as const,
  },
  {
    target: "Roetteler et al. 2017",
    arxiv: "1706.06752",
    problem: "P-256",
    quantity: "logical qubits",
    computed: "2,330",
    published: "2,330",
    ratio: 1.0,
    status: "pass" as const,
  },
  {
    target: "Roetteler et al. 2017",
    arxiv: "1706.06752",
    problem: "P-256",
    quantity: "leading coefficient",
    computed: "448.0",
    published: "448",
    ratio: 1.0,
    status: "pass" as const,
  },
  {
    target: "Gouzien et al. 2023",
    arxiv: "2302.06639",
    problem: "P-256 (cat qubits)",
    quantity: "physical qubits",
    computed: "1.178e5",
    published: "1.261e5",
    ratio: 0.934,
    status: "pass" as const,
  },
  {
    target: "Schrottenloher 2026",
    arxiv: "2606.02235",
    problem: "secp256k1",
    quantity: "logical qubits",
    computed: "1,454",
    published: "1,462",
    ratio: 0.995,
    status: "pass" as const,
  },
  {
    target: "Roetteler et al. 2017",
    arxiv: "1706.06752",
    problem: "P-256",
    quantity: "absolute Toffoli",
    computed: "6.013e10",
    published: "1.287e11",
    ratio: 0.467,
    status: "diagnosed" as const,
  },
];

/** `make spread` — identical circuits costed under every implemented architecture. */
export const ARCHITECTURE_SPREAD = {
  columns: ["surface", "yoked", "cat", "qLDPC", "atoms"],
  rows: [
    { asset: "RSA-2048", values: [2.42e7, 1.945e7, 2.606e5, 6.828e5, 1.383e7], spread: 93 },
    { asset: "RSA-4096", values: [5.422e7, 4.348e7, 6.178e5, 1.361e6, 3.151e7], spread: 88 },
    { asset: "P-256", values: [1.068e7, 8.647e6, 1.178e5, 2.574e5, 5.957e6], spread: 91 },
    { asset: "P-384", values: [1.769e7, 1.428e7, 1.755e5, 3.849e5, 1.009e7], spread: 101 },
  ],
  maxSpread: 101,
  structuralShare: 21,
};

/** `make ecdlp-descent` — the elliptic-curve resource collapse, single-run Toffoli counts. */
export const ECDLP_DESCENT = [
  { year: 2017, label: "Roetteler et al.", qubits: 2330, toffoli: 6.013e10, factor: 1 },
  { year: 2023, label: "Litinski", qubits: 2100, toffoli: 2.0e8, factor: 300 },
  { year: 2026, label: "Schrottenloher (space-opt)", qubits: 1198, toffoli: 5.893e7, factor: 1020 },
  { year: 2026, label: "Schrottenloher (gate-opt)", qubits: 1454, toffoli: 5.255e7, factor: 1144 },
];

/**
 * Finding 02, as a controlled experiment.
 *
 * The same P-256 asset, the same trajectory, the same seed and sample count — only the attack
 * pipeline changes. Total Toffoli including expected repetitions falls by 807×; the computed
 * median break year moves by one year, because what binds is the 1.6× reduction in qubits,
 * not the three orders of magnitude in gates.
 */
export const ECDLP_IMPACT = {
  samples: 8000,
  rows: [
    {
      year: 2017,
      pipeline: "shor_ecdlp_rnsl",
      label: "Roetteler et al. 2017",
      logical: 2330,
      toffoliAllRuns: 7.21554505728e10,
      p05: 2039,
      p50: 2042,
      p95: 2045,
    },
    {
      year: 2026,
      pipeline: "shor_ecdlp_schrottenloher_2026",
      label: "Schrottenloher 2026",
      logical: 1454,
      toffoliAllRuns: 8.9373984e7,
      p05: 2038,
      p50: 2041,
      p95: 2045,
    },
  ],
  gateFactor: 807,
  qubitFactor: 1.6,
  yearsMoved: 1,
};

/** `make exposure` — the full causal chain, per asset. */
export const CAUSAL_CHAIN = [
  { asset: "RSA-1024", logical: 3108, toffoli: 4.038e8, physical: 1.0819e7, d: 29, runtime: "1.12 hours", limit: "reaction" },
  { asset: "RSA-2048", logical: 6183, toffoli: 2.643e9, physical: 2.4201e7, d: 31, runtime: "7.34 hours", limit: "reaction" },
  { asset: "RSA-4096", logical: 12330, toffoli: 1.744e10, physical: 5.4216e7, d: 33, runtime: "2.02 days", limit: "reaction" },
  { asset: "P-256", logical: 2330, toffoli: 6.013e10, physical: 1.0676e7, d: 33, runtime: "6.96 days", limit: "reaction" },
  { asset: "P-384", logical: 3484, toffoli: 2.283e11, physical: 1.7692e7, d: 35, runtime: "26.42 days", limit: "factory" },
  { asset: "P-521", logical: 4719, toffoli: 6.336e11, physical: 2.3741e7, d: 35, runtime: "73.33 days", limit: "reaction" },
];

/**
 * A live assessment over parsed X.509 certificates.
 *
 * This is the estate `make figure` builds and assesses: six certificates with different
 * algorithms, threat modes and retention requirements. Figures are from the run itself —
 * percentiles over 8,000 Monte Carlo samples at seed 22608438559329857.
 */
export const EXPOSURE = [
  {
    asset: "archive.acme.test",
    algo: "rsa-4096",
    pipeline: "shor_factoring_g25",
    logical: 2728,
    threat: "confidentiality",
    p05: 2040,
    p50: 2044,
    p95: 2047,
    deadline: 2057,
    probability: 0.9909,
    score: 99.09,
    scoreLo: 98.88,
    scoreHi: 99.3,
    formula: "100 × P(exposed)=0.9909 × criticality=1.00 × data_class=1.00 = 99.1",
  },
  {
    asset: "payments.acme.test",
    algo: "rsa-2048",
    pipeline: "shor_factoring_g25",
    logical: 1432,
    threat: "confidentiality",
    p05: 2038,
    p50: 2042,
    p95: 2045,
    deadline: 2042,
    probability: 0.6401,
    score: 64.01,
    scoreLo: 62.96,
    scoreHi: 65.06,
    formula: "100 × P(exposed)=0.6401 × criticality=1.00 × data_class=1.00 = 64.0",
  },
  {
    asset: "vpn.acme.test",
    algo: "rsa-2048",
    pipeline: "shor_factoring_g25",
    logical: 1432,
    threat: "confidentiality",
    p05: 2038,
    p50: 2042,
    p95: 2045,
    deadline: 2039,
    probability: 0.1591,
    score: 11.46,
    scoreLo: 10.88,
    scoreHi: 12.03,
    formula: "100 × P(exposed)=0.1591 × criticality=0.90 × data_class=0.80 = 11.5",
  },
  {
    asset: "legacy-edi.acme.test",
    algo: "rsa-2048",
    pipeline: "shor_factoring_g25",
    logical: 1432,
    threat: "both",
    p05: 2038,
    p50: 2042,
    p95: 2045,
    deadline: 2035,
    probability: 0.0015,
    score: 0.05,
    scoreLo: 0.02,
    scoreHi: 0.08,
    formula: "100 × P(exposed)=0.0015 × criticality=0.70 × data_class=0.50 = 0.1",
  },
  {
    asset: "www.acme.test",
    algo: "ecdsa-256",
    pipeline: "shor_ecdlp_schrottenloher_2026",
    logical: 1454,
    threat: "confidentiality",
    p05: 2038,
    p50: 2041,
    p95: 2045,
    deadline: 2031.5,
    probability: 0.0,
    score: 0.0,
    scoreLo: 0.0,
    scoreHi: 0.0,
    formula: "100 × P(exposed)=0.0000 × criticality=0.90 × data_class=0.80 = 0.0",
  },
  {
    asset: "Acme Code Signing Root",
    algo: "ecdsa-384",
    pipeline: "shor_ecdlp_schrottenloher_2026",
    logical: 2153,
    threat: "authenticity",
    p05: 2039,
    p50: 2043,
    p95: 2045,
    deadline: 2028,
    probability: 0.0,
    score: 0.0,
    scoreLo: 0.0,
    scoreHi: 0.0,
    formula: "100 × P(exposed)=0.0000 × criticality=1.00 × data_class=1.00 = 0.0",
  },
];

/**
 * How much the computed ordering differs from ranking by criticality alone.
 *
 * Reported by the system's own divergence endpoint over the same six assets, with its own
 * interpretation string. This is the number that says whether computing Z was worth it.
 */
export const DIVERGENCE = {
  kendallTau: 0.3223,
  spearmanRho: 0.3601,
  n: 6,
  interpretation:
    "The orderings diverge substantially. Prioritising by criticality alone would have produced a materially different migration sequence from prioritising by computed attack cost.",
  biggestMover: {
    label: "Acme Code Signing Root",
    criticalityRank: 2,
    computedRank: 5,
    movement: -3,
  },
};

/** Break year under each costed architecture, for one asset. Same circuit, same year budget. */
export const BY_ARCHITECTURE = {
  asset: "payments.acme.test (rsa-2048)",
  rows: [
    { arch: "surface + distillation", year: 2043 },
    { arch: "surface + cultivation", year: 2042 },
    { arch: "repetition cat", year: 2040 },
  ],
};

/** The migration recommendation the system produces, with the clauses it rests on. */
export const MIGRATION = [
  {
    asset: "www.acme.test",
    from: "ecdsa-256",
    target: "ML-DSA-65",
    status: "final",
    rationale:
      "ML-DSA-65 is the general-purpose signature target. No size constraint identified.",
    citations: ["NIST IR 8547 · transition timeline", "FIPS 204 · ML-DSA"],
    keyGrowth: 30.5,
    sigGrowth: 51.7,
    sigBytes: 3309,
    warning:
      "3309 bytes exceeds a typical 1500-byte MTU; check packet size, storage and latency budgets before committing",
    agility: 79.4,
    migrationYears: 0.5,
    alternatives: [] as { parameterSet: string; why: string }[],
  },
  {
    asset: "Acme Code Signing Root",
    from: "ecdsa-384",
    target: "SLH-DSA-SHA2-128s",
    status: "final",
    rationale:
      "Long-lived trust anchors should rest on hash-based signatures, whose security assumptions are the most conservative available. CNSA 2.0 specifies stateful LMS or XMSS for software and firmware signing; SLH-DSA is the stateless alternative and avoids the catastrophic consequences of state reuse.",
    citations: [
      "NIST IR 8547 · transition timeline",
      "FIPS 205 · SLH-DSA",
      "NIST SP 800-208 · stateful hash-based signatures",
      "CNSA 2.0 · software and firmware signing",
    ],
    keyGrowth: 0.3,
    sigGrowth: 81.8,
    sigBytes: 7856,
    warning:
      "7856 bytes exceeds a typical 1500-byte MTU; check packet size, storage and latency budgets before committing",
    agility: 57.8,
    migrationYears: 2.0,
    alternatives: [
      {
        parameterSet: "LMS-SHA256-M32-H10",
        why: "stateful, smaller signatures, but state reuse is fatal; suitable only for controlled signing infrastructure",
      },
    ],
  },
];

/** The agility breakdown for the hardest asset to migrate in the estate. */
export const AGILITY = {
  asset: "Acme Code Signing Root",
  score: 57.8,
  migrationYears: 2.0,
  dimensions: [
    { name: "algorithm negotiability", score: 25, weight: 0.16, evidence: "algorithm fixed at build or deployment time" },
    { name: "configuration surface", score: 70, weight: 0.14, evidence: "ca_root typically changes by configuration" },
    { name: "lifecycle automation", score: 15, weight: 0.16, evidence: "validity 3651 days" },
    { name: "dependency depth", score: 100, weight: 0.12, evidence: "0 dependent assets in the chain graph" },
    { name: "library support", score: 50, weight: 0.14, evidence: "deployed library PQC support: unknown" },
    { name: "hardware binding", score: 85, weight: 0.12, evidence: "software-held key" },
    { name: "vendor dependency", score: 80, weight: 0.08, evidence: "algorithm under the organisation's control" },
    { name: "size headroom", score: 75, weight: 0.08, evidence: "no known size constraint" },
  ],
  cheapest: [
    { dimension: "lifecycle automation", recoverable: 13.6, action: "adopt ACME or an equivalent so rotation is automatic" },
    { dimension: "algorithm negotiability", recoverable: 12.0, action: "move the algorithm choice behind a negotiated protocol or a configuration value" },
    { dimension: "library support", recoverable: 7.0, action: "upgrade to a library version with ML-KEM and ML-DSA support" },
  ],
};

/** Trajectory parameters shared by every assessment above. */
export const TRAJECTORY = {
  growthPerYear: 1.5117602746546899,
  points: 7,
  slipMeanYears: 1.6,
  samples: 8000,
  seed: "22608438559329857",
};

/** The architectures PRAMANA implements. */
export const ARCHITECTURES = [
  { id: "surface", name: "Rotated surface code", detail: "Lattice surgery, Litinski block layouts, distillation and cultivation", source: "Fowler 2012 · Litinski 2019" },
  { id: "yoked", name: "Yoked surface codes", detail: "Two-tier storage: idle registers under an outer code at half the footprint", source: "Gidney+ 2023" },
  { id: "cat", name: "Repetition cat code", detail: "Biased noise; 1-D repetition needs 2d−1 qubits, not 2d²−1", source: "Gouzien+ 2023" },
  { id: "qldpc", name: "Bivariate bicycle qLDPC", detail: "[[144,12,12]] derived by GF(2) rank, with computation overhead charged", source: "Bravyi+ 2024" },
  { id: "atoms", name: "Neutral-atom transversal", detail: "Correlated decoding, O(1) rounds per operation, atom-move latency", source: "Cain+ 2024" },
  { id: "g25", name: "Three-region layout", detail: "Hot, yoked-cold and compute regions — the sub-million-qubit machine", source: "Gidney 2025" },
];

/** The system's crate structure. */
export const CRATES = [
  { name: "pramana-units", role: "Dimensional safety", detail: "Mixing logical and physical qubits is a compile error, proven by compile_fail doctests." },
  { name: "pramana-circuit", role: "Attack synthesis", detail: "Six pipelines. Counts emerge from assembling gates, never from a formula." },
  { name: "pramana-qec", role: "Fault-tolerant costing", detail: "Six architectures behind one trait. Adding a seventh touches nothing else." },
  { name: "pramana-hardware", role: "Capability trajectories", detail: "Fitted on verified logical-qubit demonstrations, with a schedule-slip prior." },
  { name: "pramana-risk", role: "Break-year engine", detail: "Seeded Monte Carlo, Mosca resolution, exposure scoring with intervals." },
  { name: "pramana-verify", role: "Reproduction harness", detail: "Runs published figures through the production path and diagnoses divergence." },
  { name: "pramana-py", role: "Bindings", detail: "Thin PyO3 layer. Business logic here would be invisible to the test suite." },
];

/** The laws CI enforces mechanically. */
export const LAWS = [
  { n: 1, title: "No lookup tables of results", detail: "Published numbers live in verification/golden/ alone. CI greps production code and fails on a hit — it found nineteen violations the first time it ran." },
  { n: 2, title: "Every reported number is computed", detail: "Each exposure carries a provenance chain: circuit → resources → architecture → trajectory → year." },
  { n: 3, title: "Uncertainty is structural", detail: "Break years are distributions. A point estimate without an interval is a bug." },
  { n: 5, title: "Determinism", detail: "Same manifest, byte-identical output. Checked at the artefact level, not by unit test." },
  { n: 6, title: "Units are typed", detail: "Enforced by the compiler, not convention." },
  { n: 9, title: "No silent fallbacks", detail: "An unparseable asset is surfaced as INDETERMINATE, never assigned a plausible default." },
];
