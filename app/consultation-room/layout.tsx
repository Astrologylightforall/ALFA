import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Consultation Room | ALFA Astrology",
  description: "Private online consultation room for booked ALFA sessions.",
  path: "/consultation-room",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="theme-dark -mt-24 -mb-[60px] md:mb-0">{children}</div>;
}
