/** Public tracking IDs. These are not secrets (they are visible in any page source). Env vars override them. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-WBF8LRG2";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "";
export const ADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "";
