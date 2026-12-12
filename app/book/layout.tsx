import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Book Online Astrology Consultation | Manjul Malhotra",
  description: "Book an online or in-person astrology consultation with Manjul Malhotra in Delhi. Pick a date and time, video, phone or WhatsApp. Hindi and English.",
  path: "/book",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
