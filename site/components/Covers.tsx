import type React from "react";
import { PROJECTS } from "@/lib/data";
import { asset, page } from "@/lib/paths";

// A cover for every project, centred, no frames. Covers are the project's own animation:
// a rendered clip where there is one, the live canvas figure for INTUITY and Reporter.
const COVER: Record<string, { fig?: string; clip?: string }> = {
  intuity: { fig: "intuity-loop" },
  collegebot: { clip: "rrf" },
  reporter: { fig: "reporter" },
  grammar: { clip: "listen" },
  arena: { clip: "arena" },
  lora: { clip: "lora" },
  prune: { clip: "prune" },
};

export default function Covers() {
  return (
    <section className="sec seam" aria-labelledby="covers-h">
      <div className="wrap">
        <header className="centre-head" data-rv>
          <p className="kicker">Selected work</p>
          <h2 id="covers-h" className="h-l">Every project, <em>and the number it earned.</em></h2>
          <p className="lead">Seven builds. Each cover is that project&apos;s own animation. Open one for the problem, the result and where it fails.</p>
        </header>
        <ol className="covers">
          {PROJECTS.map((p, i) => {
            const c = COVER[p.id] ?? {};
            return (
              <li key={p.id} className={i === 0 ? "lead-cover" : undefined} data-rv="rise" style={{ "--rv-d": `${(i % 3) * 0.08}s` } as React.CSSProperties}>
                <a href={page(`/work#${p.id}`)} aria-label={`${p.name}: ${p.oneLine}`}>
                  <div className="cover" data-fig={c.fig}>
                    {c.fig ? <canvas aria-hidden="true" /> : (
                      <video className="anim" data-phone="" muted loop playsInline preload="none" poster={asset(`/media/${c.clip}.webp`)} aria-hidden="true">
                        <source src={asset(`/media/${c.clip}.mp4`)} type="video/mp4" />
                      </video>
                    )}
                  </div>
                  <div className="cover-meta">
                    <span className="no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="nm">{p.name}{p.status ? <i> {p.status}</i> : null}</span>
                    <span className="mt">{p.metric.v}<small> {p.metric.unit}</small></span>
                  </div>
                  <p className="one">{p.oneLine}</p>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
