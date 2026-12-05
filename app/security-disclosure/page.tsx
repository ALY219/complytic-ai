import type { Metadata } from "next";
import SecurityDisclosurePage from "@/components/pages/SecurityDisclosure";

export const metadata: Metadata = {
  title: "Security Disclosure — Complytic",
  description: "Coordinated vulnerability disclosure for Complytic: how to report, scope, our process and what we ask of researchers.",
};

export default function Page() {
  return <SecurityDisclosurePage />;
}
