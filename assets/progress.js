/* Мой прогресс: уровни, история, сохранённое, словарик */
{
const { C, SECTIONS, LEVELS, esc, clay, nav, footer, cover, loadAll, get, meta, saveMeta, status, star, fmtDate } = PW;
const app = document.getElementById("app");
let all = [], confirmReset = false;

function render() {
  const m = meta(), byId = Object.fromEntries(all.map(d => [d.id, d]));
  const tasks = all.reduce((s, d) => s + Object.keys((get("ex:" + d.id, {}) || {}).done || {}).length, 0);
  const completed = all.filter(d => m.completed[d.id]);
  const inProg = all.filter(d => status(d.id) === "progress");
  const saved = all.filter(d => m.saved[d.id]);
  const hist = m.history.filter(h => byId[h.id]).slice(0, 12);
  const row = (d, extra) => `<li>${cover(d)}<div><a href="lesson.html#${esc(d.id)}">${esc(d.title)}</a><div class="m">${d.lv} · ${esc(d.topic || "")} · ${d.min} min</div></div>${extra || ""}</li>`;
  const lvCard = s => {
    const done = all.filter(d => d.sec === s.key && m.completed[d.id]).length;
    return `<div class="lv-card" style="--pa:${s.key === "explorers" ? "#E4EEDC" : s.a};--pi:${s.key === "explorers" ? C.ink : "#F3F0E7"}">
      <h3>${esc(s.range)}</h3><p class="hand">${esc(s.name)}</p>
      ${s.levels.map(l => { const tot = all.filter(d => d.lv === l).length, dn = all.filter(d => d.lv === l && m.completed[d.id]).length;
        return `<div class="lv-line"><span>${l}</span><span class="meter" role="img" aria-label="${dn} of ${tot} completed"><i style="width:${tot ? dn / tot * 100 : 0}%"></i></span><span>${dn}/${tot}</span></div>`; }).join("")}
      <div class="stickers" aria-label="${done} readings completed">${done ? Array.from({ length: done }, (_, i) => `<svg class="stk" viewBox="0 0 40 40" aria-hidden="true">${star(20, 21, 16, [C.mustard, C.orange, C.pink, "#fff"][i % 4], (i * 17) % 30 - 15)}</svg>`).join("") : `<span style="font-size:14.5px">No stars yet — finish a reading to earn one.</span>`}</div>
    </div>`;
  };
  app.innerHTML = `${nav("progress")}
  <main class="wrap">
   <section style="padding:20px 0 10px">
    <h1 style="margin:0;max-width:640px">${clay(["MY", "PROGRESS"], { size: 110, seed: 9, colors: [C.green, C.orange, C.blue, C.red, C.mustard], label: "My progress" })}</h1>
    <div class="totals"><div><b>${completed.length}</b>readings completed</div><div><b>${tasks}</b>tasks done</div><div><b>${m.vocab.length}</b>words saved</div><div><b>${hist.length}</b>readings opened</div></div>
   </section>
   <div class="sh"><h2>By level</h2><p>a star for every finished reading</p></div>
   <div class="lv-grid">${Object.values(SECTIONS).map(lvCard).join("")}</div>
   <div class="two" style="margin-top:20px">
    <section><div class="sh"><h2>Continue reading</h2></div>${inProg.length ? `<ul class="plist">${inProg.map(d => row(d)).join("")}</ul>` : `<p>Nothing half-read. <a href="library.html">Pick something new</a>.</p>`}</section>
    <section><div class="sh"><h2>Saved for later</h2></div>${saved.length ? `<ul class="plist">${saved.map(d => row(d, `<button class="btn ghost sm" data-unsave="${esc(d.id)}">Remove</button>`)).join("")}</ul>` : `<p>Press “☆ Save for later” on any reading to keep it here.</p>`}</section>
    <section><div class="sh"><h2>Reading history</h2></div>${hist.length ? `<ul class="plist">${hist.map(h => row(byId[h.id], `<span class="m">${esc(fmtDate(h.ts))}${m.completed[h.id] ? " · ✓" : ""}</span>`)).join("")}</ul>` : `<p>Readings you open will appear here.</p>`}</section>
    <section><div class="sh"><h2>My word bank</h2>${m.vocab.length ? `<button class="btn ghost sm" id="copy">Copy list</button>` : ""}</div>
     ${m.vocab.length ? `<ul class="words">${m.vocab.map((v, i) => `<li><div><b>${esc(v.word)}</b> — ${esc(v.def)}${v.tr ? `<div class="d">${esc(v.tr)}</div>` : ""}<div class="d">from <a href="lesson.html#${esc(v.id)}">${esc(v.title)}</a></div></div><button class="btn ghost sm" data-unword="${i}">Remove</button></li>`).join("")}</ul><p id="copied" class="hand" style="font-size:22px" aria-live="polite"></p>`
       : `<p>Tap a highlighted word in any reading and press “Save word”.</p>`}</section>
   </div>
   <section style="margin-top:50px"><button class="btn ghost sm" id="reset">Reset all progress</button>
    ${confirmReset ? `<div class="confirm"><span>Delete progress, history, saved readings and words in this browser?</span><button class="btn sm" id="resetYes">Yes, delete</button><button class="btn ghost sm" id="resetNo">Keep it</button></div>` : ""}</section>
  </main>${footer()}`;
}

app.addEventListener("click", e => {
  const m = meta(), t = e.target;
  const u = t.closest("[data-unsave]"); if (u) { delete m.saved[u.dataset.unsave]; saveMeta(m); render(); return; }
  const w = t.closest("[data-unword]"); if (w) { m.vocab.splice(+w.dataset.unword, 1); saveMeta(m); render(); return; }
  if (t.closest("#copy")) {
    const txt = m.vocab.map(v => `${v.word} — ${v.def}${v.tr ? " (" + v.tr + ")" : ""}`).join("\n");
    const out = document.getElementById("copied");
    navigator.clipboard?.writeText(txt).then(() => { out.textContent = "Copied ✓"; }, () => { out.textContent = "Copy didn’t work here — select the list and copy it by hand."; });
    return;
  }
  if (t.closest("#reset")) { confirmReset = true; render(); return; }
  if (t.closest("#resetNo")) { confirmReset = false; render(); return; }
  if (t.closest("#resetYes")) {
    try { Object.keys(localStorage).filter(k => k.startsWith("pw:")).forEach(k => localStorage.removeItem(k)); } catch (er) {}
    confirmReset = false; render();
  }
});

app.innerHTML = `${nav("progress")}<main class="wrap"><p class="hand" style="font-size:28px">Counting your stars…</p></main>`;
loadAll().then(d => { all = d; render(); });
}
