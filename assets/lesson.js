/* Страница чтения: lesson.html#<id>. Все типы заданий, словарь, озвучка, режим учителя, прогресс. */
{
const { C, SECTIONS, esc, nav, footer, card, cover, levelSticker, loadLesson, loadAll, get, set, meta, saveMeta, exState } = PW;
const app = document.getElementById("app");
const LET = "ABCDEFGHIJ";
const id = decodeURIComponent(location.hash.slice(1)).toLowerCase();
window.addEventListener("hashchange", () => location.reload());

const toIdx = a => typeof a === "number" ? a : LET.indexOf(String(a).trim().toUpperCase());
const norm = s => String(s ?? "").toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:"“”]/g, "").replace(/\s+/g, " ").trim();
const words = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const shuffle = (arr, seed) => { const a = arr.map((v, i) => [v, PW.rnd(seed + i * 7)]); a.sort((x, y) => x[1] - y[1]); return a.map(x => x[0]); };
const TF = { T: "True", F: "False", NG: "Not given" };
const tfKey = v => { const s = String(v).trim().toUpperCase(); return s === "NG" || s.startsWith("NOT") ? "NG" : s.startsWith("F") || s === "NO" || s === "N" ? "F" : "T"; };
const DEF_SEC = { one: "Check your understanding", multi: "Check your understanding", insert: "Check your understanding", input: "Vocabulary & grammar", tfng: "Check your understanding", order: "Check your understanding", match: "Vocabulary & grammar", gap: "Vocabulary & grammar", open: "Writing & thinking", discuss: "Talk about it" };
const SEC_COL = [C.orange, C.blue, C.green, C.red, C.brown];

function fail(msg) {
  document.title = "Reading not found";
  app.innerHTML = `${nav("library")}<main class="wrap empty"><p class="hand" style="font-size:40px;margin:0">This page fell behind the shelf.</p><p>${esc(msg)}</p><a class="btn" href="library.html">Back to the library</a></main>${footer()}`;
}
if (!/^[a-z0-9-]+$/.test(id)) fail("Open a reading from the library.");
else loadLesson(id).then(d => { if (!d) fail(`There is no file lessons/${id}.js`); else { try { render(d); } catch (e) { console.error(e); fail("This reading file has an error: " + e.message); } } });

function prep(d) {
  const paras = d.paragraphs || [];
  return (d.questions || []).map((q, i) => {
    const t = q.type || "one", o = { ...q, n: i + 1, type: t, seed: PW.hash(d.id) + i * 101 };
    if (t === "one" || t === "insert") o.ans = toIdx(q.answer);
    if (t === "multi") { o.ans = [].concat(q.answer).map(toIdx); o.pick = q.pick || o.ans.length; }
    if (t === "input") o.ans = [].concat(q.answer).map(norm);
    if (t === "insert") {
      o.para = q.paragraph || q.after;
      const marks = (paras[o.para - 1] || "").match(/\[\[[A-J]\]\]/g) || [];
      o.options = q.options || marks.map(m => `Square ${m[2]}`);
    }
    if (t === "tfng") { o.items = (q.items || []).map(it => Array.isArray(it) ? { s: it[0], a: tfKey(it[1]) } : { s: it.s || it.statement, a: tfKey(it.a ?? it.answer) }); o.labels = q.labels || ["True", "False", "Not given"]; }
    if (t === "match") { o.pairs = q.pairs || []; o.defOrder = shuffle(o.pairs.map((_, j) => j), o.seed); }
    if (t === "gap") { o.blanks = []; o.html = String(q.text || "").replace(/\{\{([^}]+)\}\}/g, (m, a) => { const k = o.blanks.length; o.blanks.push(a.split("|").map(norm)); return `<input class="gap" type="text" data-g="${k}" autocomplete="off" spellcheck="false" aria-label="Gap ${k + 1}">`; }); o.bankWords = q.bank ? shuffle(String(q.text).match(/\{\{([^}|]+)/g).map(s => s.slice(2)), o.seed) : null; }
    if (t === "order") { o.items = q.items || []; let p = shuffle(o.items.map((_, j) => j), o.seed); if (p.every((v, j) => v === j)) p = p.reverse(); o.start = p; }
    o.points = t === "open" || t === "discuss" ? 0 : t === "tfng" ? o.items.length : t === "match" ? o.pairs.length : t === "gap" ? o.blanks.length : (q.points || 1);
    o.sectionName = q.section || (/vocab|grammar/i.test(q.kind || "") ? "Vocabulary & grammar" : DEF_SEC[t]) || "Questions";
    return o;
  });
}

function render(d) {
  const sec = SECTIONS[d.sec], paras = d.paragraphs || [];
  const Q = prep(d), max = Q.reduce((s, q) => s + q.points, 0), scorable = Q.filter(q => q.points > 0);
  let st = exState(d.id), m = meta();
  m.history = [{ id: d.id, ts: Date.now() }, ...m.history.filter(h => h.id !== d.id)].slice(0, 40); saveMeta(m);
  const save = () => set("ex:" + d.id, st);
  document.title = d.title + " · Paper & Words";

  /* ---- passage ---- */
  const sq = (txt, pi) => {
    const q = Q.find(x => x.type === "insert" && x.para === pi + 1);
    if (!q) return txt.replace(/\[\[[A-J]\]\]/g, "");
    let j = 0;
    return txt.replace(/\[\[([A-J])\]\]/g, (_, L) => { const k = j++; return `<button class="sq" data-q="${q.n}" data-j="${k}" aria-label="Square ${L}">${L}</button><span class="ins" data-q="${q.n}" data-j="${k}" hidden> ${q.sentence || ""} </span>`; });
  };
  const inlineQ = n => Q.filter(q => q.after === n);
  const endQ = Q.filter(q => !q.after);
  const groups = [];
  endQ.forEach(q => { let g = groups.find(x => x.name === q.sectionName); if (!g) groups.push(g = { name: q.sectionName, qs: [] }); g.qs.push(q); });

  const facts = [["Level", `${d.lv} · ${sec.name}`], ["Reading time", `${d.min} min`], ["Length", `${d.wc} words`], ["Topic", d.topic], ["Genre", d.genre], ["Grammar focus", d.grammar], ["Vocabulary", d.vocabFocus]].filter(x => x[1]);
  const vocab = d.vocabulary || [];
  const hasTTS = !d.audio && "speechSynthesis" in window;

  app.innerHTML = `<div class="pbar" id="pbar"></div>${nav("library")}
  <div class="teach-banner" id="tbanner" hidden>Teacher mode is on: answer keys are visible under every task.</div>
  <header class="r-head">
    <div>${cover(d)}</div>
    <div>
      <a href="library.html#${d.sec}" style="text-decoration:none;color:inherit">${levelSticker(d.lv)} <span class="hand" style="font-size:24px;margin-left:6px">${esc(sec.name)}</span></a>
      <h1>${esc(d.title)}</h1>
      ${d.intro || d.subtitle ? `<p class="intro">${esc(d.intro || d.subtitle)}</p>` : ""}
      <ul class="facts">${facts.map(([k, v]) => `<li>${esc(k)}: <b>${esc(v)}</b></li>`).join("")}</ul>
      <div class="r-acts"><a class="btn" href="#passage" data-go>Start reading</a><button class="btn ghost" id="saveBtn"></button></div>
    </div>
  </header>
  <div class="tools"><div class="tools-in" role="toolbar" aria-label="Reading tools">
    <button class="tool" data-t="smaller" aria-label="Smaller text">A−</button><button class="tool" data-t="bigger" aria-label="Bigger text">A+</button>
    <button class="tool" data-t="lh" aria-pressed="false">Spacing</button>
    ${vocab.length ? `<button class="tool" data-t="hl" aria-pressed="false">Highlight words</button><button class="tool" data-t="tr" aria-pressed="false">Translations</button>` : ""}
    ${d.audio ? `<div class="audio"><button class="tool" id="play" aria-label="Play audio">▶ Listen</button><input type="range" id="seek" min="0" max="100" value="0" aria-label="Audio position"><span id="atime" style="font-size:14px">0:00</span><select id="rate" aria-label="Speed"><option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option></select><audio id="aud" src="${esc(d.audio)}" preload="metadata"></audio></div>`
      : hasTTS ? `<div class="audio"><button class="tool" id="tts" aria-pressed="false">▶ Read aloud</button><select id="rate" aria-label="Speed"><option value="0.8">slow</option><option value="1" selected>normal</option></select></div>` : ""}
    <span class="sp"></span><button class="tool" data-t="teacher" aria-pressed="false">Teacher mode</button>
  </div></div>
  <main class="col">
   <div class="reading" id="reading" style="position:relative">
    ${d.warmup || vocab.length ? `<details class="block warm" open><summary>Before you read</summary>
      ${d.warmup ? `<p style="margin:14px 0 0"><b>Warm-up.</b> Think or talk about these first:</p><ol>${d.warmup.map(w => `<li>${esc(w)}</li>`).join("")}</ol>` : ""}
      ${vocab.length ? `<p style="margin:8px 0 0"><b>Useful words.</b> Tap a word in the text to see it again.</p><ul class="vlist">${vocab.map((v, i) => `<li><div><b>${esc(v.word)}</b> — ${esc(v.def)}${v.tr ? `<div class="tr">${esc(v.tr)}</div>` : ""}</div><button class="btn ghost sm" data-save="${i}"></button></li>`).join("")}</ul>` : ""}
    </details>` : ""}
    <article class="passage" id="passage">
      <h2>${esc(d.passageTitle || d.title)}</h2>
      ${paras.map((t, i) => `<section class="para" id="p${i + 1}"><span class="pn">${i + 1}</span><p>${sq(t, i)}</p></section>` + inlineQ(i + 1).map(q => exHtml(q, true)).join("")).join("")}
    </article>
    ${groups.map((g, gi) => `<section class="ex-sec" style="--sc:${SEC_COL[gi % SEC_COL.length]}" ${gi === 0 ? 'id="after"' : ""}><h2><span class="dot"></span>${esc(g.name)}</h2>${g.qs.map(q => exHtml(q, false)).join("")}</section>`).join("")}
    <section class="finish" id="finish">
      <div><h2 id="fTitle"></h2><p id="fText"></p>
       <div class="row" style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn" id="doneBtn"></button><button class="btn ghost" id="retryAll">Retry all tasks</button><a class="btn ghost" href="library.html#${d.sec}">Back to ${esc(sec.range)}</a></div></div>
      <div id="stampBox"></div>
    </section>
    <section class="next" id="next"></section>
   </div>
  </main>${footer()}
  <aside class="score-pill" aria-live="polite"><span>Score</span><b id="sc"></b><span id="an"></span></aside>`;

  function exHtml(q, inline) {
    const p = q.ref || q.after || q.para;
    const tag = `<div class="tag"><span class="k">${esc(q.kind || PW.TYPE_NAMES[q.type] || "Task")}</span>Task ${q.n}${p ? ` · paragraph ${p}` : ""}${q.points > 1 ? ` · ${q.points} points` : ""}</div>`;
    const prompt = `<div class="q">${q.q || ""}${q.type === "insert" && q.sentence ? `<span class="quote">${q.sentence}</span>` : q.quote ? `<span class="quote">${q.quote}</span>` : ""}</div>`;
    let body = "", key = "";
    const optList = (opts, keys) => `<div class="opts">${opts.map((o, j) => `<button class="opt" data-j="${j}"${keys.includes(j) ? " data-key" : ""}><b>${LET[j]}</b><span>${o}</span></button>`).join("")}</div>`;
    switch (q.type) {
      case "one": case "insert": body = optList(q.options, [q.ans]); key = `Answer: <b>${LET[q.ans]}</b> — ${q.options[q.ans]}`; break;
      case "multi": body = optList(q.options, q.ans); key = `Answers: <b>${q.ans.map(j => LET[j]).join(", ")}</b>`; break;
      case "input": body = `<input type="text" class="inp" autocomplete="off" spellcheck="false" placeholder="${esc(q.placeholder || "Type your answer")}" aria-label="Answer for task ${q.n}" style="width:min(100%,420px)">`; key = `Accepted: <b>${[].concat(q.answer).map(esc).join(" / ")}</b>`; break;
      case "tfng": body = `<div class="tf">${q.items.map((it, i) => `<div class="tf-row"><span>${i + 1}. ${it.s}</span><div class="seg" role="group" aria-label="Statement ${i + 1}">${["T", "F", "NG"].map((v, j) => `<button data-i="${i}" data-v="${v}">${esc(q.labels[j])}</button>`).join("")}</div></div>`).join("")}</div>`;
        key = q.items.map((it, i) => `${i + 1} — <b>${esc(q.labels[["T", "F", "NG"].indexOf(it.a)])}</b>`).join(" · "); break;
      case "match": body = `<div class="mt">${q.pairs.map((p, i) => `<div class="mt-row"><b>${p[0]}</b><select data-i="${i}" aria-label="Meaning of ${esc(PW.strip(p[0]))}"><option value="">choose a meaning…</option>${q.defOrder.map(j => `<option value="${j}">${esc(PW.strip(q.pairs[j][1]))}</option>`).join("")}</select></div>`).join("")}</div>`;
        key = q.pairs.map(p => `<b>${p[0]}</b> = ${p[1]}`).join("<br>"); break;
      case "gap": body = `${q.bankWords ? `<div class="bank" aria-label="Word bank">${q.bankWords.map(w => `<span>${esc(w)}</span>`).join("")}</div>` : ""}<p class="gaptext">${q.html}</p>`;
        key = q.blanks.map((b, i) => `${i + 1} — <b>${esc(b.join(" / "))}</b>`).join(" · "); break;
      case "order": body = `<ol class="ord"></ol>`; key = `<ol style="margin:4px 0 0;padding-left:20px">${q.items.map(t => `<li>${t}</li>`).join("")}</ol>`; break;
      case "open": body = `<textarea data-open placeholder="${esc(q.placeholder || "Write your answer here…")}" aria-label="Your answer to task ${q.n}"></textarea><div class="wc" data-wc></div>
          <div class="model" hidden>${q.model ? `<b>Suggested answer</b><p style="margin:6px 0 0">${q.model}</p>` : ""}${q.criteria ? `<b>Check your answer</b><ul>${q.criteria.map(c => `<li>${c}</li>`).join("")}</ul>` : ""}
          <div class="selfchk">How did you do? ${[["yes", "Got it"], ["partly", "Partly"], ["no", "Not yet"]].map(([v, t]) => `<button class="chip" data-self="${v}" aria-pressed="false">${t}</button>`).join("")}</div></div>`;
        key = (q.model ? `<b>Model answer:</b> ${q.model}` : "") + (q.criteria ? `<br><b>Criteria:</b> ${q.criteria.join("; ")}` : ""); break;
      case "discuss": body = `<ol class="dq">${(q.items || []).map(t => `<li>${t}</li>`).join("")}</ol><textarea data-open placeholder="Notes for the discussion (optional)" aria-label="Discussion notes" style="margin-top:12px;min-height:90px"></textarea>`;
        key = q.tips ? `<b>For the teacher:</b> ${q.tips}` : "<b>Open discussion</b> — there is no single right answer."; break;
    }
    const btnLabel = q.type === "open" ? "Compare with a model" : q.type === "discuss" ? "Mark as discussed" : "Check";
    return `<article class="ex${inline ? " inline" : ""}" id="q${q.n}" data-n="${q.n}">${tag}${prompt}${body}
      <div class="row"><button class="btn sm chk">${btnLabel}</button><button class="btn ghost sm retry" hidden>Try again</button><span class="fb" aria-live="polite"></span></div>
      ${q.explain ? `<div class="why" hidden>${q.explain}</div>` : ""}<div class="key">${key}</div></article>`;
  }

  /* ---- scoring ---- */
  const val = q => st.sel[q.n];
  const has = q => {
    const s = val(q);
    switch (q.type) {
      case "one": case "insert": return s != null;
      case "multi": return (s || []).length === q.pick;
      case "input": return norm(s) !== "";
      case "tfng": return q.items.every((_, i) => s && s[i]);
      case "match": return q.pairs.every((_, i) => s && s[i] !== undefined && s[i] !== "");
      case "gap": return q.blanks.every((_, i) => s && norm(s[i]) !== "");
      default: return true;
    }
  };
  const score = q => {
    const s = val(q);
    if (s == null) return 0;
    switch (q.type) {
      case "one": case "insert": return s === q.ans ? q.points : 0;
      case "multi": return Math.max(0, q.points - (q.pick - s.filter(j => q.ans.includes(j)).length));
      case "input": return q.ans.includes(norm(s)) ? q.points : 0;
      case "tfng": return q.items.filter((it, i) => s[i] === it.a).length;
      case "match": return q.pairs.filter((_, i) => +s[i] === i && s[i] !== "").length;
      case "gap": return q.blanks.filter((b, i) => b.includes(norm(s[i]))).length;
      case "order": return s.every((v, i) => v === i) ? q.points : 0;
      default: return 0;
    }
  };

  /* ---- paint ---- */
  function paint(q) {
    const el = document.getElementById("q" + q.n), s = val(q), dn = !!st.done[q.n];
    el.classList.toggle("done", dn);
    if (["one", "insert", "multi"].includes(q.type)) el.querySelectorAll(".opt").forEach(b => {
      const j = +b.dataset.j, on = q.type === "multi" ? (s || []).includes(j) : s === j, good = q.type === "multi" ? q.ans.includes(j) : q.ans === j;
      b.classList.toggle("sel", on && !dn); b.classList.toggle("ok", dn && good); b.classList.toggle("no", dn && on && !good);
      b.setAttribute("aria-pressed", on);
    });
    if (q.type === "insert") document.querySelectorAll(`.sq[data-q="${q.n}"]`).forEach(b => { const k = +b.dataset.j; b.classList.toggle("on", s === k); document.querySelector(`.ins[data-q="${q.n}"][data-j="${k}"]`).hidden = s !== k; });
    if (q.type === "input") { const i = el.querySelector(".inp"); if (document.activeElement !== i) i.value = s || ""; i.disabled = dn; i.style.borderColor = dn ? (score(q) ? "var(--okc)" : "var(--badc)") : ""; }
    if (q.type === "tfng") el.querySelectorAll(".seg button").forEach(b => { const i = +b.dataset.i, on = s && s[i] === b.dataset.v, good = q.items[i].a === b.dataset.v; b.className = dn ? (good && on ? "ok" : on ? "no" : good ? "ok" : "") : on ? "sel" : ""; if (dn && good && !on) b.style.opacity = ".6"; else b.style.opacity = ""; b.disabled = dn; });
    if (q.type === "match") el.querySelectorAll("select").forEach(x => { const i = +x.dataset.i; x.value = s && s[i] !== undefined ? s[i] : ""; x.disabled = dn; x.className = dn ? (+x.value === i && x.value !== "" ? "ok" : "no") : ""; });
    if (q.type === "gap") el.querySelectorAll(".gap").forEach(x => { const i = +x.dataset.g; if (document.activeElement !== x) x.value = s && s[i] || ""; x.disabled = dn; x.className = "gap" + (dn ? (q.blanks[i].includes(norm(x.value)) ? " ok" : " no") : ""); });
    if (q.type === "order") {
      const p = s || q.start, ol = el.querySelector(".ord");
      ol.innerHTML = p.map((j, k) => `<li class="${dn ? (j === k ? "ok" : "no") : ""}"><span class="n">${k + 1}</span><span>${q.items[j]}</span><span class="mv">${dn ? "" : `<button data-mv="-1" data-k="${k}" aria-label="Move up"${k ? "" : " disabled"}>↑</button><button data-mv="1" data-k="${k}" aria-label="Move down"${k < p.length - 1 ? "" : " disabled"}>↓</button>`}</span></li>`).join("");
    }
    if (q.type === "open" || q.type === "discuss") {
      const t = el.querySelector("[data-open]"); if (document.activeElement !== t) t.value = s || "";
      const wc = el.querySelector("[data-wc]");
      if (wc) { const n = words(s); wc.textContent = `${n} word${n === 1 ? "" : "s"}` + (q.minWords ? ` · aim for ${q.minWords}${q.maxWords ? "–" + q.maxWords : "+"}` : ""); }
      const md = el.querySelector(".model"); if (md) md.hidden = !dn;
      el.querySelectorAll("[data-self]").forEach(b => b.setAttribute("aria-pressed", st.self[q.n] === b.dataset.self));
    }
    const chk = el.querySelector(".chk"), rt = el.querySelector(".retry"), fb = el.querySelector(".fb"), why = el.querySelector(".why");
    chk.hidden = dn; chk.disabled = !has(q); rt.hidden = !dn;
    if (why) why.hidden = !dn;
    if (!dn) { fb.textContent = q.type === "multi" ? `${(s || []).length}/${q.pick} chosen` : ""; fb.className = "fb"; }
    else if (q.points === 0) { fb.textContent = q.type === "discuss" ? "✓ discussed" : "compare below ↓"; fb.className = "fb g"; }
    else { const g = score(q); fb.textContent = g === q.points ? `✓ well done  +${g}` : g ? `partly right  +${g} of ${q.points}` : q.explain ? "✗ not quite — see why below" : "✗ not quite — try again"; fb.className = "fb " + (g ? "g" : "r"); }
  }
  function tally() {
    const done = scorable.filter(q => st.done[q.n]), sc = done.reduce((s, q) => s + score(q), 0), allTasks = Q.filter(q => st.done[q.n]).length;
    document.getElementById("sc").textContent = `${sc}/${max}`;
    document.getElementById("an").textContent = `· ${allTasks}/${Q.length} tasks`;
    m = meta();
    const comp = !!m.completed[d.id];
    document.getElementById("fTitle").textContent = comp ? "You finished this reading" : allTasks === Q.length ? "All tasks done!" : "Nearly there";
    document.getElementById("fText").textContent = `${sc} of ${max} points on checked tasks · ${allTasks} of ${Q.length} tasks done.` + (comp ? "" : " Mark the reading as completed when you are happy with it.");
    document.getElementById("doneBtn").textContent = comp ? "Mark as not completed" : "Mark as completed";
    document.getElementById("stampBox").innerHTML = comp ? `<div class="stamp">READ<br>✓<br>${esc(PW.fmtDate(m.completed[d.id]))}</div>` : "";
    document.getElementById("saveBtn").textContent = m.saved[d.id] ? "★ Saved" : "☆ Save for later";
    document.querySelectorAll("[data-save]").forEach(b => { const w = vocab[+b.dataset.save].word; b.textContent = m.vocab.some(v => v.word === w) ? "★ Saved" : "☆ Save"; });
  }
  const all = () => { Q.forEach(paint); tally(); };

  /* ---- tools ---- */
  const passage = document.getElementById("passage"), reading = document.getElementById("reading");
  function applyTools() {
    m = meta();
    passage.style.setProperty("--fs", m.font + "px"); passage.style.setProperty("--lh", m.lh);
    document.body.classList.toggle("hl-on", !!m.hl); document.body.classList.toggle("tr-on", !!m.tr); document.body.classList.toggle("teacher", !!m.teacher);
    document.getElementById("tbanner").hidden = !m.teacher;
    const pr = (t, v) => { const b = document.querySelector(`[data-t="${t}"]`); if (b) b.setAttribute("aria-pressed", !!v); };
    pr("lh", m.lh > 1.8); pr("hl", m.hl); pr("tr", m.tr); pr("teacher", m.teacher);
  }

  // vocabulary words in the text
  if (vocab.length) {
    const seen = new Set();
    const walker = document.createTreeWalker(passage, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(".para p") && !n.parentElement.closest("button,.ins") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    vocab.forEach((v, vi) => {
      const forms = [v.word, ...(v.forms || [])].map(f => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      const re = new RegExp(`\\b(${forms.join("|")})\\b`, "i");
      for (const node of nodes) {
        if (seen.has(vi) || !node.parentNode) continue;
        const mt = re.exec(node.nodeValue); if (!mt) continue;
        const after = node.splitText(mt.index); after.splitText(mt[0].length);
        const b = document.createElement("button"); b.className = "vw"; b.dataset.v = vi; b.textContent = after.nodeValue; b.setAttribute("aria-label", `${after.nodeValue}: show meaning`);
        after.replaceWith(b); nodes.push(b.nextSibling); seen.add(vi);
      }
    });
  }
  let pop = null;
  const closePop = () => { if (pop) { pop.remove(); pop = null; } };
  function openPop(btn) {
    closePop();
    const v = vocab[+btn.dataset.v], saved = meta().vocab.some(x => x.word === v.word);
    pop = document.createElement("div"); pop.className = "pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", v.word);
    pop.innerHTML = `<b>${esc(v.word)}</b>${v.pos ? ` <i>${esc(v.pos)}</i>` : ""}<div>${esc(v.def)}</div>${v.tr ? `<div class="tr" style="display:block">${meta().tr ? esc(v.tr) : `<button class="chip" data-showtr style="min-height:34px;margin-top:6px">Show translation</button>`}</div>` : ""}${v.ex ? `<div class="ex">“${esc(v.ex)}”</div>` : ""}
      <div class="row" style="display:flex;gap:8px"><button class="btn sm" data-popsave="${btn.dataset.v}">${saved ? "★ Saved" : "☆ Save word"}</button><button class="btn ghost sm" data-popclose>Close</button></div>`;
    const r = btn.getBoundingClientRect(), rr = reading.getBoundingClientRect();
    reading.appendChild(pop);
    const left = Math.max(0, Math.min(r.left - rr.left, rr.width - pop.offsetWidth));
    pop.style.left = left + "px"; pop.style.top = (r.bottom - rr.top + 8) + "px";
    pop.querySelector("[data-popsave]").focus();
  }
  const toggleWord = vi => {
    m = meta(); const v = vocab[vi];
    if (m.vocab.some(x => x.word === v.word)) m.vocab = m.vocab.filter(x => x.word !== v.word);
    else m.vocab.unshift({ word: v.word, def: v.def, tr: v.tr || "", id: d.id, title: d.title, ts: Date.now() });
    saveMeta(m); tally();
  };

  // audio
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const aud = document.getElementById("aud");
  if (aud) {
    const play = document.getElementById("play"), seek = document.getElementById("seek"), at = document.getElementById("atime");
    play.onclick = () => { if (aud.paused) aud.play().catch(() => { play.textContent = "Audio unavailable"; }); else aud.pause(); };
    aud.onplay = () => play.textContent = "❚❚ Pause"; aud.onpause = () => play.textContent = "▶ Listen";
    aud.ontimeupdate = () => { if (aud.duration) { seek.value = aud.currentTime / aud.duration * 100; at.textContent = fmt(aud.currentTime) + " / " + fmt(aud.duration); } };
    seek.oninput = () => { if (aud.duration) aud.currentTime = seek.value / 100 * aud.duration; };
    document.getElementById("rate").onchange = e => aud.playbackRate = +e.target.value;
  }
  const ttsBtn = document.getElementById("tts");
  if (ttsBtn) {
    let speaking = false;
    const stop = () => { speaking = false; speechSynthesis.cancel(); document.querySelectorAll(".speaking").forEach(e => e.classList.remove("speaking")); ttsBtn.textContent = "▶ Read aloud"; ttsBtn.setAttribute("aria-pressed", "false"); };
    const say = i => {
      const el = document.getElementById("p" + (i + 1)); if (!speaking || !el) return stop();
      document.querySelectorAll(".speaking").forEach(e => e.classList.remove("speaking")); el.classList.add("speaking");
      const u = new SpeechSynthesisUtterance(el.querySelector("p").innerText.replace(/\b[A-D]\b(?=\s)/g, ""));
      const vs = speechSynthesis.getVoices().filter(v => /^en(-|_)(GB|US)/i.test(v.lang)); if (vs.length) u.voice = vs[0];
      u.lang = "en-GB"; u.rate = +document.getElementById("rate").value; u.onend = () => say(i + 1); u.onerror = stop;
      speechSynthesis.speak(u);
    };
    ttsBtn.onclick = () => { if (speaking) return stop(); speaking = true; ttsBtn.textContent = "■ Stop"; ttsBtn.setAttribute("aria-pressed", "true"); say(0); };
    window.addEventListener("pagehide", () => speechSynthesis.cancel());
  }

  /* ---- events ---- */
  const qOf = el => Q[+el.closest(".ex").dataset.n - 1];
  app.addEventListener("click", ev => {
    const t = ev.target;
    const go = t.closest("[data-go]"); if (go) { ev.preventDefault(); document.querySelector(go.getAttribute("href")).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
    const vw = t.closest(".vw"); if (vw) { openPop(vw); return; }
    if (t.closest("[data-popclose]")) { const v = pop && reading.querySelector(".vw[data-v]"); closePop(); return; }
    if (t.closest("[data-showtr]")) { const b = t.closest("[data-showtr]"); const vi = +pop.querySelector("[data-popsave]").dataset.popsave; b.parentElement.textContent = vocab[vi].tr; return; }
    const ps = t.closest("[data-popsave]"); if (ps) { toggleWord(+ps.dataset.popsave); ps.textContent = meta().vocab.some(x => x.word === vocab[+ps.dataset.popsave].word) ? "★ Saved" : "☆ Save word"; return; }
    if (pop && !t.closest(".pop")) closePop();
    const sv = t.closest("[data-save]"); if (sv) { toggleWord(+sv.dataset.save); return; }
    const tool = t.closest("[data-t]");
    if (tool) {
      m = meta(); const k = tool.dataset.t;
      if (k === "smaller") m.font = Math.max(15, m.font - 1); if (k === "bigger") m.font = Math.min(26, m.font + 1);
      if (k === "lh") m.lh = m.lh > 1.8 ? 1.75 : 2.05; if (k === "hl") m.hl = !m.hl; if (k === "tr") m.tr = !m.tr; if (k === "teacher") m.teacher = !m.teacher;
      saveMeta(m); applyTools(); return;
    }
    if (t.closest("#saveBtn")) { m = meta(); if (m.saved[d.id]) delete m.saved[d.id]; else m.saved[d.id] = Date.now(); saveMeta(m); tally(); return; }
    if (t.closest("#doneBtn")) { m = meta(); if (m.completed[d.id]) delete m.completed[d.id]; else m.completed[d.id] = Date.now(); saveMeta(m); tally(); return; }
    if (t.closest("#retryAll")) { st = { sel: {}, done: {}, self: {} }; save(); all(); document.getElementById("passage").scrollIntoView(); return; }
    const sqb = t.closest(".sq"); if (sqb) { const q = Q[+sqb.dataset.q - 1]; if (st.done[q.n]) return; st.sel[q.n] = +sqb.dataset.j; save(); paint(q); return; }
    if (!t.closest(".ex")) return;
    const q = qOf(t);
    const o = t.closest(".opt");
    if (o && !st.done[q.n]) { const j = +o.dataset.j; if (q.type === "multi") { let s = st.sel[q.n] || []; s = s.includes(j) ? s.filter(x => x !== j) : s.length < q.pick ? [...s, j] : s; st.sel[q.n] = s; } else st.sel[q.n] = j; save(); paint(q); return; }
    const sg = t.closest(".seg button");
    if (sg && !st.done[q.n]) { st.sel[q.n] = { ...(st.sel[q.n] || {}), [sg.dataset.i]: sg.dataset.v }; save(); paint(q); return; }
    const mv = t.closest("[data-mv]");
    if (mv && !st.done[q.n]) { const p = [...(st.sel[q.n] || q.start)], k = +mv.dataset.k, k2 = k + +mv.dataset.mv; [p[k], p[k2]] = [p[k2], p[k]]; st.sel[q.n] = p; save(); paint(q); const nb = document.querySelector(`#q${q.n} [data-k="${k2}"][data-mv="${mv.dataset.mv}"]`) || document.querySelector(`#q${q.n} [data-k="${k2}"]`); if (nb) nb.focus(); return; }
    const sf = t.closest("[data-self]"); if (sf) { st.self[q.n] = sf.dataset.self; save(); paint(q); return; }
    if (t.closest(".chk")) { if (q.type === "order" && !st.sel[q.n]) st.sel[q.n] = [...q.start]; st.done[q.n] = true; save(); paint(q); tally(); return; }
    if (t.closest(".retry")) { delete st.done[q.n]; delete st.sel[q.n]; delete st.self[q.n]; save(); paint(q); tally(); return; }
  });
  app.addEventListener("input", ev => {
    const t = ev.target; if (!t.closest(".ex")) return; const q = qOf(t);
    if (t.matches(".inp,[data-open]")) st.sel[q.n] = t.value;
    else if (t.matches(".gap")) st.sel[q.n] = { ...(st.sel[q.n] || {}), [t.dataset.g]: t.value };
    else return;
    save(); paint(q);
  });
  app.addEventListener("change", ev => { const t = ev.target; if (t.matches(".mt select")) { const q = qOf(t); st.sel[q.n] = { ...(st.sel[q.n] || {}), [t.dataset.i]: t.value }; save(); paint(q); } });
  app.addEventListener("keydown", ev => {
    if (ev.key === "Escape") closePop();
    if (ev.key === "Enter" && ev.target.matches(".inp,.gap")) { const c = ev.target.closest(".ex").querySelector(".chk"); if (!c.disabled) c.click(); }
  });
  const pbar = document.getElementById("pbar");
  const onScroll = () => { const r = passage.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height)); pbar.style.transform = `scaleX(${p})`; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  applyTools(); all();

  // next readings from the same shelf
  loadAll().then(list => {
    const more = list.filter(x => x.sec === d.sec && x.id !== d.id).slice(0, 3);
    if (more.length) document.getElementById("next").innerHTML = `<div class="sh"><h2>Next on the ${esc(sec.range)} shelf</h2></div><div class="shelf">${more.map(card).join("")}</div>`;
  });
}
}
