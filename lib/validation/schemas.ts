import { z } from "zod";

/* Shared server-side validation schemas (source of truth for all forms).
   Client-side validation mirrors these but the server always re-validates. */

export const INQUIRY_TYPES = [
  "Security Assessment",
  "Implementation Pilot",
  "Advanced Integration",
  "Production Readiness",
  "Technical Support",
  "Workshop",
  "Open-source / Technical Question",
  "General Inquiry",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

/** Timestamp (ms) injected by the form when it rendered — used to reject
    submissions that arrive implausibly fast for a human. */
const renderedAtCheck = z
  .number({ error: "Invalid submission." })
  .int()
  .refine((ts) => Date.now() - ts >= 1500, {
    message: "Submission rejected.",
  })
  .refine((ts) => Date.now() - ts <= 1000 * 60 * 60 * 12, {
    message: "Submission expired — please reload the page.",
  });

const consentCheck = z.literal(true, {
  error: "Consent is required.",
});

const nameField = z
  .string()
  .trim()
  .min(1, "Name is required.")
  .max(100, "Name must be 100 characters or fewer.");

const emailField = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.")
  .max(254, "Email is too long.");

const optionalShort = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer.`)
    .optional()
    .or(z.literal(""));

const optionalUrl = z
  .string()
  .trim()
  .max(200, "URL is too long.")
  .refine((v) => v === "" || /^https?:\/\/.+\..+/.test(v), {
    message: "Enter a valid URL starting with https://",
  })
  .optional()
  .or(z.literal(""));

const messageField = (label: string, max = 5000) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

/** Shared anti-spam fields present on every form. */
const spamGuard = z.object({
  // Honeypot: real users never see or fill this field.
  website_hp: z
    .string()
    .max(0, "Submission rejected.")
    .optional()
    .or(z.literal("")),
  renderedAt: renderedAtCheck,
});

export const contactSchema = spamGuard.extend({
  name: nameField,
  email: emailField,
  company: optionalShort(120),
  job_title: optionalShort(120),
  website: optionalUrl,
  inquiry_type: z.enum(INQUIRY_TYPES, {
    error: "Select an inquiry type.",
  }),
  message: messageField("Message"),
  consent: consentCheck,
});

export const demoSchema = spamGuard.extend({
  name: nameField,
  email: emailField,
  company: z
    .string()
    .trim()
    .min(1, "Company is required.")
    .max(120, "Company must be 120 characters or fewer."),
  role: z
    .string()
    .trim()
    .min(1, "Role is required.")
    .max(120, "Role must be 120 characters or fewer."),
  use_case: messageField("AI agent use case"),
  database: optionalShort(120),
  timeline: optionalShort(40),
  challenges: optionalShort(3000),
  additional: optionalShort(3000),
  consent: z.literal(true).optional().or(z.literal(false)),
});

export const newsletterSchema = spamGuard.extend({
  email: emailField,
});

export const waitlistSchema = spamGuard.extend({
  email: emailField,
  company: optionalShort(120),
  consent: consentCheck,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type DemoInput = z.infer<typeof demoSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type WaitlistInput = z.infer<typeof waitlistSchema>;
