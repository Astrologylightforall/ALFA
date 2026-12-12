"use client";

import Script from "next/script";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/tracking";

import { usePathname } from "next/navigation";
import { GTM_ID as GTM, GA4_ID as GA4, ADS_ID as ADS } from "@/lib/ids";

/**
 * Loads GTM (if NEXT_PUBLIC_GTM_ID) or gtag.js (GA4 + Google Ads). Renders nothing when no IDs are set.
 * Consent-aware: if localStorage "alfa-consent" is "denied", nothing loads.
 */
export default function Tracking() {
  const pathname = usePathname();
  useEffect(() => {
    captureAttribution();
  }, []);

  // Never track the admin area or the private consultation room.
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/consultation-room")) return null;
  if (typeof window !== "undefined" && localStorage.getItem("alfa-consent") === "denied") return null;

  // GA4 is sent directly with gtag.js; GTM (if set) stays loaded for Google Ads and other tags.
  // Do NOT also add a GA4 configuration or GA4 event tag in GTM, or every hit would be counted twice.
  const first = GA4 || ADS;
  return (
    <>
      {GTM && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id=${GTM}';f.parentNode.insertBefore(j,f);`}
        </Script>
      )}
      {first && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${first}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('js',new Date());${GA4 ? `gtag('config','${GA4}');` : ""}${!GTM && ADS ? `gtag('config','${ADS}');` : ""}`}
          </Script>
        </>
      )}
    </>
  );
}
