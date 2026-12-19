/* Original editorial illustrations for the PTE modules (flat cut-paper style, site palette).
   They appear in reading modules only — never on exam screens. */
(function () {
  const C = { paper: "#F3F0E7", ink: "#262521", green: "#176B50", orange: "#EF8A24", red: "#D9473F", pink: "#E99A94", blue: "#3255A4", mustard: "#EBC64A", brown: "#79513D", moss: "#4E6B57", sky: "#BFD7EA", cream: "#FBF9F3", grey: "#9a958a" };
  const svg = (bg, body, label) => `<svg viewBox="0 0 600 340" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .15 0 0 0 0 .1 0 0 0 .07 0"/></filter></defs><rect width="600" height="340" fill="${bg}"/>${body}<rect width="600" height="340" filter="url(#gr)"/></svg>`;
  const t = (x, y, s, txt, col = C.ink, w = 700, anchor = "middle") => `<text x="${x}" y="${y}" font-family="Fredoka, sans-serif" font-weight="${w}" font-size="${s}" fill="${col}" text-anchor="${anchor}">${txt}</text>`;
  const jar = (x, y, s, lid, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-6" width="28" height="8" rx="2" fill="${lid}"/><rect x="-16" y="2" width="32" height="36" rx="7" fill="${fill}"/><rect x="-10" y="14" width="20" height="12" rx="2" fill="${C.cream}" opacity=".85"/></g>`;
  const person = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="14" fill="${C.ink}"/><path d="M-20 -40h40l8 50h-56z" fill="${col}"/><path d="M-14 10v42M14 10v42" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g>`;
  const A = {};

  A.m1a = () => svg(C.paper, `<rect x="40" y="70" width="250" height="10" fill="${C.brown}"/><rect x="40" y="150" width="250" height="10" fill="${C.brown}"/><rect x="40" y="230" width="250" height="10" fill="${C.brown}"/>
    ${[0, 1, 2].map(r => [...Array(8)].map((_, i) => jar(60 + i * 30, 30 + r * 80, .85, [C.red, C.mustard, C.green, C.orange][(i + r) % 4], [C.pink, C.orange, C.red, C.moss, C.mustard][(i * 3 + r) % 5])).join("")).join("")}
    <rect x="340" y="150" width="210" height="10" fill="${C.brown}"/>${[...Array(6)].map((_, i) => jar(362 + i * 33, 110, .9, C.green, [C.red, C.pink, C.orange][i % 3])).join("")}
    <path d="M420 250h110l-14 60h-82z" fill="${C.blue}"/><path d="M430 250c0-30 90-30 90 0" fill="none" stroke="${C.ink}" stroke-width="6"/>${jar(475, 228, .9, C.green, C.red)}
    ${t(165, 300, 22, "24 jams: 3% bought")}${t(445, 205, 22, "6 jams: 30% bought")}`, "Two supermarket displays: 24 jams and 6 jams");
  A.m1b = () => svg(C.cream, `<circle cx="300" cy="170" r="110" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 10"/>
    <circle cx="300" cy="62" r="52" fill="${C.mustard}"/><circle cx="398" cy="226" r="52" fill="${C.blue}"/><circle cx="202" cy="226" r="52" fill="${C.red}"/>
    ${t(300, 70, 24, "CUE")}${t(398, 234, 22, "ROUTINE", C.cream)}${t(202, 234, 22, "REWARD", C.cream)}
    <path d="M352 80l20 30-34 2z" fill="${C.ink}"/><path d="M350 270l-34 14 6-32z" fill="${C.ink}" transform="rotate(20 330 270)"/><path d="M180 160l2-36 26 22z" fill="${C.ink}"/>
    ${t(80, 60, 18, "time · place", C.moss, 600, "start")}${t(80, 84, 18, "previous action", C.moss, 600, "start")}${t(470, 70, 18, "repeat → automatic", C.moss, 600, "start")}`, "The habit loop: cue, routine, reward");
  A.m1c = () => svg(C.paper, `<rect x="90" y="40" width="190" height="260" rx="10" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/><rect x="320" y="40" width="190" height="260" rx="10" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/>
    ${[0, 1, 2].map(i => `<rect x="112" y="${80 + i * 22}" width="${140 - i * 20}" height="8" rx="4" fill="${C.grey}"/><rect x="342" y="${80 + i * 22}" width="${140 - i * 20}" height="8" rx="4" fill="${C.grey}"/>`).join("")}
    <rect x="112" y="170" width="28" height="28" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="4"/>${t(150, 192, 19, "Tick to join", C.ink, 600, "start")}
    <rect x="342" y="170" width="28" height="28" rx="4" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/><path d="M348 184l7 7 12-14" fill="none" stroke="#fff" stroke-width="4"/>${t(380, 192, 19, "Untick to leave", C.ink, 600, "start")}
    ${t(185, 260, 24, "OPT IN", C.red)}${t(415, 260, 24, "OPT OUT", C.green)}`, "Two forms: opt-in and opt-out");

  A.m2a = () => svg(C.sky, `<rect y="250" width="600" height="90" fill="${C.grey}"/><rect y="290" width="600" height="6" fill="${C.cream}" stroke-dasharray="40 30"/>
    <g transform="translate(150 150)"><circle cx="0" cy="110" r="32" fill="${C.ink}"/><circle cx="170" cy="110" r="32" fill="${C.ink}"/><circle cx="0" cy="110" r="12" fill="${C.cream}"/><circle cx="170" cy="110" r="12" fill="${C.cream}"/>
    <path d="M-10 80h120l40-40h30l-10 70H-10z" fill="${C.red}"/><rect x="30" y="0" width="80" height="70" rx="8" fill="${C.orange}"/>${t(70, 44, 18, "FOOD", C.cream)}</g>
    <rect x="410" y="40" width="130" height="220" rx="18" fill="${C.ink}"/><rect x="420" y="58" width="110" height="180" rx="8" fill="${C.cream}"/>
    ${[0, 1, 2].map(i => `<rect x="430" y="${72 + i * 52}" width="90" height="40" rx="6" fill="${[C.mustard, C.pink, C.green][i]}"/>`).join("")}${t(475, 230, 14, "Order again?")}`, "A delivery scooter and a food app on a phone");
  A.m2b = () => svg(C.cream, `<path d="M180 30h240v280l-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14z" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
    ${["Meal £12.00", "Delivery £2.99", "Service fee £1.49", "Small order £0.99", "Tip £1.50"].map((s, i) => t(200, 80 + i * 36, 20, s, C.ink, 600, "start")).join("")}
    <rect x="200" y="262" width="200" height="4" fill="${C.ink}"/>${t(200, 292, 22, "Total £18.97", C.red, 700, "start")}
    <circle cx="430" cy="160" r="58" fill="none" stroke="${C.blue}" stroke-width="12"/><path d="M470 205l60 60" stroke="${C.blue}" stroke-width="18" stroke-linecap="round"/>`, "A receipt showing extra fees under a magnifying glass");
  A.m2c = () => svg(C.paper, `<g transform="translate(90 70)"><path d="M0 0h40l40 160h170l30-110H70" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linejoin="round"/><circle cx="100" cy="200" r="18" fill="${C.ink}"/><circle cx="230" cy="200" r="18" fill="${C.ink}"/>
    <rect x="90" y="70" width="60" height="70" fill="${C.orange}"/><rect x="160" y="50" width="70" height="90" fill="${C.blue}"/><rect x="236" y="80" width="30" height="60" fill="${C.green}"/></g>
    <circle cx="470" cy="120" r="72" fill="${C.cream}" stroke="${C.ink}" stroke-width="8"/><path d="M470 70v50l34 22" fill="none" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>
    <rect x="400" y="230" width="150" height="54" rx="27" fill="${C.mustard}"/>${t(475, 265, 22, "Buy now")}`, "A shopping trolley, a clock and a ‘Buy now’ button");

  A.m3a = () => svg(C.sky, `<path d="M300 30c-110 0-170 70-170 70h340s-60-70-170-70z" fill="${C.red}"/><path d="M130 100c28-20 57-20 85 0 28-20 57-20 85 0 28-20 57-20 85 0 28-20 57-20 85 0" fill="${C.red}"/><path d="M300 100v120" stroke="${C.ink}" stroke-width="8"/>
    ${[...Array(14)].map((_, i) => `<path d="M${40 + i * 40} ${20 + (i % 3) * 20}v26" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>`).join("")}
    <ellipse cx="300" cy="250" rx="100" ry="66" fill="${C.pink}"/><circle cx="380" cy="230" r="8" fill="${C.ink}"/><rect x="270" y="186" width="60" height="10" rx="5" fill="${C.ink}"/><rect x="226" y="300" width="24" height="30" fill="${C.pink}"/><rect x="350" y="300" width="24" height="30" fill="${C.pink}"/>
    <circle cx="300" cy="170" r="16" fill="${C.mustard}" stroke="${C.brown}" stroke-width="3"/>`, "A piggy bank sheltering under an umbrella in the rain");
  A.m3b = () => svg(C.cream, `<path d="M60 280h500M60 280V40" stroke="${C.ink}" stroke-width="4"/>
    <path d="M60 200C140 170 200 150 260 160S330 250 370 240 450 120 560 90" fill="none" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/>
    <path d="M300 248c20 24 60 24 80 0" fill="none" stroke="${C.green}" stroke-width="6"/>${[...Array(5)].map((_, i) => `<path d="M${300 + i * 20} 248v20" stroke="${C.green}" stroke-width="3"/>`).join("")}
    ${t(345, 300, 18, "safety net", C.green)}${t(320, 130, 18, "downturn", C.red)}<path d="M320 140l20 60" stroke="${C.red}" stroke-width="3" stroke-dasharray="6 6"/>${t(500, 330, 14, "illustrative, not real data", C.grey, 400)}`, "A line falling during a downturn and caught by a safety net");
  A.m3c = () => svg(C.paper, `${[["NEEDS", C.blue, 90], ["SAVINGS", C.green, 250], ["EMERGENCY", C.red, 410]].map(([l, c, x]) => `<rect x="${x}" y="110" width="110" height="170" rx="14" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/><rect x="${x + 10}" y="${x === 90 ? 150 : x === 250 ? 200 : 220}" width="90" height="${x === 90 ? 120 : x === 250 ? 70 : 50}" rx="8" fill="${c}"/><rect x="${x - 4}" y="96" width="118" height="20" rx="6" fill="${C.ink}"/>${t(x + 55, 310, 18, l)}`).join("")}
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${150 + i * 70}" cy="${50 + (i % 2) * 14}" r="18" fill="${C.mustard}" stroke="${C.brown}" stroke-width="3"/>`).join("")}`, "Money being divided between three jars: needs, savings, emergency");

  A.m4a = () => svg("#F6D9B8", `<circle cx="480" cy="80" r="50" fill="${C.orange}"/>${[...Array(10)].map((_, i) => `<path d="M${480 + Math.cos(i * .63) * 62} ${80 + Math.sin(i * .63) * 62}l${Math.cos(i * .63) * 18} ${Math.sin(i * .63) * 18}" stroke="${C.orange}" stroke-width="6"/>`).join("")}
    ${[[40, 140, 70], [120, 100, 60], [190, 160, 50], [250, 80, 70], [330, 130, 60], [400, 170, 80], [490, 150, 70]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${340 - y}" fill="${[C.ink, C.brown, C.grey, C.ink, C.brown, C.ink, C.grey][i]}"/>${[...Array(5)].map((_, k) => `<rect x="${x + 10}" y="${y + 16 + k * 30}" width="${w - 20}" height="10" fill="${C.mustard}" opacity=".7"/>`).join("")}`).join("")}
    ${[0, 1, 2].map(i => `<path d="M${80 + i * 170} 60c20 -14 0 -28 20 -42" fill="none" stroke="${C.red}" stroke-width="4" opacity=".6"/>`).join("")}
    <rect x="30" y="30" width="26" height="110" rx="13" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle cx="43" cy="150" r="20" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/><rect x="37" y="60" width="12" height="90" fill="${C.red}"/>`, "A hot city skyline under a strong sun with a thermometer");
  A.m4b = () => svg(C.sky, `<rect y="240" width="600" height="100" fill="${C.grey}"/>
    <rect x="60" y="130" width="200" height="110" fill="${C.cream}"/><path d="M50 130h220l-110-60z" fill="${C.ink}"/>${t(160, 200, 20, "dark roof")}
    <rect x="340" y="130" width="200" height="110" fill="${C.cream}"/><path d="M330 130h220l-110-60z" fill="#fff" stroke="${C.ink}" stroke-width="3"/>${t(440, 200, 20, "cool roof")}
    ${[0, 1, 2].map(i => `<path d="M${120 + i * 30} 20l10 40" stroke="${C.orange}" stroke-width="5"/><path d="M${400 + i * 30} 20l10 40" stroke="${C.orange}" stroke-width="5"/><path d="M${430 + i * 30} 64l10 -40" stroke="${C.orange}" stroke-width="4" stroke-dasharray="6 6"/>`).join("")}
    ${t(160, 290, 22, "absorbs heat", C.red)}${t(440, 290, 22, "reflects sunlight", C.blue)}`, "A dark roof absorbing heat beside a white roof reflecting sunlight");
  A.m4c = () => svg(C.paper, `<rect y="250" width="600" height="90" fill="${C.grey}"/><rect x="300" y="0" width="4" height="340" fill="${C.ink}"/>
    ${[60, 160].map(x => `<rect x="${x}" y="150" width="20" height="100" fill="${C.brown}"/><circle cx="${x + 10}" cy="130" r="55" fill="${C.green}"/><circle cx="${x - 20}" cy="150" r="35" fill="${C.moss}"/><ellipse cx="${x + 10}" cy="262" rx="60" ry="10" fill="${C.ink}" opacity=".25"/>`).join("")}
    <circle cx="470" cy="70" r="40" fill="${C.orange}"/>${person(430, 260, .9, C.blue)}${person(120, 262, .9, C.mustard)}
    ${t(150, 40, 22, "shaded street", C.green)}${t(450, 160, 22, "bare street", C.red)}`, "A shaded street with trees next to a bare, sunny street");

  A.m5a = () => svg("#22304d", `${[...Array(30)].map((_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 160}" r="${1 + (i % 3)}" fill="${C.cream}"/>`).join("")}
    <circle cx="470" cy="80" r="46" fill="${C.mustard}"/><circle cx="492" cy="66" r="44" fill="#22304d"/>
    <rect x="90" y="200" width="420" height="70" rx="12" fill="${C.blue}"/><rect x="90" y="150" width="40" height="120" rx="10" fill="${C.brown}"/><rect x="140" y="180" width="110" height="40" rx="18" fill="${C.cream}"/>
    <path d="M200 210h300v30H200z" fill="${C.pink}"/><circle cx="195" cy="190" r="26" fill="${C.ink}"/>${t(330, 140, 36, "Z z z", C.cream)}`, "A person asleep in bed under a moon and stars");
  A.m5b = () => svg(C.paper, `<rect x="60" y="230" width="480" height="16" fill="${C.brown}"/><rect x="90" y="246" width="16" height="90" fill="${C.brown}"/><rect x="494" y="246" width="16" height="90" fill="${C.brown}"/>
    <rect x="180" y="120" width="200" height="110" rx="8" fill="${C.ink}"/><rect x="190" y="130" width="180" height="90" fill="${C.sky}"/>${[0, 1, 2, 3].map(i => `<rect x="204" y="${142 + i * 18}" width="${150 - i * 22}" height="8" fill="${C.blue}"/>`).join("")}
    <rect x="410" y="190" width="40" height="40" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M450 200c18 0 18 22 0 22" fill="none" stroke="${C.ink}" stroke-width="3"/>${[0, 1, 2].map(i => `<path d="M${420 + i * 10} 180c-6-10 6-14 0-24" fill="none" stroke="${C.grey}" stroke-width="3"/>`).join("")}
    <circle cx="110" cy="100" r="52" fill="${C.cream}" stroke="${C.ink}" stroke-width="6"/><path d="M110 60v40l22 14" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>${t(110, 190, 22, "2:00 a.m.", C.red)}`, "A laptop, coffee and a clock showing 2 a.m.");
  A.m5c = () => svg(C.cream, `<path d="M200 180c-40-80 60-140 120-100 50-40 150 0 120 80 40 60-30 130-110 100-60 40-150-10-130-80z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <path d="M300 90c-10 40 20 60 0 100s30 60 10 90M240 140c30 10 40 40 70 30M370 130c-20 20-10 50-40 60" fill="none" stroke="${C.red}" stroke-width="4"/>
    ${[["day", 60, C.mustard], ["sleep", 470, C.blue]].map(([l, x, c]) => `<rect x="${x}" y="40" width="80" height="56" rx="8" fill="${c}"/>${t(x + 40, 76, 18, l, l === "sleep" ? C.cream : C.ink)}`).join("")}
    ${[0, 1, 2].map(i => `<rect x="${90 + i * 18}" y="${260 + i * 10}" width="56" height="38" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="3" transform="rotate(${-8 + i * 8} ${118 + i * 18} ${280 + i * 10})"/>`).join("")}
    <path d="M190 280c60 30 160 30 230-10" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/><path d="M420 268l12-20 8 26z" fill="${C.ink}"/>${t(480, 300, 18, "memory store")}`, "A brain moving the day’s memories into long-term storage during sleep");

  A.m6a = () => svg(C.paper, `<rect x="220" y="20" width="160" height="300" rx="24" fill="${C.ink}"/><rect x="232" y="44" width="136" height="252" rx="10" fill="${C.cream}"/>
    ${[0, 1, 2, 3].map(i => `<rect x="242" y="${54 + i * 62}" width="116" height="52" rx="8" fill="${[C.pink, C.sky, C.mustard, C.green][i]}"/><circle cx="262" cy="${80 + i * 62}" r="12" fill="${C.ink}" opacity=".7"/><rect x="282" y="${70 + i * 62}" width="64" height="8" rx="4" fill="${C.ink}" opacity=".5"/>`).join("")}
    <path d="M300 300v30" stroke="${C.ink}" stroke-width="4"/><path d="M290 320l10 14 10-14" fill="${C.ink}"/>
    <ellipse cx="110" cy="160" rx="80" ry="46" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="110" cy="160" r="26" fill="${C.blue}"/><circle cx="110" cy="160" r="11" fill="${C.ink}"/>
    ${t(490, 140, 22, "endless")}${t(490, 168, 22, "scroll")}<path d="M470 190v50" stroke="${C.red}" stroke-width="6"/><path d="M458 228l12 18 12-18" fill="${C.red}"/>`, "An eye watching an endless feed on a phone");
  A.m6b = () => svg(C.cream, `${[...Array(18)].map((_, i) => `<rect x="${40 + (i % 9) * 58}" y="${30 + Math.floor(i / 9) * 50}" width="48" height="34" rx="5" fill="${[C.red, C.blue, C.mustard, C.green, C.pink, C.orange][i % 6]}"/><path d="M${58 + (i % 9) * 58} ${40 + Math.floor(i / 9) * 50}v14l12-7z" fill="#fff"/>`).join("")}
    <path d="M90 140h420l-150 90v60h-120v-60z" fill="${C.ink}"/>${t(300, 190, 22, "ALGORITHM", C.cream)}
    <rect x="250" y="294" width="100" height="40" rx="6" fill="${C.red}"/><path d="M290 302v24l20-12z" fill="#fff"/>${t(420, 322, 18, "Up next for you", C.ink, 600, "start")}`, "Many videos filtered by an algorithm into one recommendation");
  A.m6c = () => svg(C.paper, `<path d="M300 40c-60 0-90 50-90 110v60l-30 40h240l-30-40v-60c0-60-30-110-90-110z" fill="${C.mustard}" stroke="${C.ink}" stroke-width="6"/><circle cx="300" cy="270" r="22" fill="${C.ink}"/>
    <circle cx="380" cy="70" r="34" fill="${C.red}"/>${t(380, 82, 32, "9", "#fff")}
    ${[0, 1, 2].map(i => `<path d="M${150 - i * 16} ${100 + i * 30}c-20 20-20 60 0 80" fill="none" stroke="${C.ink}" stroke-width="5" opacity="${1 - i * .25}"/><path d="M${450 + i * 16} ${100 + i * 30}c20 20 20 60 0 80" fill="none" stroke="${C.ink}" stroke-width="5" opacity="${1 - i * .25}"/>`).join("")}`, "A notification bell with a red badge");

  A.m7a = () => svg(C.sky, `<rect y="260" width="600" height="80" fill="${C.grey}"/><rect x="60" y="230" width="480" height="30" fill="${C.brown}"/>
    <g fill="${C.orange}" stroke="${C.ink}" stroke-width="4"><rect x="80" y="190" width="70" height="40"/><path d="M110 190l40-90 70 20"/><circle cx="150" cy="100" r="14"/><path d="M220 120l20 50h-16"/></g>
    <rect x="250" y="190" width="100" height="40" rx="6" fill="${C.blue}"/>${person(450, 230, 1.1, C.green)}<path d="M430 180l-60 16" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
    ${t(150, 300, 20, "routine tasks")}${t(450, 300, 20, "judgement, care")}`, "A robot arm and a person working at the same table");
  A.m7b = () => svg(C.cream, `${[0, 1, 2, 3, 4].map(i => `<rect x="${70 + i * 95}" y="${260 - i * 45}" width="95" height="${80 + i * 45}" fill="${[C.mustard, C.orange, C.red, C.blue, C.green][i]}"/>`).join("")}
    ${["basic", "digital", "data", "analysis", "new role"].map((l, i) => t(117 + i * 95, 300 - i * 45 + 20, 16, l, i > 1 ? C.cream : C.ink)).join("")}
    ${person(300, 170, .9, C.pink)}<path d="M400 60l60-30 10 40" fill="none" stroke="${C.ink}" stroke-width="5"/>${t(440, 110, 22, "reskilling")}`, "A person climbing steps labelled with new skills");
  A.m7c = () => svg(C.paper, `<rect x="130" y="160" width="340" height="150" rx="10" fill="${C.ink}"/><rect x="146" y="174" width="308" height="122" fill="${C.cream}"/><path d="M100 310h400l-30 16H130z" fill="${C.grey}"/>
    <rect x="166" y="190" width="170" height="34" rx="12" fill="${C.sky}"/><rect x="266" y="238" width="170" height="44" rx="12" fill="${C.mustard}"/><rect x="180" y="202" width="120" height="8" rx="4" fill="${C.ink}" opacity=".5"/><rect x="280" y="252" width="130" height="8" rx="4" fill="${C.ink}" opacity=".5"/>
    <rect x="200" y="30" width="200" height="90" rx="18" fill="${C.blue}"/><path d="M280 120l20 26 10-26z" fill="${C.blue}"/>${t(300, 70, 22, "Draft ready.", C.cream)}${t(300, 100, 18, "Please check it.", C.cream, 500)}`, "A laptop with a chat assistant that drafts work for a person to check");

  A.m8a = () => svg(C.sky, `<circle cx="300" cy="190" r="120" fill="${C.blue}"/><path d="M220 110c40 10 50 50 30 80s20 60 0 90M330 90c-20 30 10 60 50 50s30 50 0 70" fill="${C.green}"/>
    <path d="M90 300L250 120l60 50 140-120" fill="none" stroke="${C.red}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M430 40l46 2-14 42z" fill="${C.red}"/>
    ${[0, 1, 2].map(i => `<circle cx="${500 + i * 24}" cy="${230 - i * 30}" r="${22 + i * 6}" fill="${C.grey}" opacity=".7"/>`).join("")}<rect x="490" y="250" width="30" height="80" fill="${C.ink}"/>`, "A globe with a rising growth arrow and a smoking chimney");
  A.m8b = () => svg(C.cream, `<circle cx="300" cy="170" r="150" fill="${C.pink}" opacity=".35"/><circle cx="300" cy="170" r="120" fill="${C.green}"/><circle cx="300" cy="170" r="70" fill="${C.cream}"/>
    ${t(300, 176, 18, "social")}${t(300, 196, 18, "foundation")}${t(300, 70, 18, "safe and just space", C.cream)}${t(300, 18 + 0, 16, "ecological ceiling", C.red)}
    ${[...Array(12)].map((_, i) => `<path d="M${300 + Math.cos(i * .52) * 152} ${170 + Math.sin(i * .52) * 152}l${Math.cos(i * .52) * 14} ${Math.sin(i * .52) * 14}" stroke="${C.red}" stroke-width="5"/>`).join("")}`, "A doughnut-shaped diagram: a social foundation inside an ecological ceiling");
  A.m8c = () => svg(C.paper, `<path d="M300 60v220" stroke="${C.ink}" stroke-width="8"/><path d="M220 300h160" stroke="${C.ink}" stroke-width="10"/><path d="M130 110h340" stroke="${C.ink}" stroke-width="8" transform="rotate(-8 300 110)"/>
    <path d="M110 140h120l-60 70z" fill="${C.mustard}" transform="rotate(-8 300 110)"/><path d="M380 110h120l-60 70z" fill="${C.green}" transform="rotate(-8 300 110)"/>
    ${[0, 1, 2].map(i => `<circle cx="${150 + i * 24}" cy="${150 - i * 6}" r="16" fill="${C.orange}" stroke="${C.brown}" stroke-width="3"/>`).join("")}
    <path d="M440 120c-14-22-46-8-30 18l30 28 30-28c16-26-16-40-30-18z" fill="${C.red}"/>${t(170, 240, 22, "GDP")}${t(440, 205, 22, "well-being")}`, "A balance scale weighing GDP coins against a heart for well-being");

  Object.keys(A).forEach(k => PTE.addArt(k, A[k]));
})();
