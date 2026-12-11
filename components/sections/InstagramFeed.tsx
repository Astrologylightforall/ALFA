"use client";

import { useState } from "react";
import { Instagram, Play } from "lucide-react";
import { SITE } from "@/lib/site";

// Unique post IDs (one was duplicated before).
const POST_IDS = ["DVnwkUWD3tb", "DVB2IUVE0Wa", "DUtGpqaj2r2"];

/**
 * Lightweight facade: no third-party iframes load until a visitor taps a card.
 * (Instagram does not allow hot-linking thumbnails, so cards link to the real posts.)
 */
function PostCard({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="aspect-[9/16] rounded-xl overflow-hidden border border-border-accent/40 bg-surface/40 relative">
      {open ? (
        <iframe src={`https://www.instagram.com/p/${id}/embed`} title="Instagram post" loading="lazy" className="w-full h-full border-0" />
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="w-full h-full flex flex-col items-center justify-center gap-3 text-gold-primary bg-gradient-to-b from-surface/60 to-primary-bg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
          aria-label="Load Instagram post"
        >
          <Play size={36} />
          <span className="text-xs text-cream/70">Tap to load post</span>
        </button>
      )}
    </div>
  );
}

export default function InstagramFeed() {
  return (
    <section className="py-12 md:py-20 bg-primary-bg px-4 relative z-10 border-t border-border-accent">
      <div className="max-w-4xl mx-auto text-center space-y-3 mb-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Follow @astrologylight4all</h2>
        <p className="text-cream/70 text-sm md:text-base">Daily Nakshatra updates, Moolank insights and Vedic knowledge on Instagram.</p>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-3 md:gap-6">
        {POST_IDS.map((id) => <PostCard key={id} id={id} />)}
      </div>
      <div className="text-center mt-8">
        <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer"
           className="inline-flex items-center gap-2 min-h-[48px] border-[1.5px] border-gold-primary/50 text-gold-primary font-bold px-8 rounded-full hover:bg-gold-primary/10">
          <Instagram size={18} /> Open Instagram Profile
        </a>
      </div>
    </section>
  );
}
