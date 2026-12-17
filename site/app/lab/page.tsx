import type { Metadata } from "next";
import LabHero from "@/components/LabHero";
import Live from "@/components/Live";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Lab, Aryan Awasthi", description: "Four playable figures: rank models with Bradley-Terry, fuse retrievers, keep grammar errors in a transcript, and train self-pruning gates." };

function Head({ n, title, idea, src }: { n: string; title: string; idea: string; src: string }) {
  return (
    <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
      <p data-rv className="mono text-xs text-[var(--accent)] lab-num">{n}</p>
      <h2 data-rv="up" style={{ ["--rv-d" as string]: ".06s" }} className="h-l mt-3 text-[clamp(30px,3.6vw,52px)]">{title}</h2>
      <p data-rv style={{ ["--rv-d" as string]: ".14s" }} className="mt-4">{idea}</p>
      <p data-rv style={{ ["--rv-d" as string]: ".2s" }} className="note">From {src}</p>
    </div>
  );
}

export default function Lab() {
  return (
    <>
      <LabHero />

      <section className="seam lab-sec py-16 md:py-24 scroll-mt-16" id="arena">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Head n="01 / evaluation" title="Rank five models by picking winners." idea="Every pick is a match. Bradley-Terry turns the matches into ratings, and a bootstrap gives each rating a 95% interval. Early on the intervals overlap, so a confident rank would be a guess." src="IMAGE-LLP-VISION, bradley_terry_mle.py, ported to JavaScript" />
          <div data-rv="rise" className="lg:col-span-8 panel spot" data-fig="arena">
            <div className="duel" />
            <div className="ctrls"><button type="button" className="chip hot" data-act="sim" data-cursor="SIMULATE">Simulate 50 matches</button><button type="button" className="chip" data-act="reset">Reset</button><span className="mono text-sm"><span className="m-count">0</span> matches</span></div>
            <ol className="board" />
            <p className="learn" />
            <p className="note">Five illustrative models with hidden strengths. Ratings on an Elo-like scale from 1100 to 1900.</p>
          </div>
        </div>
      </section>

      <section className="seam lab-sec py-16 md:py-24 scroll-mt-16" id="fusion">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Head n="02 / retrieval" title="Fuse two searches that disagree." idea="Dense search and BM25 each put the right passage third or second. Reciprocal rank fusion adds 1 / (k + rank) from each list, so agreement wins without comparing raw scores." src="collegebot-rag, rag.py, k = 60" />
          <div data-rv="rise" className="lg:col-span-8 panel spot" data-fig="rrf">
            <div className="ctrls">
              <button type="button" className="chip" data-mode="dense" aria-pressed="false">Dense only</button>
              <button type="button" className="chip" data-mode="bm25" aria-pressed="false">BM25 only</button>
              <button type="button" className="chip" data-mode="hybrid" aria-pressed="true">Hybrid, RRF</button>
              <label className="rng">k<input type="range" min={1} max={120} defaultValue={60} aria-label="RRF constant k" data-cursor="DRAG" /><output>60</output></label>
            </div>
            <ol className="ranks" />
            <p className="learn" />
            <p className="note">Passage names are illustrative; the gold passage holds the answer.</p>
          </div>
        </div>
      </section>

      <section className="seam lab-sec py-16 md:py-24 scroll-mt-16" id="verbatim">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Head n="03 / speech" title="Keep the mistakes the score depends on." idea="Speech recognisers fix grammar by default, which hides exactly what a grammar rater needs. Prompting Whisper with a verbatim example keeps the errors and the fillers." src="shl-grammar-scoring, 01_transcribe.py" />
          <div data-rv="rise" className="lg:col-span-8 panel spot" data-fig="verbatim">
            <div className="ctrls"><button type="button" className="chip" data-v="0">Default transcript</button><button type="button" className="chip" data-v="1">Verbatim prompt</button></div>
            <p className="speech" />
            <div className="meter mt-4"><div className="flex justify-between mono text-sm mb-2"><span>predicted score <b className="sc text-[var(--accent)]">4.4</b> of 5</span><span>errors seen: <b className="seen">0</b></span></div><div className="tr"><span className="fl" /></div></div>
            <p className="learn" />
            <p className="note">The sentence and both scores are illustrative.</p>
          </div>
        </div>
      </section>

      <section className="seam lab-sec py-16 md:py-24 scroll-mt-16" id="gates">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Head n="04 / pruning" title="Let a network switch off its own weights." idea="Each weight has a sigmoid gate and the loss pays for every open gate. Gates that do not earn their keep close. Try L2 and watch the push fade just as gates near zero." src="Self-Pruning-Neural-Network, PrunableLinear" />
          <div data-rv="rise" className="lg:col-span-8 panel spot" data-fig="gates">
            <div className="ctrls">
              <button type="button" className="chip" data-pen="L1" aria-pressed="true">L1 penalty</button>
              <button type="button" className="chip" data-pen="L2" aria-pressed="false">L2 penalty</button>
              <label className="rng">lambda<input type="range" min={0} max={2} step={1} defaultValue={1} aria-label="Penalty strength" data-cursor="DRAG" /><output>0.03</output></label>
              <button type="button" className="chip hot" data-act="train" data-cursor="TRAIN">Train</button>
              <button type="button" className="chip" data-act="reset">Reset</button>
            </div>
            <div className="gates" />
            <div className="stats"><span>pruned <b className="pruned">0%</b></span><span>useful signal kept <b className="kept">100%</b></span><span>step <b className="epoch">0</b></span></div>
            <p className="note">128 illustrative gates with made-up usefulness. A gate below 0.01 counts as pruned, as in the real code.</p>
          </div>
        </div>
      </section>

      <Live />
      <Reveal />
    </>
  );
}
