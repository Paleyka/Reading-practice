Lesson({
  title: "Why Learn a Language If Your Phone Can Speak?",
  level: "B1",
  topic: "Education & languages",
  genre: "Opinion article",
  grammar: "First conditional (If + present, will)",
  vocabFocus: "Learning & communication",
  intro: "AI translation is fast, cheap and surprisingly good. So why spend years on grammar and vocabulary? A language teacher answers. Adapted from a debate started by an Atlantic article about the decline of foreign-language education.",
  cover: { style: "collage", word: "hola · привет · hi" },

  warmup: [
    "Why are you learning English? Write down three reasons.",
    "Will people still learn foreign languages in twenty years? Why or why not?"
  ],
  vocabulary: [
    { word: "fluent", def: "able to speak a language easily and well", tr: "свободно владеющий (языком)", ex: "to become fluent in Spanish" },
    { word: "enrolment", def: "the number of people who join a course", tr: "набор, число записавшихся", ex: "University enrolment in language courses has fallen." },
    { word: "fallen", forms: ["fall", "fell"], def: "become lower or smaller", tr: "упасть, снизиться", ex: "the number has fallen by almost a third" },
    { word: "effort", def: "hard work that you put into something", tr: "усилие", ex: "It takes years of effort." },
    { word: "point of view", def: "a way of thinking about something", tr: "точка зрения", ex: "you see the world from a new point of view" },
    { word: "connection", def: "a relationship between people", tr: "связь, контакт", ex: "a real human connection" }
  ],

  paragraphs: [
`Last week, one of my students asked me a difficult question. “Why should I study French for five years,” she said, “if my phone can already speak French for me?” It was a fair question. Today, you can point your phone at a menu in Paris and read it in English. You can speak into an app and hear your words in Japanese a second later. Some new earphones even translate a conversation while it is happening.`,
`Many people have come to the same conclusion as my student. In the United States, enrolment in university language courses fell by almost a third between 2009 and 2021, and similar drops have been reported in Australia, South Korea and New Zealand. Some schools and universities have closed their language departments completely. If this continues, foreign languages will become a hobby for a few people, like Latin or calligraphy.`,
`I understand why. Becoming fluent takes years of effort, and AI is getting better every month. If you only need to buy a train ticket or read an email, an app will probably be enough. I use translation apps myself, and I think they are wonderful.`,
`But learning a language is not just about exchanging information. When you learn Spanish, you don’t only learn new words for things you already know. You discover that other people divide the world in different ways — that some languages have two words for “you”, or no word for “privacy”, or ten ways to say “sorry”. Researchers who study language learning often compare it to learning a new way to think. If you learn a new language, you will see your own language and culture from a new point of view.`,
`There is also the question of connection. If you talk to someone through an app, you will understand their words. But you will probably miss their jokes, their tone of voice and the small mistakes that make people laugh together. When you speak someone’s language — even badly — you show them respect. People notice the effort, and they open up.`,
`So my answer to my student was this: if you learn French only to order a croissant, the app will win. But if you want to understand French people, you will need more than a phone. She is still in my class. I think that is a good sign.`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "What was the student’s question about?",
      options: ["Why her phone didn’t work in France", "Why she should study a language when apps can translate", "How to choose a good translation app", "Why French is difficult"], answer: "B",
      explain: "“Why should I study French for five years, if my phone can already speak French for me?”" },
    { after: 2, kind: "Factual information", q: "What happened to university language enrolment in the US between 2009 and 2021?",
      options: ["It doubled.", "It fell by almost a third.", "It stayed the same.", "It fell by ten percent."], answer: "B",
      explain: "“Enrolment in university language courses fell by almost a third between 2009 and 2021.”" },
    { after: 4, kind: "Main idea", q: "What is the main idea of paragraph 4?",
      options: ["Spanish is easier than other languages.", "Apps make many mistakes with grammar.", "Learning a language changes the way you think and see the world.", "Every language has a word for “privacy”."], answer: "C",
      explain: "The writer says that learning a language is like “learning a new way to think” and lets you see your own culture “from a new point of view”." },

    { type: "tfng", kind: "Yes / No / Not given", section: "Check your understanding", labels: ["Yes", "No", "Not given"],
      q: "Do these statements agree with the writer’s opinion?",
      items: [["Translation apps are useless.", "No"], ["For simple tasks, an app is probably enough.", "Yes"], ["Speaking someone’s language badly can still show respect.", "Yes"], ["Schools should make French compulsory.", "NG"], ["Language learning is only about exchanging information.", "No"]],
      explain: "The writer thinks apps are “wonderful” and enough for simple tasks. Paragraph 5: speaking “even badly” shows respect. Nothing about compulsory French. Paragraph 4 begins: “learning a language is <i>not just</i> about exchanging information.”" },
    { type: "multi", pick: 2, points: 2, kind: "Multiple answer", section: "Check your understanding",
      q: "According to paragraph 5, what can you miss if you talk through an app? Choose <b>TWO</b>.",
      options: ["the meaning of the words", "jokes", "the person’s name", "tone of voice", "the time of the meeting"], answer: ["B", "D"],
      explain: "“You will understand their words. But you will probably miss their jokes, their tone of voice and the small mistakes…”" },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["fluent", "able to speak easily and well"], ["effort", "hard work"], ["enrolment", "the number of people who join a course"], ["connection", "a relationship between people"], ["point of view", "a way of thinking about something"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "Look at the first conditional sentences from the text and complete them.",
      text: "1. If this {{continues}}, foreign languages {{will}} become a hobby.<br>2. If you only need to buy a ticket, an app {{will}} probably be enough.<br>3. If you {{learn}} a new language, you will see your culture in a new way.<br>4. If you talk through an app, you {{will}} miss their jokes.",
      explain: "First conditional: <b>If + present simple, will + verb</b>. It describes a real or likely result in the future. We never use <i>will</i> after <i>if</i>: <i>If this continues</i> (not <i>If this will continue</i>)." },
    { kind: "Grammar discovery", section: "Vocabulary & grammar", q: "Which sentence is correct?",
      options: ["If you will practise every day, you will improve.", "If you practise every day, you improve will.", "If you practise every day, you will improve.", "If you practised every day, you will improve."], answer: "C",
      explain: "<b>If + present</b> (practise), <b>will + verb</b> (will improve)." },
    { type: "open", kind: "Summary writing", section: "Writing", q: "Summarise the writer’s answer to the student in 40–60 words.",
      minWords: 40, maxWords: 60,
      model: "The writer agrees that translation apps are very useful for simple tasks like reading menus or buying tickets. However, learning a language helps you think in new ways and understand another culture. It also creates real connections, because people notice your effort. So if you want to understand people, not just words, you still need to learn.",
      criteria: ["You mention that apps are useful for simple things.", "You give at least two reasons for learning languages.", "You use your own words.", "40–60 words."] },
    { type: "discuss", kind: "Discussion", section: "Talk about it", q: "Talk with a partner.",
      items: ["Do you agree with the writer? Would you continue learning English if you had a perfect translator?", "Think of a word in your language that is difficult to translate. What does it show about your culture?", "Finish the sentence in three ways: “If schools stop teaching languages, …”"],
      tips: "Question 3 practises the first conditional. Students can build a chain: each result becomes the next condition." }
  ]
});
