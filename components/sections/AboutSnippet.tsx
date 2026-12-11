"use client";

import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { SITE } from "@/lib/site";

export default function AboutSnippet() {
  const { language } = useTranslation();
  const hi = language === "hi";
  const points = hi
    ? ["वैदिक ज्योतिष (ज्योतिष शास्त्र) में विशेषज्ञता", "कुंडली, मिलान, करियर और रत्न परामर्श", "डर नहीं, स्पष्ट और व्यावहारिक सुझाव"]
    : ["Vedic astrology (Jyotish Shastra) practitioner", "Kundali, matching, career and gemstone consultation", "Clear, practical suggestions, never fear-based"];
  return (
    <section className="section bg-secondary-bg border-b border-border-accent">
      <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-border-accent bg-surface md:max-w-none">
          <Image src="/images/manjul-about.png" alt={`${SITE.astrologer}, Vedic astrologer in Subhash Nagar, Delhi`} width={700} height={700} sizes="(max-width: 768px) 90vw, 520px" className="h-auto w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow">{hi ? "परिचय" : "About"}</p>
          <h2 className="h2 mt-3">{hi ? "मंजुल मल्होत्रा" : "Manjul Malhotra"}</h2>
          <p className="lead mt-4">
            {hi
              ? "शास्त्रीय ज्योतिष शास्त्र में आधारित, स्पष्टता और करुणा के साथ परामर्श। सुभाष नगर, नई दिल्ली में या ऑनलाइन।"
              : "Grounded in classical Jyotish Shastra, with consultations that are clear, calm and honest. At Subhash Nagar, New Delhi, or online."}
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-cream/85"><Check size={18} className="mt-1 shrink-0 text-gold-primary" /> {p}</li>
            ))}
          </ul>
          <blockquote className="mt-8 border-l-2 border-gold-primary pl-5 font-display text-xl italic text-white/90">
            {hi ? "ज्योतिष भाग्यवाद नहीं है। यह वह रोशनी है जो रास्ता साफ़ दिखाती है।" : "Jyotish is not about fatalism. It is the light that helps you see your path clearly."}
          </blockquote>
          <Link href="/about" className="btn btn-line mt-8">{hi ? "पूरा परिचय" : "Read full profile"}</Link>
        </div>
      </div>
    </section>
  );
}
