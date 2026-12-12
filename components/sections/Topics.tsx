import Link from "next/link";
import { Briefcase, Heart, Gem, Home, GraduationCap, Coins, Plane, Baby } from "lucide-react";

const TOPICS = [
  { icon: Heart, title: "Marriage and relationships", text: "Compatibility, timing and the questions that come before a big commitment.", href: "/services/marriage-astrology" },
  { icon: Briefcase, title: "Career and business", text: "Job changes, new ventures and when to act or wait.", href: "/services/career-astrology" },
  { icon: Coins, title: "Money and investments", text: "A chart-based view of financial cycles and priorities.", href: "/services/kundali-reading" },
  { icon: GraduationCap, title: "Education and focus", text: "Subject choice and study direction for students.", href: "/services/kundali-reading" },
  { icon: Baby, title: "Family and children", text: "Family planning questions and household harmony.", href: "/services/kundali-reading" },
  { icon: Home, title: "Home and Vastu", text: "Practical, low-cost corrections for home, office and shop.", href: "/services/vastu-remedies" },
  { icon: Gem, title: "Gemstones", text: "Whether a stone suits your chart, with no obligation to buy.", href: "/services/gemstone-consultation" },
  { icon: Plane, title: "Relocation and travel", text: "Timing for moves, study abroad and long journeys.", href: "/services/kundali-reading" },
];

export default function Topics() {
  return (
    <section className="section bg-primary-bg border-b border-border-accent">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">What you can ask</p>
          <h2 className="h2 mt-3">Questions people bring to a consultation</h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className="card card-hover group flex h-full flex-col p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-primary/10 text-gold-primary transition-transform duration-300 group-hover:scale-110"><t.icon size={20} /></span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{t.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-cream/75">{t.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
