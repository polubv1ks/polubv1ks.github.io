(function () {
  "use strict";
  var c = window.SITE || {};
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : null; }
  function link(text, url) {
    var a = el("a", null, text);
    a.href = url;
    if (/^http/i.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  function show(id) { $(id).hidden = false; }

  /* ---- Header / hero ---- */
  function fill(attr, value) {
    if (!value) return;
    document.querySelectorAll("[" + attr + "]").forEach(function (n) { n.textContent = value; });
  }
  fill("data-name", c.name);
  fill("data-role", c.role);
  fill("data-tagline", c.tagline);
  if (c.name) document.title = c.name + (c.role ? " — " + c.role : "");
  if (c.photo) $("photo").src = c.photo;
  if (c.photoAlt || c.name) $("photo").alt = c.photoAlt || c.name;
  if (c.dance) $("dance").src = c.dance; else $("dance").hidden = true;
  $("year").textContent = new Date().getFullYear();

  /* ---- Résumé ---- */
  var cv = (c.resume || []).filter(function (b) { return b && b.title && (b.text || (b.items || []).length); });
  cv.forEach(function (b, i) {
    var box = el("div", "cv-block" + (i === 0 ? " first" : "") + (b.items ? "" : " para"));
    box.appendChild(el("h3", null, b.title));
    if (b.text) box.appendChild(el("p", null, b.text));
    if (b.items) {
      var ul = el("ul");
      b.items.forEach(function (it) { ul.appendChild(el("li", null, it)); });
      box.appendChild(ul);
    }
    $("resume-body").appendChild(box);
  });
  $("resume").hidden = !cv.length;

  /* ---- Why hire me ---- */
  var hire = c.hire || {};
  if (hire.text) {
    if (hire.title) $("hire-title").textContent = hire.title;
    $("hire-text").textContent = hire.text;
    show("hire");
  }

  /* ---- Repertoire ---- */
  var rep = (c.repertoire || []).filter(function (r) { return r && r.composer; });
  rep.forEach(function (r) {
    var box = el("div");
    box.appendChild(el("h3", null, r.composer));
    var ul = el("ul");
    (r.pieces || []).forEach(function (p) { ul.appendChild(el("li", null, p)); });
    box.appendChild(ul);
    $("rep-body").appendChild(box);
  });
  $("repertoire").hidden = !rep.length;

  /* ---- Videos ---- */
  function ytId(u) {
    var m = /(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/.exec(u || "") || /^([\w-]{11})$/.exec(u || "");
    return m && m[1];
  }
  (c.videos || []).forEach(function (v) {
    var id = ytId(typeof v === "string" ? v : v && v.url);
    if (!id) return;
    var fig = el("figure");
    var f = el("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id;
    f.title = (v && v.title) || "Video";
    f.loading = "lazy";
    f.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    fig.appendChild(f);
    if (v && v.title) fig.appendChild(el("figcaption", null, v.title));
    $("video-body").appendChild(fig);
    show("listen");
  });

  /* ---- Concerts ---- */
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function gigList(items, cls) {
    var ul = el("ul", "gigs" + (cls ? " " + cls : ""));
    items.forEach(function (g) {
      var li = el("li");
      var t = el("time", null, g.when.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }));
      t.dateTime = g.date;
      li.appendChild(t);
      var mid = el("div");
      mid.appendChild(el("strong", null, g.title || "Concert"));
      var place = [g.venue, g.city].filter(Boolean).join(", ");
      if (place) mid.appendChild(el("span", null, place));
      li.appendChild(mid);
      if (safeUrl(g.link)) li.appendChild(link("Details →", g.link));
      ul.appendChild(li);
    });
    return ul;
  }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var gigs = (c.concerts || []).map(function (g) { return Object.assign({}, g, { when: parseDate(g && g.date) }); })
    .filter(function (g) { return g.when; });
  if (gigs.length) {
    var up = gigs.filter(function (g) { return g.when >= today; }).sort(function (a, b) { return a.when - b.when; });
    var past = gigs.filter(function (g) { return g.when < today; }).sort(function (a, b) { return b.when - a.when; }).slice(0, 6);
    var body = $("concert-body");
    if (up.length) body.appendChild(gigList(up));
    else body.appendChild(el("p", "empty", "No upcoming concerts announced yet."));
    if (past.length) { body.appendChild(el("p", "sub", "Past")); body.appendChild(gigList(past, "past")); }
    show("concerts");
  }

  /* ---- Contact ---- */
  var ct = c.contact || {};
  var links = (ct.links || []).filter(function (l) { return l && l.label && safeUrl(l.url); });
  if (ct.email || links.length) {
    var cb = $("contact-body");
    if (ct.note) cb.appendChild(el("p", null, ct.note));
    if (ct.email) {
      var p = el("p", "mail");
      p.appendChild(link(ct.email, "mailto:" + ct.email));
      cb.appendChild(p);
    }
    if (links.length) {
      var ul = el("ul", "links");
      links.forEach(function (l) { var li = el("li"); li.appendChild(link(l.label + " ↗", l.url)); ul.appendChild(li); });
      cb.appendChild(ul);
    }
    show("contact");
  }

  /* ---- Nav + hero buttons follow whatever sections are visible ---- */
  document.querySelectorAll("section[data-title]").forEach(function (s) {
    if (s.hidden) return;
    var a = el("a", null, s.dataset.title);
    a.href = "#" + s.id;
    $("nav").appendChild(a);
  });
  document.querySelectorAll(".actions a").forEach(function (a) {
    var t = document.querySelector(a.getAttribute("href"));
    if (!t || t.hidden) a.hidden = true;
  });

  /* ---- Playable strings (plucked-string synthesis, no audio files) ---- */
  var TUNING = [["e", 329.63, 1, 0], ["B", 246.94, 1.4, 0], ["G", 196.0, 1.8, 0], ["D", 146.83, 2.2, 1], ["A", 110.0, 2.8, 1], ["E", 82.41, 3.4, 1]];
  var ctx = null, buffers = {};

  function buffer(freq) {
    if (buffers[freq]) return buffers[freq];
    var sr = ctx.sampleRate, len = Math.floor(sr * 2.6), n = Math.round(sr / freq);
    var buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0), i, k;
    for (i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    for (k = 0; k < 3; k++) for (i = n - 1; i > 0; i--) d[i] = (d[i] + d[i - 1]) / 2; // soften: nylon, not steel
    for (i = n; i < len; i++) d[i] = (d[i - n] + d[i - n + 1]) * 0.5 * 0.9965;
    var fade = Math.floor(sr * 0.4);
    for (i = 0; i < fade; i++) d[len - 1 - i] *= i / fade;
    return (buffers[freq] = buf);
  }
  function pluck(btn) {
    btn.classList.remove("ring");
    void btn.offsetWidth;
    btn.classList.add("ring");
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume();
      var src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = buffer(+btn.dataset.f);
      g.gain.value = 0.7;
      src.connect(g).connect(ctx.destination);
      src.start();
    } catch (e) { /* visual only */ }
  }
  var box = $("strings");
  TUNING.forEach(function (s) {
    var b = el("button", "string" + (s[3] ? " wound" : ""));
    b.type = "button";
    b.dataset.f = s[1];
    b.style.setProperty("--w", s[2] + "px");
    b.setAttribute("aria-label", "Pluck the open " + s[0].toUpperCase() + " string");
    b.appendChild(el("b", null, s[0]));
    b.appendChild(el("i"));
    b.addEventListener("pointerdown", function (e) {
      if (b.hasPointerCapture && b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId);
      pluck(b);
    });
    b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse" && e.buttons === 1) pluck(b); });
    b.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); pluck(b); } });
    box.appendChild(b);
  });
})();
