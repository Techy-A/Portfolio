"""Write src/linkcard.html, the 1200 x 628 link-preview image for the CollegeBot live demo. Screenshot it to
media/collegebot-card.webp.

Why: the project card shows the demo the way LinkedIn shows a shared link, an image with the title and address below.
Input: media/collegebot-demo.webp (a screenshot of the live app answering a question with its sources).
Usage: python src/linkcard.py, then open src/linkcard.html at 1200 x 628 and save a screenshot as media/collegebot-card.webp.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

page = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>CollegeBot link preview</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..600&family=Space+Mono&display=swap" rel="stylesheet">
<style>
@font-face { font-family: "Clash Display"; src: url("../fonts/ClashDisplay-500.woff2") format("woff2"); font-weight: 500; }
html, body { margin: 0; }
body { width: 1200px; height: 628px; position: relative; overflow: hidden; background: #0F1013; color: #ECE9E3;
  font-family: "Bricolage Grotesque", sans-serif; }
body::before { content: ""; position: absolute; right: -120px; top: -80px; width: 760px; height: 760px; border-radius: 50%;
  background: radial-gradient(circle, rgba(217, 178, 111, .16), transparent 62%); }
.copy { position: absolute; left: 64px; top: 70px; width: 500px; }
.tag { margin: 0; font: 16px "Space Mono", monospace; letter-spacing: .1em; text-transform: uppercase; color: #9DC4AF;
  display: flex; align-items: center; gap: 10px; }
.tag i { width: 9px; height: 9px; border-radius: 50%; background: #9DC4AF; }
h1 { margin: 26px 0 0; font: 500 92px/0.95 "Clash Display", sans-serif; letter-spacing: -.025em; }
.pitch { margin: 24px 0 0; font-size: 31px; line-height: 1.3; color: #C9C5BD; letter-spacing: -.01em; }
.pitch em { font-style: normal; color: #D9B26F; }
.chips { position: absolute; left: 64px; bottom: 64px; display: flex; gap: 10px; }
.chips span { font: 17px "Space Mono", monospace; color: #B0ACA4; border: 1px solid rgba(236, 233, 227, .16); border-radius: 999px; padding: 7px 14px; }
.shot { position: absolute; left: 626px; top: 74px; width: 640px; border-radius: 14px; overflow: hidden;
  border: 1px solid rgba(236, 233, 227, .14); box-shadow: 0 30px 80px -30px rgba(0, 0, 0, .8), 0 0 0 1px rgba(0, 0, 0, .4); background: #0E0F13; }
.bar { display: flex; align-items: center; gap: 7px; padding: 12px 16px; border-bottom: 1px solid rgba(236, 233, 227, .08);
  font: 15px "Space Mono", monospace; color: #8E8A82; }
.bar i { width: 9px; height: 9px; border-radius: 50%; border: 1px solid rgba(236, 233, 227, .3); }
.bar span { margin-left: 8px; }
.shot img { display: block; width: 100%; }
</style></head><body>
<div class="copy">
  <p class="tag"><i></i>Live demo</p>
  <h1>CollegeBot</h1>
  <p class="pitch">Ask about Thapar Institute. <em>Every answer cites its source</em>, or says it does not know.</p>
</div>
<div class="chips"><span>27 documents</span><span>hybrid search</span><span>Groq</span></div>
<div class="shot"><div class="bar"><i></i><i></i><i></i><span>collegebot-thapar.streamlit.app</span></div>
<img src="../media/collegebot-demo.webp" alt=""></div>
</body></html>
"""
(ROOT / "src" / "linkcard.html").write_text(page, encoding="utf-8")
print("wrote src/linkcard.html")
