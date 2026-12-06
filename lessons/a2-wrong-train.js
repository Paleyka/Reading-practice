Lesson({
  title: "The Wrong Train",
  level: "A2",
  topic: "Travel",
  genre: "Short fiction",
  grammar: "Past simple (regular and irregular)",
  vocabFocus: "Travel & transport",
  intro: "Sam is late for an important meeting, and he jumps on the first train he sees. A short story about a bad mistake with a good ending.",
  cover: { style: "collage", word: "platform 4" },

  warmup: [
    "Have you ever taken the wrong bus or train? What happened?",
    "Look at the title. What do you think happens in the story?"
  ],
  vocabulary: [
    { word: "platform", def: "the place in a station where you get on and off a train", tr: "платформа", ex: "The train was leaving from platform four." },
    { word: "opposite", def: "on the other side, facing you", tr: "напротив", ex: "He spoke to the woman opposite him." },
    { word: "I’m afraid not", def: "a polite way to say “no”", tr: "боюсь, что нет", ex: "“Does this train go to Millbridge?” “I’m afraid not.”" },
    { word: "explained", forms: ["explain"], def: "told someone why something happened", tr: "объяснил", ex: "He called his boss and explained everything." },
    { word: "tiny", def: "very small", tr: "крошечный", ex: "a tiny village with one café" }
  ],

  paragraphs: [
`It was a grey Monday in October, and Sam was late. He ran into the station with a coffee in one hand and his phone in the other. The train to Millbridge was leaving from platform four. Without stopping to read the sign, he jumped through the doors just before they closed.`,
`Sam found a seat by the window and opened his laptop. He had an important meeting in Millbridge at ten o’clock. After twenty minutes, he looked up. Outside, there were no houses or factories — only green hills and sheep. That was strange. The trip to Millbridge usually went through small towns.`,
`“Excuse me,” he said to the woman opposite him. “Does this train go to Millbridge?” She smiled kindly. “I’m afraid not. This is the train to Kingsport, by the sea. The Millbridge train left from platform five.”`,
`Sam’s face went red. He called his boss and explained everything. To his surprise, she laughed. “Don’t worry,” she said. “We can have the meeting online.” Sam got off at the next station, a tiny village with one café. He joined the meeting from a table by the window, with a cup of tea and a view of the hills.`,
`“You know,” his boss said at the end, “that was your best presentation this year.” Sam smiled. Sometimes, he thought, the wrong train takes you to the right place.`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "Why did Sam get on the wrong train?",
      options: ["He could not see the sign.", "He was in a hurry and did not read the sign.", "The station sent him to the wrong platform.", "He wanted to go to the sea."], answer: "B",
      explain: "Sam “was late” and jumped on “without stopping to read the sign”." },
    { after: 2, kind: "Multiple choice", q: "How did Sam understand that something was wrong?",
      options: ["The train was very slow.", "His laptop stopped working.", "The view outside was different from usual.", "The woman told him at once."], answer: "C",
      explain: "He saw “only green hills and sheep”, but the trip usually went through small towns." },
    { after: 4, kind: "Inference", q: "How did Sam’s boss react to the problem?",
      options: ["She was angry and cancelled the meeting.", "She was calm and found another way.", "She told him to take a taxi.", "She did not answer the phone."], answer: "B",
      explain: "She laughed, said “Don’t worry” and suggested an online meeting." },

    { type: "tfng", kind: "True / False / Not given", q: "Are these sentences true, false or not in the story?",
      items: [["Sam’s meeting was at ten o’clock.", "T"], ["The woman on the train was rude.", "F"], ["The village had two cafés.", "F"], ["Sam’s boss lives in Millbridge.", "NG"], ["Sam had the meeting online.", "T"]],
      explain: "The woman “smiled kindly”, so she was not rude. The village had <i>one</i> café. The story never says where the boss lives." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["platform", "where you get on a train"], ["opposite", "facing you, on the other side"], ["tiny", "very small"], ["explain", "to say why something happened"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "Complete the sentences with past simple verbs from the box.",
      text: "Sam {{ran}} into the station. He {{found}} a seat by the window. He {{called}} his boss. She {{laughed}}.",
      explain: "<b>Ran</b> and <b>found</b> are irregular (run → ran, find → found). <b>Called</b> and <b>laughed</b> are regular: verb + <b>-ed</b>." },
    { kind: "Grammar discovery", section: "Vocabulary & grammar", q: "Which past form is <b>regular</b> (verb + -ed)?",
      options: ["ran", "found", "explained", "went"], answer: "C",
      explain: "explain → explain<b>ed</b>. The others are irregular: run → ran, find → found, go → went." },
    { type: "order", kind: "Reorder", q: "Put the events of the story in order.",
      items: ["Sam ran into the station.", "He jumped on the train to Kingsport.", "He saw hills and sheep outside.", "A woman told him about his mistake.", "He had the meeting in a village café."] },
    { type: "open", kind: "Personal response", q: "Write about a time something went wrong on a journey. What happened? How did it end? (40–60 words)",
      minWords: 40, maxWords: 60,
      model: "Last summer I went to Prague by bus. I fell asleep and missed my stop, so I arrived in a different town. I was worried, but a kind driver helped me. I took the next bus back and arrived three hours late. Now I always set an alarm!",
      criteria: ["You use the past simple (went, missed, took…).", "You say what went wrong and how it ended.", "You use 40–60 words."] },
    { type: "discuss", kind: "Discussion", q: "Talk about these questions.",
      items: ["Do you agree that “the wrong train can take you to the right place”? Why?", "Do you prefer meetings online or in person?", "What do you do when you are late?"],
      tips: "Good moment to practise past simple questions: Did you…? What happened?" }
  ]
});
