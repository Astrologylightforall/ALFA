import Image from "next/image";
import { PHOTOS } from "@/lib/photos";

/** Renders nothing until real photos are listed in lib/photos.ts. */
export default function PhotoStrip() {
  if (PHOTOS.length === 0) return null;
  return (
    <section className="section bg-primary-bg border-b border-border-accent" aria-label="Photos">
      <div className="wrap grid gap-4 sm:grid-cols-3">
        {PHOTOS.slice(0, 3).map((p) => (
          <figure key={p.src} className="card card-hover overflow-hidden !p-0">
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 640px) 100vw, 360px" className="h-64 w-full object-cover" />
            {p.credit && <figcaption className="px-3 py-2 text-[11px] text-muted-text">{p.credit}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
