Lesson({
  title: "An Island for Half the Day",
  level: "B2",
  topic: "Travel & places",
  genre: "Travel feature",
  grammar: "Passive voice",
  vocabFocus: "Geography & landscape",
  intro: "Mont-Saint-Michel is an island at high tide and a hill on the sand at low tide. This feature explains why, and how France almost lost the view that made it famous.",
  cover: { style: "riso", word: "tides" },
  warmup: [
    "Look at the title. How can a place be an island for only half the day?",
    "Have you visited a famous sight that was crowded? Did it change how you felt about it?"
  ],
  vocabulary: [
    { word: "tidal", def: "connected with the regular rise and fall of the sea", tr: "приливный", ex: "the largest tidal ranges in Europe" },
    { word: "retreats", def: "moves back or away", tr: "отступает", ex: "the sea retreats many kilometers" },
    { word: "quicksand", def: "wet sand that you can sink into", tr: "зыбучий песок", ex: "trapped in patches of quicksand" },
    { word: "sieges", def: "attacks in which an army surrounds a place", tr: "осады", ex: "it withstood repeated English sieges" },
    { word: "causeway", def: "a raised road across water or wet land", tr: "дамба, насыпная дорога", ex: "a raised road, or causeway" },
    { word: "silt", def: "fine sand and mud carried by water", tr: "ил", ex: "sand and silt steadily accumulated" }
  ],

  paragraphs: [
`Rising from the sands of a wide bay on the coast of Normandy, Mont-Saint-Michel is one of the most recognizable sights in France. The rocky island, crowned by a medieval abbey whose spire seems to pierce the clouds, attracts millions of visitors a year — a remarkable number for a place with only a few dozen permanent residents. Yet much of its fame comes not from the buildings themselves but from their setting: depending on the hour, the mount may stand in the middle of open water or rise from a seemingly endless plain of wet sand.`,
`The reason is the tide. The bay experiences some of the largest tidal ranges in continental Europe; during the highest tides, the difference between low and high water can exceed thirteen meters. Because the seabed is extremely flat, the sea retreats many kilometers at low tide and returns with surprising speed. Nineteenth-century writers claimed the water advanced “as fast as a galloping horse,” an exaggeration, but one that reflects a real danger. [[A]] Travelers who crossed the sands on foot could be caught by the rising water or trapped in patches of quicksand. [[B]] For centuries, pilgrims therefore relied on local guides who knew the safe routes. [[C]] Guided walks across the bay remain popular today. [[D]]`,
`According to tradition, the first sanctuary was built in 708 by Aubert, bishop of the nearby town of Avranches, after the archangel Michael appeared to him in a series of dreams. In the following centuries, Benedictine monks settled on the rock, and builders gradually stacked churches, halls, and cloisters on its steep slopes, creating a structure that seems to grow out of the stone. The mount’s natural defenses also gave it military value: during the Hundred Years’ War it withstood repeated English sieges. After the French Revolution, however, the monks were expelled and the abbey was turned into a prison, a role it kept until 1863. Only later in the nineteenth century, as writers and artists celebrated its beauty, was it restored and protected as a national monument.`,
`Ironically, an effort to make the mount easier to reach nearly destroyed the scenery that made it famous. In 1879 engineers built a raised road, or causeway, connecting the island to the mainland. The road blocked the natural flow of water, and over the following century sand and silt steadily <mark>accumulated</mark> around the island; experts warned that it might one day be permanently surrounded by meadows. To reverse this trend, the French government launched a major restoration project. A new dam on the nearby Couesnon River now releases water to flush sediment away, and in 2014 the old causeway was replaced by a light bridge on pillars that allows the tides to pass beneath it. Cars were banished to parking lots on the mainland, and visitors now arrive by shuttle bus or on foot, approaching the mount much as pilgrims once did.`
  ],

  questions: [
    { after: 1, kind: "Factual information",
      q: "According to paragraph 1, what is a major source of Mont-Saint-Michel’s fame?",
      options: ["The large number of people who live on the island", "The way its appearance changes with the movement of the sea", "The height of its abbey compared with other French churches", "Its position in the center of a large city"],
      answer: "B",
      explain: "Much of its fame comes “from their setting: depending on the hour, the mount may stand in the middle of open water or rise from… sand.”" },

    { after: 2, type: "insert", kind: "Insert text",
      q: "Look at the four squares <b>[A] [B] [C] [D]</b> in paragraph 2. Where would the following sentence best fit? Click a square in the paragraph or choose below.",
      sentence: "Many never reached the island at all.",
      answer: "B",
      explain: "“Many” needs something to refer to: the travelers who were “caught by the rising water or trapped” in the sentence just before square B. The word “therefore” in the next sentence then follows naturally." },

    { after: 3, kind: "Negative factual information",
      q: "Paragraph 3 mentions all of the following as roles the mount has played <b>EXCEPT</b>:",
      options: ["a religious site", "a military stronghold", "a prison", "a royal residence"],
      answer: "D",
      explain: "The sanctuary and monks (A), the English sieges (B) and the prison until 1863 (C) are all mentioned. Nothing says kings lived there." },

    { after: 4, type: "input", kind: "Vocabulary · type the word",
      q: "Find and type <b>one word</b> from paragraph 4 that means “forced to leave a place; sent away.”",
      placeholder: "one word",
      answer: ["banished"],
      explain: "“Cars were <b>banished</b> to parking lots on the mainland” — they are no longer allowed near the island." },

    { ref: 4, kind: "Vocabulary",
      q: "The word <mark>accumulated</mark> in paragraph 4 is closest in meaning to",
      options: ["built up", "washed away", "dried out", "spread thin"],
      answer: "A",
      explain: "Sand and silt “steadily accumulated” so that the island might be “surrounded by meadows” — it gathered and built up." },

    { ref: 4, kind: "Inference",
      q: "What can be inferred from paragraph 4 about the engineers who built the causeway in 1879?",
      options: ["They wanted to turn the bay into farmland.", "They did not foresee the effect the road would have on the bay.", "They were the same people who later built the dam.", "They designed the road to let the tides pass beneath it."],
      answer: "B",
      explain: "The author calls it ironic that “an effort to make the mount easier to reach nearly destroyed the scenery” — the damage was an unintended result." },

    { ref: 2, kind: "Rhetorical purpose",
      q: "Why does the author quote the claim that the water advanced “as fast as a galloping horse”?",
      options: ["To prove that the tide is the fastest in the world", "To show how strongly people feared the tide, even if the claim was exaggerated", "To describe how pilgrims traveled to the island on horseback", "To criticize nineteenth-century writers for inaccurate reporting"],
      answer: "B",
      explain: "The author calls it “an exaggeration, but one that reflects a real danger” — the quotation shows the fear, not a scientific fact." },

    { type: "multi", pick: 2, kind: "Factual information · choose two",
      q: "According to the passage, which <b>TWO</b> measures helped protect the island character of Mont-Saint-Michel? Choose two.",
      options: ["A dam that releases river water to flush away sediment", "A bridge on pillars that lets the tides flow beneath it", "Higher walls built around the abbey", "A ban on guided walks across the bay", "Ships that dredge sand from the bay every year"],
      answer: ["A", "B"],
      explain: "Paragraph 4 names the dam on the Couesnon River and the 2014 bridge. Walls, a ban on walks and dredging ships are not mentioned." },
    { type: "tfng", kind: "True / False / Not given",
      q: "Are these statements true, false or not given in the passage?",
      items: [["At high tide, the difference between low and high water is always thirteen meters.", "F"], ["Pilgrims used local guides to cross the bay.", "T"], ["The abbey was used as a prison for over a century.", "NG"], ["The 1879 road caused sand and silt to build up around the island.", "T"], ["Visitors may now drive their cars onto the island.", "F"]],
      explain: "The range <i>can exceed</i> thirteen meters during the highest tides — not always. The text gives the end date of the prison (1863) but not when it began. Cars are “banished” to the mainland." },
    { type: "discuss", kind: "Discussion",
      q: "Talk about these questions.",
      items: ["Was it right to remove the old road, even though it made the island easier to reach?", "Would you join a guided walk across the bay? Why or why not?", "Which place in your country changes a lot depending on the time or season?"],
      tips: "Good for practising the passive: was built, was replaced, is visited by…" }

  ]
});
