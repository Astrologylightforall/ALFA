import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = pageMeta({
  title: "Thank You | ALFA Astrology",
  description: "Your request has been received. Manjul Malhotra's team will contact you shortly about your consultation.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return <ThankYouClient />;
}
