import type { Metadata } from "next";
import RoadmapPage from "@/components/pages/Roadmap";

export const metadata: Metadata = {
  title: "Roadmap — Complytic",
  description: "What works today, what is in development and what is planned \u2014 current capabilities verified against the repository, never promised dates.",
};

export default function Page() {
  return <RoadmapPage />;
}
