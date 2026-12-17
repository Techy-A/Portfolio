"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scroll paints the sentence in, word by word. *word* marks the accent words.
export default function ScrubWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current!;
    const ws = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { ws.forEach((w) => w.classList.add("lit")); return; }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el, start: "top 80%", end: "bottom 45%", scrub: true,
        onUpdate: (st) => { const n = Math.round(st.progress * ws.length); ws.forEach((w, i) => w.classList.toggle("lit", i < n)); },
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={`scrub-words ${className}`}>
      {words.map((w, i) => {
        const hot = /^\*.*\*[.,]?$/.test(w);
        const clean = w.replace(/\*/g, "");
        return <span key={i} className={`w${hot ? " hot" : ""}`}>{clean}{i < words.length - 1 ? " " : ""}</span>;
      })}
    </p>
  );
}
