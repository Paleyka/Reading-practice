/* Paper & Words — общее ядро: уровни, загрузка уроков, прогресс, пластилиновые буквы, обложки, шапка и подвал.
   Уроки лежат в lessons/<id>.js и вызывают Lesson({...}); список — lessons/catalog.js вызывает Catalog([...]). */
window.PW = (() => {
  const C = { paper: "#F3F0E7", green: "#176B50", orange: "#EF8A24", red: "#D9473F", pink: "#E99A94", blue: "#3255A4", mustard: "#EBC64A", ink: "#262521", brown: "#79513D", deep: "#A8322B", moss: "#4E6B57" };

  const SECTIONS = {
    explorers: { key: "explorers", name: "The Explorers", range: "A1–A2", levels: ["A1", "A2"], a: C.green, b: C.mustard, c: "#E4EEDC", ink: C.ink,
      blurb: "Short, friendly texts about everyday life: food, family, travel, hobbies and small adventures.", len: "100–250 words",
      tasks: "simple questions, true or false, matching, word practice" },
    curious: { key: "curious", name: "The Curious Minds", range: "B1–B2", levels: ["B1", "B2"], a: C.blue, b: C.orange, c: C.pink, ink: C.ink,
      blurb: "Modern life, psychology, technology, travel, work and culture — texts that make you want to talk.", len: "250–700 words",
      tasks: "vocabulary in context, inference, paraphrasing, grammar discovery, discussion" },
    thinkers: { key: "thinkers", name: "The Deep Thinkers", range: "C1–C2", levels: ["C1", "C2"], a: C.deep, b: C.ink, c: C.moss, ink: C.ink,
      blurb: "Essays, long-form journalism and big ideas: philosophy, society, science and culture.", len: "500–1500 words",
      tasks: "critical analysis, rhetoric, argument evaluation, summary writing" }
  };
  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const secOf = lv => lv[0] === "A" ? "explorers" : lv[0] === "B" ? "curious" : "thinkers";

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rnd = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  let uid = 0;

  /* ---------- storage ---------- */
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem("pw:" + k)); return v ?? d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem("pw:" + k, JSON.stringify(v)); } catch (e) {} };
  const defMeta = () => ({ completed: {}, saved: {}, history: [], vocab: [], teacher: false, font: 19, lh: 1.75, hl: true, tr: false });
  const meta = () => Object.assign(defMeta(), get("meta", {}));
  const saveMeta = m => set("meta", m);
  const exState = id => Object.assign({ sel: {}, done: {}, self: {} }, get("ex:" + id, {}));
  const status = id => {
    const m = meta();
    if (m.completed[id]) return "completed";
    const s = get("ex:" + id, null);
    if ((s && Object.keys(s.done || {}).length) || m.history.some(h => h.id === id)) return "progress";
    return "new";
  };

  /* ---------- lessons ---------- */
  const strip = h => String(h).replace(/<[^>]+>/g, " ").replace(/\[\[[A-J]\]\]/g, " ");
  function norm(d, id) {
    d.id = id;
    d.lv = (String(d.level || "").match(/[ABC][12]/) || ["B1"])[0];
    d.sec = secOf(d.lv);
    d.wc = d.words || strip((d.paragraphs || []).join(" ")).split(/\s+/).filter(Boolean).length;
    d.min = d.minutes || Math.max(2, Math.round(d.wc / 130 + (d.questions || []).length * .6));
    d.types = [...new Set((d.questions || []).map(q => TYPE_NAMES[q.type || "one"] || "Questions"))];
    return d;
  }
  const TYPE_NAMES = { one: "Multiple choice", multi: "Multiple answer", insert: "Insert text", input: "Type the word", tfng: "True / False / Not given",
    match: "Matching", gap: "Fill the gaps", order: "Reorder", open: "Writing", discuss: "Discussion" };

  function loadLesson(id) {
    return new Promise(res => {
      if (!/^[a-z0-9-]+$/.test(id)) return res(null);
      let got = null;
      window.Lesson = d => { got = d; };
      const s = document.createElement("script");
      s.src = `lessons/${id}.js`;
      s.onload = () => { s.remove(); res(got ? norm(got, id) : null); };
      s.onerror = () => { s.remove(); res(null); };
      document.body.appendChild(s);
    });
  }
  let catRes; const catP = new Promise(r => { catRes = r; });
  window.Catalog = ids => catRes(ids || []);
  function needCatalog() {
    if (document.querySelector('script[src="lessons/catalog.js"]')) return;
    const s = document.createElement("script"); s.src = "lessons/catalog.js"; s.onerror = () => catRes([]); document.body.appendChild(s);
  }
  async function loadAll() {
    needCatalog();
    const ids = await catP, out = [];
    for (const id of ids) { const d = await loadLesson(id); if (d) out.push(d); else console.warn("Could not load lessons/" + id + ".js"); }
    return out;
  }

  /* ---------- clay lettering ---------- */
  const adv = ch => "IJ1il.,'’!|:;".includes(ch) ? .36 : "MW".includes(ch) ? .98 : "mw".includes(ch) ? .9 : "&".includes(ch) ? .78 : "–-".includes(ch) ? .52 : .7;
  function clayFilter(k, S) {
    return `<filter id="cf${k}" x="-12%" y="-25%" width="124%" height="160%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="${(3.6 / S).toFixed(4)}" numOctaves="2" seed="${k % 97}" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="${(S * .075).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="1" seed="${(k + 5) % 97}" result="gr"/>
<feGaussianBlur in="d" stdDeviation="${(S * .045).toFixed(1)}" result="b"/>
<feComposite in="b" in2="gr" operator="arithmetic" k2="1" k3=".1" result="bg"/>
<feDiffuseLighting in="bg" surfaceScale="${(S * .06).toFixed(1)}" diffuseConstant="1.18" lighting-color="#fff" result="df"><feDistantLight azimuth="235" elevation="56"/></feDiffuseLighting>
<feSpecularLighting in="bg" surfaceScale="${(S * .06).toFixed(1)}" specularConstant=".5" specularExponent="14" lighting-color="#fffbe8" result="sp"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
<feComposite in="d" in2="df" operator="arithmetic" k1="1.04" result="sh"/>
<feComposite in="sp" in2="d" operator="in" result="spi"/>
<feComposite in="sh" in2="spi" operator="arithmetic" k2="1" k3=".55" result="lit"/>
<feComposite in="lit" in2="d" operator="in" result="cl"/>
<feDropShadow in="cl" dx="${(S * .025).toFixed(1)}" dy="${(S * .05).toFixed(1)}" stdDeviation="${(S * .03).toFixed(1)}" flood-color="#3a2a1c" flood-opacity=".33"/>
</filter>`;
  }
  // lines: ["PAPER", "& WORDS"]; o: {size, colors, seed, lh, anim, label, mono}
  function clay(lines, o = {}) {
    const S = o.size || 120, cols = o.colors || [C.red, C.orange, C.green, C.blue, C.mustard, C.pink], k = ++uid, seed = o.seed || 11;
    let y = S * .92, maxW = 0, g = "", n = 0, ci = 0;
    lines.forEach((ln, li) => {
      let x = S * .1;
      [...ln].forEach(ch => {
        if (ch === " ") { x += S * .34; n++; return; }
        const r = rnd(seed * 31 + n), sz = S * (.9 + r * .2), rot = (rnd(seed * 7 + n) - .5) * 14, dy = (rnd(seed * 3 + n) - .5) * S * .09;
        const w = adv(ch) * sz, col = o.mono ? cols[li % cols.length] : cols[(ci++) % cols.length], cx = x + w / 2;
        g += `<text x="${cx.toFixed(1)}" y="${(y + dy).toFixed(1)}" font-size="${sz.toFixed(1)}" fill="${col}" text-anchor="middle" transform="rotate(${rot.toFixed(1)} ${cx.toFixed(1)} ${(y - sz * .35).toFixed(1)})" style="--i:${n}">${esc(ch)}</text>`;
        x += w + S * .015; n++;
      });
      maxW = Math.max(maxW, x); y += S * (o.lh || .96);
    });
    const H = y - S * (o.lh || .96) + S * .38;
    return `<svg class="clay${o.anim === false ? "" : " anim"}" viewBox="0 0 ${(maxW + S * .12).toFixed(0)} ${H.toFixed(0)}" role="img" aria-label="${esc(o.label || lines.join(" "))}"><defs>${clayFilter(k, S)}</defs><g filter="url(#cf${k})" font-family="Fredoka, 'Arial Rounded MT Bold', sans-serif" font-weight="700">${g}</g></svg>`;
  }

  /* ---------- ransom-note lettering: every letter cut from a different scrap of paper ---------- */
  // lines: ["PAPER", "& WORDS"]; o: {size, seed, mix (lowercase some letters), avoid (paper colours to skip), anim, label}
  const RFONTS = [
    { f: "'Abril Fatface', serif", w: 400, k: .78 }, { f: "Anton, sans-serif", w: 400, k: .56 },
    { f: "'Archivo Black', sans-serif", w: 400, k: .8 }, { f: "'Playfair Display', serif", w: 900, k: .74, it: 1 },
    { f: "'Special Elite', monospace", w: 400, k: .72 }, { f: "'Alfa Slab One', serif", w: 400, k: .8 },
    { f: "Bungee, sans-serif", w: 400, k: .82 }, { f: "'Playfair Display', serif", w: 900, k: .74 }
  ];
  const RPAPER = [
    ["#F4EEDC", "#262521"], ["#262521", "#F4EEDC"], [C.red, "#FFF6E6"], [C.mustard, "#262521"], [C.blue, "#F4EEDC"],
    [C.pink, "#262521"], ["#FFFFFF", C.red], [C.green, "#F4EEDC"], ["#E9DFC6", C.blue], [C.orange, "#262521"],
    ["#BFD7EA", "#262521"], ["#FFFFFF", "#262521"], [C.brown, C.mustard], ["#F4EEDC", C.green]
  ];
  function ransom(lines, o = {}) {
    const S = o.size || 120, k = ++uid, seed = o.seed || 7;
    let y = 0, maxW = 0, g = "", n = 0;
    lines.forEach(ln => {
      let x = S * .06;
      [...ln].forEach((ch0, ci) => {
        if (ch0 === " ") { x += S * .28; n++; return; }
        const r = m => rnd(seed * 13.1 + n * 7.7 + m);
        const ch = o.mix && /[A-Z]/.test(ch0) && ci > 0 && r(1) < .24 ? ch0.toLowerCase() : ch0;
        const papers = o.avoid ? RPAPER.filter(([c]) => !o.avoid.includes(c)) : RPAPER;
        const fo = RFONTS[Math.floor(r(2) * RFONTS.length)], [bg, fg] = papers[Math.floor(r(3) * papers.length)];
        const sz = S * (.82 + r(4) * .3), lw = sz * fo.k * adv(ch) / .7, padX = sz * (.1 + r(5) * .1), padY = sz * (.08 + r(6) * .1);
        const tw = lw + padX * 2, th = sz * .9 + padY * 2, ty = (r(7) - .5) * S * .12, rot = (r(8) - .5) * 12;
        const x0 = x, y0 = y + ty, j = m => ((r(m) - .5) * sz * .07).toFixed(1);
        const pts = [[x0 + +j(9), y0 + +j(10)], [x0 + tw * .5, y0 + +j(11)], [x0 + tw + +j(12), y0 + +j(13)], [x0 + tw + +j(14), y0 + th * .5],
          [x0 + tw + +j(15), y0 + th + +j(16)], [x0 + tw * .45, y0 + th + +j(17)], [x0 + +j(18), y0 + th + +j(19)], [x0 + +j(20), y0 + th * .55]]
          .map(p => p.map(v => (+v).toFixed(1)).join(",")).join(" ");
        const pat = r(21) < .14 ? `<polygon points="${pts}" fill="url(#rd${k})"/>` : r(21) < .24 ? `<polygon points="${pts}" fill="url(#rl${k})"/>` : "";
        const cx = x0 + tw / 2, cy = y0 + th / 2;
        g += `<g transform="rotate(${rot.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})"><g class="t" style="--i:${n}">
          <polygon points="${pts}" fill="${bg}" filter="url(#rs${k})"/>${pat}
          <text x="${cx.toFixed(1)}" y="${(y0 + padY + sz * (/[gjpqy]/.test(ch) ? .6 : .76)).toFixed(1)}" font-family="${fo.f}" font-weight="${fo.w}"${fo.it ? ' font-style="italic"' : ""} font-size="${sz.toFixed(1)}" fill="${fg}" text-anchor="middle" textLength="${lw.toFixed(1)}" lengthAdjust="spacingAndGlyphs">${esc(ch)}</text></g></g>`;
        x += tw - sz * .02 + (r(22) - .5) * S * .06; n++;
      });
      maxW = Math.max(maxW, x); y += S * 1.18;
    });
    const H = y - S * 1.18 + S * 1.3;
    return `<svg class="clay ransom${o.anim === false ? "" : " anim"}" viewBox="${(-S * .1).toFixed(0)} ${(-S * .15).toFixed(0)} ${(maxW + S * .25).toFixed(0)} ${(H + S * .1).toFixed(0)}" role="img" aria-label="${esc(o.label || lines.join(" "))}"><defs>
      <filter id="rs${k}" x="-10%" y="-10%" width="125%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="${k}" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.5 .28" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in" result="gi"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge><feDropShadow dx="${(S * .015).toFixed(1)}" dy="${(S * .03).toFixed(1)}" stdDeviation="${(S * .02).toFixed(1)}" flood-color="#2a1d10" flood-opacity=".35"/></filter>
      <pattern id="rd${k}" width="${(S * .09).toFixed(1)}" height="${(S * .09).toFixed(1)}" patternUnits="userSpaceOnUse"><circle cx="${(S * .045).toFixed(1)}" cy="${(S * .045).toFixed(1)}" r="${(S * .018).toFixed(1)}" fill="#262521" fill-opacity=".22"/></pattern>
      <pattern id="rl${k}" width="${(S * .1).toFixed(1)}" height="${(S * .1).toFixed(1)}" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="${(S * .035).toFixed(1)}" height="${(S * .1).toFixed(1)}" fill="#fff" fill-opacity=".22"/></pattern>
    </defs>${g}</svg>`;
  }

  /* ---------- paper bits ---------- */
  const star = (x, y, r, col, rot = 0, cls = "") => {
    let p = ""; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; }
    return `<path class="${cls}" d="${p}Z" fill="${col}" stroke="#fff" stroke-width="${(r * .14).toFixed(1)}" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})"/>`;
  };
  // jagged polygon for torn paper (in a w×h box)
  const torn = (w, h, a = 6, seed = 1) => {
    const pts = [], st = 22;
    for (let x = 0; x <= w; x += st) pts.push([x, (rnd(seed + x) - .5) * a]);
    for (let y = st; y <= h; y += st) pts.push([w + (rnd(seed + y * 3) - .5) * a, y]);
    for (let x = w; x >= 0; x -= st) pts.push([x, h + (rnd(seed + x * 7) - .5) * a]);
    for (let y = h - st; y > 0; y -= st) pts.push([(rnd(seed + y * 11) - .5) * a, y]);
    return pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
  };
  // irregular CSS clip-path for posters
  const clipPoly = seed => {
    const p = [], n = 7, j = v => (v + (rnd(seed + p.length) - .5) * 1.6).toFixed(1);
    for (let i = 0; i <= n; i++) p.push(`${j(i / n * 100)}% ${j(.8)}%`);
    for (let i = 1; i <= n; i++) p.push(`${j(99.2)}% ${j(i / n * 100)}%`);
    for (let i = n - 1; i >= 0; i--) p.push(`${j(i / n * 100)}% ${j(99.2)}%`);
    for (let i = n - 1; i > 0; i--) p.push(`${j(.8)}% ${j(i / n * 100)}%`);
    return `polygon(${p.join(",")})`;
  };
  const grainDefs = k => `<filter id="gn${k}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${k % 50}"/><feColorMatrix values="0 0 0 0 .15  0 0 0 0 .12  0 0 0 0 .08  0 0 0 .55 0"/></filter>`;

  /* ---------- covers (300×400) ---------- */
  function cover(d, cls = "cover") {
    const s = SECTIONS[d.sec], cv = d.cover || {}, k = ++uid, h = hash(d.id);
    const A = cv.color || s.a, B = cv.color2 || s.b, Cc = s.c;
    const style = cv.style || ["collage", "clay", "riso", "zine"][h % 4];
    const word = esc(cv.word || d.topic || d.title || "");
    const title = String(d.title || "");
    if (cv.image) return `<svg class="${cls}" viewBox="0 0 300 400" aria-hidden="true"><image href="${esc(cv.image)}" width="300" height="400" preserveAspectRatio="xMidYMid slice"/></svg>`;
    let body = "";
    if (style === "clay") {
      const L = (title.match(/[A-Za-z]/) || ["P"])[0].toUpperCase();
      body = `<rect width="300" height="400" fill="${Cc}"/>
        <polygon points="${torn(240, 300, 8, h)}" transform="translate(30 40) rotate(-2 120 150)" fill="${A}"/>
        <g transform="translate(40 70) scale(1.05)">${clayInline(L, B, k, 200)}</g>
        ${star(242, 74, 20, B, 12)}${star(70, 330, 14, "#fff", -8)}
        <text x="150" y="372" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="30" fill="${s.ink}">${word}</text>`;
    } else if (style === "riso") {
      body = `<defs><pattern id="dt${k}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="2.6" fill="${B}"/></pattern></defs>
        <rect width="300" height="400" fill="${C.paper}"/>
        <circle cx="${120 + h % 60}" cy="160" r="105" fill="${A}" opacity=".92"/>
        <rect x="${110 - h % 40}" y="150" width="170" height="170" fill="url(#dt${k})" style="mix-blend-mode:multiply" transform="rotate(${(h % 20) - 10} 195 235)"/>
        <rect x="24" y="300" width="${Math.min(250, 30 + word.length * 15)}" height="56" fill="${C.ink}"/>
        <text x="38" y="338" font-family="Fredoka" font-weight="700" font-size="28" fill="${C.paper}">${word}</text>`;
    } else if (style === "zine") {
      const words = title.split(/\s+/), mid = Math.ceil(words.length / 2);
      const l1 = esc(words.slice(0, mid).join(" ")), l2 = esc(words.slice(mid).join(" "));
      body = `<rect width="300" height="400" fill="${A}"/>
        <polygon points="${torn(64, 250, 7, h)}" transform="translate(40 30)" fill="${C.paper}"/>
        <text transform="translate(82 204) rotate(-90)" font-family="Atkinson Hyperlegible" font-weight="700" font-size="${Math.min(22, Math.round(290 / Math.max(1, word.length)))}" fill="${C.ink}">${word}</text>
        <polygon points="${torn(230, 58, 7, h + 3)}" transform="translate(40 214)" fill="${C.paper}"/>
        <text x="56" y="252" font-family="Literata" font-weight="600" font-size="${Math.max(18, 30 - l1.length * .5)}" fill="${C.ink}">${l1}</text>
        <polygon points="${torn(190, 50, 7, h + 9)}" transform="translate(80 286)" fill="${C.paper}"/>
        <text x="94" y="319" font-family="Literata" font-style="italic" font-size="${Math.max(16, 26 - l2.length * .5)}" fill="${C.ink}">${l2}</text>
        ${star(250, 66, 16, B === C.ink ? C.mustard : B, 10)}`;
    } else {
      body = `<rect width="300" height="400" fill="${C.paper}"/>
        <circle cx="210" cy="110" r="70" fill="${B}"/>
        <path d="M0 290Q70 210 150 260T300 230V400H0Z" fill="${A}"/>
        <path d="M0 330Q90 290 170 320T300 300V400H0Z" fill="${Cc}" opacity=".9"/>
        <polygon points="${torn(200, 50, 6, h)}" transform="translate(26 50) rotate(-4 100 25)" fill="#fff"/>
        <text x="44" y="84" transform="rotate(-4 126 75)" font-family="Fredoka" font-weight="700" font-size="25" fill="${C.ink}">${word}</text>
        <path d="M40 180c30-20 60 18 92-4" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
        ${star(64, 230, 12, C.mustard, -10)}`;
    }
    return `<svg class="${cls}" viewBox="0 0 300 400" aria-hidden="true"><defs>${grainDefs(k)}</defs>${body}<rect width="300" height="400" filter="url(#gn${k})" opacity=".5"/></svg>`;
  }
  // one clay letter for use inside another svg
  function clayInline(L, col, k, S) {
    return `<defs>${clayFilter(k + 500, S)}</defs><g filter="url(#cf${k + 500})"><text x="${S * .55}" y="${S * .95}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${S * 1.15}" fill="${col}" transform="rotate(-6 ${S * .55} ${S * .6})">${esc(L)}</text></g>`;
  }

  /* ---------- page chrome ---------- */
  function nav(active) {
    const L = (href, key, txt, extra = "") => `<a href="${href}"${active === key ? ' aria-current="page"' : ""}${extra}>${txt}</a>`;
    return `<header class="nav">
      <a class="logo" href="index.html" aria-label="Paper & Words, home">${ransom(["P&W"], { size: 54, anim: false, seed: 5 })}<span>Paper &amp; Words</span></a>
      <nav class="links" aria-label="Main">${L("index.html", "home", "Home")}${L("library.html", "library", "Reading Library")}${L("index.html#levels", "levels", "Levels")}${L("pte.html", "pte", "PTE Academic")}${L("progress.html", "progress", "My Progress")}${L("library.html#find", "search", "Search", ' class="srch"')}</nav>
    </header>`;
  }
  function footer() {
    return `<footer class="foot">
      <div class="strips">
        <p class="strip s1">Playful on the outside.</p>
        <p class="strip s2">Serious about learning on the inside.</p>
      </div>
      <nav aria-label="Footer"><a href="library.html#explorers">A1–A2 Explorers</a><a href="library.html#curious">B1–B2 Curious Minds</a><a href="library.html#thinkers">C1–C2 Deep Thinkers</a><a href="pte.html">PTE Academic</a><a href="progress.html">My Progress</a></nav>
      <p class="small">Progress, saved readings and your word bank are kept in this browser only.</p>
    </footer>`;
  }
  const levelSticker = lv => `<span class="lvl lvl-${secOf(lv)}">${esc(lv)}</span>`;
  const statusBadge = id => {
    const st = status(id), sv = meta().saved[id];
    return (st === "completed" ? `<span class="badge done">✓ read</span>` : st === "progress" ? `<span class="badge prog">in progress</span>` : "") + (sv ? `<span class="badge saved">★ saved</span>` : "");
  };
  function card(d) {
    return `<a class="book" href="lesson.html#${esc(d.id)}">
      <div class="bk-cover">${cover(d)}${levelSticker(d.lv)}</div>
      <div class="bk-txt">
        <div class="bk-badges">${statusBadge(d.id)}</div>
        <h3>${esc(d.title)}</h3>
        <p class="bk-meta">${[d.topic, d.genre].filter(Boolean).map(esc).join(" · ")}</p>
        <p class="bk-meta">${d.min} min · ${d.wc} words</p>
        <p class="bk-acts">${d.types.map(esc).join(" · ")}</p>
      </div></a>`;
  }
  const fmtDate = ts => new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short" });

  return { C, SECTIONS, LEVELS, secOf, esc, rnd, hash, get, set, meta, saveMeta, exState, status, loadLesson, loadAll, clay, ransom, star, torn, clipPoly, cover, nav, footer, card, levelSticker, fmtDate, strip, TYPE_NAMES };
})();
