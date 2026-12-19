/* PTE Academic — engine: storage, profiles, spaced repetition, vocabulary popover,
   the five official task components, practice sessions (Learn / Practice / Exam / Teacher) and results. */
(function () {
const { esc } = PW;
const T = PTE.TYPES;
const X = PTE.X = {};
X.esc = esc;

/* ================= storage, profiles ================= */
const S = X.S = (() => {
  const g = (k, d) => { try { const v = JSON.parse(localStorage.getItem("pte:" + k)); return v ?? d; } catch (e) { return d; } };
  const p = (k, v) => { try { localStorage.setItem("pte:" + k, JSON.stringify(v)); } catch (e) {} };
  const def = () => ({ att: {}, mis: {}, voc: {}, notes: {}, hl: {}, bm: {}, read: {}, sets: {}, ext: {}, mocks: {}, hist: [], last: null });
  let profiles = g("profiles", ["Student"]);
  let cur = g("cur", profiles[0]); if (!profiles.includes(cur)) cur = profiles[0];
  let st = Object.assign(def(), g("p:" + cur, {}));
  const cfg = Object.assign({ mode: "learn", teacher: false, auto: true, expl: true, font: 19, theme: "", timer: false, ann: true }, g("cfg", {}));
  return {
    get st() { return st; }, cfg,
    save: () => p("p:" + cur, st), saveCfg: () => p("cfg", cfg),
    profiles: () => profiles.slice(), cur: () => cur,
    use(n) { if (!profiles.includes(n)) return; cur = n; p("cur", n); st = Object.assign(def(), g("p:" + n, {})); },
    add(n) { n = String(n || "").trim().slice(0, 30); if (!n || profiles.includes(n)) return false; profiles.push(n); p("profiles", profiles); this.use(n); return true; },
    del(n) { if (profiles.length < 2) return; profiles = profiles.filter(x => x !== n); p("profiles", profiles); try { localStorage.removeItem("pte:p:" + n); } catch (e) {} if (cur === n) this.use(profiles[0]); },
    reset() { st = def(); this.save(); }
  };
})();

/* ================= spaced repetition (Leitner boxes) ================= */
const DAY = 864e5, BOX = [0, 1, 3, 7, 14, 30, 60];
X.srs = (rec, ok) => { rec.box = ok ? Math.min(6, (rec.box || 0) + 1) : 1; rec.due = Date.now() + BOX[rec.box] * DAY; rec.seen = (rec.seen || 0) + 1; if (!ok) rec.fails = (rec.fails || 0) + 1; return rec; };
X.isDue = rec => (rec.due || 0) <= Date.now();

/* ================= lexis index ================= */
const LEX = X.LEX = {};             // key (lowercase headword) → entry (with .mod)
X.lexKey = w => String(w).toLowerCase();
X.indexLexis = () => {
  PTE.mods.forEach(m => (m.lexis || []).forEach(lx => { lx.mod = m.id; LEX[X.lexKey(lx.w)] = lx; }));
};
/* wrap target words of a module in a passage (plain text / light HTML) */
X.lexify = (html, lexis) => {
  if (!lexis || !lexis.length) return html;
  const map = new Map(); const forms = [];
  lexis.forEach(lx => PTE.formsOf(lx).forEach(f => { const k = f.toLowerCase(); if (!map.has(k)) { map.set(k, lx); forms.push(f); } }));
  forms.sort((a, b) => b.length - a.length);
  const re = new RegExp("(^|[^A-Za-z-])(" + forms.map(f => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![A-Za-z])", "gi");
  return String(html).split(/(<[^>]+>)/).map(part => part.startsWith("<") ? part :
    part.replace(re, (m, pre, w) => `${pre}<button type="button" class="vw" data-w="${esc(map.get(w.toLowerCase()).w)}">${w}</button>`)).join("");
};

/* ================= speech ================= */
X.speak = text => {
  try {
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = .92;
    const v = speechSynthesis.getVoices().find(v => /en-GB/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
    if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) {}
};

/* ================= vocabulary save / popover ================= */
X.saveWord = (w, src) => {
  const k = X.lexKey(w); const v = S.st.voc[k] || (S.st.voc[k] = { added: Date.now(), box: 0, due: Date.now(), src: src || "" });
  S.save(); return v;
};
X.unsaveWord = w => { delete S.st.voc[X.lexKey(w)]; S.save(); };
X.isSaved = w => !!S.st.voc[X.lexKey(w)];

let pop;
X.closePop = () => { if (pop) { pop.remove(); pop = null; } };
X.openPop = (btn) => {
  X.closePop();
  const lx = LEX[X.lexKey(btn.dataset.w)]; if (!lx) return;
  pop = document.createElement("div"); pop.className = "pte-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", lx.w);
  pop.innerHTML = `<div class="pp-h"><b>${esc(lx.w)}</b> <span class="ipa">${esc(lx.ipa)}</span>
      <button type="button" class="ic" data-say="${esc(lx.w)}" aria-label="Listen">🔊</button></div>
    <p class="pp-m">${esc(lx.pos)} · ${esc(lx.cefr)}</p><p>${esc(lx.def)}</p>
    ${lx.ru ? `<p class="ru">${esc(lx.ru)}</p>` : ""}
    ${lx.col && lx.col.length ? `<p class="pp-c"><b>Collocations:</b> ${lx.col.slice(0, 4).map(esc).join(" · ")}</p>` : ""}
    <div class="pp-a"><button type="button" class="btn sm" data-save="${esc(lx.w)}">${X.isSaved(lx.w) ? "✓ Saved" : "☆ Save word"}</button>
    <a class="btn ghost sm" href="#/vocab/${encodeURIComponent(lx.w)}">Full card</a></div>`;
  document.body.appendChild(pop);
  const r = btn.getBoundingClientRect(), pw = Math.min(320, innerWidth - 24);
  pop.style.width = pw + "px";
  pop.style.left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + scrollX)) + "px";
  pop.style.top = (r.bottom + scrollY + 8) + "px";
  pop.querySelector("[data-save]").focus();
};
document.addEventListener("click", e => {
  const w = e.target.closest(".vw"); if (w) { e.preventDefault(); X.openPop(w); return; }
  const say = e.target.closest("[data-say]"); if (say) { X.speak(say.dataset.say); return; }
  const sv = e.target.closest("[data-save]");
  if (sv) { const w2 = sv.dataset.save; if (X.isSaved(w2)) { X.unsaveWord(w2); sv.textContent = "☆ Save word"; } else { X.saveWord(w2); sv.textContent = "✓ Saved"; } return; }
  if (pop && !e.target.closest(".pte-pop")) X.closePop();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") X.closePop(); });

/* ================= attempts, mistakes, skills ================= */
X.record = (item, ans, res, secs, ctx) => {
  const st = S.st, a = st.att[item.id] || (st.att[item.id] = { n: 0, best: 0 });
  a.n++; a.score = res.score; a.max = res.max; a.ans = ans; a.t = Math.round(secs || 0); a.ts = Date.now(); a.best = Math.max(a.best, res.score);
  const sk = {};
  const add = (t, ok, tot = 1) => { const r = sk[t] || (sk[t] = [0, 0]); r[0] += ok; r[1] += tot; };
  if ((item.type === "fib" || item.type === "dd") && item.gt) res.parts.forEach((ok, i) => String(item.gt[i] || "vocab").split(",").forEach(t => add(t.trim(), ok ? 1 : 0)));
  else PTE.tagsOf(item).forEach(t => add(t, res.score, res.max));
  if (res.score < res.max) {
    const m = st.mis[item.id] || (st.mis[item.id] = { n: 0, box: 0 });
    m.n++; m.type = item.type; m.tags = Object.keys(sk).filter(t => sk[t][0] < sk[t][1]); m.last = Date.now(); m.fixed = false; X.srs(m, false);
  } else if (st.mis[item.id]) { X.srs(st.mis[item.id], true); if (st.mis[item.id].box >= 3) st.mis[item.id].fixed = true; }
  st.hist.push({ id: item.id, type: item.type, s: res.score, m: res.max, t: Math.round(secs || 0), sk, ts: Date.now(), ctx: ctx || "" });
  if (st.hist.length > 3000) st.hist.splice(0, st.hist.length - 3000);
  S.save();
};
X.skillStats = () => {
  const out = {};
  S.st.hist.forEach(h => Object.entries(h.sk || {}).forEach(([t, [a, b]]) => { const r = out[t] || (out[t] = [0, 0]); r[0] += a; r[1] += b; }));
  Object.values(S.st.sets).forEach(r => (r.sk || []).forEach(([t, a, b]) => { const o = out[t] || (out[t] = [0, 0]); o[0] += a; o[1] += b; }));
  return out;
};
X.typeStats = () => {
  const out = {}; PTE.ORDER.forEach(t => out[t] = [0, 0, 0]);
  S.st.hist.forEach(h => { if (out[h.type]) { out[h.type][0] += h.s; out[h.type][1] += h.m; out[h.type][2] += h.t; } });
  return out;
};

/* ================= hints ================= */
const TAG_HINT = {
  colloc: "Check which option naturally combines with the words next to the gap (a collocation).",
  grammar: "Decide what the sentence needs grammatically: a noun, verb, adjective or adverb, and in which form.",
  form: "All options may share a root — choose the word form (noun / verb / adjective / adverb) that fits the slot.",
  prep: "Look at the preposition before or after the gap: which word is used with it?",
  link: "Read the sentences on both sides: is the relationship contrast, addition, cause or result?",
  vocab: "Which option fits the meaning of the whole sentence, not just the words beside the gap?",
  cohesion: "Look for pronouns and reference words (this, these, such) that point back to an earlier idea.",
  comp: "Find the part of the passage the question is about before reading the options.",
  inference: "The answer is not stated directly: choose what must be true based on the passage.",
  paraphrase: "The correct option usually says the same thing as the passage in different words."
};
X.hint = (item, ans) => {
  if (item.hint) return item.hint;
  if (item.type === "fib" || item.type === "dd") {
    const n = (ans || []).findIndex(v => v == null || v === ""); const i = n < 0 ? 0 : n;
    const tag = String((item.gt || [])[i] || "vocab").split(",")[0].trim();
    return `Gap ${i + 1}: ${TAG_HINT[tag] || TAG_HINT.vocab}`;
  }
  if (item.type === "mcm") return `There are ${item.answer.length} correct answers. Remember: every wrong choice costs one point.`;
  if (item.type === "ro") return `The paragraph begins: “${item.items[0].split(" ").slice(0, 6).join(" ")}…” Look for the sentence that introduces the topic without referring back to anything.`;
  if (item.type === "mcs") { const wrong = item.options.map((_, i) => i).filter(i => i !== item.answer); return { elim: wrong[PTE.hash(item.id) % wrong.length], txt: "One option has been removed: it is not supported by the passage." }; }
  return TAG_HINT.comp;
};

/* ================= item components ================= */
const L = "ABCDEFGHIJ";
const passageHTML = (text, lexis) => X.lexify(esc(text).replace(/&lt;(\/?)b&gt;/g, "<$1b>").replace(/\n\n/g, "</p><p>"), lexis);

X.renderItem = (item, host, o = {}) => {
  const mode = o.mode || "practice", lexis = (mode === "learn" || mode === "teacher") && S.cfg.ann ? o.lexis : null;
  let ans = o.saved != null ? JSON.parse(JSON.stringify(o.saved)) : null, locked = false;
  const changed = () => o.onChange && o.onChange(ans);
  host.innerHTML = ""; host.className = `item item-${item.type}`;
  const head = `<div class="it-head"><span class="it-type">${T[item.type].icon} ${esc(T[item.type].name)}</span>${item.title ? `<span class="it-title">${esc(item.title)}</span>` : ""}</div>
    <p class="it-instr">${esc(instr(item))}</p>`;
  let api = {};

  if (item.type === "fib") {
    const segs = PTE.parseFib(item.text); const n = segs.filter(s => s.gap != null).length;
    if (!ans) ans = Array(n).fill(null);
    host.innerHTML = head + `<div class="passage fibp">${segs.map(s => s.t != null ? X.lexify(esc(s.t), lexis) :
      `<span class="gapw"><select class="gap" data-g="${s.gap}" aria-label="Gap ${s.gap + 1}"><option value="">&nbsp;</option>${s.opts.map((x, i) => `<option value="${i}"${ans[s.gap] === i ? " selected" : ""}>${esc(x)}</option>`).join("")}</select></span>`).join("")}</div>`;
    host.querySelectorAll("select.gap").forEach(sel => sel.onchange = () => { ans[+sel.dataset.g] = sel.value === "" ? null : +sel.value; changed(); });
    api.lock = () => host.querySelectorAll("select").forEach(s => s.disabled = true);
    api.mark = (res, showKey) => {
      host.querySelectorAll("select.gap").forEach((sel, i) => {
        sel.closest(".gapw").classList.toggle("ok", !!res.parts[i]); sel.closest(".gapw").classList.toggle("bad", !res.parts[i]);
        if (!res.parts[i] && showKey !== false) { const g = segs.filter(s => s.gap != null)[i]; sel.insertAdjacentHTML("afterend", `<span class="fix">${esc(g.opts[g.a])}</span>`); }
      });
    };
    api.key = () => { const gs = segs.filter(s => s.gap != null); return gs.map((g, i) => `<li><b>Gap ${i + 1}:</b> ${esc(g.opts[g.a])}</li>`).join(""); };
    api.explain = res => { const gs = segs.filter(s => s.gap != null);
      return `<ol class="ex-list">${gs.map((g, i) => `<li class="${res && !res.parts[i] ? "bad" : "ok"}"><p><b>Gap ${i + 1}</b> — correct: <b>${esc(g.opts[g.a])}</b>${res ? ` · your answer: <i>${ans[i] == null ? "no answer" : esc(g.opts[ans[i]])}</i>` : ""}</p><p>${(item.ex || [])[i] || ""}</p></li>`).join("")}</ol>`; };
  }

  else if (item.type === "dd") {
    const { segs, answers, bank } = PTE.parseDd(item);
    if (!ans) ans = Array(answers.length).fill(null);
    let picked = null;
    const draw = () => {
      host.innerHTML = head + `<div class="passage ddp">${segs.map(s => s.t != null ? X.lexify(esc(s.t), lexis) :
        `<button type="button" class="slot${ans[s.gap] ? " full" : ""}" data-g="${s.gap}" draggable="${!!ans[s.gap] && !locked}" aria-label="Gap ${s.gap + 1}${ans[s.gap] ? ": " + esc(ans[s.gap]) : ", empty"}">${ans[s.gap] ? esc(ans[s.gap]) : "&nbsp;"}</button>`).join("")}</div>
        <div class="bank" aria-label="Word bank">${bank.map((w, i) => ans.includes(w) && ans.filter(x => x === w).length >= bank.filter(x => x === w).length ? "" :
          `<button type="button" class="chip${picked === w ? " on" : ""}" data-w="${esc(w)}" draggable="${!locked}">${esc(w)}</button>`).join("")}</div>
        <p class="tiny muted">Drag a word into a gap, or tap a word and then a gap. Tap a filled gap to send the word back.</p>`;
      if (locked) return;
      host.querySelectorAll(".chip").forEach(c => {
        c.onclick = () => { picked = picked === c.dataset.w ? null : c.dataset.w; draw(); const nb = host.querySelector(`.chip[data-w="${CSS.escape(c.dataset.w)}"]`); nb && nb.focus(); };
        c.ondragstart = e => { e.dataTransfer.setData("text/plain", JSON.stringify({ w: c.dataset.w })); };
      });
      host.querySelectorAll(".slot").forEach(sl => {
        const g = +sl.dataset.g;
        sl.onclick = () => { if (picked) { ans[g] = picked; picked = null; } else if (ans[g]) ans[g] = null; changed(); draw(); host.querySelector(`.slot[data-g="${g}"]`).focus(); };
        sl.ondragstart = e => { e.dataTransfer.setData("text/plain", JSON.stringify({ w: ans[g], from: g })); };
        sl.ondragover = e => { e.preventDefault(); sl.classList.add("over"); };
        sl.ondragleave = () => sl.classList.remove("over");
        sl.ondrop = e => { e.preventDefault(); const d = JSON.parse(e.dataTransfer.getData("text/plain") || "{}"); if (!d.w) return;
          if (d.from != null) ans[d.from] = ans[g] || null; ans[g] = d.w; changed(); draw(); };
      });
      const bk = host.querySelector(".bank");
      bk.ondragover = e => e.preventDefault();
      bk.ondrop = e => { e.preventDefault(); const d = JSON.parse(e.dataTransfer.getData("text/plain") || "{}"); if (d.from != null) { ans[d.from] = null; changed(); draw(); } };
    };
    draw();
    api.lock = () => { locked = true; draw(); };
    api.mark = (res, showKey) => host.querySelectorAll(".slot").forEach((sl, i) => {
      sl.classList.add(res.parts[i] ? "ok" : "bad");
      if (!res.parts[i] && showKey !== false) sl.insertAdjacentHTML("afterend", `<span class="fix">${esc(answers[i])}</span>`);
    });
    api.key = () => answers.map((a, i) => `<li><b>Gap ${i + 1}:</b> ${esc(a)}</li>`).join("");
    api.explain = res => `<ol class="ex-list">${answers.map((a, i) => `<li class="${res && !res.parts[i] ? "bad" : "ok"}"><p><b>Gap ${i + 1}</b> — correct: <b>${esc(a)}</b>${res ? ` · your answer: <i>${ans[i] ? esc(ans[i]) : "no answer"}</i>` : ""}</p><p>${(item.ex || [])[i] || ""}</p></li>`).join("")}</ol>
      ${item.bank && item.bank.length ? `<p class="muted"><b>Unused distractors:</b> ${item.bank.map(esc).join(", ")}${item.bx ? ` — ${item.bx}` : ""}</p>` : ""}`;
  }

  else if (item.type === "ro") {
    if (!ans) ans = PTE.roStart(item);
    const start = PTE.roStart(item); // letters follow the starting (shuffled) position, so they never reveal the order
    const letter = i => L[start.indexOf(i)];
    const draw = (focusIdx) => {
      host.innerHTML = head + `<ol class="ro-list" aria-label="Paragraph order">${ans.map((orig, pos) => `<li class="ro-box" tabindex="0" draggable="${!locked}" data-pos="${pos}" aria-label="Box ${letter(orig)}, position ${pos + 1} of ${ans.length}">
        <span class="ro-l">${letter(orig)}</span><span class="ro-t">${X.lexify(esc(item.items[orig]), lexis)}</span>
        ${locked ? "" : `<span class="ro-btns"><button type="button" class="ic" data-mv="-1" aria-label="Move up"${pos === 0 ? " disabled" : ""}>↑</button><button type="button" class="ic" data-mv="1" aria-label="Move down"${pos === ans.length - 1 ? " disabled" : ""}>↓</button></span>`}</li>`).join("")}</ol>
        ${locked ? "" : `<p class="tiny muted">Drag the boxes, use the arrows, or focus a box and press ↑ / ↓.</p><div class="sr" aria-live="polite" id="ro-live"></div>`}`;
      if (locked) return;
      const move = (pos, d) => { const np = pos + d; if (np < 0 || np >= ans.length) return; [ans[pos], ans[np]] = [ans[np], ans[pos]]; changed(); draw(np);
        const lv = host.querySelector("#ro-live"); if (lv) lv.textContent = `Moved to position ${np + 1}`; };
      host.querySelectorAll(".ro-box").forEach(li => {
        const pos = +li.dataset.pos;
        li.querySelectorAll("[data-mv]").forEach(b => b.onclick = e => { e.stopPropagation(); move(pos, +b.dataset.mv); });
        li.onkeydown = e => { if (e.key === "ArrowUp") { e.preventDefault(); move(pos, -1); } if (e.key === "ArrowDown") { e.preventDefault(); move(pos, 1); } };
        li.ondragstart = e => { e.dataTransfer.setData("text/plain", String(pos)); li.classList.add("drag"); };
        li.ondragend = () => li.classList.remove("drag");
        li.ondragover = e => { e.preventDefault(); li.classList.add("over"); };
        li.ondragleave = () => li.classList.remove("over");
        li.ondrop = e => { e.preventDefault(); const from = +e.dataTransfer.getData("text/plain"); if (isNaN(from) || from === pos) return; const [x] = ans.splice(from, 1); ans.splice(pos, 0, x); changed(); draw(pos); };
      });
      if (focusIdx != null) { const f = host.querySelector(`.ro-box[data-pos="${focusIdx}"]`); f && f.focus(); }
    };
    draw();
    api.lock = () => { locked = true; draw(); };
    api.mark = res => {
      const boxes = host.querySelectorAll(".ro-box");
      boxes.forEach((b, i) => { if (i < boxes.length - 1) b.insertAdjacentHTML("afterend", `<li class="ro-pair ${res.parts[i] ? "ok" : "bad"}" aria-hidden="true">${res.parts[i] ? "✓ correct pair" : "✗ not a correct pair"}</li>`); });
    };
    api.key = () => `<li>${item.items.map((_, i) => letter(i)).join(" → ")}</li>`;
    api.explain = () => `<p><b>Correct order:</b> ${item.items.map((_, i) => letter(i)).join(" → ")}</p>
      <ol class="ro-key">${item.items.map((t, i) => `<li><span class="ro-l">${letter(i)}</span> ${esc(t)}${i < item.items.length - 1 && item.links && item.links[i] ? `<p class="ro-link">↓ ${item.links[i]}</p>` : ""}</li>`).join("")}</ol>`;
    api.letter = letter;
  }

  else if (item.type === "mcm" || item.type === "mcs") {
    const multi = item.type === "mcm";
    if (ans == null) ans = multi ? [] : null;
    const draw = () => {
      host.innerHTML = head + `<div class="split"><div class="passage mcp"><p>${passageHTML(item.text, lexis)}</p></div>
        <fieldset class="q"><legend>${esc(item.q)}</legend>${item.options.map((op, i) => `<label class="opt" data-i="${i}">
          <input type="${multi ? "checkbox" : "radio"}" name="q-${esc(item.id)}" value="${i}"${multi ? (ans.includes(i) ? " checked" : "") : (ans === i ? " checked" : "")}${locked ? " disabled" : ""}>
          <span class="ol">${L[i]}</span><span>${esc(op)}</span></label>`).join("")}</fieldset></div>`;
      host.querySelectorAll("input").forEach(inp => inp.onchange = () => {
        if (multi) ans = [...host.querySelectorAll("input:checked")].map(x => +x.value); else ans = +inp.value; changed();
      });
    };
    draw();
    api.lock = () => { locked = true; host.querySelectorAll("input").forEach(i => i.disabled = true); };
    api.elim = i => { const l = host.querySelector(`.opt[data-i="${i}"]`); if (l) { l.classList.add("elim"); l.querySelector("input").disabled = true; } };
    api.mark = (res, showKey) => host.querySelectorAll(".opt").forEach(l => {
      const i = +l.dataset.i, right = multi ? item.answer.includes(i) : item.answer === i, sel = multi ? ans.includes(i) : ans === i;
      if (sel && right) l.classList.add("ok"); else if (sel) l.classList.add("bad"); else if (right && showKey !== false) l.classList.add("miss");
    });
    api.key = () => `<li>${multi ? item.answer.map(i => L[i]).join(", ") : L[item.answer]}</li>`;
    api.explain = res => {
      const rows = item.options.map((op, i) => {
        const right = multi ? item.answer.includes(i) : item.answer === i, sel = multi ? (ans || []).includes(i) : ans === i;
        const tag = right ? (sel ? "✓ correct, selected" + (multi ? " (+1)" : "") : "correct, not selected") : (sel ? "✗ incorrect, selected" + (multi ? " (−1)" : "") : "incorrect");
        return `<li class="${right ? "ok" : sel ? "bad" : ""}"><p><b>${L[i]}.</b> ${esc(op)} <span class="tagx">${res ? tag : right ? "correct" : "incorrect"}</span></p><p>${(item.ex || [])[i] || ""}</p></li>`;
      }).join("");
      return `<ul class="ex-list">${rows}</ul>${multi && res ? `<p class="muted">Score: ${res.right} correct − ${res.wrong} incorrect = ${res.right - res.wrong} → ${res.score} (never below zero).</p>` : ""}`;
    };
  }

  api.get = () => ans;
  api.check = () => PTE.score(item, ans);
  api.answered = () => item.type === "ro" ? true : item.type === "mcs" ? ans != null : item.type === "mcm" ? ans.length > 0 : ans.some(v => v != null && v !== "");
  return api;
};

function instr(item) {
  return {
    fib: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
    mcm: "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
    ro: "The text boxes have been placed in a random order. Restore the original order.",
    dd: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. There are more words than you need.",
    mcs: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct."
  }[item.type];
}

/* extra feedback: pattern, extra example, evidence, revision */
X.extraFeedback = item => {
  const tags = PTE.tagsOf(item);
  const rev = [...new Set(tags.map(t => PTE.REVISE[t]).filter(Boolean).map(r => r.join("|")))].map(r => r.split("|"));
  return `${item.pat ? `<div class="fb-box"><b>Lexical pattern / rule</b><p>${item.pat}</p></div>` : ""}
    ${item.add ? `<div class="fb-box"><b>Additional example</b><p>${item.add}</p></div>` : ""}
    ${item.ev ? `<div class="fb-box"><b>Supporting evidence</b><p>“${esc(item.ev)}”</p></div>` : ""}
    <div class="fb-box"><b>Recommended revision</b><p>${rev.map(([h, t]) => `<a href="#/${h}">${esc(t)}</a>`).join(" · ")}</p>
    <p>${tags.filter(t => PTE.SKILLS[t]).map(t => `<a class="btn ghost sm" href="#/pattern/${t}">Practise this pattern: ${esc(PTE.SKILLS[t])}</a>`).join(" ")}</p></div>`;
};

/* ================= practice session ================= */
const fmt = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
X.fmt = fmt;
let activeTimer = null;
X.stopTimers = () => { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } };

/* cfg: {title, items, mode, secs, ctx, lexisFor(item), onFinish(summary), kind:"mock"|"mini"|"set"} */
X.runSession = (host, cfg) => {
  X.stopTimers();
  const items = cfg.items, N = items.length, mode = cfg.mode;
  const exam = mode === "exam", teacher = mode === "teacher";
  const st = { i: 0, ans: Array(N).fill(null), res: Array(N).fill(null), t: Array(N).fill(0), done: Array(N).fill(false), start: Date.now(), enter: Date.now(), finished: false };
  let ctl = null, left = cfg.secs || 0, showExpl = false;
  host.innerHTML = `<div class="sess ${exam ? "exam" : ""}">
    <div class="sess-top"><div><p class="eyebrow">${esc(modeName(mode))}${exam ? " · results at the end" : ""}</p><h2>${esc(cfg.title)}</h2></div>
      <div class="sess-meta"><span class="timer" ${cfg.secs || (S.cfg.timer && mode === "practice") ? "" : "hidden"} aria-live="off"></span><span class="pcount"></span>
      <button type="button" class="btn ghost sm fs">⛶ Full screen</button></div></div>
    <div class="dots" role="list"></div>
    <div class="sess-body"></div>
    <div class="sess-fb" aria-live="polite"></div>
    <div class="sess-nav"></div></div>`;
  const body = host.querySelector(".sess-body"), fb = host.querySelector(".sess-fb"), navb = host.querySelector(".sess-nav"), dots = host.querySelector(".dots");
  host.querySelector(".fs").onclick = () => { const el = host.querySelector(".sess"); document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen && el.requestFullscreen(); };
  const timerEl = host.querySelector(".timer");
  if (cfg.secs) {
    timerEl.textContent = "⏱ " + fmt(left);
    activeTimer = setInterval(() => { left--; timerEl.textContent = "⏱ " + fmt(left); timerEl.classList.toggle("low", left <= 60); if (left <= 0) { X.stopTimers(); finish(true); } }, 1000);
  } else if (S.cfg.timer && mode === "practice") {
    activeTimer = setInterval(() => { timerEl.textContent = "⏱ " + fmt((Date.now() - st.start) / 1000); }, 1000);
  }
  const leave = () => { st.t[st.i] += (Date.now() - st.enter) / 1000; st.enter = Date.now(); if (ctl) st.ans[st.i] = ctl.get(); };
  const drawDots = () => { dots.innerHTML = items.map((it, k) => `<span role="listitem" class="dot ${k === st.i ? "cur" : ""} ${st.done[k] ? (st.res[k] && !exam ? (st.res[k].score === st.res[k].max ? "ok" : st.res[k].score ? "part" : "bad") : "sub") : ""}" title="${esc(T[it.type].short)}">${k + 1}</span>`).join(""); };
  const submit = () => {
    if (st.done[st.i]) return;
    st.ans[st.i] = ctl.get(); const res = ctl.check(); st.res[st.i] = res; st.done[st.i] = true;
    X.record(items[st.i], st.ans[st.i], res, st.t[st.i] + (Date.now() - st.enter) / 1000, cfg.ctx);
    return res;
  };
  const show = () => {
    const it = items[st.i];
    ctl = X.renderItem(it, body, { mode, lexis: cfg.lexisFor ? cfg.lexisFor(it) : null, saved: st.ans[st.i], onChange: a => st.ans[st.i] = a });
    host.querySelector(".pcount").textContent = `Question ${st.i + 1} of ${N}`;
    fb.innerHTML = ""; showExpl = false;
    if (st.done[st.i] && !exam) { ctl.lock(); ctl.mark(st.res[st.i], !teacher || S.cfg.showAns); feedback(); }
    drawDots(); drawNav();
  };
  const feedback = () => {
    const it = items[st.i], res = st.res[st.i];
    fb.innerHTML = `<div class="pfb ${res.score === res.max ? "good" : res.score ? "part" : "poor"}"><p class="pfb-score">${res.score} / ${res.max} point${res.max > 1 ? "s" : ""}</p>
      ${teacher && !S.cfg.expl && !showExpl ? `<button type="button" class="btn ghost sm" data-x="expl">Reveal explanation</button>` : `<details class="expl" ${mode === "learn" || showExpl ? "open" : ""}><summary>Explain answer</summary>${ctl.explain(res)}${X.extraFeedback(it)}</details>`}</div>`;
    const b = fb.querySelector('[data-x="expl"]'); if (b) b.onclick = () => { showExpl = true; feedback(); };
  };
  const drawNav = () => {
    const done = st.done[st.i], last = st.i === N - 1;
    const B = (k, t, cls = "ghost") => `<button type="button" class="btn ${cls}" data-a="${k}">${t}</button>`;
    let h = "";
    if (!exam && st.i > 0) h += B("prev", "← Previous");
    if (mode === "learn" && !done) h += B("hint", "Hint");
    if (exam) h += B(last ? "finish" : "next", last ? "Finish test" : "Next →", "");
    else {
      if (!done) h += teacher && !S.cfg.auto ? B("reveal", "Reveal answer", "") : B("check", mode === "learn" ? "Check answer" : "Submit", "");
      if (done && mode === "learn") h += B("retry", "Try again");
      h += last ? B("finish", "See results", done ? "" : "ghost") : B("next", "Next →", done ? "" : "ghost");
    }
    navb.innerHTML = h;
    navb.querySelectorAll("[data-a]").forEach(b => b.onclick = () => act(b.dataset.a));
  };
  const act = a => {
    if (a === "prev") { leave(); st.i--; show(); }
    else if (a === "next") { leave(); if (exam) submit(); st.i++; show(); }
    else if (a === "hint") { const h = X.hint(items[st.i], ctl.get()); if (typeof h === "object") { ctl.elim && ctl.elim(h.elim); fb.innerHTML = `<p class="hintp">💡 ${esc(h.txt)}</p>`; } else fb.innerHTML = `<p class="hintp">💡 ${esc(h)}</p>`; }
    else if (a === "check") { if (!ctl.answered() && !confirm("Some answers are empty. Submit anyway?")) return; leave(); const r = submit(); ctl.lock(); ctl.mark(r); feedback(); drawDots(); drawNav(); }
    else if (a === "reveal") { leave(); const r = submit(); ctl.lock(); ctl.mark(r, true); feedback(); drawDots(); drawNav(); }
    else if (a === "retry") { st.done[st.i] = false; st.res[st.i] = null; st.ans[st.i] = null; show(); }
    else if (a === "finish") { leave(); if (exam && !st.done[st.i]) submit(); finish(false); }
  };
  const finish = (timeout) => {
    if (st.finished) return; st.finished = true; X.stopTimers();
    if (timeout) { leave(); for (let k = 0; k < N; k++) if (!st.done[k]) { if (k === st.i && ctl) st.ans[k] = ctl.get(); const r = PTE.score(items[k], st.ans[k]); st.res[k] = r; st.done[k] = true; X.record(items[k], st.ans[k], r, st.t[k], cfg.ctx); } }
    const summary = { items, ans: st.ans, res: st.res, t: st.t, total: (Date.now() - st.start) / 1000, timeout };
    cfg.onFinish && cfg.onFinish(summary);
    X.results(host, cfg, summary);
  };
  show();
  return { finish };
};
const modeName = m => ({ learn: "Learn mode", practice: "Practice mode", exam: "Exam mode", teacher: "Teacher mode" })[m] || m;
X.modeName = modeName;

/* ================= results ================= */
X.results = (host, cfg, sm) => {
  const { items, res, t } = sm;
  const raw = res.reduce((a, r) => a + (r ? r.score : 0), 0), max = items.reduce((a, it) => a + PTE.maxScore(it), 0);
  const byType = {}; items.forEach((it, k) => { const b = byType[it.type] || (byType[it.type] = [0, 0, 0, 0]); b[0] += res[k] ? res[k].score : 0; b[1] += PTE.maxScore(it); b[2] += t[k]; b[3]++; });
  const sk = {}; items.forEach((it, k) => {
    if (!res[k]) return;
    if ((it.type === "fib" || it.type === "dd") && it.gt) res[k].parts.forEach((ok, i) => String(it.gt[i] || "vocab").split(",").forEach(tg => { const r = sk[tg.trim()] || (sk[tg.trim()] = [0, 0]); r[0] += ok ? 1 : 0; r[1]++; }));
    else PTE.tagsOf(it).forEach(tg => { const r = sk[tg] || (sk[tg] = [0, 0]); r[0] += res[k].score; r[1] += res[k].max; });
  });
  const weak = Object.entries(sk).filter(([, [a, b]]) => b && a / b < .75).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]);
  const vocabWeak = [], gramWeak = [];
  items.forEach((it, k) => { if (!res[k] || it.type === "ro" || it.type === "mcm" || it.type === "mcs") return;
    const correct = it.type === "fib" ? PTE.parseFib(it.text).filter(s => s.gap != null).map(g => g.opts[g.a]) : PTE.parseDd(it).answers;
    res[k].parts.forEach((ok, i) => { if (ok) return; const tg = String((it.gt || [])[i] || "vocab"); (/grammar|form|prep/.test(tg) ? gramWeak : vocabWeak).push(correct[i]); }); });
  const pct = max ? Math.round(raw / max * 100) : 0;
  host.innerHTML = `<div class="results">
    <p class="eyebrow">${esc(cfg.title)} · ${sm.timeout ? "time is up — answers were submitted automatically" : "completed"}</p>
    <h2>Your results</h2>
    <div class="res-big"><div><b>${raw}</b><span>raw points</span></div><div><b>${max}</b><span>maximum</span></div><div><b>${pct}%</b><span>accuracy</span></div><div><b>${fmt(sm.total)}</b><span>total time</span></div></div>
    <p class="note-box">This is a <b>practice score</b> based on official PTE task formats and scoring rules (partial credit and negative marking). It is <b>not</b> an official PTE Academic score and is not converted to the 10–90 scale.</p>
    <h3>Performance by task type</h3>
    <table class="tbl"><thead><tr><th>Task type</th><th>Items</th><th>Points</th><th>Accuracy</th><th>Time</th></tr></thead><tbody>
    ${PTE.ORDER.filter(tp => byType[tp]).map(tp => { const b = byType[tp]; return `<tr><td>${esc(T[tp].short)}</td><td>${b[3]}</td><td>${b[0]} / ${b[1]}</td><td>${bar(b[0], b[1])}</td><td>${fmt(b[2])}</td></tr>`; }).join("")}</tbody></table>
    <h3>Time spent on each question</h3>
    <div class="tq">${items.map((it, k) => `<div class="tq-r"><span>${k + 1}. ${esc(T[it.type].short)}</span><span class="tq-b"><i style="width:${Math.min(100, t[k] / Math.max(...t, 1) * 100)}%"></i></span><span>${fmt(t[k])}</span><span>${res[k] ? res[k].score + "/" + res[k].max : "–"}</span></div>`).join("")}</div>
    ${weak.length ? `<h3>Skills to work on</h3><ul class="weak">${weak.map(([tg, [a, b]]) => `<li><b>${esc(PTE.SKILLS[tg] || tg)}</b> — ${a}/${b} ${PTE.REVISE[tg] ? `· <a href="#/${PTE.REVISE[tg][0]}">revise: ${esc(PTE.REVISE[tg][1])}</a>` : ""} · <a href="#/pattern/${tg}">practise</a></li>`).join("")}</ul>` : `<p class="good-box">No weak skill areas in this session. Well done!</p>`}
    ${vocabWeak.length ? `<p><b>Vocabulary weaknesses:</b> ${[...new Set(vocabWeak)].map(w => LEX[X.lexKey(w)] ? `<button type="button" class="vw" data-w="${esc(LEX[X.lexKey(w)].w)}">${esc(w)}</button>` : esc(w)).join(", ")}</p>` : ""}
    ${gramWeak.length ? `<p><b>Grammar & word-pattern weaknesses:</b> ${[...new Set(gramWeak)].map(esc).join(", ")}</p>` : ""}
    <h3>Review your answers</h3>
    <div class="rev">${items.map((it, k) => `<details class="rev-i ${res[k] && res[k].score === res[k].max ? "ok" : "bad"}"><summary>${k + 1}. ${esc(T[it.type].short)} — ${res[k] ? res[k].score : 0}/${PTE.maxScore(it)}</summary><div class="rev-b" data-k="${k}"></div></details>`).join("")}</div>
    <div class="cta"><button type="button" class="btn" data-a="again">Try again</button><a class="btn ghost" href="#/mistakes">My incorrect answers</a><a class="btn ghost" href="#/progress">Progress & analytics</a></div></div>`;
  host.querySelectorAll(".rev-i").forEach(d => d.addEventListener("toggle", () => {
    const b = d.querySelector(".rev-b"); if (!d.open || b.dataset.done) return; b.dataset.done = 1; const k = +b.dataset.k;
    const box = document.createElement("div"); b.appendChild(box);
    const c = X.renderItem(items[k], box, { mode: "practice", saved: sm.ans[k] }); c.lock(); c.mark(res[k] || PTE.score(items[k], sm.ans[k]));
    b.insertAdjacentHTML("beforeend", `<div class="expl">${c.explain(res[k])}${X.extraFeedback(items[k])}</div>`);
  }));
  host.querySelector('[data-a="again"]').onclick = () => X.runSession(host, cfg);
  host.scrollIntoView({ behavior: "smooth", block: "start" });
};
const bar = (a, b) => { const p = b ? Math.round(a / b * 100) : 0; return `<span class="pbar" title="${p}%"><i style="width:${p}%"></i></span> ${p}%`; };
X.bar = bar;

/* ================= vocabulary exercise sets (12 per module) ================= */
const SETS = [
  ["match", "Match words and definitions"], ["context", "Vocabulary in context"], ["colloc", "Collocation builder"], ["wf", "Word formation"],
  ["syn", "Synonyms in context"], ["nat", "Choose the most natural expression"], ["prep", "Dependent prepositions"], ["para", "Academic paraphrasing"],
  ["conf", "Confusing words"], ["bad", "Identify the incorrect collocation"], ["gap", "Lexical gap-fill text"], ["recall", "Active vocabulary recall"]
];
X.SETS = SETS;
const gapify = (s, forms) => {
  const m = s.match(/\*([^*]+)\*/); if (m) return { q: s.replace(/\*[^*]+\*/, "_____"), a: m[1] };
  for (const f of forms) { const re = new RegExp("(^|[^A-Za-z])(" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i"); const mm = s.match(re); if (mm) return { q: s.replace(re, "$1_____"), a: mm[2] }; }
  return null;
};
X.buildSet = (mod, kind) => {
  const lx = mod.lexis, h = PTE.hash(mod.id + kind), pick = (n, filt) => PTE.shuffle(lx.filter(filt || (() => true)), h).slice(0, n);
  const others = (e, n, f) => PTE.shuffle(lx.filter(x => x !== e && (f ? f(x) : true)), h + PTE.hash(e.w)).slice(0, n);
  const v = mod.vocab || {};
  if (kind === "match") return { kind: "match", qs: pick(8).map(e => ({ l: e.w, r: e.def, why: `<b>${esc(e.w)}</b> (${esc(e.pos)}) — ${esc(e.def)}` })) };
  if (kind === "context") return { kind: "mc", qs: pick(10, e => e.ex2 && e.ex2.length).map(e => {
    const g = gapify(e.ex2[0], PTE.formsOf(e)); if (!g) return null;
    const ds = others(e, 3, x => x.pos === e.pos).concat(others(e, 3)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
    const o = PTE.shuffle([g.a].concat(ds.map(d => d.w)), PTE.hash(e.w));
    return { q: esc(g.q).replace("_____", "<span class='blank'>_____</span>"), o, a: o.indexOf(g.a), why: `<b>${esc(g.a)}</b>: ${esc(e.def)}. ${e.col && e.col[0] ? `Typical pattern: <i>${esc(e.col[0])}</i>.` : ""}`, w: e.w, tag: "vocab" };
  }).filter(Boolean) };
  if (kind === "colloc") {
    const cands = [];
    lx.forEach(e => (e.col || []).forEach(c => { const words = c.split(" "); if (words.length >= 2) cands.push({ e, c }); }));
    const sel = PTE.shuffle(cands, h).filter((x, i, a) => a.findIndex(y => y.e === x.e) === i).slice(0, 8);
    return { kind: "mc", qs: sel.map(({ e, c }) => {
      const words = c.split(" "); const k = words.findIndex(w => PTE.formsOf(e).some(f => f.toLowerCase().startsWith(w.toLowerCase().slice(0, 4))));
      const hide = k >= 0 ? k : 0; const key = words[hide];
      const pool = PTE.shuffle(cands.filter(x => x.e !== e).map(x => x.c.split(" ")).flat().filter(w => w.length > 3 && w.toLowerCase() !== key.toLowerCase() && !/^(the|and|with|from|into|for|of)$/i.test(w)), h + 3);
      const ds = [...new Set(pool)].slice(0, 3); const o = PTE.shuffle([key].concat(ds), PTE.hash(c));
      return { q: `Complete the natural academic expression: <b>${words.map((w, i) => i === hide ? "<span class='blank'>_____</span>" : esc(w)).join(" ")}</b>`, o, a: o.indexOf(key), why: `<b>${esc(c)}</b> is a common collocation. ${esc(e.def)}`, w: e.w, tag: "colloc" };
    }) };
  }
  if (kind === "wf") return { kind: "input", qs: (v.wf || []).map(x => ({ q: `${esc(x.s).replace("_____", "<span class='blank'>_____</span>")} <span class="base">${esc(x.base)}</span>`, a: x.a, why: x.why || "", tag: "form" })) };
  if (kind === "syn") return { kind: "mc", qs: pick(10, e => e.syn && e.syn.length).map(e => {
    const found = PTE.sentenceWith((mod.article || []).join(" "), PTE.formsOf(e));
    const ctx = found ? esc(found.s).replace(new RegExp("(" + found.f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "i"), "<mark>$1</mark>") : `<mark>${esc(e.w)}</mark>`;
    const ds = others(e, 6).filter(x => x.syn && x.syn.length).slice(0, 3).map(x => x.syn[0]);
    const o = PTE.shuffle([e.syn[0]].concat(ds), PTE.hash(e.w + "s"));
    return { q: `“${ctx}” — Which word or phrase is closest in meaning to the highlighted expression?`, o, a: o.indexOf(e.syn[0]), why: `<b>${esc(e.syn[0])}</b> is the closest synonym of <b>${esc(e.w)}</b> here (${esc(e.def)}).`, w: e.w, tag: "vocab" };
  }) };
  if (kind === "nat") return { kind: "mc", qs: (v.nat || []).map(x => ({ q: esc(x.s).replace("_____", "<span class='blank'>_____</span>"), o: x.o, a: x.a, why: x.why, tag: "colloc" })) };
  if (kind === "prep") return { kind: "input", qs: (v.prep || []).map(x => ({ q: esc(x.s).replace("_____", "<span class='blank'>_____</span>"), a: x.a, why: x.why, tag: "prep" })) };
  if (kind === "para") return { kind: "mc", qs: (v.para || []).map(x => ({ q: `<i>“${esc(x.s)}”</i><br>Which sentence keeps the original meaning?`, o: x.o, a: x.a, why: x.why, tag: "paraphrase" })) };
  if (kind === "conf") return { kind: "mc", qs: (v.conf || []).map(x => ({ q: esc(x.s).replace("_____", "<span class='blank'>_____</span>"), o: x.o, a: x.a, why: x.why, tag: "vocab" })) };
  if (kind === "bad") return { kind: "fix", qs: (v.bad || []).map(x => ({ s: x.s, fix: x.fix, why: x.why, tag: "colloc" })) };
  if (kind === "gap") return { kind: "gap", item: v.gap ? { id: mod.id + "-gap", type: "dd", text: v.gap.text, bank: v.gap.bank || [], ex: v.gap.ex || [], title: v.gap.title } : null, tag: "vocab" };
  if (kind === "recall") return { kind: "input", qs: pick(10).map(e => ({ q: `<b>${esc(e.def)}</b>${e.ru ? ` <span class="ru">(${esc(e.ru)})</span>` : ""}<br><span class="muted">${esc(e.pos)} · starts with “${esc(e.w[0])}” · ${e.w.length} characters</span>`, a: [e.w], why: `<b>${esc(e.w)}</b> ${esc(e.ipa)}${e.ex2 ? ` — e.g. ${esc(e.ex2[0].replace(/\*/g, ""))}` : ""}`, w: e.w, tag: "vocab", hint: e.w.slice(0, Math.ceil(e.w.length / 3)) })) };
  return { kind: "mc", qs: [] };
};
X.setSize = s => s.kind === "gap" ? (s.item ? PTE.maxScore(s.item) : 0) : s.qs.length;

const norm = s => String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
X.runSet = (host, mod, k) => {
  const [kind, title] = SETS[k], set = X.buildSet(mod, kind), key = mod.id + ":" + k;
  const teacher = S.cfg.teacher;
  host.innerHTML = `<div class="vset"><p class="eyebrow">Vocabulary practice · Exercise ${k + 1} of 12</p><h2>${esc(title)}</h2><div class="vq"></div>
    <div class="cta"><button type="button" class="btn" data-a="check">${teacher && !S.cfg.auto ? "Reveal answers" : "Check answers"}</button><button type="button" class="btn ghost" data-a="reset">Try again</button>
    ${k < 11 ? `<button type="button" class="btn ghost" data-a="next">Next exercise →</button>` : ""}</div><div class="vres" aria-live="polite"></div></div>`;
  const qh = host.querySelector(".vq");
  let gapCtl = null, matchState = null;
  if (set.kind === "mc") qh.innerHTML = set.qs.map((q, i) => `<fieldset class="vqi" data-i="${i}"><legend><span class="qn">${i + 1}</span> ${q.q}</legend>${q.o.map((o, j) => `<label class="opt"><input type="radio" name="v${i}" value="${j}"><span class="ol">${L[j]}</span><span>${esc(o)}</span></label>`).join("")}<div class="why" hidden></div></fieldset>`).join("");
  if (set.kind === "input") qh.innerHTML = set.qs.map((q, i) => `<div class="vqi" data-i="${i}"><p><span class="qn">${i + 1}</span> ${q.q}</p><input class="inp" type="text" autocomplete="off" spellcheck="false" aria-label="Answer ${i + 1}">${q.hint ? ` <button type="button" class="btn ghost sm" data-hint="${i}">Hint</button>` : ""}<div class="why" hidden></div></div>`).join("");
  if (set.kind === "fix") qh.innerHTML = set.qs.map((q, i) => `<div class="vqi" data-i="${i}"><p><span class="qn">${i + 1}</span> ${q.s.split(/(\[[^\]]+\]|\s+)/).filter(x => x !== "").map(tok => /^\s+$/.test(tok) ? tok : `<button type="button" class="tok" data-bad="${tok.startsWith("[") ? 1 : 0}">${esc(tok.replace(/[[\]]/g, ""))}</button>`).join("")}</p>
      <p class="fixrow" hidden>Correct it: <input class="inp" type="text" autocomplete="off" aria-label="Correction ${i + 1}"></p><div class="why" hidden></div></div>`).join("");
  if (set.kind === "gap") { if (set.item) { const box = document.createElement("div"); qh.appendChild(box); gapCtl = X.renderItem(set.item, box, { mode: "learn", lexis: mod.lexis }); } else qh.innerHTML = "<p>No text.</p>"; }
  if (set.kind === "match") {
    const right = PTE.shuffle(set.qs.map((q, i) => i), PTE.hash(key));
    matchState = { pick: null, pairs: {} };
    qh.innerHTML = `<p class="muted">Click a word, then click its definition. Click a matched word again to undo.</p><div class="match"><div class="mcol">${set.qs.map((q, i) => `<button type="button" class="mw" data-l="${i}">${esc(q.l)}</button>`).join("")}</div>
      <div class="mcol">${right.map(i => `<button type="button" class="md" data-r="${i}">${esc(set.qs[i].r)}</button>`).join("")}</div></div><div class="why" hidden></div>`;
    const redraw = () => qh.querySelectorAll(".mw").forEach(b => { const l = +b.dataset.l; b.classList.toggle("on", matchState.pick === l); b.classList.toggle("paired", matchState.pairs[l] != null);
      b.dataset.n = matchState.pairs[l] != null ? Object.keys(matchState.pairs).indexOf(String(l)) + 1 : ""; qh.querySelectorAll(".md").forEach(d => { const owner = Object.keys(matchState.pairs).find(x => matchState.pairs[x] === +d.dataset.r); d.classList.toggle("paired", owner != null); d.dataset.n = owner != null ? Object.keys(matchState.pairs).indexOf(owner) + 1 : ""; }); });
    qh.querySelectorAll(".mw").forEach(b => b.onclick = () => { const l = +b.dataset.l; if (matchState.pairs[l] != null) { delete matchState.pairs[l]; matchState.pick = null; } else matchState.pick = l; redraw(); });
    qh.querySelectorAll(".md").forEach(d => d.onclick = () => { if (matchState.pick == null) return; const r = +d.dataset.r; Object.keys(matchState.pairs).forEach(x => { if (matchState.pairs[x] === r) delete matchState.pairs[x]; }); matchState.pairs[matchState.pick] = r; matchState.pick = null; redraw(); });
  }
  qh.querySelectorAll("[data-hint]").forEach(b => b.onclick = () => { const q = set.qs[+b.dataset.hint]; const inp = b.parentNode.querySelector("input"); if (!inp.value) inp.value = q.hint; inp.focus(); });
  qh.querySelectorAll(".tok").forEach(t => t.onclick = () => { const row = t.closest(".vqi"); row.querySelectorAll(".tok").forEach(x => x.classList.remove("on")); t.classList.add("on"); row.querySelector(".fixrow").hidden = false; row.querySelector(".fixrow input").focus(); });

  host.querySelector('[data-a="check"]').onclick = () => {
    let got = 0, tot = 0; const sk = {};
    const mark = (el, ok, why, tag) => { tot++; if (ok) got++; el.classList.add(ok ? "ok" : "bad"); const w = el.querySelector(".why"); if (w) { w.hidden = false; w.innerHTML = (ok ? "✓ " : "✗ ") + why; } const r = sk[tag] || (sk[tag] = [0, 0]); r[0] += ok ? 1 : 0; r[1]++; };
    if (set.kind === "mc") qh.querySelectorAll(".vqi").forEach(el => { const q = set.qs[+el.dataset.i], c = el.querySelector("input:checked"); const ok = c && +c.value === q.a;
      el.querySelectorAll(".opt").forEach((o, j) => { if (j === q.a) o.classList.add("miss"); }); mark(el, ok, `Correct answer: <b>${esc(q.o[q.a])}</b>. ${q.why || ""}`, q.tag); if (!ok && q.w) diff(q.w); });
    if (set.kind === "input") qh.querySelectorAll(".vqi").forEach(el => { const q = set.qs[+el.dataset.i], v = norm(el.querySelector("input").value); const ok = q.a.some(a => norm(a) === v);
      mark(el, ok, `Answer: <b>${q.a.map(esc).join(" / ")}</b>. ${q.why || ""}`, q.tag); if (!ok && q.w) diff(q.w); });
    if (set.kind === "fix") qh.querySelectorAll(".vqi").forEach(el => { const q = set.qs[+el.dataset.i], on = el.querySelector(".tok.on"); const v = norm(el.querySelector(".fixrow input").value);
      const ok = !!on && on.dataset.bad === "1" && q.fix.some(f => norm(f) === v); el.querySelectorAll('.tok[data-bad="1"]').forEach(t => t.classList.add("badtok"));
      mark(el, ok, `The unnatural word is <b>${esc((q.s.match(/\[([^\]]+)\]/) || [])[1] || "")}</b> → <b>${q.fix.map(esc).join(" / ")}</b>. ${q.why || ""}`, q.tag); });
    if (set.kind === "match") { set.qs.forEach((q, i) => { tot++; const ok = matchState.pairs[i] === i; if (ok) got++; const b = qh.querySelector(`.mw[data-l="${i}"]`); b.classList.add(ok ? "ok" : "bad"); const r = sk.vocab || (sk.vocab = [0, 0]); r[0] += ok ? 1 : 0; r[1]++; if (!ok) diff(q.l); });
      const w = qh.querySelector(".why"); w.hidden = false; w.innerHTML = `<ul>${set.qs.map(q => `<li>${q.why}</li>`).join("")}</ul>`; }
    if (set.kind === "gap" && gapCtl) { const r = gapCtl.check(); got = r.score; tot = r.max; gapCtl.lock(); gapCtl.mark(r); qh.insertAdjacentHTML("beforeend", `<div class="expl">${gapCtl.explain(r)}</div>`); sk.vocab = [got, tot]; }
    const prev = S.st.sets[key] || {}; S.st.sets[key] = { best: Math.max(prev.best || 0, got), last: got, max: tot, n: (prev.n || 0) + 1, ts: Date.now(), sk: Object.entries(sk).map(([t, [a, b]]) => [t, a, b]) }; S.save();
    host.querySelector(".vres").innerHTML = `<p class="pfb-score">${got} / ${tot}</p>`;
    host.querySelector('[data-a="check"]').disabled = true;
  };
  function diff(w) { const k2 = X.lexKey(w); if (LEX[k2]) { const v = S.st.voc[k2] || (S.st.voc[k2] = { added: Date.now(), box: 0, due: Date.now(), src: "mistake" }); v.fails = (v.fails || 0) + 1; v.difficult = true; v.due = Date.now(); } }
  host.querySelector('[data-a="reset"]').onclick = () => X.runSet(host, mod, k);
  const nx = host.querySelector('[data-a="next"]'); if (nx) nx.onclick = () => { location.hash = `#/module/${mod.id}/vocab/${k + 1}`; };
};

/* ================= print (worksheets and answer keys) ================= */
X.printView = (items, key, title) => {
  const blankFib = it => esc(it.text).replace(/\{\{([^}]+)\}\}/g, (m, g) => ` ______ [${g.split("|").map(x => x.replace(/^\*/, "")).join(" / ")}] `);
  const html = items.map((it, k) => {
    let body = "";
    if (it.type === "fib") body = `<p>${blankFib(it)}</p>`;
    else if (it.type === "dd") { const d = PTE.parseDd(it); body = `<p>${esc(it.text).replace(/\{\{[^}]+\}\}/g, " ______ ")}</p><p class="pbank">${d.bank.map(esc).join(" · ")}</p>`; }
    else if (it.type === "ro") { const st = PTE.roStart(it); body = `<ol class="pro">${st.map((orig, i) => `<li><b>${L[i]}</b> ${esc(it.items[orig])}</li>`).join("")}</ol><p>Order: ____ ____ ____ ____ ${it.items.length > 4 ? "____" : ""}</p>`; }
    else body = `<p>${esc(it.text)}</p><p><b>${esc(it.q)}</b></p><ol type="A">${it.options.map(o => `<li>${it.type === "mcm" ? "☐" : "○"} ${esc(o)}</li>`).join("")}</ol>`;
    let k2 = "";
    if (key) { const c = X.renderItem(it, document.createElement("div"), { mode: "practice" }); k2 = `<div class="pkey"><b>Answer:</b><ul>${c.key()}</ul>${c.explain(null)}</div>`; }
    return `<section class="psec"><h3>${k + 1}. ${esc(T[it.type].name)}${it.title ? " — " + esc(it.title) : ""}</h3><p class="pinstr">${esc(instr(it))}</p>${body}${k2}</section>`;
  }).join("");
  return `<div class="print-page"><div class="noprint cta"><button type="button" class="btn" data-print>Print / Save as PDF</button><button type="button" class="btn ghost" data-back>← Back</button></div>
    <header class="phead"><p>Paper &amp; Words · Independent PTE Academic Reading practice</p><h1>${esc(title)}${key ? " — Teacher answer key" : " — Student worksheet"}</h1><p>Name: ____________________ Date: ____________</p></header>${html}</div>`;
};
})();
