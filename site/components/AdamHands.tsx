"use client";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/paths";

// The ASCII Creation of Adam hands from the old site, ported as-is:
// a 40-step denoising sampler on load, pointer heat that re-noises the characters in gold,
// a pulse from God's fingertip on tap, and the two hands drifting together as you scroll.
const W = 736, H = 414, STEPS = 40;
const SPLIT = 379, GOD = [423, 204], BW = 2, BH = 3, COLS = 368, ROWS = 138;

function rng(seed: number) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }

export default function AdamHands({ children }: { children?: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLOutputElement>(null);
  const again = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const art = box.current!;
    const cvs = art.querySelector("canvas")!;
    const img = art.querySelector("img")!;
    const spark = art.querySelector<HTMLElement>(".spark")!;
    const ctx = cvs.getContext("2d", { willReadFrequently: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ctx) return;
    const INK: Record<string, number[]> = { dark: [236, 233, 227], light: [20, 20, 24] };
    const GOLD: Record<string, number[]> = { dark: [217, 178, 111], light: [134, 92, 26] };
    const mode = () => (document.documentElement.getAttribute("data-theme") === "day" ? "light" : "dark");
    let alpha: Uint8ClampedArray | null = null, clean: ImageData | null = null, running = 0, drift = 0, pulse = -1, looping = false;
    let buf: ImageData | null = null, ink2: Uint8Array | null = null, raf = 0, dead = false;
    const heat = new Float32Array(COLS * ROWS), fx = rng(7);

    const blit = (d: ImageData) => {
      if (!drift) { ctx.putImageData(d, 0, 0); return; }
      ctx.clearRect(0, 0, W, H);
      ctx.putImageData(d, drift, 0, 0, 0, SPLIT, H);
      ctx.putImageData(d, -drift, 0, SPLIT, 0, W - SPLIT, H);
    };
    const prepare = () => {
      if (!alpha) {
        ctx.drawImage(img, 0, 0, W, H);
        const src = ctx.getImageData(0, 0, W, H).data;
        alpha = new Uint8ClampedArray(src.length / 4);
        for (let i = 0, j = 0; i < src.length; i += 4, j++) {
          const a = Math.max(src[i], src[i + 1], src[i + 2]);
          alpha[j] = a < 14 ? 0 : Math.min(255, a * 1.3);
        }
      }
      const c = INK[mode()], d = ctx.createImageData(W, H), p = d.data;
      for (let n = 0, k = 0; n < alpha.length; n++, k += 4) { p[k] = c[0]; p[k + 1] = c[1]; p[k + 2] = c[2]; p[k + 3] = alpha[n]; }
      clean = d; buf = null;
      blit(clean);
      art.classList.add("live");
    };
    const sample = () => {
      if (reduce || !clean) return;
      const id = ++running, rnd = rng((Math.random() * 4294967296) >>> 0);
      const frame = ctx.createImageData(W, H), src = clean.data, o = frame.data, c = INK[mode()];
      let step = STEPS, last = 0;
      art.classList.add("noise");
      const tick = (ts: number) => {
        if (id !== running || dead) return;
        if (ts - last < 32) { raf = requestAnimationFrame(tick); return; }
        last = ts;
        const sigma = Math.pow(step / STEPS, 1.6);
        for (let y = 0; y < H; y += 3) for (let x = 0; x < W; x += 2) {
          const noisy = rnd() < sigma, n = rnd() * 170 * sigma;
          for (let yy = y; yy < y + 3 && yy < H; yy++) for (let xx = x; xx < x + 2 && xx < W; xx++) {
            const i = (yy * W + xx) * 4;
            if (noisy) { o[i] = c[0]; o[i + 1] = c[1]; o[i + 2] = c[2]; o[i + 3] = n; }
            else { o[i] = src[i]; o[i + 1] = src[i + 1]; o[i + 2] = src[i + 2]; o[i + 3] = src[i + 3]; }
          }
        }
        blit(frame);
        if (out.current) out.current.textContent = "t = " + step;
        if (step-- > 0) { raf = requestAnimationFrame(tick); return; }
        blit(clean!);
        art.classList.remove("noise");
        if (out.current) out.current.textContent = "t = 0";
      };
      raf = requestAnimationFrame(tick);
    };
    const inkCells = () => {
      ink2 = new Uint8Array(COLS * ROWS);
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        let m = 0;
        for (let y = r * BH; y < r * BH + BH; y++) for (let x = c * BW; x < c * BW + BW; x++) m = Math.max(m, alpha![y * W + x]);
        ink2[r * COLS + c] = m > 24 ? 1 : 0;
      }
    };
    const warm = (px: number, py: number, radius: number, amount: number) => {
      const c0 = Math.max(0, ((px - radius) / BW) | 0), c1 = Math.min(COLS - 1, ((px + radius) / BW) | 0);
      const r0 = Math.max(0, ((py - radius) / BH) | 0), r1 = Math.min(ROWS - 1, ((py + radius) / BH) | 0);
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const dx = c * BW - px, dy = r * BH - py, f = 1 - (dx * dx + dy * dy) / (radius * radius);
        if (f > 0) { const k = r * COLS + c; heat[k] = Math.min(1, heat[k] + amount * f); }
      }
    };
    const paint = () => {
      looping = false;
      if (!clean || !ink2 || art.classList.contains("noise") || dead) return;
      if (!buf) buf = ctx.createImageData(W, H);
      const o = buf.data, gold = GOLD[mode()];
      o.set(clean.data);
      let hot = false;
      if (pulse >= 0) {
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
          const dx = c * BW - GOD[0], dy = r * BH - GOD[1], d = Math.sqrt(dx * dx + dy * dy) - pulse;
          if (d > -26 && d < 0) { const k = r * COLS + c; heat[k] = Math.max(heat[k], 0.8 * (1 + d / 26)); }
        }
        pulse = pulse > 820 ? -1 : pulse + 14;
      }
      for (let k = 0; k < heat.length; k++) {
        const hk = heat[k];
        if (hk < 0.02) { heat[k] = 0; continue; }
        hot = true; heat[k] = hk * 0.9;
        if (!ink2[k] || fx() > hk) continue;
        const cr = (k / COLS) | 0, cc = k - cr * COLS, a = 90 + fx() * 165 * hk;
        for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) {
          const i = ((cr * BH + y) * W + cc * BW + x) * 4;
          o[i] = gold[0]; o[i + 1] = gold[1]; o[i + 2] = gold[2]; o[i + 3] = a;
        }
      }
      blit(buf);
      if (hot || pulse >= 0) loop();
    };
    const loop = () => { if (!looping) { looping = true; requestAnimationFrame(paint); } };
    const toCanvas = (e: PointerEvent) => {
      const r = art.querySelector(".stage")!.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
    };
    const move = (e: PointerEvent) => {
      const [x, y] = toCanvas(e), dx = x - SPLIT, dy = y - 210;
      art.style.setProperty("--near", Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 140).toFixed(2));
      warm(x, y, 26, 0.55); loop();
    };
    const leave = () => art.style.setProperty("--near", "0");
    const down = (e: PointerEvent) => {
      const [x, y] = toCanvas(e);
      warm(x, y, 34, 0.9); pulse = 0; loop();
      spark.classList.remove("fire"); void spark.offsetWidth; spark.classList.add("fire");
    };
    const scroll = () => {
      const hero = art.closest("section")!;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight * 0.6)));
      const d = Math.round(p * 18);
      if (d !== drift) { drift = d; art.style.setProperty("--near", (p * 0.8).toFixed(2)); loop(); if (!ink2 && clean) blit(clean); }
    };
    // the day/night toggle flips data-theme: repaint the ink in the new colour
    const mo = new MutationObserver(() => { if (alpha) { prepare(); loop(); } });
    const btn = again.current;
    const resample = () => sample();

    const start = () => {
      try { prepare(); } catch { return; }   // a canvas that cannot be read keeps the plain image
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      btn?.addEventListener("click", resample);
      if (reduce) return;
      inkCells();
      art.addEventListener("pointermove", move);
      art.addEventListener("pointerleave", leave);
      art.addEventListener("pointerdown", down);
      window.addEventListener("scroll", scroll, { passive: true });
      sample();
    };
    if (img.complete && img.naturalWidth) start(); else img.addEventListener("load", start, { once: true });
    return () => {
      dead = true; cancelAnimationFrame(raf); mo.disconnect();
      btn?.removeEventListener("click", resample);
      art.removeEventListener("pointermove", move); art.removeEventListener("pointerleave", leave); art.removeEventListener("pointerdown", down);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <figure className="adam">
        <div ref={box} className="art" role="img" aria-label="The hands of God and Adam from Michelangelo's fresco, their index fingers almost touching, in ASCII characters.">
          <div className="stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/adam.jpg")} alt="" width={W} height={H} decoding="async" fetchPriority="high" />
            <canvas width={W} height={H} aria-hidden="true" />
            <span className="spark" aria-hidden="true" />
          </div>
        </div>
      </figure>
      {children}
      <p className="sample">
        <span>The hands are denoised from noise in 40 steps, like a diffusion sampler. Touch them to add noise back.</span>
        <output ref={out} aria-live="off">t = 0</output>
        <button ref={again} type="button">Sample again</button>
      </p>
    </>
  );
}
