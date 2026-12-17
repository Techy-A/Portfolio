import type React from "react";
import type { Metadata } from "next";
import Clip from "@/components/Clip";
import Live from "@/components/Live";
import AboutHero from "@/components/AboutHero";
import Reveal from "@/components/Reveal";
import { DECISIONS, EXPERIENCE, LINKS, SKILLS, bold } from "@/lib/data";

export const metadata: Metadata = { title: "About, Aryan Awasthi", description: "Final-year Electronics and Computer Engineering student at Thapar. Internship in model evaluation at Appy Pie (Pixazo). How I make technical decisions." };

function LiHead({ logo, title, sub, meta }: { logo: string; title: string; sub: string; meta: string }) {
  return (
    <div className="flex gap-4 items-start">
      <span className="li-logo">{logo}</span>
      <div>
        <p className="m-0 text-[var(--ink)] font-semibold text-lg leading-snug">{title}</p>
        <p className="m-0 text-[15px]">{sub}</p>
        <p className="m-0 mono text-xs text-[var(--ink-3)] mt-1">{meta}</p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <>
      <AboutHero />

      <section className="sec seam" aria-labelledby="exp-h">
        <div className="wrap split">
          <header className="rail" data-rv><p className="k">Experience</p><p className="v">Work, study and a student team.</p></header>
          <div>
            <h2 id="exp-h" className="h-l" data-rv="up">Where I have <em>worked and learned.</em></h2>
            <div className="li-row mt-10 spot" data-rv="rise">
              <LiHead logo="AP" title={EXPERIENCE.role} sub={`${EXPERIENCE.org}, internship`} meta={`${EXPERIENCE.when} . ${EXPERIENCE.where}`} />
              <ul className="list-none p-0 mt-5 grid gap-0">
                {EXPERIENCE.ledger.map(([h, t]) => (
                  <li key={h} className="grid gap-1 md:grid-cols-[180px_1fr] md:gap-7 border-t border-[var(--rule)] py-4"><p className="m-0 mono text-xs uppercase tracking-[.08em] text-[var(--ink)] pt-1">{h}</p><p className="m-0" dangerouslySetInnerHTML={{ __html: bold(t) }} /></li>
                ))}
              </ul>
              <div className="readout" style={{ marginTop: 28 }}>
                {EXPERIENCE.readout.map((r) => (
                  <div key={r.l}><span className="n"><span data-count={r.n} data-comma={r.comma ? "" : undefined}>{r.comma ? r.n.toLocaleString("en-US") : r.n}</span></span><span className="l">{r.l}</span></div>
                ))}
              </div>
            </div>
            <div className="li-row spot" data-rv="rise">
              <LiHead logo="TI" title="Thapar Institute of Engineering and Technology" sub="B.E. Electronics and Computer Engineering" meta="2023 to 2027 . Patiala, Punjab" />
              <p className="mt-4 mb-0 text-[16px]">JEE Main 2023: 92.2 percentile.</p>
            </div>
            <div className="li-row spot" data-rv="rise">
              <LiHead logo="TF" title="Low Voltage Systems, Team Fateh" sub="Student team, extracurricular" meta="Aug 2023 to Jul 2024" />
              <p className="mt-4 mb-0 text-[16px] max-w-[64ch]">Built a sensor integration project with an MPU-6050 gyroscope that drives driver indications for direction, speed and temperature, with hands-on PCB design and system-level debugging.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec seam" aria-labelledby="dec-h">
        <div className="wrap">
          <p className="kicker" data-rv>Decisions</p>
          <h2 id="dec-h" className="h-l mt-5 max-w-[18ch]" data-rv="up" style={{ "--rv-d": ".08s" } as React.CSSProperties}>Six calls I made, <em>and why.</em></h2>
          <p className="lead mt-5" data-rv style={{ "--rv-d": ".16s" } as React.CSSProperties}>Open one. The options I weighed are listed, the one I chose is marked, and an animation shows the reason.</p>
          <div className="mt-10">
            {DECISIONS.map((d, i) => (
              <details key={d.q} className="dec" data-cursor="OPEN" data-rv style={{ "--rv-d": `${i * 0.07}s` } as React.CSSProperties}>
                <summary>{d.q}<span className="sr-only"> ({d.src})</span></summary>
                <div className="grid gap-6 lg:grid-cols-12 pb-6">
                  <div className="lg:col-span-5">
                    <p className="mono text-xs text-[var(--ink-3)] mt-0">{d.src}</p>
                    <ul className="opts">{d.opts.map(([o, pick]) => <li key={o as string} className={pick ? "pick" : ""}>{o}</li>)}</ul>
                    <p className="mt-4 mb-0">{d.why}</p>
                  </div>
                  <div className="lg:col-span-7"><Clip src={d.video} caption={`Animation for: ${d.q}`} /></div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec seam" aria-labelledby="sk-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-rv><p className="kicker">Toolbox</p><h2 id="sk-h" className="h-l mt-5">What I <em>reach for.</em></h2></div>
          <dl className="lg:col-span-8 m-0 grid gap-6">
            {SKILLS.map(([h, t], i) => (
              <div key={h} className="border-t border-[var(--rule)] pt-4" data-rv style={{ "--rv-d": `${i * 0.08}s` } as React.CSSProperties}><dt className="mono text-xs uppercase tracking-[.12em] text-[var(--accent)]">{h}</dt><dd className="m-0 mt-2 text-[var(--ink)] text-lg">{t}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <Live />
      <Reveal />
    </>
  );
}
