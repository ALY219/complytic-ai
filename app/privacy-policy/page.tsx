import type { Metadata } from "next";
import PrivacyPolicyPage from "@/components/pages/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy — Complytic",
  description: "Complytic privacy policy: what we process, cookies and analytics, retention and your rights.",
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
