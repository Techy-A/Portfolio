import { LINKS } from "@/lib/data";
import { page } from "@/lib/paths";
import type React from "react";
import { asset } from "@/lib/paths";

// Footer after Aryan's "transmission" reference: framed corners, the invitation on the left, a moonlit ridge, a crescent and a few bright stars on the right,
// three columns of links and a closing line. Dark in both themes, like "The way I build".

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Icon({ name }: { name: "github" | "linkedin" | "resume" }) {
  if (name === "github")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
    );
  if (name === "linkedin")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z" /></svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M6 2.75h8.5L19.25 7.5v13.75H6z" /><path d="M14.25 2.75V7.75h5M9 12h7M9 15.5h7M9 19h4.5" /></svg>
  );
}

export default function Footer() {
  const navigate: [string, string][] = [["Home", page("/")], ["Work", page("/work")], ["Lab", page("/lab")], ["About", page("/about")]];
  const explore: [string, string][] = [["CollegeBot", LINKS.collegebot], ["INTUITY", LINKS.intuity], ["Kaggle", LINKS.kaggle]];
  const find: [string, string, "github" | "linkedin" | "resume"][] = [["GitHub", LINKS.github, "github"], ["LinkedIn", LINKS.linkedin, "linkedin"], ["Resume", LINKS.resume, "resume"]];
  return (
    <footer className="tx" aria-labelledby="tx-h">
      <div className="tx-frame">
        <i className="tx-c tl" aria-hidden="true" /><i className="tx-c tr" aria-hidden="true" /><i className="tx-c bl" aria-hidden="true" /><i className="tx-c br" aria-hidden="true" />
        <div className="tx-top">
          <span className="tx-id">TRANSMISSION_001</span>
        </div>

        <div className="tx-hero">
          <svg className="tx-art" viewBox="0 -140 1000 540" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
            <defs>
              <radialGradient id="tx-moon" cx=".7" cy=".4" r=".8">
                <stop offset="0" stopColor="#fff3d6" />
                <stop offset=".6" stopColor="#f0d49a" />
                <stop offset="1" stopColor="#d4ae6a" />
              </radialGradient>
              <radialGradient id="tx-halo">
                <stop offset="0" stopColor="#f0d49a" stopOpacity=".22" />
                <stop offset="1" stopColor="#f0d49a" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="tx-sundisc"><stop offset="0" stopColor="#fff6e2" /><stop offset=".55" stopColor="#f6cf86" /><stop offset="1" stopColor="#e09a4a" /></radialGradient>
              <radialGradient id="tx-sunglow"><stop offset="0" stopColor="#f2b062" stopOpacity=".55" /><stop offset="1" stopColor="#f2b062" stopOpacity="0" /></radialGradient>
              <filter id="tx-soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.4" /></filter>
            </defs>
            <image className="n-only" href={asset("/media/ridge.webp")} x="0" y="0" width="1000" height="400" preserveAspectRatio="xMaxYMax slice" />
            <image className="d-only" href={asset("/media/ridge-day.webp")} x="0" y="0" width="1000" height="400" preserveAspectRatio="xMaxYMax slice" />
            <circle className="tx-halo" cx="872" cy="-62" r="120" fill="url(#tx-halo)" />
            <g className="d-only tx-sun"><circle cx="872" cy="-62" r="58" fill="url(#tx-sunglow)" /><circle cx="872" cy="-62" r="24" fill="url(#tx-sundisc)" /></g>
            <g className="n-only" transform="translate(872 -62) rotate(-28)">
              <path d="M -5.50 -23.36 A 24 24 0 1 1 -5.50 23.36 A 24 24 0 0 0 -5.50 -23.36 Z" fill="#f0d49a" opacity=".5" filter="url(#tx-soft)" />
              <path d="M -5.50 -23.36 A 24 24 0 1 1 -5.50 23.36 A 24 24 0 0 0 -5.50 -23.36 Z" fill="url(#tx-moon)" />
            </g>
            <g className="tx-star n-only" style={{ "--d": "4.2s", "--dl": "0s" } as React.CSSProperties}><circle cx="560" cy="-70" r="5.4" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><path d="M 550.6 -70 H 569.4 M 560 -79.3 V -60.6" stroke="#f6e3b8" strokeWidth=".6" opacity=".55" /><circle cx="560" cy="-70" r="1.7" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "5.1s", "--dl": "1.3s" } as React.CSSProperties}><circle cx="642" cy="-12" r="3.8" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><circle cx="642" cy="-12" r="1.2" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "3.6s", "--dl": "0.6s" } as React.CSSProperties}><circle cx="708" cy="-96" r="6.7" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><path d="M 696.5 -96 H 719.5 M 708 -107.5 V -84.5" stroke="#f6e3b8" strokeWidth=".6" opacity=".55" /><circle cx="708" cy="-96" r="2.1" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "4.8s", "--dl": "2.1s" } as React.CSSProperties}><circle cx="770" cy="24" r="4.2" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><circle cx="770" cy="24" r="1.3" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "5.4s", "--dl": "1.8s" } as React.CSSProperties}><circle cx="930" cy="-108" r="4.8" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><path d="M 921.8 -108 H 938.2 M 930 -116.2 V -99.8" stroke="#f6e3b8" strokeWidth=".6" opacity=".55" /><circle cx="930" cy="-108" r="1.5" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "4.4s", "--dl": "0.9s" } as React.CSSProperties}><circle cx="968" cy="-30" r="3.5" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><circle cx="968" cy="-30" r="1.1" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "6s", "--dl": "2.6s" } as React.CSSProperties}><circle cx="600" cy="52" r="3.2" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><circle cx="600" cy="52" r="1.0" fill="#fff6e2" /></g>
            <g className="tx-star n-only" style={{ "--d": "5.6s", "--dl": "3.1s" } as React.CSSProperties}><circle cx="818" cy="-58" r="3.2" fill="#f6e3b8" opacity=".22" filter="url(#tx-soft)" /><circle cx="818" cy="-58" r="1.0" fill="#fff6e2" /></g>
          </svg>
          <div className="tx-copy">
            <h2 id="tx-h" className="tx-h">
              <span>Have a problem worth <em>solving?</em></span>
              <span className="dim">I&rsquo;d like to hear about it.</span>
            </h2>
            <p className="tx-sub">AI, data, experiments, unusual ideas or just a good conversation.<br />I&rsquo;m always interested in what comes next.</p>
            <a className="tx-btn" href={LINKS.linkedin} {...ext}>Message me on LinkedIn <span aria-hidden="true">&#8599;</span></a>
            <p className="tx-alt">or email <a href={LINKS.email}>{LINKS.emailText}</a></p>
          </div>
        </div>

        <nav className="tx-cols" aria-label="Footer">
          <div>
            <p className="tx-k">Navigate</p>
            <ul>{navigate.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div>
            <p className="tx-k">Explore</p>
            <ul>{explore.map(([l, h]) => <li key={l}><a href={h} {...ext}>{l}</a></li>)}</ul>
          </div>
          <div>
            <p className="tx-k">Find me</p>
            <ul className="tx-ic">{find.map(([l, h, ic]) => <li key={l}><a href={h} {...ext}><Icon name={ic} />{l}</a></li>)}</ul>
          </div>
        </nav>

        <div className="tx-bottom">
          <span>ARYAN AWASTHI &middot; 2027</span>
          <span className="tx-end">END OF TRANSMISSION.</span>
        </div>
      </div>
      <p className="tx-credit">ASCII hands after Michelangelo&rsquo;s fresco, found on Pinterest, original artist unknown.</p>
    </footer>
  );
}
