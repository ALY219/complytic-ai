import type { Metadata } from "next";
import AcceptableUsePage from "@/components/pages/AcceptableUse";

export const metadata: Metadata = {
  title: "Acceptable Use Policy — Complytic",
  description: "Acceptable use policy for the Complytic website, forms and software.",
};

export default function Page() {
  return <AcceptableUsePage />;
}
