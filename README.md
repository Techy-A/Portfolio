<p align="center">
  <a href="https://aryanawasthi.vercel.app/"><img src="./og.png" width="100%" alt="Portfolio of Aryan Awasthi: machine learning, model evaluation and data. Open the live site."></a>
</p>

<p align="center"><a href="https://aryanawasthi.vercel.app/"><b>Open the live site</b></a></p>

# Portfolio

Personal portfolio of Aryan Awasthi: machine learning, model evaluation and data.

```
      .o.       ooooooooo.   oooooo   oooo       .o.       ooooo      ooo
     .888.      `888   `Y88.  `888.   .8'       .888.      `888b.     `8'
    .8"888.      888   .d88'   `888. .8'       .8"888.      8 `88b.    8
   .8' `888.     888ooo88P'     `888.8'       .8' `888.     8   `88b.  8
  .88ooo8888.    888`88b.        `888'       .88ooo8888.    8     `88b.8
 .8'     `888.   888  `88b.       888       .8'     `888.   8       `888
o88o     o8888o o888o  o888o     o888o     o88o     o8888o o8o        `8
```

A four-page site (Home, Work, Lab, About) built with Next.js as a static export: GSAP and Lenis for motion, a night theme and a warm day theme.

## Files

| Path | What it is |
|:--|:--|
| `site/` | Source: the Next.js app (`app/` pages, `components/`, `lib/data.ts` for every fact and link, `public/` for media). |
| `index.html`, `work.html`, `lab.html`, `about.html`, `_next/`, `media/` | The built site, copied from `site/out/`. Vercel serves the repo root as is (`vercel.json`). |
| `scripts/check.py` | Static checks on the built pages: links resolve, no dashes or emoji, no rank claims. |
| `src/manim/` | [Manim](https://www.manim.community/) scenes (MIT) that render the clips in `media/`. |
| `src/og.py`, `src/og.html`, `src/linkcard.*` | Sources for `og.png` and the CollegeBot link card. |
| `adam.jpg` | ASCII rendering of the hands from The Creation of Adam. Found on Pinterest; the original artist is unknown, so it is credited that way on the page. |
| `llms.txt` | Plain-text summary of the site for AI assistants. |
| `AryanAwasthi.pdf` | Resume, linked from every page. |

## Update the site

```
cd site && npm ci && npm run build
cd .. && cp -r site/out/. . && rm -rf _not-found _not-found.html _not-found.txt
python3 scripts/check.py
```

## Editing

Change copy and links in `site/lib/data.ts`, pages in `site/app/`, styles in `site/app/globals.css`, then follow "Update the site" above.

To redo the link preview, run `python3 src/og.py` and screenshot `src/og.html` at 1200 x 627 as `og.png`.

To redo the Method animations, install Manim Community and the Space Mono font, then run `python src/manim/render.py`.
The videos are committed, so building and testing the site never needs Manim.

## Pipeline

- **CI** (`.github/workflows/ci.yml`): on every push and pull request, runs the static checks on the built
  pages, then builds `site/` to make sure the source still compiles.
- **Deploy**: Vercel builds nothing (`vercel.json`: output is the repo root) and redeploys on every push to
  `main`. It also sets security headers and long cache lifetimes for images and video.
- **Analytics**: Vercel Web Analytics, enabled in the Vercel project's Analytics tab.

Deployed on Vercel at https://aryanawasthi.vercel.app/ (Hobby plan, no build step, output directory is the repo root). Every push to `main` redeploys.
