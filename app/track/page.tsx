import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import TrackClient from "./TrackClient";

export const metadata: Metadata = pageMeta({
  title: "Track Your Consultation | ALFA Astrology",
  description: "Check the status of your consultation with your Track ID and mobile number. Reschedule, cancel or add it to your calendar.",
  path: "/track",
  noindex: true,
});

export default function TrackPage() {
  return (
    <>
      <PageHero eyebrow="Your booking" title="Track your consultation">Enter the Track ID from your confirmation and the mobile number you booked with.</PageHero>
      <section className="section bg-secondary-bg"><div className="wrap max-w-xl"><TrackClient /></div></section>
    </>
  );
}
