/* The English Crypt — course engine.
   Reads window.COURSE (see courses/*.js), renders sections and exercises, autosaves answers
   in this browser only (localStorage). No account, no cookies, no network calls
   (the only exceptions are buttons the student clicks on purpose: map / external video). */
(function () {
  "use strict";
  var C = window.COURSE, SITE = window.SITE || {};
  if (!C) return;

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      if (Array.isArray(c)) { c.forEach(function (x) { n.appendChild(x); }); continue; }
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return n;
  }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function stripLines(html) { var d = document.createElement("div"); d.innerHTML = String(html || "").replace(/<\/p>|<br\s*\/?>/gi, "\n"); return (d.textContent || "").replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").trim(); }
  function words(t) { var m = (t || "").trim().match(/[^\s]+/g); return m ? m.length : 0; }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[‘’`]/g, "'").replace(/[–—]/g, "-")
      .replace(/\s+/g, " ").replace(/^[\s.,;:!?"']+|[\s.,;:!?"']+$/g, "").trim();
  }
  function normSentence(s) { return norm(s).replace(/[.,;:!?"]/g, "").replace(/\s+/g, " "); }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function shuffled(n, seed) {
    var a = [], i; for (i = 0; i < n; i++) a.push(i);
    var s = hash(seed) || 1;
    for (i = n - 1; i > 0; i--) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    if (n > 1 && a.every(function (v, k) { return v === k; })) { var x = a[0]; a[0] = a[1]; a[1] = x; }
    return a;
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function countFound(text, list) {
    var t = " " + String(text || "").toLowerCase().replace(/[‘’]/g, "'") + " ";
    return list.filter(function (p) { return new RegExp("(^|[^a-z0-9'])" + esc(p.toLowerCase()) + "($|[^a-z0-9'])").test(t); });
  }
  function frHelp(html) { return html ? el("details", { class: "frhelp" }, el("summary", { text: "🇫🇷 En français" }), el("div", { html: html })) : null; }
  var teacherEmail = C.teacherEmail || SITE.teacherEmail || "";

  /* ---------- state ---------- */
  var KEY = "crypt.v1." + C.id;
  var S = { name: "", a: {}, ck: {}, rv: {}, path: {}, seen: {} };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var p = JSON.parse(raw); S.name = p.name || ""; S.a = p.a || {}; S.ck = p.ck || {}; S.rv = p.rv || {}; S.path = p.path || {}; S.seen = p.seen || {}; }
  } catch (e) { /* storage unavailable */ }

  var items = [];           // flat list of {item, sec, group, key}
  var secInfo = [];
  var scoreFns = {}, doneFns = {}, expFns = {};
  var lastSaved = null, celebrated = false;
  function reg(item, o) { if (o.done) doneFns[item.id] = o.done; if (o.score) scoreFns[item.id] = o.score; if (o.exp) expFns[item.id] = o.exp; }

  function save() {
    var pr = progress();
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
      localStorage.setItem(KEY + ".sum", JSON.stringify({ pct: pr.pct, got: pr.got, max: pr.max, ts: Date.now() }));
      lastSaved = new Date();
    } catch (e) { lastSaved = null; }
    paintProgress(pr);
    if (pr.pct === 100 && !celebrated) { celebrated = true; flock(14); toast("🦇 Course complete! Download your answers below."); }
  }
  function active(o) { return !o.group || (S.path[o.group] || o.firstKey) === o.key; }
  function progress() {
    var done = 0, got = 0, max = 0, total = 0;
    items.forEach(function (o) {
      if (!active(o)) return;
      total++;
      var id = o.item.id;
      if (doneFns[id] && doneFns[id]()) done++;
      if (scoreFns[id] && S.ck[id]) { var s = scoreFns[id](); got += s.got; max += s.max; }
    });
    return { pct: total ? Math.round(done * 100 / total) : 0, done: done, total: total, got: got, max: max };
  }
  function rankFor(pct) {
    var r = C.ranks || [{ min: 0, name: "Fledgling" }, { min: 20, name: "Night Walker" }, { min: 45, name: "Vampire Hunter" }, { min: 70, name: "Nosferatu" }, { min: 100, name: "Count / Countess" }];
    var cur = r[0]; r.forEach(function (x) { if (pct >= x.min) cur = x; }); return cur.name;
  }
  function paintProgress(pr) {
    pr = pr || progress();
    var bar = $("#bar"); if (bar) { bar.firstElementChild.style.width = pr.pct + "%"; bar.setAttribute("aria-valuenow", pr.pct); }
    var pc = $("#pct"); if (pc) pc.textContent = pr.pct + "%";
    var rk = $("#rank"); if (rk) rk.textContent = "🦇 " + rankFor(pr.pct);
    var sc = $("#score");
    if (sc) sc.innerHTML = "<strong>" + pr.got + " / " + pr.max + "</strong> points<br><span class=\"counter\">on the exercises you have checked · " + pr.done + " of " + pr.total + " tasks done" +
      "<br>Rank: " + rankFor(pr.pct) + (lastSaved ? "<br>✓ Saved in this browser at " + lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "") + "</span>";
    secInfo.forEach(function (si) {
      var its = si.items.filter(active);
      var all = its.length > 0 && its.every(function (it) { return doneFns[it.item.id] && doneFns[it.item.id](); });
      si.toc.classList.toggle("done", all);
    });
  }

  /* ---------- little effects ---------- */
  function toast(msg) {
    var t = el("div", { class: "toast", role: "status", text: msg }); document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3800);
  }
  function flock(n) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = el("div", { class: "flock", "aria-hidden": "true" });
    for (var i = 0; i < n; i++) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "0 0 100 50");
      s.innerHTML = "<use href=\"#bat\"/>";
      s.style.left = Math.round(Math.random() * 95) + "%";
      s.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";
      s.style.setProperty("--dx", Math.round(Math.random() * 160 - 80) + "px");
      s.style.setProperty("--rot", Math.round(Math.random() * 40 - 20) + "deg");
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4500);
  }

  /* ---------- speech (browser voices, runs on the device) ---------- */
  var voices = [];
  function loadVoices() { if (window.speechSynthesis) voices = speechSynthesis.getVoices() || []; }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", loadVoices); }
  function speak(text, rate) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    var en = voices.filter(function (v) { return /^en/i.test(v.lang); });
    var pick = en.filter(function (v) { return v.localService && /en[-_]GB/i.test(v.lang); })[0] || en.filter(function (v) { return v.localService; })[0] || en.filter(function (v) { return /en[-_]GB/i.test(v.lang); })[0] || en[0];
    if (pick) u.voice = pick;
    u.lang = pick ? pick.lang : "en-GB"; u.rate = rate || 0.9;
    speechSynthesis.speak(u); return true;
  }
  function listenBtn(text, label) {
    var ok = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
    return el("button", { class: "listen", type: "button", title: ok ? "Listen" : "Voice not available in this browser", "aria-label": "Listen: " + (label || text), disabled: !ok, onclick: function () { speak(text); } }, "🔊");
  }

  /* ---------- glossary lookup ---------- */
  var glIndex = {};
  (C.glossary || []).forEach(function (g) { glIndex[g.en.toLowerCase()] = g; });
  function gl(w) { return glIndex[String(w).toLowerCase()] || null; }

  /* ---------- exercise renderers ---------- */
  function actions(item, opts) {
    var box = el("div", { class: "actions" });
    var res = el("span", { class: "result", "aria-live": "polite" });
    if (opts.check) box.appendChild(el("button", { class: "btn primary", type: "button", onclick: function () {
      S.ck[item.id] = true; opts.check(); save();
      var s = scoreFns[item.id] && scoreFns[item.id](); if (s && s.max && s.got === s.max) flock(6);
    } }, "Check my answers"));
    if (opts.retry) box.appendChild(el("button", { class: "btn", type: "button", onclick: function () { delete S.ck[item.id]; opts.retry(); save(); } }, "Try again"));
    box.appendChild(res);
    return { box: box, res: res };
  }
  function setResult(res, got, max) {
    res.textContent = got + " / " + max;
    res.className = "result " + (got === max ? "good" : got >= max / 2 ? "mid" : "");
  }
  function shell(item, cls) {
    var n = el("article", { class: "item " + (cls || ""), id: "it-" + item.id });
    if (item.title) n.appendChild(el("h3", { text: item.title }));
    return n;
  }
  function addExplain(node, html) {
    var old = $(".explain", node); if (old) old.remove();
    if (html) node.appendChild(el("div", { class: "explain", html: html }));
  }
  function qBlock(node, item) {
    if (item.q) node.appendChild(el("p", { class: "q", html: item.q }));
    var f = frHelp(item.fr); if (f) node.appendChild(f);
    if (item.hint) node.appendChild(el("p", { class: "counter", html: item.hint }));
  }
  var R = {}, X = {};   // renderers, exporters

  R.html = function (item) { var n = el("div", { class: "item static", html: item.html }); var f = frHelp(item.fr); if (f) n.appendChild(f); return n; };

  R.objectives = function () {
    var n = el("div", { class: "item" }, el("h3", { text: "🎯 Objectives" }));
    var ul = el("ul", { class: "clean" });
    (C.objectives || []).forEach(function (o) { ul.appendChild(el("li", { html: o.en + (o.fr ? " <small class=\"frhelp\">· " + o.fr + "</small>" : "") })); });
    n.appendChild(ul); return n;
  };

  R.name = function (item) {
    var box = el("div", { class: "item" }, el("h3", { text: item.title || "Your name" }));
    var inp = el("input", { type: "text", id: "student-name", autocomplete: "name", "aria-label": "Your name", value: S.name, placeholder: "First name and surname (or as your teacher asks)" });
    inp.value = S.name;
    inp.addEventListener("input", function () { S.name = inp.value; save(); });
    box.appendChild(inp);
    box.appendChild(el("p", { class: "counter", text: "Your name stays only in this browser. It appears in the file you download for your teacher." }));
    return box;
  };

  R.match = function (item) {
    var node = shell(item); qBlock(node, item);
    var order = shuffled(item.pairs.length, item.id);
    var rows = [], sels = [];
    var st = S.a[item.id] = S.a[item.id] || item.pairs.map(function () { return -1; });
    item.pairs.forEach(function (pr, i) {
      var sel = el("select", { "aria-label": "Match for " + strip(pr.t), onchange: function () { st[i] = parseInt(sel.value, 10); if (S.ck[item.id]) { delete S.ck[item.id]; paint(); } save(); } });
      sel.appendChild(el("option", { value: "-1", text: "— choose —" }));
      order.forEach(function (oi) { sel.appendChild(el("option", { value: String(oi), text: strip(item.pairs[oi].d) })); });
      sel.value = String(st[i]);
      var fb = el("div", { class: "why", hidden: true });
      var row = el("div", { class: "row" }, el("strong", { html: pr.t }), sel, fb);
      rows.push({ row: row, fb: fb }); sels.push(sel); node.appendChild(row);
    });
    var act = actions(item, { check: function () { paint(); }, retry: function () { st.forEach(function (_, i) { st[i] = -1; sels[i].value = "-1"; }); paint(); } });
    node.appendChild(act.box);
    reg(item, {
      score: function () { var g = 0; item.pairs.forEach(function (_, i) { if (st[i] === i) g++; }); return { got: g, max: item.pairs.length }; },
      done: function () { return st.every(function (v) { return v >= 0; }); },
      exp: function () { var sc = S.ck[item.id] ? scoreFns[item.id]() : null; return [(item.q ? strip(item.q) : item.title || "Matching") + (sc ? " [" + sc.got + "/" + sc.max + "]" : "")].concat(item.pairs.map(function (p, i) { return "  - " + strip(p.t) + " → " + (st[i] >= 0 ? strip(item.pairs[st[i]].d) : "(no answer)"); })); }
    });
    function paint() {
      var on = !!S.ck[item.id];
      rows.forEach(function (r, i) {
        r.row.classList.toggle("right", on && st[i] === i);
        r.row.classList.toggle("wrong", on && st[i] !== i);
        r.fb.hidden = !(on && st[i] !== i);
        if (on && st[i] !== i) r.fb.innerHTML = "✗ Correct match: " + item.pairs[i].d;
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); addExplain(node, item.explain); node.appendChild(act.box); } else { act.res.textContent = ""; addExplain(node, ""); }
    }
    paint(); return node;
  };

  R.classify = function (item) {
    var node = shell(item); qBlock(node, item);
    var st = S.a[item.id] = S.a[item.id] || item.words.map(function () { return -1; });
    var rows = [], sels = [];
    item.words.forEach(function (w, i) {
      var sel = el("select", { "aria-label": "Category for " + w.t, onchange: function () { st[i] = parseInt(sel.value, 10); if (S.ck[item.id]) { delete S.ck[item.id]; paint(); } save(); } });
      sel.appendChild(el("option", { value: "-1", text: "— choose a category —" }));
      item.cats.forEach(function (c, ci) { sel.appendChild(el("option", { value: String(ci), text: c })); });
      sel.value = String(st[i]);
      var fb = el("div", { class: "why", hidden: true });
      var row = el("div", { class: "row" }, el("strong", { text: w.t }), sel, fb);
      rows.push({ row: row, fb: fb }); sels.push(sel); node.appendChild(row);
    });
    var act = actions(item, { check: function () { paint(); }, retry: function () { st.forEach(function (_, i) { st[i] = -1; sels[i].value = "-1"; }); paint(); } });
    node.appendChild(act.box);
    reg(item, {
      score: function () { var g = 0; item.words.forEach(function (w, i) { if (st[i] === w.c) g++; }); return { got: g, max: item.words.length }; },
      done: function () { return st.every(function (v) { return v >= 0; }); },
      exp: function () { var sc = S.ck[item.id] ? scoreFns[item.id]() : null; return [strip(item.q || item.title || "Classify") + (sc ? " [" + sc.got + "/" + sc.max + "]" : "")].concat(item.words.map(function (w, i) { return "  - " + w.t + " → " + (st[i] >= 0 ? item.cats[st[i]] : "(no answer)"); })); }
    });
    function paint() {
      var on = !!S.ck[item.id];
      rows.forEach(function (r, i) {
        var ok = st[i] === item.words[i].c;
        r.row.classList.toggle("right", on && ok); r.row.classList.toggle("wrong", on && !ok);
        r.fb.hidden = !(on && !ok); if (on && !ok) r.fb.textContent = "✗ Category: " + item.cats[item.words[i].c];
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); addExplain(node, item.explain); node.appendChild(act.box); } else { act.res.textContent = ""; addExplain(node, ""); }
    }
    paint(); return node;
  };

  R.mcq = function (item) {
    var node = shell(item);
    var multi = Array.isArray(item.answer);
    var right = multi ? item.answer.slice().sort() : [item.answer];
    var st = S.a[item.id] = S.a[item.id] || [];
    var fs = el("fieldset", null, el("legend", { html: item.q + (multi ? " <small>(Tick all that apply.)</small>" : "") }));
    var fh = frHelp(item.fr); if (fh) fs.appendChild(fh);
    var labels = [];
    item.options.forEach(function (o, i) {
      var inp = el("input", { type: multi ? "checkbox" : "radio", name: item.id, value: String(i) });
      inp.checked = st.indexOf(i) >= 0;
      inp.addEventListener("change", function () {
        if (multi) { st.length = 0; $$("input", fs).forEach(function (x) { if (x.checked) st.push(parseInt(x.value, 10)); }); } else { st.length = 0; st.push(i); }
        if (S.ck[item.id]) { delete S.ck[item.id]; paint(); }
        save();
      });
      var lab = el("label", { class: "opt" }, inp, el("span", { html: o }));
      labels.push(lab); fs.appendChild(lab);
    });
    node.appendChild(fs);
    var act = actions(item, { check: function () { paint(); }, retry: function () { st.length = 0; $$("input", fs).forEach(function (x) { x.checked = false; }); paint(); } });
    node.appendChild(act.box);
    reg(item, {
      score: function () { var s = st.slice().sort(); return { got: (s.length === right.length && s.every(function (v, k) { return v === right[k]; })) ? 1 : 0, max: 1 }; },
      done: function () { return st.length > 0; },
      exp: function () { var sc = S.ck[item.id] ? scoreFns[item.id]() : null; return [strip(item.q) + (sc ? " [" + sc.got + "/" + sc.max + "]" : ""), "  → " + (st.length ? st.map(function (i) { return strip(item.options[i]); }).join(" / ") : "(no answer)")]; }
    });
    function paint() {
      var on = !!S.ck[item.id];
      labels.forEach(function (lab, i) {
        var isRight = right.indexOf(i) >= 0, chosen = st.indexOf(i) >= 0;
        lab.classList.toggle("right", on && isRight && (chosen || multi));
        lab.classList.toggle("wrong", on && chosen && !isRight);
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); addExplain(node, (s.got ? "<b>Correct.</b> " : "<b>Not quite.</b> ") + (item.explain || "")); node.appendChild(act.box); } else { act.res.textContent = ""; addExplain(node, ""); }
    }
    paint(); return node;
  };

  R.tfng = function (item) {
    var node = shell(item); qBlock(node, item);
    var opts = item.noNG ? [["T", "True"], ["F", "False"]] : [["T", "True"], ["F", "False"], ["NG", "Not given"]];
    var names = { T: "True", F: "False", NG: "Not given" };
    var st = S.a[item.id] = S.a[item.id] || item.statements.map(function () { return ""; });
    var fx = S.a[item.id + "#fix"] = S.a[item.id + "#fix"] || item.statements.map(function () { return ""; });
    var rows = [];
    item.statements.forEach(function (s, i) {
      var row = el("div", { class: "tf" });
      row.appendChild(el("p", { class: "stm", html: (i + 1) + ". " + s.s }));
      var ch = el("div", { class: "choices", role: "radiogroup", "aria-label": "Statement " + (i + 1) });
      var fixWrap = el("div", { class: "fix", hidden: st[i] !== "F" || !item.correct });
      opts.forEach(function (v) {
        var inp = el("input", { type: "radio", name: item.id + "-" + i, value: v[0] });
        inp.checked = st[i] === v[0];
        inp.addEventListener("change", function () { st[i] = v[0]; fixWrap.hidden = v[0] !== "F" || !item.correct; if (S.ck[item.id]) { delete S.ck[item.id]; paint(); } save(); });
        ch.appendChild(el("label", null, inp, el("span", { text: v[1] })));
      });
      row.appendChild(ch);
      if (item.correct) {
        var fixIn = el("input", { type: "text", placeholder: "If it is false, correct the statement here.", "aria-label": "Correction for statement " + (i + 1), value: fx[i] });
        fixIn.value = fx[i] || "";
        fixIn.addEventListener("input", function () { fx[i] = fixIn.value; save(); });
        fixWrap.appendChild(fixIn);
      }
      row.appendChild(fixWrap);
      var why = el("div", { class: "why", hidden: true });
      row.appendChild(why); rows.push({ row: row, why: why }); node.appendChild(row);
    });
    var act = actions(item, { check: function () { paint(); }, retry: function () {
      st.forEach(function (_, i) { st[i] = ""; fx[i] = ""; });
      $$("input[type=radio]", node).forEach(function (x) { x.checked = false; }); $$("input[type=text]", node).forEach(function (x) { x.value = ""; }); $$(".fix", node).forEach(function (x) { x.hidden = true; }); paint();
    } });
    node.appendChild(act.box);
    reg(item, {
      score: function () { var g = 0; item.statements.forEach(function (s, i) { if (st[i] === s.a) g++; }); return { got: g, max: item.statements.length }; },
      done: function () { return st.every(function (v) { return v !== ""; }); },
      exp: function () {
        var sc = S.ck[item.id] ? scoreFns[item.id]() : null;
        return [(item.title || "True / False") + (sc ? " [" + sc.got + "/" + sc.max + "]" : "")].concat(item.statements.map(function (s, i) { return "  " + (i + 1) + ". " + strip(s.s) + " → " + (st[i] ? names[st[i]] : "(no answer)") + (st[i] === "F" && fx[i] ? " | correction: " + fx[i] : ""); }));
      }
    });
    function paint() {
      var on = !!S.ck[item.id];
      rows.forEach(function (r, i) {
        var ok = st[i] === item.statements[i].a;
        r.row.classList.toggle("right", on && ok); r.row.classList.toggle("wrong", on && !ok);
        r.why.hidden = !on;
        if (on) r.why.innerHTML = "<b>" + (ok ? "✓ " : "✗ ") + "Answer: " + names[item.statements[i].a] + ".</b> " + (item.statements[i].why || "");
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); } else act.res.textContent = "";
    }
    paint(); return node;
  };

  R.gap = function (item) {
    var node = shell(item); qBlock(node, item);
    if (item.bank) node.appendChild(el("div", { class: "bank", "aria-label": "Word bank" }, item.bank.map(function (w) { return el("span", { text: w }); })));
    var gaps = [], st = S.a[item.id] = S.a[item.id] || [];
    var wrap = el("div", { class: "gaptext" }), defs = [];
    wrap.innerHTML = item.text.replace(/\{\{(.+?)\}\}/g, function (m, seg) { defs.push(seg.split("|")); return "<span class=\"gp\" data-g=\"" + (defs.length - 1) + "\"></span>"; });
    $$(".gp", wrap).forEach(function (ph) {
      var gi = parseInt(ph.getAttribute("data-g"), 10), alts = defs[gi];
      var longest = alts.reduce(function (m, a) { return Math.max(m, a.length); }, 4);
      var inp = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", size: Math.max(5, Math.min(26, longest + 1)), "aria-label": "Gap " + (gi + 1) });
      inp.value = st[gi] || "";
      var fix = el("span", { class: "fixans", hidden: true });
      inp.addEventListener("input", function () { st[gi] = inp.value; if (S.ck[item.id]) { delete S.ck[item.id]; paint(); } save(); });
      gaps[gi] = { inp: inp, fix: fix, alts: alts.map(norm), shown: alts[0] };
      ph.parentNode.insertBefore(inp, ph); ph.parentNode.insertBefore(fix, ph); ph.parentNode.removeChild(ph);
    });
    node.appendChild(wrap);
    var act = actions(item, { check: function () { paint(); }, retry: function () { gaps.forEach(function (g, i) { st[i] = ""; g.inp.value = ""; }); paint(); } });
    node.appendChild(act.box);
    function isOk(i) { var v = norm(st[i] || ""); return !!v && gaps[i].alts.indexOf(v) >= 0; }
    reg(item, {
      score: function () { var g = 0; gaps.forEach(function (_, i) { if (isOk(i)) g++; }); return { got: g, max: gaps.length }; },
      done: function () { return gaps.every(function (_, i) { return norm(st[i] || "") !== ""; }); },
      exp: function () { var k = 0, sc = S.ck[item.id] ? scoreFns[item.id]() : null; var txt = stripLines(item.text.replace(/\{\{(.+?)\}\}/g, function () { var v = st[k] || "…"; k++; return "[" + v + "]"; })); return [strip(item.q || item.title || "Gap fill") + (sc ? " [" + sc.got + "/" + sc.max + "]" : ""), txt.split("\n").map(function (l) { return "  " + l; }).join("\n")]; }
    });
    function paint() {
      var on = !!S.ck[item.id];
      gaps.forEach(function (g, i) {
        var ok = isOk(i);
        g.inp.classList.toggle("right", on && ok); g.inp.classList.toggle("wrong", on && !ok);
        g.fix.hidden = !(on && !ok); if (on && !ok) g.fix.textContent = "→ " + g.shown;
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); addExplain(node, item.explain); node.appendChild(act.box); } else { act.res.textContent = ""; addExplain(node, ""); }
    }
    paint(); return node;
  };

  R.open = function (item) {
    var node = shell(item); qBlock(node, item);
    var reqs = item.req || {};
    if (item.topics) {
      var tk = item.id + "#topic";
      var tsel = el("select", { "aria-label": "Choose a topic", onchange: function () { S.a[tk] = tsel.value; save(); } });
      tsel.appendChild(el("option", { value: "", text: "— choose a topic —" }));
      item.topics.forEach(function (t, i) { tsel.appendChild(el("option", { value: String(i), text: t })); });
      tsel.value = S.a[tk] || ""; node.appendChild(tsel);
    }
    var ta = el("textarea", { rows: item.rows || 4, "aria-label": strip(item.q || item.title).slice(0, 80), placeholder: item.placeholder || "Write here…" });
    ta.value = S.a[item.id] || "";
    node.appendChild(ta);
    var counter = el("div", { class: "counter" }), status = el("div", { class: "counter" });
    node.appendChild(counter);
    var chipBox = el("div", { class: "chips" });
    if (reqs.targets) { node.appendChild(el("p", { class: "counter", text: reqs.targets.label || "Target words:" })); node.appendChild(chipBox); reqs.targets.list.forEach(function (w) { chipBox.appendChild(el("span", { class: "chip", "data-w": w, text: w })); }); }
    node.appendChild(status);
    var modelBox = null;
    if (item.model) {
      modelBox = el("div", { class: "model", hidden: true }, el("b", { class: "lbl", text: item.modelLabel || "Model answer" }), el("div", { html: item.model }));
      var msg = el("span", { class: "counter", "aria-live": "polite" });
      node.appendChild(el("div", { class: "actions" }, el("button", { class: "btn", type: "button", onclick: function () {
        if (words(ta.value) < (item.minReveal || 5)) { msg.textContent = "Write your own answer first, then compare."; return; }
        S.rv[item.id] = !S.rv[item.id]; modelBox.hidden = !S.rv[item.id]; save();
      } }, "Show / hide a model answer"), msg));
      node.appendChild(modelBox); modelBox.hidden = !S.rv[item.id];
    }
    function update() {
      var n = words(ta.value), t = ta.value, parts = [], found;
      if (reqs.words) { var lo = reqs.words[0], hi = reqs.words[1], good = n >= lo && n <= hi; counter.innerHTML = "<span class=\"" + (good ? "ok" : "no") + "\">" + n + " words</span> · suggested length: " + lo + "–" + hi; } else counter.textContent = n + " words";
      if (reqs.targets) {
        found = countFound(t, reqs.targets.list);
        $$(".chip", chipBox).forEach(function (c) { c.classList.toggle("used", found.indexOf(c.getAttribute("data-w")) >= 0); });
        parts.push("<span class=\"" + (found.length >= reqs.targets.need ? "ok" : "no") + "\">" + found.length + " of " + reqs.targets.list.length + " target words used</span> (aim for at least " + reqs.targets.need + ")");
      }
      if (reqs.glossary) {
        var g2 = []; (C.glossary || []).forEach(function (g) { var ks = g.k || [g.en.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, " ").trim()]; if (countFound(t, ks).length) g2.push(g.en); });
        parts.push("<span class=\"" + (g2.length >= reqs.glossary ? "ok" : "no") + "\">" + g2.length + " glossary term(s)</span> (aim for at least " + reqs.glossary + ")");
      }
      if (reqs.phrases) {
        found = countFound(t, reqs.phrases.list);
        parts.push("<span class=\"" + (found.length >= reqs.phrases.need ? "ok" : "no") + "\">" + found.length + " useful phrase(s)</span> (aim for at least " + reqs.phrases.need + ")");
      }
      status.innerHTML = parts.join("<br>");
    }
    ta.addEventListener("input", function () { S.a[item.id] = ta.value; update(); save(); });
    reg(item, {
      done: function () { var need = reqs.words ? Math.max(3, Math.floor(reqs.words[0] * 0.6)) : (item.minDone || 3); return words(S.a[item.id] || "") >= need; },
      exp: function () { var tp = item.topics && S.a[item.id + "#topic"] !== "" && S.a[item.id + "#topic"] != null ? "  [Topic: " + item.topics[S.a[item.id + "#topic"]] + "]" : ""; return [strip(item.q || item.title) + tp, S.a[item.id] || "(no answer)"]; }
    });
    update(); return node;
  };

  R.table = function (item) {
    var node = shell(item); qBlock(node, item);
    var st = S.a[item.id] = S.a[item.id] || item.rows.map(function () { return ""; });
    var models = [], hasModel = item.rows.some(function (r) { return r.model; });
    item.rows.forEach(function (r, i) {
      var id = item.id + "-" + i;
      var ta = el("textarea", { id: id, rows: item.rowsHeight || 3 }); ta.value = st[i] || "";
      ta.addEventListener("input", function () { st[i] = ta.value; save(); });
      var m = el("div", { class: "model", hidden: true }, el("b", { class: "lbl", text: "Model answer" }), el("div", { html: r.model || "" }));
      models.push(m);
      node.appendChild(el("div", { class: "tablerow" }, el("label", { for: id, html: r.l }), ta, hasModel ? m : null));
    });
    if (hasModel) {
      var msg = el("span", { class: "counter", "aria-live": "polite" });
      node.appendChild(el("div", { class: "actions" }, el("button", { class: "btn", type: "button", onclick: function () {
        if (st.filter(function (v) { return words(v) >= 3; }).length < Math.ceil(item.rows.length / 2)) { msg.textContent = "Fill in at least half of the rows first, then compare."; return; }
        S.rv[item.id] = !S.rv[item.id]; paint(); save();
      } }, "Show / hide model answers"), msg));
    }
    function paint() { models.forEach(function (m) { m.hidden = !S.rv[item.id]; }); }
    reg(item, {
      done: function () { return st.every(function (v) { return words(v) >= 2; }); },
      exp: function () { return [strip(item.q || item.title)].concat(item.rows.map(function (r, i) { return "  - " + strip(r.l) + ": " + (st[i] || "(no answer)"); })); }
    });
    paint(); return node;
  };

  R.dictation = function (item) {
    var node = shell(item); qBlock(node, item);
    var st = S.a[item.id] = S.a[item.id] || item.sentences.map(function () { return ""; });
    var rows = [], slow = false;
    var supported = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
    if (!supported) node.appendChild(el("p", { class: "fallback", text: "Your browser cannot read text aloud. Use the “Show text” buttons, or ask your teacher for audio." }));
    item.sentences.forEach(function (s, i) {
      var say = typeof s === "string" ? s : s.say;
      var inp = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Sentence " + (i + 1) });
      inp.value = st[i] || "";
      inp.addEventListener("input", function () { st[i] = inp.value; if (S.ck[item.id]) { delete S.ck[item.id]; paint(); } save(); });
      var why = el("div", { class: "why", hidden: true });
      var show = !supported ? el("button", { class: "btn small", type: "button", onclick: function () { why.hidden = false; why.textContent = "Text: " + say; } }, "Show text") : null;
      var lb = listenBtn(say, "sentence " + (i + 1));
      lb.onclick = function () { speak(say, slow ? 0.65 : 0.9); };
      var row = el("div", { class: "dict" }, lb, inp, why, show);
      rows.push({ row: row, why: why, say: say }); node.appendChild(row);
    });
    var slowBtn = el("button", { class: "btn small", type: "button", "aria-pressed": "false", onclick: function () { slow = !slow; slowBtn.setAttribute("aria-pressed", slow ? "true" : "false"); } }, "🐢 Slow voice");
    var act = actions(item, { check: function () { paint(); }, retry: function () { st.forEach(function (_, i) { st[i] = ""; }); $$("input[type=text]", node).forEach(function (x) { x.value = ""; }); paint(); } });
    act.box.insertBefore(slowBtn, act.box.firstChild);
    node.appendChild(act.box);
    function ok(i) { return normSentence(st[i]) === normSentence(rows[i].say); }
    reg(item, {
      score: function () { var g = 0; rows.forEach(function (_, i) { if (ok(i)) g++; }); return { got: g, max: rows.length }; },
      done: function () { return st.every(function (v) { return norm(v) !== ""; }); },
      exp: function () { var sc = S.ck[item.id] ? scoreFns[item.id]() : null; return [strip(item.q || item.title || "Dictation") + (sc ? " [" + sc.got + "/" + sc.max + "]" : "")].concat(rows.map(function (r, i) { return "  " + (i + 1) + ". " + (st[i] || "(no answer)"); })); }
    });
    function paint() {
      var on = !!S.ck[item.id];
      rows.forEach(function (r, i) {
        r.row.classList.toggle("right", on && ok(i)); r.row.classList.toggle("wrong", on && !ok(i));
        if (on && !ok(i)) { r.why.hidden = false; r.why.textContent = "✗ Correct sentence: " + r.say; } else if (supported) r.why.hidden = true;
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); } else act.res.textContent = "";
    }
    paint(); return node;
  };

  R.wordmap = function (item) {
    var node = shell(item); qBlock(node, item);
    var seen = S.seen[item.id] = S.seen[item.id] || [];
    var total = 0; item.cats.forEach(function (c) { total += c.words.length; });
    var need = item.need || Math.ceil(total / 2);
    var map = el("div", { class: "wmap" }, el("div", { class: "core", text: item.core }));
    var pop = el("div", { class: "wpop", hidden: true, "aria-live": "polite" });
    var btns = [], count = el("p", { class: "counter" });
    item.cats.forEach(function (c, ci) {
      var words_ = el("div", { class: "words" });
      c.words.forEach(function (w) {
        var b = el("button", { class: "wbtn" + (seen.indexOf(w) >= 0 ? " seen" : ""), type: "button", "aria-pressed": "false", onclick: function () {
          btns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", "true"); b.classList.add("seen");
          if (seen.indexOf(w) < 0) { seen.push(w); save(); }
          show(w); upd();
        } }, w);
        btns.push(b); words_.appendChild(b);
      });
      map.appendChild(el("div", { class: "cat" }, el("h4", null, el("b", { text: String(ci + 1) }), c.title), words_));
    });
    node.appendChild(map); node.appendChild(count); node.appendChild(pop);
    function show(w) {
      var g = gl(w); pop.hidden = false; pop.textContent = "";
      pop.appendChild(el("h4", null, w, g && g.ipa ? el("span", { class: "ipa", text: g.ipa }) : null));
      pop.appendChild(listenBtn(w));
      if (g) { pop.appendChild(el("p", { text: g.def })); pop.appendChild(el("p", { class: "fr", lang: "fr", text: "🇫🇷 " + g.fr })); } else pop.appendChild(el("p", { text: "(see the glossary)" }));
    }
    function upd() { count.textContent = seen.length + " of " + total + " words explored (explore at least " + need + " to complete this task)."; }
    reg(item, { done: function () { return seen.length >= need; }, exp: function () { return ["Word map: " + seen.length + "/" + total + " words explored"]; } });
    upd(); return node;
  };

  R.cards = function (item) {
    var node = shell(item); qBlock(node, item);
    var seen = S.seen[item.id] = S.seen[item.id] || [];
    var grid = el("div", { class: "cards" }), count = el("p", { class: "counter" });
    item.words.forEach(function (w) {
      var g = gl(w) || { def: "", fr: "" };
      var b = el("button", { class: "fcard" + (seen.indexOf(w) >= 0 ? " seen" : ""), type: "button", "aria-pressed": "false", "aria-label": "Flashcard: " + w + ". Press to see the meaning.", onclick: function () {
        var on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on ? "true" : "false");
        if (on && seen.indexOf(w) < 0) { seen.push(w); b.classList.add("seen"); save(); upd(); }
      } },
        el("span", { class: "in" }, el("span", { class: "f" }, w), el("span", { class: "b" }, el("span", { class: "fr", lang: "fr", text: g.fr }), el("span", { text: g.def }))));
      grid.appendChild(b);
    });
    node.appendChild(grid); node.appendChild(count);
    function upd() { count.textContent = seen.length + " of " + item.words.length + " cards flipped."; }
    reg(item, { done: function () { return seen.length >= item.words.length; }, exp: function () { return ["Flashcards: " + seen.length + "/" + item.words.length + " flipped"]; } });
    upd(); return node;
  };

  R.vote = function (item) {
    var node = shell(item); qBlock(node, item);
    var st = S.a[item.id] = S.a[item.id] || { v: "", r: "" };
    var sel = el("select", { "aria-label": strip(item.q || item.title) });
    sel.appendChild(el("option", { value: "", text: "— choose —" }));
    item.options.forEach(function (o) { sel.appendChild(el("option", { value: o, text: o })); });
    sel.value = st.v; sel.addEventListener("change", function () { st.v = sel.value; save(); });
    node.appendChild(sel);
    if (item.reason) {
      var ta = el("textarea", { rows: 2, "aria-label": "Your reason", placeholder: item.reason === true ? "Because…" : item.reason }); ta.value = st.r || "";
      ta.addEventListener("input", function () { st.r = ta.value; save(); }); ta.style.marginTop = ".5rem"; node.appendChild(ta);
    }
    reg(item, { done: function () { return !!st.v; }, exp: function () { return [strip(item.q || item.title), "  → " + (st.v || "(no answer)") + (st.r ? " | because: " + st.r : "")]; } });
    return node;
  };

  R.checklist = function (item) {
    var node = shell(item, "checklist"); qBlock(node, item);
    var st = S.a[item.id] = S.a[item.id] || item.steps.map(function () { return false; });
    item.steps.forEach(function (s, i) {
      var inp = el("input", { type: "checkbox" }); inp.checked = !!st[i];
      inp.addEventListener("change", function () { st[i] = inp.checked; save(); });
      node.appendChild(el("label", null, inp, el("span", { html: s })));
    });
    reg(item, { done: function () { return st.every(Boolean); }, exp: function () { return [strip(item.title || "Checklist")].concat(item.steps.map(function (s, i) { return "  [" + (st[i] ? "x" : " ") + "] " + strip(s); })); } });
    return node;
  };

  R.rubric = function (item) {
    var node = shell(item); qBlock(node, item);
    var st = S.a[item.id] = S.a[item.id] || item.criteria.map(function () { return -1; });
    var lv = item.levels || ["Level 1", "Level 2", "Level 3", "Level 4"];
    var tbl = el("table", { class: "rubric" });
    item.criteria.forEach(function (c, ci) {
      var tr = el("tr", null, el("th", { scope: "row", text: c.l }));
      c.levels.forEach(function (txt, li) {
        var inp = el("input", { type: "radio", name: item.id + "-" + ci, value: String(li) }); inp.checked = st[ci] === li;
        inp.addEventListener("change", function () { st[ci] = li; save(); });
        tr.appendChild(el("td", null, el("label", null, inp, el("b", { text: lv[li] + " " }), txt)));
      });
      tbl.appendChild(tr);
    });
    node.appendChild(tbl);
    reg(item, { done: function () { return st.every(function (v) { return v >= 0; }); }, exp: function () { return [strip(item.title || "Self-assessment")].concat(item.criteria.map(function (c, i) { return "  - " + c.l + ": " + (st[i] >= 0 ? lv[st[i]] + " — " + c.levels[st[i]] : "(not chosen)"); })); } });
    return node;
  };

  /* media */
  function tick(item, label) {
    var id = "tk-" + item.id, st = S.a[item.id] === true;
    var cb = el("input", { type: "checkbox", id: id }); cb.checked = st;
    cb.addEventListener("change", function () { S.a[item.id] = cb.checked; save(); });
    reg(item, { done: function () { return S.a[item.id] === true; }, exp: function () { return [(item.title || "Media") + ": " + (S.a[item.id] === true ? "done" : "not done")]; } });
    return el("p", { class: "speed" }, cb, el("label", { for: id, text: label }));
  }
  R.audio = function (item) {
    var fig = el("figure", { class: "player" }, el("figcaption", { text: item.title || "Audio" }));
    if (item.src) {
      var a = el("audio", { controls: true, preload: "metadata", src: item.src }); fig.appendChild(a);
      var sp = el("div", { class: "speed" }, el("span", { text: "Speed:" }));
      [0.75, 1, 1.25].forEach(function (r) { var b = el("button", { class: "btn small", type: "button", "aria-pressed": r === 1 ? "true" : "false", onclick: function () { a.playbackRate = r; $$(".btn", sp).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); } }, r + "×"); sp.appendChild(b); });
      fig.appendChild(sp);
      var fb = el("p", { class: "fallback", hidden: true, text: "The audio file could not be loaded. " + (item.fallback || "") });
      a.addEventListener("error", function () { fb.hidden = false; }); fig.appendChild(fb);
    } else if (item.href) fig.appendChild(el("a", { class: "btn primary", href: item.href, target: "_blank", rel: "noopener noreferrer" }, "▶ Open the audio (new tab)"));
    if (item.credit) fig.appendChild(el("p", { class: "counter", html: item.credit }));
    if (item.track !== false) fig.appendChild(tick(item, "I have listened to it"));
    return fig;
  };
  R.video = function (item) {
    var fig = el("figure", { class: "player" }, el("figcaption", { text: item.title || "Video" }));
    if (item.src) {
      var wrap = el("div", { class: "vwrap" });
      var v = el("video", { controls: true, playsinline: true, preload: "metadata", src: item.src, poster: item.poster || false });
      wrap.appendChild(v); wrap.appendChild(el("div", { class: "cover", html: "<div><strong>Picture hidden</strong><br>Listen only.</div>" })); fig.appendChild(wrap);
      var hid = "hide-" + item.id;
      var cb = el("input", { type: "checkbox", id: hid, onchange: function () { wrap.classList.toggle("hidden-pic", cb.checked); } });
      fig.appendChild(el("p", { class: "speed" }, cb, el("label", { for: hid, text: "Hide the picture (listening challenge)" })));
      var segEnd = null, segBtn = null;
      function fmt(t) { var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ":" + (s < 10 ? "0" : "") + s; }
      if (item.segments && item.segments.length) {
        var segs = el("div", { class: "segs", role: "group", "aria-label": "Video extracts" });
        item.segments.forEach(function (sg) {
          var b = el("button", { class: "btn small", type: "button", "aria-pressed": "false", onclick: function () {
            segEnd = sg.end; if (segBtn) segBtn.setAttribute("aria-pressed", "false"); segBtn = b; b.setAttribute("aria-pressed", "true");
            var go = function () { v.currentTime = sg.start; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); };
            if (v.readyState >= 1) go(); else { v.addEventListener("loadedmetadata", go, { once: true }); v.load(); }
          } }, sg.label + " (" + fmt(sg.start) + "–" + fmt(sg.end) + ")");
          segs.appendChild(b);
        });
        v.addEventListener("timeupdate", function () { if (segEnd != null && v.currentTime >= segEnd) { v.pause(); segEnd = null; } });
        fig.appendChild(segs);
      }
      var sp = el("div", { class: "speed" }, el("span", { text: "Speed:" }));
      [0.75, 1].forEach(function (r) { var b = el("button", { class: "btn small", type: "button", "aria-pressed": r === 1 ? "true" : "false", onclick: function () { v.playbackRate = r; $$(".btn", sp).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); } }, r + "×"); sp.appendChild(b); });
      fig.appendChild(sp);
      var fb = el("p", { class: "fallback", hidden: true, text: "The video file could not be loaded. " + (item.fallback || "") });
      v.addEventListener("error", function () { fb.hidden = false; }); fig.appendChild(fb);
    } else if (item.href) {
      fig.appendChild(el("p", { class: "counter", text: "This video is hosted on another website. It opens in a new tab: nothing is loaded until you click." }));
      fig.appendChild(el("a", { class: "btn primary", href: item.href, target: "_blank", rel: "noopener noreferrer" }, "▶ Watch the video" + (item.code ? " (" + item.code + ")" : "")));
    }
    if (item.credit) fig.appendChild(el("p", { class: "counter", html: item.credit }));
    var f = frHelp(item.fr); if (f) fig.appendChild(f);
    if (item.track !== false) fig.appendChild(tick(item, "I have watched it"));
    return fig;
  };
  R.image = function (item) {
    var fig = el("figure", { class: "player" });
    if (item.title) fig.appendChild(el("figcaption", { text: item.title }));
    var img = el("img", { src: item.src, alt: item.alt || "", loading: "lazy" });
    var fb = el("p", { class: "fallback", hidden: true, text: "Image not found: " + (item.alt || item.src) });
    img.addEventListener("error", function () { img.hidden = true; fb.hidden = false; });
    fig.appendChild(img); fig.appendChild(fb);
    if (item.credit) fig.appendChild(el("p", { class: "counter", html: item.credit }));
    return fig;
  };
  R.doc = function (item) {
    return el("a", { class: "linkcard", href: item.src, download: true, target: "_blank", rel: "noopener" }, el("span", { class: "ic", text: item.icon || "📄" }), el("span", null, el("strong", { text: item.title || "Document" }), el("br"), el("span", { class: "counter", text: item.desc || "Download" })));
  };
  R.link = function (item) {
    return el("a", { class: "linkcard", href: item.href, target: "_blank", rel: "noopener noreferrer" }, el("span", { class: "ic", text: item.icon || "🔗" }), el("span", null, el("strong", { text: item.title }), el("br"), el("span", { class: "counter", text: item.desc || "Opens in a new tab" })));
  };
  function clickToLoad(item, url, openUrl, host) {
    var box = el("div", { class: "embed" });
    box.appendChild(el("p", { html: "<strong>" + (item.title || "Embedded content") + "</strong>" }));
    box.appendChild(el("p", { class: "counter", text: "Privacy: nothing is loaded until you click. Loading it sends your IP address to " + host + "." }));
    var btn = el("button", { class: "btn primary", type: "button", onclick: function () {
      var f = el("iframe", { src: url, title: item.title || "Embedded content", loading: "lazy", referrerpolicy: "no-referrer" });
      btn.replaceWith(f);
    } }, item.button || "Load it");
    box.appendChild(btn);
    if (openUrl) box.appendChild(el("p", null, el("a", { href: openUrl, target: "_blank", rel: "noopener noreferrer", text: "Open in a new tab instead" })));
    if (item.credit) box.appendChild(el("p", { class: "counter", html: item.credit }));
    return box;
  }
  R.map = function (item) {
    var b = item.bbox, m = item.marker || [(b[1] + b[3]) / 2, (b[0] + b[2]) / 2];
    var url = "https://www.openstreetmap.org/export/embed.html?bbox=" + b.join("%2C") + "&layer=mapnik&marker=" + m[0] + "%2C" + m[1];
    var open = "https://www.openstreetmap.org/?mlat=" + m[0] + "&mlon=" + m[1] + "#map=" + (item.zoom || 6) + "/" + m[0] + "/" + m[1];
    item.button = item.button || "🗺️ Load the map";
    var node = clickToLoad(item, url, open, "openstreetmap.org");
    var f = frHelp(item.fr); if (f) node.appendChild(f);
    if (item.track) node.appendChild(tick(item, "I have looked at the map"));
    return node;
  };
  R.embed = function (item) { var n = clickToLoad(item, item.src, item.src, item.host || "another website"); if (item.track) n.appendChild(tick(item, "Done")); return n; };

  R.paths = function (item, info) {
    var node = el("div", { class: "pathsbox", id: "it-" + item.id });
    var first = item.tabs[0].key;
    var cur = S.path[item.id] || first;
    var tabs = el("div", { class: "tabs", role: "tablist", "aria-label": item.label || "Choose your path" });
    var panels = {}, btns = {};
    item.tabs.forEach(function (t) {
      var b = el("button", { class: "btn", type: "button", role: "tab", "aria-pressed": "false", onclick: function () { choose(t.key); S.path[item.id] = t.key; save(); } }, t.label);
      btns[t.key] = b; tabs.appendChild(b);
      var panel = el("div", { role: "tabpanel" });
      if (t.note) panel.appendChild(el("p", { class: "counter", html: t.note }));
      (t.items || []).forEach(function (it) { var n = renderItem(it, info, { group: item.id, key: t.key, firstKey: first }); if (n) panel.appendChild(n); });
      panels[t.key] = panel; node.appendChild(panel);
    });
    node.insertBefore(tabs, node.firstChild);
    if (item.intro) node.insertBefore(el("p", { class: "counter", html: item.intro }), tabs);
    function choose(k) { cur = k; item.tabs.forEach(function (t) { panels[t.key].hidden = t.key !== k; btns[t.key].setAttribute("aria-pressed", t.key === k ? "true" : "false"); }); }
    choose(cur); return node;
  };

  /* ---------- page build ---------- */
  var allItems = [];   // for export: {item, sec}
  function renderItem(it, info, ctx) {
    if (!R[it.type]) throw new Error("Unknown item type: " + it.type);
    var node = R[it.type](it, info);
    if (it.type !== "paths") allItems.push({ item: it, sec: info.sec });
    if (doneFns[it.id]) {
      var rec = { item: it, sec: info.sec, group: ctx && ctx.group, key: ctx && ctx.key, firstKey: ctx && ctx.firstKey };
      items.push(rec); info.items.push(rec);
    }
    return node;
  }
  function totalMinutes() { return C.sections.reduce(function (a, s) { return a + (s.time || 0); }, 0); }
  function fmtMin(m) { return m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60 < 10 ? "0" : "") + (m % 60) : "") : m + " min"; }

  function build() {
    document.title = C.title + " · " + (SITE.name || "The English Crypt");
    var main = $("#main"), tocList = $("#toc-list");
    var hero = el("section", { class: "hero", html: Crypt.heroDecor() },
      el("p", { class: "kicker", text: C.kicker }), el("h1", { text: C.title }), el("p", { html: C.subtitle }));
    var meta = el("div", { class: "meta" });
    (C.meta || []).concat(["Estimated time: ≈ " + fmtMin(totalMinutes())]).forEach(function (m) { meta.appendChild(el("span", { class: "pill", text: m })); });
    hero.appendChild(meta); main.appendChild(hero);

    var lastStage = null;
    C.sections.forEach(function (sec, si) {
      var s = el("section", { class: "sec", id: sec.id, "aria-labelledby": sec.id + "-h" });
      var head = el("header", null, el("span", { class: "num", text: String(si + 1) }), el("h2", { id: sec.id + "-h", text: sec.title }));
      if (sec.stage) head.appendChild(el("span", { class: "chip-stage", text: sec.stage }));
      if (sec.time) head.appendChild(el("span", { class: "time", text: "⏱ " + sec.time + " min" }));
      s.appendChild(head);
      if (sec.intro) { var intro = el("div", { class: "intro", html: sec.intro }); var f = frHelp(sec.introFr); if (f) intro.appendChild(f); s.appendChild(intro); }
      var info = { el: s, items: [], sec: sec };
      (sec.items || []).forEach(function (it) { var n = renderItem(it, info); if (n) s.appendChild(n); });
      main.appendChild(s);
      if (sec.stage && sec.stage !== lastStage) { tocList.appendChild(el("li", { class: "stage" }, el("span", { class: "stage", text: sec.stage }))); lastStage = sec.stage; }
      var a = el("a", { href: "#" + sec.id, text: sec.short || sec.title });
      tocList.appendChild(el("li", null, a)); info.toc = a; secInfo.push(info);
    });

    var fin = el("section", { class: "sec finish item", "aria-label": "Finish" },
      el("h2", { text: "🦇 All done?" }),
      el("p", { html: "Download your answers as a text file and send it to your teacher" + (teacherEmail ? " by e-mail: <a href=\"mailto:" + teacherEmail + "\">" + teacherEmail + "</a>" : "") + ". You can also copy them and paste them into your message, or print this page." }),
      el("div", { class: "actions", style: "justify-content:center" },
        el("button", { class: "btn primary", type: "button", onclick: download }, "⬇ Download my answers"),
        el("button", { class: "btn", type: "button", onclick: copyAnswers }, "Copy my answers"),
        el("button", { class: "btn", type: "button", onclick: function () { window.print(); } }, "Print"),
        el("span", { id: "copymsg", class: "counter", "aria-live": "polite" })),
      el("p", { class: "counter", text: "If the download does not start (some in-app browsers block it), use “Copy my answers”. Your answers never leave your device unless you send the file yourself." }));
    main.appendChild(fin);
  }

  /* ---------- export ---------- */
  function buildText() {
    var pr = progress(), L = [];
    L.push((SITE.name || "THE ENGLISH CRYPT").toUpperCase() + " — " + C.title);
    L.push("Name: " + (S.name || "(not given)"));
    if (teacherEmail) L.push("To be sent to: " + teacherEmail);
    L.push("Date: " + new Date().toLocaleString());
    L.push("Progress: " + pr.pct + "% (" + pr.done + "/" + pr.total + " tasks) · Auto-checked score: " + pr.got + "/" + pr.max);
    L.push("");
    C.sections.forEach(function (sec, si) {
      var out = [];
      allItems.forEach(function (o) {
        if (o.sec !== sec || !expFns[o.item.id]) return;
        var rec = items.filter(function (r) { return r.item === o.item; })[0];
        if (rec && !active(rec)) return;
        if (o.item.noExport) return;
        out = out.concat(expFns[o.item.id](), [""]);
      });
      if (out.length) { L.push("== " + (si + 1) + ". " + sec.title + " =="); L = L.concat(out); }
    });
    return L.join("\n");
  }
  function download() {
    try {
      var blob = new Blob([buildText()], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = el("a", { href: url, download: "answers-" + C.id + (S.name ? "-" + S.name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-") : "") + ".txt" });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    } catch (e) { copyAnswers(); }
  }
  function copyAnswers() {
    var m = $("#copymsg");
    function ok() { if (m) m.textContent = "Copied to the clipboard."; }
    function ko() { if (m) m.textContent = "Copy failed: use the download button instead."; }
    try { navigator.clipboard.writeText(buildText()).then(ok, ko); } catch (e) { ko(); }
  }

  /* ---------- glossary, menu, reset, prefs ---------- */
  function glossary() {
    var dlg = $("#gloss"), list = $("#gl-list"), q = $("#gl-q"), cnt = $("#gl-count");
    var sorted = (C.glossary || []).slice().sort(function (a, b) { return a.en.replace(/^\(be\)\s*/, "").localeCompare(b.en.replace(/^\(be\)\s*/, ""), "en"); });
    function render() {
      var t = norm(q.value), n = 0; list.textContent = "";
      sorted.forEach(function (g) {
        if (t && (norm(g.en) + " " + norm(g.def) + " " + norm(g.fr)).indexOf(t) < 0) return;
        n++;
        list.appendChild(el("dt", null, g.en, g.ipa ? el("span", { class: "ipa", text: g.ipa }) : null, listenBtn(g.en)));
        list.appendChild(el("dd", { text: g.def }));
        list.appendChild(el("dd", { class: "fr frhelp", lang: "fr", text: "🇫🇷 " + g.fr }));
      });
      cnt.textContent = n + " term" + (n === 1 ? "" : "s");
      if (!n) list.appendChild(el("dd", { text: "No term found." }));
    }
    q.addEventListener("input", render);
    $("#open-gloss").addEventListener("click", function () { render(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); q.focus(); });
    $("#close-gloss").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    render();
  }
  function menu() {
    var btn = $("#menu-btn");
    function setOpen(o) { document.body.classList.toggle("nav-open", o); btn.setAttribute("aria-expanded", o ? "true" : "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(!document.body.classList.contains("nav-open")); });
    $("#toc").addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", function (e) { if (document.body.classList.contains("nav-open") && !e.target.closest("#toc")) setOpen(false); });
  }
  function resetUI() {
    var dlg = $("#reset-dlg");
    $("#reset-btn").addEventListener("click", function () { dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", ""); });
    $("#reset-no").addEventListener("click", function () { dlg.close(); });
    $("#reset-yes").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); localStorage.removeItem(KEY + ".sum"); } catch (e) { /* ignore */ }
      location.reload();
    });
    $("#dl-btn").addEventListener("click", download);
  }
  function prefsUI() {
    var th = $("#theme-btn"), fr = $("#fr-btn");
    function paint() { th.textContent = Crypt.prefs.theme === "night" ? "☀️" : "🌙"; th.setAttribute("aria-label", Crypt.prefs.theme === "night" ? "Switch to day mode" : "Switch to night mode"); fr.setAttribute("aria-pressed", Crypt.prefs.fr ? "true" : "false"); }
    th.addEventListener("click", function () { Crypt.toggleTheme(); paint(); });
    fr.addEventListener("click", function () { Crypt.toggleFr(); paint(); });
    paint();
  }
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) secInfo.forEach(function (si) { si.toc.classList.toggle("active", si.el === e.target); }); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    secInfo.forEach(function (si) { io.observe(si.el); });
  }

  build();
  glossary(); menu(); resetUI(); prefsUI(); spy();
  paintProgress();
  window.__crypt = { progress: progress, text: buildText };   // handy for debugging in the console
})();
