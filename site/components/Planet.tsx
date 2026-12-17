import { asset } from "@/lib/paths";

// A gold, cratered moon. The surface is a rendered texture (public/media/moon-r.webp, made by a small script from a
// crater height field, fractal noise and one light), cropped to the part of the disc either page shows:
// x from 0.17 to 1 and y from -0.05 to 1, in radius units. moon-l.webp is the same image mirrored, lit from the left.
// Draw it inside an <svg>; a thin rim light on the lit limb sits on top.

type Props = { id: string; cx: number; cy: number; r: number; side: "right" | "left" };

export default function Planet({ id, cx, cy, r, side }: Props) {
  const w = 0.83 * r, h = 1.05 * r;
  const x = side === "right" ? cx + 0.17 * r : cx - r;
  const lit = side === "right" ? -Math.PI / 3.4 : -Math.PI + Math.PI / 3.4;
  return (
    <g className="planet">
      <defs>
        <linearGradient id={`${id}-rim`} gradientUnits="userSpaceOnUse" x1={cx} y1={cy} x2={cx + Math.cos(lit) * r} y2={cy + Math.sin(lit) * r}>
          <stop offset=".6" stopColor="#d4ae6a" stopOpacity="0" />
          <stop offset="1" stopColor="#f0cf8f" stopOpacity=".9" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={Math.max(3, r / 110)} /></filter>
      </defs>
      <image className="n-only" href={asset(`/media/moon-${side === "right" ? "r" : "l"}.webp`)} x={x} y={cy - r} width={w} height={h} preserveAspectRatio="none" />
      <image className="d-only" href={asset(`/media/moon-${side === "right" ? "r" : "l"}-day.webp`)} x={x} y={cy - r} width={w} height={h} preserveAspectRatio="none" />
      <circle cx={cx} cy={cy} r={r - 1} fill="none" stroke={`url(#${id}-rim)`} strokeWidth="5" filter={`url(#${id}-glow)`} opacity=".45" />
      <circle cx={cx} cy={cy} r={r - 0.6} fill="none" stroke={`url(#${id}-rim)`} strokeWidth="1" opacity=".8" />
    </g>
  );
}
