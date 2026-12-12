const EL = {
  Fire: "bg-orange-500",
  Earth: "bg-emerald-600",
  Air: "bg-sky-500",
  Water: "bg-indigo-500",
} as const;

const RASHIS: { en: string; sa: string; ruler: string; el: keyof typeof EL }[] = [
  { en: "Aries", sa: "Mesha", ruler: "Mars", el: "Fire" },
  { en: "Taurus", sa: "Vrishabha", ruler: "Venus", el: "Earth" },
  { en: "Gemini", sa: "Mithuna", ruler: "Mercury", el: "Air" },
  { en: "Cancer", sa: "Karka", ruler: "Moon", el: "Water" },
  { en: "Leo", sa: "Simha", ruler: "Sun", el: "Fire" },
  { en: "Virgo", sa: "Kanya", ruler: "Mercury", el: "Earth" },
  { en: "Libra", sa: "Tula", ruler: "Venus", el: "Air" },
  { en: "Scorpio", sa: "Vrishchika", ruler: "Mars", el: "Water" },
  { en: "Sagittarius", sa: "Dhanu", ruler: "Jupiter", el: "Fire" },
  { en: "Capricorn", sa: "Makara", ruler: "Saturn", el: "Earth" },
  { en: "Aquarius", sa: "Kumbha", ruler: "Saturn", el: "Air" },
  { en: "Pisces", sa: "Meena", ruler: "Jupiter", el: "Water" },
];

export default function Rashis() {
  return (
    <section className="section bg-secondary-bg border-b border-border-accent">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">Vedic basics</p>
          <h2 className="h2 mt-3">The 12 Rashis (moon signs)</h2>
          <p className="lead mt-3">In Vedic astrology your Rashi is the sign the Moon occupied at birth. Your full chart adds the ascendant, planets and houses.</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {RASHIS.map((r, i) => (
            <li key={r.en} className="card card-hover p-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm text-gold-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-1.5 text-[11px] text-muted-text"><span className={`h-2 w-2 rounded-full ${EL[r.el]}`} />{r.el}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">{r.en}</h3>
              <p className="text-sm text-cream/80">{r.sa}</p>
              <p className="mt-1 text-xs text-muted-text">Ruler: {r.ruler}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
