import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/sites/caddiewizard/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://caddiewizard.golf"),
  title: "Shot Caddie — PGA 2K25 Calculator",
  description:
    "Browser-based PGA 2K25 shot adjustment calculator for wind, elevation, surface, and side-hill lie.",
  icons: {
    icon: "/sites/caddiewizard/favicon.ico",
    apple: "/sites/caddiewizard/icons/apple-touch-icon.png",
  },
  openGraph: {
    title: "Shot Caddie — PGA 2K25 Calculator",
    description:
      "Browser-based PGA 2K25 shot adjustment calculator for wind, elevation, surface, and side-hill lie.",
    images: ["/sites/caddiewizard/images/og-image.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body
        className="min-h-full flex flex-col bg-[var(--cw-bg)] text-[var(--cw-fg)]"
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
