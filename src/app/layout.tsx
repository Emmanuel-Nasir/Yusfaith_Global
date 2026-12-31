import type { Metadata, Viewport } from "next";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HelpChat from "@/components/help/HelpChat";
import { BETA, SITE_URL } from "@/data/company";

export const metadata: Metadata = {
  title: "Yusfaith Global Enterprises",
  description:
    "Discover Yusfaith Global Enterprises and our businesses across cement distribution, building materials, logistics, real estate, and bakery services.",
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  // The picture shown when a link is shared on WhatsApp, Facebook and so on
  openGraph: {
    type: "website",
    siteName: "Yusfaith Global Enterprises",
    locale: "en_NG",
    images: [{ url: "/images/corporate/share.jpg", width: 1200, height: 630, alt: "Yusfaith Global Enterprises head office in Abeokuta" }],
  },
  twitter: { card: "summary_large_image" },
  applicationName: "Yusfaith",
  // Keep the test version out of Google
  robots: BETA.on ? { index: false, follow: false } : undefined,
  appleWebApp: { capable: true, title: "Yusfaith", statusBarStyle: "default" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0f1a3d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {BETA.on && (
          <p className="bg-[#ef850f] px-4 py-2 text-center text-sm font-semibold text-[#0f1a3d]">
            Test version. Please don&apos;t call the numbers on this site or place a real order.
          </p>
        )}
        <Navbar />
        {children}
        <Footer />
        <HelpChat />
      </body>
    </html>
  );
}