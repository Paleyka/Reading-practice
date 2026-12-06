Lesson({
  title: "Saturday at the Market",
  level: "A1",
  topic: "Food & shopping",
  genre: "Personal story",
  grammar: "Present simple (he/she + -s)",
  vocabFocus: "Food & places in town",
  intro: "Lena tells us about her favourite morning of the week. A short, easy text with lots of everyday words.",
  cover: { style: "clay", word: "the market" },

  warmup: [
    "Is there a market in your town? What can you buy there?",
    "Who do you like to spend Saturdays with?"
  ],
  vocabulary: [
    { word: "stall", forms: ["stalls"], def: "a small table or shop in a market", tr: "прилавок, лоток", ex: "There are many stalls with fruit." },
    { word: "busy", def: "with a lot of people", tr: "оживлённый, многолюдный", ex: "The market is always busy." },
    { word: "noisy", def: "loud, with a lot of sound", tr: "шумный", ex: "It is busy and noisy." },
    { word: "smells", def: "has a smell (good or bad)", tr: "пахнет", ex: "The bread smells wonderful." },
    { word: "neighbours", forms: ["neighbour"], def: "people who live near you", tr: "соседи", ex: "We see our friends and neighbours." }
  ],

  paragraphs: [
`My name is Lena. I live in a small town near the sea. Every Saturday morning, I go to the market with my grandfather, Tom. He is seventy-two, but he walks very fast!`,
`The market is in the old square. There are many stalls with fruit, vegetables, bread and cheese. It is always busy and noisy. People talk, laugh and shout prices.`,
`First, we buy bread from Mrs Diaz. Her bread is warm and it smells wonderful. Then we go to the fruit stall. Grandad likes green apples, and I like strawberries.`,
`At eleven o’clock, we stop at a small café. Grandad drinks a black coffee, and I have a hot chocolate. We sit outside and watch the people. Sometimes we see our friends and neighbours.`,
`I love Saturdays with my grandad. The market is not big, but for me it is the best place in town.`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "Who does Lena go to the market with?",
      options: ["her mother", "her grandfather", "her friend", "her neighbour"], answer: "B",
      explain: "“I go to the market with my grandfather, Tom.”" },
    { after: 3, kind: "Multiple choice", q: "What fruit does Lena like?",
      options: ["green apples", "strawberries", "bananas", "oranges"], answer: "B",
      explain: "“Grandad likes green apples, and I like strawberries.” Green apples are for Grandad." },

    { type: "tfng", kind: "True / False / Not given", q: "Read the sentences. Are they true, false or not in the text?",
      items: [["The market is in the old square.", "T"], ["The market is quiet.", "F"], ["Mrs Diaz sells cheese.", "NG"], ["Grandad drinks hot chocolate.", "F"], ["Lena and Grandad sit outside at the café.", "T"]],
      explain: "The market is “busy and noisy”, so it is not quiet. Mrs Diaz sells bread — the text does not say anything about cheese from her. Lena drinks the hot chocolate, not Grandad." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["stall", "a small shop or table in a market"], ["noisy", "with a lot of sound"], ["busy", "with a lot of people"], ["neighbour", "a person who lives near you"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "Look at the verbs after <b>he</b> and <b>she</b>. Complete the sentences with words from the box.",
      text: "Lena {{lives}} near the sea. Grandad {{walks}} very fast. He {{drinks}} black coffee. Lena {{likes}} strawberries.",
      explain: "After he, she and it, the verb ends in <b>-s</b>: he walks, she likes, it smells." },
    { type: "input", kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "What letter do we add to the verb after <b>he</b>, <b>she</b> or <b>it</b>? Type it.",
      answer: ["s", "-s", "the letter s"], placeholder: "one letter",
      explain: "We add <b>s</b>: I like → she like<b>s</b>." },
    { type: "order", kind: "Reorder", q: "Put Lena’s Saturday in the right order. Use the arrows.",
      items: ["They go to the market.", "They buy bread from Mrs Diaz.", "They go to the fruit stall.", "They stop at a café.", "They watch the people."] },
    { type: "open", kind: "Personal response", q: "Write 2–3 sentences about your favourite place in your town.",
      minWords: 15, maxWords: 40,
      model: "My favourite place is the park near my house. I go there on Sundays with my dog. It is green and quiet.",
      criteria: ["You say <b>where</b> the place is.", "You say <b>when</b> you go there or <b>who</b> you go with.", "You use the present simple: I go, it is, we walk."] },
    { type: "discuss", kind: "Discussion", q: "Talk with a partner or think about these questions.",
      items: ["Do you like markets or supermarkets? Why?", "What do you usually do on Saturdays?", "Who is a special person in your family? What do you do together?"],
      tips: "Encourage full sentences in the present simple. Collect useful words on the board (market, stall, buy, sell)." }
  ]
});
