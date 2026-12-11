import { Phone, Globe, Heart, BookOpen, ShieldCheck } from 'lucide-react';
import { SITE } from '@/lib/site';

export interface Service {
  slug: string;
  title: string;
  title_hindi: string;
  description: string;
  cta: string;
  href: string;
  icon: keyof typeof import('lucide-react');
  category: string;
  key_points: string[];
  whatsapp_message: string;
}

export const SERVICES_DATA: Service[] = [
  {
    slug: "kundali-reading",
    title: "Kundali Reading",
    title_hindi: "कुंडली पाठन",
    description: "In-depth analysis of your Janam Kundali — planetary positions, houses, doshas, and life path predictions.",
    cta: "Learn More →",
    href: "/services/kundali-reading",
    icon: 'FileText', 
    category: "Astrology",
    key_points: ["Lagna, Moon sign, and Sun sign analysis", "Planetary Dasha and Antardasha timeline", "Life path predictions for career, health, relationships", "Identification of Yogas and Doshas", "Personalised remedies"],
    whatsapp_message: "Namaste Manjul ji, I am interested in a Kundali Reading consultation. Please share details and availability."
  },
  {
    slug: "kundali-matching",
    title: "Kundali Matching",
    title_hindi: "कुंडली मिलान",
    description: "Expert Ashtakoota Milan across 36 gunas — Mangal Dosha, Nadi Dosha & Bhakoot Dosha analysis before marriage.",
    cta: "Learn More →",
    href: "/services/kundali-matching",
    icon: 'Heart',
    category: "Marriage",
    key_points: ["Complete 36 Guna analysis", "Mangal Dosha identification and remedies", "Nadi and Bhakoot Dosha assessment", "Vivah Muhurat selection"],
    whatsapp_message: "Namaste Manjul ji, I need Kundali Matching for a marriage proposal. Please guide me."
  },
  {
    slug: "career-astrology",
    title: "Career Astrology",
    title_hindi: "कैरियर ज्योतिष",
    description: "Planetary guidance for career obstacles, job changes, business decisions, and financial investments.",
    cta: "Learn More →",
    href: "/services/career-astrology",
    icon: 'Briefcase',
    category: "Astrology",
    key_points: ["Career path analysis via 10th house", "Business timing and partner compatibility", "Financial investment guidance", "Remedies for career obstacles"],
    whatsapp_message: "Namaste Manjul ji, I need career and business astrology guidance. Can we schedule a consultation?"
  },
  {
    slug: "marriage-astrology",
    title: "Marriage Astrology",
    title_hindi: "विवाह ज्योतिष",
    description: "Horoscope compatibility, Vivah Muhurat selection, and Vedic remedies for delayed or troubled marriages.",
    cta: "Learn More →",
    href: "/services/marriage-astrology",
    icon: 'UserPlus',
    category: "Marriage",
    key_points: ["Delayed marriage analysis", "Partner characteristics prediction", "Vivah Muhurat selection", "Post-marriage compatibility guidance"],
    whatsapp_message: "Namaste Manjul ji, I need marriage astrology guidance. Please share your consultation details."
  },
  {
    slug: "gemstone-consultation",
    title: "Gemstone Consultation",
    title_hindi: "रत्न परामर्श",
    description: "Chart-based guidance on whether a gemstone may suit you, which one, and how to choose it responsibly.",
    cta: "Learn More →",
    href: "/services/gemstone-consultation",
    icon: 'Gem',
    category: "Astrology",
    key_points: ["Review of Lagna, planets and Dasha before any gemstone is suggested", "Which stones to avoid for your chart", "Weight, metal and wearing guidance", "Honest advice, including when a gemstone is not needed"],
    whatsapp_message: "Namaste Manjul ji, I would like a gemstone consultation based on my birth chart. My birth details are: date ___, time ___, place ___."
  },
  {
    slug: "vastu-remedies",
    title: "Vastu Guidance",
    title_hindi: "वास्तु मार्गदर्शन",
    description: "Practical Vastu Shastra guidance for homes, offices and shops.",
    cta: "Learn More →",
    href: "/services/vastu-remedies",
    icon: 'Home',
    category: "Vastu",
    key_points: ["Home and office Vastu review", "Simple, low-cost corrections where possible", "Puja and Rudraksha suggestions where relevant"],
    whatsapp_message: "Namaste Manjul ji, I am interested in Vastu guidance for my home/office. Please help."
  },
  {
    slug: "horoscope-2027",
    title: "2027 Horoscope",
    title_hindi: "2027 राशिफल",
    description: "Yearly guidance by moon sign: major transits, Dasha context and practical focus areas for 2027.",
    cta: "Learn More →",
    href: "/services/horoscope-2027",
    icon: 'Calendar',
    category: "Astrology",
    // TODO: no specific predictions supplied. Keep this a general yearly-guidance structure until the astrologer provides content.
    key_points: ["Guidance for all 12 moon signs", "Major transits and how they relate to your chart", "Dasha context for the year", "Suggested focus areas and simple remedies"],
    whatsapp_message: "Namaste Manjul ji, I would like yearly guidance for 2027 based on my chart. My birth details are: date ___, time ___, place ___."
  }
];

/** Only confirmed facts. Items with no confirmed value are omitted, never shown as 0. */
export const STATS_DATA: { number: string; label: string; sublabel: string }[] = [
  ...(SITE.rating !== null && SITE.reviewCount !== null
    ? [{ number: `${SITE.rating.toFixed(1)}★`, label: "Google Rating", sublabel: `From ${SITE.reviewCount} Google reviews` }]
    : []),
  ...(SITE.yearsExperience !== null
    ? [{ number: `${SITE.yearsExperience}+`, label: "Years of Experience", sublabel: "Vedic Astrology" }]
    : []),
  { number: "Free", label: "Initial Analysis", sublabel: "No commitment needed" },
  { number: "2", label: "Languages", sublabel: "Hindi & English" },
  { number: "Online", label: "Or In Person", sublabel: "Consult from anywhere in India" },
];

export const FEATURES_DATA = [
  { icon: BookOpen, title: "Classical Vedic Methodology", desc: "Rooted in Jyotish Shastra (Parashari principles), not generic sun-sign horoscopes." },
  { icon: Phone, title: "Free Initial Analysis", desc: "Share your birth details and get a free first look at your chart before you decide." },
  { icon: Globe, title: "Online Across India", desc: "Consult by phone, WhatsApp or video from anywhere, or visit the Subhash Nagar office." },
  { icon: Heart, title: "Respectful & Non-Judgmental", desc: "All backgrounds welcomed. Guidance is shared as perspective, not as fear or certainty." },
  { icon: ShieldCheck, title: "Private & Confidential", desc: "Your birth details are used only for your consultation. See our Privacy Policy." },
];

/** Legacy shape kept for existing imports; everything derives from lib/site.ts. */
export const CONTACT_INFO = {
  address: SITE.address.full,
  phone: SITE.phone.display,
  phoneFull: SITE.phone.tel,
  whatsapp: SITE.whatsapp.number,
  whatsappFull: `+${SITE.whatsapp.number}`,
  email: SITE.email,
  hours: SITE.hours.text,
  locationUrl: SITE.googleMapsUrl,
};
