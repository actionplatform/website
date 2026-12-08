import type { Metadata } from "next";
import { LegalPage, TERMS } from "@/features/legal";

export const metadata: Metadata = {
  title: "Terms of Service · Action Platform",
  description: "The terms for using Action Platform.",
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return <LegalPage source={TERMS} />;
}
