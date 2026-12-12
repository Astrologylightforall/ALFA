import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms of Service | ALFA Astrology",
  description: "Terms for using the Astrology Light For All website and consultation services, including the nature of astrology guidance and booking terms.",
  path: "/terms",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
