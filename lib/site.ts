/**
 * Single source of truth for business/contact data.
 * Every component reads from here. Values marked TODO are NOT confirmed:
 * the UI hides the related element when the value is empty/null.
 * Full list of open items: TODO_CLIENT_INPUT.md
 */

// TODO: confirm the correct number (site used 99996 91464 in most places and 099537 46052 in the top bar).
const PHONE_NATIONAL = "9999691464";
// TODO: confirm WhatsApp number is the same as the call number.
const WHATSAPP_NATIONAL = "9999691464";

const fmt = (n: string) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`;

export const SITE = {
  name: "Astrology Light For All",
  shortName: "ALFA",
  astrologer: "Manjul Malhotra",
  // TODO: confirm live domain. Set NEXT_PUBLIC_SITE_URL in Vercel once astrologylight4all.com is connected.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://alfa0.vercel.app").replace(/\/$/, ""),

  phone: {
    display: fmt(PHONE_NATIONAL),
    tel: `+91${PHONE_NATIONAL}`,
  },
  whatsapp: {
    display: fmt(WHATSAPP_NATIONAL),
    number: `91${WHATSAPP_NATIONAL}`, // wa.me format: country code, no +, no leading 0
  },
  email: "astrologylightforall@gmail.com",
  address: {
    street: "10/17, Ground Floor, Subhash Nagar",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110027",
    country: "IN",
    full: "10/17, Ground Floor, Subhash Nagar, New Delhi, Delhi 110027",
  },
  geo: { lat: 28.6441, lng: 77.1082 }, // TODO: verify against the Google Business Profile pin
  hours: {
    text: "Mon–Sun, 10 AM – 9 PM IST",
    opens: "10:00",
    closes: "21:00",
  },
  languages: ["Hindi", "English"],

  social: {
    instagram: "https://www.instagram.com/astrologylight4all",
    youtube: "https://www.youtube.com/@MANJULGMALHOTRA",
  },
  // TODO: real Google Maps / Business Profile URLs
  googleMapsUrl: "https://share.google/aFHmQNSEbUpkLwG6E",
  googleReviewsUrl: "",

  // TODO: confirmed facts. Leave empty/null to hide them everywhere.
  rating: null as number | null,
  reviewCount: null as number | null,
  yearsExperience: null as number | null,
  qualifications: [] as string[],

  // TODO: confirmed pricing. Leave null to show "Share your birth details ... we will confirm the fee".
  pricing: {
    startingFrom: null as string | null, // e.g. "₹501"
    sessionLength: null as string | null, // e.g. "30–45 minutes"
  },
} as const;

export const hasRating = () => SITE.rating !== null && SITE.reviewCount !== null;
