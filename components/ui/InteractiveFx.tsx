"use client";

import { useEffect } from "react";

/**
 * Pointer-driven 3D effects, applied by event delegation so no component needs changing:
 *  - cards tilt toward the pointer with a moving highlight
 *  - gold and WhatsApp buttons lean slightly toward the pointer
 * Skipped on touch screens, for reduced motion, and for cards that hold form fields.
 */
export default function InteractiveFx() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || window.location.pathname.startsWith("/admin") || window.location.pathname.startsWith("/consultation-room")) return;

    let active: HTMLElement | null = null;
    let raf = 0;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.classList.remove("is-tilting");
      el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.style.removeProperty("--gx"); el.style.removeProperty("--gy");
      el.style.removeProperty("translate");
    };

    const onMove = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest) return;
      const btn = t.closest<HTMLElement>(".btn-gold, .btn-wa");
      const card = btn ? null : t.closest<HTMLElement>("main .card");
      const el = btn || (card && !card.querySelector("input, textarea, select, button[aria-pressed]") && card.offsetWidth < 760 ? card : null);
      if (active && active !== el) { reset(active); active = null; }
      if (!el) return;
      active = el;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        if (btn) { el.style.translate = `${(x * 8).toFixed(1)}px ${(y * 6).toFixed(1)}px`; return; }
        el.classList.add("is-tilting");
        el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(0)}%`);
        el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(0)}%`);
      });
    };
    const onLeave = () => { cancelAnimationFrame(raf); reset(active); active = null; };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
