import type { Metadata } from "next";
import { AndroidPrivacyContent } from "@/components/sites/caddiewizard/StaticPages";

export const metadata: Metadata = {
  title: "Android App Privacy Policy — Caddie Wizard",
  description:
    "Privacy policy for the Caddie Wizard Android app distributed through Google Play, including local settings, deletion, permissions and purchases.",
};

export default function AndroidPrivacyPage() {
  return <AndroidPrivacyContent />;
}
