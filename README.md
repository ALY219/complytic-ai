# Complytic — Full-Stack Website

Cryptographic Proof for AI Agent Execution — the official Complytic website:
Next.js 15 (App Router) + TypeScript + PostgreSQL via Prisma, with server-side
form handling, spam protection, rate limiting and configurable email
notifications.

**Open-source project:** the Complytic execution-receipts implementation is
free and MIT-licensed at <https://github.com/ALY219/complytic-receipts> — free
to explore and inspect, with no paid tier required. This website repository is
the marketing + lead-capture site around it; professional services are a
separate, optional offering.

## Stack

| Layer      | Technology                                            |
| ---------- | ----------------------------------------------------- |
| Framework  | Next.js 15 (App Router, React 19, TypeScript strict)  |
| Styling    | Custom CSS design system (Obsidian/Carbon/Emerald/Teal tokens in `app/globals.css`) |
| Content    | Blog articles as MDX (`content/blog/`); documentation as statically generated routes |
| Database   | PostgreSQL via Prisma ORM (`prisma/schema.prisma`)    |
| Validation | Zod schemas, server-side source of truth (`lib/validation/`) |
| Email      | SMTP via nodemailer, configured by env vars (`lib/email/`) |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure the environment
cp .env.example .env
#   → set DATABASE_URL to a PostgreSQL database you control
#   → NEXT_PUBLIC_SITE_URL to your dev URL (http://localhost:3000)

# 3. Create the database schema
npm run db:migrate          # prisma migrate deploy

# 4. Run
npm run dev                 # development
# or
npm run build && npm start  # production
```

Open <http://localhost:3000>.

## Scripts

| Script                | Purpose                                        |
| --------------------- | ---------------------------------------------- |
| `npm run dev`         | Development server                             |
| `npm run build`       | Prisma generate + production build (includes lint + type check) |
| `npm start`           | Serve the production build                     |
| `npm run lint`        | ESLint (flat config, next/core-web-vitals)     |
| `npm run typecheck`   | `tsc --noEmit`                                 |
| `npm run db:migrate`  | Apply Prisma migrations                        |
| `npm run db:generate` | Regenerate the Prisma client                   |
| `npm run db:studio`   | Prisma Studio (inspect leads)                  |
| `npm run test:local`  | Full-stack local e2e test — see below          |

## Local end-to-end test (no external database needed)

`npm run test:local` boots a throwaway PostgreSQL instance locally
([embedded-postgres](https://www.npmjs.com/package/embedded-postgres), dev
dependency, downloaded on demand), applies the migrations, starts the
production server and exercises every form endpoint end-to-end: storage
verification, validation failures, duplicate handling, honeypot rejection,
fast-submit rejection and rate limiting.

```bash
npm i -D embedded-postgres   # one-time, local test only
npm run build                # the test drives the production build
npm run test:local
```

## Forms and backend

- `POST /api/contact` — contact form → `Lead` (type `CONTACT`)
- `POST /api/demo` — technical demo request → `Lead` (type `DEMO`)
- `POST /api/inquiries` — `{ kind: "newsletter" }` → `NewsletterSubscriber`,
  `{ kind: "waitlist" }` → `WaitlistEntry`

Every request goes through the same pipeline (`lib/api/leads.ts`):

1. **Rate limit** — in-memory sliding window per IP per endpoint
   (`RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX`); returns `429` when exceeded.
2. **Parse + validate** — Zod schema; invalid input returns `422` with
   per-field errors.
3. **Spam protection** — honeypot field and a minimum human-fill time
   (renderedAt check); violations return `422` and are never stored.
4. **Store** — Prisma insert; database errors surface as safe `500`/`503`
   messages (details only in server logs). Duplicate newsletter signups return
   `200 { ok: true, duplicate: true }`.
5. **Notify** — best-effort email via SMTP when configured; failures are
   logged and never fail the request.

> **Note on rate limiting scope:** the in-memory window protects a single
> server instance. On multi-instance/serverless hosting, pair it with a shared
> store (e.g. Upstash Redis) for strict global limits.

IP addresses are never stored raw — only a SHA-256 hash (`lib/security/sanitize.ts`).

## Project structure

```
app/                     App Router: all pages, documentation, blog, API routes
components/              React components (layout, navigation, forms, docs, ui)
lib/                     db, validation, email, security (rate limit, sanitize), utils
prisma/                  schema.prisma + initial migration
content/blog/            MDX articles (resources section)
public/                  brand images and icons
types/                   shared type declarations
scripts/local-e2e.mjs    optional full-stack local test
```

## What is honest about the content

The site deliberately separates **current** capabilities, **in-development**
work and **planned** products (Complytic Cloud is labelled *planned — not yet
available*). Repository functionality is described as defined by the actual
source code of <https://github.com/ALY219/complytic-receipts>; nothing is
claimed about stars, contributors or adoption. Demonstrations (receipt cards,
chain demo) are labelled illustrative.

## License

MIT — see [LICENSE](./LICENSE). See [SECURITY.md](./SECURITY.md) for the
vulnerability disclosure process and [DEPLOYMENT.md](./DEPLOYMENT.md) for
hosting instructions.
