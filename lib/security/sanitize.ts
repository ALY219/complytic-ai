import { createHash } from "crypto";

/* Input sanitization and pseudonymisation helpers.
   React escapes all rendered output by default; these helpers clean data
   before it reaches the database. */

/** Strip null/control characters and normalize whitespace while preserving
    intentional line breaks (max one blank line). */
export function sanitizeText(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t\u00A0]{2,}/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Pseudonymise an IP address before storage — we never store raw IPs. */
export function hashIp(ip: string | null | undefined): string | null {
  if (!ip || ip === "unknown") return null;
  return createHash("sha256").update(`complytic-ip:${ip}`).digest("hex").slice(0, 32);
}

/** Truncate to a hard maximum — defensive even after zod validation. */
export function hardTruncate(input: string | null | undefined, max: number): string | null {
  if (input == null) return null;
  const s = sanitizeText(String(input));
  return s.length > max ? s.slice(0, max) : s;
}
