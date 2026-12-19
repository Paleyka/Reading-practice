/* PTE Academic — data registry, parsing and scoring.
   Pure functions only: this file also runs in Node (tools/validate-pte.js). */
(function (root) {
  const PTE = root.PTE || { mods: [], mocks: [], minis: [], walks: [], method: null, art: {} };

  /* ---------- registration (data files call these) ---------- */
  PTE.module = m => { PTE.mods.push(m); };
  PTE.mock = m => { PTE.mocks.push(m); };
  PTE.mini = m => { PTE.minis.push(m); };
  PTE.walk = w => { PTE.walks.push(w); };
  PTE.setMethod = m => { PTE.method = m; };
  PTE.addArt = (id, fn) => { PTE.art[id] = fn; };

  /* ---------- task-type metadata ---------- */
  PTE.TYPES = {
    fib: { name: "Reading & Writing: Fill in the Blanks", short: "Fill in the Blanks (Dropdown)", limit: 200, icon: "▾" },
    mcm: { name: "Multiple Choice, Multiple Answers", short: "Multiple Answers", limit: 350, icon: "☑" },
    ro: { name: "Reorder Paragraph", short: "Reorder Paragraph", limit: 110, icon: "⇅" },
    dd: { name: "Reading: Fill in the Blanks", short: "Fill in the Blanks (Drag & Drop)", limit: 80, icon: "⇆" },
    mcs: { name: "Multiple Choice, Single Answer", short: "Single Answer", limit: 110, icon: "◉" }
  };
  PTE.ORDER = ["fib", "mcm", "ro", "dd", "mcs"];

  /* skill areas tracked in Progress & Analytics */
  PTE.SKILLS = {
    comp: "Reading comprehension", vocab: "Academic vocabulary", colloc: "Collocations", grammar: "Grammar in context",
    cohesion: "Text cohesion", sequence: "Logical sequencing", inference: "Inference", paraphrase: "Paraphrase recognition",
    prep: "Prepositions & word patterns", form: "Word forms", link: "Discourse markers"
  };
  /* where to revise each skill */
  PTE.REVISE = {
    comp: ["method/skim", "Skimming and scanning"], vocab: ["method/context", "Understanding context"], colloc: ["method/colloc", "Collocation recognition"],
    grammar: ["method/pos", "Identifying parts of speech"], cohesion: ["method/organise", "Text organisation"], sequence: ["method/organise", "Text organisation"],
    inference: ["method/distract", "Recognising distractors"], paraphrase: ["method/distract", "Recognising distractors"], prep: ["colloc", "Collocations & lexical patterns"],
    form: ["method/pos", "Identifying parts of speech"], link: ["method/organise", "Cohesive devices"]
  };

  /* ---------- helpers ---------- */
  PTE.words = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\{\{[^}]*\}\}/g, " x ").trim().split(/\s+/).filter(Boolean).length;
  PTE.hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  PTE.rnd = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  PTE.shuffle = (arr, seed) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(PTE.rnd(seed + i * 7.1) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  /* Dropdown gaps: {{*right|wrong|wrong|wrong}} — * marks the correct option; options are shown in the written order. */
  PTE.parseFib = text => {
    const segs = [], re = /\{\{([^}]+)\}\}/g; let m, last = 0, g = 0;
    while ((m = re.exec(text))) {
      if (m.index > last) segs.push({ t: text.slice(last, m.index) });
      const opts = m[1].split("|").map(s => s.trim()); const a = opts.findIndex(o => o.startsWith("*"));
      segs.push({ gap: g++, opts: opts.map(o => o.replace(/^\*/, "")), a });
      last = re.lastIndex;
    }
    if (last < text.length) segs.push({ t: text.slice(last) });
    return segs;
  };
  /* Drag-and-drop gaps: {{answer}} — bank = answers + item.bank distractors */
  PTE.parseDd = item => {
    const segs = [], re = /\{\{([^}]+)\}\}/g, answers = []; let m, last = 0, g = 0;
    while ((m = re.exec(item.text))) {
      if (m.index > last) segs.push({ t: item.text.slice(last, m.index) });
      answers.push(m[1].trim()); segs.push({ gap: g++, a: m[1].trim() });
      last = re.lastIndex;
    }
    if (last < item.text.length) segs.push({ t: item.text.slice(last) });
    const bank = PTE.shuffle(answers.concat(item.bank || []), PTE.hash(item.id));
    return { segs, answers, bank };
  };
  PTE.plain = item => {
    if (item.type === "fib") return PTE.parseFib(item.text).map(s => s.t != null ? s.t : s.opts[s.a]).join("");
    if (item.type === "dd") return item.text.replace(/\{\{([^}]+)\}\}/g, "$1");
    if (item.type === "ro") return item.items.join(" ");
    return item.text;
  };
  /* reorder: deterministic shuffle that is never already correct */
  PTE.roStart = item => {
    const idx = item.items.map((_, i) => i); let s = PTE.hash(item.id), o = PTE.shuffle(idx, s), n = 0;
    while ((o[0] === 0 || o.every((v, i) => v === i)) && n++ < 40) o = PTE.shuffle(idx, ++s);
    return o;
  };

  /* ---------- scoring (official PTE rules) ---------- */
  PTE.maxScore = item => {
    if (item.type === "fib") return PTE.parseFib(item.text).filter(s => s.gap != null).length;
    if (item.type === "dd") return PTE.parseDd(item).answers.length;
    if (item.type === "mcm") return item.answer.length;
    if (item.type === "ro") return item.items.length - 1;
    return 1;
  };
  /* ans formats: fib → [optionIndex|null…]; dd → [word|null…]; mcm → [optionIndex…]; ro → [originalIndex…]; mcs → optionIndex */
  PTE.score = (item, ans) => {
    const max = PTE.maxScore(item);
    if (ans == null) return { score: 0, max, parts: [] };
    if (item.type === "fib") {
      const gaps = PTE.parseFib(item.text).filter(s => s.gap != null);
      const parts = gaps.map((g, i) => ans[i] === g.a);
      return { score: parts.filter(Boolean).length, max, parts };
    }
    if (item.type === "dd") {
      const { answers } = PTE.parseDd(item);
      const parts = answers.map((a, i) => (ans[i] || "").toLowerCase() === a.toLowerCase());
      return { score: parts.filter(Boolean).length, max, parts };
    }
    if (item.type === "mcm") {
      const sel = [...new Set(ans)], right = sel.filter(i => item.answer.includes(i)).length, wrong = sel.length - right;
      return { score: Math.max(0, right - wrong), max, right, wrong, parts: item.options.map((_, i) => sel.includes(i) ? item.answer.includes(i) : null) };
    }
    if (item.type === "ro") {
      const parts = [];
      for (let i = 0; i < ans.length - 1; i++) parts.push(ans[i + 1] === ans[i] + 1);
      return { score: parts.filter(Boolean).length, max, parts };
    }
    if (item.type === "mcs") return { score: ans === item.answer ? 1 : 0, max, parts: [ans === item.answer] };
    return { score: 0, max, parts: [] };
  };
  /* skill tags of an item (per gap for fib/dd) */
  PTE.tagsOf = item => {
    const t = new Set(item.sk || []);
    (item.gt || []).forEach(x => String(x).split(",").forEach(y => y && t.add(y.trim())));
    if (item.type === "ro") { t.add("sequence"); t.add("cohesion"); }
    if (item.type === "mcm" || item.type === "mcs") t.add("comp");
    if (!t.size) t.add(item.type === "fib" || item.type === "dd" ? "vocab" : "comp");
    return [...t];
  };
  PTE.allItems = () => {
    const out = [];
    PTE.mods.forEach(m => PTE.ORDER.forEach(tp => (m.pte[tp] || []).forEach(it => out.push(Object.assign(it, { type: tp, mod: m.id })))));
    return out;
  };
  PTE.mockItems = mk => mk.items;
  PTE.findItem = id => {
    for (const it of PTE.allItems()) if (it.id === id) return it;
    for (const mk of PTE.mocks.concat(PTE.minis)) for (const it of mk.items) if (it.id === id) return it;
    for (const w of PTE.walks) if (w.item.id === id) return w.item;
    return null;
  };

  /* ---------- lexis helpers ---------- */
  PTE.formsOf = lx => [...new Set([lx.w].concat(lx.f || []).concat((lx.fam || []).filter(x => !/\s\(/.test(x))))].filter(Boolean);
  PTE.sentenceWith = (text, forms) => {
    const sents = String(text).replace(/<[^>]+>/g, "").split(/(?<=[.!?])\s+(?=[A-Z“"])/);
    for (const f of forms) {
      const re = new RegExp("(^|[^A-Za-z-])" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z])", "i");
      const s = sents.find(x => re.test(x)); if (s) return { s, f };
    }
    return null;
  };

  if (typeof module !== "undefined" && module.exports) module.exports = PTE;
  root.PTE = PTE;
})(typeof window !== "undefined" ? window : globalThis);
