"use client";
import { useEffect } from "react";

// A mailto link does nothing on a computer with no mail app set up. So every email link on the site also copies
// the address and says so, while still opening the mail app where there is one.
export default function MailCopy() {
  useEffect(() => {
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="mailto:"]') as HTMLAnchorElement | null;
      if (!a) return;
      const addr = a.getAttribute("href")!.slice(7).split("?")[0];
      const show = (msg: string) => {
        let t = document.querySelector(".mail-toast") as HTMLDivElement | null;
        if (!t) { t = document.createElement("div"); t.className = "mail-toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
        t.textContent = msg; t.classList.add("on");
        clearTimeout(timer); timer = window.setTimeout(() => t!.classList.remove("on"), 3200);
      };
      try {
        navigator.clipboard.writeText(addr).then(() => show("Email copied: " + addr), () => show(addr));
      } catch { show(addr); }
    };
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("click", onClick); clearTimeout(timer); };
  }, []);
  return null;
}
