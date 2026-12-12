const GRAHAS = [
  { en: "Sun", sa: "Surya", themes: "Self, authority, vitality, father" },
  { en: "Moon", sa: "Chandra", themes: "Mind, emotions, mother, comfort" },
  { en: "Mars", sa: "Mangal", themes: "Energy, courage, property, drive" },
  { en: "Mercury", sa: "Budha", themes: "Intellect, speech, trade, learning" },
  { en: "Jupiter", sa: "Guru", themes: "Wisdom, teachers, growth, fortune" },
  { en: "Venus", sa: "Shukra", themes: "Relationships, comfort, arts, harmony" },
  { en: "Saturn", sa: "Shani", themes: "Discipline, patience, duty, delay" },
  { en: "Rahu", sa: "Rahu", themes: "Ambition, foreign links, sudden change" },
  { en: "Ketu", sa: "Ketu", themes: "Detachment, insight, past patterns" },
];

export default function Navagraha() {
  return (
    <section className="section bg-primary-bg border-b border-border-accent">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Vedic basics</p>
          <h2 className="h2 mt-3">The nine Grahas</h2>
          <p className="lead mt-3">Each Graha is read for the themes it represents in your chart. This is a general overview, not a prediction.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {GRAHAS.map((g) => (
            <li key={g.en} className="card card-hover flex items-start gap-4 p-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-primary/40 bg-gold-primary/10 font-display text-sm font-semibold text-gold-primary">{g.en.slice(0, 2)}</span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold leading-tight text-white">{g.en} <span className="text-sm font-normal text-muted-text">· {g.sa}</span></h3>
                <p className="mt-1 text-sm text-cream/75">{g.themes}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
