import type { Metadata } from "next";
import UseCasesPage from "@/components/pages/UseCases";

export const metadata: Metadata = {
  title: "Use Cases — Complytic",
  description: "AI agent auditability, financial workflows, incident investigation and vendor due diligence \u2014 where verifiable execution records matter.",
};

export default function Page() {
  return <UseCasesPage />;
}
