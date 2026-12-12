"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Light is the default. The choice is saved in localStorage and applied before paint by a tiny inline script in the layout.
 * The icon swaps with CSS on html[data-theme], so no state or hydration mismatch is needed.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme !== "dark";
    if (next) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try { localStorage.setItem("alfa-theme", next ? "dark" : "light"); } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#0B1011" : "#FBF8F2");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark theme"
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-border-accent text-cream transition-colors hover:border-gold-primary hover:text-gold-primary ${className}`}
    >
      <Moon size={18} className="[html[data-theme=dark]_&]:hidden" />
      <Sun size={18} className="hidden [html[data-theme=dark]_&]:block" />
    </button>
  );
}
