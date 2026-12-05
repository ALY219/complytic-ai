import { createHash, randomBytes } from "crypto";

export const SITE_CONFIG = {
  name: "Complytic",
  position: "Cryptographic Proof for AI Agent Execution",
  githubUrl: "https://github.com/ALY219/complytic-receipts",
} as const;

/** Client IP from proxy headers (Vercel / nginx style). */
export function clientIpFrom(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/** Short public reference code shown to submitters, derived from payload
    digest + randomness — no personal data is recoverable from it. */
export function makeRefCode(payloadDigest: string): string {
  const digest = createHash("sha256")
    .update(payloadDigest + ":" + randomBytes(8).toString("hex"))
    .digest("hex");
  return `CT-${digest.slice(0, 8).toUpperCase()}`;
}

/** Normalized user-agent for storage (length-capped). */
export function safeUserAgent(headers: Headers): string | null {
  const ua = headers.get("user-agent") ?? "";
  return ua ? ua.slice(0, 300) : null;
}
