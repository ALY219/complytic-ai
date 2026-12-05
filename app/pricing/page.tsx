import type { Metadata } from "next";
import PricingPage from "@/components/pages/Pricing";

export const metadata: Metadata = {
  title: "Pricing — Complytic",
  description: "Transparent pricing: free open-source core, $500 security review to $8,000 production readiness, support and workshops. All prices in USD.",
};

export default function Page() {
  return <PricingPage />;
}
