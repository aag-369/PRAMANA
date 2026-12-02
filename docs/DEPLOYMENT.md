# Deployment

Two deployable things live in this repository, and they have deliberately different
postures.

| | `site/` | `backend/` + `frontend/` |
|---|---|---|
| What it is | The public explanation of the project | The working console over a live estate |
| Data | Committed output from a run of the engine | An organisation's real inventory |
| Network at runtime | None | Database, and the engine through PyO3 |
| Safe to expose publicly | Yes | **No** — put it behind authentication |

## The site

Static Next.js. Every figure on the page comes from `site/src/data/pramana.ts`, which holds
output from `make verify`, `make spread`, `make ecdlp-descent`, `make exposure` and the
assessment behind `make figure`. The page performs no requests at runtime, reads no
database, and has no server component doing per-request work — CI asserts the last of those
by checking that `index.html` is still prerendered.

**Live:** <https://pramana-sable.vercel.app>

### Deploying it

```bash
make site          # build locally
cd site && npx vercel --prod
```

Or let CI do it. `.github/workflows/deploy-site.yml` runs on pushes to `main` that touch
`site/**`, builds locally and ships the prebuilt output, so what is deployed is exactly what
the workflow produced rather than whatever a remote builder resolves at deploy time.

It needs three repository secrets:

| Secret | Where it comes from |
|---|---|
| `VERCEL_TOKEN` | Vercel account settings → Tokens |
| `VERCEL_ORG_ID` | `site/.vercel/project.json` after `vercel link` |
| `VERCEL_PROJECT_ID` | the same file |

`.vercel/` is git-ignored; the IDs are not secrets in the cryptographic sense but they are
account identifiers, so they live in repository secrets rather than in the tree.

### Hosting it elsewhere

Nothing in the page depends on Vercel. `npm run build && npm start` serves it from any Node
20+ host, and a container of the same is enough. The only outbound dependency at runtime is
the Google Fonts stylesheet; the CSS variables carry real fallback stacks, so the page is
fully readable if that is blocked, and self-hosting the faces removes it entirely.

## The API and console

PRAMANA ships **no authentication layer**. An inventory of every weak key in an estate is
exactly the document an attacker would most like to read, so exposing the API unauthenticated
is a serious mistake rather than a minor one.

```bash
make core          # build the PyO3 extension into build/
make serve         # uvicorn on :8000, OpenAPI docs at /docs
make frontend      # build the React console
```

For anything beyond a laptop:

- Terminate TLS and authenticate at a reverse proxy; do not expose `:8000` directly.
- `PRAMANA_DATABASE_URL` defaults to SQLite. Use PostgreSQL for anything shared —
  `pip install -e 'backend[postgres]'`.
- Treat the database as sensitive at the level of the estate it describes, and back it up
  under the same policy.
- Pin `PRAMANA_SEED` in the environment if you need reproducible assessments across
  restarts; it is already fixed by default (Law 5).

### Environment

| Variable | Default | Meaning |
|---|---|---|
| `PRAMANA_DATABASE_URL` | SQLite in the repo | Where assessments are stored |
| `PRAMANA_CORE_PATH` | `build/` | Where the compiled engine is found |
| `PRAMANA_ROADMAP_DIR` | `data/roadmaps` | Trajectory inputs |
| `PRAMANA_SAMPLES` | `4000` | Monte Carlo samples per interactive assessment |
| `PRAMANA_SEED` | fixed constant | Determinism |
| `PRAMANA_SCAN_ALLOWLIST` | empty | Reserved for live scanning, which **is not implemented**; see [SECURITY.md](../SECURITY.md) |

## Reproducing the published artefacts

Everything a reader might want to check is one command:

```bash
make verify          # the reproduction report
make exposure        # the full causal chain per asset
make spread          # the architecture sensitivity sweep
make ecdlp-descent   # the 2017-to-2026 elliptic-curve collapse
make figure          # the paper figure, deterministically
make determinism     # byte-identical output from an identical manifest
```
