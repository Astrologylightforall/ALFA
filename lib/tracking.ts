"use client";

import { GTM_ID } from "@/lib/ids";

export type TrackEventName =
  | "booking_start"
  | "booking_slot_selected"
  | "booking_submit"
  | "generate_lead"
  | "whatsapp_click"
  | "call_click"
  | "email_click"
  | "lead_form_submit"
  | "directions_click"
  | "cta_click";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Single helper: pushes to dataLayer (GTM) and gtag (GA4/Ads). Safe when no IDs are configured. */
export function trackEvent(event: TrackEventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, page_path: window.location.pathname, ...params };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
  // gtag.js (when GTM is not used). With GTM, gtag is a dataLayer shim and would double-send, so only call if GTM absent.
  if (typeof window.gtag === "function" && !GTM_ID) {
    const { event: _e, ...rest } = payload;
    void _e;
    window.gtag("event", event, rest);
  }
  if (event === "whatsapp_click") fireAdsConversion("whatsapp");
  if (event === "call_click") fireAdsConversion("call");
}

/**
 * Google Ads conversion via gtag (only when NOT using GTM; with GTM, build the conversions in GTM instead).
 * Labels come from NEXT_PUBLIC_GADS_LABEL_LEAD / _WHATSAPP / _CALL and NEXT_PUBLIC_GADS_ID.
 */
export function fireAdsConversion(kind: "lead" | "whatsapp" | "call") {
  if (typeof window === "undefined" || typeof window.gtag !== "function" || GTM_ID) return;
  const id = process.env.NEXT_PUBLIC_GADS_ID;
  const label =
    kind === "lead" ? process.env.NEXT_PUBLIC_GADS_LABEL_LEAD :
    kind === "whatsapp" ? process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP :
    process.env.NEXT_PUBLIC_GADS_LABEL_CALL;
  if (id && label) window.gtag("event", "conversion", { send_to: `${id}/${label}` });
}

/* ---------- Campaign attribution (gclid, gbraid, wbraid, utm_*) kept 90 days ---------- */
const KEYS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const STORE = "alfa_attribution";
const TTL = 90 * 24 * 60 * 60 * 1000;

export type Attribution = Partial<Record<(typeof KEYS)[number], string>>;

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const url = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    KEYS.forEach((k) => {
      const v = url.get(k);
      if (v) found[k] = v.slice(0, 200);
    });
    if (Object.keys(found).length === 0) return;
    localStorage.setItem(STORE, JSON.stringify({ at: Date.now(), data: found }));
    document.cookie = `${STORE}=${encodeURIComponent(JSON.stringify(found))}; max-age=${TTL / 1000}; path=/; SameSite=Lax`;
  } catch {}
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORE);
    if (!raw) return {};
    const { at, data } = JSON.parse(raw);
    if (Date.now() - at > TTL) {
      localStorage.removeItem(STORE);
      return {};
    }
    return data as Attribution;
  } catch {
    return {};
  }
}
