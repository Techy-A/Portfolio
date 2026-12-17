"use client";
import { useEffect } from "react";

// Scroll reveals for anything marked data-rv, the fading seams between sections, and a soft gold light that
// follows the pointer over panels and figures. All of it is off when the visitor prefers reduced motion.
export default function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv], .seam"));
    if (document.documentElement.classList.contains("no-anim") || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
    const spots = Array.from(document.querySelectorAll<HTMLElement>(".spot"));
    const move = (ev: PointerEvent) => {
      const t = ev.currentTarget as HTMLElement, r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      t.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    spots.forEach((s) => s.addEventListener("pointermove", move));
    return () => { io.disconnect(); spots.forEach((s) => s.removeEventListener("pointermove", move)); };
  }, []);
  return null;
}
