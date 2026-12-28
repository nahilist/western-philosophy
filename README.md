# Western Philosophy Academy (`western-philosophy`)

An interactive Western philosophy learning platform built with **Next.js 16**, **Supabase**, and **Cloudflare Workers**. Features 14 structured philosopher monographs (two-layer *Simple Words* & *Deep Dive* guides), an interactive Thought Matrix, a Dialectical Arena, live ethical dilemma polls, bilingual English/Hindi support, and authenticated user progress, bookmarks, and reflections.

> **Wiki:** https://github.com/nahilist/western-philosophy/wiki  
> **Docs Index:** [docs/README.md](docs/README.md) · **Latest Release:** [Releases](https://github.com/nahilist/western-philosophy/releases)

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, Lucide Icons, Day/Night theme |
| **Auth & Database** | Supabase Auth (`@supabase/ssr`), PostgreSQL 16 (`FORCE RLS`), PostgREST |
| **Validation & Security** | Zod v4, strict request body limits, CSP/HSTS headers, honeypots |
| **Rate Limiting** | Upstash Redis REST (production) with per-instance sliding window fallback |
| **Edge Deployment** | OpenNext (`@opennextjs/cloudflare`) & Wrangler (`wrangler.jsonc`) |

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:
```bash
cp .env.example .env
```

Required for core auth, database, and `/api/health`:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
- `SUPABASE_SECRET_KEY` (server-only; never prefix with `NEXT_PUBLIC_`)
- `VOTER_HASH_SECRET` (32+ random characters for anonymous dilemma poll hashing)

Optional:
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` (distributed rate limiting)
- `WEB3FORMS_ACCESS_KEY` (email forwarding for `/api/contact`)
- `HEALTHCHECK_SECRET` (exposes detailed diagnostics on `GET /api/health`)

### 3. Apply Supabase migrations
Run the migrations in order against your Supabase PostgreSQL database:
1. [`supabase/migrations/0001_initial_schema.sql`](supabase/migrations/0001_initial_schema.sql)
2. [`supabase/migrations/0002_add_contact_and_dilemmas.sql`](supabase/migrations/0002_add_contact_and_dilemmas.sql)
3. [`supabase/migrations/0003_backend_hardening.sql`](supabase/migrations/0003_backend_hardening.sql)

In Supabase **Authentication -> URL Configuration**, set your Site URL and add `https://<your-domain>/auth/callback` (and `http://localhost:3000/auth/callback` for dev) to **Redirect URLs**.

### 4. Run locally
```bash
npm run dev
```

---

## Verification & Deployment

```bash
npm run check   # typecheck (tsc --noEmit) + eslint + seo:audit
npm run build   # production Next.js build (34 routes / 14 SSG philosopher pages)
npm run deploy  # build & deploy to Cloudflare Workers via OpenNext
```

---

## Project Structure

- `app/` — App Router pages (`/`, `/philosophers`, `/course/[id]`, `/account`, `/arena`, `/contact`, `/about`, `/auth/callback`) and API route handlers (`app/api/*`)
- `components/` — UI components (`AuthModal`, `CourseModal`, `DilemmaModal`, `ThoughtMatrix`, `Navbar`, `Footer`, `components/arena/*`)
- `context/` — `AuthContext`, `LanguageContext`, `ThemeContext`
- `data/` — Static encyclopedic philosopher guides (`philosophers.ts`) and Hindi translations (`translations.ts`)
- `lib/` — Supabase clients/queries (`lib/supabase/`), Zod schemas (`lib/validations/`), rate limiting & IP fingerprinting (`lib/security/`), SEO metadata & JSON-LD (`lib/seo/`)
- `supabase/` — Versioned SQL migrations (`supabase/migrations/`) and consolidated schema (`supabase/schema.sql`)
- `docs/` — Architecture, production runbook, SEO, and PWA/TWA guides ([docs/README.md](docs/README.md))
