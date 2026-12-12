"use client";

import { copy } from "@/lib/copy";

export default function Disclaimer({ className = "" }: { className?: string }) {
  return <p className={`text-xs text-cream/50 leading-relaxed ${className}`}>{copy.disclaimer}</p>;
}
