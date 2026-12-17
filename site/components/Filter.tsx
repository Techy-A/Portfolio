"use client";
import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TAGS = [["all", "All"], ["live", "Live demos"], ["retrieval", "Retrieval"], ["speech", "Speech"], ["evaluation", "Evaluation"]];

// Hides projects that do not carry the chosen tag. Plain DOM, the articles are server-rendered.
export default function Filter() {
  const [on, setOn] = useState("all");
  const pick = (t: string) => {
    setOn(t);
    document.querySelectorAll<HTMLElement>("[data-tags]").forEach((a) => {
      a.hidden = t !== "all" && !(a.dataset.tags || "").split(" ").includes(t);
    });
    ScrollTrigger.refresh();
  };
  return (
    <div className="ctrls" role="group" aria-label="Filter projects">
      {TAGS.map(([t, l]) => <button key={t} type="button" className="chip" aria-pressed={on === t} onClick={() => pick(t)}>{l}</button>)}
    </div>
  );
}
