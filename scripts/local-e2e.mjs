#!/usr/bin/env node
/* Full-stack local e2e test for the Complytic website.
 *
 * Boots a throwaway PostgreSQL instance locally (embedded-postgres, optional
 * dev dependency), applies Prisma migrations, starts the production build and
 * exercises every form endpoint: storage, validation, duplicates, honeypot,
 * fast-submit rejection and rate limiting.
 *
 * Usage:
 *   npm run build                 # the test drives the production build
 *   npm i -D embedded-postgres    # one-time (local testing only)
 *   npm run test:local
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3111;
const PG_PORT = 5433;
const BASE = `http://localhost:${PORT}`;
const results = [];

function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "  ✓" : "  ✗ FAIL"} ${name}${detail ? " — " + detail : ""}`);
}

function run(cmd, args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("close", (code) => (code === 0 ? resolve(out) : reject(new Error(`${cmd} exited ${code}\n${out.slice(-800)}`))));
  });
}

async function fetchJson(pathname, opts = {}) {
  const res = await fetch(BASE + pathname, opts);
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { status: res.status, body };
}

async function post(pathname, payload) {
  return fetchJson(pathname, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

const contactBase = {
  name: "Ava Chen",
  email: "ava@example.com",
  company: "Northwind AI",
  job_title: "CTO",
  website: "https://northwind.example",
  inquiry_type: "Security Assessment",
  message: "We run four agents writing to PostgreSQL and need receipts before our evidence review.",
  consent: true,
  website_hp: "",
  renderedAt: Date.now() - 5000,
};

async function waitForServer(timeoutMs = 60000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(BASE + "/");
      if (res.status === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("production server did not become ready");
}

async function main() {
  let EmbeddedPostgres;
  try {
    ({ default: EmbeddedPostgres } = await import("embedded-postgres"));
  } catch {
    console.error("embedded-postgres is not installed. Run: npm i -D embedded-postgres");
    process.exit(1);
  }
  if (!fs.existsSync(path.join(process.cwd(), ".next", "BUILD_ID"))) {
    console.error("No production build found — run `npm run build` first.");
    process.exit(1);
  }

  const pg = new EmbeddedPostgres({
    databaseDir: path.join(process.cwd(), ".pgdata-test"),
    user: "postgres",
    password: "password",
    port: PG_PORT,
    persistent: false,
  });

  let server;
  const env = {
    DATABASE_URL: `postgresql://postgres:password@localhost:${PG_PORT}/complytic_test`,
    NEXT_PUBLIC_SITE_URL: BASE,
  };

  try {
    console.log("▸ starting embedded PostgreSQL on port", PG_PORT);
    await pg.initialise();
    await pg.start();
    await pg.createDatabase("complytic_test");

    console.log("▸ applying Prisma migrations");
    await run("npx", ["prisma", "migrate", "deploy"], env);

    console.log("▸ starting production server on port", PORT);
    // Fail fast if a previous instance (zombie) still holds the port.
    try {
      await fetch(BASE + "/");
      console.error(`Port ${PORT} is already in use — kill the old server first.`);
      process.exit(1);
    } catch {}

    server = spawn("npx", ["next", "start", "-p", String(PORT)], {
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
      detached: true,
    });
    server.stderr.on("data", (d) => process.stderr.write("[server] " + d));
    await waitForServer();

    console.log("▸ route checks");
    for (const route of [
      "/", "/product", "/how-it-works", "/use-cases", "/security", "/pricing",
      "/services", "/about", "/resources", "/contact", "/book-a-demo", "/roadmap",
      "/privacy-policy", "/terms", "/security-disclosure", "/acceptable-use",
      "/documentation/introduction", "/documentation/hash-chaining",
      "/resources/why-agent-logs-need-verification",
      "/sitemap.xml", "/robots.txt",
    ]) {
      const res = await fetch(BASE + route);
      check(`GET ${route} → 200`, res.status === 200, `got ${res.status}`);
    }
    const missing = await fetch(BASE + "/does-not-exist");
    check("GET /does-not-exist → 404", missing.status === 404, `got ${missing.status}`);

    const { createRequire } = await import("node:module");
    const require2 = createRequire(import.meta.url);
    const { PrismaClient } = require2("@prisma/client");
    const prisma = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });

    console.log("▸ contact endpoint (rate limit: 5 / 10 min per IP)");
    const valid = await post("/api/contact", contactBase);
    check("valid contact → 200 + ref", valid.status === 200 && !!valid.body.refCode, JSON.stringify(valid.body).slice(0, 80));
    check("ref code format CT-XXXXXXXX", /^CT-[0-9A-F]{8}$/.test(valid.body.refCode ?? ""));

    const honey = await post("/api/contact", { ...contactBase, website_hp: "spam-bot-was-here", email: "bot@example.com", name: "Bot" });
    check("honeypot submission rejected (422)", honey.status === 422);

    const fast = await post("/api/contact", { ...contactBase, renderedAt: Date.now(), email: "fast@example.com" });
    check("too-fast submission rejected (422)", fast.status === 422);

    const invalid = await post("/api/contact", { ...contactBase, email: "not-an-email" });
    check("invalid email → 422 + field error", invalid.status === 422 && Object.keys(invalid.body.fieldErrors ?? {}).includes("email"));

    const noConsent = await post("/api/contact", { ...contactBase, consent: false, email: "noconsent@example.com" });
    check("missing consent → 422", noConsent.status === 422);

    const leads = await prisma.lead.count();
    check("exactly 1 lead stored (rejected ones not saved)", leads === 1, `count=${leads}`);

    const stored = await prisma.lead.findFirst();
    check("lead fields persisted", stored?.name === "Ava Chen" && stored?.type === "CONTACT" && stored?.consent === true && (stored?.ipHash ?? "").length === 32);
    check("IP pseudonymised (32-hex hash, raw IP absent)", /^[0-9a-f]{32}$/.test(stored?.ipHash ?? "") && stored.ipHash !== "127.0.0.1");

    const limited = await post("/api/contact", contactBase); // 6th request on this scope
    check("6th contact request rate-limited (429)", limited.status === 429, JSON.stringify(limited.body).slice(0, 80));

    console.log("▸ demo endpoint");
    const demo = await post("/api/demo", {
      name: "Dev User", email: "dev@example.com", company: "Acme", role: "Staff Engineer",
      use_case: "Agents update customer records in Postgres.",
      database: "PostgreSQL 15", timeline: "This quarter", challenges: "No independent audit trail.",
      additional: "", website_hp: "", renderedAt: Date.now() - 4000,
    });
    check("valid demo → 200 + ref", demo.status === 200 && !!demo.body.refCode);
    check("demo lead stored as DEMO", (await prisma.lead.findFirst({ where: { type: "DEMO" } }))?.company === "Acme");

    console.log("▸ inquiries endpoint (newsletter + waitlist)");
    const nl = await post("/api/inquiries", { kind: "newsletter", email: "news@example.com", website_hp: "", renderedAt: Date.now() - 4000 });
    check("newsletter → 200", nl.status === 200 && nl.body.ok === true);
    const nlDup = await post("/api/inquiries", { kind: "newsletter", email: "news@example.com", website_hp: "", renderedAt: Date.now() - 4000 });
    check("duplicate newsletter → 200 duplicate:true", nlDup.status === 200 && nlDup.body.duplicate === true);
    check("exactly 1 newsletter subscriber", (await prisma.newsletterSubscriber.count()) === 1);

    const wl = await post("/api/inquiries", { kind: "waitlist", email: "cloud@example.com", company: "Globex", consent: true, website_hp: "", renderedAt: Date.now() - 4000 });
    check("waitlist → 200 + ref", wl.status === 200 && !!wl.body.refCode);
    check("waitlist entry stored", (await prisma.waitlistEntry.count()) === 1);

    const unknown = await post("/api/inquiries", { kind: "mystery" });
    check("unknown inquiry kind → 400", unknown.status === 400);

    const garbage = await fetch(BASE + "/api/demo", { method: "POST", body: "not-json", headers: { "Content-Type": "application/json" } });
    check("malformed JSON → 400", garbage.status === 400, `got ${garbage.status}`);

    await prisma.$disconnect();
  } finally {
    console.log("▸ teardown");
    if (server && server.pid) {
      // npx spawns a grandchild next-server — kill the whole process group.
      try {
        process.kill(-server.pid, "SIGTERM");
      } catch {
        server.kill("SIGTERM");
      }
    }
    try {
      await pg.stop();
    } catch {}
    fs.rmSync(path.join(process.cwd(), ".pgdata-test"), { recursive: true, force: true });
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  if (failed.length) {
    process.exit(1);
  }
  console.log("ALL E2E CHECKS PASSED");
}

main().catch((err) => {
  console.error("e2e test crashed:", err);
  process.exit(1);
});
