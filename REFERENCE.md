# Design reference: enveda.com

Saved 2026-12-14 as the look to move toward. Nothing here is built yet. The plan is to review it after the week
and decide what to adopt. Observations only; no assets, copy or artwork are copied from the site.

Source: https://enveda.com/ (a drug-discovery company; WordPress theme by Maven Creative, GSAP and ScrollTrigger).
Measured at 1440 x 900 on 2026-12-14. Other inspirations are in SPEC.md.

## The feel in one line

A calm light page (soft grey, black type) that opens on one huge art-directed image, then lets very large type and
a few bold colour bars do the talking. Short: about 5,500 px tall, roughly six screens.

## Structure, top to bottom

| # | Block | What it is |
|:--|:--|:--|
| 1 | Hero | Full-bleed gradient and botanical artwork, centred white headline ("Life is smart. Let's learn from it."), one line of proof, one outlined pill button |
| 2 | Platform | Small mono eyebrow with a pixel glyph, a two-line heading, body text, one pill, and a round globe artwork on the right |
| 3 | Statement band | One enormous sentence ("From life on Earth, for life on Earth") with teal-to-blue colour bars sliding behind some words; where a bar overlaps a word, that word turns coral |
| 4 | Purpose | Split: artwork on the left, short copy and a pill on the right; the same colour bar crosses the artwork |
| 5 | Press | "As seen in" with a row of publication logos on a soft pink gradient |
| 6 | People | Full-bleed photograph, two-word headline ("Human. Nature."), one pill |
| 7 | Publication | A magazine-style "Issue 01" block with a gradient cover |
| 8 | Footer | A wordmark as wide as the page, small link columns, a gradient rule, a sign-off lockup |

Navigation is one slim row: logo left, Platform / Pipeline / Purpose / People in the middle, In-Veda / News / Press and
a pill "Careers" with an arrow on the right. It sits over the hero image, in white.

## Colour

| Role | Value | Notes |
|:--|:--|:--|
| Page | `#F3F3F3` | The body background; not white |
| Text | `#000000` | Almost everything is plain black |
| Button text on light | `#00022B` | A very dark navy |
| Hero text and outlines | `#FFFFFF` | Only over the hero and photo blocks |
| Rare accent | `#6670C0` | A periwinkle, used once |
| Colour bars | teal `#0099B0`-ish to blue `#0088E8`-ish | Estimated from screenshots, not read from CSS |
| Overlap text | coral `#E8503C`-ish | Estimated from screenshots |

Colour mostly lives in the artwork (warm orange, magenta, lime, violet gradients), not in the interface. The
interface itself stays black on grey.

## Type

| Role | Value |
|:--|:--|
| Family | ApfelGrotezk (weights 300 and 700 loaded; headings render at 500). Moderat 300 also loaded. Check the licences of both before any use |
| Hero heading | 79 px, weight 500, line height 71 px (0.9), letter spacing -0.36 px |
| Section heading | 53 px, weight 500, line height 51 px, letter spacing -1.37 px (about -0.026 em) |
| Small headings | 20 px, weight 500 |
| Body | 16 px on 24 px, black |
| Labels | Small monospace caps ("OUR PLATFORM") with a tiny pixel-block glyph in front |
| Statement band | Line spacing of about 175 px (estimated from a screenshot, not read from CSS); the loudest thing on the page |

One sans family does everything, plus a mono for labels. Headings are not bold; they are medium and tightly tracked.

## Buttons

Pill (radius 100 px), 17 px text, thin 1 px outline, tiny padding (4 px by 14 px), no fill. White outline on dark
art, navy text on light. Some have a multicolour gradient outline (gold to magenta to violet). Labels are Title Case
("See Our Pipeline", "Learn More"), one per block.

## Motion

Not measured frame by frame, so treat as likely, not certain: the site loads GSAP and ScrollTrigger, and the colour
bars in the statement band and the purpose image look scroll-driven (they sit at different offsets in different
screenshots). The press logos are a horizontal ticker. No video or canvas on the page.

## What we could take (suggestions, not decisions)

1. **A light default.** `#F3F3F3` with black type, keeping our dark theme as the alternative. Our light theme is warm
   stone; this is cooler and plainer.
2. **One statement band.** A giant sentence with two colour bars sliding behind words as you scroll. Candidates:
   "I build the test before I trust the model." or "lim n to infinity, effort(n) = still going". It also solves the
   "empty gap" between sections.
3. **Eyebrows with a glyph.** We already use mono labels; a small ASCII or pixel mark in front fits both worlds.
4. **Pill buttons with a gradient outline** for the one primary action per block.
5. **A page-wide wordmark in the footer** ("aryan awasthi" in Clash Display, edge to edge) with link columns under it.
6. **Shorter page.** Six screens. Ours is still about 7,300 px.
7. **One art-directed hero.** Ours is the ASCII hands. Enveda's hero is a gradient photo; the equivalent for us is a
   richer treatment of the hands rather than replacing them.

## Where it clashes with our rules (DESIGN.md)

| Our rule | Enveda does | Decision needed |
|:--|:--|:--|
| Ban 1 and the Idea: no gradients; no pure `#000` or `#FFF` surfaces | Multicolour gradients everywhere in the art; pure black type | Allow gradients in one place (hero art, bars) or keep flat colour |
| Ban 5: sentence case for buttons | Title Case buttons | Keep sentence case; it is our house style |
| Ban 2: Clash, Bricolage, Space Mono | One grotesque plus mono | Keep ours; the look comes from scale and spacing, not the typeface |
| Ban 7: no scroll-triggered fades on text | Scroll-driven bars and large type | We already added rising headlines; decide whether to keep them |
| Ban 3: hairlines and type, no boxes | Pale panels and image blocks | Probably fine; images are not boxed features |

## Not copied

Their artwork, photography, logos, copy, fonts and the exact layout. Use the ideas above, in our own palette and
type, with our own imagery.
