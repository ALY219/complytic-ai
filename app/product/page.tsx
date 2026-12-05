import type { Metadata } from "next";
import ProductPage from "@/components/pages/Product";

export const metadata: Metadata = {
  title: "Product — Complytic",
  description: "Complytic turns supported AI agent database operations into signed, hash-linked execution receipts \u2014 verifiable independently, without vendor trust.",
};

export default function Page() {
  return <ProductPage />;
}
