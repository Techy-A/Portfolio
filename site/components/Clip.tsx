import { asset } from "@/lib/paths";

// A rendered Manim clip. Plays only while on screen; phones get the portrait render.
export default function Clip({ src, caption, phone = true, label = "Animation" }: { src: string; caption: string; phone?: boolean; label?: string }) {
  return (
    <figure className="m-0">
      <div className="plate">
        <video className="anim" data-phone={phone ? "" : undefined} muted loop playsInline preload="none" poster={asset(`/media/${src}.webp`)} aria-label={caption}>
          <source src={asset(`/media/${src}.mp4`)} type="video/mp4" />
        </video>
      </div>
      <figcaption className="cap"><b>{label}</b>{caption}</figcaption>
    </figure>
  );
}
