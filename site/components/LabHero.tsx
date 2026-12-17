"use client";
import { useEffect, useRef, useState } from "react";

// Lab page header after Aryan's reference: "Touch the ideas." on the dark page, a warm light beam from the lower
// right, and gold dust drifting through it. The bracket counter shows which of the four ideas is on screen.

const IDS = ["arena", "fusion", "verbatim", "gates"];

export default function LabHero() {
  const ref = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(false);
  const [n, setN] = useState(1);
  const [rail, setRail] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  // a small rail on wide screens: which idea, and how far through the four
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const head = ref.current, last = document.getElementById("gates"), first = document.getElementById("arena");
      if (!head || !last || !first) return;
      const a = first.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.5;
      const b = last.getBoundingClientRect().bottom + window.scrollY - window.innerHeight * 0.5;
      const y = window.scrollY, f = (y - a) / (b - a);
      setRail(head.getBoundingClientRect().bottom < 80 && f < 1);
      if (bar.current) bar.current.style.transform = `scaleY(${Math.max(0, Math.min(1, f)).toFixed(3)})`;
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);

  // which idea is on screen
  useEffect(() => {
    const secs = IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setN(IDS.indexOf(e.target.id) + 1);
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => io.observe(s));
    const top = () => { if (window.scrollY < 200) setN(1); };
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", top); };
  }, []);

  useEffect(() => {
    const el = ref.current, c = cv.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    io.observe(el);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !c) return () => io.disconnect();

    // gold dust: a few dozen motes rising slowly through the beam, brighter where the beam is
    const ctx = c.getContext("2d");
    if (!ctx) return () => io.disconnect();
    let w = 0, h = 0, dpr = 1, raf = 0, on = true, mx = 0, my = 0;
    type Mote = { x: number; y: number; r: number; v: number; ph: number; sw: number };
    let motes: Mote[] = [];
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth; h = el.clientHeight;
      c.width = w * dpr; c.height = h * dpr; c.style.width = w + "px"; c.style.height = h + "px";
      const count = Math.round(Math.min(90, (w * h) / 14000));
      motes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.5 + Math.random() * 1.6, v: 6 + Math.random() * 16, ph: Math.random() * 6.28, sw: 8 + Math.random() * 22 }));
    };
    // distance from the beam's centre line, which runs from the lower right toward the upper left
    const beam = (x: number, y: number) => {
      const ax = w * 1.02, ay = h * 1.05, bx = w * 0.42, by = h * 0.1;
      const dx = bx - ax, dy = by - ay, t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
      const px = ax + t * dx, py = ay + t * dy, d = Math.hypot(x - px, y - py);
      return Math.exp(-(d * d) / (2 * (w * 0.09) ** 2)) * Math.max(0, Math.min(1, 1.15 - t));
    };
    let last = performance.now();
    const frame = (now: number) => {
      raf = on ? requestAnimationFrame(frame) : 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.v * dt; m.ph += dt * 0.8;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        const x = m.x + Math.sin(m.ph) * m.sw + mx * 18 * m.r, y = m.y + my * 12 * m.r;
        const b = beam(x, y);
        const a = (0.12 + 0.85 * b) * (0.55 + 0.45 * Math.sin(m.ph * 2.3));
        if (a < 0.03) continue;
        ctx.globalAlpha = a;
        ctx.fillStyle = b > 0.4 ? "#ffd896" : "#d9b26f";
        ctx.beginPath(); ctx.arc(x, y, m.r, 0, 6.283); ctx.fill();
        if (m.r > 1.4 && b > 0.3) { ctx.globalAlpha = a * 0.25; ctx.beginPath(); ctx.arc(x, y, m.r * 4, 0, 6.283); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5;
      el.style.setProperty("--px", mx.toFixed(3)); el.style.setProperty("--py", my.toFixed(3));
    };
    const vis = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
    size(); vis.observe(el);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); vis.disconnect(); on = false; cancelAnimationFrame(raf); window.removeEventListener("resize", size); window.removeEventListener("pointermove", move); };
  }, []);

  const words = "Touch the".split(" ");
  return (
    <section ref={ref} className={`labhead${inView ? " in" : ""}`} aria-labelledby="lab-h">
      <div className="lab-beam" aria-hidden="true"><i /><i /><i /></div>
      <canvas ref={cv} className="lab-dust" aria-hidden="true" />
      <div className="wrap lab-copy">
        <div className="lab-top">
          <p className="lab-k"><span>Lab</span><i aria-hidden="true" /></p>
          <p className="lab-n" aria-live="polite"><span aria-hidden="true">[</span><b key={n}>{String(n).padStart(2, "0")}</b><span className="sr-only"> of 4</span><span aria-hidden="true">]</span></p>
        </div>
        <h1 id="lab-h" className="lab-h">
          {words.map((wd, i) => <span key={wd} className="w"><span style={{ ["--d" as string]: `${0.08 * i}s` }}>{wd}</span></span>)}{" "}
          <span className="w"><em style={{ ["--d" as string]: ".2s" }}>ideas.</em></span>
        </h1>
        <p className="lab-lead">Four ideas from my projects that you can play with. Each runs a small, made-up example so you can see the idea in seconds, and the labels say which numbers are made up.</p>
        <ol className="lab-idx">
          {[["01", "Rank models", "arena"], ["02", "Fuse searches", "fusion"], ["03", "Keep the mistakes", "verbatim"], ["04", "Prune a network", "gates"]].map(([k, t, id], i) => (
            <li key={id} style={{ ["--d" as string]: `${0.5 + i * 0.08}s` }}><a href={`#${id}`} className={n === i + 1 ? "on" : ""}><span>{k}</span>{t}</a></li>
          ))}
        </ol>
      </div>
      <nav className={`lab-rail${rail ? " on" : ""}`} aria-label="Lab ideas">
        <span className="lab-rail-n" aria-hidden="true">[ <b key={n}>{String(n).padStart(2, "0")}</b> ]</span>
        <span className="lab-rail-track" aria-hidden="true"><span ref={bar} /></span>
        <ol>
          {IDS.map((id, i) => <li key={id}><a href={`#${id}`} className={n === i + 1 ? "on" : ""} aria-label={`Idea ${i + 1}`} tabIndex={rail ? 0 : -1}><i /></a></li>)}
        </ol>
      </nav>
    </section>
  );
}
