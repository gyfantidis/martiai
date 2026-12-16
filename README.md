# martiAI

A mobile-first, 1-minute quiz (in Greek) for a **martial arts academy**: visitors answer 8 questions for themselves or their child, an AI "head coach" recommends the **3 programs** that fit best, and they book a **free trial class**.

Next.js 15 (App Router) · Tailwind · Drizzle/Postgres · Grok (xAI) API

## Flow

```
/  →  /assessment (7 choices + 1 optional free-text)
   →  POST /api/assess
        lib/scoring.ts   filter by age group, score goal/style/contact/fitness  →  top 6
        lib/grok.ts      Grok picks 3, explains, suggests sessions/week + first step
        lib/store.ts     save to quiz_results
   →  /results/[id]   3 program cards  →  "Δωρεάν δοκιμαστικό"
   →  POST /api/leads  save name + phone + program to leads
```

- **No `DATABASE_URL`** → results and bookings are kept in memory (lost on restart).
- **No `GROK_API_KEY`** (or Grok error) → rule-based fallback picks the top 3. The API response has `"source": "grok"` or `"source": "fallback"` (plus `grokError` when Grok failed).

## Files

| Path | What |
| --- | --- |
| `lib/questions.ts` | The quiz: who, goal, style, contact, experience, fitness, frequency, free text |
| `lib/catalog.ts` | The academy's 12 programs, **demo schedules/prices/coaches — replace with real ones** |
| `lib/scoring.ts` | Age filter + tag matching (incl. keywords from free text) + contact/fitness/injury penalties |
| `lib/prompts.ts` | Greek "head coach" system prompt, user prompt, JSON schema |
| `lib/grok.ts` | xAI Chat Completions with JSON-schema output; main model → fast model → rule-based fallback |
| `lib/db/schema.ts`, `lib/store.ts` | Tables `programs`, `quiz_results`, `leads`; Postgres or in-memory |
| `app/api/leads/route.ts` | Free-trial booking endpoint |
| `scripts/seed.ts` | Seeds `programs` from the catalog |

`drizzle.config.ts` only manages `programs`, `quiz_results` and `leads` (`tablesFilter`), so other tables in the database are never touched by `db:push`.

## Run locally with Docker (recommended)

```bash
cp .env.example .env   # add GROK_API_KEY
docker compose up --build -d
```

| Service | What | Port on your machine |
| --- | --- | --- |
| `app` | Next.js: frontend pages + `/api` backend | http://localhost:3000 |
| `db` | Postgres 17 (volume `pgdata`) | 5433 |
| `migrate` | Creates tables + seeds programs, then exits | — |

After changing `.env` or code: `docker compose up --build -d`. Logs: `docker compose logs -f app`.
See bookings: `docker compose exec db psql -U martiai -d martiai -c "select * from leads order by created_at desc"`.

## Run locally without Docker

```bash
cp .env.example .env
npm install
npm run db:push && npm run db:seed   # needs DATABASE_URL
npm run dev
```

Test the API:

```bash
curl -s -X POST localhost:3000/api/assess -H 'Content-Type: application/json' \
  -d '{"answers":{"who":"adult","goal":"fitness","style":"striking","contact":"light","experience":"none","fitness":"low","frequency":"3","about":"Θέλω να χάσω κιλά"}}'
```

## Environment

| Var | Default | |
| --- | --- | --- |
| `DATABASE_URL` | — | Postgres connection string |
| `GROK_API_KEY` | — | xAI API key |
| `GROK_BASE_URL` | `https://api.x.ai/v1` | |
| `GROK_MODEL` | `grok-4.6` | main model (~11–19s with `low` effort) |
| `GROK_REASONING_EFFORT` | `low` | empty = model default (slower) |
| `GROK_TIMEOUT_MS` | `30000` | main model timeout |
| `GROK_FALLBACK_MODEL` | `grok-4.20-0309-non-reasoning` | retried if the main model fails (~4s); empty to disable |

## Deploy (Coolify)

Build pack: **Dockerfile**, port **3000**. Set the env vars above in Coolify. Run `npm run db:push && npm run db:seed` once against the production database.
