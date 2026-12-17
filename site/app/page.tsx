import AdamHands from "@/components/AdamHands";
import WayIBuild from "@/components/WayIBuild";
import PinnedPipeline from "@/components/PinnedPipeline";
import Covers from "@/components/Covers";
import Live from "@/components/Live";
import Reveal from "@/components/Reveal";
import { LINKS, EXPERIENCE } from "@/lib/data";
import { page } from "@/lib/paths";

const READOUT = [
  { n: "0.55", l: "RMSE, INTUITY against human raters", count: 0.55, dec: 2 },
  { n: "88.6%", l: "CollegeBot facts reaching the model", count: 88.6, dec: 1, suf: "%" },
  { n: "1,050", l: "match-ups rated at my internship", count: 1050, comma: true },
  { n: "81", l: "backend tests in Reporter", count: 81 },
];

export default function Home() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-name">
        <AdamHands>
        <div className="hero-copy">
          <p className="pill"><span className="dot" aria-hidden="true" />Open to ML and data roles</p>
          <h1 id="hero-name" className="name">Aryan Awasthi</h1>
          <p className="tagline">
            <span className="sr-only">The limit of effort of n, as n goes to infinity, equals still going.</span>
            <span className="lim" aria-hidden="true">lim<sub>n&nbsp;&rarr;&nbsp;&infin;</sub></span>
            <code aria-hidden="true"> effort(n) = <em>still going</em></code>
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="lead mx-auto">I try every reasonable answer, then prove which one is better.</p>
          <p className="sub">Machine learning and data student at Thapar Institute. Most recently an <strong>AI Research Intern on model evaluation</strong> at Appy Pie (Pixazo), where I ranked 15 models over 1,050 match-ups with Elo, Bradley-Terry and bootstrap confidence intervals.</p>
          <div className="actions">
            <a className="btn primary" href={LINKS.resume}>Resume (PDF)</a>
            <a className="btn" href={page("/work")}>See the work</a>
            <a className="btn" href={LINKS.email}>Email me</a>
          </div>
          <p className="hlinks">
            {([["INTUITY", "live demo", LINKS.intuity], ["CollegeBot", "live demo", LINKS.collegebot], ["LinkedIn", "", LINKS.linkedin], ["GitHub", "", LINKS.github], ["Kaggle", "", LINKS.kaggle]] as const).map(([t, s, h]) => (
              <a key={t} href={h} target="_blank" rel="noopener noreferrer">{t}{s && <small>{s}</small>}<span className="ar" aria-hidden="true">&#8599;</span></a>
            ))}
          </p>
        </div>
        </AdamHands>
        <div className="readout">
          {READOUT.map((r) => (
            <div key={r.l}>
              <span className="n"><span data-count={r.count} data-dec={r.dec ?? 0} data-comma={r.comma ? "" : undefined}>{r.n.replace("%", "")}</span>{r.suf}</span>
              <span className="l">{r.l}</span>
            </div>
          ))}
        </div>
      </section>

      <WayIBuild />

      <PinnedPipeline />

      <Covers />

      <section className="sec seam">
        <div className="wrap split">
          <header className="rail" data-rv><p className="k">Most recent</p><p className="v">{EXPERIENCE.when}, {EXPERIENCE.where}</p></header>
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7" data-rv>
              <h2 className="h-l">{EXPERIENCE.role}, {EXPERIENCE.org}.</h2>
              <p className="lead mt-5">I built the statistical leaderboard behind 15 generative models. It reported 95% intervals, not just ranks, and it caught three broken scoring signals before launch.</p>
              <a className="btn mt-7" href={page("/about")}>The full story</a>
            </div>
            <a className="teaser lg:col-span-5 spot" data-rv="rise" href={page("/lab")}>
              <span className="k">Lab</span>
              <span className="t">Rank five models yourself.</span>
              <span className="d">Pick winners and watch Bradley-Terry ratings and their intervals settle. The same maths as the internship leaderboard.</span>
              <span className="go">Open the lab &rarr;</span>
            </a>
          </div>
        </div>
      </section>
      <Live />
      <Reveal />
    </>
  );
}
