"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";

export default function Disclaimer({ className = "" }: { className?: string }) {
  const { language } = useTranslation();
  return <p className={`text-xs text-cream/50 leading-relaxed ${className}`}>{copy[language].disclaimer}</p>;
}
