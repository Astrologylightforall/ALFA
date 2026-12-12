import type { Metadata } from "next";
import { SITE } from "@/lib/site";

type Opts = {
  /** Full <title>, written to be 60 characters or fewer. */
  title: string;
  /** Meta description, 140 to 160 characters. */
  description: string;
  /** Path starting with "/". */
  path: string;
  noindex?: boolean;
  article?: { published?: string; author?: string; section?: string };
};

/** One place that builds title, description, canonical, Open Graph and Twitter tags. */
export function pageMeta({ title, description, path, noindex, article }: Opts): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: article ? "article" : "website",
      locale: "en_IN",
      siteName: SITE.name,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name} - Vedic astrologer in Delhi` }],
      title,
      description,
      ...(article ? { publishedTime: article.published, authors: article.author ? [article.author] : undefined, section: article.section } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export const NOINDEX: Metadata = { robots: { index: false, follow: false } };

/** Hand-written search titles and descriptions for each service page. */
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "kundali-reading": {
    title: "Kundali Reading in Delhi | Janam Kundali Analysis | ALFA",
    description: "Detailed Janam Kundali reading in Delhi by Vedic astrologer Manjul Malhotra. Planets, houses, doshas and Dasha explained in plain words. Online or in person.",
  },
  "kundali-matching": {
    title: "Kundali Matching in Delhi | Ashtakoota Milan | ALFA",
    description: "Kundali matching with 36-guna Ashtakoota Milan, Mangal Dosha and Nadi Dosha review before marriage. Consult Manjul Malhotra in Delhi or online across India.",
  },
  "career-astrology": {
    title: "Career Astrology in Delhi | Job and Business Guidance",
    description: "Career and business astrology based on your birth chart. Understand timing for job changes, business decisions and investments with Manjul Malhotra in Delhi.",
  },
  "marriage-astrology": {
    title: "Marriage Astrologer in Delhi | Compatibility and Muhurat",
    description: "Marriage astrology in Delhi: horoscope compatibility, Vivah Muhurat selection and practical remedies for delayed marriage, guided by Manjul Malhotra.",
  },
  "gemstone-consultation": {
    title: "Gemstone Consultation in Delhi | Chart-Based Advice",
    description: "Find out whether a gemstone suits your chart, which one and how to choose it. Honest, chart-based advice from Manjul Malhotra with no obligation to buy.",
  },
  "vastu-remedies": {
    title: "Vastu Consultation in Delhi | Home and Office Vastu",
    description: "Practical Vastu Shastra guidance for homes, offices and shops in Delhi. Simple, low-cost corrections explained clearly by Vedic astrologer Manjul Malhotra.",
  },
  "horoscope-2027": {
    title: "2027 Horoscope by Moon Sign | Yearly Guidance | ALFA",
    description: "Yearly guidance for 2027 by moon sign: major transits, Dasha context and practical focus areas. Personal chart review with Manjul Malhotra in Delhi or online.",
  },
};
