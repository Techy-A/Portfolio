import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Space_Mono, Cormorant_Garamond, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import MailCopy from "@/components/MailCopy";
import Footer from "@/components/Footer";

// Type: Clash Display for names and headings, Bricolage Grotesque to read, Instrument Serif italic for the
// fine accent words, Space Mono for figures and the ASCII work. The same three families as the old site, plus the serif.
const clash = localFont({ src: [{ path: "./fonts/ClashDisplay-500.woff2", weight: "500" }, { path: "./fonts/ClashDisplay-600.woff2", weight: "600" }], variable: "--font-clash", display: "swap" });
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const garamond = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-garamond", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex", display: "swap" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-jet", display: "swap" });

export const metadata: Metadata = {
  title: "Aryan Awasthi, machine learning and data",
  description: "Aryan Awasthi, final-year ENC student at Thapar: speech scoring, retrieval and model evaluation, each with the number that proves it. Try INTUITY and CollegeBot live.",
  metadataBase: new URL("https://aryanawasthi.vercel.app"),
  openGraph: { title: "Aryan Awasthi, machine learning and data", description: "I try every reasonable answer, then prove which one is better.", images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#0b0c0f", width: "device-width", initialScale: 1 };

// Runs before paint: theme and reduced motion.
const BOOT = `try{var t=localStorage.getItem("aa-theme");if(t==="day"){document.documentElement.setAttribute("data-theme","day");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f3ebdd")}}catch(e){}
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");if(rm)document.documentElement.classList.add("no-anim");`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clash.variable} ${sans.variable} ${serif.variable} ${mono.variable} ${garamond.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--on-accent)]">Skip to content</a>
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MailCopy />
      </body>
    </html>
  );
}
