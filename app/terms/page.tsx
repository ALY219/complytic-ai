import type { Metadata } from "next";
import TermsPage from "@/components/pages/Terms";

export const metadata: Metadata = {
  title: "Terms of Service — Complytic",
  description: "Complytic terms of service: use of this website, the open-source project and commercial services.",
};

export default function Page() {
  return <TermsPage />;
}
