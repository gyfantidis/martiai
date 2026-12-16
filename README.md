# martiAI

A mobile-first, 1-minute assessment (in Greek) that recommends the **3 AI use cases** that best fit a small Greek business.

Next.js 15 (App Router) · Tailwind · Drizzle/Postgres · Grok (xAI) API

## Flow

```
/assessment  →  POST /api/assess  →  lib/scoring.ts (deterministic)  →  top 7
             →  lib/grok.ts + lib/prompts.ts (Grok picks 3 and explains)
             →  lib/store.ts (save)  →  /results/[id]
```

- **No `DATABASE_URL`** → assessments are stored in memory (lost on restart).
- **No `GROK_API_KEY`** (or Grok error) → rule-based fallback picks the top 3. The API response has `"source": "grok"` or `"source": "fallback"` (plus `grokError` when Grok failed).

## Files

| Path | What |
| --- | --- |
| `lib/questions.ts` | 7 multiple-choice questions + 1 optional free-text question |
| `lib/catalog.ts` | The 12 AI use cases that can be recommended |
| `lib/scoring.ts` | Tag matching (incl. keywords from the free text) + constraints (tech, budget, data, timeline) → 0–100 score |
| `lib/prompts.ts` | System + user prompt for Grok |
| `lib/grok.ts` | xAI Chat Completions with JSON-schema output; main model → fast model → rule-based fallback |
| `lib/db/*`, `lib/store.ts` | Drizzle schema, client, Postgres/in-memory storage |
| `scripts/seed.ts` | Seeds the `use_cases` table from the catalog |

## Run locally with Docker (recommended)

```bash
cp .env.example .env   # add GROK_API_KEY
docker compose up --build -d
```

| Service | What | Port on your machine |
| --- | --- | --- |
| `app` | Next.js: frontend pages + `/api` backend | http://localhost:3000 |
| `db` | Postgres 17 (volume `pgdata`) | 5433 |
| `migrate` | Creates tables + seeds use cases, then exits | — |

After changing `.env` or code: `docker compose up --build -d`. Logs: `docker compose logs -f app`. Reset the DB: `docker compose down -v` (deletes all data).

## Run locally without Docker

```bash
cp .env.example .env   # fill in DATABASE_URL and GROK_API_KEY (both optional)
npm install
npm run db:push        # create tables (needs DATABASE_URL)
npm run db:seed        # seed use cases (needs DATABASE_URL)
npm run dev
```

Test the API:

```bash
curl -s -X POST localhost:3000/api/assess -H 'Content-Type: application/json' \
  -d '{"answers":{"industry":"retail","size":"small","pain":"marketing","data":"sheets","tech":"medium","budget":"mid","timeline":"week"}}'
```

## Environment

| Var | Default | |
| --- | --- | --- |
| `DATABASE_URL` | — | Postgres connection string |
| `GROK_API_KEY` | — | xAI API key |
| `GROK_BASE_URL` | `https://api.x.ai/v1` | |
| `GROK_MODEL` | `grok-4.6` | main model (~12s with `low` effort) |
| `GROK_REASONING_EFFORT` | `low` | empty = model default (slower) |
| `GROK_TIMEOUT_MS` | `30000` | main model timeout |
| `GROK_FALLBACK_MODEL` | `grok-4.20-0309-non-reasoning` | retried if the main model fails (~4s); empty to disable |

## Deploy (Coolify)

Build pack: **Dockerfile**, port **3000**. Set the env vars above in Coolify. Run `npm run db:push && npm run db:seed` once against the production database from your machine.
