"use client";
import { useEffect } from "react";
import { initFigures } from "@/lib/figs.js";
import { enhance } from "@/lib/enhance.js";

// Wires every playable figure, runnable snippet, pipeline diagram, video and counter on the page.
export default function Live() {
  useEffect(() => {
    const main = document.getElementById("main") || document.body;
    const a = enhance(main), b = initFigures(main);
    return () => { a?.(); b?.(); };
  }, []);
  return null;
}
