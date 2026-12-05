import type { Metadata } from "next";
import SecurityPage from "@/components/pages/Security";

export const metadata: Metadata = {
  title: "Security & Threat Model — Complytic",
  description: "Complytic's public threat model: bypass paths, key compromise, signing availability and tampering \u2014 with current protections and recommended mitigations.",
};

export default function Page() {
  return <SecurityPage />;
}
