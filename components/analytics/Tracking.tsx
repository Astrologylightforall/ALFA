"use client";

import Script from "next/script";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/tracking";

const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const GA4 = process.env.NEXT_PUBLIC_GA4_ID;
const ADS = process.env.NEXT_PUBLIC_GADS_ID;

/**
 * Loads GTM (if NEXT_PUBLIC_GTM_ID) or gtag.js (GA4 + Google Ads). Renders nothing when no IDs are set.
 * Consent-aware: if localStorage "alfa-consent" is "denied", nothing loads.
 */
export default function Tracking() {
  useEffect(() => {
    captureAttribution();
  }, []);

  if (typeof window !== "undefined" && localStorage.getItem("alfa-consent") === "denied") return null;

  if (GTM) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id=${GTM}';f.parentNode.insertBefore(j,f);`}
      </Script>
    );
  }

  const first = GA4 || ADS;
  if (!first) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${first}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('js',new Date());${GA4 ? `gtag('config','${GA4}');` : ""}${ADS ? `gtag('config','${ADS}');` : ""}`}
      </Script>
    </>
  );
}
