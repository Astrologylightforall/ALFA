import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | ALFA Astrology",
  description: "How Astrology Light For All collects, uses, keeps and deletes your birth details and contact information, and how to ask us to remove your data.",
  path: "/privacy",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
