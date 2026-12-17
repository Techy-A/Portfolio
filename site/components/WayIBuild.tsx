"use client";
import { useEffect, useRef, useState } from "react";
import Planet from "./Planet";

// "The way I build": a still, poster-like band. A gold, cratered planet bleeds off the left and bottom edges,
// a thin orbit crosses it with one small light on it, and the statement sits in the open space on the right.
// Drawn in SVG so it stays sharp at every size; no images, no gradients beyond the planet's own light.

const CX = -180, CY = 870, R = 600; // planet in a 1600 x 900 frame

const ORBIT = "M 150 430 C 210 300, 330 150, 600 54";

export default function WayIBuild() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`wib${inView ? " in" : ""}`} aria-labelledby="wib-h">
      <svg className="wib-art" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="wib-orbit" gradientUnits="userSpaceOnUse" x1="150" y1="430" x2="600" y2="54">
            <stop offset="0" stopColor="#d4ae6a" stopOpacity="0" />
            <stop offset=".35" stopColor="#d4ae6a" stopOpacity=".7" />
            <stop offset=".75" stopColor="#d4ae6a" stopOpacity=".45" />
            <stop offset="1" stopColor="#d4ae6a" stopOpacity="0" />
          </linearGradient>
          <filter id="wib-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>

        {/* the planet */}
        <g className="wib-planet"><Planet id="wib" cx={CX} cy={CY} r={R} side="right" /></g>

        {/* the orbit and its one light */}
        <path d="M 40 330 L 330 150" stroke="#d4ae6a" strokeOpacity=".12" strokeWidth="1" fill="none" />
        <path className="wib-orbit" d={ORBIT} stroke="url(#wib-orbit)" strokeWidth="1.2" fill="none" pathLength={1} />
        <g className="wib-dot">
          <circle r="11" fill="#f0cf8f" opacity=".35" filter="url(#wib-soft)" />
          <circle r="4.2" fill="#f3d79e" />
          {motion ? (
            <animateMotion dur="26s" repeatCount="indefinite" calcMode="spline" keyPoints=".34;.6;.34" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" path={ORBIT} />
          ) : (
            <animateMotion dur="1s" fill="freeze" keyPoints=".42;.42" keyTimes="0;1" calcMode="linear" path={ORBIT} />
          )}
        </g>
      </svg>

      <div className="wib-copy">
        <p className="wib-k"><span>The way I build</span><i aria-hidden="true" /></p>
        <h2 id="wib-h" className="wib-h">
          <span><span>I like turning messy,</span></span>{" "}
          <span><span>real-world problems into</span></span>{" "}
          <span><span><em>measurable systems.</em><b className="wib-caret" aria-hidden="true" /></span></span>
        </h2>
        <ol className="wib-p" aria-label="Explore, Build, Stress-Test, Iterate">
          {["Explore", "Build", "Stress-Test", "Iterate"].map((s, i) => (
            <li key={s} style={{ transitionDelay: `${0.75 + i * 0.12}s` }}>
              {i > 0 && <span className="wib-ar" aria-hidden="true">&rarr;</span>}
              {s}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
