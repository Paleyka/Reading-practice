#!/usr/bin/env node
/* Content validator for the PTE Academic section.
   Usage: node tools/validate-pte.js [--report]
   Checks answer keys, explanations, word limits, duplicates, references and IDs,
   runs scoring tests, and with --report writes PTE_CONTENT_REPORT.md. Exit code 1 on errors. */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = undefined;
const PTE = require(path.join(root, "assets/pte-base.js"));
global.PTE = PTE;
const files = ["art", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "method", "mocks", "mocks2", "mocks3"];
for (const f of files) { const p = path.join(root, "pte/data", f + ".js"); if (fs.existsSync(p)) require(p); }

const errors = [], warns = [];
const E = (where, msg) => errors.push(`✗ ${where}: ${msg}`);
const W = (where, msg) => warns.push(`! ${where}: ${msg}`);
const LIMITS = { fib: 200, mcm: 350, ro: 110, dd: 80, mcs: 110 };
const LEVEL_WORDS = { "B1": [350, 450], "B1+": [400, 500], "B1+/B2": [400, 650], "B2": [500, 650], "B2/B2+": [500, 750], "B2+/C1": [600, 900], "B2+": [600, 750], "C1": [700, 900] };
const ids = new Map(), passages = new Map();
const norm = s => String(s).toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();

function checkItem(it, where) {
  if (!it.id) return E(where, "item without id");
  if (ids.has(it.id)) E(where, `duplicate task id ${it.id} (also in ${ids.get(it.id)})`); ids.set(it.id, where);
  const w = `${where} ${it.id}`, t = it.type;
  if (!PTE.TYPES[t]) return E(w, `unknown type ${t}`);
  const words = PTE.words(PTE.plain(it));
  if (words > LIMITS[t]) E(w, `passage has ${words} words (limit ${LIMITS[t]})`);
  const key = norm(PTE.plain(it)).slice(0, 160);
  if (passages.has(key)) E(w, `duplicate passage (same as ${passages.get(key)})`); passages.set(key, it.id);
  if (t === "fib") {
    const gaps = PTE.parseFib(it.text).filter(s => s.gap != null);
    if (gaps.length < 4 || gaps.length > 6) E(w, `${gaps.length} gaps (need 4–6)`);
    gaps.forEach((g, i) => {
      if (g.opts.length !== 4) E(w, `gap ${i + 1} has ${g.opts.length} options (need 4)`);
      if (g.a < 0) E(w, `gap ${i + 1} has no correct option (*)`);
      if (g.opts.filter((o, j, a) => a.indexOf(o) !== j).length) E(w, `gap ${i + 1} has duplicate options`);
      if ((it.text.match(/\*/g) || []).length !== gaps.length) E(w, "number of * marks differs from number of gaps");
    });
    if (!it.ex || it.ex.length !== gaps.length) E(w, `explanations: ${it.ex ? it.ex.length : 0} for ${gaps.length} gaps`);
    if (it.gt && it.gt.length !== gaps.length) E(w, "skill tags (gt) count differs from gaps");
  }
  if (t === "dd") {
    const d = PTE.parseDd(it);
    if (d.answers.length < 3 || d.answers.length > 5) E(w, `${d.answers.length} gaps (need 3–5)`);
    if (!it.bank || !it.bank.length) E(w, "word bank has no distractors");
    (it.bank || []).forEach(b => { if (d.answers.map(a => a.toLowerCase()).includes(b.toLowerCase())) E(w, `distractor “${b}” is also an answer`); });
    if (new Set(d.answers.map(a => a.toLowerCase())).size !== d.answers.length) E(w, "two gaps have the same answer");
    if (!it.ex || it.ex.length !== d.answers.length) E(w, `explanations: ${it.ex ? it.ex.length : 0} for ${d.answers.length} gaps`);
    if (it.gt && it.gt.length !== d.answers.length) E(w, "skill tags (gt) count differs from gaps");
  }
  if (t === "mcm") {
    if (it.options.length < 5 || it.options.length > 7) E(w, `${it.options.length} options (need 5–7)`);
    if (!Array.isArray(it.answer) || it.answer.length < 2) E(w, "needs at least two correct answers");
    else it.answer.forEach(a => { if (!(a >= 0 && a < it.options.length)) E(w, `answer index ${a} out of range`); });
    if (!it.ex || it.ex.length !== it.options.length) E(w, "every option needs an explanation");
    if (!it.q) E(w, "missing question");
  }
  if (t === "mcs") {
    if (it.options.length !== 4) E(w, `${it.options.length} options (need 4)`);
    if (!(it.answer >= 0 && it.answer < 4)) E(w, "answer index out of range");
    if (!it.ex || it.ex.length !== 4) E(w, "every option needs an explanation");
    if (!it.q) E(w, "missing question");
  }
  if (t === "ro") {
    if (it.items.length < 4 || it.items.length > 5) E(w, `${it.items.length} boxes (need 4–5)`);
    if (!it.links || it.links.length !== it.items.length - 1) E(w, "needs one link explanation per adjacent pair");
    const st = PTE.roStart(it); if (st.every((v, i) => v === i)) E(w, "starting order is already correct");
  }
  return words;
}

/* ---------- modules ---------- */
const stats = { mods: 0, articles: 0, articleWords: 0, items: { fib: 0, mcm: 0, ro: 0, dd: 0, mcs: 0 }, lexis: 0, sets: 0, vq: 0, ext: 0, disc: 0, deb: 0, img: 0, sources: 0 };
const seenLex = new Map();
for (const m of PTE.mods) {
  const where = `Module ${m.n} (${m.id})`; stats.mods++;
  ["id", "title", "level", "topic", "desc", "article", "lexis", "pte", "vocab", "ext", "discuss", "img", "sources"].forEach(k => { if (!m[k]) E(where, `missing field ${k}`); });
  if (!m.article) continue;
  const aw = PTE.words(m.article.join(" ")); stats.articles++; stats.articleWords += aw;
  const rng = LEVEL_WORDS[m.level]; if (rng && (aw < rng[0] || aw > rng[1])) E(where, `article has ${aw} words (expected ${rng[0]}–${rng[1]} for ${m.level})`);
  if (!m.img || m.img.length < 2 || m.img.length > 3) E(where, "needs 2–3 images");
  (m.img || []).forEach(im => { if (!PTE.art[im.art]) E(where, `missing illustration ${im.art}`); stats.img++; });
  if (!m.sources || m.sources.length < 3) E(where, "needs at least 3 sources"); (m.sources || []).forEach(s => { stats.sources++; if (!/^https:\/\//.test(s.u)) E(where, `source link is not https: ${s.u}`); });
  const counts = { fib: 3, mcm: 2, ro: 3, dd: 3, mcs: 2 };
  const pteText = [];
  for (const t of PTE.ORDER) {
    const list = m.pte[t] || [];
    if (list.length !== counts[t]) E(where, `${list.length} ${t} items (need ${counts[t]})`);
    list.forEach(it => { it.type = t; it.mod = m.id; checkItem(it, where); stats.items[t]++; pteText.push(PTE.plain(it)); });
  }
  /* lexis */
  if (m.lexis.length < 30) E(where, `${m.lexis.length} lexical units (need 30+)`);
  stats.lexis += m.lexis.length;
  const corpus = m.article.join(" ") + " " + pteText.join(" ");
  m.lexis.forEach(lx => {
    const lw = `${where} lexis “${lx.w}”`;
    ["w", "pos", "cefr", "ipa", "def"].forEach(k => { if (!lx[k]) E(lw, `missing ${k}`); });
    if (!/^\/.+\/$/.test(lx.ipa || "")) E(lw, "IPA must be written between slashes");
    if (!lx.ex2 || lx.ex2.length < 2) E(lw, "needs two additional example sentences");
    if (!lx.col || !lx.col.length) W(lw, "no collocations");
    if (!lx.syn || !lx.syn.length) W(lw, "no synonyms");
    if (!lx.fam || !lx.fam.length) W(lw, "no word family");
    if (!PTE.sentenceWith(corpus, PTE.formsOf(lx))) E(lw, "does not appear in the module’s article or passages");
    const k = lx.w.toLowerCase(); if (seenLex.has(k)) W(lw, `also a headword in ${seenLex.get(k)}`); else seenLex.set(k, m.id);
  });
  /* vocabulary sets */
  const v = m.vocab || {};
  [["wf", 8], ["nat", 8], ["prep", 8], ["para", 8], ["conf", 8], ["bad", 8]].forEach(([k, n]) => { if (!v[k] || v[k].length < n) E(where, `vocab.${k}: ${v[k] ? v[k].length : 0} questions (need ${n}+)`); });
  (v.nat || []).concat(v.para || [], v.conf || []).forEach((q, i) => { if (!(q.a >= 0 && q.a < q.o.length)) E(where, `vocab question ${i + 1} answer out of range`); if (!q.why) W(where, `vocab question “${(q.s || "").slice(0, 30)}” has no explanation`); });
  (v.wf || []).concat(v.prep || []).forEach(q => { if (!q.a || !q.a.length) E(where, `vocab input “${q.s.slice(0, 30)}” has no answer`); if (!/_____/.test(q.s)) E(where, `vocab “${q.s.slice(0, 30)}” has no gap`); });
  (v.bad || []).forEach(q => { if ((q.s.match(/\[/g) || []).length !== 1) E(where, `incorrect-collocation item must mark exactly one [word]: ${q.s}`); });
  if (v.gap) { const g = PTE.parseDd({ id: m.id + "-gap", text: v.gap.text, bank: v.gap.bank }); if (g.answers.length < 8 || g.answers.length > 10) E(where, `gap text has ${g.answers.length} gaps (need 8–10)`); if (!v.gap.ex || v.gap.ex.length !== g.answers.length) E(where, "gap text needs one explanation per gap"); } else E(where, "missing gap text");
  stats.sets += 12;
  /* extended reading */
  const e = m.ext || {};
  [["mc", 5], ["tfng", 5], ["inf", 5], ["vic", 5], ["para", 3], ["crit", 2], ["disc", 5]].forEach(([k, n]) => { if (!e[k] || e[k].length !== n) E(where, `ext.${k}: ${e[k] ? e[k].length : 0} (need ${n})`); });
  if (!e.head || e.head.p.length !== 3) E(where, "needs 3 paragraph-heading tasks");
  if (!e.sum || !e.sum.model) E(where, "needs a summary task with a model answer");
  (e.mc || []).concat(e.inf || [], e.vic || []).forEach(q => { if (!(q.a >= 0 && q.a < q.o.length)) E(where, `ext question “${q.q.slice(0, 30)}” answer out of range`); if (!q.why) E(where, `ext question “${q.q.slice(0, 30)}” has no explanation`); if (!(q.ev >= 1 && q.ev <= m.article.length)) E(where, `ext question “${q.q.slice(0, 30)}” evidence paragraph out of range`); });
  (e.tfng || []).forEach(q => { if (!["T", "F", "NG"].includes(q.a)) E(where, `TFNG answer must be T, F or NG: ${q.s}`); if (!(q.ev >= 1 && q.ev <= m.article.length)) E(where, `TFNG evidence out of range: ${q.s}`); });
  (e.head ? e.head.p : []).forEach(p => { if (!(p.para >= 1 && p.para <= m.article.length) || !(p.a >= 0 && p.a < e.head.h.length)) E(where, "heading task reference out of range"); });
  (e.para || []).forEach(p => { if (!m.article.join(" ").includes(p.s)) E(where, `paraphrasing sentence not found in article: “${p.s.slice(0, 40)}”`); if (!p.model) E(where, "paraphrasing task without model"); });
  (e.crit || []).forEach(c => { if (!c.model) E(where, "critical-thinking task without model"); });
  stats.ext += (e.mc || []).length + (e.tfng || []).length + (e.inf || []).length + (e.vic || []).length + (e.head ? e.head.p.length : 0) + (e.para || []).length + (e.crit || []).length + 1 + (e.disc || []).length;
  const d = m.discuss || {};
  if (!d.q || d.q.length !== 5) E(where, "Discuss the Topic needs 5 questions"); if (!d.deb || d.deb.length !== 3) E(where, "Discuss the Topic needs 3 debate statements"); if (!d.expr || !d.expr.length) E(where, "Discuss the Topic needs target expressions");
  stats.disc += (d.q || []).length + (e.disc || []).length; stats.deb += (d.deb || []).length;
}

/* ---------- methodology ---------- */
const M = PTE.method || { lessons: [] };
if (M.lessons.length < 7) E("Methodology", `${M.lessons.length} lessons (need 7: sections 5.1–5.7)`);
PTE.walks.forEach(w => { if (w.steps.length !== 6) E(`Walkthrough ${w.id}`, `${w.steps.length} steps (need 6)`); w.item.type = w.item.type || w.type; checkItem(w.item, `Walkthrough ${w.id}`); });
PTE.ORDER.forEach(t => { const n = PTE.walks.filter(w => w.item.type === t).length; if (n < 3) E("Methodology", `${n} worked examples for ${t} (need 3)`); });

/* ---------- mocks ---------- */
const FULL = { fib: [5, 6], mcm: [2, 3], ro: [2, 3], dd: [4, 5], mcs: [2, 3] };
PTE.mocks.forEach(mk => {
  const where = `Full mock ${mk.id}`, cnt = {};
  mk.items.forEach(it => { cnt[it.type] = (cnt[it.type] || 0) + 1; checkItem(it, where); });
  PTE.ORDER.forEach(t => { const n = cnt[t] || 0; if (n < FULL[t][0] || n > FULL[t][1]) E(where, `${n} ${t} items (official range ${FULL[t].join("–")})`); });
  if (mk.secs < 23 * 60 || mk.secs > 30 * 60) E(where, `timer ${mk.secs / 60} min (must be 23–30)`);
});
PTE.minis.forEach(mk => { const where = `Mini mock ${mk.id}`; mk.items.forEach(it => checkItem(it, where)); const types = new Set(mk.items.map(i => i.type)); if (types.size < 5) E(where, "should include all five task types"); });
if (PTE.mocks.length < 3) E("Mocks", `${PTE.mocks.length} full mock tests (need 3)`);
if (PTE.minis.length < 8) E("Mocks", `${PTE.minis.length} mini mock tests (need 8)`);

/* ---------- scoring tests ---------- */
const eq = (name, got, exp) => { if (got !== exp) E("Scoring test", `${name}: got ${got}, expected ${exp}`); };
const ro = { id: "t-ro", type: "ro", items: ["A", "B", "C", "D", "E"] };
eq("reorder A-B-C-D-E", PTE.score(ro, [0, 1, 2, 3, 4]).score, 4);
eq("reorder A-B-D-E-C (spec example)", PTE.score(ro, [0, 1, 3, 4, 2]).score, 2);
eq("reorder fully reversed", PTE.score(ro, [4, 3, 2, 1, 0]).score, 0);
const mcm = { id: "t-mcm", type: "mcm", options: ["a", "b", "c", "d", "e"], answer: [0, 2, 4] };
eq("MCM all correct", PTE.score(mcm, [0, 2, 4]).score, 3);
eq("MCM 2 right 1 wrong", PTE.score(mcm, [0, 2, 1]).score, 1);
eq("MCM 1 right 2 wrong → 0", PTE.score(mcm, [0, 1, 3]).score, 0);
eq("MCM select all", PTE.score(mcm, [0, 1, 2, 3, 4]).score, 1);
eq("MCM nothing", PTE.score(mcm, []).score, 0);
eq("MCM max", PTE.maxScore(mcm), 3);
const fib = { id: "t-fib", type: "fib", text: "a {{*x|y|z|w}} b {{p|*q|r|s}} c {{*m|n|o|k}} d {{e|f|g|*h}}" };
eq("FIB partial", PTE.score(fib, [0, 1, 2, null]).score, 2);
eq("FIB max", PTE.maxScore(fib), 4);
const dd = { id: "t-dd", type: "dd", text: "x {{alpha}} y {{beta}} z {{gamma}}", bank: ["delta"] };
eq("DD case-insensitive", PTE.score(dd, ["Alpha", "beta", "delta"]).score, 2);
eq("MCS right", PTE.score({ type: "mcs", answer: 2, options: [1, 2, 3, 4] }, 2).score, 1);
eq("MCS wrong", PTE.score({ type: "mcs", answer: 2, options: [1, 2, 3, 4] }, 1).score, 0);

/* ---------- output ---------- */
const totalItems = Object.values(stats.items).reduce((a, b) => a + b, 0);
const mockItems = PTE.mocks.reduce((a, m) => a + m.items.length, 0), miniItems = PTE.minis.reduce((a, m) => a + m.items.length, 0);
console.log(warns.join("\n"));
console.log(errors.length ? errors.join("\n") : "✓ No errors.");
console.log(`\n${stats.mods} modules · ${totalItems} thematic PTE items · ${stats.lexis} lexical units · ${mockItems + miniItems} mock items · ${PTE.walks.length} walkthroughs · ${errors.length} errors · ${warns.length} warnings`);

if (process.argv.includes("--report")) {
  const vq = PTE.mods.reduce((a, m) => { const v = m.vocab; return a + 8 + 10 + 8 + v.wf.length + 10 + v.nat.length + v.prep.length + v.para.length + v.conf.length + v.bad.length + PTE.parseDd({ id: "x", text: v.gap.text }).answers.length + 10; }, 0);
  const md = `# PTE Academic section — content report

Generated by \`node tools/validate-pte.js --report\` on ${new Date().toISOString().slice(0, 10)}. Validation: **${errors.length} errors**, ${warns.length} warnings.

| Content | Required | Actual |
|---|---|---|
| Complete reading modules | 8 | ${stats.mods} |
| Long-form original articles | 8 | ${stats.articles} (${stats.articleWords} words in total) |
| Independent PTE-style exercises (thematic) | 104 | ${totalItems} |
| — Fill in the Blanks (Dropdown) | 24 | ${stats.items.fib} |
| — Multiple Choice, Multiple Answers | 16 | ${stats.items.mcm} |
| — Reorder Paragraph | 24 | ${stats.items.ro} |
| — Fill in the Blanks (Drag & Drop) | 24 | ${stats.items.dd} |
| — Multiple Choice, Single Answer | 16 | ${stats.items.mcs} |
| Target lexical units | 240 | ${stats.lexis} |
| Vocabulary exercise sets | 96 | ${stats.sets} |
| Individual vocabulary questions (approx.) | 768 | ${vq} |
| Extended reading activities | 232 | ${stats.ext} |
| Discussion questions | 40 | ${stats.disc} |
| Debate statements | 24 | ${stats.deb} |
| Methodology lessons (5.1–5.7) | 7 | ${M.lessons.length} |
| Interactive methodology walkthroughs | 15 | ${PTE.walks.length} |
| Mini mock tests | 8 | ${PTE.minis.length} (${miniItems} items) |
| Full reading mock tests | 3 | ${PTE.mocks.length} (${mockItems} items) |
| Editorial illustrations | 16–24 | ${stats.img} (original SVG illustrations) |
| Further-reading source links | — | ${stats.sources} |

## Modules

| # | Title | Level | Article words | Lexis | PTE items |
|---|---|---|---|---|---|
${PTE.mods.map(m => `| ${m.n} | ${m.title} | ${m.level} | ${PTE.words(m.article.join(" "))} | ${m.lexis.length} | ${PTE.ORDER.reduce((a, t) => a + m.pte[t].length, 0)} |`).join("\n")}

## Mock tests

${PTE.mocks.map(mk => { const c = {}; mk.items.forEach(i => c[i.type] = (c[i.type] || 0) + 1); return `- **${mk.title}** — ${mk.items.length} items, ${mk.secs / 60} min (${PTE.ORDER.map(t => `${t} ${c[t] || 0}`).join(", ")})`; }).join("\n")}
${PTE.minis.map(mk => `- ${mk.title} — ${mk.items.length} items, ${mk.secs / 60} min`).join("\n")}

## Notes

- Word limits checked for every task passage: Dropdown ≤ 200, Multiple Answers ≤ 350, Reorder ≤ 110, Drag & Drop ≤ 80, Single Answer ≤ 110.
- Scoring tests (partial credit, adjacent pairs, negative marking with a minimum of zero) pass: ${errors.some(e => e.includes("Scoring")) ? "NO" : "yes"}.
- Practice scores are raw points under official scoring rules. They are not converted to the official PTE 10–90 scale.
`;
  fs.writeFileSync(path.join(root, "PTE_CONTENT_REPORT.md"), md);
  console.log("Wrote PTE_CONTENT_REPORT.md");
}
process.exit(errors.length ? 1 : 0);
