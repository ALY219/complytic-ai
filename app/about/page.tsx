import type { Metadata } from "next";
import AboutPage from "@/components/pages/About";

export const metadata: Metadata = {
  title: "About — Complytic",
  description: "Complytic exists because trust in autonomous software should come from evidence, not assertions. Our philosophy: evidence over prevention, honesty over marketing.",
};

export default function Page() {
  return <AboutPage />;
}
