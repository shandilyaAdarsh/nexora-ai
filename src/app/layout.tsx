import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/supabase/config";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NEXORA AI — Think Beyond Automation.",
    template: "%s | NEXORA AI",
  },
  description:
    "Connect your systems, deploy intelligent workflows, orchestrate AI agents, and understand your operations through one unified concept SaaS platform.",
  keywords: [
    "NEXORA AI",
    "AI workflow automation",
    "AI agent orchestration",
    "enterprise intelligence platform",
    "visual workflow builder",
    "concept SaaS",
  ],
  authors: [{ name: "NEXORA AI (G8G Agency Concept)" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "NEXORA AI",
    title: "NEXORA AI — Think Beyond Automation.",
    description:
      "Concept enterprise AI SaaS platform uniting intelligent workflows, AI agent management, and operational clarity.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA AI — Think Beyond Automation.",
    description:
      "Concept enterprise AI SaaS platform uniting intelligent workflows, AI agent management, and operational clarity.",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-dvh bg-[#08090D] text-[#F5F5FA] antialiased selection:bg-[#9C7BFF]/35 selection:text-white">
        <div className="nexora-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
