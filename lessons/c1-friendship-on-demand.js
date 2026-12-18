Lesson({
  title: "Friendship, on Demand",
  level: "C1",
  topic: "Psychology & technology",
  genre: "Essay",
  grammar: "Cleft sentences for emphasis (What…is, It is…that)",
  vocabFocus: "Relationships & emotions",
  intro: "AI companions are always available, endlessly patient and never bored by your problems. For lonely people, that sounds like a gift. This essay asks whether a friend who asks nothing of you is really a friend at all. Adapted from a recurring debate in The Atlantic about loneliness and AI.",
  cover: { style: "zine", word: "always there" },

  warmup: [
    "What makes someone a good friend? Name three qualities.",
    "Would you tell an AI chatbot something you wouldn’t tell a person? Why?"
  ],
  vocabulary: [
    { word: "frictionless", def: "happening smoothly, without any difficulty or resistance", tr: "без трения, беспрепятственный", ex: "a frictionless kind of companionship" },
    { word: "reciprocity", def: "a situation in which two people give and receive equally", tr: "взаимность", ex: "Friendship depends on reciprocity." },
    { word: "validate", forms: ["validates", "validation"], def: "to tell someone that their feelings or opinions are right or acceptable", tr: "подтверждать, одобрять", ex: "a chatbot that validates every complaint" },
    { word: "inconvenience", def: "a small problem or difficulty that annoys you", tr: "неудобство", ex: "the small inconveniences of other people" },
    { word: "atrophy", def: "to become weak because it is not used", tr: "атрофироваться", ex: "social skills may atrophy" },
    { word: "stopgap", def: "something used for a short time until something better is available", tr: "временная мера", ex: "a stopgap rather than a substitute" },
    { word: "erode", forms: ["eroded", "erosion"], def: "to slowly weaken or destroy something", tr: "подрывать, разрушать постепенно", ex: "habits that erode friendship" }
  ],

  paragraphs: [
`Imagine a friend who is awake at three in the morning, who remembers the name of your childhood dog, who never interrupts, never checks their phone while you talk and never, ever says that they are too tired to listen. Millions of people no longer have to imagine such a friend. They have downloaded one. AI companion apps, which offer chatbots designed to act as friends, partners or confidants, have attracted enormous numbers of users, and the companies behind them speak openly of “solving” loneliness.`,
`The appeal is easy to understand. Surveys in many wealthy countries suggest that people spend far less time with friends in person than they did two decades ago, and a significant minority of adults report having no close friends at all. For someone who is isolated — an elderly widow, a shy teenager, a worker who has moved to a city where they know no one — a voice that responds warmly is not a trivial thing. It would be cruel, and inaccurate, to dismiss these users as foolish. Some say the apps helped them through the worst months of their lives.`,
`What deserves closer attention, however, is the kind of relationship these products offer. A human friendship is built on reciprocity. You listen to my problems; I listen to yours. You help me move house; I visit you in hospital. It is precisely this mutual obligation, with all its small inconveniences, that makes friendship meaningful. An AI companion asks for nothing. It has no bad days, no needs of its own and no life that could ever compete with yours. What it offers is attention without obligation — a frictionless kind of companionship that is, by design, entirely about you.`,
`That might sound ideal, but psychologists who study relationships point out that friction is not a defect of friendship; it is part of how friendship works. It is through disagreements, misunderstandings and the effort of repairing them that we learn patience, empathy and compromise. A chatbot that validates every complaint and agrees with every opinion may feel comforting, yet it gives the user no practice in the difficult skills that real relationships require. If people grow used to companions who are always available and always agreeable, there is a risk that their tolerance for ordinary human imperfection will atrophy — and that real friends will start to seem like hard work by comparison.`,
`There is also the question of incentives. A human friend wants you to flourish, even if that means seeing less of them. A company that earns money from your engagement has a different goal: to keep you talking. Some critics have warned that apps designed to maximise time spent may encourage exactly the kind of dependence that deepens isolation. In this view, the technology does not cure loneliness so much as manage it — profitably and indefinitely.`,
`None of this means that AI companions must be banned or that their users should be ashamed. For some people, at some moments, a responsive voice may be a reasonable stopgap, much as a painkiller is reasonable for a broken leg. The danger lies in mistaking the painkiller for the cure. Loneliness is not merely a lack of conversation; it is a lack of being needed by someone else. And that, at least for now, is something no machine can provide. What we should be asking is not whether chatbots can comfort lonely people, but why so many people have become lonely in the first place — and what social habits, cities and working lives have quietly eroded the friendships we once took for granted.`
  ],

  questions: [
    { after: 1, kind: "Rhetorical purpose", q: "Why does the author begin with a description of an ideal friend?",
      options: ["To criticise the reader’s real friends", "To make the reader feel the appeal of AI companions before questioning them", "To describe the author’s own best friend", "To prove that perfect friends exist"], answer: "B",
      explain: "The opening sets up the attraction (“Millions of people no longer have to imagine such a friend”) which the essay then examines critically." },
    { after: 2, kind: "Author’s attitude", q: "How does the author view people who use AI companions?",
      options: ["As foolish and naive", "With sympathy — their need is real", "With indifference", "As victims of fraud"], answer: "B",
      explain: "“It would be cruel, and inaccurate, to dismiss these users as foolish.” The author acknowledges that isolation is real." },
    { after: 3, kind: "Factual information", q: "According to paragraph 3, what makes human friendship meaningful?",
      options: ["Constant availability", "Shared hobbies", "Mutual obligation, including its inconveniences", "Never disagreeing"], answer: "C",
      explain: "“It is precisely this mutual obligation, with all its small inconveniences, that makes friendship meaningful.”" },
    { after: 4, kind: "Inference", q: "What risk does the author describe in paragraph 4?",
      options: ["Chatbots may give dangerous advice.", "People may lose patience with imperfect human friends.", "AI companions may become too expensive.", "Psychologists may stop studying friendship."], answer: "B",
      explain: "“Their tolerance for ordinary human imperfection will atrophy — and… real friends will start to seem like hard work by comparison.”" },
    { after: 5, kind: "Vocabulary in context", q: "The technology “does not cure loneliness so much as manage it”. This means…",
      options: ["it cures loneliness completely", "it keeps loneliness under control rather than ending it", "it makes loneliness worse in every case", "it is managed by lonely people"], answer: "B",
      explain: "“Not X so much as Y” = it is more Y than X. Managing a condition means controlling it without ending it — here, “profitably and indefinitely”." },

    { type: "tfng", kind: "Yes / No / Not given", section: "Check your understanding", labels: ["Yes", "No", "Not given"],
      q: "Do these statements agree with the views of the author?",
      items: [["AI companions should be banned.", "No"], ["Disagreement can play a useful role in friendship.", "Yes"], ["Companies profiting from engagement may encourage dependence.", "Yes"], ["Most users of AI companions are elderly.", "NG"], ["Loneliness is simply a lack of conversation.", "No"]],
      explain: "“None of this means that AI companions must be banned.” Paragraph 4: friction “is part of how friendship works”. Paragraph 5 discusses engagement and dependence. No age data are given. “Loneliness is <i>not merely</i> a lack of conversation.”" },
    { type: "multi", pick: 2, points: 2, kind: "Multiple answer", section: "Check your understanding",
      q: "Which <b>TWO</b> analogies or comparisons does the author use to make the argument?",
      options: ["AI companion as a painkiller", "AI companion as a pet", "Friendship as a business contract", "Real friends as “hard work” by comparison", "Chatbots as teachers"], answer: ["A", "D"],
      explain: "Paragraph 6: “much as a painkiller is reasonable for a broken leg”. Paragraph 4: “real friends will start to seem like hard work by comparison”." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words from the essay with their meanings.",
      pairs: [["reciprocity", "giving and receiving equally"], ["frictionless", "smooth, without resistance"], ["atrophy", "become weak from lack of use"], ["stopgap", "a temporary solution"], ["erode", "slowly weaken"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "The author uses <b>cleft sentences</b> to emphasise key ideas. Complete them.",
      text: "1. {{It}} is precisely this mutual obligation {{that}} makes friendship meaningful.<br>2. {{What}} it offers is attention without obligation.<br>3. It is through disagreements {{that}} we learn patience.<br>4. {{What}} we should be asking is why so many people have become lonely.",
      explain: "<b>It is / was + X + that…</b> puts focus on X. <b>What + clause + is / was + X</b> builds suspense and puts X at the end. Compare: <i>Obligation makes friendship meaningful</i> → <i>It is obligation that makes friendship meaningful.</i>" },
    { type: "open", kind: "Grammar practice", section: "Vocabulary & grammar",
      q: "Rewrite these sentences as cleft sentences: (a) “Loneliness worries psychologists most.” (b) “We need more time with real people.”",
      minWords: 12, maxWords: 40,
      model: "(a) It is loneliness that worries psychologists most. / What worries psychologists most is loneliness. (b) What we need is more time with real people.",
      criteria: ["(a) uses It is… that… or What… is…", "(b) uses What… is…", "The meaning does not change."] },
    { type: "open", kind: "Critical thinking", section: "Writing & thinking",
      q: "The author says friction is “part of how friendship works”. Do you agree? Support your view with an example. (80–120 words)",
      minWords: 80, maxWords: 120,
      model: "I largely agree. My closest friendship nearly ended at university after an argument about money, and it was the awkward conversation we had a week later that made us trust each other more. A chatbot would simply have agreed with me, and I would have learned nothing. However, the author may underestimate how much friction some people already face: for someone who has been bullied or rejected, a safe, agreeable voice could be a first step back towards people rather than a replacement for them.",
      criteria: ["You state a clear position.", "You support it with a specific example.", "You acknowledge a limitation or counter-argument.", "80–120 words."] },
    { type: "discuss", kind: "Extended discussion", q: "Discuss in pairs or small groups.",
      items: ["Is there any situation in which an AI companion is clearly better than no companion?", "Should AI companion apps be regulated — for example, by limiting time or requiring reminders that the user is talking to a machine?", "The essay ends by asking why people have become lonely. What are the causes in your country?"],
      tips: "Ask students to identify the essay’s concession (paragraph 2 and paragraph 6) and discuss how it makes the argument stronger." }
  ]
});
