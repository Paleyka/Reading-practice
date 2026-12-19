/* PTE Academic — pages and router (hash routes: #/library, #/module/m1/read …) */
(function () {
const { esc, nav, footer, ransom } = PW;
const { S } = PTE.X, X = PTE.X, T = PTE.TYPES;
const app = document.getElementById("app");
X.indexLexis();
const MOD = id => PTE.mods.find(m => m.id === id);
const lvClass = lv => lv.startsWith("C") ? "c" : lv.startsWith("B2") ? "b2" : "b1";
const allItems = PTE.allItems();
if (S.cfg.theme) document.documentElement.dataset.theme = S.cfg.theme;

const SUB = [
  ["dashboard", "Reading Dashboard"], ["library", "Reading Library"], ["method", "Reading Methodology"], ["tasks", "Practice by Task Type"],
  ["vocab", "Academic Vocabulary"], ["colloc", "Collocations & Lexical Patterns"], ["mini", "Mini Mock Tests"], ["mock", "Full Reading Mock Tests"],
  ["mistakes", "Mistakes Review"], ["saved", "Saved Vocabulary"], ["progress", "Progress & Analytics"]
];
const MODES = [["learn", "Learn"], ["practice", "Practice"], ["teacher", "Teacher"]];

function shell(active, inner) {
  X.stopTimers(); X.closePop();
  const t = S.cfg.teacher;
  app.innerHTML = `${nav("pte")}
  <div class="pte ${t ? "is-teacher" : ""}">
   <div class="pte-head wrap">
    <a class="pte-brand" href="#/dashboard" aria-label="PTE Academic Reading — dashboard">${ransom(["PTE", "ACADEMIC"], { size: 46, seed: 31, anim: false, label: "PTE Academic" })}</a>
    <div class="pte-ctl">
      <label class="sel">Mode <select id="pte-mode">${MODES.map(([k, n]) => `<option value="${k}"${S.cfg.mode === k ? " selected" : ""}>${n}</option>`).join("")}</select></label>
      <span class="who" title="Progress is stored for this profile in this browser">👤 ${esc(S.cur())}</span>
      <button type="button" class="btn ghost sm" id="pte-theme" aria-label="Switch light or dark theme">${S.cfg.theme === "dark" ? "☀ Light" : "☾ Dark"}</button>
    </div>
   </div>
   ${t ? `<div class="tbar wrap" role="region" aria-label="Teacher tools"><b>Teacher mode</b>
      <label><input type="checkbox" id="t-auto"${S.cfg.auto ? " checked" : ""}> Automatic checking</label>
      <label><input type="checkbox" id="t-expl"${S.cfg.expl ? " checked" : ""}> Show explanations with answers</label>
      <label><input type="checkbox" id="t-ans"${S.cfg.showAns ? " checked" : ""}> Show correct answers</label>
      <label><input type="checkbox" id="t-hl"${document.body.classList.contains("hl-on") ? " checked" : ""}> Highlighter (select text)</label>
      <a href="#/tasks">Select exercises & generate homework</a></div>` : ""}
   <nav class="subnav wrap" aria-label="PTE Academic sections">${SUB.map(([k, n]) => `<a href="#/${k}"${active === k ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
   <main class="wrap pte-main" id="pte-main">${inner}</main>
   <p class="wrap indep">Independent PTE Academic preparation material by Paper &amp; Words. Not produced, endorsed or affiliated with Pearson. Task formats follow Pearson’s published PTE Academic Reading format; practice scores are not official PTE scores.</p>
  </div>${footer()}`;
  document.getElementById("pte-mode").onchange = e => { S.cfg.mode = e.target.value; S.cfg.teacher = e.target.value === "teacher"; S.saveCfg(); route(); };
  document.getElementById("pte-theme").onclick = () => { S.cfg.theme = S.cfg.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = S.cfg.theme; S.saveCfg(); route(); };
  const tb = (id, k) => { const el = document.getElementById(id); if (el) el.onchange = () => { S.cfg[k] = el.checked; S.saveCfg(); }; };
  tb("t-auto", "auto"); tb("t-expl", "expl"); tb("t-ans", "showAns");
  const hl = document.getElementById("t-hl"); if (hl) hl.onchange = () => document.body.classList.toggle("hl-on", hl.checked);
  return document.getElementById("pte-main");
}
/* teacher highlighter: select text → highlight */
document.addEventListener("mouseup", () => {
  if (!document.body.classList.contains("hl-on")) return;
  const sel = getSelection(); if (!sel || sel.isCollapsed) return;
  const r = sel.getRangeAt(0); if (!r.commonAncestorContainer.parentElement || !r.commonAncestorContainer.parentElement.closest(".pte-main")) return;
  try { const m = document.createElement("mark"); m.className = "thl"; r.surroundContents(m); } catch (e) {}
  sel.removeAllRanges();
});
const mode = () => S.cfg.mode === "teacher" ? "teacher" : S.cfg.mode;
const setLast = (hash, label) => { S.st.last = { hash, label, ts: Date.now() }; S.save(); };
const head = (eyebrow, title, lead) => `<header class="ph"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</header>`;

/* ================= dashboard ================= */
function dashboard() {
  const st = S.st, ts = X.typeStats();
  const dueV = Object.values(st.voc).filter(X.isDue).length, dueM = Object.values(st.mis).filter(m => !m.fixed && X.isDue(m)).length;
  const rec = PTE.mods.find(m => !(st.read[m.id] || {}).done) || PTE.mods[PTE.mods.length - 1];
  const weak = PTE.ORDER.filter(t => ts[t][1]).sort((a, b) => ts[a][0] / ts[a][1] - ts[b][0] / ts[b][1]).slice(0, 3);
  const done = Object.keys(st.att).length;
  const main = shell("dashboard", `${head("PTE Academic · Reading", "Reading Dashboard", "Exam strategies, all five official Reading task types, academic vocabulary and mock tests — for adult learners at B1–C1.")}
  <div class="dash">
   <section class="dcard big"><h2>Continue learning</h2>${st.last ? `<p>${esc(st.last.label)}</p><a class="btn" href="${esc(st.last.hash)}">Continue →</a>` : `<p>Start with Module 1, or read the methodology first.</p><a class="btn" href="#/module/m1">Start Module 1 →</a> <a class="btn ghost" href="#/method">How PTE Reading works</a>`}</section>
   <section class="dcard"><h2>Vocabulary due today</h2><p class="num">${dueV}</p><p>${Object.keys(st.voc).length} saved words</p><a class="btn ghost sm" href="#/saved/review">Review now</a></section>
   <section class="dcard"><h2>Incorrect answers to revise</h2><p class="num">${dueM}</p><p>${Object.values(st.mis).filter(m => !m.fixed).length} open mistakes</p><a class="btn ghost sm" href="#/mistakes">Mistakes review</a></section>
   <section class="dcard"><h2>Recommended reading</h2><p><b>${esc(rec.title)}</b><br><span class="lv lv-${lvClass(rec.level)}">${esc(rec.level)}</span> ${esc(rec.topic)}</p><a class="btn ghost sm" href="#/module/${rec.id}">Open module</a></section>
   <section class="dcard"><h2>My weakest task types</h2>${weak.length ? `<ol>${weak.map(t => `<li>${esc(T[t].short)} — ${Math.round(ts[t][0] / ts[t][1] * 100)}% <a href="#/tasks/${t}">practise</a></li>`).join("")}</ol>` : "<p>Complete a few tasks to see your weakest types.</p>"}</section>
   <section class="dcard"><h2>So far</h2><p class="num">${done}</p><p>PTE tasks attempted of ${allItems.length + PTE.mocks.reduce((a, m) => a + m.items.length, 0) + PTE.minis.reduce((a, m) => a + m.items.length, 0)}</p><a class="btn ghost sm" href="#/progress">Progress & analytics</a></section>
  </div>
  <h2 class="sh2">Everything in this section</h2>
  <div class="tiles">${SUB.slice(1).map(([k, n]) => `<a class="tile" href="#/${k}"><b>${esc(n)}</b><span>${esc(TILE[k])}</span></a>`).join("")}</div>
  <section class="dcard prof"><h2>Student profile</h2><p>Progress is saved separately for each profile in this browser.</p>
   <div class="row"><label class="sel">Profile <select id="prof">${S.profiles().map(p => `<option${p === S.cur() ? " selected" : ""}>${esc(p)}</option>`).join("")}</select></label>
   <input id="newp" class="inp" placeholder="New profile name" maxlength="30"><button type="button" class="btn ghost sm" id="addp">Add profile</button>
   <button type="button" class="btn ghost sm" id="delp"${S.profiles().length < 2 ? " disabled" : ""}>Delete this profile</button></div></section>
  <section class="dcard"><h2>How to use the modes</h2><ul class="modes"><li><b>Learn</b> — no time limit, vocabulary help, hints, instant feedback, several attempts.</li><li><b>Practice</b> — independent tasks, optional timer (<label><input type="checkbox" id="optT"${S.cfg.timer ? " checked" : ""}> show timer</label>), feedback after you submit.</li><li><b>Exam</b> — used in mock tests: shared countdown, no hints or dictionary, no going back, automatic submission.</li><li><b>Teacher</b> — hide or reveal answers, turn off automatic checking, reveal explanations separately, highlighter, full screen, homework and printable worksheets with separate answer keys.</li></ul></section>`);
  main.querySelector("#prof").onchange = e => { S.use(e.target.value); route(); };
  main.querySelector("#addp").onclick = () => { if (S.add(main.querySelector("#newp").value)) route(); };
  main.querySelector("#delp").onclick = () => { if (confirm(`Delete profile “${S.cur()}” and all its progress?`)) { S.del(S.cur()); route(); } };
  main.querySelector("#optT").onchange = e => { S.cfg.timer = e.target.checked; S.saveCfg(); };
}
const TILE = { library: "8 modules from B1 to C1", method: "Strategies, scoring, worked examples", tasks: "All five official task types", vocab: "Every target word and expression",
  colloc: "Collocations, patterns, prepositions", mini: "8 short thematic tests", mock: "3 full timed Reading tests", mistakes: "Revise what you got wrong",
  saved: "Spaced-repetition word review", progress: "Skills, speed and time management" };

/* ================= library ================= */
const modStats = m => {
  const items = PTE.ORDER.flatMap(t => m.pte[t] || []), att = items.filter(i => S.st.att[i.id]).length;
  const sets = [...Array(12).keys()].filter(k => S.st.sets[m.id + ":" + k]).length, read = (S.st.read[m.id] || {}).done ? 1 : 0;
  return { items: items.length, att, sets, read, pct: Math.round((att + sets + read * 5) / (items.length + 12 + 5) * 100) };
};
function library() {
  const main = shell("library", `${head("PTE Academic", "Reading Library", "Eight thematic modules of increasing difficulty. Each has a long article for intensive reading, 13 PTE-style tasks with their own passages, a Lexis Lab with 30+ lexical units, 12 vocabulary exercise sets and extended reading practice.")}
   <div class="mods">${PTE.mods.map(m => { const s = modStats(m), n = m.lexis.length, ex = s.items + 12 + extCount(m);
     return `<article class="mod"><a href="#/module/${m.id}" class="mod-cv" aria-hidden="true" tabindex="-1">${art(m.img[0].art)}</a>
      <div class="mod-b"><p class="mod-m"><span class="lv lv-${lvClass(m.level)}">${esc(m.level)}</span> Module ${m.n} · ${esc(m.topic)}</p>
      <h2><a href="#/module/${m.id}">${esc(m.title)}</a></h2><p>${esc(m.desc)}</p>
      <p class="mod-f">${m.minutes} min read · ${ex} exercises · ${n} vocabulary items</p>
      <div class="prog"><span class="pbar"><i style="width:${s.pct}%"></i></span> ${s.pct}% complete</div>
      <a class="btn sm" href="#/module/${m.id}">${s.pct ? "Continue" : "Start"}</a></div></article>`; }).join("")}</div>`);
}
const extCount = m => { const e = m.ext; return e.mc.length + e.tfng.length + e.inf.length + e.vic.length + e.head.p.length + e.para.length + e.crit.length + 1 + e.disc.length; };
const art = id => PTE.art[id] ? PTE.art[id]() : "";

/* ================= module ================= */
const TABS = [["read", "Read & Practise"], ["tasks", "PTE Tasks"], ["lexis", "Lexis Lab"], ["vocab", "Vocabulary Practice"]];
function module(id, tab = "read", k) {
  const m = MOD(id); if (!m) return notFound();
  setLast(`#/module/${id}/${tab}${k != null ? "/" + k : ""}`, `Module ${m.n}: ${m.title} — ${(TABS.find(t => t[0] === tab) || TABS[0])[1]}`);
  const main = shell("library", `<header class="ph mh"><p class="eyebrow"><a href="#/library">Reading Library</a> · Module ${m.n} · <span class="lv lv-${lvClass(m.level)}">${esc(m.level)}</span> ${esc(m.topic)}</p><h1>${esc(m.title)}</h1></header>
   <nav class="tabs mtabs" aria-label="Module sections">${TABS.map(([t, n]) => `<a href="#/module/${id}/${t}"${t === tab ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav><div id="mbody"></div>`);
  const b = main.querySelector("#mbody");
  if (tab === "read") readTab(m, b); else if (tab === "tasks") tasksTab(m, b); else if (tab === "lexis") lexisTab(m, b); else if (tab === "vocab") vocabTab(m, b, k);
}

/* ---------- reading workspace ---------- */
function readTab(m, host) {
  const st = S.st, hl = st.hl[m.id] || [], bm = st.bm[m.id] || [], notes = st.notes[m.id] || [];
  const words = PTE.words(m.article.join(" ")), t0 = Date.now(), ann = S.cfg.ann && mode() !== "exam";
  const para = (p, i) => {
    let txt = esc(p); hl.filter(h => h.p === i).forEach(h => { const e = esc(h.text); txt = txt.replace(e, `<mark class="uh">${e}</mark>`); });
    if (ann) txt = X.lexify(txt, m.lexis);
    const img = m.img.filter(im => im.at === i + 1).map(im => `<figure class="fig">${art(im.art)}<figcaption>${esc(im.cap)}</figcaption></figure>`).join("");
    return `<div class="para${bm.includes(i) ? " bmk" : ""}" data-p="${i}"><span class="pn" aria-hidden="true">${i + 1}</span><p>${txt}</p>
      <button type="button" class="ic bm" data-bm="${i}" aria-label="${bm.includes(i) ? "Remove bookmark" : "Bookmark paragraph"} ${i + 1}" aria-pressed="${bm.includes(i)}">🔖</button>
      ${notes.filter(n => n.p === i).map(n => `<p class="unote">📝 <i>“${esc(n.text)}”</i> — ${esc(n.note)}</p>`).join("")}</div>${img}`;
  };
  host.innerHTML = `<div class="ws" style="--l:${S.cfg.split || 56}%">
   <section class="ws-l" aria-label="Reading passage">
    <div class="rtools"><button type="button" class="ic" data-f="-1" aria-label="Smaller text">A−</button><button type="button" class="ic" data-f="1" aria-label="Larger text">A+</button>
     <button type="button" class="btn ghost sm" data-t="hl">🖍 Highlight</button><button type="button" class="btn ghost sm" data-t="note">📝 Note</button>
     <label class="chk"><input type="checkbox" id="annT"${S.cfg.ann ? " checked" : ""}> Vocabulary annotations</label>
     <button type="button" class="btn ghost sm" data-t="focus">⛶ Focus mode</button></div>
    <div class="rprog" aria-hidden="true"><i></i></div>
    <article class="reader" style="font-size:${S.cfg.font}px">
     <p class="rmeta">${words} words · about ${m.minutes} minutes · ${esc(m.level)}</p>
     <figure class="fig hero">${art(m.img[0].art)}<figcaption>${esc(m.img[0].cap)}</figcaption></figure>
     ${m.article.map(para).join("")}
     <div class="rend"><button type="button" class="btn" id="doneRead">✓ I’ve finished reading</button> <span id="wpm">${st.read[m.id] && st.read[m.id].wpm ? `Last time: ${st.read[m.id].wpm} words per minute` : ""}</span></div>
     <details class="fr"><summary>Further reading & sources</summary><ul>${m.sources.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a></li>`).join("")}</ul>
      <p class="tiny">This article is an original text written for language practice, based on the sources above.</p></details>
     ${discussHTML(m)}
    </article>
   </section>
   <div class="ws-bar" role="separator" aria-orientation="vertical" aria-label="Resize panels" tabindex="0"></div>
   <section class="ws-r" aria-label="Exercises"><div id="extp"></div></section></div>`;
  const reader = host.querySelector(".reader");
  host.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { S.cfg.font = Math.max(15, Math.min(26, S.cfg.font + +b.dataset.f)); S.saveCfg(); reader.style.fontSize = S.cfg.font + "px"; });
  host.querySelector("#annT").onchange = e => { S.cfg.ann = e.target.checked; S.saveCfg(); readTab(m, host); };
  const selInfo = () => { const s = getSelection(); if (!s || s.isCollapsed) return null; const p = s.anchorNode.parentElement && s.anchorNode.parentElement.closest(".para"); const text = s.toString().trim(); return p && text ? { p: +p.dataset.p, text: text.slice(0, 300) } : null; };
  host.querySelector('[data-t="hl"]').onclick = () => { const si = selInfo(); if (!si) return alert("Select some text in the article first."); (st.hl[m.id] = hl).push(si); S.save(); readTab(m, host); };
  host.querySelector('[data-t="note"]').onclick = () => { const si = selInfo(); if (!si) return alert("Select the words you want to comment on first."); const note = prompt("Your note:"); if (!note) return; (st.notes[m.id] = notes).push(Object.assign(si, { note })); S.save(); readTab(m, host); };
  host.querySelector('[data-t="focus"]').onclick = () => { document.body.classList.toggle("pte-focus"); const l = host.querySelector(".ws-l"); if (document.body.classList.contains("pte-focus") && l.requestFullscreen) l.requestFullscreen().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen(); };
  document.onfullscreenchange = () => { if (!document.fullscreenElement) document.body.classList.remove("pte-focus"); };
  host.querySelectorAll("[data-bm]").forEach(b => b.onclick = () => { const i = +b.dataset.bm, a = st.bm[m.id] = bm; a.includes(i) ? a.splice(a.indexOf(i), 1) : a.push(i); S.save(); readTab(m, host); });
  host.querySelector("#doneRead").onclick = () => { const secs = (Date.now() - t0) / 1000, wpm = Math.round(words / (secs / 60)); st.read[m.id] = { done: true, secs: Math.round(secs), wpm: Math.min(wpm, 999), ts: Date.now() }; S.save(); host.querySelector("#wpm").textContent = `Reading speed: about ${Math.min(wpm, 999)} words per minute.`; };
  const pr = host.querySelector(".rprog i"), sc = () => { const r = reader.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height)); pr.style.width = (p * 100) + "%"; };
  window.onscroll = sc; reader.onscroll = sc; sc();
  /* resizable panels */
  const ws = host.querySelector(".ws"), bar = host.querySelector(".ws-bar");
  const setL = v => { v = Math.max(30, Math.min(75, v)); ws.style.setProperty("--l", v + "%"); S.cfg.split = Math.round(v); };
  bar.onpointerdown = e => { bar.setPointerCapture(e.pointerId); const r = ws.getBoundingClientRect(); bar.onpointermove = ev => setL((ev.clientX - r.left) / r.width * 100); bar.onpointerup = () => { bar.onpointermove = null; S.saveCfg(); }; };
  bar.onkeydown = e => { if (e.key === "ArrowLeft") setL((S.cfg.split || 56) - 2); if (e.key === "ArrowRight") setL((S.cfg.split || 56) + 2); S.saveCfg(); };
  discussBind(host, m);
  extPanel(m, host.querySelector("#extp"), host);
}

/* ---------- extended reading practice (right panel) ---------- */
function extList(m) {
  const e = m.ext, L2 = [];
  e.mc.forEach(q => L2.push(Object.assign({ k: "mc", g: "Main idea and detail" }, q)));
  e.tfng.forEach(q => L2.push(Object.assign({ k: "tfng", g: "True / False / Not Given" }, q)));
  e.inf.forEach(q => L2.push(Object.assign({ k: "mc", g: "Inference" }, q)));
  e.vic.forEach(q => L2.push(Object.assign({ k: "mc", g: "Vocabulary in context" }, q)));
  e.head.p.forEach(q => L2.push(Object.assign({ k: "head", g: "Paragraph headings", heads: e.head.h }, q)));
  e.para.forEach(q => L2.push(Object.assign({ k: "open", g: "Paraphrasing", q: `Paraphrase this sentence from the article in your own words: “${q.s}”`, min: 10, max: 40 }, q)));
  e.crit.forEach(q => L2.push(Object.assign({ k: "open", g: "Critical thinking", min: 60, max: 120 }, q)));
  L2.push(Object.assign({ k: "open", g: "Summary writing" }, e.sum));
  L2.push({ k: "disc", g: "Discussion questions", items: e.disc });
  return L2;
}
function extPanel(m, host, ws) {
  const list = extList(m); let i = Math.min(+(sessionStorage.getItem("ext:" + m.id) || 0), list.length - 1);
  const saved = S.st.ext[m.id] || (S.st.ext[m.id] = {});
  const L = "ABCDEFG";
  const draw = () => {
    sessionStorage.setItem("ext:" + m.id, i);
    const q = list[i], a = saved[i] || {}, done = a.checked;
    let body = "";
    if (q.k === "mc") body = `<fieldset class="q"><legend>${esc(q.q)}</legend>${q.o.map((o, j) => `<label class="opt ${done ? (j === q.a ? "ok" : a.v === j ? "bad" : "") : ""}"><input type="radio" name="e" value="${j}"${a.v === j ? " checked" : ""}${done ? " disabled" : ""}><span class="ol">${L[j]}</span><span>${esc(o)}</span></label>`).join("")}</fieldset>`;
    if (q.k === "tfng") body = `<p class="stmt">${esc(q.s)}</p><div class="tf">${["T", "F", "NG"].map(v => `<label class="opt ${done ? (v === q.a ? "ok" : a.v === v ? "bad" : "") : ""}"><input type="radio" name="e" value="${v}"${a.v === v ? " checked" : ""}${done ? " disabled" : ""}><span>${{ T: "True", F: "False", NG: "Not Given" }[v]}</span></label>`).join("")}</div>`;
    if (q.k === "head") body = `<p>Choose the best heading for <b>paragraph ${q.para}</b>.</p><fieldset class="q">${q.heads.map((o, j) => `<label class="opt ${done ? (j === q.a ? "ok" : a.v === j ? "bad" : "") : ""}"><input type="radio" name="e" value="${j}"${a.v === j ? " checked" : ""}${done ? " disabled" : ""}><span class="ol">${"i ii iii iv v vi vii".split(" ")[j]}</span><span>${esc(o)}</span></label>`).join("")}</fieldset>`;
    if (q.k === "open") body = `<p>${esc(q.q)}</p><textarea class="ta" rows="6" aria-label="Your answer">${esc(a.v || "")}</textarea><p class="wc tiny"></p>
      ${q.crit ? `<ul class="crit">${q.crit.map(c => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}<details class="model"${done ? " open" : ""}><summary>Model answer</summary><p>${esc(q.model)}</p></details>`;
    if (q.k === "disc") body = `<ol>${q.items.map(d => `<li>${esc(d)}</li>`).join("")}</ol><p class="muted">Talk with a partner or record yourself. Try to use words from the Lexis Lab.</p>`;
    const closed = q.k === "mc" || q.k === "tfng" || q.k === "head";
    host.innerHTML = `<div class="ext"><p class="eyebrow">Extended Reading Practice · not an official PTE task type</p>
      <div class="ext-top"><h2>${esc(q.g)}</h2><span class="pcount">${i + 1} / ${list.length}</span></div>
      <div class="dots small">${list.map((x, j) => `<button type="button" class="dot ${j === i ? "cur" : ""} ${saved[j] && saved[j].checked ? (saved[j].ok === false ? "bad" : "ok") : ""}" data-j="${j}" aria-label="Question ${j + 1}">${j + 1}</button>`).join("")}</div>
      ${body}
      ${closed ? `<div class="evid"><button type="button" class="btn ghost sm" data-a="ev">Use selected text as evidence</button> <span class="evt">${a.ev ? `Your evidence (paragraph ${a.ev.p + 1}): <i>“${esc(a.ev.text.slice(0, 120))}”</i>` : "Select words in the article, then click."}</span></div>` : ""}
      <div class="fbx" aria-live="polite">${done && closed ? `<p class="${a.ok ? "good-box" : "bad-box"}">${a.ok ? "✓ Correct." : "✗ Not quite."} ${q.why ? q.why : ""}</p>${q.ev ? `<p class="muted">Key evidence: paragraph ${q.ev}${a.ev ? (a.ev.p + 1 === q.ev ? " — your evidence is from the right paragraph." : ` — your evidence came from paragraph ${a.ev.p + 1}.`) : ""}</p>` : ""}` : ""}</div>
      <div class="sess-nav">${i ? `<button type="button" class="btn ghost" data-a="prev">← Previous</button>` : ""}
       ${closed && !done && mode() !== "practice" ? `<button type="button" class="btn ghost" data-a="hint">Hint</button>` : ""}
       ${closed && !done ? `<button type="button" class="btn" data-a="check">Check answer</button>` : ""}
       ${q.k === "open" ? `<button type="button" class="btn" data-a="save">Save & compare with model</button>` : ""}
       ${done && closed ? `<button type="button" class="btn ghost" data-a="retry">Try again</button>` : ""}
       ${q.ev ? `<button type="button" class="btn ghost" data-a="show">Show evidence</button>` : ""}
       ${i < list.length - 1 ? `<button type="button" class="btn ghost" data-a="next">Next →</button>` : ""}</div></div>`;
    host.querySelectorAll("[data-j]").forEach(b => b.onclick = () => { i = +b.dataset.j; draw(); });
    host.querySelectorAll("input[name=e]").forEach(r => r.onchange = () => { saved[i] = Object.assign(saved[i] || {}, { v: q.k === "tfng" ? r.value : +r.value }); S.save(); });
    const ta = host.querySelector(".ta"); if (ta) { const wc = () => host.querySelector(".wc").textContent = `${PTE.words(ta.value)} words${q.min ? ` (aim for ${q.min}–${q.max})` : ""}`; ta.oninput = wc; wc(); }
    host.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      const k = b.dataset.a;
      if (k === "prev") i--; if (k === "next") i++;
      if (k === "ev") { const s = getSelection(); const p = s && !s.isCollapsed && s.anchorNode.parentElement.closest(".para"); if (!p) return alert("Select the words in the article that prove your answer."); saved[i] = Object.assign(saved[i] || {}, { ev: { p: +p.dataset.p, text: s.toString().trim() } }); S.save(); }
      if (k === "check") { const v = (saved[i] || {}).v; if (v == null) return alert("Choose an answer first."); saved[i].checked = true; saved[i].ok = v === q.a; S.save(); }
      if (k === "retry") { saved[i] = {}; S.save(); }
      if (k === "save") { saved[i] = { v: ta.value, checked: true }; S.save(); }
      if (k === "hint") { const fb = host.querySelector(".fbx"); fb.innerHTML = `<p class="hintp">💡 Look at paragraph ${q.ev || "?"}${q.k === "tfng" ? ". Ask: does the text say this, say the opposite, or not mention it at all?" : "."}</p>`; flash(ws, q.ev); return; }
      if (k === "show") { flash(ws, q.ev); return; }
      draw();
    });
  };
  draw();
}
function flash(ws, p) { if (!p) return; const el = ws.querySelector(`.para[data-p="${p - 1}"]`); if (!el) return; el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 2200); }

/* ---------- discuss the topic ---------- */
function discussHTML(m) {
  const d = m.discuss;
  return `<details class="disc"><summary>Discuss the Topic</summary>
    <h3>Speaking questions</h3><ol>${d.q.map(q => `<li>${esc(q)}</li>`).join("")}</ol>
    <h3>Debate statements</h3><ul>${d.deb.map(q => `<li>“${esc(q)}”</li>`).join("")}</ul>
    <div class="cta"><button type="button" class="btn ghost sm" data-d="rand">🎲 Random question</button><button type="button" class="btn ghost sm" data-d="voc">Reveal suggested vocabulary</button></div>
    <p class="rq" aria-live="polite"></p><p class="rv" hidden><b>Target expressions:</b> ${d.expr.map(esc).join(" · ")}</p></details>`;
}
function discussBind(host, m) {
  const d = m.discuss, all = d.q.concat(d.deb.map(x => `Agree or disagree: “${x}”`)); let last = -1;
  const r = host.querySelector('[data-d="rand"]'); if (!r) return;
  r.onclick = () => { let k; do { k = Math.floor(Math.random() * all.length); } while (k === last && all.length > 1); last = k; host.querySelector(".rq").textContent = all[k]; };
  host.querySelector('[data-d="voc"]').onclick = () => { host.querySelector(".rv").hidden = false; };
}

/* ---------- PTE tasks tab ---------- */
function itemRow(it, check) {
  const a = S.st.att[it.id], mx = PTE.maxScore(it);
  return `<li class="irow">${check ? `<input type="checkbox" class="pick" value="${esc(it.id)}" aria-label="Select ${esc(it.title || it.id)}">` : ""}
    <span class="it-ic" title="${esc(T[it.type].short)}">${T[it.type].icon}</span><span class="it-n"><b>${esc(it.title || it.id)}</b><span class="muted"> · ${esc(T[it.type].short)}${it.mod ? " · Module " + MOD(it.mod).n : ""}</span></span>
    <span class="it-s">${a ? `${a.best}/${mx}` : "–"}</span><a class="btn ghost sm" href="#/do/${esc(it.id)}">Open</a></li>`;
}
function tasksTab(m, host) {
  host.innerHTML = `<p class="lead">Thirteen PTE-style tasks, each with its own passage. Current mode: <b>${esc(X.modeName(mode()))}</b> (change it at the top).</p>
   <div class="cta"><a class="btn" href="#/run/mod/${m.id}">Start all 13 tasks</a></div>
   ${PTE.ORDER.map(t => `<h3>${esc(T[t].name)} <span class="muted">· ${(m.pte[t] || []).length}</span></h3><ul class="ilist">${(m.pte[t] || []).map(it => itemRow(it)).join("")}</ul>`).join("")}`;
}

/* ---------- Lexis Lab ---------- */
function lexCard(lx, open) {
  const m = MOD(lx.mod), found = m ? PTE.sentenceWith(m.article.join(" ") + " " + PTE.ORDER.flatMap(t => (m.pte[t] || []).map(PTE.plain)).join(" "), PTE.formsOf(lx)) : null;
  const sent = found ? esc(found.s).replace(new RegExp("(" + found.f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "i"), "<mark>$1</mark>") : "";
  return `<article class="lx" id="lx-${esc(X.lexKey(lx.w).replace(/\W+/g, "-"))}"><header><h3>${esc(lx.w)}</h3><span class="ipa">${esc(lx.ipa)}</span>
     <button type="button" class="ic" data-say="${esc(lx.w)}" aria-label="Listen to ${esc(lx.w)}">🔊</button></header>
    <p class="lx-m">${esc(lx.pos)} <span class="cefr">${esc(lx.cefr)}</span> <span class="reg">${esc(lx.reg || "neutral")}</span></p>
    <p class="lx-d">${esc(lx.def)}</p>${lx.ru ? `<details class="ru"><summary>Russian</summary>${esc(lx.ru)}</details>` : ""}
    <details${open ? " open" : ""}><summary>Examples, collocations, word family</summary>
     ${sent ? `<p class="lx-s"><b>From the module:</b> ${sent}</p>` : ""}
     <ul class="lx-ex">${(lx.ex2 || []).map(s => `<li>${esc(s.replace(/\*/g, ""))}</li>`).join("")}</ul>
     ${lx.col && lx.col.length ? `<p><b>Collocations:</b> ${lx.col.map(esc).join(" · ")}</p>` : ""}
     ${lx.syn && lx.syn.length ? `<p><b>Synonyms:</b> ${lx.syn.map(esc).join(", ")}</p>` : ""}
     ${lx.ant && lx.ant.length ? `<p><b>Antonyms:</b> ${lx.ant.map(esc).join(", ")}</p>` : ""}
     ${lx.fam && lx.fam.length ? `<p><b>Word family:</b> ${lx.fam.map(esc).join(" · ")}</p>` : ""}
     ${lx.err ? `<p class="lx-err"><b>Common mistake:</b> ${lx.err}</p>` : ""}</details>
    <button type="button" class="btn sm${X.isSaved(lx.w) ? " ghost" : ""}" data-save="${esc(lx.w)}">${X.isSaved(lx.w) ? "✓ Saved" : "☆ Save word"}</button></article>`;
}
function lexisTab(m, host) {
  const pos = [...new Set(m.lexis.map(l => l.pos.split(" ")[0].replace(/[,;]$/, "")))];
  host.innerHTML = `<p class="lead">${m.lexis.length} lexical units from this module: academic verbs and nouns, adjectives, adverbs, collocations, fixed expressions, phrasal verbs, dependent prepositions and linking expressions.</p>
   <div class="chips" role="group" aria-label="Filter by part of speech"><button type="button" class="chip on" data-p="">All</button>${pos.map(p => `<button type="button" class="chip" data-p="${esc(p)}">${esc(p)}</button>`).join("")}</div>
   <div class="lxg">${m.lexis.map(l => lexCard(l)).join("")}</div>`;
  host.querySelectorAll(".chip").forEach(c => c.onclick = () => { host.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === c));
    host.querySelectorAll(".lx").forEach((el, i) => el.hidden = !!c.dataset.p && !m.lexis[i].pos.startsWith(c.dataset.p)); });
}

/* ---------- vocabulary practice tab ---------- */
function vocabTab(m, host, k) {
  if (k != null && X.SETS[+k]) return X.runSet(host, m, +k);
  host.innerHTML = `<p class="lead">Twelve exercise sets built on this module’s Lexis Lab. Results feed into your Progress and difficult-words list.</p>
   <ol class="sets">${X.SETS.map(([kind, n], i) => { const r = S.st.sets[m.id + ":" + i], sz = X.setSize(X.buildSet(m, kind));
     return `<li><a href="#/module/${m.id}/vocab/${i}"><b>${i + 1}. ${esc(n)}</b><span>${sz} questions${r ? ` · best ${r.best}/${r.max}` : ""}</span></a></li>`; }).join("")}</ol>`;
}

/* ================= running items ================= */
function runItems(items, title, opts = {}) {
  const main = shell(opts.active || "tasks", `<div id="run"></div>`);
  const m = mode();
  X.runSession(main.querySelector("#run"), Object.assign({ title, items, mode: opts.mode || m, lexisFor: it => it.mod ? MOD(it.mod).lexis : null, ctx: opts.ctx || "" }, opts));
}

/* ================= practice by task type ================= */
function tasks(type) {
  type = T[type] ? type : "fib";
  const list = allItems.filter(i => i.type === type);
  const main = shell("tasks", `${head("PTE Academic", "Practice by Task Type", "Choose a task type, then practise all items or a selection. In Teacher mode you can build homework and print worksheets with separate answer keys.")}
   <nav class="tabs" aria-label="Task types">${PTE.ORDER.map(t => `<a href="#/tasks/${t}"${t === type ? ' aria-current="page"' : ""}>${T[t].icon} ${esc(T[t].short)}</a>`).join("")}</nav>
   <section class="tinfo"><h2>${esc(T[type].name)}</h2><p>${esc(TINFO[type])}</p><p class="muted">Passage length: up to ${T[type].limit} words · <a href="#/method/tasks">How to approach this task</a> · <a href="#/method/walk">Worked examples</a></p></section>
   <div class="cta"><button type="button" class="btn" data-a="all">Practise all ${list.length}</button><button type="button" class="btn ghost" data-a="sel">Practise selected</button><button type="button" class="btn ghost" data-a="new">Only unattempted</button>
    ${S.cfg.teacher ? `<button type="button" class="btn ghost" data-a="hw">Homework link</button><button type="button" class="btn ghost" data-a="ws">Worksheet (PDF)</button><button type="button" class="btn ghost" data-a="key">Answer key (PDF)</button>` : ""}</div>
   <p class="hwout"></p>
   <ul class="ilist">${list.map(it => itemRow(it, true)).join("")}</ul>`);
  const picked = () => [...main.querySelectorAll(".pick:checked")].map(c => c.value);
  main.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
    const a = b.dataset.a, sel = picked();
    if (a === "all") return go("#/run/type/" + type);
    if (a === "new") { const ids = list.filter(i => !S.st.att[i.id]).map(i => i.id); return ids.length ? go("#/run/ids/" + ids.join(",")) : alert("You have attempted all of them."); }
    if (!sel.length) return alert("Tick the exercises you want first.");
    if (a === "sel") go("#/run/ids/" + sel.join(","));
    if (a === "hw") { const url = location.href.split("#")[0] + "#/hw/" + sel.join(","); main.querySelector(".hwout").innerHTML = `Homework link: <input class="inp wide" readonly value="${esc(url)}"> <span class="muted">Students open it in their own browser; their results stay in their profile.</span>`; main.querySelector(".hwout input").select(); }
    if (a === "ws") go("#/print/0/" + sel.join(","));
    if (a === "key") go("#/print/1/" + sel.join(","));
  });
}
const go = h => { location.hash = h; };
const TINFO = {
  fib: "A passage of up to 200 words with 4–6 gaps; each gap has a dropdown with four options. It tests vocabulary, collocations, grammar and word forms. One point per correct gap. In the real test this task also contributes to your Writing score.",
  mcm: "A passage of up to 350 words and one question with several options; more than one is correct. +1 for each correct choice, −1 for each incorrect choice, never below zero.",
  ro: "Four or five text boxes in random order; restore the original paragraph. One point for each correctly ordered adjacent pair.",
  dd: "A short passage of up to 80 words with 3–5 gaps and a word bank with extra distractors. One point per correct gap.",
  mcs: "A short passage of up to 110 words and one question with four options; only one is correct. One point for the correct answer."
};

/* ================= academic vocabulary ================= */
function vocab(word) {
  const all = Object.values(X.LEX);
  const main = shell("vocab", `${head("PTE Academic", "Academic Vocabulary", `${all.length} target words and expressions from the eight modules, with pronunciation, definitions, collocations, word families and common mistakes.`)}
   <div class="filters"><input class="inp" id="q" type="search" placeholder="Search words, definitions, collocations…" aria-label="Search vocabulary">
    <label class="sel">Module <select id="fm"><option value="">All</option>${PTE.mods.map(m => `<option value="${m.id}">${m.n}. ${esc(m.title)}</option>`).join("")}</select></label>
    <label class="sel">CEFR <select id="fc"><option value="">All</option>${["B1", "B2", "C1", "C2"].map(c => `<option>${c}</option>`).join("")}</select></label></div>
   <p class="muted" id="cnt"></p><div class="lxg" id="g"></div>`);
  const g = main.querySelector("#g");
  const draw = () => {
    const q = main.querySelector("#q").value.toLowerCase(), fm = main.querySelector("#fm").value, fc = main.querySelector("#fc").value;
    const L2 = all.filter(l => (!fm || l.mod === fm) && (!fc || l.cefr === fc) && (!q || (l.w + " " + l.def + " " + (l.col || []).join(" ")).toLowerCase().includes(q)));
    main.querySelector("#cnt").textContent = `${L2.length} entries`;
    g.innerHTML = L2.slice(0, 120).map(l => lexCard(l, word && X.lexKey(word) === X.lexKey(l.w))).join("") + (L2.length > 120 ? `<p class="muted">Showing 120 of ${L2.length}. Use search or filters to narrow down.</p>` : "");
  };
  if (word) main.querySelector("#q").value = word;
  ["#q", "#fm", "#fc"].forEach(s => main.querySelector(s).oninput = draw);
  draw();
}

/* ================= collocations & lexical patterns ================= */
function colloc() {
  const preps = PTE.mods.flatMap(m => (m.vocab.prep || []).map(p => Object.assign({ m: m.n }, p)));
  const main = shell("colloc", `${head("PTE Academic", "Collocations & Lexical Patterns", "Collocations are words that naturally go together. Many PTE dropdown and drag-and-drop gaps test them: several options are grammatically possible, but only one sounds natural to an expert user.")}
   <section class="cpat"><h2>Five patterns to notice</h2><table class="tbl"><thead><tr><th>Pattern</th><th>Examples</th></tr></thead><tbody>
    <tr><td>verb + noun</td><td>conduct research · allocate resources · pose a threat · draw a conclusion · raise awareness</td></tr>
    <tr><td>adjective + noun</td><td>considerable evidence · widespread concern · sustainable development · cognitive performance</td></tr>
    <tr><td>noun + preposition</td><td>an impact on · a rise in · demand for · access to · a lack of</td></tr>
    <tr><td>verb + preposition</td><td>contribute to · depend on · result in · account for · be associated with</td></tr>
    <tr><td>adverb + adjective / verb</td><td>highly unlikely · significantly reduce · closely linked · widely accepted</td></tr></tbody></table></section>
   <section><h2>Quick collocation drill</h2><p class="muted">Ten random collocations from all modules.</p><div id="drill"></div></section>
   <section><h2>Dependent prepositions</h2><table class="tbl"><thead><tr><th>Expression</th><th>Preposition</th><th>Module</th></tr></thead><tbody>${preps.map(p => `<tr><td>${esc(p.s.replace("_____", "…"))}</td><td><details><summary>show</summary>${esc(p.a.join(" / "))}</details></td><td>${p.m}</td></tr>`).join("")}</tbody></table></section>
   <section><h2>Collocations by module</h2>${PTE.mods.map(m => `<details class="cmod"><summary>Module ${m.n}: ${esc(m.title)}</summary><ul class="cl">${m.lexis.filter(l => l.col && l.col.length).map(l => `<li><button type="button" class="vw" data-w="${esc(l.w)}">${esc(l.w)}</button>: ${l.col.map(esc).join(" · ")}</li>`).join("")}</ul></details>`).join("")}</section>`);
  drill(main.querySelector("#drill"));
}
function drill(host) {
  const qs = PTE.shuffle(PTE.mods.flatMap(m => X.buildSet(m, "colloc").qs), Date.now() % 997).slice(0, 10), L = "ABCD";
  host.innerHTML = qs.map((q, i) => `<fieldset class="vqi" data-i="${i}"><legend><span class="qn">${i + 1}</span> ${q.q}</legend>${q.o.map((o, j) => `<label class="opt"><input type="radio" name="d${i}" value="${j}"><span class="ol">${L[j]}</span><span>${esc(o)}</span></label>`).join("")}<div class="why" hidden></div></fieldset>`).join("") +
    `<div class="cta"><button type="button" class="btn" data-a="c">Check</button><button type="button" class="btn ghost" data-a="n">New drill</button></div><p class="res"></p>`;
  host.querySelector('[data-a="n"]').onclick = () => drill(host);
  host.querySelector('[data-a="c"]').onclick = () => { let got = 0; host.querySelectorAll(".vqi").forEach(el => { const q = qs[+el.dataset.i], c = el.querySelector("input:checked"), ok = c && +c.value === q.a; if (ok) got++;
    el.classList.add(ok ? "ok" : "bad"); const w = el.querySelector(".why"); w.hidden = false; w.innerHTML = `${ok ? "✓" : "✗"} ${q.why}`; }); host.querySelector(".res").textContent = `${got} / ${qs.length}`; };
}

/* ================= mocks ================= */
function mockList(kind) {
  const list = kind === "mock" ? PTE.mocks : PTE.minis;
  const main = shell(kind, `${head("PTE Academic", kind === "mock" ? "Full Reading Mock Tests" : "Mini Mock Tests",
    kind === "mock" ? "Three complete Reading tests with previously unseen passages, following the official task distribution (Fill in the Blanks dropdown 5–6, Multiple Answers 2–3, Reorder 2–3, Drag & Drop 4–5, Single Answer 2–3) and a single shared timer." :
      "Eight shorter thematic tests: one or two items of each official task type with a shared timer. Ideal for homework or the end of a lesson.")}
   <div class="note-box"><b>Exam mode rules:</b> one shared countdown for the whole test · no hints, dictionary or vocabulary highlighting · no feedback until the end · you cannot return to a submitted question · answers are submitted automatically when time runs out. Your result is a practice score, not an official PTE score.</div>
   <div class="mocks">${list.map(mk => { const r = S.st.mocks[mk.id]; const cnt = {}; mk.items.forEach(i => cnt[i.type] = (cnt[i.type] || 0) + 1);
     return `<article class="mock"><h2>${esc(mk.title)}</h2><p class="muted">${mk.items.length} questions · ${Math.round(mk.secs / 60)} minutes${mk.topic ? " · " + esc(mk.topic) : ""}</p>
      <p class="tiny">${PTE.ORDER.filter(t => cnt[t]).map(t => `${esc(T[t].short)}: ${cnt[t]}`).join(" · ")}</p>
      ${r ? `<p>Best: <b>${r.best}%</b> · last ${r.last}% (${new Date(r.ts).toLocaleDateString()})</p>` : ""}<a class="btn" href="#/${kind}/${mk.id}">Start test</a></article>`; }).join("")}</div>`);
}
function runMock(kind, id) {
  const mk = (kind === "mock" ? PTE.mocks : PTE.minis).find(x => x.id === id); if (!mk) return notFound();
  const main = shell(kind, `<div id="run"><section class="pre"><h1>${esc(mk.title)}</h1><p>${mk.items.length} questions · shared timer: <b>${Math.round(mk.secs / 60)} minutes</b>.</p>
    <ul><li>The timer starts when you click <b>Begin</b>.</li><li>Click <b>Next</b> to submit each answer — you cannot go back.</li><li>In Multiple Answers, wrong choices cost points: do not guess wildly.</li></ul>
    <button type="button" class="btn" id="go">Begin</button> <a class="btn ghost" href="#/${kind}">Back</a></section></div>`);
  main.querySelector("#go").onclick = () => X.runSession(main.querySelector("#run"), { title: mk.title, items: mk.items, mode: "exam", secs: mk.secs, ctx: kind + ":" + id,
    onFinish: sm => { const raw = sm.res.reduce((a, r) => a + (r ? r.score : 0), 0), max = sm.items.reduce((a, it) => a + PTE.maxScore(it), 0), p = Math.round(raw / max * 100); const r = S.st.mocks[id] || {}; S.st.mocks[id] = { best: Math.max(r.best || 0, p), last: p, ts: Date.now(), n: (r.n || 0) + 1, raw, max, secs: Math.round(sm.total) }; S.save(); } });
}

/* ================= mistakes ================= */
function mistakes(sub) {
  const mis = Object.entries(S.st.mis).filter(([, m]) => !m.fixed);
  if (sub === "review") { const ids = mis.filter(([, m]) => X.isDue(m)).map(([id]) => id); const items = ids.map(PTE.findItem).filter(Boolean);
    if (!items.length) { shell("mistakes", `${head("Mistakes Review", "Nothing due right now", "Incorrect answers come back after 1, 3, 7, 14 and 30 days. Well done!")}<a class="btn" href="#/mistakes">Back</a>`); return; }
    return runItems(items, "Revision: my incorrect answers", { active: "mistakes", mode: "learn", ctx: "revision" }); }
  const ts = X.typeStats(), cats = {};
  mis.forEach(([, m]) => (m.tags || []).forEach(t => cats[t] = (cats[t] || 0) + 1));
  const due = mis.filter(([, m]) => X.isDue(m)).length;
  const main = shell("mistakes", `${head("PTE Academic", "Mistakes Review", "Every incorrect answer is categorised automatically and scheduled for spaced revision.")}
   <div class="dash"><section class="dcard"><h2>My incorrect answers</h2><p class="num">${mis.length}</p><p>${due} due for revision today</p>${due ? `<a class="btn sm" href="#/mistakes/review">Start revision session</a>` : ""}</section>
    <section class="dcard"><h2>Mistake categories</h2>${Object.keys(cats).length ? `<ul>${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<li>${esc(PTE.SKILLS[t] || t)}: ${n} <a href="#/pattern/${t}">practise</a></li>`).join("")}</ul>` : "<p>No mistakes yet.</p>"}</section>
    <section class="dcard"><h2>My weakest task types</h2><table class="tbl small">${PTE.ORDER.filter(t => ts[t][1]).sort((a, b) => ts[a][0] / ts[a][1] - ts[b][0] / ts[b][1]).map(t => `<tr><td><a href="#/tasks/${t}">${esc(T[t].short)}</a></td><td>${X.bar(ts[t][0], ts[t][1])}</td></tr>`).join("") || "<tr><td>No data yet.</td></tr>"}</table></section></div>
   <h2 class="sh2">All open mistakes</h2><ul class="ilist">${mis.sort((a, b) => b[1].last - a[1].last).map(([id, m]) => { const it = PTE.findItem(id); return it ? itemRow(it).replace('</span><span class="it-s">', ` · ${m.n}× wrong · ${(m.tags || []).map(t => esc(PTE.SKILLS[t] || t)).join(", ")}${X.isDue(m) ? " · <b>due</b>" : ""}</span><span class="it-s">`) : ""; }).join("") || "<li>No open mistakes. 🎉</li>"}</ul>`);
}

/* ================= saved vocabulary ================= */
function saved(sub) {
  const voc = Object.entries(S.st.voc).filter(([k]) => X.LEX[k]);
  if (sub === "review") return review(voc.filter(([, v]) => X.isDue(v)));
  const due = voc.filter(([, v]) => X.isDue(v)), diff = voc.filter(([, v]) => v.difficult || v.fails);
  const main = shell("saved", `${head("PTE Academic", "Saved Vocabulary", "Words you save from passages, cards and exercises come back for review on a spaced-repetition schedule (1, 3, 7, 14, 30, 60 days).")}
   <div class="dash"><section class="dcard"><h2>Vocabulary due today</h2><p class="num">${due.length}</p>${due.length ? `<a class="btn sm" href="#/saved/review">Start review</a>` : "<p>All caught up.</p>"}</section>
    <section class="dcard"><h2>My difficult words</h2><p class="num">${diff.length}</p><p>Words you got wrong in exercises are added here automatically.</p></section>
    <section class="dcard"><h2>Recommended reading</h2><p>Words from your saved list appear in:</p><ul>${[...new Set(voc.map(([k]) => X.LEX[k].mod))].slice(0, 4).map(id => `<li><a href="#/module/${id}">${esc(MOD(id).title)}</a></li>`).join("") || "<li>Save some words first.</li>"}</ul></section></div>
   ${diff.length ? `<h2 class="sh2">My difficult words</h2><div class="lxg">${diff.map(([k]) => lexCard(X.LEX[k])).join("")}</div>` : ""}
   <h2 class="sh2">All saved words (${voc.length})</h2><div class="lxg">${voc.map(([k]) => lexCard(X.LEX[k])).join("") || "<p>Click any highlighted word in a passage, or the Save button on a vocabulary card.</p>"}</div>`);
}
function review(list) {
  const main = shell("saved", `<div id="rv"></div>`), host = main.querySelector("#rv");
  if (!list.length) { host.innerHTML = `${head("Saved Vocabulary", "Nothing due today", "Come back tomorrow, or save more words.")}<a class="btn" href="#/saved">Back</a>`; return; }
  let i = 0, got = 0;
  const step = () => {
    if (i >= list.length) { host.innerHTML = `${head("Review complete", `${got} / ${list.length} recalled`, "Words you missed will come back tomorrow.")}<a class="btn" href="#/saved">Back to saved words</a>`; return; }
    const [k, v] = list[i], lx = X.LEX[k], m = MOD(lx.mod);
    const ex = (lx.ex2 || [])[0] ? lx.ex2[0].replace(/\*[^*]+\*/, "_____") : "";
    host.innerHTML = `<section class="flash-card"><p class="eyebrow">Vocabulary review · ${i + 1} of ${list.length} · box ${v.box || 0}</p>
     <p class="fc-d">${esc(lx.def)}</p>${lx.ru ? `<p class="ru">${esc(lx.ru)}</p>` : ""}${ex ? `<p class="muted">${esc(ex)}</p>` : ""}<p class="muted">${esc(lx.pos)} · starts with “${esc(lx.w[0])}”</p>
     <input class="inp" id="ans" autocomplete="off" spellcheck="false" aria-label="Type the word"> <button type="button" class="btn" id="chk">Check</button>
     <div id="out" aria-live="polite"></div></section>`;
    const inp = host.querySelector("#ans"); inp.focus();
    const chk = () => { const ok = inp.value.trim().toLowerCase() === lx.w.toLowerCase(); if (ok) got++; X.srs(v, ok); if (ok && v.box >= 3) v.difficult = false; S.save();
      host.querySelector("#out").innerHTML = `<p class="${ok ? "good-box" : "bad-box"}">${ok ? "✓" : "✗"} <b>${esc(lx.w)}</b> ${esc(lx.ipa)} <button type="button" class="ic" data-say="${esc(lx.w)}">🔊</button> — next review in ${[0, 1, 3, 7, 14, 30, 60][v.box]} day(s).</p><button type="button" class="btn" id="nx">Next</button>`;
      host.querySelector("#chk").disabled = true; const nx = host.querySelector("#nx"); nx.focus(); nx.onclick = () => { i++; step(); }; };
    host.querySelector("#chk").onclick = chk; inp.onkeydown = e => { if (e.key === "Enter") chk(); };
  };
  step();
}

/* ================= progress ================= */
const AREAS = [["comp", ["comp"]], ["vocab", ["vocab"]], ["colloc", ["colloc"]], ["grammar", ["grammar", "form", "prep"]], ["cohesion", ["cohesion", "link"]], ["sequence", ["sequence"]], ["inference", ["inference"]], ["paraphrase", ["paraphrase"]]];
const PACE = { fib: 150, mcm: 150, ro: 120, dd: 90, mcs: 90 };
function progress() {
  const sk = X.skillStats(), ts = X.typeStats(), st = S.st;
  const reads = Object.entries(st.read).filter(([, r]) => r.wpm), avgW = reads.length ? Math.round(reads.reduce((a, [, r]) => a + r.wpm, 0) / reads.length) : 0;
  const cnt = {}; st.hist.forEach(h => cnt[h.type] = (cnt[h.type] || 0) + 1);
  const main = shell("progress", `${head("PTE Academic", "Progress & Analytics", `Profile: <b>${esc(S.cur())}</b>. Everything below is calculated from your own attempts in this browser.`)}
   <section><h2>Skill areas</h2><table class="tbl"><tbody>${AREAS.map(([k, tags]) => { const a = tags.reduce((s, t) => s + (sk[t] ? sk[t][0] : 0), 0), b = tags.reduce((s, t) => s + (sk[t] ? sk[t][1] : 0), 0);
     return `<tr><td>${esc(k === "grammar" ? "Grammar in context" : PTE.SKILLS[k])}</td><td>${b ? X.bar(a, b) : '<span class="muted">no data yet</span>'}</td><td class="muted">${b ? a + "/" + b : ""}</td></tr>`; }).join("")}
     <tr><td>Reading speed</td><td>${avgW ? `${avgW} words per minute (average of ${reads.length} article${reads.length > 1 ? "s" : ""})` : '<span class="muted">Click “I’ve finished reading” after an article</span>'}</td><td></td></tr>
     <tr><td>Time management</td><td>${PTE.ORDER.filter(t => cnt[t]).map(t => { const avg = ts[t][2] / cnt[t]; return `${esc(T[t].short)}: ${X.fmt(avg)} <span class="${avg > PACE[t] ? "bad-t" : "ok-t"}">(${avg > PACE[t] ? "slower than" : "within"} suggested ${X.fmt(PACE[t])})</span>`; }).join("<br>") || '<span class="muted">no data yet</span>'}</td><td></td></tr></tbody></table>
     <p class="tiny muted">Suggested pace is our recommendation for preparation, not an official Pearson rule. The real Reading section has one shared timer.</p></section>
   <section><h2>Task types</h2><table class="tbl"><thead><tr><th>Type</th><th>Attempts</th><th>Accuracy</th><th>Average time</th></tr></thead><tbody>${PTE.ORDER.map(t => `<tr><td>${esc(T[t].short)}</td><td>${cnt[t] || 0}</td><td>${ts[t][1] ? X.bar(ts[t][0], ts[t][1]) : "–"}</td><td>${cnt[t] ? X.fmt(ts[t][2] / cnt[t]) : "–"}</td></tr>`).join("")}</tbody></table></section>
   <section><h2>Modules</h2><table class="tbl"><thead><tr><th>Module</th><th>Article</th><th>PTE tasks</th><th>Vocabulary sets</th><th>Extended reading</th></tr></thead><tbody>${PTE.mods.map(m => { const s = modStats(m), e = Object.values(st.ext[m.id] || {}).filter(x => x.checked).length;
     return `<tr><td><a href="#/module/${m.id}">${m.n}. ${esc(m.title)}</a></td><td>${s.read ? "✓" + (st.read[m.id].wpm ? ` ${st.read[m.id].wpm} wpm` : "") : "–"}</td><td>${s.att}/${s.items}</td><td>${s.sets}/12</td><td>${e}/${extCount(m)}</td></tr>`; }).join("")}</tbody></table></section>
   <section><h2>Mock tests</h2>${Object.keys(st.mocks).length ? `<table class="tbl"><tbody>${Object.entries(st.mocks).map(([id, r]) => { const mk = PTE.mocks.concat(PTE.minis).find(x => x.id === id); return `<tr><td>${esc(mk ? mk.title : id)}</td><td>last ${r.raw}/${r.max} (${r.last}%)</td><td>best ${r.best}%</td><td>${X.fmt(r.secs)}</td></tr>`; }).join("")}</tbody></table>` : "<p class='muted'>No mock tests taken yet.</p>"}
   <p class="note-box">Practice percentages show how many points you earned under official PTE scoring rules. They are not converted to the official 10–90 PTE scale.</p></section>
   <section><h2>Continue learning</h2><p>${st.last ? `<a class="btn" href="${esc(st.last.hash)}">${esc(st.last.label)}</a>` : `<a class="btn" href="#/library">Open the library</a>`} <a class="btn ghost" href="#/mistakes">Mistakes review</a> <a class="btn ghost" href="#/saved">Saved vocabulary</a></p>
   <p><button type="button" class="btn ghost sm" id="reset">Reset progress for this profile</button></p></section>`);
  main.querySelector("#reset").onclick = () => { if (confirm("Delete all progress for this profile?")) { S.reset(); route(); } };
}

/* ================= practise this pattern ================= */
const PATTERN_SETS = { colloc: [2, 5, 9], prep: [6], form: [3], grammar: [3], vocab: [1, 4, 11], paraphrase: [7], comp: [], inference: [], cohesion: [], sequence: [], link: [] };
function pattern(tag) {
  const items = PTE.shuffle(allItems.filter(i => PTE.tagsOf(i).includes(tag)), Date.now() % 1000).sort((a, b) => (S.st.att[a.id] ? 1 : 0) - (S.st.att[b.id] ? 1 : 0)).slice(0, 6);
  const sets = PATTERN_SETS[tag] || [];
  const main = shell("tasks", `${head("Practise this pattern", esc(PTE.SKILLS[tag] || tag), `Six PTE items that test this skill${sets.length ? ", plus matching vocabulary exercises" : ""}.`)}
   <div class="cta"><a class="btn" href="#/run/ids/${items.map(i => i.id).join(",")}">Start ${items.length} PTE items</a>${PTE.REVISE[tag] ? ` <a class="btn ghost" href="#/${PTE.REVISE[tag][0]}">Revise: ${esc(PTE.REVISE[tag][1])}</a>` : ""}</div>
   ${sets.length ? `<h2 class="sh2">Vocabulary exercises for this pattern</h2><ul class="sets">${PTE.mods.map(m => sets.map(k => `<li><a href="#/module/${m.id}/vocab/${k}"><b>${esc(X.SETS[k][1])}</b><span>Module ${m.n}: ${esc(m.title)}</span></a></li>`).join("")).join("")}</ul>` : ""}`);
}

/* ================= methodology ================= */
function method(sub, id) {
  const M = PTE.method;
  if (sub === "walk" && id) return walk(id);
  if (sub === "walk") {
    shell("method", `${head("<a href='#/method'>Reading Methodology</a>", "Interactive worked examples", "Step-by-step walkthroughs for every official task type: read the question, find the evidence, use grammar and vocabulary clues, eliminate, choose, review.")}
     ${PTE.ORDER.map(t => `<h2 class="sh2">${esc(T[t].name)}</h2><ul class="sets">${PTE.walks.filter(w => w.item.type === t).map(w => `<li><a href="#/method/walk/${w.id}"><b>${esc(w.title)}</b><span>${esc(w.skill || "")}</span></a></li>`).join("")}</ul>`).join("")}`);
    return;
  }
  const les = sub && M.lessons.find(l => l.id === sub);
  if (!les) {
    shell("method", `${head("PTE Academic", "PTE Reading Academy", M.intro)}
     <div class="tiles">${M.lessons.map(l => `<a class="tile" href="#/method/${l.id}"><b>${esc(l.n)} ${esc(l.title)}</b><span>${esc(l.lead)}</span></a>`).join("")}
      <a class="tile" href="#/method/walk"><b>5.8 Interactive worked examples</b><span>${PTE.walks.length} guided walkthroughs, at least three for each task type</span></a></div>`);
    return;
  }
  const i = M.lessons.indexOf(les);
  const main = shell("method", `${head(`<a href="#/method">PTE Reading Academy</a> · ${esc(les.n)}`, esc(les.title), esc(les.lead))}<div class="lesson">${les.blocks.map((b, k) => block(b, k)).join("")}</div>
    <div class="cta">${i ? `<a class="btn ghost" href="#/method/${M.lessons[i - 1].id}">← ${esc(M.lessons[i - 1].title)}</a>` : ""}${i < M.lessons.length - 1 ? `<a class="btn" href="#/method/${M.lessons[i + 1].id}">${esc(M.lessons[i + 1].title)} →</a>` : `<a class="btn" href="#/method/walk">Worked examples →</a>`}</div>`);
  bindBlocks(main, les.blocks);
}
function block(b, k) {
  if (!b.w) return `<section class="lb">${b.h ? `<h2>${esc(b.h)}</h2>` : ""}${b.html}</section>`;
  const L = "ABCDEF";
  let inner = "";
  if (b.w === "hl") inner = `<p class="wi">${esc(b.instr)}</p><p class="hltext">${b.s.map((s, i) => `<button type="button" class="hs" data-i="${i}">${esc(s)}</button>`).join(" ")}</p>`;
  if (b.w === "kw") inner = `<p class="wi">${esc(b.instr)}</p><p class="kwtext">${b.text.split(/(\s+)/).map(t => /^\s+$/.test(t) ? t : `<button type="button" class="kt">${esc(t)}</button>`).join("")}</p>`;
  if (b.w === "mc") inner = `<p class="wi">${esc(b.q)}</p>${b.o.map((o, i) => `<label class="opt"><input type="radio" name="w${k}" value="${i}"><span class="ol">${L[i]}</span><span>${esc(o)}</span></label>`).join("")}`;
  if (b.w === "pair") inner = `<p class="wi">Which is the natural expression?</p><div class="pair">${PTE.shuffle([b.good, b.bad], PTE.hash(b.good)).map(o => `<button type="button" class="btn ghost pr" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  if (b.w === "pos") inner = `<p class="wi">${esc(b.s)}</p><p>Step 1 — what part of speech is missing?</p><div class="pair">${["noun", "verb", "adjective", "adverb"].map(o => `<button type="button" class="btn ghost ps" data-v="${o}">${o}</button>`).join("")}</div><div class="pos2" hidden><p>Step 2 — now choose the word:</p>${b.o.map((o, i) => `<label class="opt"><input type="radio" name="w${k}" value="${i}"><span class="ol">${L[i]}</span><span>${esc(o)}</span></label>`).join("")}</div>`;
  return `<section class="lb widget" data-k="${k}">${b.h ? `<h3>${esc(b.h)}</h3>` : ""}${inner}<div class="cta"><button type="button" class="btn sm" data-c="${k}">Check</button></div><div class="why" hidden></div></section>`;
}
function bindBlocks(main, blocks) {
  main.querySelectorAll(".widget").forEach(sec => {
    const b = blocks[+sec.dataset.k], why = sec.querySelector(".why");
    sec.querySelectorAll(".hs,.kt").forEach(x => x.onclick = () => x.classList.toggle("on"));
    sec.querySelectorAll(".pr").forEach(x => x.onclick = () => { sec.querySelectorAll(".pr").forEach(y => y.classList.remove("on")); x.classList.add("on"); });
    sec.querySelectorAll(".ps").forEach(x => x.onclick = () => { sec.querySelectorAll(".ps").forEach(y => y.classList.remove("on", "ok", "bad")); x.classList.add("on", x.dataset.v === b.a ? "ok" : "bad"); sec.querySelector(".pos2").hidden = false; });
    const show = (ok, txt) => { why.hidden = false; why.className = "why " + (ok ? "good-box" : "bad-box"); why.innerHTML = (ok ? "✓ " : "✗ ") + txt; };
    sec.querySelector("[data-c]").onclick = () => {
      if (b.w === "hl") { const on = [...sec.querySelectorAll(".hs.on")].map(x => +x.dataset.i); const ok = on.length === b.a.length && b.a.every(i => on.includes(i)); sec.querySelectorAll(".hs").forEach(x => x.classList.toggle("key", b.a.includes(+x.dataset.i))); show(ok, b.why); }
      if (b.w === "kw") { const on = [...sec.querySelectorAll(".kt.on")].map(x => x.textContent.toLowerCase().replace(/[^a-z-]/g, "")); const hit = b.a.filter(a => on.includes(a)).length;
        sec.querySelectorAll(".kt").forEach(x => x.classList.toggle("key", b.a.includes(x.textContent.toLowerCase().replace(/[^a-z-]/g, "")))); show(hit >= Math.ceil(b.a.length * .6) && on.length <= b.a.length + 3, `You found ${hit} of ${b.a.length} key words. ${b.why}`); }
      if (b.w === "mc" || b.w === "pos") { const c = sec.querySelector("input:checked"); show(c && +c.value === b.ans, b.why); }
      if (b.w === "pair") { const c = sec.querySelector(".pr.on"); show(c && c.dataset.v === b.good, b.why); }
    };
  });
}
function walk(id) {
  const w = PTE.walks.find(x => x.id === id); if (!w) return notFound();
  const it = w.item; let step = 0;
  const STAGES = ["Read the question", "Identify the relevant information", "Examine grammatical and lexical clues", "Eliminate unsuitable options", "Select the most appropriate answer", "Review the explanation"];
  const main = shell("method", `${head(`<a href="#/method/walk">Worked examples</a> · ${esc(T[it.type].short)}`, esc(w.title), esc(w.skill || ""))}<div class="walk"><div class="wk-item"></div><aside class="wk-side"></aside></div>`);
  const box = main.querySelector(".wk-item"), side = main.querySelector(".wk-side");
  const ctl = X.renderItem(it, box, { mode: "practice" });
  const draw = () => {
    const s = w.steps[step];
    /* progressive highlighting: everything up to this step */
    box.querySelectorAll("mark.wk").forEach(mk => mk.replaceWith(...mk.childNodes));
    w.steps.slice(0, step + 1).forEach(st => (st.hl || []).forEach(h => markPhrase(box, h.p, h.n)));
    box.querySelectorAll(".opt,.ro-box").forEach(o => o.classList.remove("elim"));
    w.steps.slice(0, step + 1).forEach(st => (st.elim || []).forEach(i => { const o = box.querySelector(`.opt[data-i="${i}"]`); if (o) o.classList.add("elim"); }));
    if (step >= 4) { const sol = it.type === "fib" ? PTE.parseFib(it.text).filter(x => x.gap != null).map(g => g.a) : it.type === "dd" ? PTE.parseDd(it).answers : it.type === "ro" ? it.items.map((_, i) => i) : it.answer;
      const c2 = X.renderItem(it, box, { mode: "practice", saved: sol }); c2.lock(); c2.mark(PTE.score(it, sol));
      w.steps.slice(0, step + 1).forEach(st => (st.hl || []).forEach(h => markPhrase(box, h.p, h.n))); if (step === 5) box.insertAdjacentHTML("beforeend", `<div class="expl">${c2.explain(null)}</div>`); }
    side.innerHTML = `<ol class="stages">${STAGES.map((n, i) => `<li class="${i === step ? "cur" : i < step ? "done" : ""}"><button type="button" data-s="${i}">${i + 1}. ${n}</button></li>`).join("")}</ol>
      <div class="stage-t"><h3>${step + 1}. ${STAGES[step]}</h3>${s.txt}</div>
      <p class="tiny muted">Highlighted words are clickable notes.</p>
      <div class="cta">${step ? `<button type="button" class="btn ghost sm" data-m="-1">← Back</button>` : ""}${step < 5 ? `<button type="button" class="btn sm" data-m="1">Next step →</button>` : `<a class="btn sm" href="#/method/walk">More examples</a>`}</div>`;
    side.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { step = +b.dataset.s; draw(); });
    side.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { step += +b.dataset.m; draw(); });
  };
  box.addEventListener("click", e => { const mk = e.target.closest("mark.wk"); if (mk) { const n = side.querySelector(".anno") || document.createElement("p"); n.className = "anno"; n.innerHTML = `📌 <b>${esc(mk.textContent)}</b>: ${esc(mk.dataset.n)}`; side.querySelector(".stage-t").appendChild(n); } });
  draw();
}
function markPhrase(root, phrase, note) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = walker.nextNode())) {
    if (n.parentElement.closest("mark.wk,select,option,.fix")) continue;
    const i = n.nodeValue.toLowerCase().indexOf(phrase.toLowerCase()); if (i < 0) continue;
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + phrase.length);
    const mk = document.createElement("mark"); mk.className = "wk"; mk.dataset.n = note || ""; mk.tabIndex = 0; r.surroundContents(mk); return;
  }
}

/* ================= homework & print ================= */
function hw(ids) {
  const items = ids.map(PTE.findItem).filter(Boolean);
  const main = shell("tasks", `${head("Homework", `${items.length} exercises`, "Set by your teacher. Your answers and results are saved in your own browser profile.")}
   <ul class="ilist">${items.map(it => itemRow(it)).join("")}</ul><div class="cta"><a class="btn" href="#/run/ids/${ids.join(",")}">Start homework</a></div>`);
}
function printPage(key, ids) {
  const items = ids.map(PTE.findItem).filter(Boolean);
  X.stopTimers();
  app.innerHTML = X.printView(items, key === "1", "PTE Reading practice");
  app.querySelector("[data-print]").onclick = () => print();
  app.querySelector("[data-back]").onclick = () => history.back();
}

/* ================= router ================= */
function notFound() { shell("dashboard", `${head("PTE Academic", "Page not found", "")}<a class="btn" href="#/dashboard">Go to the dashboard</a>`); }
function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
  const [a, b, c, d] = h;
  window.onscroll = null;
  if (!a || a === "dashboard") return dashboard();
  if (a === "library") return library();
  if (a === "module") return module(b, c || "read", d);
  if (a === "tasks") return tasks(b);
  if (a === "vocab") return vocab(b);
  if (a === "colloc") return colloc();
  if (a === "mini" || a === "mock") return b ? runMock(a, b) : mockList(a);
  if (a === "mistakes") return mistakes(b);
  if (a === "saved") return saved(b);
  if (a === "progress") return progress();
  if (a === "pattern") return pattern(b);
  if (a === "method") return method(b, c);
  if (a === "hw") return hw((b || "").split(","));
  if (a === "print") return printPage(b, (c || "").split(","));
  if (a === "do") { const it = PTE.findItem(b); return it ? runItems([it], it.title || T[it.type].name) : notFound(); }
  if (a === "run") {
    if (b === "mod") { const m = MOD(c); return m ? runItems(PTE.ORDER.flatMap(t => m.pte[t]), `Module ${m.n}: PTE tasks`, { active: "library", ctx: "module:" + c }) : notFound(); }
    if (b === "type") return runItems(allItems.filter(i => i.type === c), T[c] ? T[c].name : "Practice");
    if (b === "ids") return runItems((c || "").split(",").map(PTE.findItem).filter(Boolean), "Selected exercises");
  }
  notFound();
}
addEventListener("hashchange", () => { route(); scrollTo(0, 0); });
route();
})();
