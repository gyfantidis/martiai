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

## Native iOS and Android (Capacitor)

The native apps are shells. They do not bundle the Next.js app. On launch they open the running server (`server.url`), so `/api/assess`, Grok, and Postgres stay on the server. `capacitor/www` is only the offline page Capacitor copies so `cap sync` works, and the page shown if that server cannot be loaded.

Requires **Node.js 22+** on the Mac (Capacitor CLI 8). The Docker server image stays on Node 20. Xcode is required for iOS. Android Studio (with an emulator) is required for Android.

The sync scripts pick a local URL when `CAP_SERVER_URL` is unset:

| Command | Loads |
| --- | --- |
| `npm run cap:ios` | `http://localhost:3000` (iOS Simulator shares the Mac) |
| `npm run cap:android` | `http://10.0.2.2:3000` (emulator alias for the host machine) |

Cleartext HTTP is allowed so those local URLs work. A deployed origin should be `https`.

### Against the local Docker app

```bash
npm install
cp .env.example .env          # add GROK_API_KEY if you want live Grok picks
docker compose up --build -d  # app on http://localhost:3000
```

iOS Simulator (Apple Silicon, Xcode already installed):

```bash
npm run cap:ios
```

Xcode opens `ios/App/App.xcodeproj`. Choose an iPhone simulator and press Run. The simulator loads `http://localhost:3000`. A signing team is only needed for a physical iPhone, not the simulator.

Android emulator:

```bash
# Start a virtual device in Android Studio first (Device Manager → Play).
npm run cap:android
```

Android Studio opens the `android/` project. Press Run. The emulator loads `http://10.0.2.2:3000`, which is your Mac's `localhost:3000`. Do not point the emulator at `http://localhost:3000` — inside the emulator that is the emulator itself.

`npm run cap:sync` refreshes both projects with those same defaults. It does not rebuild the Next.js server.

### Against a deployed URL

```bash
CAP_SERVER_URL=https://your-app.example npm run cap:sync
CAP_SERVER_URL=https://your-app.example npm run cap:ios
CAP_SERVER_URL=https://your-app.example npm run cap:android
```

Pass `CAP_SERVER_URL` on every sync. A later `npm run cap:sync` without it points the shells back at the local defaults.

The phone layout is unchanged: the site already sends `viewport-fit=cover` and pads with `env(safe-area-inset-*)`. The shells are full-bleed so those insets match mobile Safari.

## Deploy (Coolify)

Build pack: **Dockerfile**, port **3000**. Set the env vars above in Coolify. Run `npm run db:push && npm run db:seed` once against the production database from your machine.
