import type { Metadata } from "next";
import BookADemoPage from "@/components/pages/BookADemo";

export const metadata: Metadata = {
  title: "Book a Demo — Complytic",
  description: "A technical demo, not a sales call: receipt generation on a workflow like yours, the verification walkthrough, and the bypass discussion.",
};

export default function Page() {
  return <BookADemoPage />;
}
