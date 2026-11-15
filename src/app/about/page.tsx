import type { Metadata } from "next";
import { AboutPageContent } from "@/components/sites/caddiewizard/StaticPages";

export const metadata: Metadata = {
  title: "About Caddie Wizard — Created by AddictTV",
  description:
    "Caddie Wizard was developed by streamer AddictTV. Access is temporarily free. Open the YouTube channel using the AddictTV button in the calculator header.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
