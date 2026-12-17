"use client";
import { useEffect, useState } from "react";
import { LINKS } from "@/lib/data";
import { page } from "@/lib/paths";

const PAGES = [["Work", "/work"], ["Lab", "/lab"], ["About", "/about"]];
const href = (p: string) => page(p);

export default function Nav() {
  const [here, setHere] = useState("");
  const [day, setDay] = useState(false);
  useEffect(() => {
    setHere(location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/");
    setDay(document.documentElement.getAttribute("data-theme") === "day");
  }, []);
  const flip = () => {
    const next = !day;
    const apply = () => {
      setDay(next);
      if (next) document.documentElement.setAttribute("data-theme", "day"); else document.documentElement.removeAttribute("data-theme");
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#f3ebdd" : "#0b0c0f");
    };
    try { localStorage.setItem("aa-theme", next ? "day" : "night"); } catch {}
    // a soft cross-fade between night and day where the browser supports it
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (d.startViewTransition && !document.documentElement.classList.contains("no-anim")) d.startViewTransition(apply); else apply();
  };
  return (
    <header className="nav">
      <div className="nav-bg" />
      <div className="wrap nav-in">
        <a className="brand" href={page("/")}>aryan.awasthi</a>
        <nav className="links" aria-label="Pages">
          {PAGES.map(([l, h]) => (
            <a key={h} href={href(h)} aria-current={here.endsWith(h) ? "page" : undefined}>{l}</a>
          ))}
          <button type="button" onClick={flip} aria-pressed={day} aria-label="Switch between dark and warm day theme">{day ? "Night" : "Day"}</button>
          <a className="cv" href={LINKS.resume} data-cursor="CV">CV</a>
        </nav>
      </div>
    </header>
  );
}
