export interface LandingPage {
  slug: string;
  title: string;          // <title>
  description: string;    // meta description
  h1: string;
  sub: string;
  defaultService: string; // matches a LeadForm service value
  waMessage: string;
  online?: boolean;       // show online option prominently
  points: string[];       // services summary
}

const BIRTH = "My name is ___ and my birth details are: date ___, time ___, place ___.";

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "astrologer-delhi",
    title: "Vedic Astrologer in Delhi – Free Initial Analysis",
    description: "Consult Vedic astrologer Manjul Malhotra at Subhash Nagar, New Delhi. Free initial horoscope analysis, in person or online. Hindi and English.",
    h1: "Vedic Astrologer in Delhi - Free Initial Analysis",
    sub: "Birth chart guidance for marriage, career and gemstone choices with Manjul Malhotra at Subhash Nagar, or online.",
    defaultService: "Kundali reading",
    waMessage: `Namaste Manjul ji, I would like a free horoscope analysis. ${BIRTH}`,
    points: ["Kundali reading", "Career and marriage guidance", "Gemstone consultation"],
  },
  {
    slug: "marriage-astrologer-delhi",
    title: "Marriage & Kundali Matching Astrologer in Delhi",
    description: "Kundali matching and marriage astrology guidance in Delhi with Manjul Malhotra. Ashtakoota Milan and dosha review, free initial analysis, in Hindi and English.",
    h1: "Marriage and Kundali Matching Guidance in Delhi",
    sub: "Guna Milan, Mangal Dosha and Dasha review for a proposal or a delayed marriage, explained clearly and without fear.",
    defaultService: "Kundali matching",
    waMessage: `Namaste Manjul ji, I need kundali matching / marriage guidance. ${BIRTH}`,
    points: ["Ashtakoota (36 guna) matching", "Mangal Dosha and Nadi review", "Delayed marriage chart analysis"],
  },
  {
    slug: "career-astrologer-delhi",
    title: "Career & Business Astrology Consultation in Delhi",
    description: "Career and business astrology consultation in Delhi with Manjul Malhotra. Chart-based guidance on job changes, business timing and decisions.",
    h1: "Career and Business Astrology Consultation",
    sub: "Chart-based perspective on career direction, job changes and business timing. Guidance to help you decide, not guarantees.",
    defaultService: "Career",
    waMessage: `Namaste Manjul ji, I would like career / business astrology guidance. ${BIRTH}`,
    points: ["10th house and Dasha review", "Business timing and partnerships", "Practical remedies where relevant"],
  },
  {
    slug: "gemstone-consultation-delhi",
    title: "Gemstone Consultation in Delhi – Chart-Based Advice",
    description: "Which gemstone suits your chart? Chart-based gemstone consultation in Delhi with Manjul Malhotra. Honest advice, free first look, and no obligation to buy.",
    h1: "Which Gemstone Suits Your Chart? Consultation in Delhi",
    sub: "Your birth chart is reviewed first. A gemstone is suggested only if it fits, along with what to avoid.",
    defaultService: "Gemstone consultation",
    waMessage: `Namaste Manjul ji, I would like a gemstone consultation. ${BIRTH}`,
    points: ["Chart review before any suggestion", "Stones to avoid for your chart", "Weight, metal and wearing guidance"],
  },
  {
    slug: "kundali-reading-online",
    title: "Online Kundali Reading Across India",
    description: "Online kundali reading by Vedic astrologer Manjul Malhotra. Consult by phone, WhatsApp or video from anywhere in India. Hindi and English.",
    h1: "Online Kundali Reading Across India",
    sub: "Consult from anywhere in India by phone, WhatsApp or video call. Share your birth details and start with a free initial analysis.",
    defaultService: "Kundali reading",
    waMessage: `Namaste Manjul ji, I would like an online kundali reading. ${BIRTH}`,
    online: true,
    points: ["Full kundali walk-through", "Dasha timeline and focus areas", "Phone, WhatsApp or video session"],
  },
];

export const getLanding = (slug: string) => LANDING_PAGES.find((l) => l.slug === slug);
