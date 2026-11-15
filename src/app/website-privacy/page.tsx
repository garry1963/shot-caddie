import type { Metadata } from "next";
import { WebsitePrivacyContent } from "@/components/sites/caddiewizard/StaticPages";

export const metadata: Metadata = {
  title: "Website Privacy Policy — Caddie Wizard",
  description:
    "Privacy, analytics, local storage, support, payments and deletion information for the Caddie Wizard website.",
};

export default function WebsitePrivacyPage() {
  return <WebsitePrivacyContent />;
}
