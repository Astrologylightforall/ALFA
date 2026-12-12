# Tracking and Google Ads setup

Everything is driven by environment variables (see `.env.example`). With none set, the site works and tracking is simply off.

## What fires, and where

All events go through one helper, `trackEvent()` in `lib/tracking.ts`. It pushes to `window.dataLayer` and, when GTM is **not** used, also calls `gtag()`.

| Event | Fires when | `location` parameter examples |
|---|---|---|
| `whatsapp_click` | any WhatsApp link | `hero`, `sticky_bar`, `floating_button`, `footer`, `service_<slug>`, `lp_hero`, `lp_header` |
| `call_click` | any `tel:` link | `top_bar`, `hero`, `sticky_bar`, `footer`, `cta_banner`, `service_page` |
| `email_click` | any `mailto:` link | `footer` |
| `directions_click` | Get Directions | `location`, `lp_<slug>_location` |
| `lead_form_submit` | lead form accepted by the server (just before redirect to `/thank-you`) | `hero_form`, `cta_banner_form`, `lp_<slug>`, `free_analysis_page`, `service_<slug>_form` |
| `cta_click` | header "Book Free Consultation"; `thank_you_view` on the thank-you page | `header`, `mobile_menu` |

WhatsApp messages carry a `(Source: <location>)` suffix so you can see where a chat came from.

Click IDs and UTMs (`gclid`, `gbraid`, `wbraid`, `utm_source/medium/campaign/term/content`) are saved in localStorage and a cookie for 90 days on first visit and sent with every lead (visible in the lead email / webhook payload).

## Option A: Google Tag Manager (recommended)

1. Set `NEXT_PUBLIC_GTM_ID`.
2. In GTM create a **Custom Event** trigger for each event name above (`whatsapp_click`, `call_click`, `lead_form_submit`).
3. Create a **Google Ads Conversion Tracking** tag per trigger and a **Conversion Linker** tag (All Pages). Optionally a GA4 config tag with `GA4` event tags.
4. Primary conversions in Google Ads: `whatsapp_click`, `lead_form_submit`, `call_click`. Mark `directions_click` and `email_click` as secondary.

## Option B: gtag.js without GTM

1. Set `NEXT_PUBLIC_GA4_ID` and/or `NEXT_PUBLIC_GADS_ID`.
2. In Google Ads create conversion actions, copy each **conversion label**, and set `NEXT_PUBLIC_GADS_LABEL_LEAD`, `..._WHATSAPP`, `..._CALL`.
3. The lead conversion fires once on `/thank-you`; WhatsApp and call conversions fire on click.

Do not set a GTM ID and Ads labels together, or conversions will be double counted.

## Testing with Tag Assistant

1. Open https://tagassistant.google.com, click **Add domain**, enter the site URL (add `?gclid=test123` to test attribution).
2. In the connected tab: click a WhatsApp button, a Call button and Get Directions; each should show the matching event in the left panel with its `location`.
3. Submit the form with test data (name, a valid 10-digit mobile starting 6–9, consent ticked). You should see `lead_form_submit`, then the `/thank-you` page. Confirm the lead email arrives and contains the `gclid`.
4. In Google Ads → Goals, Conversions, status becomes "Recording conversions" after the first real event (can take up to 24h).
5. DevTools check without any tool: in the console run `dataLayer` and confirm the events above are present.

## Consent

Nothing loads if `localStorage["alfa-consent"] === "denied"`. No cookie banner is shipped; add one only if required for your audience and have it set that key.

## Google Search Console and Google Analytics 4 setup

**Search Console** (needs the owner's Google login)
1. Open Search Console, choose "URL prefix" and enter the live site address (it must match `NEXT_PUBLIC_SITE_URL`).
2. Pick the "HTML tag" method and copy only the `content` value into `NEXT_PUBLIC_GSC_VERIFICATION` in Vercel. Redeploy, then click Verify.
   (A "Domain" property verified by DNS needs no code change.)
3. Under Sitemaps, submit `sitemap.xml`. It is also listed in `robots.txt`.
4. Link Search Console to GA4 under GA4 Admin, Product links.

**Google Analytics 4**
1. Create a GA4 property and a Web data stream for the live address.
2. Copy the Measurement ID (`G-XXXXXXXXXX`) into `NEXT_PUBLIC_GA4_ID` in Vercel and redeploy.
3. Check Realtime while you open the site. Events `lead_form_submit`, `whatsapp_click` and `call_click` appear under Events; mark them as key events.

## Google Tag Manager (container GTM-WBF8LRG2) and GA4

The site loads GTM-WBF8LRG2 and sends GA4 (`G-XB0JNSVWBS`) **directly** with gtag.js on every public page (never on /admin or
/consultation-room). **Do not add a GA4 Configuration or GA4 Event tag in GTM**, or every hit is counted twice. Use GTM for Google Ads
conversion tags. The `dataLayer` events below are still pushed for GTM triggers. In GA4 the events arrive on their own;
in GTM (Ads only):

1. The site pushes these `dataLayer` events (they also go to GA4 directly):

| Event | When it fires | Parameters |
|---|---|---|
| `booking_start` | first interaction on /book | location |
| `booking_slot_selected` | a time is chosen | time |
| `booking_submit` | booking request accepted | service, mode |
| `generate_lead` | /thank-you opens after a booking or a form (once per session) | lead_source (`booking` or `form`), transaction_id |
| `lead_form_submit` | lead form sent | location |
| `whatsapp_click`, `call_click`, `email_click` | contact links tapped | location |
| `cta_click`, `directions_click` | buttons | location |

2. **Mark key events (conversions) in GA4**: Admin, Events, toggle "Mark as key event" for `generate_lead`, `booking_submit`,
   `whatsapp_click` and `call_click` (they appear after they have fired once).
3. **Google Ads conversions**: create a Conversion Linker tag (All Pages) and Ads Conversion tags triggered by `generate_lead`
   (lead), `whatsapp_click` and `call_click`. In GTM use Preview mode to confirm each fires once.

GA4 events use the same names as the table, so reports and key events line up.
