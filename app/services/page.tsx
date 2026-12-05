import type { Metadata } from "next";
import ServicesPage from "@/components/pages/Services";

export const metadata: Metadata = {
  title: "Services — Complytic",
  description: "Security reviews, assessments, implementation pilots, production readiness, support and workshops \u2014 each with explicit scope and exclusions.",
};

export default function Page() {
  return <ServicesPage />;
}
