import type { Metadata } from "next";
import ContactPage from "@/components/pages/Contact";

export const metadata: Metadata = {
  title: "Contact — Complytic",
  description: "Contact the team behind Complytic: assessments, pilots, integrations, support, workshops \u2014 or technical questions about the open-source core.",
};

export default function Page() {
  return <ContactPage />;
}
