import type { Metadata } from "next";
import HowItWorksPage from "@/components/pages/HowItWorks";

export const metadata: Metadata = {
  title: "How It Works — Complytic",
  description: "From agent action to verifiable record: intent receipts, signing, hash chaining and independent verification, with an interactive tamper demonstration.",
};

export default function Page() {
  return <HowItWorksPage />;
}
