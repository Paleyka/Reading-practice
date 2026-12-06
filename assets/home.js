/* Главная страница */
{
const { C, SECTIONS, esc, clay, star, torn, clipPoly, nav, footer, card, loadAll } = PW;

const heroArt = () => {
  const cloud = (x, y, s, id) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10 70C-6 70-6 40 16 40C14 14 50 6 62 26C72 0 120 4 120 36C146 32 152 70 128 70Z" fill="url(#cr)" stroke="#dcd9e8" stroke-width="2"/><path d="M66 70V30" stroke="#c9c6dc" stroke-width="2"/></g>`;
  const gem = (x, y, s, c1, c2) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L30 -34L60 0L30 40Z" fill="${c1}"/><path d="M30 -34L60 0L30 40Z" fill="${c2}"/><path d="M0 0H60" stroke="rgba(0,0,0,.15)" stroke-width="2"/></g>`;
  let drops = "";
  [[110, 470], [170, 520], [300, 500], [350, 450], [250, 560]].forEach(([x, y]) => drops += `<path d="M${x} ${y}c-9 14-12 22-12 28a12 12 0 0 0 24 0c0-6-3-14-12-28z" fill="${C.pink}"/>`);
  return `<svg class="poster-art" viewBox="0 0 440 600" aria-hidden="true">
  <defs><pattern id="cr" width="6" height="10" patternUnits="userSpaceOnUse"><rect width="6" height="10" fill="#eeedf6"/><rect width="2" height="10" fill="#d6d3e6"/></pattern>
  <filter id="pg"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .18 0"/></filter></defs>
  <rect x="10" y="10" width="420" height="580" fill="${C.blue}" transform="rotate(1.5 220 300)"/>
  <rect x="10" y="10" width="420" height="580" fill="#000" filter="url(#pg)" transform="rotate(1.5 220 300)"/>
  ${cloud(40, 60, 1, 1)}${cloud(250, 40, .9, 2)}${cloud(150, 150, .7, 3)}
  <g stroke="#262521" stroke-width="3" fill="none" stroke-linecap="round"><path d="M338 104v30M338 134l-10 22M338 134l10 20M338 112l-12 -10M338 112l12 -10"/></g><circle cx="338" cy="96" r="7" fill="#262521"/>
  ${gem(36, 300, 1, C.orange, "#c96d14")}${gem(352, 380, .9, "#9bbf5a", "#7a9d40")}
  <path d="M70 300C40 250 120 230 190 250C260 270 330 220 380 260C420 292 380 360 320 360C250 360 230 400 160 390C90 380 100 340 70 300Z" fill="${C.pink}"/>
  <path d="M70 300C40 250 120 230 190 250C260 270 330 220 380 260" fill="none" stroke="#d86e66" stroke-width="5"/>
  <g transform="translate(110 240) rotate(-4)">
   <path d="M0 10L105 26L210 10V120L105 136L0 120Z" fill="#fff"/>
   <path d="M6 14L105 30V130L6 116Z" fill="#fbfaf4"/><path d="M204 14L105 30V130L204 116Z" fill="#f2efe6"/>
   ${[0, 1, 2, 3, 4].map(i => `<path d="M20 ${44 + i * 15}H90M120 ${44 + i * 15}H${190 - (i % 2) * 20}" stroke="#a7a294" stroke-width="3.5" stroke-linecap="round"/>`).join("")}
  </g>
  <g transform="translate(262 342)" stroke="#2a5a3a" stroke-width="3"><path d="M0 0V64M18 0V64"/>${[8, 22, 36, 50].map(y => `<path d="M0 ${y}H18"/>`).join("")}</g>
  <g stroke="#262521" stroke-width="3" fill="none" stroke-linecap="round"><path d="M290 448l-14 22M290 448l14 18M290 430v18M290 436l-16 -6M290 436l14 -14"/></g><circle cx="290" cy="422" r="7" fill="#262521"/>
  ${drops}
  ${star(380, 520, 18, C.mustard, 12)}${star(70, 140, 12, "#fff", -10)}
  <text x="220" y="572" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="30" fill="#F3F0E7">one text at a time</text>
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
