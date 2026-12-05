/* In-memory sliding-window rate limiter keyed by `${scope}:${clientKey}`.

   Scope: this protects a single server instance. On multi-instance /
   serverless deployments each instance keeps its own window — for strict
   global limits pair this with a shared store (e.g. Upstash Redis or a
   Postgres table). The window sizes are configurable via env vars.
   See README.md → "Rate limiting". */

type Window = { timestamps: number[] };

const windows = new Map<string, Window>();
let lastCleanup = Date.now();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

function envInt(name: string, fallback: number): number {
  const raw = Number(process.env[name]);
  return Number.isFinite(raw) && raw > 0 ? raw : fallback;
}

export function getRateLimitConfig() {
  return {
    windowMs: envInt("RATE_LIMIT_WINDOW_MS", 10 * 60 * 1000),
    max: envInt("RATE_LIMIT_MAX", 5),
  };
}

export function rateLimit(scope: string, clientKey: string): RateLimitResult {
  const { windowMs, max } = getRateLimitConfig();
  const now = Date.now();
  const key = `${scope}:${clientKey}`;

  // Opportunistic cleanup of expired windows (cheap, runs at most once/minute).
  if (now - lastCleanup > 60_000) {
    lastCleanup = now;
    for (const [k, w] of windows) {
      w.timestamps = w.timestamps.filter((t) => now - t < windowMs);
      if (w.timestamps.length === 0) windows.delete(k);
    }
  }

  const window = windows.get(key) ?? { timestamps: [] };
  window.timestamps = window.timestamps.filter((t) => now - t < windowMs);

  if (window.timestamps.length >= max) {
    const oldest = window.timestamps[0];
    windows.set(key, window);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }

  window.timestamps.push(now);
  windows.set(key, window);
  return {
    allowed: true,
    remaining: max - window.timestamps.length,
    retryAfterSeconds: 0,
  };
}
