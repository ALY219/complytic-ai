import type { NextRequest } from "next/server";
import { contactSchema, type InquiryType } from "@/lib/validation/schemas";
import { handleLeadPost, leadNotification } from "@/lib/api/leads";
import { prisma } from "@/lib/db";
import { sendLeadNotification } from "@/lib/email/mailer";
import { hardTruncate } from "@/lib/security/sanitize";

/** UI inquiry-type labels → Prisma enum values. */
const INQUIRY_ENUM: Record<InquiryType, "SECURITY_ASSESSMENT" | "IMPLEMENTATION_PILOT" | "ADVANCED_INTEGRATION" | "PRODUCTION_READINESS" | "TECHNICAL_SUPPORT" | "WORKSHOP" | "OSS_TECHNICAL_QUESTION" | "GENERAL"> = {
  "Security Assessment": "SECURITY_ASSESSMENT",
  "Implementation Pilot": "IMPLEMENTATION_PILOT",
  "Advanced Integration": "ADVANCED_INTEGRATION",
  "Production Readiness": "PRODUCTION_READINESS",
  "Technical Support": "TECHNICAL_SUPPORT",
  Workshop: "WORKSHOP",
  "Open-source / Technical Question": "OSS_TECHNICAL_QUESTION",
  "General Inquiry": "GENERAL",
};

export async function POST(req: NextRequest) {
  return handleLeadPost(
    req,
    "contact",
    contactSchema,
    async (data, meta) => {
      await prisma.lead.create({
        data: {
          type: "CONTACT",
          inquiryType: INQUIRY_ENUM[data.inquiry_type as InquiryType],
          name: String(data.name),
          email: String(data.email).toLowerCase(),
          company: (data.company as string) || null,
          jobTitle: (data.job_title as string) || null,
          website: (data.website as string) || null,
          message: hardTruncate(String(data.message), 5000) ?? "",
          consent: true,
          ipHash: meta.ipHash,
          userAgent: meta.userAgent,
          refCode: meta.refCode,
        },
      });
    },
    async (data, refCode) => {
      await sendLeadNotification(leadNotification("contact", data, refCode));
    },
  );
}
