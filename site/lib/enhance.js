/* Small behaviours shared by the content pages: pipeline packets, code highlighting and copy,
   Manim clips that play only on screen, and numbers that count up. Returns a cleanup. ASCII only. */
export function enhance(scope) {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $$ = function (s, el) { return Array.prototype.slice.call((el || scope).querySelectorAll(s)); };
  var timers = [], observers = [];

  /* pipelines: a packet of light walks each ASCII diagram, input to output */
  var pipes = [];
  $$(".pipe pre").forEach(function (pre) {
    if (pre.dataset.ready) return; pre.dataset.ready = "1";
    var walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT), nodes = [], line = 0;
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (node.parentNode !== pre) { node.parentNode.setAttribute("data-l", line); return; }
      var t = node.nodeValue, frag = document.createDocumentFragment(), plain = "", i = 0;
      while (i < t.length) {
        var j = i;
        while (j < t.length && "-|+>v".indexOf(t[j]) >= 0) j++;
        if (j > i && !/\w/.test(t[i - 1] || "") && !/\w/.test(t[j] || "")) {
          if (plain) { frag.appendChild(document.createTextNode(plain)); plain = ""; }
          var sp = document.createElement("span");
          sp.className = "f"; sp.setAttribute("data-l", line); sp.textContent = t.slice(i, j);
          frag.appendChild(sp); i = j; continue;
        }
        j = Math.max(j, i + 1);
        for (var c = i; c < j; c++) if (t[c] === "\n") line++;
        plain += t.slice(i, j); i = j;
      }
      if (plain) frag.appendChild(document.createTextNode(plain));
      pre.replaceChild(frag, node);
    });
    var rows = [];
    $$("[data-l]", pre).forEach(function (el) { var l = +el.getAttribute("data-l"); (rows[l] = rows[l] || []).push(el); });
    var item = { rows: rows, step: 0, seen: false };
    pipes.push(item);
    pre.addEventListener("pointerover", function (e) {
      var el = e.target.closest && e.target.closest("[data-l]");
      if (!el) return;
      $$(".lit", pre).forEach(function (x) { x.classList.remove("lit"); });
      pre.classList.add("focus");
      (rows[+el.getAttribute("data-l")] || []).forEach(function (x) { x.classList.add("lit"); });
    });
    pre.addEventListener("pointerleave", function () { pre.classList.remove("focus"); $$(".lit", pre).forEach(function (x) { x.classList.remove("lit"); }); });
    var io = new IntersectionObserver(function (es) { item.seen = es[0].isIntersecting; });
    io.observe(pre); observers.push(io);
  });
  if (!reduce && pipes.length) timers.push(setInterval(function () {
    pipes.forEach(function (p) {
      if (!p.seen || document.hidden) return;
      var n = p.rows.length + 5;
      (p.rows[(p.step + n - 1) % n] || []).forEach(function (el) { el.classList.remove("on"); });
      (p.rows[p.step] || []).forEach(function (el) { el.classList.add("on"); });
      p.step = (p.step + 1) % n;
    });
  }, 190));

  /* code: highlight Python, copy button */
  var KW = /^(def|return|for|in|if|else|elif|not|and|or|is|None|True|False|import|from|as|class|self|lambda|while|with|try|except|continue|break|pass|yield)$/;
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function highlight(code) {
    var re = /("""[\s\S]*?"""|[rf]?"(?:\\.|[^"\\\n])*"|[rf]?'(?:\\.|[^'\\\n])*'|#[^\n]*|\b\d+(?:\.\d+)?(?:e-?\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    var out = "", last = 0, m, prevDef = false;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      var t = m[0], cls = "";
      if (t[0] === "#") cls = "c";
      else if (/^[rf]?["']/.test(t)) cls = "s";
      else if (/^\d/.test(t)) cls = "n";
      else if (KW.test(t)) cls = "k";
      else if (prevDef) cls = "fn";
      prevDef = (t === "def" || t === "class");
      out += cls ? '<span class="' + cls + '">' + esc(t) + "</span>" : esc(t);
      last = m.index + t.length;
    }
    return out + esc(code.slice(last));
  }
  $$(".snip").forEach(function (sn) {
    if (sn.dataset.hl) return; sn.dataset.hl = "1";
    var code = sn.querySelector("pre code");
    if (code) code.innerHTML = highlight(code.textContent);
    var copy = sn.querySelector(".copy");
    if (copy && code) copy.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent).then(function () {
        copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1400);
      }, function () {});
    });
  });

  /* Manim clips: phones load the portrait render; play only while on screen */
  var vids = $$("video.anim");
  if (window.matchMedia("(max-width: 640px)").matches) vids.forEach(function (v) {
    if (!v.hasAttribute("data-phone") || v.dataset.swapped) return;
    v.dataset.swapped = "1";
    var s = v.querySelector("source");
    s.src = s.getAttribute("src").replace(/\.mp4$/, "-phone.mp4");
    v.poster = v.getAttribute("poster").replace(/\.webp$/, "-phone.webp");
    v.load();
  });
  if (!reduce) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) { e.target.pause(); return; }
        e.target.playbackRate = 1.15;
        var pr = e.target.play(); if (pr && pr.catch) pr.catch(function () {});
      });
    }, { threshold: .3 });
    vids.forEach(function (v) { vio.observe(v); });
    observers.push(vio);
  }

  /* numbers count up the first time they are seen */
  function fmt(v, dec, comma) { var s = v.toFixed(dec); return comma ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : s; }
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var el = e.target, to = parseFloat(el.getAttribute("data-count")), dec = +(el.getAttribute("data-dec") || 0), comma = el.hasAttribute("data-comma");
      if (reduce) { el.textContent = fmt(to, dec, comma); return; }
      var t0 = 0;
      (function f(ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 1300), ease = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(to * ease, dec, comma);
        if (k < 1) requestAnimationFrame(f);
      })(performance.now());
    });
  }, { threshold: .6 });
  $$("[data-count]").forEach(function (el) { cio.observe(el); });
  observers.push(cio);

  return function () { timers.forEach(clearInterval); observers.forEach(function (o) { o.disconnect(); }); };
}
