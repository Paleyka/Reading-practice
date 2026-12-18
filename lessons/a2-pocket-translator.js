Lesson({
  title: "The Translator in My Pocket",
  level: "A2",
  topic: "Travel & languages",
  genre: "Personal story",
  grammar: "Past simple; could / couldn’t",
  vocabFocus: "Travel & communication",
  intro: "Kate went to Japan with a translation app instead of a phrasebook. The app was clever — but something was missing. Inspired by an Atlantic article about AI and the future of learning languages.",
  cover: { style: "riso", word: "arigatō" },

  warmup: [
    "Do you use a translation app? When?",
    "Can an app help you make friends in another country?"
  ],
  vocabulary: [
    { word: "translate", forms: ["translated", "translation"], def: "to change words from one language into another", tr: "переводить", ex: "The app translated my words." },
    { word: "screen", def: "the flat glass part of a phone where you see pictures and text", tr: "экран", ex: "She looked at the screen, not at me." },
    { word: "strange", def: "not usual or normal", tr: "странный", ex: "It felt a little strange." },
    { word: "bow", forms: ["bowed"], def: "to move your head and body forward to say hello or thank you", tr: "кланяться", ex: "She smiled and bowed." },
    { word: "proud", def: "happy because you did something well", tr: "гордый", ex: "I felt proud." }
  ],

  paragraphs: [
`Last spring, I went to Japan for two weeks. I couldn’t speak any Japanese, but I wasn’t worried. I had a new translation app on my phone. I spoke English into it, and a second later it said the same words in Japanese.`,
`The app was amazing. In Tokyo, I bought train tickets, ordered noodles and asked for directions. Everybody understood me. In one shop, a woman spoke into my phone too, and the app translated her words into English. We could talk!`,
`But after a few days, it felt a little strange. When I used the app, people looked at my phone, not at me. Our conversations were fast and correct, but they were not very warm. I couldn’t make a joke, and I couldn’t hear the real person behind the words.`,
`In Kyoto, I stayed in a small guest house. The owner, Mrs Sato, was about seventy, and she didn’t like phones. So every evening she taught me three Japanese words. On the first day, I learned “ohayō” (good morning), “oishii” (delicious) and “arigatō” (thank you).`,
`On my last morning, I didn’t take out my phone. I looked at Mrs Sato and said, “Ohayō! Arigatō!” My pronunciation was terrible, and she laughed. Then she smiled and bowed. It was only two words, but I felt proud. The app helped me travel. Those two words helped me meet someone.`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "Why wasn’t Kate worried about the trip?",
      options: ["She spoke good Japanese.", "She had a translation app.", "She travelled with a Japanese friend.", "She had a phrasebook."], answer: "B",
      explain: "“I couldn’t speak any Japanese, but I wasn’t worried. I had a new translation app on my phone.”" },
    { after: 3, kind: "Inference", q: "What was the problem with the app?",
      options: ["It made a lot of mistakes.", "It was very slow.", "Conversations with it didn’t feel warm or personal.", "It didn’t work in Tokyo."], answer: "C",
      explain: "The conversations were “fast and correct, but they were not very warm”, and people looked at the phone, not at Kate." },

    { type: "tfng", kind: "True / False / Not given", q: "Are these sentences true, false or not given?",
      items: [["Kate was in Japan for two weeks.", "T"], ["The app didn’t understand the woman in the shop.", "F"], ["Mrs Sato liked phones very much.", "F"], ["Kate learned three words every evening.", "T"], ["Kate wants to take a Japanese course at home.", "NG"]],
      explain: "“I went to Japan for two weeks.” The app <i>translated her words</i>. Mrs Sato “didn’t like phones”. She “taught me three Japanese words” every evening. We don’t know Kate’s plans for the future." },
    { type: "match", kind: "Vocabulary matching", q: "Match the Japanese words with their meanings.",
      pairs: [["ohayō", "good morning"], ["oishii", "delicious"], ["arigatō", "thank you"]] },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["translate", "change words into another language"], ["screen", "the glass part of a phone"], ["strange", "not normal"], ["proud", "happy because you did something well"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "Complete with <b>could</b> or <b>couldn’t</b>.",
      text: "1. Kate {{couldn’t|couldn't}} speak any Japanese.<br>2. With the app, she {{could}} buy train tickets.<br>3. She {{couldn’t|couldn't}} make a joke with the app.<br>4. In the shop, Kate and the woman {{could}} talk.",
      explain: "<b>could</b> = was able to (past). <b>couldn’t</b> = was not able to. After could / couldn’t, the verb has no -ed: <i>could talk</i>, <i>couldn’t speak</i>." },
    { kind: "Grammar discovery", section: "Vocabulary & grammar", q: "Which past form is <b>irregular</b>?",
      options: ["used", "looked", "taught", "laughed"], answer: "C",
      explain: "teach → <b>taught</b> is irregular. used, looked and laughed are regular (verb + -ed)." },
    { type: "order", kind: "Reorder", q: "Put the events in order.",
      items: ["Kate downloaded a translation app.", "She ordered noodles in Tokyo with the app.", "Conversations with the app started to feel strange.", "Mrs Sato taught her three Japanese words.", "Kate said “Ohayō! Arigatō!” without her phone."] },
    { type: "open", kind: "Personal response", q: "Write 3–4 sentences. Is it better to learn some words of a language before a trip, or to use an app? Why?",
      minWords: 25, maxWords: 60,
      model: "I think it is better to learn some words. People are happy when you try to speak their language. An app is useful for tickets and menus, but you can’t make friends with it.",
      criteria: ["You give your opinion: I think…", "You give one reason with <b>because</b> or <b>but</b>.", "You use one example from the text or from your life."] },
    { type: "discuss", kind: "Discussion", q: "Talk with a partner.",
      items: ["What three words do you need in a new country?", "Did you ever speak a foreign language on holiday? What happened?", "In the future, will people still learn languages at school?"],
      tips: "A good moment to teach the three “survival words” in the students’ target languages." }
  ]
});
