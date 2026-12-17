import type { Metadata } from "next";
import Clip from "@/components/Clip";
import Filter from "@/components/Filter";
import Live from "@/components/Live";
import Reveal from "@/components/Reveal";
import WorkHero from "@/components/WorkHero";
import { ALSO, PROJECTS, bold } from "@/lib/data";

export const metadata: Metadata = { title: "Work, Aryan Awasthi", description: "Seven machine learning projects, each with its problem, measured result, limits, pipeline and an animation of the core idea." };

const ART: Record<string, { fig: string; caption: string }> = {
  intuity: { fig: "intuity-loop", caption: "The four steps INTUITY takes on every clip: listen, transcribe verbatim, measure, score. The clip and score drawn here are illustrative." },
  reporter: { fig: "reporter", caption: "Questions fall through the safest gate first. The share of questions at each gate is illustrative." },
};

export default function Work() {
  return (
    <>
      <WorkHero />
      <div className="wrap work-filter" data-rv><Filter /></div>
      {PROJECTS.map((p, i) => {
        const art = ART[p.id];
        return (
          <article key={p.id} id={p.id} data-tags={p.tags.join(" ")} className="seam py-16 md:py-24 scroll-mt-20">
            <div className="wrap grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
                <p data-rv className="mono text-xs text-[var(--ink-3)]">{String(i + 1).padStart(2, "0")} / 07 {p.status ? <span className="text-[var(--accent)]"> . {p.status}</span> : null}</p>
                <h2 data-rv="up" style={{ ["--rv-d" as string]: ".06s" }} className="h-l mt-3">{p.name}</h2>
                <p data-rv style={{ ["--rv-d" as string]: ".12s" }} className="mt-3 text-[var(--ink)] text-lg">{p.oneLine}</p>
                <p data-rv="count" style={{ ["--rv-d" as string]: ".18s" }} className="metric mt-6">{p.metric.v}<small>{p.metric.unit}</small></p>
                <dl data-rv style={{ ["--rv-d" as string]: ".24s" }} className="case">
                  <dt>Problem</dt><dd dangerouslySetInnerHTML={{ __html: bold(p.problem) }} />
                  <dt>Result</dt><dd dangerouslySetInnerHTML={{ __html: bold(p.result) }} />
                  <dt>Limits</dt><dd dangerouslySetInnerHTML={{ __html: bold(p.limit) }} />
                </dl>
                <div data-rv style={{ ["--rv-d" as string]: ".3s" }} className="flex flex-wrap gap-3 mt-6">
                  {p.live && <a className="btn hot" href={p.live} data-cursor="OPEN">Try it live</a>}
                  <a className="btn" href={p.href} data-cursor="SOURCE">{p.repo ? "Code on GitHub" : "Open"}</a>
                </div>
              </div>
              <div className="lg:col-span-7 grid gap-6 content-start">
                {p.video && <div data-rv="rise" className="spot"><Clip src={p.video.src} caption={p.video.caption} phone={p.video.phone} /></div>}
                {art && (
                  <figure data-rv="rise" className="m-0">
                    <div className="plate spot" data-fig={art.fig}><canvas /></div>
                    <figcaption className="cap"><b>Animation</b>{art.caption}</figcaption>
                  </figure>
                )}
                <div data-rv="rise" className="pipe spot" data-cursor="TRACE"><pre dangerouslySetInnerHTML={{ __html: bold(p.pipe) }} /></div>
              </div>
            </div>
          </article>
        );
      })}
      <section className="sec seam">
        <div className="wrap">
          <p data-rv className="kicker">Also built</p>
          <ul className="list-none p-0 mt-8 grid md:grid-cols-2 gap-x-10 gap-y-8">
            {ALSO.map((a) => (
              <li key={a.name} data-rv className="border-t border-[var(--rule)] pt-5"><a className="no-underline group" href={a.href}><span className="text-[var(--ink)] text-2xl font-[family-name:var(--font-display)] font-medium tracking-tight group-hover:text-[var(--accent)]">{a.name}</span><span className="block mt-2 text-[var(--ink-2)]">{a.text}</span></a></li>
            ))}
          </ul>
        </div>
      </section>
      <Live />
      <Reveal />
    </>
  );
}
