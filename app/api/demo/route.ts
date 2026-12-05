import type { NextRequest } from "next/server";
import { demoSchema } from "@/lib/validation/schemas";
import { handleLeadPost, leadNotification } from "@/lib/api/leads";
import { prisma } from "@/lib/db";
import { sendLeadNotification } from "@/lib/email/mailer";
import { hardTruncate } from "@/lib/security/sanitize";

export async function POST(req: NextRequest) {
  return handleLeadPost(
    req,
    "demo",
    demoSchema,
    async (data, meta) => {
      await prisma.lead.create({
        data: {
          type: "DEMO",
          inquiryType: null,
          name: String(data.name),
          email: String(data.email).toLowerCase(),
          company: String(data.company),
          jobTitle: String(data.role),
          website: null,
          message: hardTruncate(String(data.use_case), 5000) ?? "",
          useCase: hardTruncate(String(data.use_case), 5000),
          databaseEnvironment: (data.database as string) || null,
          timeline: (data.timeline as string) || null,
          challenges: (data.challenges as string) || null,
          additionalInfo: (data.additional as string) || null,
          consent: false,
          ipHash: meta.ipHash,
          userAgent: meta.userAgent,
          refCode: meta.refCode,
        },
      });
    },
    async (data, refCode) => {
      await sendLeadNotification(leadNotification("demo request", data, refCode));
    },
  );
}
