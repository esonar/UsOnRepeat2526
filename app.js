/* The story engine. You should not need to edit this: use content.js. */
(function () {
  "use strict";
  var C = window.CONTENT;
  var stage = document.getElementById("stage");
  if (!C) {
    stage.innerHTML = '<p style="padding:40vh 24px;text-align:center">content.js has a typo. Check for a missing quote or comma near your last edit.</p>';
    return;
  }

  var CALM = window.matchMedia("(prefers-reduced-motion: reduce)");
  var INK = { burgundy: "#4B062D", cream: "#FFF0CB", raspberry: "#EC166C", coral: "#FF655D", lilac: "#BE78BB" };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function has(v) { return v !== undefined && v !== null && String(v).trim() !== ""; }
  function num(v) { return has(v) && !isNaN(v) ? Number(v).toLocaleString("en-US") : esc(v); }
  function words(s) { return String(s).split(" ").map(function (w) { return "<span>" + esc(w) + "</span>"; }).join(" "); }
  function day(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || "").trim());
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3]));
    return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[3] ? d : null;
  }
  function showDay(d) { return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); }
  function star(style) {
    var p = [];
    for (var i = 0; i < 24; i++) {
      var r = i % 2 ? 13 : (i % 4 ? 32 : 50), a = i * Math.PI / 12;
      p.push((50 + r * Math.sin(a)).toFixed(1) + "," + (50 - r * Math.cos(a)).toFixed(1));
    }
    return '<svg class="star abs" style="' + style + '" viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + p.join(" ") + '"/></svg>';
  }
  // Sweeping concentric colour bands. The drawing board is 100 x 200.
  function bands(cx, cy, r, w, cols) {
    return '<svg class="art" viewBox="0 0 100 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      cols.map(function (c, i) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + i * w) + '" fill="none" stroke="' + INK[c] + '" stroke-width="' + (w + .15) + '"/>'; }).join("") + "</svg>";
  }
  function usDay(d) { return d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); }
  function trackId(u) { return (/track[/:]([A-Za-z0-9]+)/.exec(u || "") || [])[1]; }
  // Words that arrive one after another.
  function spoken(t) { return String(t).split(" ").map(function (w, k) { return '<i style="--k:' + k + '">' + esc(w) + "</i>"; }).join(" "); }
  function chapter(t) { return '<h2 class="chapter">' + esc(t) + "</h2>"; }
  // A big value that fits its box; counts up when data-count is set.
  function big(v, count) { return '<span class="big pop"' + (count ? ' data-count="' + Number(v) + '"' : "") + ">" + num(v) + "</span>"; }

  /* ---------- the screens ---------- */
  var screens = [];
  function add(ch, cls, bg, ink, html, extra) {
    screens.push(Object.assign({ ch: ch, cls: cls, bg: bg, ink: ink, html: html }, extra || {}));
  }

  // 01
  add(1, "cover", "burgundy", "cream",
    bands(104, 173, 47, 9, ["coral", "raspberry", "lilac"]) +
    "<h1>" + words(C.cover.title) + '</h1><p class="cap">' + esc(C.cover.subtitle) + "</p>" +
    '<button class="play" data-do="play">' + esc(C.cover.button) + "</button>" +
    '<div class="deck abs" aria-hidden="true"><div class="disc"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#EC166C"/><circle cx="50" cy="50" r="25" fill="#FF655D"/><circle cx="50" cy="50" r="4" fill="#FFF0CB"/>' +
    '<path id="lp" d="M50 50m-35 0a35 35 0 1 1 70 0a35 35 0 1 1 -70 0" fill="none"/><text><textPath href="#lp" textLength="214">' + esc(C.cover.title) + " – " + esc(C.cover.title) + " – </textPath></text></svg></div><div class=\"sheen\"></div></div>" +
    star("--s:9cqw;right:9cqw;top:8cqh"));

  // 02
  (function () {
    var S = C.started, a = day(S.firstMet), b = day(S.anniversary);
    var n = a && b ? Math.round((b - a) / 864e5) : -1;
    if (n >= 0) {
      add(2, "started", "cream", "burgundy",
        bands(0, 4, 46, 10, ["lilac", "coral", "raspberry"]) +
        '<div class="grow"></div>' + chapter(S.title) + '<div data-fit="88" style="margin-top:2.5cqh">' + big(n, true) + "</div>" +
        '<p class="cap">' + esc(S.daysLabel) + "</p>" +
        '<dl class="dates"><div><dt>' + esc(S.firstMetLabel) + "</dt><dd>" + showDay(a) + "</dd></div><div><dt>" + esc(S.anniversaryLabel) + "</dt><dd>" + showDay(b) + "</dd></div></dl>");
    } else {
      add(2, "started", "cream", "burgundy",
        bands(0, 4, 46, 10, ["lilac", "coral", "raspberry"]) + '<h2 class="say">' + words(S.title) + "</h2>");
    }
    // The bar, the confession, the logo. A missing image falls back to its name in type.
    if (S.place && has(S.place.name)) add(2, "place", "burgundy", "cream",
      bands(100, 60, 20, 12, ["coral", "raspberry", "lilac"]) +
      '<div class="photo abs" data-img="' + esc(S.place.photo) + '" data-alt="' + esc(S.place.name) + '"></div><div class="dusk abs"></div>' +
      chapter(S.title) + '<div class="grow"></div><div class="mask"><h2 data-fit="88"><span class="big">' + esc(S.place.name) + '</span></h2></div><p class="cap">' + esc(S.place.address) + "</p>");
    if (has(S.twist)) add(2, "twist", "raspberry", "cream",
      (has(S.twistStart) ? '<div data-fit="88"><span class="big mmm">' + String(S.twistStart).split("").map(function (c, k) { return '<i style="--k:' + k + '">' + esc(c) + "</i>"; }).join("") + "</span></div>" : "") +
      '<p class="say">' + String(S.twist).split(" ").map(function (w, k) { return '<i style="--k:' + k + '">' + esc(w) + "</i>"; }).join(" ") + "</p>");
    if (S.app && has(S.app.name)) add(2, "app", "cream", "burgundy",
      '<div class="pulse abs" aria-hidden="true"><b></b><b></b><b></b></div><div class="logo" data-img="' + esc(S.app.logo) + '" data-alt="' + esc(S.app.name) + '"><span>' + esc(S.app.name) + "</span></div>", { iris: "50% 50%" });
  })();
  var O = C.opening;
  if (O && has(O.guess)) add(2, "opening", "burgundy", "cream",
    '<p class="label">' + esc(O.label) + '</p><h2 class="say">' + esc(O.question) + '</h2><div class="reply"><button class="pill" data-do="reveal">' + esc(O.button) +
    '</button><div class="told"><div data-fit="88"><span class="big">' + esc(O.guess) + '</span></div><p class="cap">' + esc(O.punchline) + "</p></div></div>", { ask: O.guess + " " + O.punchline });

  // 03
  var N = C.numbers;
  if (has(N.line)) add(3, "numbers", "lilac", "burgundy",
    bands(100, 138, 13, 7, ["burgundy", "raspberry", "cream"]) + '<h2 class="say">' + spoken(N.title) + '</h2><p class="cap">' + esc(N.line) + "</p>");
  if (has(N.countries)) add(3, "countries", "raspberry", "cream",
    bands(100, 200, 40, 14, ["burgundy", "coral", "lilac"]) + chapter(N.title) + '<p class="cap">' + esc(N.countriesLabel) + "</p>" + big(N.countries) +
    star("--s:11cqw;left:8cqw;top:40cqh"));
  if (has(N.animalPairs)) add(3, "animals", "lilac", "burgundy",
    chapter(N.title) + '<div class="grow"></div><p class="cap">' + esc(N.animalPairsLabel) + '</p><p class="say">' + esc(N.animalPairsQuote) + '</p><div data-fit="60">' + big(N.animalPairs, !isNaN(N.animalPairs)) + "</div>" +
    '<svg class="pair" viewBox="0 0 200 84" aria-hidden="true"><defs><g id="duck"><path d="M8 40Q4 78 44 78Q84 78 84 48Q84 40 78 38Q92 30 84 16Q76 2 62 8Q50 14 54 32Q50 46 34 44Q18 44 8 40Z"/><path d="M85 18L99 23L86 29Z" fill="#FF655D"/><circle cx="74" cy="19" r="3" fill="#4B062D"/><path d="M26 54Q40 70 58 54" fill="none" stroke="#4B062D" stroke-width="2.5" stroke-linecap="round"/></g></defs><use href="#duck" fill="#FFF0CB"/><use href="#duck" fill="#FFF0CB" transform="translate(200 0) scale(-1 1)"/></svg>');

  var D = N.dinner;
  if (D && has(D.word)) add(3, "dinner", "coral", "burgundy",
    chapter(N.title) + '<p class="say">' + esc(D.intro) + '</p><div class="side"><span class="big" data-side>' + esc(D.word) + "</span></div>" +
    (has(D.receiptCount) ? '<div class="receipt abs"><div class="paper"><h3>' + esc(D.receiptTitle) + "</h3><hr><p>" + esc(D.receiptLabel) + '</p><p class="about">' + esc(D.receiptAbout) + "</p><b>" + num(D.receiptCount) + "</b><hr><p>" + esc(D.receiptNote) + "</p></div></div>" : ""),
    has(D.receiptCount) ? { beat: [D.receiptTitle, D.receiptLabel, D.receiptAbout, D.receiptCount, D.receiptNote].join(". ") } : {});

  // 04
  var W = C.whatsapp, foot = { foot: W.footer };
  add(4, "channel", "raspberry", "cream", '<h2 class="say">' + spoken(W.title) + "</h2>");
  add(4, "messages", "burgundy", "cream",
    chapter(W.title) + '<p class="say">' + esc(W.messages.intro) + '</p><div class="bubble pop"><div data-fit="76"><span class="big" data-secs="' + (Number(W.messages.countSeconds) || 4.5) + '" data-count="' + W.messages.count + '">' + num(W.messages.count) + '</span></div><p class="cap"><b>' + esc(W.messages.label) + "</b>" + esc(W.messages.detail) + "</p></div>", foot);
  function guess(G) {
    var total = Number(G.ece) + Number(G.gianin);
    function opt(k, name, v, o) {
      return '<button class="' + k + (v > o ? " won" : "") + '" data-do="guess" data-v="' + v + '"><span class="who">' + name + "<small>Your guess</small></span><span class=\"n\" aria-hidden=\"true\">" + num(v) + "</span></button>";
    }
    add(4, "guess", "burgundy", "cream",
      chapter(W.title) + '<div class="head"><h2 class="say">' + esc(G.question) + '</h2><div class="result"><p class="total">' + num(total) + " <small>total</small></p>" +
      (has(G.punchline) ? '<p class="line">' + esc(G.punchline) + "</p>" : "") + "</div></div>" +
      '<div class="split">' + opt("ece", "Ece", +G.ece, +G.gianin) + opt("gianin", "Gianin", +G.gianin, +G.ece) + "</div>",
      { foot: W.footer, guess: num(total) + " total. Ece " + num(G.ece) + ". Gianin " + num(G.gianin) + ". " + (G.punchline || "") });
  }
  guess(W.baby);
  guess(W.love);
  (function () {
    var L = W.languages, m = Math.max(L.first.count, L.second.count);
    function arch(x) { return '<div class="arch" style="--h:' + x.count / m + '"><b>' + num(x.count) + "</b><span>" + esc(x.word) + "</span></div>"; }
    add(4, "languages", "cream", "burgundy", chapter(W.title) + '<p class="say">' + esc(L.intro) + '</p><div class="arches">' + arch(L.first) + arch(L.second) + "</div>", foot);
    var E = W.emoji, f = E.list[0];
    function em(x) { return '<span role="img" aria-label="' + esc(x.name) + '">' + esc(x.emoji) + "</span><b>" + num(x.count) + "</b>"; }
    add(4, "emoji", "coral", "burgundy", chapter(W.title) + '<p class="say">' + esc(E.intro) + '</p><div class="first pop">' + em(f) + '</div><div class="rest">' +
      E.list.slice(1).map(function (x) { return "<div>" + em(x) + "</div>"; }).join("") + '</div><p class="line">' + esc(E.punchline) + "</p>", foot);
  })();

  // 05
  (function () {
    var S = C.songs, n = has(S.count) ? Number(S.count) : 0, rings = "", shown = Math.min(Math.max(n, 0), 60);
    var cols = ["burgundy", "cream", "raspberry", "burgundy", "coral", "cream"];
    // One groove per song, drawn one at a time.
    for (var i = 0; i < shown; i++) rings += '<circle class="groove" pathLength="1" cx="50" cy="50" r="' + (12 + i * Math.min(5, 36 / shown)).toFixed(2) + '" stroke="' + INK[cols[i % 6]] + '" style="--i:' + Math.round(i * 2800 / shown) + ";stroke-width:" + Math.min(2.4, 18 / shown).toFixed(2) + '"/>';
    add(5, "count", "lilac", "burgundy",
      '<svg class="record" viewBox="0 0 100 100" aria-hidden="true">' + (shown ? '<circle cx="50" cy="50" r="8" fill="#EC166C"/><circle cx="50" cy="50" r="1.6" fill="#FFF0CB"/>' : "") + rings + "</svg>" +
      (n > 0 ? chapter(S.title) + big(n) + '<p class="say">' + esc(S.line) + "</p>" : '<h2 class="say" style="margin-top:8cqh;font-size:19cqw;line-height:.9">' + esc(S.title) + "</h2>"));
    function track(cls, label, t) {
      t = t || {};
      var d = day(t.added);
      if (!has(t.title) && !d) return "";
      return '<div class="track ' + cls + '"><p>' + esc(label) + "</p>" + (has(t.title) ? "<h2>" + esc(t.title) + "</h2>" : "") +
        (has(t.artist) ? "<p>" + esc(t.artist) + "</p>" : "") + (d ? "<p>Added " + showDay(d) + "</p>" : "") + "</div>";
    }
    var two = track("first", S.firstLabel, S.first) + track("latest", S.latestLabel, S.latest);
    if (two) add(5, "tracks", "cream", "burgundy",
      '<svg class="art" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">' +
      ["lilac", "raspberry", "coral"].map(function (c, i) { var y = i * 7; return '<path d="M-5 ' + (118 + y) + "C30 " + (118 + y) + " 62 " + (84 + y) + " 105 " + (84 + y) + '" fill="none" stroke="' + INK[c] + '" stroke-width="7.2"/>'; }).join("") + "</svg>" +
      chapter(S.title) + two);
  })();

  // The date quiz, between the two song chapters
  var Q = C.quiz, rounds = Q && Q.rounds ? Q.rounds.filter(function (r) { return has(r.title) && day(r.correct); }) : [];
  if (rounds.length) {
    add(5, "ready", "burgundy", "cream", bands(100, 142, 9, 6, ["coral", "raspberry", "lilac"]) + '<h2 class="say">' + spoken(Q.intro) + "</h2>");
    rounds.forEach(function (r, k) {
      var id = trackId(r.trackUrl);
      add(5, "round", ["cream", "coral", "lilac"][k % 3], "burgundy",
        '<p class="chapter">Song ' + (k + 1) + " of " + rounds.length + '</p><div class="song"><h2>' + esc(r.title) + "</h2>" + (has(r.translation) ? "<p>“" + esc(r.translation) + "”</p>" : "") + "</div>" +
        '<div class="by"><p>' + esc(r.artist) + "</p>" + (id ? '<a target="_blank" rel="noopener" href="' + esc(r.trackUrl) + '">' + esc(Q.linkLabel) + "</a>" : "") + "</div>" +
        (id ? '<div class="player" data-notap data-track="' + id + '"></div>' : "") +
        '<div class="options">' + r.options.map(function (o) { var d = day(o); return d ? '<button data-do="pick" data-date="' + esc(o) + '"><span>' + usDay(d) + "</span><small></small></button>" : ""; }).join("") + "</div>" +
        '<div class="verdict"><p><b></b>' + esc(Q.added).replace("[date]", usDay(day(r.correct)).replace(/ /g, "\u00a0")) + '</p><button class="pill" data-do="onward">' + esc(k + 1 < rounds.length ? Q.next : Q.last) + "</button></div>",
        { round: k + 1 });
    });
    add(5, "score", "raspberry", "cream", bands(100, 206, 30, 11, ["burgundy", "coral", "lilac"]) +
      '<div class="grow"></div><span class="big pop">0</span><p class="say">' + esc(Q.scoreLine) + " " + rounds.length + '</p><button class="pill" data-do="next">' + esc(Q.playAll) + '</button><div class="grow"></div>');
  }

  // 06
  var P = C.playlist, pid = (/playlist[/:]([A-Za-z0-9]+)/.exec(P.url || "") || [])[1];
  add(6, "playlist", "burgundy", "cream",
    bands(102, 0, 7, 4.5, ["raspberry", "coral", "lilac"]) + '<h2 class="say" style="max-width:7.2em">' + esc(P.title) + '</h2><p class="cap">' + esc(P.line) + "</p>" +
    (pid ? '<div class="embed" data-notap></div>' : "") +
    (has(P.url) ? '<a class="open" target="_blank" rel="noopener" href="' + esc(P.url) + '">' + esc(P.linkLabel) + "</a>" : "") + '<div class="grow" style="flex:.0001"></div>');

  // 07
  var F = C.finale;
  add(7, "finale", "burgundy", "cream",
    '<div class="lamp abs"></div>' + chapter(F.title) +
    '<div class="table"><button class="book" data-do="open" aria-label="Open the photobook"><span class="pages"><span>' + esc(F.inside) + '</span></span><span class="front"><span class="blank">' + esc(C.cover.title) + '</span><span class="shade"></span><span class="lining"></span></span></button>' +
    '<button class="prompt" data-do="open" tabindex="-1" aria-hidden="true">' + esc(F.prompt) + "</button></div>" +
    '<div class="after"><p class="say">' + esc(F.after) + '</p><button data-do="replay">' + esc(F.replay) + "</button></div>",
    { dark: "#16040d" });

  /* ---------- put it on the page ---------- */
  stage.innerHTML = screens.map(function (s, i) {
    return '<section class="screen s-' + s.cls + '" data-i="' + i + '" tabindex="-1" aria-label="Chapter ' + s.ch + ' of 7" style="--bg:var(--' + s.bg + ");--ink:var(--" + s.ink + ')">' + s.html + "</section>";
  }).join("") + '<div class="grain"></div>' +
    '<div class="progress" role="img">' + "<i></i>".repeat(7) + "</div>" +
    '<nav class="controls" aria-label="Story controls"><button data-do="back">Back</button><small></small><button data-do="next">Next</button></nav>' +
    '<button class="sound" data-do="sound" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.6L12.5 5v14l-4.9-4.5H4z" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path class="waves" d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/><path class="cross" d="M16.4 9.6l4.8 4.8M21.2 9.6l-4.8 4.8"/></g></svg></button>' +
    '<div class="dock" data-notap inert><p></p><div class="slot"><div></div></div><button data-do="undock"></button></div>' +
    '<p class="sr" aria-live="polite"></p>';

  // Text arrives in order: each line starts a beat after the one above it.
  stage.querySelectorAll(".screen").forEach(function (e) {
    var k = 0;
    [].forEach.call(e.children, function (c) {
      if (c.matches(".chapter, .say, .cap, .dates, .side, .head, .track, .rest, .line, .embed, .open, .pair, .label, .song, .by, .player, .options, .pill") && !e.matches(".s-cover, .s-twist, .s-numbers, .s-channel, .s-ready")) { c.classList.add("in"); c.style.setProperty("--d", k++); }
    });
  });

  var els = [].slice.call(stage.querySelectorAll(".screen"));
  var bar = stage.querySelector(".progress"), nav = stage.querySelector(".controls"), live = stage.querySelector("[aria-live]");
  var theme = document.querySelector('meta[name="theme-color"]');
  var now = -1, changed = 0, starting = 0, picks = [];

  /* ---------- sizing the giant words ---------- */
  function fit() {
    var w = stage.clientWidth, h = stage.clientHeight;
    stage.querySelectorAll("[data-fit]").forEach(function (box) {
      var t = box.querySelector(".big"), keep = t.textContent;
      if (t.dataset.count) t.textContent = num(t.dataset.count);
      t.style.fontSize = "100px"; t.style.display = "inline-block";
      t.style.fontSize = Math.min(100 * (w * box.dataset.fit / 100) / t.offsetWidth, h * .34) + "px";
      t.style.display = ""; t.textContent = keep;
    });
    stage.querySelectorAll(".s-round").forEach(room);
    playlistRoom();
    stage.querySelectorAll("[data-side]").forEach(function (t) {
      var b = t.parentNode;
      t.style.fontSize = "100px";
      t.style.fontSize = Math.min(100 * b.clientHeight * .97 / t.offsetWidth, w * .8) + "px";
    });
  }

  // Each quiz round checks that everything fits between the top and the controls.
  // If not: first a smaller player, then only the dates that matter stay after his answer.
  function room(e) {
    function full() {
      var v = e.querySelector(".verdict"), last = v.offsetHeight ? v : e.querySelector(".options");
      return last.offsetTop + last.offsetHeight > e.clientHeight - parseFloat(getComputedStyle(e).paddingBottom) + 1;
    }
    e.classList.remove("small", "tight");
    if (full()) e.classList.add("small");
    if (full()) e.classList.add("tight");
  }

  // Spotify draws its playlist player at exactly 352 pixels (with the song list) or 152.
  // Use the tall one whenever it fits, tightening the text a little if that helps.
  function playlistRoom() {
    var e = stage.querySelector(".s-playlist"), box = e && e.querySelector(".embed");
    if (!box) return;
    function full() {
      var last = e.querySelector(".open") || box;
      return last.offsetTop + last.offsetHeight > e.clientHeight - parseFloat(getComputedStyle(e).paddingBottom) + 1;
    }
    e.classList.remove("snug", "short");
    if (full()) e.classList.add("snug");
    if (full()) { e.classList.remove("snug"); e.classList.add("short"); }
  }

  function countUp(el) {
    var end = Number(el.dataset.count), wait = 650, t0 = performance.now() + wait, last = (Number(el.dataset.secs) || 2.4) * 1000;
    cancelAnimationFrame(el._raf);
    if (CALM.matches) { el.textContent = num(end); return; }
    (function tick(t) {
      var p = Math.min(1, Math.max(0, (t - t0) / last));
      el.textContent = num(Math.round(end * (1 - Math.pow(1 - p, 2.6))));
      if (p < 1) el._raf = requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- moving through the story ---------- */
  function show(i) {
    i = Math.max(0, Math.min(screens.length - 1, i));
    if (i === now) return;
    clearTimeout(starting);
    var s = screens[i], dir = i > now ? "fwd" : "bwd", old = now;
    els.forEach(function (e, k) {
      e.classList.remove("on", "off", "fwd", "bwd", "iris");
      e.inert = k !== i;
      if (k === old) e.classList.add("off", dir);
    });
    if (dir === "fwd") els[i].classList.remove("served");
    els[i].classList.add("on");
    if (old >= 0) els[i].classList.add(dir);
    // Inside a chapter the screens slide. A new chapter opens in a growing circle, like a record.
    if (old >= 0 && dir === "fwd" && (s.iris || s.ch !== screens[old].ch)) {
      els[i].style.setProperty("--at", s.iris || "50% 108%");
      els[i].classList.add("iris"); els[old].classList.add("iris");
    }
    setTimeout(function () { if (now === i && old >= 0) els[old].classList.remove("off"); }, 1150);
    now = i; changed = Date.now() + (s.beat && dir === "fwd" ? 1600 : 0);

    stage.classList.toggle("at-cover", i === 0);
    if (i === 0) els[0].classList.remove("playing");
    stage.style.setProperty("--ink", "var(--" + s.ink + ")");
    document.body.style.backgroundColor = theme.content = s.dark || INK[s.bg];
    var mine = screens.filter(function (x) { return x.ch === s.ch; });
    [].forEach.call(bar.children, function (b, k) {
      b.style.setProperty("--f", k + 1 < s.ch ? 1 : k + 1 > s.ch ? 0 : (mine.indexOf(s) + 1) / mine.length);
    });
    bar.setAttribute("aria-label", "Chapter " + s.ch + " of 7");
    nav.querySelector("small").textContent = s.foot || "";
    nextButton();
    live.textContent = "";
    els[i].querySelectorAll("[data-count]").forEach(countUp);
    if (old >= 0) els[i].focus({ preventScroll: true });
    if (s.ch >= 5) loadLater();
    if (s.cls === "score") showScore();
    players(s, els[i]);
    music.moved();
  }
  function nextButton() {
    nav.lastElementChild.hidden = !!screens[now].round || (screens[now].cls === "finale" && els[now].classList.contains("opened"));
  }
  // Each step is a history entry, so a phone's own back gesture goes back one screen
  // and returning from Spotify lands on the same screen.
  function remember(i, replace) {
    try { history[replace ? "replaceState" : "pushState"]({ step: i }, ""); } catch (e) { /* not available in some previews */ }
  }
  function go(i, replace) { if (i < 0 || i >= screens.length || i === now) return; show(i); remember(i, replace); }
  function next() {
    var s = screens[now], e = els[now];
    if (now === 0) return play();
    if (s.guess && !e.classList.contains("answered")) return answer(null);
    if (s.ask && !e.classList.contains("revealed")) return reveal();
    if (s.beat && !e.classList.contains("served")) { e.classList.add("served"); changed = Date.now() + 500; live.textContent = s.beat; return; }
    if (s.round) return nudge(); // only the "Next song" button moves on
    if (s.cls === "finale") return open();
    go(now + 1);
  }
  function back() {
    if (screens[now].beat && els[now].classList.contains("served")) { els[now].classList.remove("served"); changed = Date.now(); return; }
    go(now - 1, true);
  }
  function nudge() { var e = els[now]; e.classList.remove("nudge"); void e.offsetWidth; e.classList.add("nudge"); }
  function reveal() {
    var e = els[now];
    if (e.classList.contains("revealed")) return;
    e.classList.add("revealed");
    changed = Date.now() + (CALM.matches ? 0 : 2300); // let the punchline have its moment
    live.textContent = screens[now].ask;
    e.focus({ preventScroll: true });
  }

  /* ---------- the date quiz ---------- */
  // Answers survive a trip to the Spotify app and back, and are cleared on replay.
  function keep() { try { sessionStorage.setItem("picks", JSON.stringify(picks)); } catch (e) { /* fine without it */ } }
  function paint(k) {
    var e = stage.querySelectorAll(".s-round")[k], r = rounds[k], v = picks[k];
    e.classList.toggle("answered", !!v);
    e.querySelectorAll(".options button").forEach(function (b) {
      var d = b.dataset.date, right = !!v && d === r.correct, mine = !!v && d === v;
      b.className = right ? "right" : mine ? "missed" : "";
      b.disabled = !!v;
      b.lastElementChild.textContent = mine ? (right ? "Your guess, correct" : "Your guess") : right ? "Correct" : "";
    });
    e.querySelector(".verdict b").textContent = v ? (v === r.correct ? Q.right : Q.wrong) : Q.wrong; // hidden until he answers, but it holds the space
  }
  function pick(b) {
    var k = screens[now].round - 1;
    if (picks[k]) return;
    picks[k] = b.dataset.date; keep(); paint(k);
    live.textContent = els[now].querySelector(".verdict p").textContent;
    els[now].focus({ preventScroll: true });
  }
  function onward() { if (picks[screens[now].round - 1]) go(now + 1); }
  function showScore() {
    stage.querySelector(".s-score .big").textContent = rounds.filter(function (r, k) { return picks[k] === r.correct; }).length;
  }

  /* ---------- Spotify players ---------- */
  function frame(path, title) {
    var f = document.createElement("iframe");
    f.title = title; f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    f.src = "https://open.spotify.com/embed/" + path + "?utm_source=generator&theme=0";
    return f;
  }
  // One quiz player exists at a time, so a song stops when he moves on.
  // The playlist loads from the score screen and keeps playing through the finale.
  function players(s, e) {
    stage.querySelectorAll(".player iframe").forEach(function (f) { f.remove(); });
    var p = e.querySelector(".player"), box = stage.querySelector(".embed");
    if (p) p.appendChild(frame("track/" + p.dataset.track, "Spotify player: " + rounds[s.round - 1].title));
    if (!box) return;
    var f = box.querySelector("iframe"), want = s.ch >= 6 || s.cls === "score";
    if (want && !f) box.appendChild(frame("playlist/" + pid, "Spotify playlist"));
    if (!want && f) f.remove();
  }

  /* ---------- background music ---------- */
  // With an audio file this is a normal player. With Spotify, the official embed plays it:
  // Spotify has no volume control for embeds, so "mute" pauses it.
  var music = (function () {
    var M = C.music || {}, id = trackId(M.spotifyUrl), audio = null, ctrl = null;
    var playing = false, meant = true, tried = 0, gate = null, wait = 0;
    var btn = stage.querySelector(".sound"), dock = stage.querySelector(".dock"), slot = dock.querySelector(".slot");
    dock.querySelector("p").textContent = M.prompt || "";
    function inScope() { return now > 0 ? screens[now].ch < 5 : els[0].classList.contains("playing"); }
    function on() { return audio ? !audio.paused && !audio.muted : playing; }
    function draw() {
      btn.hidden = !(audio || ctrl) || now < 1 || screens[now].ch >= 5;
      btn.classList.toggle("quiet", !on());
      btn.setAttribute("aria-label", on() ? "Mute music" : "Unmute music");
    }
    function showDock(yes) {
      dock.classList.toggle("up", yes); dock.inert = !yes;
      dock.lastElementChild.textContent = now === 0 ? M.skip : "Close";
    }
    function pause() { meant = true; if (audio) audio.pause(); else if (ctrl) ctrl.pause(); }
    // Spotify stopped by itself: a preview ran out, or the song ended. Start it again.
    function again() {
      if (Date.now() - tried < 4000 || document.hidden || dock.classList.contains("up")) return;
      tried = Date.now(); ctrl.play();
      setTimeout(function () { if (!playing && !meant && inScope()) ctrl.restart(); }, 1500);
    }
    function passGate(ms) { var g = gate; gate = null; clearTimeout(wait); if (g) setTimeout(function () { showDock(false); g(); }, ms); }

    function useAudio() {
      audio = new Audio(M.audioFile); audio.loop = true; audio.preload = "auto";
      ["play", "pause", "volumechange"].forEach(function (n) { audio.addEventListener(n, draw); });
      audio.addEventListener("error", function () { console.warn("Audio file not found: " + M.audioFile); audio = null; useSpotify(); });
    }
    function useSpotify() {
      if (!id) return;
      window.onSpotifyIframeApiReady = function (API) {
        API.createController(slot.firstElementChild, { uri: "spotify:track:" + id, width: "100%", height: 80 }, function (c) {
          c.addListener("ready", function () { ctrl = c; draw(); });
          c.addListener("playback_update", function (e) {
            var d = e.data || {}, was = playing;
            playing = !d.isPaused;
            if (playing && !inScope()) { c.pause(); return; }
            if (playing && d.position > 0) { passGate(900); if (now > 0) showDock(false); }
            if (playing) meant = false;
            if (was && !playing && !d.isBuffering && !meant && inScope()) again();
            draw();
          });
        });
      };
      var s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1"; s.async = true;
      document.body.appendChild(s);
    }
    // Wait for the page to finish, so the cover appears first.
    window.addEventListener("load", function () { if (has(M.audioFile)) useAudio(); else useSpotify(); });

    return {
      // Called by the tap on "Play our year". done() opens the story.
      start: function (done) {
        var calm = CALM.matches ? 250 : 2300;
        if (audio) { audio.muted = false; audio.play().catch(draw); starting = setTimeout(done, calm); return; }
        if (!ctrl) { starting = setTimeout(done, calm); return; }
        gate = done; ctrl.resume();
        // Some phones only allow sound after a tap on Spotify itself: then show its player.
        wait = setTimeout(function () { if (gate && !playing) showDock(true); }, 1800);
      },
      toggle: function () {
        if (audio) { if (audio.paused) { audio.muted = false; audio.play().catch(draw); } else audio.muted = !audio.muted; draw(); return; }
        if (!ctrl) return;
        if (playing) { pause(); return; }
        ctrl.resume();
        clearTimeout(wait);
        wait = setTimeout(function () { if (!playing && inScope()) showDock(true); }, 1500);
      },
      undock: function () { if (gate) passGate(0); else showDock(false); },
      moved: function () {
        if (!inScope()) pause();
        if (now > 0) gate = null;
        clearTimeout(wait); showDock(false); draw();
      },
    };
  })();
  function play() {
    if (els[0].classList.contains("playing")) return;
    els[0].classList.add("playing");
    music.start(function () { if (now === 0) go(1); });
  }
  function answer(btn) {
    var e = els[now];
    if (e.classList.contains("answered")) return;
    e.classList.add("answered");
    if (btn) btn.classList.add("picked");
    e.querySelectorAll(".split button").forEach(function (b) { b.style.flexGrow = b.dataset.v; b.tabIndex = -1; b.setAttribute("aria-disabled", "true"); });
    changed = Date.now() + 1100; // an excited double tap should not skip the answer
    live.textContent = screens[now].guess;
    e.focus({ preventScroll: true });
  }
  function open() {
    var e = els[now];
    if (e.classList.contains("opened")) return;
    e.classList.add("opened");
    e.querySelector(".book").tabIndex = -1;
    nextButton();
    live.textContent = F.inside + " " + F.after;
    e.focus({ preventScroll: true });
  }
  function replay() {
    els.forEach(function (e) { e.classList.remove("answered", "opened", "playing", "revealed", "served"); });
    picks = []; keep(); rounds.forEach(function (r, k) { paint(k); });
    stage.querySelectorAll(".split button").forEach(function (b) { b.style.flexGrow = ""; b.tabIndex = 0; b.classList.remove("picked"); b.removeAttribute("aria-disabled"); });
    stage.querySelector(".book").tabIndex = 0;
    go(0);
  }

  // The table and cover wait until chapter 5, so the first screen stays fast.
  function picture(box) {
    if (!has(box.dataset.img)) return;
    var img = new Image();
    img.alt = box.dataset.alt; img.draggable = false;
    img.onload = function () { box.appendChild(img); box.classList.add("has"); };
    img.onerror = function () { console.warn("Image not found: " + box.dataset.img + ". Upload it next to content.js."); };
    img.src = box.dataset.img;
  }
  window.addEventListener("load", function () { stage.querySelectorAll("[data-img]").forEach(picture); });
  var loaded = false;
  function loadLater() {
    if (loaded) return; loaded = true;
    stage.querySelector(".s-finale").classList.add("near");
    if (has(F.coverImage)) {
      var img = new Image();
      img.alt = "Our photobook cover";
      img.onload = function () {
        stage.querySelector(".book").style.setProperty("--r", img.naturalWidth / img.naturalHeight);
        stage.querySelector(".blank").replaceWith(img);
      };
      img.onerror = function () { console.warn("Cover image not found: " + F.coverImage + ". Upload it next to content.js."); };
      img.src = F.coverImage;
    }
  }

  /* ---------- taps, swipes and keys ---------- */
  var tx = 0, ty = 0, swiped = 0, many = false;
  stage.addEventListener("touchstart", function (e) { many = e.touches.length > 1; tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (many || Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    swiped = Date.now();
    if (dx < 0) next(); else back();
  }, { passive: true });

  var actions = { play: play, next: next, back: back, open: open, replay: replay, reveal: reveal, pick: pick, onward: onward, sound: function () { music.toggle(); }, undock: function () { music.undock(); } };
  stage.addEventListener("click", function (e) {
    if (Date.now() - swiped < 400) { e.preventDefault(); return; }
    var b = e.target.closest("[data-do]");
    if (b) { if (b.dataset.do === "guess") answer(b); else actions[b.dataset.do](b); return; }
    if (e.target.closest("a, [data-notap], .controls") || now === 0 || screens[now].cls === "finale" || screens[now].round) return;
    if (Date.now() - changed < 700) return;
    if (screens[now].guess && !els[now].classList.contains("answered")) return nudge();
    if (screens[now].ask && !els[now].classList.contains("revealed")) return nudge();
    next();
  });
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var onControl = e.target.closest && e.target.closest("button, a");
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); back(); }
    else if ((e.key === " " || e.key === "Enter") && !onControl && !e.repeat) { e.preventDefault(); next(); }
  });
  window.addEventListener("popstate", function (e) { if (e.state && typeof e.state.step === "number") show(e.state.step); });

  var resume = 0;
  try { resume = (history.state && history.state.step) || 0; } catch (e) { /* start at the cover */ }
  try { if (resume) picks = JSON.parse(sessionStorage.getItem("picks")) || []; else keep(); } catch (e) { picks = []; }
  rounds.forEach(function (r, k) { paint(k); });
  show(resume);
  remember(now, true);
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);
})();
