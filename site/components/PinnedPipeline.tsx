"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// CollegeBot's real pipeline, scrubbed by scroll across a 300vh pinned section.
// Every number is from the collegebot-rag README. The question and answer shown are illustrative.
const STAGES = [
  { k: "01", h: "Ingest and chunk", n: "27", u: "documents", t: "Prospectus, fee notices, hostel and placement documents are split into 2,210 passages, each keeping its document and page." },
  { k: "02", h: "Search two ways", n: "30 + 30", u: "candidates", t: "FAISS finds passages that mean the same thing. BM25 finds the exact names, amounts and dates that dense search blurs." },
  { k: "03", h: "Fuse the rankings", n: "88.6%", u: "facts reach the model", t: "Reciprocal rank fusion, k = 60, rewards passages both searches agree on. Up from 77.1%, tying a cross-encoder reranker that adds about 2.0 s per query." },
  { k: "04", h: "Answer, cite or refuse", n: "161", u: "offline tests", t: "Qwen3.8-27B on Groq answers only from the top 8 passages, cites document and page, and says it does not know when they do not cover the question." },
];

export default function PinnedPipeline() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sec.current!;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".stage-li"));
    const setStage = (i: number) => items.forEach((li, j) => li.classList.toggle("on", j === i));
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      // SVG text has no innerText, so the two counters tween a plain object and paint textContent.
      const nChunks = el.querySelector<SVGTSpanElement>(".n-chunks")!, nRecall = el.querySelector<SVGTSpanElement>(".recall-n")!;
      const counts = { chunks: 0, recall: 77.1 };
      const paint = () => { nChunks.textContent = Math.round(counts.chunks).toLocaleString("en-US"); nRecall.textContent = counts.recall.toFixed(1); };
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=300%", pin: ".pin", scrub: 1,
            onUpdate: (st) => setStage(Math.min(3, Math.floor(st.progress * 4))) },
        });
        // 1: documents shatter into a grid of chunks
        tl.from(".doc", { x: -30, opacity: 0, stagger: 0.04, duration: 0.3 })
          .from(".chunk", { x: (i: number) => -180 + (i % 3) * 10, y: (i: number) => ((i * 37) % 120) - 60, opacity: 0, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.006, duration: 0.5 }, "<0.15")
          .to(counts, { chunks: 2210, duration: 0.5, onUpdate: paint }, "<")
        // 2: two lanes pull candidates
          .from(".lane", { opacity: 0, x: -20, stagger: 0.15, duration: 0.3 })
          .from(".cand", { scaleX: 0, transformOrigin: "0 50%", stagger: 0.03, duration: 0.4 }, "<0.1")
          .to(".chunk.hit", { fill: "var(--accent)", duration: 0.2, stagger: 0.02 }, "<")
        // 3: fusion, the recall bar climbs from 77.1 to 88.6
          .from(".wire", { strokeDashoffset: 220, duration: 0.5, stagger: 0.08 })
          .from(".rrf-node", { scale: 0.3, opacity: 0, transformOrigin: "50% 50%", duration: 0.3 }, "<0.2")
          .from(".top8 rect", { scaleX: 0, transformOrigin: "0 50%", stagger: 0.04, duration: 0.3 })
          .fromTo(".recall", { attr: { width: 0.771 * 240 } }, { attr: { width: 0.886 * 240 }, duration: 0.5 }, "<")
          .to(counts, { recall: 88.6, duration: 0.5, onUpdate: paint }, "<")
        // 4: the answer arrives with its source
          .from(".answer", { y: 30, opacity: 0, duration: 0.4 })
          .from(".cite", { opacity: 0, scale: 0.8, transformOrigin: "0 50%", duration: 0.25 })
          .from(".refuse", { opacity: 0, y: 10, duration: 0.25 })
          .to({}, { duration: 0.4 });
        return () => setStage(0);
      });
      mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => { items.forEach((li) => li.classList.add("on")); counts.chunks = 2210; counts.recall = 88.6; paint(); });
    }, el);
    return () => ctx.revert();
  }, []);

  const chunks = [];
  for (let i = 0; i < 72; i++) {
    const c = i % 9, r = Math.floor(i / 9);
    const hit = [4, 13, 22, 30, 41, 47, 58, 66].includes(i);
    chunks.push(<rect key={i} className={`chunk${hit ? " hit" : ""}`} x={110 + c * 16} y={58 + r * 22} width={12} height={16} rx={2} />);
  }
  return (
    <section ref={sec} className="relative" aria-labelledby="pipe-h">
      <div className="pin min-h-screen flex items-center py-24">
        <div className="wrap grid gap-10 md:grid-cols-12 items-center">
          <div className="md:col-span-5">
            <p className="kicker">CollegeBot, scroll to run it</p>
            <h2 id="pipe-h" className="h-l mt-5">How a question becomes a cited answer.</h2>
            <ol className="mt-8 list-none p-0 grid gap-1">
              {STAGES.map((s, i) => (
                <li key={s.k} className={`stage-li${i === 0 ? " on" : ""}`}>
                  <div className="flex items-baseline gap-3"><span className="mono text-xs text-[var(--accent)]">{s.k}</span><span className="text-[var(--ink)] font-semibold text-lg">{s.h}</span></div>
                  <div className="mono mt-1"><span className="text-2xl text-[var(--ink)]">{s.n}</span> <span className="text-xs text-[var(--ink-3)]">{s.u}</span></div>
                  <p className="m-0 mt-1 text-[15px]">{s.t}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:col-span-7">
            <div className="figure-bare">
              <svg viewBox="0 0 640 460" className="w-full h-auto block" role="img" aria-label="Diagram: 27 documents split into 2,210 chunks, searched by FAISS and BM25, fused with reciprocal rank fusion into the top 8, then answered with a citation or a refusal.">
                <text className="pipe-label" x="14" y="30">documents</text>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <g key={i} className="doc"><rect x={18} y={46 + i * 34} width={54} height={28} rx={4} fill="none" stroke="var(--ink-3)" /><line x1={26} x2={62} y1={56 + i * 34} y2={56 + i * 34} stroke="var(--ink-3)" /><line x1={26} x2={52} y1={64 + i * 34} y2={64 + i * 34} stroke="var(--ink-3)" /></g>
                ))}
                <text className="pipe-label" x="14" y="268">27 files</text>
                <text className="pipe-label" x="110" y="30"><tspan className="n-chunks">0</tspan> chunks</text>
                {chunks}
                <g className="lane"><text className="pipe-label" x="292" y="62">FAISS, dense</text>{[0, 1, 2, 3, 4].map((i) => <rect key={i} className="cand" x={292} y={72 + i * 13} width={110 - i * 14} height={8} rx={3} fill="var(--ink-2)" />)}</g>
                <g className="lane"><text className="pipe-label" x="292" y="164">BM25, sparse</text>{[0, 1, 2, 3, 4].map((i) => <rect key={i} className="cand" x={292} y={174 + i * 13} width={104 - i * 12} height={8} rx={3} fill="var(--ink-2)" />)}</g>
                <path className="wire" d="M410 100 C 450 100, 450 150, 486 150" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="220" />
                <path className="wire" d="M410 200 C 450 200, 450 160, 486 160" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="220" />
                <g className="rrf-node"><circle cx={510} cy={155} r={24} fill="var(--accent)" /><text x={510} y={159} textAnchor="middle" className="pipe-strong" style={{ fill: "var(--on-accent)" }}>RRF</text></g>
                <text className="pipe-label" x="548" y="112">top 8</text>
                <g className="top8">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={548} y={122 + i * 10} width={76 - i * 5} height={6} rx={3} fill="var(--accent)" opacity={1 - i * 0.08} />)}</g>
                <text className="pipe-label" x="292" y="282">answer facts that reach the model</text>
                <rect x={292} y={292} width={240} height={10} rx={5} fill="var(--rule)" />
                <rect className="recall" x={292} y={292} width={185} height={10} rx={5} fill="var(--accent)" />
                <text className="pipe-strong" x="542" y="302"><tspan className="recall-n">77.1</tspan>%</text>
                <g className="answer">
                  <rect x={18} y={330} width={604} height={112} rx={4} fill="none" stroke="var(--rule)" />
                  <text className="pipe-label" x="36" y="358">Q: what are this year's hostel fees? (example)</text>
                  <text className="pipe-strong" x="36" y="386">A: the answer, quoted from the retrieved passage</text>
                  <g className="cite"><rect x={36} y={398} width={222} height={24} rx={12} fill="var(--accent-soft)" stroke="var(--accent)" /><text x={48} y={414} className="pipe-label" style={{ fill: "var(--accent)" }}>source: document name, page</text></g>
                  <text className="refuse pipe-label" x="276" y="414">or: "I don't know, that's not in my documents."</text>
                </g>
              </svg>
            </div>
            <p className="note">Figures from the collegebot-rag README. The question, the passages and the answer layout are illustrative.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
