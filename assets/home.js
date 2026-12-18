/* Главная страница */
{
const { C, SECTIONS, esc, clay, star, torn, clipPoly, nav, footer, card, loadAll } = PW;

const heroArt = () => {
  /* A wall of hand-painted paper sheets, pinned edge to edge, with one handwritten note. */
  const { rnd } = PW;
  const pal = [C.red, C.orange, C.green, C.blue, C.mustard, C.pink, C.brown, C.ink, "#2D6BE0", "#8FB4E3", "#B9C94A", "#2E8C7A", "#B79BD0", "#A9D8E6", "#F6E27A", "#E2672B", "#E84F8C", "#1E3F8A"];
  let i = 0, sheets = "";
  const sheet = (x, y, w, h, kind) => {
    const r = n => rnd(++i * 7.31 + n);
    const col = pal[Math.floor(r(1) * pal.length)];
    const rot = (r(2) - .5) * 5, f = 1 + Math.floor(r(3) * 3), vert = r(4) > .5;
    const m = r(5) > .45 ? 4 + r(6) * 6 : 0;            /* white paper margin, like a painted sheet */
    const tex = kind === "dots" ? `<rect x="${x + m}" y="${y + m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="url(#dots)"/>`
      : r(7) > .78 ? `<rect x="${x + m}" y="${y + m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="url(#cray${vert ? 2 : 1})" filter="url(#wob)"/>` : "";
    return `<g transform="rotate(${rot.toFixed(1)} ${x + w / 2} ${y + h / 2})" filter="url(#sh)">
     ${m ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FBF9F3"/>` : ""}
     <rect x="${x + m}" y="${y + m}" width="${w - 2 * m}" height="${h - 2 * m}" fill="${kind === "dots" ? C.pink : col}" filter="url(#paint${f})"/>${tex}</g>`;
  };
  const cols = 5, rows = 7, cw = 440 / cols, rh = 600 / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = r * cols + c, j = n => rnd(k * 3.7 + n);
    const w = cw * (.95 + j(1) * .75), h = rh * (.95 + j(2) * .7);
    const x = c * cw - 14 + (j(3) - .5) * 26, y = r * rh - 12 + (j(4) - .5) * 22;
    sheets += sheet(x, y, w, h, "");
  }
  /* a few loose sheets on top for depth */
  [[300, 70, 100, 80, ""], [20, 330, 90, 120, ""], [250, 420, 120, 90, ""], [330, 500, 90, 100, "dots"], [110, 520, 80, 70, ""]].forEach(([x, y, w, h, k]) => sheets += sheet(x, y, w, h, k));
  return `<svg class="poster-art" viewBox="0 0 440 600" aria-hidden="true">
  <defs>
   ${[1, 2, 3].map(n => `<filter id="paint${n}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="${n * 5}" result="e"/>
    <feDisplacementMap in="SourceGraphic" in2="e" scale="5" result="p"/>
    <feTurbulence type="fractalNoise" baseFrequency="${[".012 .32", ".3 .015", ".02 .2"][n - 1]}" numOctaves="2" seed="${n * 11}" result="s"/>
    <feColorMatrix in="s" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${n === 3 ? "0 0" : "-.9 .42"}" result="sa"/>
    <feComposite in="sa" in2="p" operator="in" result="st"/>
    <feMerge><feMergeNode in="p"/><feMergeNode in="st"/></feMerge></filter>`).join("")}
   <filter id="sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.5" dy="2" stdDeviation="1.6" flood-color="#000" flood-opacity=".22"/></filter>
   ${[1, 2].map(n => `<pattern id="cray${n}" width="60" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(${n === 1 ? -14 : 76})"><path d="M0 3C10 1 20 6 30 3S50 1 60 4" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="1.3"/><path d="M0 7C14 8 24 5 38 7S52 8 60 6" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="1"/></pattern>`).join("")}
   <filter id="wob"><feTurbulence type="fractalNoise" baseFrequency=".08" seed="4" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="4"/></filter>
   <pattern id="dots" width="22" height="20" patternUnits="userSpaceOnUse"><ellipse cx="7" cy="6" rx="6" ry="5" fill="#262521"/><ellipse cx="17" cy="15" rx="5" ry="6" fill="#262521"/></pattern>
   <clipPath id="wall"><rect x="6" y="6" width="428" height="588"/></clipPath>
  </defs>
  <rect x="6" y="6" width="428" height="588" fill="#E9E4D8"/>
  <g clip-path="url(#wall)">${sheets}
   <g transform="rotate(-1.2 220 210)" filter="url(#sh)">
    <rect x="132" y="150" width="176" height="126" fill="#FBF9F3"/>
    <text font-family="Caveat" font-weight="700" font-size="31" fill="#262521" letter-spacing="1.5">
     <tspan x="148" y="190">ONE TEXT</tspan><tspan x="148" y="222">AT A TIME.</tspan></text>
    <text x="290" y="264" text-anchor="end" font-family="Caveat" font-weight="700" font-size="17" fill="#262521">P&amp;W</text>
   </g>
  </g>
  </svg>`;
};

const posterArt = k => {
  if (k === "explorers") return `<svg class="art" viewBox="0 0 320 170" aria-hidden="true">
    <circle cx="232" cy="56" r="40" fill="${C.mustard}" stroke="#fff" stroke-width="4"/>
    <path d="M0 140Q80 70 160 120T320 104V170H0Z" fill="${C.green}" stroke="#fff" stroke-width="4"/>
    <path d="M0 160Q100 120 200 150T320 146V170H0Z" fill="#2f8a66"/>
    <g transform="translate(70 76) rotate(-4)"><rect width="56" height="46" fill="#fff"/><path d="M-8 2L28 -26L64 2Z" fill="${C.red}"/><rect x="20" y="20" width="16" height="26" fill="${C.ink}"/></g>
    <path d="M190 130c10-30 40-36 52-30-6 24-30 40-52 30z" fill="#9bbf5a" stroke="#fff" stroke-width="3"/>
    ${star(40, 34, 13, "#fff", 8)}</svg>`;
  if (k === "curious") return `<svg class="art" viewBox="0 0 320 170" aria-hidden="true">
    <circle cx="110" cy="92" r="62" fill="${C.blue}" stroke="#fff" stroke-width="4"/>
    <path d="M150 20L270 60L190 150Z" fill="${C.orange}" style="mix-blend-mode:multiply"/>
    <ellipse cx="200" cy="96" rx="56" ry="30" fill="#fff"/><circle cx="200" cy="96" r="18" fill="${C.ink}"/><circle cx="206" cy="90" r="5" fill="#fff"/>
    <path d="M24 30c40-20 80 10 120-6" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M250 150c20-8 34-24 40-46m0 0l-14 6m14-6l4 15" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${star(290, 30, 14, C.mustard, 10)}</svg>`;
  return `<svg class="art" viewBox="0 0 320 170" aria-hidden="true">
    <polygon points="${torn(36, 150, 5, 3)}" transform="translate(20 10)" fill="#F3F0E7"/>
    <text transform="translate(44 150) rotate(-90)" font-family="Atkinson Hyperlegible" font-weight="700" font-size="17" fill="${C.ink}">but is it true?</text>
    <polygon points="${torn(36, 120, 5, 9)}" transform="translate(70 26)" fill="#F3F0E7"/>
    <text transform="translate(94 136) rotate(-90)" font-family="Atkinson Hyperlegible" font-size="16" fill="${C.ink}">however…</text>
    <polygon points="${torn(200, 46, 5, 5)}" transform="translate(110 40)" fill="#F3F0E7"/>
    <text x="124" y="72" font-family="Literata" font-weight="600" font-size="24" fill="${C.ink}">statements</text>
    <polygon points="${torn(170, 40, 5, 7)}" transform="translate(130 100)" fill="#F3F0E7"/>
    <text x="142" y="127" font-family="Literata" font-style="italic" font-size="17" fill="${C.ink}">therefore, perhaps</text></svg>`;
};

const poster = (s, n) => `<a class="poster ${s.key}" href="library.html#${s.key}" style="--pa:${s.key === "thinkers" ? s.a : s.c}">
  <span class="bg" style="clip-path:${clipPoly(PW.hash(s.key))}"></span>
  ${clay([s.range], { size: 110, seed: PW.hash(s.key) % 50, colors: s.key === "explorers" ? [C.green, C.mustard] : s.key === "curious" ? [C.blue, C.orange, C.pink] : ["#F3F0E7", C.mustard, C.pink], label: s.range })}
  <h3>${esc(s.name)}</h3>
  <span class="count" data-count="${s.key}">${n == null ? "…" : n + " readings"}</span>
  <p>${esc(s.blurb)}</p>
  <p><b>${esc(s.len)}</b> · ${esc(s.tasks)}</p>
  ${posterArt(s.key)}
  <span class="go">Explore ${esc(s.range)} →</span></a>`;

const steps = [
  ["Pick a text", "Choose your level, then a topic you actually care about."],
  ["Warm up", "Guess, predict and meet the key words before you start."],
  ["Read & answer", "Questions wait after paragraphs and at the end. Answers are checked instantly."],
  ["Keep what you learn", "Save words, mark readings as done and watch your shelf grow."]
];

document.getElementById("app").innerHTML = `${nav("home")}
<main>
 <section class="hero wrap">
  <div class="hero-grid">
   <div>
    <h1>${clay(["PAPER", "& WORDS"], { size: 150, seed: 21, colors: [C.red, C.orange, C.green, C.blue, C.mustard, C.pink, C.brown], label: "Paper & Words" })}</h1>
    <p class="note">a reading club for curious English learners</p>
    <p class="sub">Explore stories, discover new ideas, and improve your English — one text at a time.</p>
    <div class="cta"><a class="btn" href="library.html">Open the library</a><a class="btn ghost" href="#levels">Find your level</a></div>
   </div>
   <div>${heroArt()}</div>
  </div>
 </section>
 <section class="wrap" id="levels">
  <div class="sh"><h2>Three ways in</h2><p>choose the shelf that fits you ✦</p></div>
  <div class="posters">${Object.values(SECTIONS).map(s => poster(s)).join("")}</div>
 </section>
 <section class="wrap">
  <div class="sh"><h2>Fresh from the library</h2><a class="btn ghost sm" href="library.html">See all readings</a></div>
  <div class="shelf" id="fresh"><p class="hand" style="font-size:24px">Unpacking the shelves…</p></div>
 </section>
 <section class="zine">
  <div class="wrap">
   <h2>How it works</h2>
   <div class="zine-grid">${steps.map(([b, p], i) => `<div class="tear" style="--cp:${clipPoly(i * 13 + 5)}"><b>${esc(b)}</b><p>${esc(p)}</p></div>`).join("")}</div>
  </div>
 </section>
</main>
${footer()}`;

loadAll().then(all => {
  document.querySelectorAll("[data-count]").forEach(el => {
    const n = all.filter(d => d.sec === el.dataset.count).length;
    el.textContent = `${n} reading${n === 1 ? "" : "s"}`;
  });
  const fresh = [...all].reverse().slice(0, 4);
  document.getElementById("fresh").innerHTML = fresh.length ? fresh.map(card).join("") : `<p>No readings yet. Add one to <code>lessons/</code>.</p>`;
});
}
