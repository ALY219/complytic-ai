
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ZodError, type ZodSchema } from "zod";

import { rateLimit } from "@/lib/security/rate-limit";
import { hashIp, hardTruncate } from "@/lib/security/sanitize";
import { clientIpFrom, makeRefCode, safeUserAgent } from "@/lib/utils";

/* Shared pipeline for all lead-capture endpoints:
   rate limit → parse JSON → anti-spam → validate → store → notify.
   Every failure path returns a safe, non-internal error message. */

export type LeadKind = "contact" | "demo" | "newsletter" | "waitlist";

interface FieldErrors {
  [field: string]: string;
}

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status });
}

/** Safely identify Prisma known request errors without importing Prisma classes. */
function isPrismaKnownRequestError(
  error: unknown,
): error is Error & { code: string } {
  return (
    error instanceof Error &&
    error.name === "PrismaClientKnownRequestError" &&
    "code" in error &&
    typeof error.code === "string"
  );
}

/** Safely identify Prisma initialization errors. */
function isPrismaInitializationError(error: unknown): error is Error {
  return (
    error instanceof Error &&
    error.name === "PrismaClientInitializationError"
  );
}

export async function handleLeadPost(
  req: NextRequest,
  scope: LeadKind,
  schema: ZodSchema,
  store: (
    data: Record<string, unknown>,
    meta: {
      ipHash: string | null;
      userAgent: string | null;
      refCode: string;
    },
  ) => Promise<void>,
  notify: (
    data: Record<string, unknown>,
    refCode: string | null,
  ) => Promise<void>,
  /** Pre-parsed body (used when the caller already consumed req.json()). */
  preparsed?: unknown,
): Promise<NextResponse> {
  const ip = clientIpFrom(req.headers);
  const userAgent = safeUserAgent(req.headers);

  // 1. Rate limit (per endpoint, per client).
  const limit = rateLimit(scope, ip);

  if (!limit.allowed) {
    return json(429, {
      error: `Too many requests — please try again in ${limit.retryAfterSeconds} seconds.`,
    });
  }

  // 2. Parse JSON body (once — bodies are single-consumption).
  let raw: Record<string, unknown>;

  try {
    const body = preparsed ?? (await req.json());

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return json(400, { error: "Invalid request body." });
    }

    raw = body as Record<string, unknown>;
  } catch {
    return json(400, { error: "Invalid request body." });
  }

  // 3. Validate (anti-spam fields are part of the schema).
  let data: Record<string, unknown>;

  try {
    data = schema.parse(raw) as Record<string, unknown>;
  } catch (err) {
    if (err instanceof ZodError) {
      const fieldErrors: FieldErrors = {};

      for (const issue of err.issues) {
        const key = issue.path.join(".") || "form";

        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      return json(422, {
        error: "Validation failed.",
        fieldErrors,
      });
    }

    return json(400, { error: "Invalid submission." });
  }

  const refCode = makeRefCode(scope + ":" + JSON.stringify(data));

  // 4. Store. Database problems surface as a generic 500 — details stay in logs.
  try {
    await store(data, {
      ipHash: hashIp(ip),
      userAgent,
      refCode,
    });
  } catch (err) {
    // Unique constraint (e.g. already subscribed).
    if (
      isPrismaKnownRequestError(err) &&
      err.code === "P2002"
    ) {
      return json(200, {
        ok: true,
        refCode,
        duplicate: true,
      });
    }

    console.error(
      `[api/${scope}] database error:`,
      err instanceof Error ? err.message : err,
    );

    // Database initialization / connection failure.
    if (isPrismaInitializationError(err)) {
      return json(503, {
        error:
          "The submission service is temporarily unavailable — please try again later.",
      });
    }

    return json(500, {
      error: "Something went wrong — please try again later.",
    });
  }

  // 5. Notify (best-effort; failures logged, never returned to the client).
  try {
    await notify(data, refCode);
  } catch (err) {
    console.error(
      `[api/${scope}] notification error:`,
      err instanceof Error ? err.message : err,
    );
  }

  return json(200, { ok: true, refCode });
}

/** Compose the email body for lead notifications. */
export function leadNotification(
  kind: string,
  data: Record<string, unknown>,
  refCode: string | null,
) {
  const labels: Record<string, string> = {
    name: "Name",
    email: "Email",
    company: "Company",
    job_title: "Job title",
    website: "Website",
    inquiry_type: "Inquiry type",
    message: "Message",
    use_case: "AI agent use case",
    database: "Database environment",
    timeline: "Timeline",
    challenges: "Current security / audit challenges",
    additional: "Additional information",
  };

  const lines = Object.entries(data)
    .filter(
      ([key]) => !["consent", "website_hp", "renderedAt"].includes(key),
    )
    .map(
      ([key, value]) =>
        `${labels[key] ?? key}: ${hardTruncate(String(value), 4000) ?? ""}`,
    );

  return {
    subject: `[Complytic ${kind}] New submission ${refCode ?? ""}`.trim(),
    lines,
    refCode: refCode ?? "",
  };
}
