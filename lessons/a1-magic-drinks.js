Lesson({
  title: "The Magic Drinks Shop",
  level: "A1",
  topic: "Food & shopping",
  genre: "Short story",
  grammar: "There is / there are",
  vocabFocus: "Drinks & adjectives",
  intro: "A new shop opens in Ben’s street. The drinks are colourful, expensive and… magic? A light story about a big trend: drinks that promise to make you happy, calm or clever.",
  cover: { style: "collage", word: "magic drinks" },

  warmup: [
    "What do you usually drink in the morning?",
    "Do you believe that a drink can make you clever or happy?"
  ],
  vocabulary: [
    { word: "bottles", forms: ["bottle"], def: "glass or plastic things for drinks", tr: "бутылки", ex: "There are a lot of bottles." },
    { word: "colourful", def: "with many bright colours", tr: "яркий, разноцветный", ex: "The bottles are very colourful." },
    { word: "calm", def: "quiet and relaxed, not angry or nervous", tr: "спокойный", ex: "The blue drink makes you calm." },
    { word: "expensive", def: "it costs a lot of money", tr: "дорогой", ex: "They are very expensive." },
    { word: "tired", def: "you want to sleep or rest", tr: "уставший", ex: "I am tired after work." }
  ],

  paragraphs: [
`My name is Ben. There is a new shop in my street. It is small and white, and its name is “Happy You”. In the window, there are a lot of bottles. The bottles are very colourful: blue, pink, green and orange.`,
`I go in. There is a young woman behind the table. “Hello!” she says. “These are magic drinks. The blue drink makes you calm. The pink drink makes you happy. The green drink makes you clever.”`,
`I look at the prices. One bottle is nine pounds! That is very expensive. A coffee in the café near my house is only three pounds.`,
`I am tired after work, so I buy the pink drink. It tastes like strawberries and sugar. I wait. Am I happy now? I don’t know. I am not sad, but I am not very happy. I am a man with a pink drink.`,
`At home, my wife Anna laughs. “A happy drink? Come for a walk with me and the dog. That is free, and it makes you happy.” We go to the park. And she is right.`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "What is in the shop window?",
      options: ["cakes", "a lot of colourful bottles", "flowers", "books"], answer: "B",
      explain: "“In the window, there are a lot of bottles.”" },
    { after: 2, kind: "Multiple choice", q: "What does the green drink do — the woman says?",
      options: ["It makes you calm.", "It makes you happy.", "It makes you clever.", "It makes you tired."], answer: "C",
      explain: "“The green drink makes you clever.” Blue = calm, pink = happy." },

    { type: "tfng", kind: "True / False / Not given", q: "Read the sentences. Are they true, false or not in the text?",
      items: [["The shop is big.", "F"], ["One bottle costs nine pounds.", "T"], ["Ben buys the blue drink.", "F"], ["The pink drink tastes of strawberries.", "T"], ["The dog’s name is Max.", "NG"]],
      explain: "The shop is <i>small</i>. “One bottle is nine pounds!” He buys the <i>pink</i> drink. It “tastes like strawberries and sugar”. We don’t know the dog’s name." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their opposites.",
      pairs: [["expensive", "cheap"], ["happy", "sad"], ["small", "big"], ["tired", "full of energy"], ["calm", "nervous"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "Complete the sentences with <b>There is</b> or <b>There are</b>.",
      text: "1. {{There is}} a new shop in my street.<br>2. {{There are}} a lot of bottles in the window.<br>3. {{There is}} a young woman behind the table.<br>4. {{There are}} four colours: blue, pink, green and orange.",
      explain: "<b>There is</b> + one thing (a shop, a woman). <b>There are</b> + many things (bottles, colours)." },
    { type: "input", kind: "Vocabulary", section: "Vocabulary & grammar",
      q: "A coffee is three pounds. A magic drink is nine pounds. The magic drink is very … (one word)",
      answer: ["expensive"], placeholder: "one word",
      explain: "Nine pounds is a lot of money — it is <b>expensive</b>." },
    { type: "order", kind: "Reorder", q: "Put the story in the right order. Use the arrows.",
      items: ["Ben sees the new shop.", "The woman tells him about the magic drinks.", "Ben buys the pink drink.", "Anna laughs at home.", "Ben and Anna go to the park."] },
    { type: "open", kind: "Personal response", q: "What makes YOU happy? Write 2–3 sentences.",
      minWords: 15, maxWords: 40,
      model: "A walk in the park makes me happy. There is a big park near my house. I go there with my sister.",
      criteria: ["You name one thing that makes you happy.", "You use <b>there is</b> or <b>there are</b> once.", "You use the present simple."] },
    { type: "discuss", kind: "Discussion", q: "Talk with a partner or think about these questions.",
      items: ["Would you buy a “magic drink”? Why or why not?", "What is your favourite drink?", "Is Anna right? What free things make people happy?"],
      tips: "Revise colours and prices. Pre-teach: It costs…, It’s too expensive, It makes me…" }
  ]
});
