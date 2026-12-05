import type { Metadata } from "next";
import HomePage from "@/components/pages/Home";

export const metadata: Metadata = {
  title: "Complytic — Trust What Your AI Agents Execute",
  description: "Tamper-evident execution records for AI agent database operations. Open-source core, paid security assessments and implementation services.",
};

export default function Page() {
  return <HomePage />;
}
