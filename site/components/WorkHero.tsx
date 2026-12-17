"use client";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/data";
import { asset } from "@/lib/paths";

// Work page header after Aryan's reference: "Seven Systems, One Thread." over ranges at sunrise.
// A gold thread runs across the ridges toward the sun and links one light for each project;
// every light is a link to that project further down the page.

const THREAD = "M -20 900 C 8 891, 82 851, 150 846 C 218 841, 308 877, 390 868 C 472 859, 555 811, 640 790 C 725 769, 815 754, 900 742 C 985 730, 1072 728, 1150 716 C 1228 704, 1307 679, 1370 668 C 1433 657, 1483 655, 1530 648 C 1577 641, 1631 630, 1651 626";
const DOTS: [number, number][] = [[150, 846], [390, 868], [640, 790], [900, 742], [1150, 716], [1370, 668], [1530, 648]];
const SUN: [number, number] = [1651, 626];

export default function WorkHero() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const m = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(m);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    if (!m) return () => io.disconnect();
    // gentle depth: the ranges drift a little slower than the page, and lean toward the pointer
    let raf = 0, px = 0, py = 0;
    const paint = () => {
      raf = 0;
      const y = Math.min(window.scrollY, 900);
      el.style.setProperty("--dy", `${(y * 0.18).toFixed(1)}px`);
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const move = (e: PointerEvent) => { px = e.clientX / window.innerWidth - 0.5; py = e.clientY / window.innerHeight - 0.5; ask(); };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", ask); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={ref} className={`dawn${inView ? " in" : ""}`} aria-labelledby="dawn-h">
      <svg className="dawn-art" viewBox="0 0 1920 980" preserveAspectRatio="xMidYMax slice" aria-hidden="false" role="group" aria-label="The seven projects, linked by one thread">
        <defs>
          <linearGradient id="dawn-thread" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="1651" y2="626">
            <stop offset="0" stopColor="#d9b26f" stopOpacity=".15" />
            <stop offset=".35" stopColor="#e2b867" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffd690" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="dawn-sun">
            <stop offset="0" stopColor="#fff4dc" stopOpacity="1" />
            <stop offset=".18" stopColor="#ffd38a" stopOpacity=".85" />
            <stop offset=".5" stopColor="#f0a24a" stopOpacity=".22" />
            <stop offset="1" stopColor="#f0a24a" stopOpacity="0" />
          </radialGradient>
          <filter id="dawn-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
          <filter id="dawn-mist" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        <g className="dawn-land">
          <image className="n-only" href={asset("/media/work-dawn.webp")} x="0" y="0" width="1920" height="980" preserveAspectRatio="none" />
          <image className="d-only" href={asset("/media/work-dawn-day.webp")} x="0" y="0" width="1920" height="980" preserveAspectRatio="none" />
          <g className="dawn-mist" filter="url(#dawn-mist)" aria-hidden="true">
            <ellipse className="m1" cx="520" cy="812" rx="420" ry="16" fill="#9a8774" opacity=".16" />
            <ellipse className="m2" cx="1160" cy="790" rx="380" ry="14" fill="#c08a52" opacity=".18" />
            <ellipse className="m3" cx="300" cy="900" rx="520" ry="18" fill="#7c6f62" opacity=".14" />
            <ellipse className="m1" cx="1480" cy="742" rx="260" ry="12" fill="#e0a15a" opacity=".2" />
          </g>
        </g>
        <g className="dawn-sun">
          <circle cx={SUN[0]} cy={SUN[1]} r="140" fill="url(#dawn-sun)" />
          <circle cx={SUN[0]} cy={SUN[1]} r="7" fill="#fff6e4" />
        </g>
        <path className="dawn-thread-glow" d={THREAD} stroke="#f2c070" strokeWidth="6" fill="none" opacity=".25" filter="url(#dawn-soft)" pathLength={1} aria-hidden="true" />
        <path className="dawn-thread" d={THREAD} stroke="url(#dawn-thread)" strokeWidth="2.2" fill="none" pathLength={1} aria-hidden="true" />
        {motion && (
          <g className="dawn-spark" aria-hidden="true">
            <circle r="10" fill="#ffd690" opacity=".35" filter="url(#dawn-soft)" />
            <circle r="3.2" fill="#fff3d6" />
            <animateMotion dur="7s" begin="3.2s" repeatCount="indefinite" path={THREAD} keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="spline" keySplines=".45 0 .25 1;0 0 1 1" />
          </g>
        )}
        {DOTS.map(([x, y], i) => {
          const p = PROJECTS[i];
          if (!p) return null;
          const up = i % 2 === 0;
          return (
            <a key={p.id} href={`#${p.id}`} className="dawn-dot" style={{ ["--i" as string]: i }} aria-label={`${String(i + 1).padStart(2, "0")}, ${p.name}`}>
              <circle cx={x} cy={y} r="26" fill="transparent" />
              <circle className="halo" cx={x} cy={y} r="13" fill="#ffd690" opacity=".3" filter="url(#dawn-soft)" />
              <circle className="core" cx={x} cy={y} r="5.5" fill="#f6cf86" />
              <text x={x} y={up ? y - 30 : y + 44} textAnchor="middle" className="lbl"><tspan className="n">{String(i + 1).padStart(2, "0")}</tspan> {p.name}</text>
            </a>
          );
        })}
      </svg>
      <div className="wrap dawn-copy">
        <p className="dawn-k"><span>01 / Work</span><i aria-hidden="true" /></p>
        <h1 id="dawn-h" className="dawn-h">
          <span><span>Seven Systems,</span></span>
          <span><em>One Thread.</em></span>
        </h1>
        <p className="dawn-sub">Different problems, same pursuit of turning real-world messiness into working, measurable systems.</p>
      </div>
    </section>
  );
}
