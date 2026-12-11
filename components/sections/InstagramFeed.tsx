"use client";

import { useState } from "react";
import { Instagram, Play } from "lucide-react";
import { SITE } from "@/lib/site";

const POST_IDS = ["DVnwkUWD3tb", "DVB2IUVE0Wa", "DUtGpqaj2r2"];

/** Facade: no third-party iframe loads until a card is tapped. */
function PostCard({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-lg border border-border-accent bg-surface">
      {open ? (
        <iframe src={`https://www.instagram.com/p/${id}/embed`} title="Instagram post" loading="lazy" className="h-full w-full border-0" />
      ) : (
        <button onClick={() => setOpen(true)} aria-label="Load Instagram post" className="flex h-full w-full flex-col items-center justify-center gap-2 text-gold-primary hover:bg-secondary-bg">
          <Play size={28} /><span className="text-xs text-cream/70">Tap to load</span>
        </button>
      )}
    </div>
  );
}

export default function InstagramFeed() {
  return (
    <section className="section bg-primary-bg">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Instagram</p>
            <h2 className="h2 mt-3">@astrologylight4all</h2>
          </div>
          <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-line"><Instagram size={18} /> Follow</a>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-6">
          {POST_IDS.map((id) => <PostCard key={id} id={id} />)}
        </div>
      </div>
    </section>
  );
}
