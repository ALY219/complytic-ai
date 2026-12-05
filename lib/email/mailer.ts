import nodemailer from "nodemailer";

/* Configurable email notifications.
   When SMTP_HOST is not configured, notifications are skipped and the
   submission is still stored — email failure never fails the request. */

interface LeadNotification {
  subject: string;
  lines: string[];
  refCode: string;
}

function isConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST);
}

export async function sendLeadNotification(n: LeadNotification): Promise<void> {
  if (!isConfigured()) {
    console.info("[email] SMTP not configured — notification skipped.");
    return;
  }

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: String(process.env.SMTP_SECURE ?? "false") === "true",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASSWORD
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
        : undefined,
  });

  const to = process.env.NOTIFY_EMAIL;
  if (!to) {
    console.warn("[email] NOTIFY_EMAIL not set — notification skipped.");
    return;
  }

  const body = [
    `Reference: ${n.refCode}`,
    "",
    ...n.lines,
    "",
    "— Complytic website",
  ].join("\n");

  // Email failure must never fail the lead capture — log and continue.
  try {
    await transport.sendMail({
      from: process.env.NOTIFY_FROM ?? to,
      to,
      subject: n.subject,
      text: body,
    });
  } catch (err) {
    console.error("[email] sendMail failed:", err instanceof Error ? err.message : err);
  }
}
