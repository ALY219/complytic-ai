# Deployment Guide

Two supported paths: **Vercel + Neon** (fastest, matches the project's target
stack) or any Node host with your own PostgreSQL.

---

## Option A — Vercel + Neon

### 1. Create the database (Neon)

1. Create a project at <https://neon.tech> → copy the **pooled** connection
   string (`...?sslmode=require`).
2. Copy the **direct** (unpooled) connection string too — migrations must not
   run through the pooler.

### 2. Configure Prisma for pooled connections

`prisma/schema.prisma` ships without `directUrl`. If you use Neon's pooled
connection as `DATABASE_URL`, enable the direct URL for migrations:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

(With a single unpooled connection string — e.g. self-hosted Postgres — leave
the schema as-is and skip `DIRECT_URL`.)

### 3. Apply migrations

From your machine, against the direct URL:

```bash
DATABASE_URL="postgresql://...direct..." npx prisma migrate deploy
```

### 4. Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Set environment variables in the Vercel project (Production + Preview):

| Variable              | Value                                             |
| --------------------- | ------------------------------------------------- |
| `DATABASE_URL`        | Neon pooled connection string                     |
| `DIRECT_URL`          | Neon direct string (only if `directUrl` enabled)  |
| `NEXT_PUBLIC_SITE_URL`| `https://your-domain.com`                         |
| `SMTP_*` / `NOTIFY_*` | optional — see `.env.example`                     |

Then `vercel --prod`. Vercel applies security headers from `next.config.ts`
automatically; HSTS is enabled by Vercel on HTTPS domains.

### 5. Subsequent migrations

After editing `prisma/schema.prisma`:

```bash
npx prisma migrate dev --name describe_change   # local: creates migration SQL
git commit prisma/migrations/...
DATABASE_URL="...direct..." npx prisma migrate deploy   # apply to production
```

---

## Option B — Node server + own PostgreSQL

```bash
# PostgreSQL: any 14+ instance; create a database and user
createdb complytic

# Project
npm ci
cp .env.example .env        # set DATABASE_URL etc.
npm run build
npm run db:migrate
npm start                   # serves on $PORT (default 3000)
```

Put the server behind a reverse proxy (nginx/Caddy) with TLS. The app sets
CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`
headers itself (`next.config.ts`); add HSTS at the proxy:

```nginx
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
```

Run under a process manager (systemd/pm2/Docker). A minimal Dockerfile:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate && npm run build
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]
```

(Commit this Dockerfile variant if you choose this path — it is intentionally
not part of the default Vercel flow.)

---

## Email notifications (both options)

Set the SMTP variables from `.env.example`. Any provider with SMTP works
(Postmark, Resend SMTP, SES, Mailgun, your own server). Without `SMTP_HOST`,
submissions are stored but no email is sent — the site works unchanged.

`NOTIFY_FROM` should be an address your SMTP provider permits you to send as.

## Post-deploy checklist

- [ ] `GET /sitemap.xml` and `GET /robots.txt` return 200
- [ ] Submit the contact form → row appears in the `Lead` table
      (`npm run db:studio`)
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final domain (metadata/sitemap URLs)
- [ ] Security headers present: `curl -sI https://your-domain | grep -i security`
- [ ] GitHub links point to <https://github.com/ALY219/complytic-receipts>

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `P1001 can't reach database` | Wrong `DATABASE_URL` / firewall / missing `sslmode=require` |
| Migrations fail through Neon | Use the direct (unpooled) URL — enable `directUrl` |
| Form returns 503 | Database unreachable at submit time — check server logs |
| No emails | `SMTP_HOST` unset or SMTP auth failed — logged as `[email] ...` |
