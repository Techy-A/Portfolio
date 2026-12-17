/* Playable figures and runnable snippets. Every number a figure invents is labelled illustrative on the page.
   Plain 7-bit ASCII. initFigures(scope) wires every [data-fig] and .snip[data-run] inside scope; it returns a cleanup. */
export function initFigures(scope) {
  "use strict";
  var alive = true;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rootEl = document.documentElement;
  function css(n) { return getComputedStyle(rootEl).getPropertyValue(n).trim(); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  var scrollFns = [];
  function onScroll() { scrollFns.forEach(function (f) { f(); }); }
  window.addEventListener("scroll", onScroll, { passive: true });
  var AA = { onScroll: function (f) { scrollFns.push(f); f(); } };
  var $ = function (s, el) { return (el || scope).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || scope).querySelectorAll(s)); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function sig(x) { return 1 / (1 + Math.exp(-x)); }

  /* ============ Bradley-Terry MM, ported line for line from IMAGE-LLP-VISION/src/bradley_terry_mle.py ============ */
  function btFit(matchups, ids, beta, maxIter, tol) {
    beta = beta || 1e-10; maxIter = maxIter || 100; tol = tol || 1e-6;
    var wins = {}, comps = {}, skills = {}, n = ids.length;
    matchups.forEach(function (m) {
      wins[m[0]] = (wins[m[0]] || 0) + m[2];
      wins[m[1]] = (wins[m[1]] || 0) + (1 - m[2]);
      var k = m[0] + "|" + m[1]; comps[k] = (comps[k] || 0) + 1;
    });
    ids.forEach(function (i) { skills[i] = 1; });
    for (var it = 0; it < maxIter; it++) {
      var old = Object.assign({}, skills);
      ids.forEach(function (i) {
        var den = 0;
        ids.forEach(function (j) {
          if (i === j) return;
          var nij = (comps[i + "|" + j] || 0) + (comps[j + "|" + i] || 0);
          if (nij > 0) den += nij / (skills[i] + skills[j]);
        });
        skills[i] = ((wins[i] || 0) + beta) / (den + beta);
      });
      var tot = 0; ids.forEach(function (i) { tot += skills[i]; });
      var maxCh = 0;
      ids.forEach(function (i) { skills[i] = skills[i] / tot * n; maxCh = Math.max(maxCh, Math.abs(skills[i] - old[i])); });
      if (maxCh < tol) break;
    }
    return skills;
  }
  function eloScale(s) { return 1500 + 400 * Math.log(Math.max(s, 1e-6)) / Math.LN10; }

  /* ============ arena: you judge, the ratings and their 95% intervals update ============ */
  $$("[data-fig='arena']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var MODELS = [
      { id: "Aurora", c: "--sun", true: 1.9 }, { id: "Basalt", c: "--ember", true: 1.4 },
      { id: "Cinder", c: "--teal", true: 1.0 }, { id: "Dune", c: "--ink-3", true: .7 }, { id: "Ember", c: "--ink", true: .45 }
    ];
    var ids = MODELS.map(function (m) { return m.id; }), matches = [], R = rng(2026), pair = null;
    var duel = $(".duel", root), board = $(".board", root), count = $(".m-count", root), learn = $(".learn", root);
    function swatch(m) { return '<span class="sw" style="background:radial-gradient(circle at 30% 30%, var(--panel), var(' + m.c + ') 60%)"></span>'; }
    function newPair() {
      var a = (R() * 5) | 0, b = (a + 1 + ((R() * 4) | 0)) % 5;
      pair = [MODELS[a], MODELS[b]];
      duel.innerHTML = "";
      pair.forEach(function (m, i) {
        var bt = el("button", "fighter", swatch(m) + m.id + "<small>pick this one</small>");
        bt.type = "button";
        bt.addEventListener("click", function () { add(pair[i].id, pair[1 - i].id); newPair(); render(); });
        duel.appendChild(bt);
        if (i === 0) duel.appendChild(el("span", "vs", "vs"));
      });
    }
    function add(w, l) { matches.push([w, l, 1]); }
    function simulate(n) {
      for (var k = 0; k < n; k++) {
        var a = MODELS[(R() * 5) | 0], b = MODELS[(R() * 5) | 0];
        if (a === b) { k--; continue; }
        var pa = a.true / (a.true + b.true);
        if (R() < pa) add(a.id, b.id); else add(b.id, a.id);
      }
    }
    function quantile(arr, q) { var s = arr.slice().sort(function (x, y) { return x - y; }); return s[Math.min(s.length - 1, Math.max(0, Math.round(q * (s.length - 1))))]; }
    function render() {
      count.textContent = matches.length;
      if (!matches.length) {
        board.innerHTML = ids.map(function (id) { return '<li><span>' + id + '</span><span class="track"></span><span class="val">no data</span></li>'; }).join("");
        return;
      }
      var fit = btFit(matches, ids), boots = {}, B = matches.length > 400 ? 60 : 120, BR = rng(matches.length * 7 + 1);
      ids.forEach(function (i) { boots[i] = []; });
      for (var b = 0; b < B; b++) {
        var sample = [];
        for (var k = 0; k < matches.length; k++) sample.push(matches[(BR() * matches.length) | 0]);
        var f = btFit(sample, ids, 1e-10, 60, 1e-4);
        ids.forEach(function (i) { boots[i].push(eloScale(f[i])); });
      }
      var lo = 1100, hi = 1900, span = hi - lo;
      var order = ids.slice().sort(function (a, b) { return fit[b] - fit[a]; });
      board.innerHTML = "";
      order.forEach(function (id) {
        var m = MODELS[ids.indexOf(id)], e = eloScale(fit[id]), a = quantile(boots[id], .025), z = quantile(boots[id], .975);
        var li = el("li", "", '<span><i class="sw" style="background:var(' + m.c + ')"></i>' + id + '</span>' +
          '<span class="track"><span class="ci" style="left:' + clamp((a - lo) / span * 100, 0, 100) + '%;width:' + clamp((z - a) / span * 100, 0.6, 100) + '%"></span>' +
          '<span class="pt" style="left:' + clamp((e - lo) / span * 100, 0, 100) + '%"></span></span>' +
          '<span class="val">' + Math.round(e) + '</span>');
        board.appendChild(li);
      });
      var w = Math.round(quantile(boots[order[0]], .975) - quantile(boots[order[0]], .025));
      if (learn) learn.innerHTML = matches.length < 40
        ? "With <b>" + matches.length + "</b> matches the leader's 95% interval is still <b>" + w + "</b> points wide. Rankings this early can flip."
        : "After <b>" + matches.length + "</b> matches the leader's 95% interval is <b>" + w + "</b> points wide. This is why my internship leaderboard reported intervals, not just a rank.";
    }
    $$("[data-act]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-act");
        if (a === "sim") simulate(50);
        if (a === "reset") matches = [];
        render();
      });
    });
    newPair(); render();
  });

  /* ============ retrieval: reciprocal rank fusion, from collegebot-rag/rag.py ============ */
  $$("[data-fig='rrf']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var DENSE = ["Hostel rules p.4", "Fee structure 2025 p.2", "Prospectus p.11", "Fee structure 2026 p.3", "Scholarships p.6", "Campus map p.1"];
    var BM25 = ["Tuition and dues p.1", "Fee structure 2026 p.3", "Fee structure 2025 p.2", "Admissions p.9", "Hostel rules p.4", "Placements p.2"];
    var GOLD = "Fee structure 2026 p.3";
    var mode = "hybrid", k = 60, list = $(".ranks", root), out = $("output", root), range = $("input[type=range]", root), learn = $(".learn", root);
    function rrf(lists) {
      var scores = {};
      lists.forEach(function (ranked) { ranked.forEach(function (d, r) { scores[d] = (scores[d] || 0) + 1 / (k + r + 1); }); });
      return Object.keys(scores).map(function (d) { return [d, scores[d]]; }).sort(function (a, b) { return b[1] - a[1]; });
    }
    function render() {
      var rows = mode === "dense" ? DENSE.map(function (d, r) { return [d, 1 / (k + r + 1)]; })
        : mode === "bm25" ? BM25.map(function (d, r) { return [d, 1 / (k + r + 1)]; }) : rrf([DENSE, BM25]);
      rows = rows.slice(0, 6);
      var top = rows[0][1];
      list.innerHTML = rows.map(function (r, i) {
        return '<li class="' + (r[0] === GOLD ? "gold" : "") + '"><span class="r">' + (i + 1) + '</span><span>' + r[0] +
          '<span class="bar" style="width:' + (r[1] / top * 100).toFixed(1) + '%"></span></span><span class="s">' + r[1].toFixed(4) + '</span></li>';
      }).join("");
      var g = rows.map(function (r) { return r[0]; }).indexOf(GOLD) + 1;
      if (learn) learn.innerHTML = "The passage with the answer is ranked <b>" + (g || "below 6") + "</b> by " +
        (mode === "hybrid" ? "fusion" : mode === "dense" ? "dense search alone" : "BM25 alone") + ". " +
        (mode === "hybrid" ? "Both retrievers found it, so fusion lifts it to the top without ever comparing their raw scores." : "Switch to hybrid to see fusion reward agreement.");
      if (out) out.textContent = k;
    }
    $$("[data-mode]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        mode = b.getAttribute("data-mode");
        $$("[data-mode]", root).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        render();
      });
    });
    if (range) range.addEventListener("input", function () { k = +range.value; render(); });
    render();
  });

  /* ============ verbatim: keep the mistakes the score depends on ============ */
  $$("[data-fig='verbatim']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var speech = $(".speech", root), fill = $(".fl", root), sc = $(".sc", root), seen = $(".seen", root), learn = $(".learn", root);
    var DEF = 'So yesterday I <span class="fixed">went</span> to the market and he <span class="fixed">doesn\'t</span> have any apples.';
    var VERB = 'Umm, so yesterday I <span class="err">goes</span> to the, uh, the market and he <span class="err">don\'t</span> have <span class="err">no</span> apples.';
    function show(v) {
      speech.innerHTML = v ? VERB : DEF;
      fill.style.width = (v ? 62 : 88) + "%";
      sc.textContent = v ? "3.1" : "4.4";
      seen.textContent = v ? "3" : "0";
      learn.innerHTML = v
        ? "The verbatim prompt keeps <b>3 errors</b> and the fillers, so the score lands near the rater's <b>3.0</b>."
        : "A default recogniser quietly repairs the grammar. The model sees <b>0 errors</b> and scores the speaker <b>too high</b>.";
      $$("[data-v]", root).forEach(function (b) { b.setAttribute("aria-pressed", (b.getAttribute("data-v") === "1") === v ? "true" : "false"); });
    }
    $$("[data-v]", root).forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-v") === "1"); }); });
    show(false);
  });

  /* ============ self-pruning gates: lambda against usefulness, L1 against L2 ============ */
  $$("[data-fig='gates']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var N = 128, R = rng(42), imp = [], s = [], lam = .03, pen = "L1", t = 0, timer = null;
    for (var i = 0; i < N; i++) imp.push(.02 + Math.pow(R(), 3.2));
    var grid = $(".gates", root), cells = [];
    for (var j = 0; j < N; j++) { var c = el("i"); grid.appendChild(c); cells.push(c); }
    var out = $("output", root), range = $("input[type=range]", root), pr = $(".pruned", root), kept = $(".kept", root), ep = $(".epoch", root);
    var LAMS = [.01, .03, .1];
    function reset() { s = []; for (var i = 0; i < N; i++) s.push(2); t = 0; draw(); }
    function step() {
      for (var i = 0; i < N; i++) {
        var g = sig(s[i]), sp = g * (1 - g);
        var push = pen === "L1" ? lam * 9 * sp : lam * 9 * 2 * g * sp;   // d/ds of g (L1) or g^2 (L2)
        s[i] += 2.2 * (imp[i] * .9 * sp - push);
      }
      t++;
    }
    function draw() {
      var p = 0, sig2 = 0, tot = 0;
      for (var i = 0; i < N; i++) {
        var g = sig(s[i]), off = g < .01;
        cells[i].classList.toggle("off", off);
        cells[i].style.setProperty("--g", g.toFixed(3));
        if (off) p++; else sig2 += imp[i];
        tot += imp[i];
      }
      pr.textContent = Math.round(p / N * 100) + "%";
      kept.textContent = Math.round(sig2 / tot * 100) + "%";
      ep.textContent = t;
    }
    function train() {
      if (timer) return;
      var n = 0;
      if (reduce) { for (var q = 0; q < 400; q++) step(); draw(); return; }
      timer = setInterval(function () {
        for (var q = 0; q < 4; q++) step();
        draw();
        if (++n > 100) { clearInterval(timer); timer = null; }
      }, 30);
    }
    if (range) range.addEventListener("input", function () { lam = LAMS[+range.value]; out.textContent = lam; reset(); });
    $$("[data-pen]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        pen = b.getAttribute("data-pen");
        $$("[data-pen]", root).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        reset();
      });
    });
    $$("[data-act]", root).forEach(function (b) { b.addEventListener("click", function () { if (b.getAttribute("data-act") === "train") train(); else { clearInterval(timer); timer = null; reset(); } }); });
    reset();
  });

  /* ============ canvas helpers ============ */
  function hidpi(cv) {
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var ctx = cv.getContext("2d"); if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }
  function font(px, fam) { return (fam === "mono" ? "" : "500 ") + px + "px " + (fam === "mono" ? (css("--font-jet") || "monospace") : (css("--font-sans") || "sans-serif")); }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* ============ INTUITY, how it hears you: four scenes your scroll (or a clock) advances ============ */
  function intuityScene(ctx, w, h, k, local, time) {
    var ink = css("--ink"), ink3 = css("--ink-3"), sun = css("--sun"), ember = css("--ember"), teal = css("--teal"), rule = css("--rule");
    ctx.clearRect(0, 0, w, h);
    var cx = w / 2, cy = h * .46, W = Math.min(w - 48, 520);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    function title(t) { ctx.fillStyle = ink3; ctx.font = font(12, "mono"); ctx.fillText(t, cx, h * .12); }
    var scene = Math.floor(k), f = k - scene, a1 = 1 - clamp((f - .7) / .3, 0, 1);
    function wave(alpha) {
      ctx.globalAlpha = alpha; ctx.strokeStyle = sun; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var x = 0; x <= W; x += 3) {
        var u = x / W, env = Math.pow(Math.sin(u * Math.PI), .7) * (.55 + .45 * Math.sin(u * 9 + time * 1.3));
        var y = Math.sin(u * 70 + time * 6) * Math.sin(u * 13 - time * 2) * env * h * .16;
        if (x === 0) ctx.moveTo(cx - W / 2 + x, cy + y); else ctx.lineTo(cx - W / 2 + x, cy + y);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (scene <= 0) { title("1  LISTEN: 16 KHZ AUDIO"); wave(a1); }
    else if (scene === 1) {
      title("2  KEEP THE MISTAKES");
      wave(.18);
      var words = ["he", "don't", "have", "no", "apples"], reveal = clamp(f * 1.6, 0, 1) * words.length;
      ctx.font = font(clamp(w / 14, 22, 40)); var x0 = cx - ctx.measureText(words.join(" ")).width / 2, x = x0;
      ctx.textAlign = "left";
      words.forEach(function (wd, i) {
        var ww = ctx.measureText(wd + " ").width, vis = clamp(reveal - i, 0, 1);
        ctx.globalAlpha = vis * a1;
        if (wd === "don't" || wd === "no") { ctx.fillStyle = ember; ctx.globalAlpha = vis * a1 * .18; rr(ctx, x - 6, cy - 26, ww - 2, 52, 10); ctx.fill(); ctx.globalAlpha = vis * a1; ctx.fillStyle = ember; }
        else ctx.fillStyle = ink;
        ctx.fillText(wd, x, cy); x += ww;
      });
      ctx.globalAlpha = a1 * .65; ctx.fillStyle = ink3; ctx.font = font(13, "mono"); ctx.textAlign = "center";
      ctx.fillText('a default recogniser would write "he doesn\'t have any apples"', cx, cy + 62);
      ctx.globalAlpha = 1;
    } else if (scene === 2) {
      title("3  MEASURE: 8 RATES + WAVLM LAYERS 4-9");
      var names = ["words/s", "fillers", "repeats", "MATTR", "word len", "sent len", "commas", "ellipses"];
      var vals = [.62, .78, .35, .55, .42, .5, .66, .2];
      var bw = W / 8, base = cy + h * .14, grow = clamp(f * 2, 0, 1);
      ctx.font = font(11, "mono");
      names.forEach(function (n, i) {
        var bh = vals[i] * h * .3 * grow * (1 + .04 * Math.sin(time * 3 + i)), x = cx - W / 2 + i * bw + bw * .18;
        ctx.globalAlpha = a1; ctx.fillStyle = i % 3 === 1 ? ember : sun;
        rr(ctx, x, base - bh, bw * .64, Math.max(bh, 2), 6); ctx.fill();
        ctx.fillStyle = ink3; ctx.save(); ctx.translate(x + bw * .32, base + 14); ctx.fillText(n, 0, 0); ctx.restore();
      });
      for (var L = 0; L < 6; L++) {
        var hot = .35 + .65 * Math.abs(Math.sin(time * 1.7 + L));
        ctx.globalAlpha = a1 * hot; ctx.fillStyle = teal;
        rr(ctx, cx - 90 + L * 31, base + 36, 26, 14, 4); ctx.fill();
      }
      ctx.globalAlpha = a1; ctx.fillStyle = ink3; ctx.fillText("WavLM layers", cx, base + 66); ctx.globalAlpha = 1;
    } else {
      title("4  SCORE, WITH ITS RUBRIC BAND");
      var R0 = Math.min(W / 2.3, h * .34), target = 3.5 * clamp(f * 1.8 + (k >= 3.99 ? 1 : 0), 0, 1) + (reduce ? 0 : .04 * Math.sin(time * 2));
      ctx.lineWidth = 16; ctx.lineCap = "round";
      ctx.strokeStyle = rule; ctx.beginPath(); ctx.arc(cx, cy + R0 * .5, R0, Math.PI, 0); ctx.stroke();
      var grad = ctx.createLinearGradient(cx - R0, 0, cx + R0, 0); grad.addColorStop(0, teal); grad.addColorStop(.6, sun); grad.addColorStop(1, ember);
      ctx.strokeStyle = grad; ctx.beginPath(); ctx.arc(cx, cy + R0 * .5, R0, Math.PI, Math.PI + Math.PI * target / 5); ctx.stroke();
      // no needle through the middle: a marker rides the arc, so the number never has anything drawn over it
      var ang = Math.PI + Math.PI * Math.max(target, 0) / 5, mx = cx + Math.cos(ang) * R0, my = cy + R0 * .5 + Math.sin(ang) * R0;
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(mx, my, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ink3; ctx.font = font(11, "mono");
      ctx.fillText("1", cx - R0, cy + R0 * .5 + 24); ctx.fillText("5", cx + R0, cy + R0 * .5 + 24);
      ctx.fillStyle = ink; ctx.font = font(Math.min(clamp(w / 9, 34, 64), R0 * .52)); ctx.fillText(Math.max(target, 0).toFixed(1), cx, cy + R0 * .22);
      ctx.fillStyle = ink3; ctx.font = font(12, "mono"); ctx.fillText("of 5, rubric band shown in the app", cx, cy + R0 * .5 + 48);
    }
  }
  $$("[data-fig='story']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var cv = $("canvas", root.closest(".story") || root), steps = $$(".step", root.closest(".story") || root), k = 0, target = 0, seen = false;
    if (!cv || !cv.getContext) return;
    function measure() {
      var mid = window.innerHeight * .55, best = 0;
      steps.forEach(function (s, i) {
        var r = s.getBoundingClientRect();
        if (r.top < mid) best = i + clamp((mid - r.top) / r.height, 0, .99);
        s.classList.toggle("on", r.top < mid && r.bottom > mid * .6);
      });
      target = clamp(best, 0, steps.length - .01);
    }
    if (AA.onScroll) AA.onScroll(measure);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(cv);
    var t0 = performance.now();
    function frame(now) {
      if (!alive) return;
      requestAnimationFrame(frame);
      if (!seen || document.hidden) return;
      k += (target - k) * (reduce ? 1 : .12);
      var d = hidpi(cv); intuityScene(d.ctx, d.w, d.h, reduce ? Math.floor(target) + .5 : k, 0, reduce ? 0 : (now - t0) / 1000);
    }
    requestAnimationFrame(frame);
  });
  $$("[data-fig='intuity-loop']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var cv = $("canvas", root), seen = false, t0 = performance.now();
    if (!cv || !cv.getContext) return;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(cv);
    function frame(now) {
      if (!alive) return;
      requestAnimationFrame(frame);
      if (!seen || document.hidden) return;
      var t = (now - t0) / 1000, k = reduce ? 3.95 : (t / 3.2) % 4, d = hidpi(cv);
      intuityScene(d.ctx, d.w, d.h, k, 0, reduce ? 0 : t);
    }
    requestAnimationFrame(frame);
  });

  /* ============ Reporter: questions fall through the safest gate first ============ */
  $$("[data-fig='reporter']").forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = "1";
    var cv = $("canvas", root), seen = false, R = rng(5), dots = [], last = 0;
    if (!cv || !cv.getContext) return;
    var GATES = [["sensitive topic", "a person, no AI", .12], ["HR FAQ", "HR's own words", .28], ["leave balance", "computed by code", .22], ["AI, cited + checked", "numbers must be in the source", .3]];
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(cv);
    function spawn() {
      var u = R(), acc = 0, g = GATES.length; for (var i = 0; i < GATES.length; i++) { acc += GATES[i][2]; if (u < acc) { g = i; break; } }
      dots.push({ x: 0, y: .5 + (R() - .5) * .1, g: g, t: 0 });
    }
    function frame(now) {
      if (!alive) return;
      requestAnimationFrame(frame);
      if (!seen || document.hidden) return;
      var d = hidpi(cv), ctx = d.ctx, w = d.w, h = d.h;
      var ink = css("--ink"), ink3 = css("--ink-3"), sun = css("--sun"), ember = css("--ember"), teal = css("--teal"), rule = css("--rule");
      if (!reduce && now - last > 380) { spawn(); last = now; }
      ctx.clearRect(0, 0, w, h);
      var left = 18, right = w - 18, gx = function (i) { return left + (right - left) * (.27 + i * .2); };
      var laneY = h * .36, outY = h * .76, room = (right - left) * .2 - 14;
      // labels and captions wrap to the room between gates, so neighbours never touch at any width
      function wrap(t, maxW) {
        var words = t.split(" "), lines = [], cur = "";
        words.forEach(function (wd) { var test = cur ? cur + " " + wd : wd; if (cur && ctx.measureText(test).width > maxW) { lines.push(cur); cur = wd; } else cur = test; });
        if (cur) lines.push(cur); return lines;
      }
      function fit(t, px, fam, weight) {
        var size = px; ctx.font = font(size, fam);
        while (size > 8 && wrap(t, room).some(function (l) { return ctx.measureText(l).width > room; })) { size -= 1; ctx.font = font(size, fam); }
        return { lines: wrap(t, room), lh: size * 1.35 };
      }
      ctx.strokeStyle = rule; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(left, laneY); ctx.lineTo(right, laneY); ctx.stroke();
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      GATES.forEach(function (g, i) {
        var x = gx(i);
        ctx.strokeStyle = rule; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(x, laneY); ctx.lineTo(x, outY - 22); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = i === 0 ? ember : i === 3 ? teal : sun;
        rr(ctx, x - 9, laneY - 16, 18, 32, 6); ctx.fill();
        var top = fit(g[0], w < 520 ? 11 : 12, "mono");
        ctx.fillStyle = ink;
        top.lines.forEach(function (l, j) { ctx.fillText(l, x, laneY - 30 - (top.lines.length - 1 - j) * top.lh); });
        var bot = fit(g[1], w < 520 ? 10 : 11, "mono");
        ctx.fillStyle = ink3;
        bot.lines.forEach(function (l, j) { ctx.fillText(l, x, outY + j * bot.lh); });
      });
      ctx.fillStyle = ink3; ctx.font = font(11, "mono"); ctx.textAlign = "left";
      wrap("employee question", gx(0) - left - 18).forEach(function (l, j) { ctx.fillText(l, left, laneY + 26 + j * 15); });
      var dt = reduce ? 0 : 1;
      dots = dots.filter(function (p) { return p.t < 2.2; });
      dots.forEach(function (p) {
        p.t += .012 * dt;
        var gxp = gx(p.g), sx = left + 6, x, y;
        var travel = (gxp - sx) / (right - left);
        if (p.t < travel) { x = sx + p.t * (right - left); y = laneY; }
        else { x = gxp; y = laneY + Math.min(1, (p.t - travel) * 3) * (outY - laneY - 30); }
        ctx.globalAlpha = p.t > 1.8 ? clamp((2.2 - p.t) / .4, 0, 1) : 1;
        ctx.fillStyle = p.g === 0 ? ember : p.g === 3 ? teal : sun;
        ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.2832); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  });

  /* ============ runnable snippets: each Python excerpt has a line-for-line JavaScript port ============ */
  var REDACT = [
    [/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[EMAIL]"], [/\b[A-Z]{5}[0-9]{4}[A-Z]\b/g, "[PAN]"], [/\b(?:UAN|uan)[\s:#-]*\d{12}\b/g, "[UAN]"],
    [/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, "[AADHAAR]"], [/\b[A-Z]{4}0[A-Z0-9]{6}\b/g, "[IFSC]"],
    [/(?:\+?91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/g, "[PHONE]"], [/\+\d{1,3}[\s-]?\d{6,12}\b/g, "[PHONE]"], [/\b\d{9,18}\b/g, "[NUMBER]"]
  ];
  function redact(t) { REDACT.forEach(function (p) { t = t.replace(p[0], p[1]); }); return t; }
  function checkAnswer(answer, cited) {
    answer = (answer || "").trim();
    if (!answer || answer.length > 1800) return null;
    var allowed = {}; (cited.match(/\d+(?:\.\d+)?/g) || []).forEach(function (n) { allowed[n] = 1; });
    var nums = answer.match(/\d+(?:\.\d+)?/g) || [];
    for (var i = 0; i < nums.length; i++) {
      var n = nums[i], st = n.replace(/0+$/, "").replace(/\.$/, "");
      if (!allowed[n] && !allowed[st]) return null;
    }
    return redact(answer).slice(0, 900);
  }
  function pyRepr(v) { return v === null ? "None" : "'" + v.replace(/'/g, "\\'") + "'"; }
  var RUN = {
    redact: function (box) {
      var inp = $("textarea", box), out = $(".out", box);
      function go() { out.textContent = ">>> redact(text)\n" + pyRepr(redact(inp.value)); }
      inp.addEventListener("input", go); go();
    },
    check: function (box) {
      var a = $("[name=answer]", box), c = $("[name=cited]", box), out = $(".out", box);
      function go() {
        var r = checkAnswer(a.value, c.value);
        out.textContent = ">>> check_answer(answer, [clause])\n" + pyRepr(r) + (r === null ? "\n# rejected: a number in the answer is not in the cited clause" : "\n# grounded: every number appears in the clause");
        out.classList.toggle("bad", r === null);
      }
      a.addEventListener("input", go); c.addEventListener("input", go); go();
    },
    rrf: function (box) {
      var out = $(".out", box), btn = $(".run", box);
      btn.addEventListener("click", function () {
        var dense = ["hostel p.4", "fees-2025 p.2", "fees-2026 p.3"], bm25 = ["dues p.1", "fees-2026 p.3", "fees-2025 p.2"], s = {};
        [dense, bm25].forEach(function (L) { L.forEach(function (d, r) { s[d] = (s[d] || 0) + 1 / (60 + r + 1); }); });
        var res = Object.keys(s).sort(function (x, y) { return s[y] - s[x]; });
        out.textContent = ">>> dense = " + JSON.stringify(dense) + "\n>>> bm25  = " + JSON.stringify(bm25) + "\n>>> [d for d in _rrf([dense, bm25])]\n" +
          res.map(function (d) { return d + "   " + s[d].toFixed(5); }).join("\n");
      });
    },
    bt: function (box) {
      var out = $(".out", box), btn = $(".run", box);
      btn.addEventListener("click", function () {
        var m = [["A", "B", 1], ["A", "C", .7], ["B", "C", .6], ["C", "B", .5], ["A", "B", .8], ["B", "A", .3], ["C", "A", .4]];
        var sk = btFit(m, ["A", "B", "C"]);
        out.textContent = ">>> BradleyTerryMLE().fit(matchups)\n{" + ["A", "B", "C"].map(function (i) { return "'" + i + "': " + sk[i].toFixed(3); }).join(", ") + "}\n# skills sum to n_images = 3; higher is better";
      });
    },
    gates: function (box) {
      var out = $(".out", box), btn = $(".run", box);
      btn.addEventListener("click", function () {
        var scores = [2.0, 0.0, -3.0, -5.0, -6.5], gs = scores.map(sig), pruned = gs.filter(function (g) { return g < .01; }).length;
        out.textContent = ">>> torch.sigmoid(gate_scores)   # gate_scores = " + JSON.stringify(scores) + "\n" +
          "tensor([" + gs.map(function (g) { return g.toFixed(4); }).join(", ") + "])\n" +
          ">>> calculate_sparsity(threshold=1e-2)\n" + (100 * pruned / gs.length).toFixed(1);
      });
    },
    features: function (box) {
      var inp = $("textarea", box), dur = $("[name=dur]", box), out = $(".out", box), FILL = { uh: 1, um: 1, umm: 1, uhm: 1, hmm: 1, mm: 1, er: 1, ah: 1, eh: 1 };
      function mattr(words, win) {
        if (words.length <= win) return new Set(words).size / Math.max(words.length, 1);
        var s = 0, n = 0; for (var i = 0; i + win <= words.length; i++) { s += new Set(words.slice(i, i + win)).size / win; n++; } return s / n;
      }
      function go() {
        var text = inp.value, d = Math.max(+dur.value || 1, 1e-6), words = text.toLowerCase().match(/[a-z']+/g) || [], n = Math.max(words.length, 1);
        var sents = text.split(/[.?!]+/).filter(function (x) { return x.trim(); });
        var rep = 0; for (var i = 1; i < words.length; i++) if (words[i] === words[i - 1]) rep++;
        var f = {
          words_per_sec: words.length / d, filler_rate: words.filter(function (w) { return FILL[w]; }).length / n, repeat_rate: rep / n,
          mattr: mattr(words, 50), mean_word_len: words.length ? words.reduce(function (a, w) { return a + w.length; }, 0) / words.length : 0,
          mean_sent_len: n / Math.max(sents.length, 1), comma_rate: (text.match(/,/g) || []).length / n, ellipsis_rate: (text.split("...").length - 1) / n
        };
        out.textContent = ">>> text_features(text, duration=" + d + ")\n{" + Object.keys(f).map(function (k) { return "'" + k + "': " + f[k].toFixed(3); }).join(",\n ") + "}";
      }
      inp.addEventListener("input", go); dur.addEventListener("input", go); go();
    }
  };
  $$(".snip[data-run]").forEach(function (box) { if (box.dataset.ready) return; box.dataset.ready = "1"; var f = RUN[box.getAttribute("data-run")]; if (f) f(box); });
  return function () { alive = false; window.removeEventListener("scroll", onScroll); };
}
