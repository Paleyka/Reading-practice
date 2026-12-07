Lesson({
  title: "The Night the Lights Went Out",
  level: "B1",
  topic: "Family & memories",
  genre: "Personal story",
  grammar: "Past simple, past continuous, used to",
  vocabFocus: "Home & weather",
  intro: "A grandparent remembers a snowy winter night in a mountain village, when the electricity stopped and the whole family sat together by candlelight.",
  cover: { style: "collage", word: "candlelight" },

  warmup: [
    "Have you ever had a power cut at home? What were you doing when it happened?",
    "What did your grandparents use to do in the evenings when they were young?"
  ],
  vocabulary: [
    { word: "knit", def: "to make clothes from wool, using two long needles", tr: "вязать", ex: "My mother used to knit while she listened." },
    { word: "heavily", def: "a lot; very strongly", tr: "сильно (о снеге, дожде)", ex: "It was snowing heavily." },
    { word: "wires", forms: ["wire"], def: "long thin metal lines that carry electricity", tr: "провода", ex: "A tree has fallen on the wires." },
    { word: "stove", def: "a metal box that burns wood to heat a room or cook food", tr: "печь, печка", ex: "the old stove, which used to heat the whole house" },
    { word: "raging", def: "very strong and violent (about weather)", tr: "бушующий", ex: "The storm was still raging." },
    { word: "power cut", def: "a time when the electricity stops working", tr: "отключение электричества", ex: "whenever there is a power cut" },
    { word: "complain", forms: ["complains", "complained"], def: "to say that you are unhappy about something", tr: "жаловаться", ex: "My grandchildren complain that they can’t charge their phones." }
  ],

  paragraphs: [
`When I was a child, I lived with my parents and my little brother in a small village in the mountains. Life there was very different from life today. We didn’t use to have a television, and only one family in the whole village had a telephone. In the evenings, my father used to read the newspaper aloud, and my mother used to knit while she listened.`,
`I remember one winter night especially well. It was snowing heavily, and the wind was blowing hard against the windows. My brother and I were playing cards on the kitchen floor, and my mother was cooking soup. Suddenly, all the lights went out. For a moment, nobody said a word. Then my brother started to cry.`,
`My father lit some candles and put them on the table. While my mother was looking for more blankets, he went outside to check the electricity lines. He came back twenty minutes later, covered in snow. “A tree has fallen on the wires,” he said. “We won’t have electricity until the morning.”`,
`That night, we didn’t go to bed. Instead, we all sat together around the old stove, which used to heat the whole house. My father told us stories about his own childhood, when people used to travel to the next town by horse and cart. My mother taught us a song that her grandmother used to sing. Outside, the storm was still raging, but inside we felt warm and safe.`,
`When I woke up the next morning, the sun was shining and the lights were working again. Life went back to normal very quickly. But I have never forgotten that night. Today, whenever there is a power cut, my grandchildren complain that they can’t charge their phones. I just smile, light a candle and start telling a story.`
  ],

  questions: [
    /* ---------- Вопросы по содержанию ---------- */
    { section: "Check your understanding", kind: "Factual information", ref: 1,
      q: "Where did the writer live as a child?",
      options: ["in a big city", "in a house by the sea", "in a small village in the mountains", "on a farm abroad"], answer: "C",
      explain: "“I lived with my parents and my little brother in a small village in the mountains.”" },

    { section: "Check your understanding", kind: "Factual information", ref: 2,
      q: "What were the children doing when the lights went out?",
      options: ["They were cooking soup.", "They were playing cards on the kitchen floor.", "They were reading the newspaper.", "They were sleeping."], answer: "B",
      explain: "“My brother and I were playing cards on the kitchen floor.” It was the mother who was cooking soup." },

    { section: "Check your understanding", kind: "Factual information", ref: 3,
      q: "Why did the electricity stop?",
      options: ["The family forgot to pay the bill.", "A tree fell on the electricity wires.", "The father switched it off.", "The whole village turned off the lights for the storm."], answer: "B",
      explain: "The father said: “A tree has fallen on the wires.”" },

    { section: "Check your understanding", type: "tfng", kind: "True / False / Not given",
      q: "Are these sentences true, false or not given in the text?",
      items: [
        ["Every family in the village had a telephone.", "F"],
        ["The writer’s brother was upset when the lights went out.", "T"],
        ["The father was outside for about twenty minutes.", "T"],
        ["The family went to bed early that night.", "F"],
        ["The mother’s grandmother was a famous singer.", "NG"]
      ],
      explain: "Only <i>one</i> family had a telephone. The brother “started to cry”, so he was upset. The father “came back twenty minutes later”. They “didn’t go to bed”. The text says the grandmother used to sing a song, but not that she was famous." },

    { section: "Check your understanding", kind: "Inference", ref: 5,
      q: "How does the writer feel about that night today?",
      options: ["They are still afraid of storms.", "They remember it as a warm and special memory.", "They think it was boring.", "They are angry that the electricity often stops."], answer: "B",
      explain: "“I have never forgotten that night,” and today the writer smiles, lights a candle and tells a story — it is a happy memory." },

    { section: "Check your understanding", type: "order", kind: "Reorder",
      q: "Put the events of that night in the correct order. Use the arrows.",
      items: [
        "The children were playing cards and the snow was falling.",
        "All the lights went out.",
        "The father lit some candles.",
        "The father went outside to check the electricity lines.",
        "The family sat around the stove and told stories.",
        "In the morning, the sun was shining and the lights were working."
      ] },

    /* ---------- Грамматика ---------- */
    { section: "Grammar: talking about the past", kind: "Grammar discovery",
      q: "Look at this sentence from the text:",
      quote: "My brother and I <b>were playing</b> cards on the kitchen floor… Suddenly, all the lights <b>went out</b>.",
      options: [
        "Both actions were short and happened at the same moment.",
        "“Were playing” is a longer background action; “went out” is a short action that interrupted it.",
        "“Went out” is a longer action; “were playing” interrupted it.",
        "Both actions were habits in the past."
      ], answer: "B",
      explain: "<b>Past continuous</b> (was/were + -ing) describes the background — what was happening. <b>Past simple</b> describes the short event that interrupts it. Words like <i>when</i>, <i>while</i> and <i>suddenly</i> often show this." },

    { section: "Grammar: talking about the past", type: "gap", kind: "Past simple or past continuous?",
      q: "Put the verbs in brackets into the <b>past simple</b> or the <b>past continuous</b>.",
      text: "1. While my mother {{was looking}} (look) for blankets, my father {{went}} (go) outside.<br>2. When he {{came}} (come) back, it {{was snowing}} (snow) heavily.<br>3. We {{were sitting}} (sit) by the stove when my father {{started}} (start) a story.<br>4. I {{woke}} (wake) up and the sun {{was shining}} (shine).",
      explain: "Background, longer actions → <b>was/were + -ing</b>: was looking, was snowing, were sitting, was shining.<br>Short, complete events → <b>past simple</b>: went, came, started, woke." },

    { section: "Grammar: talking about the past", type: "gap", kind: "used to", bank: true,
      q: "Complete the sentences with words from the box.",
      text: "1. In the evenings, my father {{used to}} read the newspaper aloud.<br>2. We {{didn’t use to|didn't use to|did not use to}} have a television.<br>3. {{Did}} your grandparents {{use to}} travel by horse and cart?",
      explain: "<b>used to + verb</b> = a habit or situation in the past that is not true now.<br>In negatives and questions, <b>did</b> already shows the past, so we write <b>use to</b> (no -d): <i>didn’t use to</i>, <i>Did you use to…?</i>" },

    /* ---------- Бонус ---------- */
    { type: "discuss", kind: "Your turn", section: "Talk about it",
      q: "Talk with a partner, or write a few sentences.",
      items: [
        "What did you use to do in the evenings when you were a child?",
        "Tell a story: what were you doing when something unexpected happened?",
        "Is life better with or without so much technology? Why?"
      ],
      tips: "Ask for at least one sentence with each structure: used to, past continuous, past simple." }
  ]
});
