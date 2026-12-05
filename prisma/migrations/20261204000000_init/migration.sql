-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "LeadType" AS ENUM ('CONTACT', 'DEMO', 'SERVICE_INQUIRY');

-- CreateEnum
CREATE TYPE "InquiryType" AS ENUM ('SECURITY_ASSESSMENT', 'IMPLEMENTATION_PILOT', 'ADVANCED_INTEGRATION', 'PRODUCTION_READINESS', 'TECHNICAL_SUPPORT', 'WORKSHOP', 'OSS_TECHNICAL_QUESTION', 'GENERAL');

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "type" "LeadType" NOT NULL,
    "inquiryType" "InquiryType",
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "jobTitle" TEXT,
    "website" TEXT,
    "message" TEXT NOT NULL,
    "useCase" TEXT,
    "databaseEnvironment" TEXT,
    "timeline" TEXT,
    "challenges" TEXT,
    "additionalInfo" TEXT,
    "consent" BOOLEAN NOT NULL,
    "ipHash" TEXT,
    "userAgent" TEXT,
    "refCode" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsletterSubscriber" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NewsletterSubscriber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaitlistEntry" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "consent" BOOLEAN NOT NULL,
    "ipHash" TEXT,
    "userAgent" TEXT,
    "refCode" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WaitlistEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Lead_refCode_key" ON "Lead"("refCode");

-- CreateIndex
CREATE INDEX "Lead_createdAt_idx" ON "Lead"("createdAt");

-- CreateIndex
CREATE INDEX "Lead_email_idx" ON "Lead"("email");

-- CreateIndex
CREATE UNIQUE INDEX "NewsletterSubscriber_email_key" ON "NewsletterSubscriber"("email");

-- CreateIndex
CREATE UNIQUE INDEX "WaitlistEntry_refCode_key" ON "WaitlistEntry"("refCode");

-- CreateIndex
CREATE INDEX "WaitlistEntry_email_idx" ON "WaitlistEntry"("email");

