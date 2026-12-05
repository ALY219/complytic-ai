import type { ComponentType } from "react";

import WhyAgentLogsNeedVerification from "@/content/blog/why-agent-logs-need-verification.mdx";
import HashChainedReceiptsExplained from "@/content/blog/hash-chained-receipts-explained.mdx";
import GovernanceVsAuditability from "@/content/blog/governance-vs-auditability.mdx";
import DatabaseBypassRisks from "@/content/blog/database-bypass-risks.mdx";
import BuildingTrustAutonomousAi from "@/content/blog/building-trust-autonomous-ai.mdx";

export interface ArticleMeta {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  readMinutes: number;
  excerpt: string;
}

export interface ArticleEntry {
  meta: ArticleMeta;
  Component: ComponentType;
}

export const ARTICLES: ArticleEntry[] = [
  {
    meta: { slug: "why-agent-logs-need-verification", title: "Why AI Agent Logs Need Cryptographic Verification", category: "ai-agent-security", categoryLabel: "AI Agent Security", readMinutes: 6, excerpt: "AI Agent Security Why AI Agent Logs Need Cryptographic Verification By the Complytic team \u00b7 6 min read Every audit of software behavior eventually meets the same question: where is" },
    Component: WhyAgentLogsNeedVerification,
  },
  {
    meta: { slug: "hash-chained-receipts-explained", title: "Understanding Hash-Chained Execution Receipts", category: "cryptographic-verification", categoryLabel: "Cryptographic Verification", readMinutes: 7, excerpt: "Cryptographic Verification Understanding Hash-Chained Execution Receipts By the Complytic team \u00b7 7 min read Hash chains are one of cryptography's quiet workhorses: a construction s" },
    Component: HashChainedReceiptsExplained,
  },
  {
    meta: { slug: "governance-vs-auditability", title: "The Difference Between AI Governance and Runtime Auditability", category: "ai-governance", categoryLabel: "AI Governance", readMinutes: 6, excerpt: "AI Governance The Difference Between AI Governance and Runtime Auditability By the Complytic team \u00b7 6 min read Organizations preparing for AI regulation tend to buy governance firs" },
    Component: GovernanceVsAuditability,
  },
  {
    meta: { slug: "database-bypass-risks", title: "How to Think About Database Bypass Risks in AI Agents", category: "engineering-tutorials", categoryLabel: "Engineering Tutorials", readMinutes: 7, excerpt: "Engineering Tutorials How to Think About Database Bypass Risks in AI Agents By the Complytic team \u00b7 7 min read Teams evaluating execution receipts for agents usually ask the right " },
    Component: DatabaseBypassRisks,
  },
  {
    meta: { slug: "building-trust-autonomous-ai", title: "Building Trust in Autonomous AI Systems", category: "security-research", categoryLabel: "Security Research", readMinutes: 6, excerpt: "Security Research Building Trust in Autonomous AI Systems By the Complytic team \u00b7 6 min read How does a society extend trust to software that acts on its own judgment? We have solv" },
    Component: BuildingTrustAutonomousAi,
  },
];

export function getArticle(slug: string): ArticleEntry | undefined {
  return ARTICLES.find((a) => a.meta.slug === slug);
}
