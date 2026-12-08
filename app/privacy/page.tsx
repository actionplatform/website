import type { Metadata } from "next";
import { LegalPage, PRIVACY } from "@/features/legal";

export const metadata: Metadata = {
  title: "Privacy Policy · Action Platform",
  description: "What Action Platform and this website do with data.",
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return <LegalPage source={PRIVACY} />;
}
