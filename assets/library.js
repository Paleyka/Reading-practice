/* Библиотека: library.html, library.html#explorers | #curious | #thinkers, library.html#find — фокус на поиске */
{
const { C, SECTIONS, LEVELS, esc, clay, nav, footer, card, loadAll, status, meta } = PW;
const app = document.getElementById("app");
let all = [], f = { q: "", lv: [], topic: "", genre: "", dur: "", grammar: "", vocab: "", status: "" };

const route = () => { const h = location.hash.slice(1); return SECTIONS[h] ? h : ""; };

function head(sec) {
  const s = SECTIONS[sec];
  const tabs = `<nav class="tabs" aria-label="Sections"><a href="#"${!sec ? ' aria-current="page"' : ""}>All readings</a>${Object.values(SECTIONS).map(x => `<a href="#${x.key}"${sec === x.key ? ' aria-current="page"' : ""}>${x.range} ${esc(x.name.replace("The ", ""))}</a>`).join("")}</nav>`;
  if (!s) return `<section class="lib-head"><div class="wrap">
    <h1>${clay(["READING", "LIBRARY"], { size: 110, seed: 33, colors: [C.blue, C.orange, C.green, C.red, C.mustard], label: "Reading Library" })}</h1>
    <p class="lead">Every text on the shelf, from short everyday stories to long-form essays. Filter by level, topic, genre or how much time you have.</p>${tabs}</div></section>`;
  const dark = sec === "thinkers";
  const cols = sec === "explorers" ? [C.green, C.mustard] : sec === "curious" ? ["#fff", C.orange, C.mustard] : ["#F3F0E7", C.mustard, C.pink];
  const bg = sec === "explorers" ? "#E4EEDC" : s.a;
  return `<section class="lib-head sec" style="--sa:${bg};--sink:${sec === "explorers" ? C.ink : "#F3F0E7"}"><div class="wrap">
    <h1>${clay([s.range], { size: 130, seed: PW.hash(sec) % 40, colors: cols, label: s.range + " " + s.name })}</h1>
    <p class="name">${esc(s.name)}</p>
    <p class="lead">${esc(s.blurb)} Texts of ${esc(s.len)}; tasks: ${esc(s.tasks)}.</p>${tabs}</div></section>`;
}

const opts = (key, label) => {
  const vals = [...new Set(all.map(d => d[key]).filter(Boolean))].sort();
  return `<label>${label}<select data-f="${key === "vocabFocus" ? "vocab" : key}"><option value="">Any</option>${vals.map(v => `<option${f[key === "vocabFocus" ? "vocab" : key] === v ? " selected" : ""}>${esc(v)}</option>`).join("")}</select></label>`;
};

function render() {
  const sec = route();
  const lvls = sec ? SECTIONS[sec].levels : LEVELS;
  f.lv = f.lv.filter(l => lvls.includes(l));
  app.innerHTML = `${nav("library")}${head(sec)}
  <main class="wrap">
   <div class="filters">
    <label class="q">Search<input type="search" id="q" value="${esc(f.q)}" placeholder="Title, topic, word…" autocomplete="off"></label>
    ${opts("topic", "Topic")}${opts("genre", "Genre")}
    <label>Reading time<select data-f="dur"><option value="">Any</option>${[["s", "Up to 8 min"], ["m", "8–15 min"], ["l", "15–25 min"], ["x", "Over 25 min"]].map(([v, t]) => `<option value="${v}"${f.dur === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    ${opts("grammar", "Grammar focus")}${opts("vocabFocus", "Vocabulary focus")}
    <label>Status<select data-f="status"><option value="">Any</option>${[["new", "Not started"], ["progress", "In progress"], ["completed", "Completed"], ["saved", "Saved for later"]].map(([v, t]) => `<option value="${v}"${f.status === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
   </div>
   <div class="lv-row" role="group" aria-label="CEFR level"><b>Level:</b>${lvls.map(l => `<button class="chip" data-lv="${l}" aria-pressed="${f.lv.includes(l)}">${l}</button>`).join("")}</div>
   <div class="res-row"><span class="hand" id="cnt" aria-live="polite"></span><button class="btn ghost sm" id="clear">Clear filters</button></div>
   <div class="shelf" id="shelf"></div>
  </main>${footer()}`;
  list();
  if (location.hash === "#find") document.getElementById("q").focus();
}

function list() {
  const sec = route(), m = meta(), q = f.q.trim().toLowerCase();
  const res = all.filter(d => (!sec || d.sec === sec) &&
    (!f.lv.length || f.lv.includes(d.lv)) &&
    (!f.topic || d.topic === f.topic) && (!f.genre || d.genre === f.genre) &&
    (!f.grammar || d.grammar === f.grammar) && (!f.vocab || d.vocabFocus === f.vocab) &&
    (!f.dur || (f.dur === "s" ? d.min <= 8 : f.dur === "m" ? d.min > 8 && d.min <= 15 : f.dur === "l" ? d.min > 15 && d.min <= 25 : d.min > 25)) &&
    (!f.status || (f.status === "saved" ? !!m.saved[d.id] : status(d.id) === f.status)) &&
    (!q || [d.title, d.subtitle, d.topic, d.genre, d.grammar, d.vocabFocus, d.lv, ...(d.vocabulary || []).map(v => v.word)].join(" ").toLowerCase().includes(q)));
  document.getElementById("shelf").innerHTML = res.length ? res.map(card).join("")
    : `<div class="empty" style="grid-column:1/-1"><p class="hand" style="font-size:30px;margin:0">Nothing on this shelf yet.</p><p>Try fewer filters or another word.</p></div>`;
  document.getElementById("cnt").textContent = `${res.length} reading${res.length === 1 ? "" : "s"} found`;
}

app.addEventListener("input", e => { if (e.target.id === "q") { f.q = e.target.value; list(); } });
app.addEventListener("change", e => { const k = e.target.dataset.f; if (k) { f[k] = e.target.value; list(); } });
app.addEventListener("click", e => {
  const b = e.target.closest("[data-lv]");
  if (b) { const l = b.dataset.lv; f.lv = f.lv.includes(l) ? f.lv.filter(x => x !== l) : [...f.lv, l]; b.setAttribute("aria-pressed", f.lv.includes(l)); list(); return; }
  if (e.target.closest("#clear")) { f = { q: "", lv: [], topic: "", genre: "", dur: "", grammar: "", vocab: "", status: "" }; render(); }
});
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); if (location.hash === "#find") document.getElementById("q").focus(); });

app.innerHTML = `${nav("library")}<main class="wrap"><p class="hand" style="font-size:28px">Unpacking the shelves…</p></main>`;
loadAll().then(d => { all = d; render(); });
}
