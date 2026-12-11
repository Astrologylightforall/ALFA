import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Noto_Sans_Devanagari } from "next/font/google";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileBar from "@/components/layout/StickyMobileBar";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

import Tracking from "@/components/analytics/Tracking";
import { SITE } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A1111",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Astrologer in Delhi | Vedic Astrology Consultation - ALFA",
    template: "%s | ALFA Astrology",
  },
  description:
    "Vedic astrologer Manjul Malhotra in Subhash Nagar, Delhi. Free initial horoscope analysis, kundali matching, career and marriage guidance, gemstone consultation. Online across India in Hindi and English.",
  alternates: { canonical: "./" },
  authors: [{ name: SITE.astrologer }],
  creator: SITE.astrologer,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: "Astrologer in Delhi | Vedic Astrology Consultation - ALFA",
    description: "Free initial horoscope analysis with Vedic astrologer Manjul Malhotra. Subhash Nagar, Delhi, or online across India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrologer in Delhi | Vedic Astrology Consultation - ALFA",
    description: "Free initial horoscope analysis with Vedic astrologer Manjul Malhotra.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${notoDevanagari.variable} antialiased`}
      >
        <LanguageProvider>
          <Tracking />
          <SchemaMarkup />
          <Header />
          <main className="pt-24 pb-[60px] md:pb-0 min-h-screen">
            {children}
          </main>
          <Footer />
          <StickyMobileBar />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}





