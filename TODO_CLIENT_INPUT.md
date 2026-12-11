# Items still needed from the business owner

Nothing below was invented. Each item is either hidden in the UI or shows a neutral fallback until you supply it.
Most live in **`lib/site.ts`** (single source of truth) unless noted.

## Must confirm before running ads
1. **Phone number.** The old site used `099537 46052` (top bar, service page) and `+91 99996 91464` (everywhere else). All links now use **+91 99996 91464** as a provisional choice. Confirm which is right, and whether WhatsApp is the same number. (`PHONE_NATIONAL`, `WHATSAPP_NATIONAL` in `lib/site.ts`.)
2. **Live domain.** Is `astrologylight4all.com` connected to this Vercel project? Until told, canonical/OG/sitemap use `https://alfa0.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` in Vercel when the custom domain is live. (The old code also had a typo variant `astrologylight4all`/`astrologylightforall`, so verify the exact spelling.)
3. **Where leads go.** Set SMTP (`EMAIL_USER`/`EMAIL_PASS`) or `RESEND_API_KEY`, and optionally `LEAD_WEBHOOK_URL` (Google Sheet via Apps Script). Without one of these the form shows an error and asks people to use WhatsApp/call.
4. **Tracking IDs.** `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GADS_ID` and conversion labels. See TRACKING.md.

## Facts to confirm (hidden until set)
- Google rating and review count (`rating`, `reviewCount`) and the Google reviews link (`googleReviewsUrl`). Also enables `aggregateRating` in structured data.
- Years of experience (`yearsExperience`). The old site claimed "10+" in some places and 0 in others.
- Qualifications (`qualifications`), not yet displayed anywhere.
- Consultation fees and session length (`pricing.startingFrom`, `pricing.sessionLength`). Until set, pricing shows "Share your birth details for a free initial analysis, then we will confirm the fee."
- Real Google Maps / Business Profile URL (`googleMapsUrl`) and exact map pin (`geo`). The current value is a share.google short link from the old code.
- Office hours (currently 10 AM – 9 PM, Mon–Sun, from the old site).
- Gemstone service details (what is offered, process) for the new Gemstone Consultation page. Current text is general and neutral.
- Data retention period for birth details (privacy page says "only as long as needed"; add a number if you want one).

## Content
- **Testimonials**: add real, permission-cleared reviews to `data/testimonials.ts`. The section stays hidden until at least 3 exist. The earlier hard-coded reviews were removed because they could not be verified (they remain in git history if you can confirm them).
- **2027 Horoscope** service: no specific predictions were supplied, so the page uses a general "yearly guidance by moon sign" structure. Provide content to expand it.
- Photos you are allowed to use (About section uses existing images only).
- **Hindi copy** in `lib/copy.ts` and the Hindi labels on new pages was written for this project; please have a native speaker review it.

## Not done / decisions for you
- **Hindi URLs (`/hi` prefix) and hreflang tags** are not implemented. The EN | हिं toggle now translates the new pages and updates `<html lang>`, and the choice persists, but older pages (about, blog, services detail body) remain largely English. Real `/hi` routing is a larger change; say if you want it next.
- Admin password defaults to `alfa2026` when `ADMIN_PASS` is not set (`app/api/auth/login/route.ts`). Set `ADMIN_PASS` in Vercel, or change the default.
- The old `app/api/submit` (contact form) does not escape HTML in emails; the new `/api/lead` does. Worth fixing there too.
- Lighthouse mobile scores were not measured (no Lighthouse available in the build environment). Run it on the Vercel preview.
