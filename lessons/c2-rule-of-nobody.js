Lesson({
  title: "The Rule of Nobody",
  level: "C2",
  topic: "Politics & society",
  genre: "Essay",
  grammar: "Inversion after negative and limiting adverbials",
  vocabFocus: "Government, power & decision-making",
  intro: "Why does it take thirty years and a billion dollars to build a slow train? This essay argues that modern democracies have solved the problem of too much power — and created the opposite one. Inspired by recent Atlantic writing on why public projects fail.",
  cover: { style: "collage", word: "veto" },

  warmup: [
    "Think of a public project in your country that took far longer than planned. Who or what was to blame?",
    "Is it better for a government to act quickly and sometimes unfairly, or slowly and with everyone consulted?"
  ],
  vocabulary: [
    { word: "veto", forms: ["vetoes", "vetocracy"], def: "the power to stop a decision; vetocracy: a system in which too many groups can block action", tr: "вето; ветократия", ex: "a system of many vetoes" },
    { word: "high-handed", def: "using power without considering other people’s feelings or opinions", tr: "своевольный, деспотичный", ex: "the high-handed planners of the mid-century" },
    { word: "safeguards", forms: ["safeguard"], def: "rules or measures designed to protect against harm", tr: "гарантии, меры защиты", ex: "a thicket of safeguards" },
    { word: "diffuse", def: "spread out over a large area or among many people; not concentrated", tr: "рассеянный, распылённый", ex: "responsibility became diffuse" },
    { word: "impasse", def: "a situation in which no progress is possible", tr: "тупик", ex: "the impasse is no one’s fault" },
    { word: "legitimacy", def: "the quality of being fair, lawful and accepted by people", tr: "легитимность", ex: "the legitimacy of public institutions" },
    { word: "pendulum", def: "something that swings from one extreme to another", tr: "маятник", ex: "the pendulum has swung too far" }
  ],

  paragraphs: [
`In the middle of the twentieth century, a handful of officials in many Western cities possessed a kind of power that is almost unimaginable today. They could draw a line across a map and, within a few years, a motorway would run along it. Neighbourhoods were demolished, rivers diverted and whole communities displaced, often with little more than a public notice by way of consultation. Some of what they built was magnificent; much of it was brutal. The damage done to poorer and minority neighbourhoods in particular left a lasting conviction that no single official should ever again wield such unchecked authority.`,
`The reforms that followed were, in their own terms, a triumph. Environmental reviews obliged planners to account for the natural world. Public hearings gave residents a voice. Courts became a venue in which ordinary citizens could challenge the state. Each of these safeguards was a response to a genuine abuse, and few people today would wish to abolish any of them. Yet their cumulative effect has been one that their architects did not foresee. Power was not merely constrained; it was dispersed so widely that in many cases it effectively ceased to exist.`,
`Consider how a large project now comes into being. It must satisfy multiple layers of government, each with its own priorities. It must survive environmental review, which may take years and can be challenged in court. It must accommodate the objections of residents, advocacy groups, unions and businesses, any of whom may have the means to delay it. Not only can each of these actors slow the process down, but none of them bears responsibility for the outcome. The political scientist Francis Fukuyama has coined a word for this condition: “vetocracy”, a system in which so many parties hold a veto that the capacity to act collectively withers.`,
`The consequences are visible in transport, housing and energy across much of the developed world. Projects take decades rather than years; costs swell far beyond those of comparable schemes elsewhere; and what is finally built is frequently a diminished compromise — a rail line rerouted around every objection until it is too slow to be useful, a housing scheme reduced in size until it no longer addresses the shortage it was meant to relieve. Rarely is anyone dishonest or incompetent. Each participant behaves reasonably according to their own mandate. The impasse is, in the most literal sense, no one’s fault — which is precisely why it is so difficult to remedy.`,
`Writers who have examined the problem, among them the scholar Marc Dunkelman, have suggested that the deepest cost is not financial but civic. When governments repeatedly promise things they cannot deliver, citizens draw a rational conclusion: that public institutions do not work. Little do the reformers of the 1960s and 70s seem to have anticipated that a system designed to protect people from the state might end up eroding their faith in it. And that loss of legitimacy, in turn, creates an opening for politicians who promise to sweep the procedures away entirely — to return, in effect, to the high-handed methods that the reforms were introduced to prevent.`,
`Under no circumstances, then, should the answer be a simple restoration of unchecked authority. The problem is not that citizens have a voice, but that responsibility has become so diffuse that no one can be held accountable for results. What reformers now propose is subtler: clear lines of authority for specific projects, firm deadlines for reviews, and a single, identifiable official who must answer for success or failure. The pendulum, they argue, need not swing back to the age of the master builders. It needs only to come to rest somewhere between the rule of one and the rule of nobody.`
  ],

  questions: [
    { after: 1, kind: "Author’s attitude", q: "How does the author evaluate the mid-century planners?",
      options: ["As heroes whose methods should be revived", "As villains who built nothing of value", "With ambivalence — they built impressive things but caused serious harm", "As irrelevant to the modern debate"], answer: "C",
      explain: "“Some of what they built was magnificent; much of it was brutal.” A balanced, ambivalent judgement." },
    { after: 2, kind: "Inference", q: "What is the “unforeseen” effect of the reforms described in paragraph 2?",
      options: ["They gave too much power to a single official.", "They spread power so widely that the ability to act often disappeared.", "They abolished public hearings.", "They harmed the environment."], answer: "B",
      explain: "“Power was not merely constrained; it was dispersed so widely that in many cases it effectively ceased to exist.”" },
    { after: 3, kind: "Vocabulary in context", q: "What does “vetocracy” describe?",
      options: ["Government by veterans", "A system where so many groups can block decisions that collective action becomes impossible", "A dictatorship", "Direct democracy by referendum"], answer: "B",
      explain: "“A system in which so many parties hold a veto that the capacity to act collectively withers.”" },
    { after: 4, kind: "Inference", q: "Why is the impasse “so difficult to remedy”, according to paragraph 4?",
      options: ["Because officials are corrupt", "Because there is no single culprit whose removal would fix it", "Because citizens do not care", "Because the projects are too expensive"], answer: "B",
      explain: "Each participant behaves reasonably; the impasse is “no one’s fault — which is precisely why it is so difficult to remedy”." },
    { after: 5, kind: "Argument structure", q: "Which chain of cause and effect does paragraph 5 describe?",
      options: ["Corruption → protests → reform", "Failed promises → loss of trust in institutions → support for politicians who would remove procedures", "High costs → tax rises → economic decline", "Environmental review → better projects → public satisfaction"], answer: "B",
      explain: "Undelivered promises lead citizens to conclude institutions don’t work; this “loss of legitimacy” creates “an opening for politicians who promise to sweep the procedures away”." },

    { type: "tfng", kind: "Yes / No / Not given", section: "Check your understanding", labels: ["Yes", "No", "Not given"],
      q: "Do these statements reflect the claims of the writer?",
      items: [["The post-war reforms responded to real abuses.", "Yes"], ["Most delays are caused by dishonest officials.", "No"], ["Public hearings should be abolished.", "No"], ["Costs of comparable projects are lower in some other countries.", "Yes"], ["Fukuyama has proposed specific deadlines for environmental reviews.", "NG"]],
      explain: "“Each of these safeguards was a response to a genuine abuse.” “Rarely is anyone dishonest or incompetent.” “Few people today would wish to abolish any of them.” “Costs swell far beyond those of comparable schemes elsewhere.” Fukuyama is credited only with the term “vetocracy”." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words from the essay with their meanings.",
      pairs: [["high-handed", "using power without regard for others"], ["safeguard", "a protective rule"], ["diffuse", "spread out, not concentrated"], ["impasse", "a situation with no way forward"], ["legitimacy", "acceptance as fair and lawful"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "The essay uses <b>inversion</b> after negative or limiting expressions for rhetorical emphasis. Complete the sentences from the text.",
      text: "1. Not only {{can}} each of these actors slow the process down, but none of them bears responsibility.<br>2. Rarely {{is}} anyone dishonest or incompetent.<br>3. Little {{do}} the reformers seem to have anticipated this.<br>4. Under no circumstances, then, {{should}} the answer be a simple restoration of unchecked authority.",
      explain: "After negative/limiting adverbials at the start of a clause (<i>not only, rarely, little, under no circumstances, never, seldom, only then</i>), we invert subject and auxiliary: <b>adverbial + auxiliary + subject + verb</b>. Without an auxiliary we add <i>do/does/did</i>: <i>Little <b>do</b> they seem…</i>" },
    { type: "open", kind: "Grammar practice", section: "Vocabulary & grammar",
      q: "Rewrite each sentence with inversion: (a) “Officials seldom admit that a project has failed.” (b) “The public only lost trust after decades of delay.” (c) “Residents had never been consulted before the reforms.”",
      minWords: 25, maxWords: 60,
      model: "(a) Seldom do officials admit that a project has failed. (b) Only after decades of delay did the public lose trust. (c) Never before the reforms had residents been consulted.",
      criteria: ["Each sentence starts with the negative / limiting adverbial.", "The auxiliary comes before the subject (do officials, did the public, had residents).", "The meaning is unchanged."] },
    { type: "order", kind: "Reorder the argument", section: "Check your understanding", q: "Put the stages of the argument in order.",
      items: ["Mid-century officials held almost unchecked power.", "Reforms dispersed that power through many safeguards.", "Large projects now face many actors who can block them.", "The result is slow, expensive, diminished projects.", "Failure erodes public trust and invites a return to authoritarian methods.", "The solution: clear accountability rather than unchecked power."] },
    { type: "open", kind: "Critical thinking", section: "Writing & thinking",
      q: "The author proposes “a single, identifiable official who must answer for success or failure”. Evaluate this solution. What problems might it create? (100–140 words)",
      minWords: 100, maxWords: 140,
      model: "The proposal is attractive because it targets the diagnosis precisely: if the core problem is diffuse responsibility, concentrating accountability should help. It also avoids the false choice between unchecked power and paralysis. However, the essay says little about how such an official would be prevented from becoming a new “master builder”. Accountability after the fact does not undo a demolished neighbourhood, and the communities harmed in the past were precisely those with the least political influence to punish officials. There is also a risk of scapegoating: one visible person may be blamed for failures that remain systemic. The solution is promising, but only if paired with protections that ensure speed does not again come at the expense of the vulnerable.",
      criteria: ["You explain why the solution fits the author’s diagnosis.", "You identify at least two possible problems.", "You refer to ideas from the essay (e.g. paragraph 1).", "100–140 words, formal register."] },
    { type: "discuss", kind: "Extended discussion", q: "Discuss in pairs or small groups.",
      items: ["Does the concept of “vetocracy” apply to your country? Give examples beyond transport.", "Can a society protect the vulnerable from powerful planners without creating paralysis? What mechanisms might work?", "The essay claims failure “creates an opening” for politicians who promise to sweep rules away. Do you find this convincing?"],
      tips: "Students could map the actors in a local project (government levels, courts, residents, businesses) and identify where vetoes lie." }
  ]
});
