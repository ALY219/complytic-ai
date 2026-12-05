import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { newsletterSchema, waitlistSchema } from "@/lib/validation/schemas";
import { handleLeadPost, leadNotification } from "@/lib/api/leads";
import { prisma } from "@/lib/db";
import { sendLeadNotification } from "@/lib/email/mailer";

/* General inquiries endpoint:
   POST /api/inquiries  { kind: "newsletter" | "waitlist", ...fields }
   The body is parsed once here and handed to the shared lead pipeline. */

const inquiryEnvelope = z.object({
  kind: z.enum(["newsletter", "waitlist"]),
});

export async function POST(req: NextRequest) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const envelope = inquiryEnvelope.safeParse(raw);
  if (!envelope.success) {
    return NextResponse.json({ error: "Unknown inquiry kind." }, { status: 400 });
  }

  if (envelope.data.kind === "newsletter") {
    return handleLeadPost(
      req,
      "newsletter",
      newsletterSchema.extend({ kind: z.literal("newsletter") }),
      async (data, meta) => {
        await prisma.newsletterSubscriber.create({
          data: {
            email: String(data.email).toLowerCase(),
            ipHash: meta.ipHash,
          },
        });
      },
      async (data, refCode) => {
        await sendLeadNotification(leadNotification("newsletter", data, refCode));
      },
      raw,
    );
  }

  return handleLeadPost(
    req,
    "waitlist",
    waitlistSchema.extend({ kind: z.literal("waitlist") }),
    async (data, meta) => {
      await prisma.waitlistEntry.create({
        data: {
          email: String(data.email).toLowerCase(),
          company: (data.company as string) || null,
          consent: true,
          ipHash: meta.ipHash,
          userAgent: meta.userAgent,
          refCode: meta.refCode,
        },
      });
    },
    async (data, refCode) => {
      await sendLeadNotification(leadNotification("waitlist", data, refCode));
    },
    raw,
  );
}
