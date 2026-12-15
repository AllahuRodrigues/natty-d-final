(function () {
  "use strict";

  /* ============ data ============ */
  /* Midterm 2 units were lettered A-I; the final app numbers every unit in course order (1-5 before, 15-19 after). */
  const REMAP = { A: "6", B: "7", C: "8", D: "9", E: "10", F: "11", G: "12", H: "13", I: "14" };
  (window.UNITS || []).forEach((u) => { if (REMAP[u[0]]) u[0] = REMAP[u[0]]; });
  (window.CONCEPTS || []).forEach((c) => { if (REMAP[c.u]) c.u = REMAP[c.u]; });
  window.UNITS = (window.UNITS || []).filter((u, i, a) => a.findIndex((v) => v[0] === u[0]) === i).sort((a, b) => +a[0] - +b[0]);
  (window.CONCEPTS || []).sort((a, b) => +a.u - +b.u);
  const UNITS = window.UNITS || [];
  const CONCEPTS = window.CONCEPTS || [];
  const CARDS = window.CARDS || [];
  const MCQ = window.MCQ || [];
  const GRILL = window.GRILL || {};
  const PRETEST = window.PRETEST || {};
  const SET_ORDER = { final: 0, mt1: 1, mt2: 2 };
  (window.EXAMS || []).forEach((e) => { e.set = e.set || "mt2"; });
  const EXAMS = (window.EXAMS || []).slice().sort((a, b) => SET_ORDER[a.set] - SET_ORDER[b.set] || Number(a.id.slice(1)) - Number(b.id.slice(1)));
  const examPts = (e) => e.questions.reduce((a, q) => a + q.parts.reduce((b, p) => b + p.pts, 0), 0);
  const MATH = window.MATH || [];
  const FORMULAS = window.FORMULAS || [];
  const PLAN = window.PLAN || [];
  const DIAGRAMS = window.DIAGRAMS || {};
  const METHOD = window.METHOD || [];
  const GLOSSARY = window.GLOSSARY || [];
  const THINK = window.THINK || {};
  const MEMORY = window.MEMORY || {};
  const MUSTKNOW = window.MUSTKNOW || [];
  const TIPS = window.TIPS || [];
  const CATS = ["Basics", "Climate", "Atmosphere & winds", "Storms & tornadoes", "Hurricanes", "El Niño & oceans", "Floods", "People, places & events"];
  const TARGET = window.TARGET || 95;
  const PASS = 90;
  const BY = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));
  const UNIT_NAME = Object.fromEntries(UNITS.map((u) => [u[0], u[1]]));
  const PALETTE = ["var(--orange)", "var(--green)", "var(--teal)", "var(--indigo)", "var(--blue)", "var(--pink)", "var(--red)"];
  const UNIT_COLOR = Object.fromEntries(UNITS.map((u, i) => [u[0], PALETTE[i % PALETTE.length]]));
  /* Exam-drill topics = course units. */
  window.TOPICS = UNITS.map(([u, n]) => ({ name: "Unit " + u + " · " + n, ids: CONCEPTS.filter((c) => c.u === u).map((c) => c.id) })).filter((t) => t.ids.length);
  const PART_LABEL = (u) => (+u <= 5 ? "Part 1 · Midterm 1 material" : +u <= 14 ? "Part 2 · Midterm 2 material" : "Part 3 · After Midterm 2 (new for the final)");
  const MIN = 60000, HOUR = 60 * MIN, DAY = 24 * HOUR;
  const LADDER = [10 * MIN, 30 * MIN, 3 * HOUR, 20 * HOUR, DAY, 2 * DAY];
  const RELEARN_GAP = 3 * HOUR;

  /* ============ state ============ */
  const KEY = "eps1000.final.v1";
  const blank = () => ({ concepts: {}, cards: {}, mcq: {}, exams: {}, drafts: {}, activity: {}, checks: {}, log: [], words: {}, errors: [] });
  let S = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.concepts) return Object.assign(blank(), s); } catch (e) {}
    return blank();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Couldn't save — storage is full or blocked."); } }
  const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function bump(field, n = 1) { const k = dayKey(); S.activity[k] = S.activity[k] || {}; S.activity[k][field] = (S.activity[k][field] || 0) + n; }
  const cp = (id) => S.concepts[id] || { level: 0, best: 0, last: null, due: 0, attempts: 0, grill: [] };
  const passed = (id) => cp(id).best >= PASS;
  const started = (id) => cp(id).attempts > 0;

  /* ============ helpers ============ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = (s) => String(s).replace(/<[^>]+>/g, "");
  const app = $("#app");
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3000); }
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const bar = (p, cls = "") => `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
  function ring(p, color = "var(--blue)", label = "") {
    const r = 54, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, p)) / 100);
    return `<div class="ring" role="img" aria-label="${label} ${p}%"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${r}" fill="none" stroke="var(--fill)" stroke-width="12"/><circle cx="66" cy="66" r="${r}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg><div class="center"><div><b>${p}%</b><span class="caption">${label}</span></div></div></div>`;
  }
  const scoreTag = (s) => s == null ? `<span class="tag">new</span>` : `<span class="tag ${s >= PASS ? "green" : s >= 70 ? "orange" : "red"}">${s}</span>`;
  const daysLeft = () => Math.max(0, Math.ceil((window.EXAM_DATE - Date.now()) / DAY));
  function stems(text) {
    const stop = new Set(["because", "which", "their", "there", "these", "those", "about", "would", "should", "where", "while", "other", "states", "state", "correct", "example", "explains", "explain", "stated", "answer"]);
    return Array.from(new Set(String(text).toLowerCase().replace(/[^a-z0-9°₂ ]/g, " ").split(/\s+/).filter((w) => w.length >= 5 && !stop.has(w)).map((w) => w.slice(0, 6))));
  }
  function suggest(answer, kw) { const a = String(answer).toLowerCase(); if (!kw || !kw.length) return false; const hits = kw.filter((k) => a.includes(String(k).toLowerCase())).length; return hits / kw.length >= 0.4; }

  /* ============ dictionary: tappable terms ============ */
  const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const WORD = Object.fromEntries(GLOSSARY.map((g) => [slug(g.term), g]));
  const NAMES = [];
  GLOSSARY.forEach((g) => [g.term].concat(g.aka || []).forEach((n) => { if (String(n).length >= 3) NAMES.push([String(n), slug(g.term)]); }));
  NAMES.sort((a, b) => b[0].length - a[0].length);
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const TERM_RE = NAMES.length ? new RegExp("(^|[^A-Za-z0-9])(" + NAMES.map((n) => escRe(n[0])).join("|") + ")(?![A-Za-z0-9])", "gi") : null;
  const NAME_TO = Object.fromEntries(NAMES.map(([n, s]) => [n.toLowerCase(), s]));
  function linkTerms(root, skip) {
    if (!TERM_RE || !root) return;
    const used = new Set(skip ? [skip] : []);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest("button,a,textarea,.term,svg,h1,label") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const text = node.nodeValue; TERM_RE.lastIndex = 0; let m, last = 0; const frag = document.createDocumentFragment(); let changed = false;
      while ((m = TERM_RE.exec(text))) {
        const word = m[2], s = NAME_TO[word.toLowerCase()]; const start = m.index + m[1].length;
        if (!s || used.has(s)) continue;
        used.add(s); changed = true;
        frag.appendChild(document.createTextNode(text.slice(last, start)));
        const b = document.createElement("button"); b.type = "button"; b.className = "term"; b.dataset.term = s; b.textContent = word; frag.appendChild(b);
        last = start + word.length;
      }
      if (!changed) return;
      frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node);
    });
  }
  document.addEventListener("click", (e) => { const t = e.target.closest(".term"); if (t) { e.preventDefault(); openSheet(t.dataset.term); } });
  function openSheet(s) {
    const g = WORD[s]; if (!g) return; S.words[s] = true; save();
    closeSheet();
    const el = document.createElement("div"); el.className = "sheet-wrap"; el.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(g.term)}"><div class="grabber"></div>
      <div class="between"><span class="tag">${esc(g.cat)}</span><button class="small" id="shclose">Done</button></div><h2>${esc(g.term)}</h2>
      <p>${esc(g.kid)}</p><div class="note gray"><b class="k">Exam definition</b><span>${esc(g.exam)}</span></div>
      <a class="btn" href="#word/${s}" style="width:100%">Open in Dictionary</a></div>`;
    document.body.appendChild(el);
    el.onclick = (e) => { if (e.target === el) closeSheet(); }; $("#shclose").onclick = closeSheet;
  }
  /* full-screen diagram viewer: tap a diagram to enlarge, + / − to zoom, scroll to pan */
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".fig"); if (!f || e.target.closest(".zoom-wrap")) return;
    const svg = f.querySelector("svg"); if (!svg) return;
    const cap = f.querySelector("figcaption");
    const steps = [100, 160, 230, 320]; let z = window.innerWidth < 700 ? 1 : 0;
    const el = document.createElement("div"); el.className = "zoom-wrap"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Diagram");
    el.innerHTML = `<div class="zoom-bar"><div class="flex"><button class="small" id="zout" aria-label="Zoom out">−</button><button class="small" id="zin" aria-label="Zoom in">+</button></div><span class="caption">Drag to move</span><button class="small" id="zdone">Done</button></div>
      <div class="zoom-body">${svg.outerHTML}</div>${cap ? `<p class="zoom-cap">${esc(cap.textContent)}</p>` : ""}`;
    document.body.appendChild(el); document.body.style.overflow = "hidden";
    const set = () => el.style.setProperty("--zw", steps[z] + "%");
    set();
    $("#zin").onclick = () => { z = Math.min(steps.length - 1, z + 1); set(); };
    $("#zout").onclick = () => { z = Math.max(0, z - 1); set(); };
    const close = () => { el.remove(); document.body.style.overflow = ""; };
    $("#zdone").onclick = close;
    document.addEventListener("keydown", function k(ev) { if (ev.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
  });
  function closeSheet() { const x = $(".sheet-wrap"); if (x) x.remove(); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  /* ============ speech ============ */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  function micButton() { return SR ? `<button type="button" class="small mic" id="micBtn"><span class="dot"></span><span id="micTxt">Speak answer</span></button>` : ""; }
  function wireMic(box) {
    const btn = $("#micBtn"); if (!btn || !SR) return;
    btn.onclick = () => {
      if (rec) { rec.stop(); return; }
      rec = new SR(); rec.continuous = true; rec.interimResults = true; rec.lang = "en-US";
      const base = box.value ? box.value.replace(/\s*$/, " ") : "";
      let finals = "";
      rec.onresult = (e) => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) finals += t + " "; else interim += t; } box.value = base + finals + interim; box.dispatchEvent(new Event("input")); };
      rec.onend = () => { rec = null; btn.classList.remove("live"); $("#micTxt") && ($("#micTxt").textContent = "Speak answer"); };
      rec.onerror = (e) => { if (e.error === "not-allowed") toast("Microphone blocked — you can still type."); };
      try { rec.start(); btn.classList.add("live"); $("#micTxt").textContent = "Stop"; } catch (e) { rec = null; }
    };
  }
  function speak(text) { if (!("speechSynthesis" in window)) return toast("Read-aloud isn't available in this browser."); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 1; speechSynthesis.speak(u); }
  function stopAudio() { if (rec) { try { rec.stop(); } catch (e) {} } if ("speechSynthesis" in window) speechSynthesis.cancel(); }

  /* ============ scheduling ============ */
  function dueConcepts() { const now = Date.now(); return CONCEPTS.filter((c) => started(c.id) && cp(c.id).due <= now); }
  function cardState(id) { return S.cards[id] || { lvl: -1, due: 0, seen: 0 }; }
  function dueCards(scope) {
    const now = Date.now();
    const pool = CARDS.filter((k) => scope === "all" || started(k.c));
    const due = pool.filter((k) => { const s = cardState(k.id); return s.lvl >= 0 && s.due <= now; });
    const fresh = pool.filter((k) => cardState(k.id).lvl < 0);
    return { due, fresh, pool };
  }
  function nextConcept() {
    const day = todayPlan(); const planned = day ? day.tasks.filter((t) => t.type === "concepts").flatMap(taskConcepts) : [];
    const pn = planned.find((c) => !passed(c.id)); if (pn) return { c: pn, review: false };
    const d = dueConcepts(); if (d.length) return { c: d.sort((a, b) => cp(a.id).due - cp(b.id).due)[0], review: true };
    const n = CONCEPTS.find((c) => !passed(c.id)); return n ? { c: n, review: false } : null;
  }
  function readiness() {
    const n = CONCEPTS.length || 1;
    const conceptScore = CONCEPTS.reduce((a, c) => a + Math.min(100, cp(c.id).best) * (0.6 + 0.08 * Math.min(5, cp(c.id).level)), 0) / n / 100;
    const ex = Object.values(S.exams).map((arr) => Math.max(...arr.map((x) => x.score))).sort((a, b) => b - a).slice(0, 3);
    const examScore = ex.length ? ex.reduce((a, b) => a + b, 0) / (3 * 100) : 0;
    const cardScore = CARDS.length ? CARDS.filter((k) => cardState(k.id).lvl >= 2).length / CARDS.length : 0;
    const recent = Object.values(S.mcq).filter((m) => m.n);
    const mcqScore = recent.length ? recent.reduce((a, m) => a + m.ok / m.n, 0) / recent.length * Math.min(1, recent.length / 60) : 0;
    const total = Math.round(100 * (0.45 * Math.min(1, conceptScore) + 0.3 * examScore + 0.15 * cardScore + 0.1 * mcqScore));
    return { total, concept: Math.round(100 * Math.min(1, conceptScore)), exam: Math.round(100 * examScore), card: Math.round(100 * cardScore), mcq: Math.round(100 * mcqScore) };
  }
  function taskProgress(t) {
    const today = S.activity[dayKey()] || {};
    if (t.type === "concepts") { const cs = taskConcepts(t); const done = cs.filter((c) => passed(c.id)).length; return { done, of: cs.length, href: "#learn" }; }
    if (t.type === "exam") { const done = t.ids.filter((id) => (S.exams[id] || []).length).length; const nextId = t.ids.find((id) => !(S.exams[id] || []).length); return { done, of: t.ids.length, href: nextId ? "#exam/" + nextId : "#exams" }; }
    if (t.type === "cards") return { done: Math.min(t.n, today.cards || 0), of: t.n, href: "#review/cards" };
    if (t.type === "quiz") return { done: Math.min(t.n, today.mcq || 0), of: t.n, href: "#review/quiz" };
    if (t.type === "drill") return { done: Math.min(t.n, today.drill || 0), of: t.n, href: "#drill" };
    if (t.type === "skim") { const K = S.skimD || {}; const done = SKIM_ORDER.filter((id) => t.round === 2 ? K[id] === 2 : K[id] != null).length; return { done, of: SKIM_ORDER.length, href: "#skim" }; }
    if (t.type === "words") { const fs = GLOSSARY.filter((g) => g.first); const done = fs.filter((g) => S.words[slug(g.term)]).length; return { done, of: fs.length || 1, href: "#words/start" }; }
    if (t.type === "due") { const d = dueConcepts().length; return { done: d ? 0 : 1, of: 1, href: "#review/due", note: d ? d + " due" : "clear" }; }
    return { done: S.checks[t.key] ? 1 : 0, of: 1, check: true };
  }

  /* ============ router ============ */
  let flow = null;
  const TABS = { skim: "learn", drill: "exams", memorize: "review", tips: "today", today: "today", learn: "learn", c: "learn", words: "learn", word: "learn", draw: "learn", review: "review", exams: "exams", exam: "exams", progress: "progress", method: "today", plan: "today" };
  function route() {
    stopAudio(); clearInterval(timerId);
    const [head, a, b] = (location.hash || "#today").slice(1).split("/");
    const tab = TABS[head] || "today";
    $$("nav.tabbar a").forEach((x) => x.getAttribute("href") === "#" + tab ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"));
    if (head === "c" && BY[a]) startFlow(a, b);
    else if (head === "learn") viewLearn();
    else if (head === "words") viewWords(a);
    else if (head === "draw") a ? viewDraw(a) : viewGallery();
    else if (head === "word" && a) viewWord(a);
    else if (head === "review") viewReview(a || "home");
    else if (head === "exams") viewExams();
    else if (head === "drill") viewDrill(a);
    else if (head === "skim") viewSkim();
    else if (head === "exam" && a) viewExam(a, b);
    else if (head === "progress") viewProgress();
    else if (head === "method") viewMethod();
    else if (head === "memorize") viewMemorize();
    else if (head === "tips") viewTips();
    else if (head === "plan") viewPlan();
    else if (head === "math") a ? viewMathQ(a) : viewMath();
    else if (head === "cram") viewCram(a);
    else viewToday();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };

  /* ============ TODAY ============ */
  function todayPlan() { const k = dayKey(); return PLAN.find((d) => d.date === k) || (k < PLAN[0].date ? PLAN[0] : PLAN[PLAN.length - 1]); }
  PLAN.forEach((d) => { d.grind = d.grind || []; d.tasks.forEach((t, i) => { t.key = t.key || d.date + "-" + i; }); d.grind.forEach((t, i) => { t.key = t.key || d.date + "-g" + i; t.grindTask = true; }); });
  function taskConcepts(t) { return t.cids ? t.cids.map((id) => BY[id]).filter(Boolean) : CONCEPTS.filter((c) => (t.units || []).includes(c.u)); }
  const fmtMin = (m) => (m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60) + " min" : "") : m + " min");
  const dayMin = (list) => list.reduce((a, t) => a + (t.min || 0), 0);
  const leftMin = (list) => list.filter((t) => !taskDone(t)).reduce((a, t) => a + (t.min || 0), 0);
  function dayBlock(d, isToday, rerender) {
    const done = d.tasks.filter(taskDone).length, left = leftMin(d.tasks);
    return `<div class="group"><div class="between section-head"><span>${esc(d.label)}${isToday ? " · Today" : ""}</span><span>${done} of ${d.tasks.length} done</span></div>
      <div class="card day-head"><h3>${esc(d.title)}</h3><div class="flex" style="gap:8px"><span class="tag blue">Core ${fmtMin(dayMin(d.tasks))}</span>${d.grind.length ? `<span class="tag orange">Grind +${fmtMin(dayMin(d.grind))}</span>` : ""}${left && left < dayMin(d.tasks) ? `<span class="tag">${fmtMin(left)} left</span>` : ""}</div><p class="sub">${esc(d.why)}</p></div>
      <div class="list">${d.tasks.map(taskRow).join("")}</div>
      ${d.grind.length ? `<div class="section-head" style="padding-top:14px">Grind mode · extra, if you have energy</div><div class="list grind">${d.grind.map(taskRow).join("")}</div>` : ""}</div>`;
  }
  function taskDone(t) { const p = taskProgress(t); return p.done >= p.of || !!S.checks[t.key]; }
  function taskDest(t) {
    if (t.type === "concepts") { const cs = taskConcepts(t); const c = cs.find((x) => !passed(x.id)) || cs[0]; return c ? ["#c/" + c.id, "Lesson: " + c.title] : ["#learn", "Lessons"]; }
    if (t.type === "exam") { const id = t.ids.find((x) => !(S.exams[x] || []).length) || t.ids[0]; const e = EXAMS.find((x) => x.id === id); return ["#exam/" + id, e ? e.title : "Practice exams"]; }
    if (t.type === "cards") return ["#review/cards", "Flashcards"];
    if (t.type === "quiz") return ["#review/quiz", "Quick quiz"];
    if (t.type === "drill") return ["#drill", "Exam drill"];
    if (t.type === "skim") return ["#skim", "Speed skim"];
    if (t.type === "due") return ["#review/due", "Due reviews"];
    if (t.type === "words") return ["#words/start", "Dictionary: basic words"];
    return t.go || null;
  }
  function taskRow(t, i) {
    const p = taskProgress(t), done = taskDone(t), dest = taskDest(t);
    const prog = p.check ? "" : (p.note ? p.note : p.done + " of " + p.of);
    const sub = [t.time || "", t.min ? fmtMin(t.min) : "", prog].filter(Boolean).join(" · ");
    return `<div class="row task" role="button" tabindex="0" data-task="${esc(t.key)}">
      <button type="button" class="tick ${done ? "on" : ""}" data-tick="${esc(t.key)}" aria-label="${done ? "Mark not done" : "Mark done"}: ${esc(t.text)}">${done ? "✓" : ""}</button>
      <span class="main"><span class="title ${done ? "done" : ""}">${esc(t.text)}</span>${sub ? `<span class="detail">${esc(sub)}</span>` : ""}</span>${dest ? '<span class="chev">›</span>' : ""}</div>`;
  }
  const TASKS = Object.fromEntries(PLAN.flatMap((d) => d.tasks.concat(d.grind)).map((t) => [t.key, t]));
  function wireTasks(rerender) {
    $$("[data-tick]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); const t = TASKS[b.dataset.tick]; S.checks[t.key] = !taskDone(t); save(); rerender(); }));
    $$("[data-task]").forEach((r) => {
      const open = () => taskSheet(TASKS[r.dataset.task], rerender);
      r.onclick = open; r.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } };
    });
  }
  function taskSheet(t, rerender) {
    closeSheet(); const done = taskDone(t), dest = taskDest(t), ext = dest && /^https?:/.test(dest[0]);
    const el = document.createElement("div"); el.className = "sheet-wrap";
    el.innerHTML = `<div class="sheet" role="dialog" aria-label="Task"><div class="grabber"></div><h3>${esc(t.text)}</h3>
      ${dest ? `<a class="btn primary" id="tgo" href="${esc(dest[0])}" ${ext ? 'target="_blank" rel="noopener"' : ""} style="width:100%">Go to ${esc(dest[1])} ${ext ? "↗" : "›"}</a>` : `<p class="sub">This one happens outside the app. Tick it when it's done.</p>`}
      <button class="block" id="tdone">${done ? "Mark as not done" : "Mark as done ✓"}</button>
      <button class="block plain" id="tcancel">Cancel</button></div>`;
    document.body.appendChild(el);
    el.onclick = (e) => { if (e.target === el) closeSheet(); };
    $("#tcancel").onclick = closeSheet;
    $("#tgo") && ($("#tgo").onclick = () => setTimeout(closeSheet, 0));
    $("#tdone").onclick = () => { S.checks[t.key] = !done; save(); closeSheet(); rerender(); };
  }
  function viewToday() {
    const r = readiness(), day = todayPlan(), nx = nextConcept(), dc = dueCards("started");
    
    const skimLeft = day && day.tasks.some((t) => t.type === "skim") ? SKIM_ORDER.filter((id) => (S.skimD || {})[id] !== 2).length : 0;
    const next = skimLeft ? { href: "#skim", kicker: "Speed skim", title: skimLeft + " lessons to make solid", unit: null } : nx ? { href: "#c/" + nx.c.id, kicker: nx.review ? "Review" : "Next lesson", title: nx.c.title, unit: nx.c.u } : { href: "#exams", kicker: "Next", title: "Take a practice exam", unit: null };
    app.innerHTML = `
      <div class="stack" style="gap:2px"><p class="caption">${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p><h1 class="large-title">Today</h1></div>
      <div class="card hero today-hero">${ring(r.total, r.total >= TARGET ? "var(--green)" : "var(--blue)", "ready")}
        <div class="stack" style="gap:4px"><h2>${(() => { const h = Math.max(0, Math.round((window.EXAM_DATE - Date.now()) / HOUR)); return h > 48 ? daysLeft() + " days left" : h + " hours left"; })()}</h2><p class="sub">${esc(window.EXAM_WHERE || "Final exam")}</p><a class="btn primary" href="#cram" style="margin-top:6px">Cram sheet: the whole course ›</a><p class="sub">Goal: ${TARGET}/100</p></div></div>
      <a class="card next-card" href="${next.href}"><p class="eyebrow"${next.unit ? ` style="color:${UNIT_COLOR[next.unit]}"` : ""}>${esc(next.kicker)}</p><h2>${esc(next.title)}</h2><span class="btn primary" style="width:100%">Start</span></a>
      ${dayBlock(day, day.date === dayKey())}<p class="caption" style="padding:0 16px">Tap a task to go there or mark it done. Do the core first, in order.</p>
      ${masteryCard()}
      ${tipCard()}
      <div class="list">
        <a class="row" href="#memorize" style="text-decoration:none"><span class="icon" style="background:var(--red)">★</span><span class="main"><span class="title">Must memorize</span><span class="detail">Numbers, lists and traps, each with a trick</span></span><span class="chev">›</span></a>
        <a class="row" href="#exams" style="text-decoration:none"><span class="icon" style="background:var(--blue)">✓</span><span class="main"><span class="title">Mock finals and practice exams</span><span class="detail">Full exams with rubrics and plain-words answers</span></span><span class="chev">›</span></a>
        <a class="row" href="#math" style="text-decoration:none"><span class="icon" style="background:var(--green)">∑</span><span class="main"><span class="title">Math problems</span><span class="detail">Every calculation type, one step at a time</span></span><span class="chev">›</span></a>
        <a class="row" href="#plan" style="text-decoration:none"><span class="icon" style="background:var(--indigo)">▦</span><span class="main"><span class="title">Plan to exam day</span></span><span class="chev">›</span></a>
        <a class="row" href="#words/start" style="text-decoration:none"><span class="icon" style="background:var(--green)">Aa</span><span class="main"><span class="title">Dictionary</span></span><span class="chev">›</span></a>
        <a class="row" href="#draw" style="text-decoration:none"><span class="icon" style="background:var(--orange)">✎</span><span class="main"><span class="title">Diagrams</span></span><span class="chev">›</span></a>
        <a class="row" href="#method" style="text-decoration:none"><span class="icon" style="background:var(--teal)">✦</span><span class="main"><span class="title">How you'll learn</span></span><span class="chev">›</span></a>
        <a class="row" href="#tips" style="text-decoration:none"><span class="icon" style="background:var(--yellow);color:#000">💡</span><span class="main"><span class="title">Study tips that work</span></span><span class="chev">›</span></a>
      </div>`;
    wireTasks(viewToday);
    $("#nexttip") && ($("#nexttip").onclick = () => { S.tipIdx = ((S.tipIdx || 0) + 1) % TIPS.length; save(); viewToday(); });
  }
  function bestExam() { const all = Object.values(S.exams).flat(); return all.length ? Math.max(...all.map((x) => x.score)) : "—"; }
  function viewPlan() {
    const k = dayKey();
    app.innerHTML = `<div class="flex"><a href="#today" class="btn plain">‹ Today</a></div><h1 class="large-title">Plan to 95</h1>
      <p class="sub">About 2½–3 hours of core study a day, starting Friday. Grind blocks are extra. Lessons, flashcards, quizzes and exams tick themselves off as you do them. ${esc(window.BONUS || "")}</p>
      ${PLAN.map((d) => dayBlock(d, d.date === k)).join("")}`;
    wireTasks(viewPlan);
  }
  function viewMethod() {
    app.innerHTML = `<div class="flex"><a href="#today" class="btn plain">‹ Today</a></div><h1 class="large-title">How you'll learn</h1>
      <p class="sub">This isn't rereading notes. Every step is a study technique that research shows works. Here's what each one is and where it shows up in the app.</p>
      <div class="list">${METHOD.map((m) => `<div class="row" style="cursor:default;align-items:flex-start"><span class="main"><span class="title" style="font-weight:600">${esc(m.t)}</span><span>${esc(m.kid)}</span><span class="detail">In the app: ${esc(m.how)}</span><span class="caption">${esc(m.src)}</span></span></div>`).join("")}</div>
      <div class="card"><h3>How answers get graded</h3><p class="sub">Prof. Long's TFs grade with a rubric of required ideas. Each idea only counts if you give the reason ("because…"). So every expected answer here follows one formula:</p>
      <ol class="bul">${(window.ANSWER_STRUCTURE || []).map((x) => { const [h, ...rest] = x.split(":"); return `<li><b>${esc(h)}</b>:${esc(rest.join(":"))}</li>`; }).join("")}</ol>
      <p class="sub">Example: for hurricane spin, don't stop at "Coriolis". Say the low draws air in, moving air is deflected right in the Northern Hemisphere, so the flow around the low becomes counterclockwise. Coriolis sets the direction; it is not the energy source.</p></div>
      <div class="card"><h3>On exam day</h3><ul class="bul"><li>Spend 2 minutes scanning all four questions and labeling their parts.</li><li>About 11 minutes per question; keep the last few minutes to check.</li><li>Before each answer, check the question number and the verb: define, explain why, compare, or draw.</li><li>At the end: no part blank, nothing written on the wrong page.</li></ul></div>`;
  }

  /* ============ MEMORY: hooks, must-memorize, tips ============ */
  function memoryCard(m) {
    return `<div class="card memory"><p class="eyebrow" style="color:var(--red)">★ Remember it</p>
      <p class="read" style="font-weight:600">${esc(m.ten)}</p>
      <div class="mem-row"><span class="mem-k">Trick</span><span>${esc(m.hook)}</span></div>
      <div class="mem-row"><span class="mem-k">Picture it</span><span>${esc(m.picture)}</span></div>
      <div class="mem-row"><span class="mem-k">Connect it</span><span>${esc(m.link)}</span></div></div>`;
  }
  function tipCard() {
    if (!TIPS.length) return "";
    const t = TIPS[(S.tipIdx || 0) % TIPS.length];
    return `<div class="card tip"><div class="between"><p class="eyebrow" style="color:var(--orange)">💡 Study tip</p><button class="plain small" id="nexttip">Next tip</button></div>
      <h3>${esc(t.t)}</h3><p class="sub" style="color:var(--label)">${esc(t.tip)}</p><p class="caption">Why: ${esc(t.why)} (${esc(t.src)})</p></div>`;
  }
  let hideMem = true;
  function viewMemorize() {
    S.mem = S.mem || {};
    const all = MUSTKNOW.flatMap((g) => g.items); const known = all.filter((it) => S.mem[it.k]).length;
    app.innerHTML = `<div class="flex"><a href="#review" class="btn plain">‹ Review</a></div><h1 class="large-title">Must memorize</h1>
      <p class="sub">The facts the exam expects you to know cold. Say each answer out loud before you reveal it, then mark it.</p>
      <div class="card"><div class="between"><h3>${known} of ${all.length} known</h3><span class="caption">tap ✓ when you got it</span></div>${bar(pct(known, all.length || 1), "green")}
        <div class="seg"><button aria-pressed="${hideMem}" data-h="1">Test me</button><button aria-pressed="${!hideMem}" data-h="0">Show all</button></div></div>
      ${MUSTKNOW.map((g) => `<div class="group"><div class="section-head">${esc(g.group)}</div><div class="list">${g.items.map((it, i) => { const k = it.k, on = !!S.mem[k];
        return `<div class="row mk" style="align-items:flex-start;cursor:default"><button type="button" class="tick ${on ? "on" : ""}" data-mk="${esc(k)}" aria-label="${on ? "Mark not known" : "Mark known"}: ${esc(k)}">${on ? "✓" : ""}</button>
          <span class="main"><span class="title" style="font-weight:600">${esc(k)}</span>
          ${hideMem ? `<button type="button" class="plain small reveal-btn" data-rv="${esc(g.group)}|${i}">Show answer</button><span class="ans hidden" data-ans="${esc(g.group)}|${i}"><span>${esc(it.v)}</span><span class="detail" style="color:var(--blue)">Trick: ${esc(it.trick)}</span></span>`
                    : `<span>${esc(it.v)}</span><span class="detail" style="color:var(--blue)">Trick: ${esc(it.trick)}</span>`}</span></div>`; }).join("")}</div></div>`).join("")}`;
    $$("[data-h]").forEach((b) => (b.onclick = () => { hideMem = b.dataset.h === "1"; viewMemorize(); }));
    $$("[data-rv]").forEach((b) => (b.onclick = () => { const a = $(`[data-ans="${CSS.escape(b.dataset.rv)}"]`); a.classList.remove("hidden"); a.style.display = "flex"; a.style.flexDirection = "column"; a.style.gap = "2px"; b.remove(); }));
    $$("[data-mk]").forEach((b) => (b.onclick = () => { S.mem[b.dataset.mk] = !S.mem[b.dataset.mk]; save(); const y = window.scrollY; viewMemorize(); window.scrollTo(0, y); }));
  }
  function viewTips() {
    app.innerHTML = `<div class="flex"><a href="#today" class="btn plain">‹ Today</a></div><h1 class="large-title">Study tips that work</h1>
      <p class="sub">Each one comes from memory research. The app already builds most of them in. These help you use them well.</p>
      ${TIPS.map((t) => `<div class="card"><h3>${esc(t.t)}</h3><p class="read" style="font-size:17px">${esc(t.tip)}</p><p class="caption">Why it works: ${esc(t.why)}</p><p class="caption">${esc(t.src)}</p></div>`).join("")}`;
  }

  /* ============ MASTERY (successive relearning) + ERROR LOG (deliberate practice) ============ */
  const STATE_NAMES = ["Not learned", "Needs repair", "Recalled once", "Mastered twice"];
  function conceptState(id) {
    const p = cp(id); if (!p.attempts) return 0;
    const ps = (p.passes || []).slice().sort((a, b) => a - b);
    if (ps.length >= 2 && ps[ps.length - 1] - ps[0] >= RELEARN_GAP) return 3;
    return ps.length ? 2 : 1;
  }
  function masteryCard() {
    const T = window.TOPICS || []; if (!T.length) return "";
    const rows = T.map((t) => { const st = t.ids.map(conceptState); const min = Math.min(...st); const next = t.ids.find((id) => conceptState(id) < 3);
      const seg = [0, 1, 2, 3].map((k) => st.filter((x) => x === k).length);
      return { t, min, next, seg }; });
    const done = rows.filter((r) => r.min === 3).length;
    return `<div class="card"><div class="between"><h3>Mastery · ${done} of ${T.length} topics</h3><span class="caption">mastered = right twice, 3 h apart</span></div>
      <div class="list" style="margin:0 -4px">${rows.map((r) => `<a class="row" href="${r.next ? "#c/" + r.next : "#learn"}" style="text-decoration:none;padding:10px 4px;min-height:48px"><span class="main"><span class="title" style="font-size:16px">${esc(r.t.name)}</span>
        <span class="mbar" aria-label="${esc(STATE_NAMES[r.min])}">${r.seg.map((n, k) => n ? `<i class="m${k}" style="flex:${n}"></i>` : "").join("")}</span></span><span class="tag ${["", "red", "orange", "green"][r.min] || ""}">${STATE_NAMES[r.min]}</span></a>`).join("")}</div>
      <div class="flex" style="gap:10px"><span class="legend"><i class="m0"></i>not learned</span><span class="legend"><i class="m1"></i>repair</span><span class="legend"><i class="m2"></i>once</span><span class="legend"><i class="m3"></i>twice</span></div></div>`;
  }
  const ERR_TYPES = [["knowledge", "Didn't know it"], ["why", "Missing the 'why'"], ["term", "Wrong term"], ["misread", "Misread question"], ["exec", "Ran out of time / skipped"]];
  function errorLog() {
    const E = S.errors || []; if (!E.length) return `<div class="group"><div class="section-head">Error log</div><div class="card"><p class="sub">After each practice exam, tag why every lost point was lost. They collect here so you know exactly what to repair.</p></div></div>`;
    const open = E.filter((x) => !x.fixed);
    const counts = ERR_TYPES.map(([k, label]) => [label, open.filter((x) => x.err.includes(k)).length]);
    return `<div class="group"><div class="section-head">Error log · ${open.length} to repair</div>
      <div class="card"><div class="flex" style="gap:6px">${counts.map(([l, n]) => `<span class="tag ${n ? "red" : ""}">${esc(l)}: ${n}</span>`).join("")}</div>
      <p class="caption">Biggest bucket first. "Missing the why" means re-do the Think tab; "Didn't know it" means re-learn the lesson.</p></div>
      <div class="list">${open.slice(0, 25).map((x) => `<div class="row" style="align-items:flex-start;cursor:default"><button type="button" class="tick" data-fix="${E.indexOf(x)}" aria-label="Mark fixed"></button><span class="main"><span class="title" style="font-size:15.5px">${esc(x.exam)} · ${esc(x.part)} · −${x.lost}</span><span class="detail">${esc(x.prompt)}…</span>${x.err.length ? `<span class="detail" style="color:var(--red)">${x.err.map((k) => (ERR_TYPES.find((z) => z[0] === k) || [k, k])[1]).join(" · ")}</span>` : ""}</span></div>`).join("")}</div>
      <p class="caption" style="padding:6px 16px">Tick an error once you can re-explain that part correctly from memory.</p></div>`;
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-fix]"); if (!b) return; const x = S.errors[+b.dataset.fix]; if (x) { x.fixed = true; save(); if (/^#progress/.test(location.hash)) route(); } });

  /* ============ LEARN list ============ */
  function viewLearn() {
    const learned = CONCEPTS.filter((c) => passed(c.id)).length;
    app.innerHTML = `<h1 class="large-title">Learn</h1>${learnSeg("lessons")}
      <div class="card"><div class="between"><h3>${learned} of ${CONCEPTS.length} concepts passed</h3><span class="caption">pass = ${PASS}+</span></div>${bar(pct(learned, CONCEPTS.length), "green")}</div>
      ${UNITS.map(([u, name], ui) => { const cs = CONCEPTS.filter((c) => c.u === u); const done = cs.filter((c) => passed(c.id)).length;
        return (ui === 0 || PART_LABEL(UNITS[ui - 1][0]) !== PART_LABEL(u) ? `<h2 style="margin:22px 4px 0">${PART_LABEL(u)}</h2>` : "") + `<div class="group"><div class="between section-head"><span>Unit ${u} · ${esc(name)}</span><span>${done}/${cs.length}</span></div><div class="list">${cs.map((c) => {
          const p = cp(c.id); const due = started(c.id) && p.due <= Date.now();
          return `<a class="row" href="#c/${c.id}" style="text-decoration:none"><span class="icon" style="background:${UNIT_COLOR[u]}">${passed(c.id) ? "✓" : u}</span><span class="main"><span class="title">${esc(c.title)}</span><span class="detail">${!started(c.id) ? "Not started" : "Best " + p.best + " · level " + p.level + "/5" + (due ? " · review due" : "")}</span></span>${due ? '<span class="tag orange">due</span>' : scoreTag(started(c.id) ? p.best : null)}<span class="chev">›</span></a>`; }).join("")}</div></div>`; }).join("")}`;
  }

  function learnSeg(on) { return `<div class="seg"><button aria-pressed="${on === "lessons"}" onclick="location.hash='#learn'">Lessons</button><button aria-pressed="${on === "words"}" onclick="location.hash='#words'">Dictionary</button><button aria-pressed="${on === "draw"}" onclick="location.hash='#draw'">Diagrams</button></div>`; }

  /* ============ DICTIONARY ============ */
  let wordQuery = "";
  function wordRow(g) {
    const s = slug(g.term);
    return `<a class="row" href="#word/${s}" style="text-decoration:none"><span class="main"><span class="title">${esc(g.term)}${S.words[s] ? ' <span class="tag green">seen</span>' : ""}</span><span class="detail">${esc(g.kid.length > 90 ? g.kid.slice(0, 88) + "…" : g.kid)}</span></span><span class="chev">›</span></a>`;
  }
  function viewWords(mode) {
    const first = GLOSSARY.filter((g) => g.first);
    const seenFirst = first.filter((g) => S.words[slug(g.term)]).length;
    app.innerHTML = `<h1 class="large-title">Learn</h1>${learnSeg("words")}
      <input id="wq" type="search" placeholder="Search ${GLOSSARY.length} words: hemisphere, Hadley, albedo…" value="${esc(wordQuery)}" aria-label="Search the dictionary" style="font:inherit;font-size:17px;padding:11px 14px;border-radius:12px;border:0;background:var(--fill2);color:var(--label);width:100%">
      <div id="wres"></div>`;
    const box = $("#wq"), res = $("#wres");
    function draw() {
      const q = wordQuery.trim().toLowerCase();
      if (q) {
        const hits = GLOSSARY.filter((g) => [g.term].concat(g.aka || []).some((n) => n.toLowerCase().includes(q)) || g.kid.toLowerCase().includes(q));
        res.innerHTML = hits.length ? `<div class="list">${hits.map(wordRow).join("")}</div>` : `<div class="card"><p class="sub">No word matches "${esc(wordQuery)}".</p></div>`;
        return;
      }
      res.innerHTML = `<div class="card ${mode === "start" ? "hero" : ""}"><div class="between"><h3>Start here: the basic words</h3><span class="tag ${seenFirst === first.length ? "green" : "blue"}">${seenFirst}/${first.length}</span></div>
          <p class="sub">Learn these ${first.length} first. Everything else in the course is built from them.</p>${bar(pct(seenFirst, first.length || 1), "green")}</div>
        <div class="list">${first.map(wordRow).join("")}</div>
        ${CATS.map((cat) => { const gs = GLOSSARY.filter((g) => g.cat === cat && !g.first); return gs.length ? `<div class="group"><div class="section-head">${esc(cat)} · ${gs.length}</div><div class="list">${gs.map(wordRow).join("")}</div></div>` : ""; }).join("")}`;
    }
    box.oninput = () => { wordQuery = box.value; draw(); };
    draw();
  }
  function viewWord(s) {
    const g = WORD[s]; if (!g) return go("#words");
    S.words[s] = true; save();
    const rel = (g.related || []).map((id) => BY[id]).filter(Boolean);
    const same = GLOSSARY.filter((x) => x.cat === g.cat && x !== g).slice(0, 8);
    app.innerHTML = `<div class="flex"><a href="#words" class="btn plain">‹ Dictionary</a></div>
      <div class="stack" style="gap:6px"><span class="tag">${esc(g.cat)}</span><h1 class="large-title">${esc(g.term)}</h1>${g.aka && g.aka.length ? `<p class="caption">Also: ${g.aka.map(esc).join(" · ")}</p>` : ""}</div>
      <div class="card hero" id="wbody"><p style="font-size:19px;line-height:1.45">${esc(g.kid)}</p>
        <div class="note blue"><b class="k">Exam definition</b><span>${esc(g.exam)}</span></div>
        <div class="note gray"><b class="k">Example from class</b><span>${esc(g.example)}</span></div>
        <div class="note orange"><b class="k">Remember it</b><span>${esc(g.remember)}</span></div>
        <div class="flex"><button class="small" id="say">▶ Say it</button></div></div>
      ${rel.length ? `<div class="group"><div class="section-head">Lessons that use this word</div><div class="list">${rel.map((c) => `<a class="row" href="#c/${c.id}" style="text-decoration:none"><span class="icon" style="background:${UNIT_COLOR[c.u]}">${c.u}</span><span class="main"><span class="title">${esc(c.title)}</span></span><span class="chev">›</span></a>`).join("")}</div></div>` : ""}
      ${same.length ? `<div class="group"><div class="section-head">More ${esc(g.cat)} words</div><div class="list">${same.map(wordRow).join("")}</div></div>` : ""}`;
    $("#say").onclick = () => speak(g.term + ". " + g.kid);
    linkTerms($("#wbody"), s);
  }

  /* ============ DIAGRAMS + DRAW FROM MEMORY ============ */
  function viewGallery() {
    const ids = CONCEPTS.map((c) => c.id).filter((id) => DIAGRAMS[id]);
    const seen = new Set(); const uniq = ids.filter((id) => { const k = DIAGRAMS[id].svg; if (seen.has(k)) return false; seen.add(k); return true; });
    app.innerHTML = `<h1 class="large-title">Learn</h1>${learnSeg("draw")}
      <p class="sub">Every drawing from the course, redrawn. Look at one, then tap <b>Draw from memory</b>: sketch it yourself with your finger or mouse, then reveal the real one and compare. On the exam, a sketch often earns points.</p>
      ${UNITS.map(([u, name]) => { const us = uniq.filter((id) => BY[id].u === u); return us.length ? `<div class="group"><div class="section-head">Unit ${u} · ${esc(name)}</div><div class="stack">${us.map((id) => `<div class="card"><div class="between"><h3>${esc(BY[id].title)}</h3>${(S.draws || {})[id] ? `<span class="tag green">drawn ×${S.draws[id]}</span>` : ""}</div><figure class="fig">${DIAGRAMS[id].svg}<figcaption>${esc(DIAGRAMS[id].cap)}</figcaption></figure><div class="grid2"><a class="btn primary" href="#draw/${id}">✎ Draw from memory</a><a class="btn" href="#c/${id}/learn">Open lesson</a></div></div>`).join("")}</div></div>` : ""; }).join("")}`;
  }
  function viewDraw(id) {
    const d = DIAGRAMS[id], c = BY[id]; if (!d || !c) return go("#draw");
    app.innerHTML = `<div class="flex" style="justify-content:space-between"><a href="#draw" class="btn plain">‹ Diagrams</a><a href="#c/${id}/learn" class="btn plain">Lesson ›</a></div>
      <h1 class="large-title" style="font-size:28px">Draw: ${esc(c.title)}</h1>
      <p class="sub">Draw it from memory with labels and arrows. Don't peek. Then tap <b>Compare</b>.</p>
      <div class="card" style="padding:10px"><canvas id="pad" style="width:100%;height:380px;touch-action:none;border-radius:10px;background:var(--bg3);display:block" aria-label="Drawing area"></canvas>
        <div class="flex" style="justify-content:space-between"><div class="flex" id="pens">
          <button class="small" data-pen="--label" aria-pressed="true">Pen</button><button class="small" data-pen="--red" style="color:var(--red)">Warm</button><button class="small" data-pen="--blue" style="color:var(--blue)">Cold</button><button class="small" data-pen="erase">Eraser</button></div>
          <div class="flex"><button class="small" id="undo">Undo</button><button class="small danger" id="clear">Clear</button></div></div></div>
      <button class="primary block" id="cmp">Compare with the real one</button>
      <div id="ref" class="hidden stack"><figure class="fig">${d.svg}<figcaption>${esc(d.cap)}</figcaption></figure>
        <div class="card"><h3>Check your drawing</h3><p class="sub">Did you include the arrows, the labels, and the direction things move? Missing pieces are what to redraw.</p>
        <div class="grid2"><button id="again">Redraw</button><a class="btn" href="#c/${id}/learn">Re-read lesson</a></div></div></div>`;
    const cv = $("#pad"), ctx = cv.getContext("2d"); let strokes = [], cur = null, pen = "--label";
    const color = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "#000";
    function size() { const r = cv.getBoundingClientRect(), k = window.devicePixelRatio || 1; cv.width = r.width * k; cv.height = r.height * k; ctx.setTransform(k, 0, 0, k, 0, 0); redraw(); }
    function redraw() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const st of strokes) { ctx.globalCompositeOperation = st.pen === "erase" ? "destination-out" : "source-over"; ctx.strokeStyle = st.pen === "erase" ? "#000" : color(st.pen); ctx.lineWidth = st.pen === "erase" ? 22 : 3; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); st.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (st.pts.length === 1) ctx.lineTo(st.pts[0][0] + 0.1, st.pts[0][1]); ctx.stroke(); }
      ctx.globalCompositeOperation = "source-over";
    }
    const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); cur = { pen, pts: [pt(e)] }; strokes.push(cur); redraw(); };
    cv.onpointermove = (e) => { if (!cur) return; cur.pts.push(pt(e)); redraw(); };
    cv.onpointerup = cv.onpointercancel = () => { cur = null; };
    $$("[data-pen]").forEach((b) => (b.onclick = () => { pen = b.dataset.pen; $$("[data-pen]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }));
    $("#undo").onclick = () => { strokes.pop(); redraw(); };
    $("#clear").onclick = () => { strokes = []; redraw(); };
    $("#cmp").onclick = () => { $("#ref").classList.remove("hidden"); $("#cmp").classList.add("hidden"); S.draws = S.draws || {}; S.draws[id] = (S.draws[id] || 0) + 1; if (id === "hadley" && S.draws[id] >= 3) S.checks["sun-draw"] = true; bump("draws"); save(); $("#ref").scrollIntoView({ behavior: "smooth" }); };
    $("#again").onclick = () => { strokes = []; redraw(); $("#ref").classList.add("hidden"); $("#cmp").classList.remove("hidden"); window.scrollTo(0, 0); };
    size(); window.addEventListener("resize", size, { once: true });
  }

  /* ============ CONCEPT FLOW ============ */
  const STEPS = ["guess", "learn", "explain", "grade", "grill", "mix", "done"];
  function startFlow(id, step) {
    const review = started(id) && !step;
    flow = { id, step: step && STEPS.includes(step) ? step : review ? "explain" : PRETEST[id] ? "guess" : "learn", review, answer: "", conf: 3, result: null, gi: 0, mix: null, mi: 0 };
    renderFlow();
  }
  function setStep(s) { flow.step = s; stopAudio(); renderFlow(); window.scrollTo(0, 0); }
  const STEP_NAME = { guess: "Guess", learn: "Learn", explain: "Explain it back", grade: "Your grade", grill: "Grill", mix: "Mixed review", done: "Done" };
  function flowHead(c) {
    const k = STEPS.indexOf(flow.step);
    return `<div class="flex" style="justify-content:space-between"><a href="#learn" class="btn plain">‹ Lessons</a><span class="caption">Step ${k + 1} of ${STEPS.length} · ${STEP_NAME[flow.step]}</span></div>
      <div class="stack" style="gap:6px"><p class="eyebrow" style="color:${UNIT_COLOR[c.u]}">Unit ${c.u} · ${esc(UNIT_NAME[c.u] || "")}</p><h1 class="large-title title2">${esc(c.title)}</h1></div>
      <div class="steps" aria-hidden="true">${STEPS.map((_, i) => `<i class="${i <= k ? "on" : ""}"></i>`).join("")}</div>`;
  }
  function renderFlow() {
    const c = BY[flow.id]; const s = flow.step;
    if (s === "guess") return flowGuess(c);
    if (s === "learn") return flowLearn(c);
    if (s === "explain") return flowExplain(c);
    if (s === "grade") return flowGrade(c);
    if (s === "grill") return flowGrill(c);
    if (s === "mix") return flowMix(c);
    return flowDone(c);
  }
  function flowGuess(c) {
    const p = PRETEST[c.id];
    app.innerHTML = `${flowHead(c)}<div class="card"><h2>${esc(p.q)}</h2><p class="sub">You haven't learned this yet, so just guess. Guessing first helps you remember the real answer better.</p>
      <div class="stack">${p.o.map((o, i) => `<button class="choice" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="why"></div></div>
      <button class="block plain" id="skip">Skip guessing</button>`;
    $$(".choice").forEach((b) => (b.onclick = () => {
      $$(".choice").forEach((x) => { x.disabled = true; if (+x.dataset.i === p.a) x.classList.add("right"); });
      if (+b.dataset.i !== p.a) b.classList.add("wrong");
      $("#why").innerHTML = `<div class="note ${+b.dataset.i === p.a ? "green" : "orange"}"><b class="k">${+b.dataset.i === p.a ? "Nice guess" : "Good guess — here's the twist"}</b><span>${esc(p.why)}</span></div><button class="primary block" id="go">Learn it</button>`;
      $("#go").onclick = () => setStep("learn"); linkTerms($("#why"));
    }));
    $("#skip").onclick = () => setStep("learn");
  }
  let learnTab = "easy", learnIdx = 0, showAll = false, thinkIdx = 0, thinkShown = false;
  const EASY = window.EASY || {};
  /* The easy card: one big idea, the picture, a 9-year-old story, a memory trick, the trap, and the exam bullets. */
  function easyCard(c, withFig) {
    const z = EASY[c.id], d = DIAGRAMS[c.id]; if (!z) return "";
    return `<p class="read big" style="font-weight:700">${esc(z.big)}</p>
      ${withFig && d ? `<figure class="fig">${d.svg}<figcaption>${esc(d.cap)}</figcaption></figure>` : ""}
      <p class="caption" style="margin-top:12px">The story</p><ol class="bul read">${z.story.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
      <div class="note"><b class="k">Remember it</b><span>${esc(z.memory)}</span></div>
      <div class="note orange"><b class="k">Don't fall for this</b><span>${esc(z.trap)}</span></div>
      <div class="note green"><b class="k">Write this on the exam</b><span><ul class="bul" style="margin:4px 0 0">${z.exam.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></span></div>`;
  }
  function flowLearn(c) {
    const d = DIAGRAMS[c.id], th = THINK[c.id];
    if (flow.lastLearn !== c.id) { flow.lastLearn = c.id; learnTab = "easy"; learnIdx = 0; thinkIdx = 0; thinkShown = false; showAll = false; }
    const n = c.teach.length;
    let body = "";
    const easyOn = learnTab === "easy" && EASY[c.id];
    if (learnTab === "easy" && !EASY[c.id]) learnTab = "simple";
    if (easyOn) {
      body = easyCard(c, true) + `<button class="tinted block" id="toThink" style="margin-top:12px">Now think it through, one question at a time ›</button>`;
    } else if (learnTab === "simple") {
      body = showAll
        ? `<ol class="bul read">${c.teach.map((t) => `<li>${t}</li>`).join("")}</ol><button class="plain" id="one">Show one idea at a time</button>`
        : `<p class="caption">Idea ${learnIdx + 1} of ${n}</p><p class="read big">${c.teach[learnIdx]}</p>
           <div class="dots" aria-hidden="true">${c.teach.map((_, i) => `<i class="${i === learnIdx ? "on" : ""}"></i>`).join("")}</div>
           <div class="grid2"><button id="prev" ${learnIdx === 0 ? "disabled" : ""}>Back</button><button class="tinted" id="next">${learnIdx < n - 1 ? "Next idea" : "Think it through ›"}</button></div>
           <button class="plain" id="all">Show all ${n} ideas</button>`;
    } else if (learnTab === "think") {
      if (!th) body = `<p class="sub">Coming soon.</p>`;
      else if (thinkIdx < th.steps.length) {
        const st = th.steps[thinkIdx];
        body = `${thinkIdx === 0 ? `<p class="caption">Start by asking yourself</p><p class="read">${esc(th.start)}</p><hr class="sep">` : ""}
          <p class="caption">Question ${thinkIdx + 1} of ${th.steps.length}</p><p class="read big"><b>${esc(st.q)}</b></p>
          ${thinkShown ? `<p class="read reveal">${esc(st.a)}</p><button class="tinted block" id="tnext">${thinkIdx < th.steps.length - 1 ? "Next question" : "See the whole chain"}</button>`
                       : `<p class="sub">Think of your answer first. Then check.</p><button class="tinted block" id="tshow">Show answer</button>`}
          ${thinkIdx > 0 ? `<button class="plain" id="tback">Back</button>` : ""}`;
      } else {
        body = `<p class="caption">The whole because-chain</p><p class="read">${esc(th.chain)}</p>
          <div class="note orange"><b class="k">Watch out</b><span>${esc(th.trap)}</span></div>
          <div class="note gray"><b class="k">Before you finish writing</b><span>${esc(th.check)}</span></div>
          <button class="plain" id="trestart">Go through the questions again</button>`;
      }
    } else {
      body = `<p class="caption">This answer earns full points</p><p class="read model">${esc(c.model)}</p><hr class="sep">
        <p class="caption">What the grader checks for</p><ul class="checks">${c.must.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>`;
    }
    const words = GLOSSARY.filter((g) => (g.related || []).includes(c.id));
    app.innerHTML = `${flowHead(c)}
      <div class="seg" role="group" aria-label="Lesson view">${EASY[c.id] ? `<button aria-pressed="${learnTab === "easy"}" data-t="easy">Easy</button>` : ""}<button aria-pressed="${learnTab === "simple"}" data-t="simple">Simple</button><button aria-pressed="${learnTab === "think"}" data-t="think">Think</button><button aria-pressed="${learnTab === "exam"}" data-t="exam">Exam</button></div>
      <div class="card lesson" id="lesson">${body}</div>
      ${!easyOn && MEMORY[c.id] ? memoryCard(MEMORY[c.id]) : ""}
      ${!easyOn && d ? `<figure class="fig">${d.svg}<figcaption>${esc(d.cap)}</figcaption></figure>` : ""}
      <div class="list">
        <button class="row" id="read"><span class="icon" style="background:var(--blue)">▶</span><span class="main"><span class="title">Read it to me</span></span></button>
        ${d ? `<a class="row" href="#draw/${c.id}" style="text-decoration:none"><span class="icon" style="background:var(--orange)">✎</span><span class="main"><span class="title">Draw it from memory</span></span><span class="chev">›</span></a>` : ""}
        ${words.length ? `<details class="row-details"><summary class="row"><span class="icon" style="background:var(--green)">Aa</span><span class="main"><span class="title">Words in this lesson</span><span class="detail">${words.length} terms, tap any</span></span><span class="chev">›</span></summary><div class="flex" style="gap:8px;padding:4px 16px 16px">${words.map((g) => `<button type="button" class="term chip" data-term="${slug(g.term)}">${esc(g.term)}</button>`).join("")}</div></details>` : ""}
      </div>
      <button class="primary block" id="ready">I'm ready — test me</button>
      <p class="caption center">You'll explain it from memory, like on the exam.</p>`;
    $$(".seg button").forEach((b) => (b.onclick = () => { learnTab = b.dataset.t; flowLearn(c); }));
    $("#toThink") && ($("#toThink").onclick = () => { learnTab = "think"; thinkIdx = 0; thinkShown = false; flowLearn(c); window.scrollTo(0, 0); });
    const re = () => flowLearn(c);
    $("#next") && ($("#next").onclick = () => { if (learnIdx < n - 1) { learnIdx++; re(); } else { learnTab = "think"; re(); } });
    $("#prev") && ($("#prev").onclick = () => { learnIdx = Math.max(0, learnIdx - 1); re(); });
    $("#all") && ($("#all").onclick = () => { showAll = true; re(); });
    $("#one") && ($("#one").onclick = () => { showAll = false; re(); });
    $("#tshow") && ($("#tshow").onclick = () => { thinkShown = true; re(); });
    $("#tnext") && ($("#tnext").onclick = () => { thinkIdx++; thinkShown = false; re(); });
    $("#tback") && ($("#tback").onclick = () => { thinkIdx--; thinkShown = true; re(); });
    $("#trestart") && ($("#trestart").onclick = () => { thinkIdx = 0; thinkShown = false; re(); });
    $("#read").onclick = () => speak(c.title + ". " + (learnTab === "easy" && EASY[c.id] ? [EASY[c.id].big, ...EASY[c.id].story, ...EASY[c.id].exam].join(" ") : learnTab === "simple" ? c.teach.map(strip).join(" ") : learnTab === "think" && th ? th.steps.map((x) => x.q + " " + x.a).join(" ") : c.model));
    linkTerms($("#lesson"));
    $("#ready").onclick = () => { learnTab = "easy"; setStep("explain"); };
  }
  function flowExplain(c) {
    app.innerHTML = `${flowHead(c)}<div class="card"><h2>${esc(c.ask)}</h2>
      <p class="sub">Write it like the exam, from memory: claim, then "because…" steps, then an example.</p>
      <label class="caption" for="ans">Your answer</label><textarea id="ans" placeholder="Type, or tap Speak answer and talk it through…">${esc(flow.answer)}</textarea>
      <div class="flex">${micButton()}</div>
      <div class="stack" style="gap:6px"><label class="caption" for="conf">How sure are you? <b id="confv">${["", "Guessing", "Unsure", "Kind of", "Pretty sure", "Certain"][flow.conf]}</b></label><input id="conf" type="range" min="1" max="5" value="${flow.conf}" style="accent-color:var(--blue)"></div></div>
      <button class="primary block" id="grade">Grade my answer</button>
      ${flow.review ? `<button class="block" id="peek">Peek at the lesson</button>` : ""}
      <button class="block plain" id="idk">I don't know yet — show me</button>`;
    const box = $("#ans"); box.oninput = () => (flow.answer = box.value); wireMic(box);
    $("#conf").oninput = (e) => { flow.conf = +e.target.value; $("#confv").textContent = ["", "Guessing", "Unsure", "Kind of", "Pretty sure", "Certain"][flow.conf]; };
    $("#grade").onclick = () => { if (!box.value.trim()) return toast("Write or say something first — even a rough guess."); flow.answer = box.value.trim(); gradeConcept(c); };
    $("#idk").onclick = () => { flow.answer = ""; finishConcept(c, { hits: [], partial: [], misses: c.must.map((_, i) => ({ n: i + 1, hint: "" })), feedback: "No problem. Read the model answer slowly, then hit Try again and explain it in your own words.", wording: "", by: "skip" }); };
    if (flow.review) $("#peek").onclick = () => setStep("learn");
  }
  async function gradeConcept(c) {
    const th = THINK[c.id];
    selfCheck(c.must.map((m, i) => { const st = th && th.steps.find((s) => s.rubric === i + 1); return { text: m, kw: stems(m), hint: st ? st.a : "" }; }), flow.answer, (ticks) => finishConcept(c, { hits: ticks.map((t, i) => (t === 2 ? i + 1 : 0)).filter(Boolean), partial: ticks.map((t, i) => (t === 1 ? i + 1 : 0)).filter(Boolean), misses: ticks.map((t, i) => (t === 0 ? { n: i + 1, hint: "" } : null)).filter(Boolean), feedback: "", wording: "", by: "self" }));
  }
  function selfCheck(items, answer, done) {
    app.insertAdjacentHTML("beforeend", `<div class="card" id="sc"><h2>Check your answer</h2><p class="sub">For each idea: did you state it <b>with its reason</b>? Blue "found" marks are keyword matches — confirm them honestly.</p>
      <details class="disc"><summary>Show my answer while I check</summary><p class="answer-box" style="margin-top:6px">${esc(answer)}</p></details>
      ${items.map((it, i) => { const s = suggest(answer, it.kw); return `<div class="stack" style="gap:6px;padding:8px 0;border-top:.5px solid var(--sep)"><span>${esc(it.text)} ${s ? '<span class="tag blue">found</span>' : ""}</span>${it.hint ? `<span class="caption">What earns it: ${esc(it.hint)}</span>` : ""}
        <div class="seg" data-i="${i}"><button data-v="2" aria-pressed="${s}">Yes</button><button data-v="1" aria-pressed="false">Partly</button><button data-v="0" aria-pressed="${!s}">No</button></div></div>`; }).join("")}
      <button class="primary block" id="scdone">See my score</button></div>`);
    $("#grade") && ($("#grade").disabled = true);
    $$("#sc .seg").forEach((g) => $$("button", g).forEach((b) => (b.onclick = () => { $$("button", g).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); })));
    $("#sc").scrollIntoView({ behavior: "smooth" });
    $("#scdone").onclick = () => done($$("#sc .seg").map((g) => +($("button[aria-pressed=true]", g) || { dataset: { v: 0 } }).dataset.v));
  }
  function finishConcept(c, r) {
    const n = c.must.length; r.score = Math.round((100 * ((r.hits || []).length + 0.5 * (r.partial || []).length)) / n);
    const p = cp(c.id), now = Date.now();
    p.attempts++; p.last = r.score; p.best = Math.max(p.best, r.score); p.lastAt = now;
    if (r.score >= PASS && r.by !== "skip") p.passes = (p.passes || []).concat(now).slice(-10);
    if (r.score >= PASS) { p.level = Math.min(5, p.level + 1); p.due = now + LADDER[p.level]; } else { p.level = Math.max(0, p.level - 1); p.due = now + LADDER[0]; }
    S.concepts[c.id] = p; bump("explains");
    S.log.unshift({ at: now, id: c.id, score: r.score, conf: flow.conf, by: r.by, answer: flow.answer }); S.log = S.log.slice(0, 500);
    save(); flow.result = r; setStep("grade");
  }
  function flowGrade(c) {
    const r = flow.result, ok = r.score >= PASS;
    const hit = new Set(r.hits || []), part = new Set(r.partial || []), hint = Object.fromEntries((r.misses || []).map((m) => [m.n, m.hint]));
    const overconf = flow.conf >= 4 && r.score < 70 && r.by !== "skip";
    app.innerHTML = `${flowHead(c)}<div class="card hero">
      <div class="hero-row">${ring(r.score, ok ? "var(--green)" : r.score >= 70 ? "var(--orange)" : "var(--red)", "score")}<div class="info"><h2>${ok ? "Passed. It'll come back later to make sure it stuck." : r.by === "skip" ? "Here's the answer — now try it yourself." : "Not yet. Fix the gaps and try again."}</h2>
      <p class="sub">${r.by === "ai" ? "Graded by Claude against the rubric." : r.by === "self" ? "Self-graded with the rubric." : ""} Pass = ${PASS}.</p></div></div>
      ${overconf ? `<div class="note orange"><b class="k">Confident miss</b><span>You felt sure but missed points. These are the mistakes you'll remember fixing best — read the model answer twice.</span></div>` : ""}
      ${r.feedback ? `<div class="note blue"><b class="k">Coach</b><span>${esc(r.feedback)}</span></div>` : ""}
      ${r.wording ? `<div class="note green"><b class="k">Say it like this</b><span>${esc(r.wording)}</span></div>` : ""}</div>
      <div class="group"><div class="section-head">Rubric</div><div class="list">${c.must.map((m, i) => { const k = i + 1, st = hit.has(k) ? "g" : part.has(k) ? "p" : "m";
        return `<div class="row" style="cursor:default;align-items:flex-start"><span class="icon" style="background:${st === "g" ? "var(--green)" : st === "p" ? "var(--orange)" : "var(--red)"}">${st === "g" ? "✓" : st === "p" ? "½" : "✗"}</span><span class="main"><span>${esc(m)}</span>${st !== "g" && hint[k] ? `<span class="detail">Hint: ${esc(hint[k])}</span>` : ""}</span></div>`; }).join("")}</div></div>
      ${THINK[c.id] ? `<div class="card"><h3>The thought process</h3><p class="sub">${esc(THINK[c.id].chain)}</p><details class="disc"><summary>Step by step</summary><ol class="bul" style="margin-top:8px">${THINK[c.id].steps.map((s) => `<li><b>${esc(s.q)}</b><br>${esc(s.a)}</li>`).join("")}</ol></details></div>` : ""}
      <div class="card"><details class="disc" ${ok ? "" : "open"}><summary>Exam-ready model answer</summary><p class="model" style="margin-top:8px">${esc(c.model)}</p></details>
      ${flow.answer ? `<details class="disc"><summary>What you wrote</summary><p class="answer-box" style="margin-top:8px">${esc(flow.answer)}</p></details>` : ""}</div>
      ${ok ? `<button class="primary block" id="next">Next: grill me on it</button><button class="block" id="again">Try again anyway</button>`
           : `<button class="primary block" id="again">Try again from memory</button><button class="block" id="relearn">Re-read the lesson</button><button class="block plain" id="next">Continue to the grill anyway</button>`}`;
    linkTerms(app);
    $("#again").onclick = () => { flow.answer = ""; setStep("explain"); };
    $("#next").onclick = () => setStep(GRILL[c.id] ? "grill" : "mix");
    $("#relearn") && ($("#relearn").onclick = () => setStep("learn"));
  }
  function flowGrill(c) {
    const items = GRILL[c.id] || []; const it = items[flow.gi];
    if (!it) return setStep("mix");
    app.innerHTML = `${flowHead(c)}<div class="card"><div class="between"><span class="caption">${flow.gi + 1} of ${items.length}</span></div>
      <h2>${esc(it.q)}</h2><p class="sub">Answer out loud or type it. Then reveal and be honest.</p>
      <textarea id="ga" style="min-height:110px" placeholder="Your answer…"></textarea><div class="flex">${micButton()}</div>
      <div id="rev"></div></div><button class="primary block" id="show">Reveal answer</button>`;
    wireMic($("#ga"));
    $("#show").onclick = () => {
      $("#show").remove();
      $("#rev").innerHTML = `<div class="note green"><b class="k">Full-credit answer</b><span>${esc(it.a)}</span></div><div class="grid3"><button class="small" data-r="0" style="color:var(--red)">Missed</button><button class="small" data-r="1" style="color:var(--orange)">Partly</button><button class="small" data-r="2" style="color:var(--green)">Nailed it</button></div>`;
      linkTerms($("#rev"));
      $$("[data-r]").forEach((b) => (b.onclick = () => { const p = cp(c.id); p.grill = (p.grill || []).concat(+b.dataset.r).slice(-12); if (+b.dataset.r === 0) p.due = Math.min(p.due || Infinity, Date.now() + LADDER[0]); S.concepts[c.id] = p; save(); flow.gi++; flowGrill(c); }));
    };
  }
  function flowMix(c) {
    if (!flow.mix) {
      const others = CONCEPTS.filter((x) => x.id !== c.id && started(x.id)).sort((a, b) => cp(a.id).best - cp(b.id).best).slice(0, 6).map((x) => x.id);
      flow.mix = shuffle(MCQ.filter((q) => others.includes(q.c))).slice(0, 3);
      flow.mi = 0;
    }
    const q = flow.mix[flow.mi];
    if (!q) return setStep("done");
    app.innerHTML = `${flowHead(c)}<div class="card"><div class="between"><span class="caption">${flow.mi + 1} of ${flow.mix.length}</span></div>
      <p class="caption">From: ${esc(BY[q.c].title)}</p><h2>${esc(q.q)}</h2><div class="stack">${q.o.map((o, i) => `<button class="choice" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="why"></div></div>`;
    wireChoices(q, () => { flow.mi++; flowMix(c); });
  }
  function wireChoices(q, next) {
    $$(".choice").forEach((b) => (b.onclick = () => {
      const ok = +b.dataset.i === q.a;
      $$(".choice").forEach((x) => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add("right"); }); if (!ok) b.classList.add("wrong");
      const m = S.mcq[q.id] || { n: 0, ok: 0 }; m.n++; if (ok) m.ok++; m.last = ok; S.mcq[q.id] = m; bump("mcq"); save();
      $("#why").innerHTML = `<div class="note ${ok ? "green" : "red"}"><b class="k">${ok ? "Correct" : "Not quite"}</b><span>${esc(q.why)}</span></div><button class="primary block" id="nq">Next</button>`;
      $("#nq").onclick = next;
    }));
  }
  function flowDone(c) {
    const p = cp(c.id), nx = nextConcept();
    app.innerHTML = `${flowHead(c)}<div class="card hero" style="align-items:center;text-align:center">${ring(p.best, p.best >= PASS ? "var(--green)" : "var(--orange)", "best")}<h2>${p.best >= PASS ? "Concept passed" : "Concept still needs work"}</h2>
      <p class="sub">${p.best >= PASS ? "It's scheduled to come back " + when(p.due) + " so you don't forget it." : "It will come back in 10 minutes. Try another concept and return."}</p></div>
      ${nx ? `<a class="btn primary" href="#c/${nx.c.id}" style="width:100%">${nx.review ? "Review" : "Next"}: ${esc(nx.c.title)}</a>` : ""}<a class="btn" href="#today" style="width:100%">Back to Today</a>`;
  }
  function when(t) { const ms = t - Date.now(); if (ms <= 0) return "now"; if (ms < HOUR) return "in " + Math.round(ms / MIN) + " min"; if (ms < DAY) return "in " + Math.round(ms / HOUR) + " hours"; return "in " + Math.round(ms / DAY) + " days"; }

  /* ============ REVIEW ============ */
  let cardScope = "started", cardQueue = [], cardIdx = 0, cardFlipped = false, quiz = null;
  function viewReview(mode) {
    if (mode === "cards") return reviewCards();
    if (mode === "quiz") return reviewQuiz();
    if (mode === "due") return reviewDue();
    const dc = dueCards("started"), dq = dueConcepts();
    app.innerHTML = `<h1 class="large-title">Review</h1><p class="sub">Spaced, mixed practice. Do a little every day; it beats one long session.</p>
      <div class="list">
        <a class="row" href="#review/due" style="text-decoration:none"><span class="icon" style="background:var(--red)">↺</span><span class="main"><span class="title">Explain-back reviews</span><span class="detail">${dq.length} concepts due to explain again</span></span>${dq.length ? `<span class="tag red">${dq.length}</span>` : ""}<span class="chev">›</span></a>
        <a class="row" href="#review/cards" style="text-decoration:none"><span class="icon" style="background:var(--orange)">▢</span><span class="main"><span class="title">Flashcards</span><span class="detail">${dc.due.length} due · ${dc.fresh.length} new · ${CARDS.length} total</span></span><span class="chev">›</span></a>
        <a class="row" href="#memorize" style="text-decoration:none"><span class="icon" style="background:var(--red)">★</span><span class="main"><span class="title">Must memorize</span><span class="detail">Self-test with the answers hidden</span></span><span class="chev">›</span></a>
        <a class="row" href="#review/quiz" style="text-decoration:none"><span class="icon" style="background:var(--indigo)">?</span><span class="main"><span class="title">Quick quiz</span><span class="detail">10 mixed questions · ${MCQ.length} in the bank</span></span><span class="chev">›</span></a>
      </div>
      <div class="note gray"><b class="k">Tip</b><span>Flashcards and quiz pull from concepts you've started. Switch to "All topics" inside to preview everything.</span></div>`;
  }
  function reviewDue() {
    const dq = dueConcepts();
    app.innerHTML = `<div class="flex"><a href="#review" class="btn plain">‹ Review</a></div><h1 class="large-title">Due to explain</h1>
      ${dq.length ? `<div class="list">${dq.map((c) => `<a class="row" href="#c/${c.id}/explain" style="text-decoration:none"><span class="icon" style="background:${UNIT_COLOR[c.u]}">${c.u}</span><span class="main"><span class="title">${esc(c.title)}</span><span class="detail">Last ${cp(c.id).last} · best ${cp(c.id).best}</span></span><span class="chev">›</span></a>`).join("")}</div>`
        : `<div class="card"><h3>All clear</h3><p class="sub">Nothing is due. Learn a new concept or take a practice exam.</p><a class="btn primary" href="#learn">Learn</a></div>`}`;
  }
  function buildCardQueue() {
    const { due, fresh } = dueCards(cardScope);
    cardQueue = shuffle(due).concat(shuffle(fresh).slice(0, 20)); cardIdx = 0; cardFlipped = false;
  }
  function reviewCards() {
    if (!cardQueue.length || cardIdx >= cardQueue.length) buildCardQueue();
    const k = cardQueue[cardIdx];
    const head = `<div class="flex"><a href="#review" class="btn plain">‹ Review</a></div><h1 class="large-title">Flashcards</h1>
      <div class="seg"><button aria-pressed="${cardScope === "started"}" data-s="started">What I've learned</button><button aria-pressed="${cardScope === "all"}" data-s="all">All topics</button></div>`;
    if (!k) { app.innerHTML = head + `<div class="card"><h3>Nothing due</h3><p class="sub">${cardScope === "started" ? "Start a concept in Learn, or switch to All topics." : "You're caught up. Come back later."}</p></div>`; wireScope(); return; }
    const s = cardState(k.id);
    app.innerHTML = head + `<p class="caption">${cardIdx + 1} of ${cardQueue.length} · ${esc(BY[k.c] ? BY[k.c].title : "")} · ${s.lvl < 0 ? "new" : "box " + (s.lvl + 1)}</p>
      <div class="card flash" id="fc" tabindex="0" role="button" aria-label="Flip card"><p class="q">${esc(k.f)}</p>${cardFlipped ? `<hr style="border:0;border-top:.5px solid var(--sep);width:100%"><p>${esc(k.b)}</p>` : `<p class="caption">Say the answer out loud, then tap to flip</p>`}</div>
      ${cardFlipped ? `<div class="rate"><button data-g="0"><span style="color:var(--red)">Again</span><small>10m</small></button><button data-g="1"><span style="color:var(--orange)">Hard</span><small>same</small></button><button data-g="2"><span style="color:var(--green)">Good</span><small>${short(LADDER[Math.min(5, s.lvl + 1)])}</small></button><button data-g="3"><span style="color:var(--blue)">Easy</span><small>${short(LADDER[Math.min(5, s.lvl + 2)])}</small></button></div>` : ""}`;
    wireScope(); if (cardFlipped) linkTerms($("#fc"));
    const flip = () => { if (!cardFlipped) { cardFlipped = true; reviewCards(); } };
    $("#fc").onclick = flip; $("#fc").onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } };
    $$("[data-g]").forEach((b) => (b.onclick = () => {
      const g = +b.dataset.g, st = cardState(k.id);
      const lvl = g === 0 ? 0 : g === 1 ? Math.max(0, st.lvl) : g === 2 ? Math.min(5, st.lvl + 1) : Math.min(5, st.lvl + 2);
      S.cards[k.id] = { lvl, due: Date.now() + LADDER[lvl], seen: (st.seen || 0) + 1 }; bump("cards"); save();
      if (g === 0) cardQueue.push(k);
      cardIdx++; cardFlipped = false; reviewCards();
    }));
  }
  const short = (ms) => (ms < HOUR ? Math.round(ms / MIN) + "m" : ms < DAY ? Math.round(ms / HOUR) + "h" : Math.round(ms / DAY) + "d");
  function wireScope() { $$("[data-s]").forEach((b) => (b.onclick = () => { cardScope = b.dataset.s; cardQueue = []; reviewCards(); })); }
  let quizScope = "started";
  function reviewQuiz() {
    if (!quiz) {
      let pool = MCQ.filter((q) => quizScope === "all" || started(q.c)); if (!pool.length) pool = MCQ;
      pool = pool.slice().sort((a, b) => { const sa = S.mcq[a.id], sb = S.mcq[b.id]; const wa = sa ? sa.ok / sa.n : -1, wb = sb ? sb.ok / sb.n : -1; return wa - wb + (Math.random() - 0.5) * 0.6; });
      quiz = { qs: pool.slice(0, 10), i: 0, right: 0 };
    }
    const q = quiz.qs[quiz.i];
    const head = `<div class="flex"><a href="#review" class="btn plain">‹ Review</a></div><h1 class="large-title">Quick quiz</h1>
      <div class="seg"><button aria-pressed="${quizScope === "started"}" data-q="started">What I've learned</button><button aria-pressed="${quizScope === "all"}" data-q="all">All topics</button></div>`;
    if (!q) {
      const p = pct(quiz.right, quiz.qs.length);
      app.innerHTML = head + `<div class="card hero" style="align-items:center;text-align:center">${ring(p, p >= TARGET ? "var(--green)" : "var(--orange)", "correct")}<h2>${quiz.right} of ${quiz.qs.length}</h2><button class="primary block" id="again">New quiz</button></div>`;
      $("#again").onclick = () => { quiz = null; reviewQuiz(); }; wireQ(); return;
    }
    app.innerHTML = head + `<div class="card"><div class="between"><span class="caption">${quiz.i + 1} of ${quiz.qs.length} · ${esc(BY[q.c] ? BY[q.c].title : "")}</span><span class="tag green">${quiz.right} right</span></div>${bar(pct(quiz.i, quiz.qs.length))}
      <h2>${esc(q.q)}</h2><div class="stack">${q.o.map((o, i) => `<button class="choice" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="why"></div></div>`;
    wireQ();
    $$(".choice").forEach((b) => b.addEventListener("click", () => { if (+b.dataset.i === q.a) quiz.right++; }));
    wireChoices(q, () => { quiz.i++; reviewQuiz(); });
  }
  function wireQ() { $$("[data-q]").forEach((b) => (b.onclick = () => { quizScope = b.dataset.q; quiz = null; reviewQuiz(); })); }

  /* ============ EXAMS ============ */
  let timerId = null;
  function viewExams() {
    const tried = EXAMS.filter((e) => (S.exams[e.id] || []).length).length;
    const best3 = Object.values(S.exams).map((arr) => Math.max(...arr.map((x) => x.score))).sort((x, y) => y - x).slice(0, 3);
    app.innerHTML = `<h1 class="large-title">Practice exams</h1>
      <p class="sub">Mock finals, Midterm 1 practice and Midterm 2 practice, all in Prof. Long's short-answer format. Sit one like the real thing with pen and paper and the timer, then grade yourself with the rubric. Or open Study mode to learn an exam answer-first.</p>
      <a class="card next-card" href="#math"><p class="eyebrow" style="color:var(--green)">Math</p><h2>Every calculation type, step by step</h2><p class="sub">${MATH.length} problems from the homework and lectures, done by hand.</p><span class="btn primary" style="width:100%">Practice math</span></a>
      <a class="card next-card" href="#drill"><p class="eyebrow" style="color:var(--indigo)">Exam drill</p><h2>Every part of all ${EXAMS.length} exams, one at a time</h2><p class="sub">Outline your answer out loud, reveal the rubric and model answer, rate yourself. ${Object.keys(S.drill || {}).length} of ${EXAMS.reduce((a, e) => a + e.questions.reduce((b, q) => b + q.parts.length, 0), 0)} parts practiced.</p><span class="btn primary" style="width:100%">Start drilling</span></a>
      <div class="grid3"><div class="stat"><b class="big-num">${tried}</b><span class="caption">taken</span></div><div class="stat"><b class="big-num">${best3.length ? Math.max(...best3) : "—"}</b><span class="caption">best</span></div><div class="stat"><b class="big-num">${best3.filter((x) => x >= TARGET).length}</b><span class="caption">at ${TARGET}+</span></div></div>
      ${(window.FINAL_INFO || []).length ? `<details class="disc card" open><summary>What Prof. Long said about the final</summary><ul class="bul">${window.FINAL_INFO.map((x) => `<li>${x}</li>`).join("")}</ul></details>` : ""}
      <div class="section-head">Practice by study-guide topic</div><div class="list">${TOPICS.map((t, i) => { const ps = ALL_PARTS.filter((x) => x.t === i), D = S.drill || {}, done = ps.filter((x) => D[x.key] != null).length, ok = ps.filter((x) => D[x.key] === 2).length;
        return `<a class="row" href="#drill/${i}" style="text-decoration:none"><span class="icon" style="background:var(--indigo)">${i + 1}</span><span class="main"><span class="title">${esc(t.name)}</span><span class="detail">${ps.length} exam parts · ${done} practiced · ${ok} nailed</span></span><span class="chev">›</span></a>`; }).join("")}</div>
      ${[["final", "Mock finals (comprehensive)"], ["mt1", "Midterm 1 practice (energy, plates, earthquakes, volcanoes)"], ["mt2", "Midterm 2 practice (climate, winds, storms, hurricanes, El Niño, floods)"]].map(([set, label]) => { const es = EXAMS.filter((e) => e.set === set); return es.length ? `<div class="section-head">${label}</div><div class="list">${es.map((e) => (() => { const att = S.exams[e.id] || []; const best = att.length ? Math.max(...att.map((x) => x.score)) : null; const draft = S.drafts[e.id];
        return `<a class="row" href="#exam/${e.id}" style="text-decoration:none"><span class="icon" style="background:${best != null && best >= TARGET ? "var(--green)" : "var(--blue)"}">${e.id.slice(1)}</span><span class="main"><span class="title">${esc(e.title)}</span><span class="detail">${(() => { const ps = examParts(e), g = ps.filter((x) => (S.drill || {})[e.id + "-" + x.key] === 2).length; return g ? "Studied " + g + "/" + ps.length + " · " : ""; })()}${esc(e.focus || "")}${draft ? " · in progress" : ""}</span></span>${best != null ? scoreTag(best) : ""}<span class="chev">›</span></a>`; })()).join("")}</div>` : ""; }).join("")}`;
  }
  /* Study mode: answer-first walkthrough of one exam, one question page at a time.
     Ratings share S.drill keys with the exam drill, so progress counts in both places. */
  let studyPage = {};
  function studyExam(e) {
    S.drill = S.drill || {};
    const n = e.questions.length, qi = Math.min(studyPage[e.id] || 0, n - 1), q = e.questions[qi], hide = !!S.studyHide, D = S.drill;
    const parts = examParts(e), got = parts.filter((x) => D[e.id + "-" + x.key] === 2).length;
    app.innerHTML = `<div class="flex" style="justify-content:space-between"><a href="#exam/${e.id}" class="btn plain">‹ ${esc(e.title)}</a><span class="caption">${got}/${parts.length} got it</span></div>
      <h1 class="large-title title2">Study mode</h1>${bar(pct(got, parts.length), "green")}
      <div class="seg" style="margin:10px 0">${e.questions.map((_, i) => `<button data-sq="${i}" aria-pressed="${i === qi}">Q${i + 1}</button>`).join("")}</div>
      <label class="row" style="cursor:pointer"><span class="main"><span class="title">Hide answers (quiz yourself)</span><span class="detail">Say your answer first, then reveal each part</span></span><input type="checkbox" id="shide" ${hide ? "checked" : ""}></label>
      <div class="paper"><h2 class="paper-q">${esc(qTitle(q))}</h2></div>
      ${q.parts.map((p) => { const ap = ALL_PARTS.find((y) => y.key === e.id + "-" + qi + p.label), cid = ap ? ap.cid : null, dg = cid && DIAGRAMS[cid], k = e.id + "-" + qi + p.label, r = D[k];
        const body = `<div class="note gray"><b class="k">In plain words</b><span>${esc(p.simple || "")}</span></div>
          <h3 style="margin-top:12px">Points the grader looks for</h3><ul class="checks">${p.rubric.map((x) => `<li><span><b>[${x.pts}]</b> ${esc(x.text)}</span></li>`).join("")}</ul>
          <p class="eyebrow" style="margin-top:12px">Full-credit answer</p><p class="model">${esc(p.model)}</p>
          ${dg ? `<figure class="fig">${dg.svg}<figcaption>${esc(dg.cap)}</figcaption></figure>` : ""}`;
        return `<div class="card"><div class="between"><p class="eyebrow">Part ${esc(p.label)} · ${p.pts} pts</p>${r === 2 ? '<span class="tag green">got it</span>' : r != null ? '<span class="tag orange">review</span>' : ""}</div>
          <p><b>${esc(p.label)})</b> ${esc(p.prompt)}</p>
          ${cid ? `<p class="caption">Lesson: <a href="#c/${cid}/learn">${esc(BY[cid].title)}</a></p>` : ""}
          ${hide ? `<details class="disc"><summary>Reveal the answer</summary>${body}</details>` : body}
          <div class="grid2" style="margin-top:10px"><button class="small" data-sr="${k}" data-v="1" style="color:var(--orange)">Review again</button><button class="small" data-sr="${k}" data-v="2" style="color:var(--green)">Got it</button></div></div>`; }).join("")}
      <div class="grid2">${qi > 0 ? `<button id="sprev">‹ Q${qi}</button>` : "<span></span>"}${qi < n - 1 ? `<button class="primary" id="snext">Q${qi + 2} ›</button>` : `<a class="btn primary" href="#exam/${e.id}">Now sit it</a>`}</div>`;
    linkTerms(app);
    const goQ = (i) => { studyPage[e.id] = i; studyExam(e); window.scrollTo(0, 0); };
    $$("[data-sq]").forEach((b) => (b.onclick = () => goQ(+b.dataset.sq)));
    $("#sprev") && ($("#sprev").onclick = () => goQ(qi - 1));
    $("#snext") && ($("#snext").onclick = () => goQ(qi + 1));
    $("#shide").onchange = (ev) => { S.studyHide = ev.target.checked; save(); studyExam(e); };
    $$("[data-sr]").forEach((b) => (b.onclick = () => { const y = window.scrollY; S.drill[b.dataset.sr] = +b.dataset.v; bump("drill"); save(); studyExam(e); window.scrollTo(0, y); }));
  }
  function examParts(e) { const out = []; e.questions.forEach((q, qi) => q.parts.forEach((p) => out.push({ key: qi + p.label, q, qi, p }))); return out; }
  const qTitle = (q) => /points\]/.test(q.title) ? q.title : q.title + " [" + q.parts.reduce((a, p) => a + p.pts, 0) + " points]";
  function paperPage(e, q, qi, d) {
    const typed = d.mode === "type";
    return `<section class="paper" aria-label="Question ${qi + 1}">
      <div class="paper-head"><span><b>NAME:</b> <span class="paper-line">${esc(S.name || "")}</span></span><span><b>Q${qi + 1}:</b> <span class="paper-line short"></span></span></div>
      <h2 class="paper-q">${esc(qTitle(q))}</h2>
      ${q.parts.map((p) => `<div class="paper-part"><p><b>${esc(p.label)})</b> ${esc(p.prompt)}</p>
        ${typed ? `<textarea class="paper-ans" data-k="${qi + p.label}" aria-label="Answer ${qi + 1}${esc(p.label)}" placeholder="Write your answer…">${esc(d.ans[qi + p.label] || "")}</textarea>` : `<div class="paper-space" aria-hidden="true"></div>`}</div>`).join("")}
      <p class="paper-foot">${esc(e.title)} · page ${qi + 1} of ${e.questions.length}</p></section>`;
  }
  function viewExam(id, sub) {
    const e = EXAMS.find((x) => x.id === id); if (!e) return go("#exams");
    if (sub === "grade") return gradeExam(e);
    if (sub === "study") return studyExam(e);
    const d = S.drafts[id];
    if (!d) {
      const att = S.exams[id] || [];
      app.innerHTML = `<div class="flex"><a href="#exams" class="btn plain">‹ Exams</a></div><h1 class="large-title">${esc(e.title)}</h1><p class="sub">${esc(e.focus || "")}</p>
        <a class="card next-card" href="#exam/${e.id}/study" style="text-decoration:none"><p class="eyebrow" style="color:var(--indigo)">Study mode</p><h2>Learn this exam first</h2><p class="sub">Every part with its full-credit answer, the points the grader looks for, a plain-words version and a diagram. Hide the answers to quiz yourself. ${examParts(e).filter((x) => (S.drill || {})[e.id + "-" + x.key] === 2).length} of ${examParts(e).length} parts marked "got it".</p><span class="btn primary" style="width:100%">Study this exam</span></a>
        <div class="card"><h3>Sit it like the real midterm</h3><ul class="bul">
          <li>${e.minutes || 50} minutes, closed notes, phone face down except for the timer.</li>
          <li>Read the bold header on <b>every page</b> and answer on that page: (a), (b), (c).</li>
          <li>2-minute scan of all ${e.questions.length} questions, then pace by points. The pacing line shows your target.</li>
          <li>Claim → mechanism → causal chain ("because…") → consequence → example or sketch.</li></ul>
          <label class="caption" for="nm">Name on the paper (optional)</label><input id="nm" class="field" value="${esc(S.name || "")}" placeholder="Your name" autocomplete="name">
          <button class="primary block" id="paper">Start on paper · ${e.minutes || 50}:00</button>
          <p class="caption">Best practice: the real exam is handwritten. Write on paper, then grade yourself against the rubric.</p>
          <button class="block" id="type">Start and type my answers</button></div>
        ${att.length ? `<div class="group"><div class="section-head">Past attempts</div><div class="list">${att.slice().reverse().map((a) => `<div class="row" style="cursor:default"><span class="main"><span class="title">${new Date(a.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span><span class="detail">${a.mode === "type" ? "typed" : "on paper"}</span></span>${scoreTag(a.score)}</div>`).join("")}</div></div>` : ""}`;
      const start = (mode) => { S.name = $("#nm").value.trim(); S.drafts[id] = { ans: {}, startedAt: Date.now(), left: (e.minutes || 50) * 60, mode, page: 0 }; save(); viewExam(id); };
      $("#paper").onclick = () => start("paper"); $("#type").onclick = () => start("type");
      return;
    }
    const n = e.questions.length; d.page = Math.min(d.page || 0, n - 1);
    const q = e.questions[d.page];
    app.innerHTML = `<div class="sticky between exam-bar"><button class="plain small" id="leave">‹ Exams</button><span class="timer" id="tm"></span><button class="small" id="pause">Pause</button></div>
      <div class="pager" aria-hidden="true">${e.questions.map((_, i) => `<i class="${i === d.page ? "on" : ""}"></i>`).join("")}</div>
      <p class="caption center" id="pace">Pace: finish Question ${d.page + 1} with ${(() => { const M = e.minutes || 50, tot = examPts(e), cum = e.questions.slice(0, d.page + 1).reduce((a, q) => a + q.parts.reduce((b, p) => b + p.pts, 0), 0); return Math.max(2, Math.round(2 + (M - 4) * (1 - cum / tot))); })()}:00 left on the timer</p>
      ${paperPage(e, q, d.page, d)}
      <div class="grid2"><button id="prevp" ${d.page === 0 ? "disabled" : ""}>‹ Previous page</button>${d.page < n - 1 ? `<button class="tinted" id="nextp">Next page ›</button>` : `<button class="primary" id="submit">Finish and grade</button>`}</div>
      <button class="block plain danger" id="abandon">Discard this attempt</button>`;
    $$("textarea[data-k]").forEach((t) => (t.oninput = () => { d.ans[t.dataset.k] = t.value; save(); }));
    let running = !d.paused; const tm = $("#tm");
    const tick = () => { const m = Math.floor(d.left / 60), s2 = d.left % 60; tm.textContent = (d.left <= 0 ? "Time's up · " : "") + String(m).padStart(2, "0") + ":" + String(s2).padStart(2, "0"); tm.style.color = d.left < 300 ? "var(--red)" : ""; };
    $("#pause").textContent = running ? "Pause" : "Resume";
    tick(); timerId = setInterval(() => { if (!running) return; d.left = Math.max(0, d.left - 1); if (d.left % 10 === 0) save(); tick(); }, 1000);
    $("#pause").onclick = () => { running = !running; d.paused = !running; $("#pause").textContent = running ? "Pause" : "Resume"; save(); };
    const turn = (k) => { d.page = Math.max(0, Math.min(n - 1, d.page + k)); save(); clearInterval(timerId); viewExam(id); window.scrollTo(0, 0); };
    $("#prevp").onclick = () => turn(-1); $("#nextp") && ($("#nextp").onclick = () => turn(1));
    $("#leave").onclick = () => { save(); go("#exams"); };
    $("#submit") && ($("#submit").onclick = () => {
      const blank = d.mode === "type" ? examParts(e).filter((x) => !(d.ans[x.key] || "").trim()).length : 0;
      if ($("#submit").dataset.sure !== "1") { $("#submit").dataset.sure = "1"; $("#submit").textContent = blank ? blank + " parts blank · tap again" : "Tap again to finish"; return; }
      clearInterval(timerId); save(); go("#exam/" + id + "/grade"); });
    $("#abandon").onclick = () => { if ($("#abandon").dataset.sure !== "1") { $("#abandon").dataset.sure = "1"; $("#abandon").textContent = "Tap again to discard"; return; } delete S.drafts[id]; save(); go("#exams"); };
  }
  function gradeExam(e) {
    const d = S.drafts[e.id]; if (!d) return go("#exam/" + e.id);
    d.grades = d.grades || {}; d.pending = d.pending || {};
    const parts = examParts(e), TOT = examPts(e);
    const total = () => parts.reduce((a, x) => a + (d.grades[x.key] ? d.grades[x.key].score : 0), 0);
    const graded = () => parts.filter((x) => d.grades[x.key]).length;
    function partHTML(x) {
      const ans = d.ans[x.key] || "", g = d.grades[x.key], paper = d.mode !== "type";
      return `<div class="card" id="p-${x.key}"><div class="between"><b>${x.qi + 1}(${esc(x.p.label)})</b>${g ? `<span class="tag ${g.score === x.p.pts ? "green" : g.score >= x.p.pts * 0.7 ? "orange" : "red"}">${g.score}/${x.p.pts}</span>` : `<span class="tag">${x.p.pts} pts</span>`}</div>
        <p class="caption">${esc(x.p.prompt)}</p>${paper ? `<p class="note gray" style="margin:0">Look at your paper answer for ${x.qi + 1}(${esc(x.p.label)}). Tick only what you actually wrote, with the reason.</p>` : `<div class="answer-box">${ans ? esc(ans) : "<i>(blank)</i>"}</div>`}
        <div class="stack" style="gap:0">${x.p.rubric.map((r, i) => { const pend = d.pending[x.key]; const s = g ? g.ticks[i] : pend ? pend[i] : !paper && suggest(ans, r.kw);
          return `<label class="check"><input type="checkbox" data-k="${x.key}" data-i="${i}" ${s ? "checked" : ""} ${g && g.by === "ai" ? "disabled" : ""}><span><b>[${r.pts}]</b> ${esc(r.text)} ${!g && !paper && suggest(ans, r.kw) ? '<span class="sugg">found</span>' : ""}</span></label>`; }).join("")}</div>
        ${g && g.feedback ? `<div class="note blue"><b class="k">Coach</b><span>${esc(g.feedback)}</span></div>` : ""}
        <details class="disc" ${g && g.score < x.p.pts ? "open" : ""}><summary>Model answer</summary><p class="model" style="margin-top:6px">${esc(x.p.model)}</p>${x.p.simple ? `<div class="note gray" style="margin-top:8px"><b class="k">In plain words</b><span>${esc(x.p.simple)}</span></div>` : ""}</details>
        ${g && g.score < x.p.pts ? `<div class="stack" style="gap:6px"><span class="caption">WHY DID THIS PART LOSE POINTS? (tap all that apply)</span><div class="flex" style="gap:6px">${ERR_TYPES.map(([k, label]) => `<button type="button" class="chip-btn ${(g.err || []).includes(k) ? "on" : ""}" data-err="${x.key}|${k}">${label}</button>`).join("")}</div></div>` : ""}
        ${g ? "" : `<button class="small" data-save="${x.key}">Save this part's grade</button>`}</div>`;
    }
    function render() {
      app.innerHTML = `<div class="sticky between"><a href="#exams" class="btn plain">‹ Exams</a><span class="tag ${total() >= TARGET ? "green" : "blue"}">${total()} / ${TOT} · ${graded()}/${parts.length} graded</span></div>
        <h1 class="large-title" style="font-size:28px">Grade: ${esc(e.title)}</h1>
        <p class="sub">${d.mode !== "type" ? "Grade your paper honestly, like a TF would: tick a rubric line only if you wrote that idea with its reason. Then read every model answer you missed." : 'Tick only the rubric ideas your answer actually explains with the reason. Blue "found" marks are keyword matches; confirm honestly.'}</p>
        ${e.questions.map((q, qi) => `<div class="group"><div class="section-head">${esc(q.title)}</div><div class="stack">${parts.filter((x) => x.qi === qi).map(partHTML).join("")}</div></div>`).join("")}
        <button class="primary block" id="finish" ${graded() < parts.length ? "disabled" : ""}>Save attempt · ${total()}/${TOT}</button>`;
      $$("input[data-k]").forEach((c) => (c.onchange = () => { const k = c.dataset.k; const arr = $$(`input[data-k="${k}"]`).map((y) => y.checked); d.pending[k] = arr; save(); }));
      $$("[data-err]").forEach((b) => (b.onclick = () => { const [k, t] = b.dataset.err.split("|"); const g = d.grades[k]; g.err = g.err || []; g.err = g.err.includes(t) ? g.err.filter((z) => z !== t) : g.err.concat(t); save(); const y = window.scrollY; render(); window.scrollTo(0, y); }));
      $$("[data-save]").forEach((b) => (b.onclick = () => { const k = b.dataset.save, x = parts.find((y) => y.key === k); const ticks = $$(`input[data-k="${k}"]`).map((c) => c.checked); d.grades[k] = { ticks, score: x.p.rubric.reduce((a, r, i) => a + (ticks[i] ? r.pts : 0), 0), by: "self" }; save(); const y = window.scrollY; render(); window.scrollTo(0, y); }));
      linkTerms(app);
      $("#finish").onclick = () => {
        const score = Math.round((100 * total()) / TOT);
        (S.exams[e.id] = S.exams[e.id] || []).push({ at: Date.now(), score, mode: d.mode || "type", parts: Object.fromEntries(parts.map((x) => [x.key, { score: d.grades[x.key].score, of: x.p.pts, err: d.grades[x.key].err || [] }])) });
        parts.forEach((x) => { const g = d.grades[x.key]; if (g.score < x.p.pts) S.errors.unshift({ at: Date.now(), exam: e.title, part: (x.qi + 1) + "(" + x.p.label + ")", prompt: x.p.prompt.slice(0, 160), lost: x.p.pts - g.score, err: g.err || [], fixed: false }); });
        S.errors = S.errors.slice(0, 200);
        delete S.drafts[e.id]; bump("exams"); save();
        app.innerHTML = `<div class="card hero" style="align-items:center;text-align:center">${ring(score, score >= TARGET ? "var(--green)" : score >= 80 ? "var(--orange)" : "var(--red)", "score")}<h2>${score}/100</h2><p class="sub">${score >= TARGET ? "That's exam-ready. Do one more to prove it wasn't luck." : "Under " + TARGET + ". Go to Learn, redo the concepts behind every missed rubric line, then take a fresh exam."}</p></div>
          <a class="btn primary" href="#exams" style="width:100%">All exams</a><a class="btn" href="#progress" style="width:100%">See progress</a>`;
      };
    }
    render();
  }

  /* ============ SPEED SKIM: worked example first, then recall-first for anything shaky ============
     Round 1 reads each lesson's full-credit answer (worked-example effect for brand-new material).
     Round 2 shows only the question for lessons rated shaky: say it, then reveal (retrieval practice). */
  const SKIM_FIRST_OLD = ["latent", "vapor", "adiabatic", "boost", "poleward", "coriolis", "spin", "hadley", "deserts", "winds", "jets", "fronts", "thunder", "tornado", "power", "flash", "hurricane", "eye", "paths", "surge", "saffir", "season", "katrina", "ensonormal", "ensoeffects", "rivers", "meanders", "riverfloods", "levees", "energy", "feedback", "icealbedo", "carboncycle", "thermostat", "snowball", "otherfb", "venus", "iceages", "humans", "albedo", "greenhouse", "floods"];
  /* Final: learn in course order (Unit 1 → 19); concepts are already sorted by unit. */
  const SKIM_ORDER = CONCEPTS.map((c) => c.id);
  let skimShown = false, skimId = null;
  function viewSkim() {
    S.skimD = S.skimD || {};
    const K = S.skimD;
    const unseen = SKIM_ORDER.filter((id) => K[id] == null && !passed(id)).concat(SKIM_ORDER.filter((id) => K[id] == null && passed(id)));
    const shaky = SKIM_ORDER.filter((id) => K[id] != null && K[id] < 2);
    const round = unseen.length ? 1 : shaky.length ? 2 : 0;
    if (!skimId || (round === 1 && K[skimId] != null) || (round === 2 && K[skimId] === 2)) { skimId = round === 1 ? unseen[0] : round === 2 ? shaky[0] : null; skimShown = false; }
    const got = SKIM_ORDER.filter((id) => K[id] === 2).length;
    const head = `<div class="flex" style="justify-content:space-between"><a href="#today" class="btn plain">‹ Today</a><span class="caption">${SKIM_ORDER.length - unseen.length}/${SKIM_ORDER.length} read · ${got} solid</span></div>
      <h1 class="large-title title2">Speed skim</h1>${bar(pct(got, SKIM_ORDER.length), "green")}`;
    if (!round) { app.innerHTML = head + `<div class="card"><h2>Every lesson is solid</h2><p class="sub">Now test it under exam conditions.</p><a class="btn primary" href="#exams" style="width:100%">Practice exams</a></div><button class="block plain" id="skreset">Start the skim again</button>`; $("#skreset").onclick = () => { S.skimD = {}; save(); viewSkim(); }; return; }
    const c = BY[skimId], m = (window.MEMORY || {})[c.id] || {}, dg = (window.DIAGRAMS || {})[c.id];
    if (round === 1) return easyLesson(c, m, dg, head);
    const answer = `<div class="card"><p class="eyebrow">Full-credit answer</p><p class="model">${esc(c.model)}</p>
        <h3 style="margin-top:12px">Points the grader looks for</h3><ul class="checks">${c.must.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul></div>
      ${m.hook ? `<div class="note gray"><b class="k">Memory hook</b><span>${esc(m.hook)}</span></div>` : ""}
      ${dg ? `<figure class="fig card">${dg.svg}<figcaption>${esc(dg.cap)}</figcaption></figure>` : ""}
      <p class="caption center">Cover the screen and say the answer in 3 sentences. Could you?</p>
      <div class="grid3"><button class="small" data-sk="0" style="color:var(--red)">Lost</button><button class="small" data-sk="1" style="color:var(--orange)">Shaky</button><button class="small" data-sk="2" style="color:var(--green)">Got it</button></div>
      <a class="btn block plain" href="#c/${c.id}/learn">Open the full lesson</a>`;
    app.innerHTML = head + `<div class="card"><p class="eyebrow" style="color:${UNIT_COLOR[c.u]}">${round === 1 ? "Round 1 · read the answer" : "Round 2 · recall first"} · Unit ${c.u}</p><h2>${esc(c.title)}</h2>
        ${m.ten ? `<p class="sub"><b>In one line:</b> ${esc(m.ten)}</p>` : ""}
        <div class="note"><b class="k">Exam-style question</b><span>${esc(c.ask)}</span></div></div>
      ${round === 1 && c.teach ? `<details class="disc card"><summary>Explain it simply first</summary>${c.teach.map((t) => `<p>${t}</p>`).join("")}</details>` : ""}
      ${round === 2 && !skimShown ? `<p class="sub center">Say the answer out loud first: claim → mechanism → "because" → consequence.</p><button class="primary block" id="skshow">Reveal the answer</button>` : answer}`;
    linkTerms(app);
    $("#skshow") && ($("#skshow").onclick = () => { skimShown = true; viewSkim(); });
    $$("[data-sk]").forEach((b) => (b.onclick = () => { S.skimD[c.id] = +b.dataset.sk; bump("skim"); save(); skimId = null; viewSkim(); window.scrollTo(0, 0); }));
  }

  /* Easy mode (skim round 1): one small idea per screen. Picture first, then the lesson's
     think-steps one question at a time, then the "because" chain, then the exam answer and a rating. */
  let easyStep = 0, easyShown = false, easyFor = null;
  function easyLesson(c, m, dg, head) {
    if (easyFor !== c.id) { easyFor = c.id; easyStep = 0; easyShown = false; }
    const t = THINK[c.id] || { steps: [] }, k = t.steps.length, last = k + 2, st = Math.min(easyStep, last);
    const dots = `<div class="flex" style="gap:5px;justify-content:center;margin:6px 0 12px">${Array.from({ length: last + 1 }, (_, i) => `<span style="width:${i === st ? 18 : 7}px;height:7px;border-radius:4px;background:${i <= st ? "var(--blue)" : "var(--fill)"}"></span>`).join("")}</div>`;
    const top = `<p class="eyebrow" style="color:${UNIT_COLOR[c.u]}">Unit ${c.u} · ${esc(c.title)}</p>`;
    const done = t.steps.slice(0, Math.max(0, st - 1)).map((x, i) => `<li><span><b>${i + 1}. ${esc(x.q)}</b><br>${esc(x.a)}</span></li>`).join("");
    let body;
    const z = EASY[c.id];
    if (st === 0) body = `<div class="card">${top}<h2>${esc(c.title)}</h2>${z || m.ten ? `<p style="font-size:19px;line-height:1.4;margin-top:8px"><b>${esc(z ? z.big : m.ten)}</b></p>` : ""}</div>
      ${dg ? `<figure class="fig card">${dg.svg}<figcaption>${esc(dg.cap)}</figcaption></figure>` : ""}
      ${z ? `<div class="card"><p class="caption">The story</p><ol class="bul read">${z.story.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div><div class="note"><b class="k">Remember it</b><span>${esc(z.memory)}</span></div>` : m.picture ? `<div class="note"><b class="k">Picture it</b><span>${esc(m.picture)}</span></div>` : ""}
      <details class="disc card"><summary>Explain it like I'm 9</summary>${(c.teach || []).map((x) => `<p>${x}</p>`).join("")}</details>
      <button class="primary block" id="enext">Start: ${k} small questions ›</button>`;
    else if (st <= k) { const x = t.steps[st - 1];
      body = `${done ? `<div class="card"><ul class="checks">${done}</ul></div>` : ""}
      <div class="card">${top}<p class="caption">Question ${st} of ${k}${st === 1 && t.start ? " · " + esc(t.start) : ""}</p><h2 style="margin-top:6px">${esc(x.q)}</h2>
        ${easyShown ? `<div class="note" style="margin-top:12px"><b class="k">Answer</b><span>${esc(x.a)}</span></div>` : `<p class="sub" style="margin-top:8px">Guess out loud first, even if you're not sure. Guessing before seeing the answer makes it stick.</p>`}</div>
      ${easyShown ? `<button class="primary block" id="enext">${st < k ? "Next question ›" : "Put it together ›"}</button>` : `<button class="primary block" id="eshow">Show the answer</button>`}
      ${dg && st === Math.ceil(k / 2) ? `<details class="disc card"><summary>See the diagram again</summary><figure class="fig">${dg.svg}</figure></details>` : ""}`; }
    else if (st === k + 1) body = `<div class="card">${top}<h2>The "because" chain</h2><p style="font-size:18px;line-height:1.5;margin-top:8px">${esc(t.chain || "")}</p></div>
      ${m.hook ? `<div class="note gray"><b class="k">Memory hook</b><span>${esc(m.hook)}</span></div>` : ""}
      <p class="sub center">Say the chain out loud once with your eyes closed.</p>
      <button class="primary block" id="enext">See the exam answer ›</button>`;
    else body = `<div class="card">${top}<div class="note"><b class="k">Exam-style question</b><span>${esc(c.ask)}</span></div>
        ${z ? `<div class="note green" style="margin-top:12px"><b class="k">Write this on the exam</b><span><ul class="bul" style="margin:4px 0 0">${z.exam.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></span></div><div class="note orange"><b class="k">Don't fall for this</b><span>${esc(z.trap)}</span></div>` : ""}
        <p class="eyebrow" style="margin-top:12px">Full-credit answer (long version)</p><p class="model">${esc(c.model)}</p>
        <h3 style="margin-top:12px">Points the grader looks for</h3><ul class="checks">${c.must.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul></div>
      ${dg ? `<figure class="fig card">${dg.svg}<figcaption>${esc(dg.cap)}</figcaption></figure>` : ""}
      <p class="caption center">Cover the screen and say the answer in 3 sentences. Could you?</p>
      <div class="grid3"><button class="small" data-sk="0" style="color:var(--red)">Lost</button><button class="small" data-sk="1" style="color:var(--orange)">Shaky</button><button class="small" data-sk="2" style="color:var(--green)">Got it</button></div>`;
    app.innerHTML = head.replace("Speed skim</h1>", "Learn it step by step</h1>") + dots + body +
      `<div class="grid2" style="margin-top:8px">${st > 0 ? `<button class="plain" id="eback">‹ Back</button>` : "<span></span>"}<button class="plain" id="eskip">${st < last ? "Skip to exam answer" : "Open full lesson"}</button></div>`;
    linkTerms(app);
    const goS = (n) => { easyStep = n; easyShown = false; viewSkim(); window.scrollTo(0, 0); };
    $("#enext") && ($("#enext").onclick = () => goS(st + 1));
    $("#eshow") && ($("#eshow").onclick = () => { easyShown = true; viewSkim(); });
    $("#eback") && ($("#eback").onclick = () => goS(st - 1));
    $("#eskip").onclick = () => (st < last ? goS(last) : go("#c/" + c.id + "/learn"));
    $$("[data-sk]").forEach((b) => (b.onclick = () => { S.skimD[c.id] = +b.dataset.sk; bump("skim"); save(); skimId = null; easyFor = null; viewSkim(); window.scrollTo(0, 0); }));
  }

  /* ============ EXAM DRILL: every part of every exam, retrieval + feedback ============ */
  /* Each exam part is tagged with the lesson it tests (first matching rule wins, most specific first),
     which places it in a study-guide topic and picks the diagram shown with its answer. */
  const PART_RULES = [
    [/el ni|la ni|thermocline|enso|walker|warm pool|hair dryer/i, "ensonormal"],
    [/flash flood/i, "flash"],
    [/levee|channeliz|\bdams?\b|dam fail/i, "levees"],
    [/100-year|recurrence|mortgage|in a given year|odds/i, "floods"],
    [/meander|oxbow|avulsion|sediment|discharge|river profile|gravel/i, "meanders"],
    [/regional|mississippi|river flood|floodplain/i, "riverfloods"],
    [/storm surge|\bsurge/i, "surge"],
    [/saffir|category \d|categories/i, "saffir"],
    [/\beye\b|eyewall|spiral (cloud |rain )?bands?/i, "eye"],
    [/katrina|helene|new orleans/i, "katrina"],
    [/hurricane season|season/i, "season"],
    [/hurricane.*(path|track|recurv)|(path|track)s? of/i, "paths"],
    [/hurricane|tropical cyclone|typhoon|tropical storm|tropical depression/i, "hurricane"],
    [/more powerful|power output|total power|watts/i, "power"],
    [/tornado|wind shear|supercell|figure skater/i, "tornado"],
    [/kills the most|deaths|fatalit|heat wave|thunderstorm|lightning|cumulus/i, "thunder"],
    [/jet stream|\bjets?\b|trough|ridge/i, "jets"],
    [/\bfronts?\b|nor.?easter|mid-?latitude cyclone/i, "fronts"],
    [/desert|itcz|intertropical/i, "deserts"],
    [/trade wind|westerl|prevailing|easterl/i, "winds"],
    [/hadley|ferrel|polar cell|three cells/i, "hadley"],
    [/coriolis|merry-go|train|rotating|counterclockwise|clockwise/i, "coriolis"],
    [/adiabatic|expand|compress|mountain|chinook/i, "adiabatic"],
    [/vapor pressure|phase diagram|humid|partial pressure|dew|hold more water/i, "vapor"],
    [/boost|upwelling feedback/i, "boost"],
    [/latent|evaporat|condens|sweat/i, "latent"],
    [/poleward|equator.{0,40}pole|insolation|per square meter/i, "poleward"],
    [/snowball|rodinia|dropstone/i, "snowball"],
    [/ice.?albedo/i, "icealbedo"],
    [/milankovitch|ice age|glacia|striation|pleistocene|orbit/i, "iceages"],
    [/keeling|fossil|carbon capture|anthropogenic|petm|cenozoic|climate model|human/i, "humans"],
    [/carbon cycle|limestone|casio|weathering|subduct|continent/i, "carboncycle"],
    [/thermostat/i, "thermostat"],
    [/water vapor feedback|ocean co|photosynth|feedback/i, "feedback"],
    [/venus|mars|early earth|runaway/i, "venus"],
    [/greenhouse|infrared/i, "greenhouse"],
    [/albedo|reflect/i, "albedo"],
    [/steady state|blackbody|energy balance|255 k|−18/i, "energy"],
  ];
  const AREA_CID = { climate: "energy", circulation: "hadley", storms: "thunder", hurricanes: "hurricane" };
  function partCid(p, q) { if (p.cid && BY[p.cid]) return p.cid; const r = PART_RULES.find(([re]) => re.test(p.prompt)); return r && BY[r[1]] ? r[1] : AREA_CID[q.area] || "energy"; }
  const topicOf = (cid) => Math.max(0, TOPICS.findIndex((t) => t.ids.includes(cid)));
  const ALL_PARTS = EXAMS.flatMap((e) => e.questions.flatMap((q, qi) => q.parts.map((p) => { const cid = partCid(p, q); return { key: e.id + "-" + qi + p.label, e, q, qi, p, cid, t: topicOf(cid) }; })));
  let drillCur = null, drillShown = false, drillTopic = null;
  function pickDrill() {
    const D = S.drill || {}; const sat = new Set(Object.keys(S.exams));
    const parts = drillTopic == null ? ALL_PARTS : ALL_PARTS.filter((x) => x.t === drillTopic);
    const unseen = parts.filter((x) => D[x.key] == null);
    const fresh = unseen.filter((x) => !sat.has(x.e.id));
    const weak = parts.filter((x) => D[x.key] != null && D[x.key] < 2);
    const pool = fresh.length ? fresh : unseen.length ? unseen : weak.length ? weak : parts;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function viewDrill(arg) {
    S.drill = S.drill || {};
    const tp = arg != null && arg !== "" && TOPICS[+arg] ? +arg : null;
    if (tp !== drillTopic) { drillTopic = tp; drillCur = null; }
    if (!drillCur) { drillCur = pickDrill(); drillShown = false; }
    const parts = tp == null ? ALL_PARTS : ALL_PARTS.filter((y) => y.t === tp);
    const x = drillCur, D = S.drill, seen = parts.filter((y) => D[y.key] != null).length, got = parts.filter((y) => D[y.key] === 2).length;
    const today = (S.activity[dayKey()] || {}).drill || 0, dg = DIAGRAMS[x.cid];
    app.innerHTML = `<div class="flex" style="justify-content:space-between"><a href="#exams" class="btn plain">‹ Exams</a><span class="caption">${today} today · ${seen}/${parts.length} seen · ${got} nailed</span></div>
      <h1 class="large-title title2">${tp == null ? "Exam drill" : esc(TOPICS[tp].name)}</h1>${bar(pct(seen, parts.length), "green")}
      <p class="caption">Tests: <a href="#c/${x.cid}/learn">${esc(BY[x.cid].title)}</a></p>
      <div class="paper"><div class="paper-head"><span><b>${esc(x.e.title)}</b></span><span><b>${x.p.pts} pts</b></span></div>
        <h2 class="paper-q">${esc(qTitle(x.q))}</h2><div class="paper-part"><p><b>${esc(x.p.label)})</b> ${esc(x.p.prompt)}</p></div></div>
      ${drillShown ? `<div class="card">${x.p.simple ? `<div class="note"><b class="k">In plain words</b><span>${esc(x.p.simple)}</span></div>` : ""}<h3 style="margin-top:12px">What earns the points</h3><ul class="checks">${x.p.rubric.map((r) => `<li><span><b>[${r.pts}]</b> ${esc(r.text)}</span></li>`).join("")}</ul>
          <details class="disc" open><summary>Full-credit answer</summary><p class="model" style="margin-top:6px">${esc(x.p.model)}</p></details>
</div>
        ${dg ? `<figure class="fig card">${dg.svg}<figcaption>${esc(dg.cap)}</figcaption></figure>` : ""}
        <p class="caption center">Be honest: did your outline hit every rubric line with its "because"?</p>
        <div class="grid3"><button class="small" data-dr="0" style="color:var(--red)">Missed</button><button class="small" data-dr="1" style="color:var(--orange)">Partly</button><button class="small" data-dr="2" style="color:var(--green)">Nailed it</button></div>`
      : `<div class="card"><p class="sub">Outline the answer out loud or on paper: claim → mechanism → "because" chain → consequence → example or sketch. Then check.</p>
          <textarea id="dra" style="min-height:120px" placeholder="Optional: jot your outline here"></textarea></div>
        <button class="primary block" id="drshow">Show rubric and answer</button><button class="block plain" id="drskip">Skip this one</button>`}`;
    linkTerms($(".paper-part"));
    $("#drshow") && ($("#drshow").onclick = () => { drillShown = true; viewDrill(arg); });
    $("#drskip") && ($("#drskip").onclick = () => { drillCur = null; viewDrill(arg); });
    $$("[data-dr]").forEach((b) => (b.onclick = () => { S.drill[x.key] = +b.dataset.dr; bump("drill"); save(); drillCur = null; viewDrill(arg); window.scrollTo(0, 0); }));
  }

  /* ============ PROGRESS ============ */
  /* ============ CRAM: every lesson's big idea, picture, exam bullets and trap, by unit ============ */
  function viewCram(u) {
    const EZ = window.EASY || {};
    const units = UNITS.filter(([x]) => CONCEPTS.some((c) => c.u === x));
    const cur = units.find(([x]) => x === u) ? u : null;
    const show = cur ? units.filter(([x]) => x === cur) : units;
    app.innerHTML = `<div class="flex"><a href="#today" class="btn plain">‹ Today</a></div><h1 class="large-title">Cram sheet</h1>
      <p class="sub">Every lesson in the course: the big idea, the picture, what to write on the exam, and the trap. Read a unit, then cover it and say the green bullets out loud.</p>
      <div class="flex" style="gap:6px;flex-wrap:wrap;margin:8px 0"><a class="chip-btn ${cur ? "" : "on"}" href="#cram">All</a>${units.map(([x, n]) => `<a class="chip-btn ${cur === x ? "on" : ""}" href="#cram/${x}" title="${esc(n)}">${x}</a>`).join("")}</div>
      ${show.map(([x, n], ui) => `${ui === 0 || PART_LABEL(show[ui - 1][0]) !== PART_LABEL(x) ? `<h2 style="margin:22px 4px 0">${PART_LABEL(x)}</h2>` : ""}<div class="section-head" style="color:${UNIT_COLOR[x]}">Unit ${x} · ${esc(n)}</div>
        ${CONCEPTS.filter((c) => c.u === x).map((c) => { const z = EZ[c.id], d = DIAGRAMS[c.id];
          return `<div class="card"><div class="between"><h3>${esc(c.title)}</h3><a class="caption" href="#c/${c.id}/learn">lesson ›</a></div>
            ${z ? `<p style="font-weight:700;font-size:17px;margin-top:6px">${esc(z.big)}</p>` : ""}
            ${d ? `<figure class="fig">${d.svg}<figcaption>${esc(d.cap)}</figcaption></figure>` : ""}
            <div class="note green"><b class="k">Write this on the exam</b><span><ul class="bul" style="margin:4px 0 0">${(z ? z.exam : c.must).map((b) => `<li>${esc(b)}</li>`).join("")}</ul></span></div>
            ${z ? `<div class="note"><b class="k">Remember it</b><span>${esc(z.memory)}</span></div><div class="note orange"><b class="k">Don't fall for this</b><span>${esc(z.trap)}</span></div>` : ""}</div>`; }).join("")}`).join("")}`;
    linkTerms(app);
  }

  /* ============ MATH: every quantitative problem type, solved one step at a time ============ */
  let mathStep = {};
  function mathTopics() { return MATH.map((m) => m.topic).filter((t, i, a) => a.indexOf(t) === i); }
  function viewMath() {
    S.math = S.math || {};
    const got = MATH.filter((m) => S.math[m.id] === 2).length;
    const todo = MATH.filter((m) => S.math[m.id] !== 2);
    app.innerHTML = `<h1 class="large-title">Math</h1>
      <p class="sub">Every kind of calculation from the homework and lectures, done by hand in scientific notation. Try each one on paper, then reveal one step at a time.</p>
      <div class="card"><div class="between"><h3>${got} of ${MATH.length} problems solid</h3></div>${bar(pct(got, MATH.length), "green")}</div>
      ${todo.length ? `<a class="card next-card" href="#math/${todo[0].id}"><p class="eyebrow" style="color:var(--indigo)">Next problem</p><h2>${esc(todo[0].topic)}</h2><p class="sub">${esc(todo[0].q.length > 120 ? todo[0].q.slice(0, 118) + "…" : todo[0].q)}</p><span class="btn primary" style="width:100%">Solve it</span></a>` : ""}
      <details class="disc card"><summary>Formula sheet (${FORMULAS.length}): what each letter means and when to use it</summary>
        ${FORMULAS.map((f) => `<div style="padding:10px 0;border-bottom:1px solid var(--sep)"><p><b>${esc(f.name)}</b></p><p class="model" style="font-size:18px">${esc(f.eq)}</p>
          <ul class="bul">${(f.vars || []).map((v) => `<li><b>${esc(v[0])}</b> = ${esc(v[1])}${v[2] ? " (" + esc(v[2]) + ")" : ""}</li>`).join("")}</ul>
          ${f.when ? `<p class="caption">Use it when: ${esc(f.when)}</p>` : ""}${f.trap ? `<p class="caption" style="color:var(--red)">Trap: ${esc(f.trap)}</p>` : ""}</div>`).join("")}</details>
      ${mathTopics().map((t) => { const ms = MATH.filter((m) => m.topic === t);
        return `<div class="group"><div class="between section-head"><span>${esc(t)}</span><span>${ms.filter((m) => S.math[m.id] === 2).length}/${ms.length}</span></div><div class="list">${ms.map((m) => `<a class="row" href="#math/${m.id}" style="text-decoration:none"><span class="icon" style="background:${m.level >= 3 ? "var(--red)" : m.level === 2 ? "var(--orange)" : "var(--green)"}">${S.math[m.id] === 2 ? "✓" : m.level || 1}</span><span class="main"><span class="title">${esc(m.q.length > 70 ? m.q.slice(0, 68) + "…" : m.q)}</span><span class="detail">${["", "Warm-up", "Exam level", "Stretch"][m.level || 1]}${S.math[m.id] === 1 ? " · review again" : ""}</span></span><span class="chev">›</span></a>`).join("")}</div></div>`; }).join("")}`;
  }
  function viewMathQ(id) {
    S.math = S.math || {};
    const m = MATH.find((x) => x.id === id); if (!m) return go("#math");
    const k = mathStep[id] || 0, steps = m.steps || [], all = k >= steps.length;
    const f = FORMULAS.filter((x) => x.cid && x.cid === m.cid);
    app.innerHTML = `<div class="flex" style="justify-content:space-between"><a href="#math" class="btn plain">‹ Math</a>${m.cid && BY[m.cid] ? `<a href="#c/${m.cid}/learn" class="btn plain">Lesson ›</a>` : ""}</div>
      <p class="eyebrow">${esc(m.topic)} · ${["", "Warm-up", "Exam level", "Stretch"][m.level || 1]}</p>
      <div class="card"><p style="font-size:18px;line-height:1.5">${esc(m.q)}</p>
        ${(m.given || []).length ? `<h3 style="margin-top:10px">Given</h3><ul class="bul">${m.given.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}</div>
      ${k === 0 ? `<p class="sub center">Work it on paper first: write what you know, the formula, then plug in. Then check yourself step by step.</p>` : ""}
      ${k ? `<div class="card"><h3>Steps</h3><ol class="bul read">${steps.slice(0, k).map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div>` : ""}
      ${all ? `<div class="note green"><b class="k">Answer</b><span style="font-size:18px">${esc(m.answer)}</span></div>
        ${m.check ? `<div class="note"><b class="k">Does it make sense?</b><span>${esc(m.check)}</span></div>` : ""}
        ${m.trap ? `<div class="note orange"><b class="k">Don't fall for this</b><span>${esc(m.trap)}</span></div>` : ""}
        ${f.length ? `<details class="disc card"><summary>Formula used</summary>${f.map((x) => `<p class="model">${esc(x.eq)}</p>`).join("")}</details>` : ""}
        ${m.source ? `<p class="caption">Source: ${esc(m.source)}</p>` : ""}
        <div class="grid2"><button class="small" data-mr="1" style="color:var(--orange)">Review again</button><button class="small" data-mr="2" style="color:var(--green)">Got it</button></div>`
        : `<button class="primary block" id="mnext">${k === 0 ? "Show step 1" : "Show step " + (k + 1) + " of " + steps.length}</button>${k < steps.length - 1 ? `<button class="block plain" id="mall">Show the whole solution</button>` : ""}`}`;
    $("#mnext") && ($("#mnext").onclick = () => { mathStep[id] = k + 1; viewMathQ(id); });
    $("#mall") && ($("#mall").onclick = () => { mathStep[id] = steps.length; viewMathQ(id); });
    $$("[data-mr]").forEach((b) => (b.onclick = () => {
      S.math[id] = +b.dataset.mr; bump("math"); save(); mathStep[id] = 0;
      const i = MATH.indexOf(m), nx = MATH.slice(i + 1).concat(MATH.slice(0, i)).find((x) => S.math[x.id] !== 2);
      go(nx ? "#math/" + nx.id : "#math"); window.scrollTo(0, 0);
    }));
  }

  function viewProgress() {
    const r = readiness();
    const weak = CONCEPTS.filter((c) => started(c.id) && cp(c.id).best < PASS).sort((a, b) => cp(a.id).best - cp(b.id).best);
    const days = PLAN.map((d) => d.date);
    const ex = EXAMS.map((e) => ({ e, att: S.exams[e.id] || [] })).filter((x) => x.att.length);
    app.innerHTML = `<h1 class="large-title">Progress</h1>
      <div class="card hero"><div class="hero-row">${ring(r.total, r.total >= TARGET ? "var(--green)" : "var(--blue)", "ready")}<div class="info"><h2>Exam readiness</h2><p class="sub">Weighted: concepts 45%, best 3 exams 30%, flashcards 15%, quiz 10%.</p></div></div>
        <div class="stack">${[["Concepts mastered", r.concept], ["Practice exams (best 3)", r.exam], ["Flashcards in long-term boxes", r.card], ["Quiz accuracy", r.mcq]].map(([t, v]) => `<div class="stack" style="gap:4px"><div class="between"><span>${t}</span><span class="caption">${v}%</span></div>${bar(v, v >= TARGET ? "green" : "")}</div>`).join("")}</div></div>
      <div class="group"><div class="section-head">By unit</div><div class="list">${UNITS.map(([u, name]) => { const cs = CONCEPTS.filter((c) => c.u === u); const avg = Math.round(cs.reduce((a, c) => a + cp(c.id).best, 0) / cs.length);
        return `<div class="row" style="cursor:default"><span class="icon" style="background:${UNIT_COLOR[u]}">${u}</span><span class="main"><span class="title">${esc(name)}</span>${bar(avg, avg >= PASS ? "green" : "")}</span><span class="caption">${avg}</span></div>`; }).join("")}</div></div>
      ${weak.length ? `<div class="group"><div class="section-head">Below ${PASS} — redo these</div><div class="list">${weak.map((c) => `<a class="row" href="#c/${c.id}/explain" style="text-decoration:none"><span class="main"><span class="title">${esc(c.title)}</span></span>${scoreTag(cp(c.id).best)}<span class="chev">›</span></a>`).join("")}</div></div>` : ""}
      <div class="group"><div class="section-head">Practice exams</div><div class="list">${ex.length ? ex.map((x) => `<a class="row" href="#exam/${x.e.id}" style="text-decoration:none"><span class="main"><span class="title">${esc(x.e.title)}</span><span class="detail">${x.att.map((a) => a.score).join(" → ")}</span></span>${scoreTag(Math.max(...x.att.map((a) => a.score)))}</a>`).join("") : `<div class="row" style="cursor:default"><span class="detail">No exams taken yet.</span></div>`}</div></div>
      ${errorLog()}
      <div class="group"><div class="section-head">Daily activity</div><div class="list">${days.map((k) => { const a = S.activity[k] || {}; return `<div class="row" style="cursor:default"><span class="main"><span class="title">${new Date(k + "T12:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</span><span class="detail">${a.explains || 0} explains · ${a.cards || 0} cards · ${a.mcq || 0} quiz · ${a.exams || 0} exams</span></span></div>`; }).join("")}</div></div>
      <div class="group"><div class="section-head">Your data</div><div class="card"><p class="sub">Progress is saved in this browser. To move it to another device, copy it here and paste it there.</p>
        <div class="grid2"><button id="exp">Copy progress</button><button id="imp">Paste progress</button></div><textarea id="io" class="hidden" style="min-height:90px" aria-label="Progress data"></textarea><button class="danger" id="reset">Reset everything</button></div></div>`;
    $("#exp").onclick = async () => { const s = JSON.stringify(S); try { await navigator.clipboard.writeText(s); toast("Copied. Paste it on your other device."); } catch (e) { const t = $("#io"); t.classList.remove("hidden"); t.value = s; t.select(); toast("Select all and copy the text box."); } };
    $("#imp").onclick = () => { const t = $("#io"); if (t.classList.contains("hidden")) { t.classList.remove("hidden"); t.value = ""; t.placeholder = "Paste copied progress here, then tap Paste progress again"; t.focus(); return; }
      try { const s = JSON.parse(t.value); if (!s.concepts) throw 0; S = Object.assign(blank(), s); save(); toast("Progress loaded."); viewProgress(); } catch (e) { toast("That doesn't look like copied progress."); } };
    $("#reset").onclick = () => { const b = $("#reset"); if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Tap again to erase all progress"; return; } S = blank(); save(); viewProgress(); };
  }

  if (!CONCEPTS.length) { app.innerHTML = `<div class="card"><h2>Content didn't load</h2><p class="sub">Refresh the page.</p></div>`; return; }
  route();
})();
