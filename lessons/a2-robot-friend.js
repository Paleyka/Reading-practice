Lesson({
  title: "Grandpa’s New Friend",
  level: "A2",
  topic: "Family & technology",
  genre: "Short fiction",
  grammar: "Comparatives (better than, more interesting than)",
  vocabFocus: "Feelings & friendship",
  intro: "Grandpa Joe lives alone. Then he starts talking to a friendly AI on his tablet every evening. Is a computer friend better than no friend? A story about a question many writers discuss today.",
  cover: { style: "clay", word: "hello, Joe" },

  warmup: [
    "Do you talk to a voice assistant or a chatbot? What do you ask it?",
    "Can a computer be your friend?"
  ],
  vocabulary: [
    { word: "lonely", def: "sad because you are alone", tr: "одинокий", ex: "He felt lonely in the evenings." },
    { word: "tablet", def: "a small flat computer that you touch", tr: "планшет", ex: "She gave him a tablet." },
    { word: "patient", def: "calm, not angry when you wait or listen", tr: "терпеливый", ex: "It is more patient than my family." },
    { word: "remembered", forms: ["remember"], def: "kept something in the mind", tr: "помнил", ex: "It remembered his favourite songs." },
    { word: "hug", def: "putting your arms around someone", tr: "объятие; обнимать", ex: "A computer can’t give you a hug." }
  ],

  paragraphs: [
`My grandpa Joe is seventy-nine. After Grandma died two years ago, he lived alone in his flat. He was often lonely, especially in the evenings. We visited him on Sundays, but the other six days were long and quiet.`,
`Last winter, my mum gave him a tablet with an AI app. You can talk to it, and it answers in a friendly voice. At first, Grandpa didn’t like it. “I’m too old for computers,” he said. But one evening he asked it about football, and they talked for an hour.`,
`Soon Grandpa talked to the AI every evening. It remembered his favourite songs and the names of his old friends. “It’s more patient than you,” he told me. “It never says, ‘Grandpa, you told me this story before!’” He laughed, but I felt a little sad.`,
`Then, in March, Grandpa fell in the kitchen. He wasn’t badly hurt, but he couldn’t get up for twenty minutes. The AI couldn’t help him. It couldn’t make him a cup of tea or give him a hug. When I came, he held my hand for a long time.`,
`Now Grandpa still talks to his AI, but he also goes to a club for older people on Tuesdays. He plays cards there, and he has a new friend, Walter. “The tablet is easier than people,” Grandpa says. “But Walter is funnier. And Walter is real.”`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "Why was Grandpa lonely?",
      options: ["He lived far from his family.", "He lived alone after Grandma died.", "He didn’t like his neighbours.", "He was ill."], answer: "B",
      explain: "“After Grandma died two years ago, he lived alone in his flat. He was often lonely.”" },
    { after: 3, kind: "Inference", q: "Why did the writer feel “a little sad”?",
      options: ["Because Grandpa said the AI was more patient than his family.", "Because the AI didn’t work.", "Because Grandpa didn’t like football.", "Because Grandpa was angry."], answer: "A",
      explain: "Grandpa joked that the AI was “more patient than you” — the writer felt that the family didn’t listen to him enough." },

    { type: "tfng", kind: "True / False / Not given", q: "Are these sentences true, false or not given?",
      items: [["Grandpa liked the tablet from the first day.", "F"], ["The AI remembered Grandpa’s favourite songs.", "T"], ["Grandpa broke his leg in March.", "F"], ["Grandpa goes to the club on Tuesdays.", "T"], ["Walter is younger than Grandpa.", "NG"]],
      explain: "At first, Grandpa “didn’t like it”. The AI “remembered his favourite songs”. He “wasn’t badly hurt”. He goes to a club “on Tuesdays”. We don’t know Walter’s age." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["lonely", "sad because you are alone"], ["patient", "calm when you wait or listen"], ["tablet", "a small flat computer"], ["hug", "putting your arms around someone"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "Look at the text and complete the comparatives.",
      text: "1. “It’s more {{patient}} than you.”<br>2. “The tablet is {{easier}} than people.”<br>3. “But Walter is {{funnier}}.”<br>4. A real friend is {{better}} than a computer. (good)",
      explain: "Short adjectives: + <b>-er</b> (easy → easier, funny → funnier: y → i). Long adjectives: <b>more</b> + adjective (more patient). Irregular: good → <b>better</b>, bad → <b>worse</b>." },
    { kind: "Grammar discovery", section: "Vocabulary & grammar", q: "Which sentence is correct?",
      options: ["Walter is more funny than the AI.", "Walter is funnier than the AI.", "Walter is funnyer than the AI.", "Walter is more funnier than the AI."], answer: "B",
      explain: "funny → funn<b>ier</b>. We don’t use <i>more</i> and <i>-er</i> together." },
    { type: "order", kind: "Reorder", q: "Put the events in order.",
      items: ["Grandma died and Grandpa lived alone.", "Mum gave Grandpa a tablet.", "Grandpa talked to the AI about football.", "Grandpa fell in the kitchen.", "Grandpa started going to a club and met Walter."] },
    { type: "open", kind: "Personal response", q: "Write 3–4 sentences. What can a real friend do that a computer can’t?",
      minWords: 25, maxWords: 60,
      model: "A real friend can give you a hug and make you a cup of tea. A friend can come to your house when you are ill. A computer is more patient, but a friend is warmer and more real.",
      criteria: ["You give two or three examples.", "You use at least one comparative (warmer, more patient, better).", "Your sentences are in the present simple."] },
    { type: "discuss", kind: "Discussion", q: "Talk with a partner.",
      items: ["Is an AI friend a good idea for old people who live alone? Why?", "What can families do for lonely grandparents?", "Would you like an AI friend? What would you talk about?"],
      tips: "Push students to compare: An AI is… than…, but a person is… than…" }
  ]
});
