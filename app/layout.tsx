import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileBar from "@/components/layout/StickyMobileBar";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

import Tracking from "@/components/analytics/Tracking";
import { SITE } from "@/lib/site";
import { GTM_ID } from "@/lib/ids";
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FBF8F2",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Astrologer in Delhi | Vedic Astrology Consultation - ALFA",
    template: "%s | ALFA Astrology",
  },
  description:
    "Consult Vedic astrologer Manjul Malhotra in Subhash Nagar, Delhi. Free initial horoscope analysis, kundali matching, career and marriage guidance.",
  alternates: { canonical: "/" },
  applicationName: SITE.name,
  // Google Search Console "HTML tag" verification. Set NEXT_PUBLIC_GSC_VERIFICATION to the content value only.
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "it3RGxuM1N4R5nLx0QytO3G0fQHwTU0YIjMdJhrYrC8" },
  category: "Astrology",
  authors: [{ name: SITE.astrologer }],
  creator: SITE.astrologer,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: "Astrologer in Delhi | Vedic Astrology Consultation - ALFA",
    description: "Free initial horoscope analysis with Vedic astrologer Manjul Malhotra. Subhash Nagar, Delhi, or online across India.",
    url: "/",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('alfa-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}" }} />
      </head>
      <body
        className={`${cormorant.variable} ${dmSans.variable} antialiased`}
      >
          {GTM_ID && (
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
            </noscript>
          )}
          <Tracking />
          <SchemaMarkup />
          <Header />
          <main className="pt-24 pb-[60px] md:pb-0 min-h-screen">
            {children}
          </main>
          <Footer />
          <StickyMobileBar />
          <FloatingWhatsApp />
      </body>
    </html>
  );
}





