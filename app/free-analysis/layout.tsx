import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Free Horoscope Analysis in Delhi | Book Online | ALFA",
  description: "Get a free initial horoscope analysis from Vedic astrologer Manjul Malhotra. Share your birth details online or visit Subhash Nagar, Delhi. Hindi and English.",
  path: "/free-analysis",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
