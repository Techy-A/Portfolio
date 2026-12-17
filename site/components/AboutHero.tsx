"use client";
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { LINKS } from "@/lib/data";
import { asset } from "@/lib/paths";

// About header after Aryan's reference: the name on the left (Clash Display over a gold Garamond italic),
// his portrait in a slanted, rounded frame with a gold outline offset behind it, and a slim column on the
// right with Thapar '27 and four square link buttons. Only facts already on the site and CV.
// Motion: the name rises out of a mask, the portrait is unveiled upwards, the outline slides out from behind it,
// a warm glow breathes, the picture tilts toward the pointer and the whole header drifts and fades as you leave it.

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Ic({ n }: { n: "in" | "gh" | "kg" | "em" }) {
  if (n === "in") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z" /></svg>;
  if (n === "gh") return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>;
  if (n === "kg") return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 3.5v17M7.5 14.2 17 5.2M11 11l6.5 9.3" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.8 6.6 8.2 6.4 8.2-6.4" /></svg>;
}

const SOCIAL: [string, string, "in" | "gh" | "kg" | "em"][] = [
  ["LinkedIn", LINKS.linkedin, "in"],
  ["GitHub", LINKS.github, "gh"],
  ["Kaggle", LINKS.kaggle, "kg"],
  ["Email", LINKS.email, "em"],
];

// fixed spots for the gold motes that drift up around the portrait
const MOTES = [[44, 62], [52, 30], [58, 74], [63, 44], [48, 48], [67, 26], [55, 58], [61, 82], [70, 52]];

export default function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => setOn(true));
    const settle = setTimeout(() => el.classList.add("settled"), 2700);
    if (document.documentElement.classList.contains("no-anim")) return () => { cancelAnimationFrame(raf); clearTimeout(settle); };
    let tx = 0, ty = 0, cx = 0, cy = 0, frame = 0, visible = true;
    const tick = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      el.style.setProperty("--px", cx.toFixed(4));
      el.style.setProperty("--py", cy.toFixed(4));
      const r = el.getBoundingClientRect();
      const out = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      el.style.setProperty("--out", out.toFixed(4));
      frame = visible && (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; kick();
    };
    const scroll = () => { if (visible) { const r = el.getBoundingClientRect(); el.style.setProperty("--out", Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))).toFixed(4)); } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    io.observe(el);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); cancelAnimationFrame(frame); io.disconnect(); removeEventListener("pointermove", move); removeEventListener("scroll", scroll); };
  }, []);

  return (
    <section ref={ref} className={`ab${on ? " in" : ""}`} aria-labelledby="ab-h">
      <div className="ab-glow" aria-hidden="true" />
      <div className="ab-motes" aria-hidden="true">{MOTES.map(([x, y], i) => <i key={i} style={{ "--i": i, left: `${x}%`, top: `${y}%` } as React.CSSProperties} />)}</div>
      <div className="wrap ab-grid">
        <div className="ab-copy">
          <p className="ab-k"><span>About</span><i aria-hidden="true" /></p>
          <h1 id="ab-h" className="ab-h">
            <span><span>Aryan</span></span>
            <span><em>Awasthi.</em></span>
          </h1>
          <p className="ab-p">I study Electronics and Computer Engineering at Thapar and graduate in 2027. I like <em>evaluation</em> most: figuring out what works, testing it properly, and turning it into something useful. I&rsquo;m looking for AI/ML and data roles.</p>
          <div className="ab-btns">
            <a className="ab-btn hot" href={LINKS.email} data-cursor="WRITE">Get in touch <span aria-hidden="true">&rarr;</span></a>
            <a className="ab-btn" href={LINKS.resume} download data-cursor="CV">Download CV <span aria-hidden="true">&darr;</span></a>
          </div>
        </div>

        <figure className="ab-fig">
          <span className="ab-frame" aria-hidden="true" />
          <span className="ab-photo">
            <picture>
              <source srcSet={`${asset("/portrait-480.webp")} 480w, ${asset("/portrait-960.webp")} 960w`} sizes="(max-width: 900px) 70vw, 30vw" type="image/webp" />
              <img src={asset("/portrait-960.jpg")} alt="Aryan Awasthi" width={960} height={960} fetchPriority="high" />
            </picture>
            <span className="ab-sheen" aria-hidden="true" />
          </span>
        </figure>

        <aside className="ab-side" aria-label="Study and links">
          <p className="ab-yr">Thapar &rsquo;27</p>
          <p className="ab-deg">B.E. Electronics and<br />Computer Engineering</p>
          <i className="ab-rule" aria-hidden="true" />
          <ul className="ab-soc">
            {SOCIAL.map(([l, h, n], i) => (
              <li key={l} style={{ "--i": i } as React.CSSProperties}>
                <a href={h} aria-label={l} title={l} {...(n === "em" ? {} : ext)}><Ic n={n} /></a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
