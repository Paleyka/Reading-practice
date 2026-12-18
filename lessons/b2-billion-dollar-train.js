Lesson({
  title: "The Billion-Dollar Train",
  level: "B2",
  topic: "Cities & society",
  genre: "Feature article",
  grammar: "Passive voice; linkers of cause and result",
  vocabFocus: "Transport, planning & public money",
  intro: "A US state spent more than a billion dollars on a new railway — and ended up with a slow train that few people use. How does that happen? Adapted from a story The Atlantic covered this winter about why public projects go wrong.",
  cover: { style: "riso", word: "next stop?" },

  warmup: [
    "Think of a big building or transport project in your city. Was it finished on time and on budget?",
    "Who should decide how public money is spent: politicians, experts or local residents?"
  ],
  vocabulary: [
    { word: "commuters", forms: ["commuter"], def: "people who travel regularly between home and work", tr: "люди, ежедневно ездящие на работу", ex: "a fast link for commuters" },
    { word: "ridership", def: "the number of passengers who use a transport service", tr: "пассажиропоток", ex: "Ridership has been lower than hoped." },
    { word: "wetland", def: "an area of land that is very wet, like a swamp", tr: "заболоченная территория", ex: "the line would cross a protected wetland" },
    { word: "lawsuits", forms: ["lawsuit"], def: "cases that are brought to a court of law", tr: "судебные иски", ex: "years of studies and lawsuits" },
    { word: "detour", def: "a longer route taken to avoid something", tr: "объезд, крюк", ex: "a long detour to the south" },
    { word: "compromise", def: "an agreement in which each side gives up something", tr: "компромисс", ex: "The result was a compromise." },
    { word: "accountable", def: "responsible for something and expected to explain it", tr: "ответственный, подотчётный", ex: "no single person is accountable" }
  ],

  paragraphs: [
`On a weekday morning in New Bedford, Massachusetts, a shiny new train pulls into a shiny new station. The platform is long enough for hundreds of passengers. On many mornings, only a handful get on. The service, known as South Coast Rail, opened in 2025 after more than thirty years of planning. It cost over a billion dollars. And for many of the commuters it was built for, it is simply too slow to be worth taking.`,
`The idea behind the project was a good one. New Bedford and Fall River are old industrial cities about ninety kilometres south of Boston. Their factories closed decades ago, and many residents have struggled to find well-paid work. A fast rail link to Boston, it was argued, would connect them to the jobs of a booming city and bring new life to their downtowns. The project was promised by one governor after another.`,
`The problem was the route. The most direct line would have crossed a large protected wetland, home to rare plants and animals. Environmental groups objected, and the plan was delayed by years of studies, public hearings and the threat of lawsuits. [[A]] Eventually, as a result of this pressure, a cheaper and less controversial “first phase” was chosen. [[B]] Instead of going straight north, trains were sent on a long detour through other towns, using existing tracks. [[C]] Consequently, a journey that might have taken about an hour now takes closer to ninety minutes — often longer than driving. [[D]]`,
`Nobody involved acted foolishly. Each decision made sense on its own. The wetland deserved protection. Residents along the route had a right to be heard. Officials wanted to spend money carefully. But because every group could slow the project down and no one had the power to set clear priorities, the final result was a compromise that pleased nobody. Some analysts describe this as a typical problem of modern government: so many people can say “no” that it becomes almost impossible to say a confident “yes”.`,
`Supporters of the line say it is too early to call it a failure. Ridership often grows slowly, they argue, and a second, faster phase may still be built one day. Critics reply that a billion dollars could have bought many other things — more frequent buses, better schools, cheaper housing. Both sides agree on one point: when public projects go wrong, it is rarely because of a single bad decision. It is because no single person is accountable for getting them right.`
  ],

  questions: [
    { after: 1, kind: "Factual information", q: "What is the main problem with South Coast Rail, according to paragraph 1?",
      options: ["The station is too small.", "Few people use it because it is too slow.", "It hasn’t opened yet.", "Tickets are too expensive."], answer: "B",
      explain: "“Only a handful get on… for many of the commuters it was built for, it is simply too slow to be worth taking.”" },
    { after: 2, kind: "Inference", q: "Why did politicians support the train project?",
      options: ["To reduce traffic in Boston", "To help struggling former industrial cities reach jobs in Boston", "To protect the environment", "To attract tourists to the coast"], answer: "B",
      explain: "The cities’ factories closed, residents “struggled to find well-paid work”, and the link would “connect them to the jobs of a booming city”." },
    { after: 3, type: "insert", kind: "Insert text", q: "Where does this sentence best fit in paragraph 3?",
      sentence: "This detour kept the trains away from the wetland, but it came at a price.", answer: "C",
      explain: "“This detour” refers back to the long detour described just before, so the sentence must come after it (“trains were sent on a long detour”) and before the result — the slower journey (“Consequently…”). “A price” = the longer journey time." },
    { after: 4, kind: "Vocabulary in context", q: "In paragraph 4, “a compromise that pleased nobody” means that…",
      options: ["everyone got exactly what they wanted", "each side gave something up and no one was really satisfied", "the project was cancelled", "nobody was asked for their opinion"], answer: "B",
      explain: "A compromise is an agreement in which each side gives something up. Here the result was so weakened that no group was happy." },

    { type: "tfng", kind: "True / False / Not given", section: "Check your understanding", q: "Are these statements true, false or not given?",
      items: [["The rail project was planned for over three decades.", "T"], ["The direct route was rejected because it was too expensive to build bridges.", "F"], ["The train journey is now sometimes slower than driving.", "T"], ["The article blames one specific governor for the failure.", "F"], ["Ticket prices on the new line are lower than bus fares.", "NG"]],
      explain: "It opened “after more than thirty years of planning”. The direct route was blocked by concerns over the <i>wetland</i>. The trip takes ~90 minutes, “often longer than driving”. The article says “nobody involved acted foolishly”. Ticket prices are not mentioned." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["commuter", "someone who travels to work every day"], ["ridership", "number of passengers"], ["detour", "a longer route"], ["lawsuit", "a case in a court of law"], ["accountable", "responsible and expected to explain"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "The article uses the passive when the <i>action</i> matters more than <i>who did it</i>. Complete with the passive form of the verb.",
      text: "1. The project {{was promised}} (promise) by one governor after another.<br>2. The plan {{was delayed}} (delay) by years of studies.<br>3. A cheaper first phase {{was chosen}} (choose).<br>4. Trains {{were sent}} (send) on a long detour.<br>5. A faster phase {{may still be built|may be built}} (may still / build) one day.",
      explain: "Past simple passive: <b>was / were + past participle</b>. With modals: <b>may / can / will + be + past participle</b>. We often leave out <i>by…</i> when the agent is unknown or obvious." },
    { type: "gap", kind: "Linkers of cause and result", section: "Vocabulary & grammar", bank: true,
      q: "Complete the sentences with <b>as a result of</b>, <b>consequently</b>, <b>because</b> or <b>so</b>.",
      text: "1. {{As a result of}} pressure from environmental groups, a cheaper route was chosen.<br>2. The train takes a long detour. {{Consequently}}, the journey takes ninety minutes.<br>3. Few people use the line {{because}} it is too slow.<br>4. The trip is slow, {{so}} many commuters still drive.",
      explain: "<b>as a result of + noun</b>; <b>consequently,</b> starts a new sentence; <b>because + clause</b> gives the cause; <b>so + clause</b> gives the result." },
    { type: "order", kind: "Reorder", section: "Check your understanding", q: "Put the events in the correct order.",
      items: ["Factories in New Bedford and Fall River closed.", "Politicians promised a fast rail link to Boston.", "Environmental groups objected to the direct route.", "A cheaper first phase with a detour was chosen.", "The line opened, but few commuters used it."] },
    { type: "open", kind: "Paraphrasing", section: "Writing", q: "Paraphrase: “So many people can say ‘no’ that it becomes almost impossible to say a confident ‘yes’.”",
      minWords: 15, maxWords: 40,
      model: "When too many groups have the power to block a decision, it is very hard for anyone to approve a project clearly and quickly.",
      criteria: ["The idea of “many people can block” is kept.", "The idea of “hard to approve decisively” is kept.", "Different words and structure from the original."] },
    { type: "discuss", kind: "Discussion", section: "Talk about it", q: "Discuss in pairs or small groups.",
      items: ["Was it right to protect the wetland, even if the train became slower?", "Should one person have the power to make the final decision on big projects? What are the risks?", "If you had a billion dollars for your city, what would you spend it on and why?"],
      tips: "Encourage students to use passive forms and cause/result linkers in their arguments." }
  ]
});
