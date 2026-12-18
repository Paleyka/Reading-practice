Lesson({
  title: "Where Is Mia?",
  level: "A1",
  topic: "Family & technology",
  genre: "Personal story",
  grammar: "Present simple questions (Where…? What…? Does…?)",
  vocabFocus: "Phones & places in town",
  intro: "Mia is eleven. Her mum can see her on a map on her phone — all day, every day. Is that a good thing? Based on a big topic in The Atlantic this winter: children who are always “on the map”.",
  cover: { style: "clay", word: "on the map" },

  warmup: [
    "Do you have a phone? Who can see where you are?",
    "How do you go to school: alone, with friends or with your parents?"
  ],
  vocabulary: [
    { word: "app", def: "a small program on a phone", tr: "приложение", ex: "There is an app on her phone." },
    { word: "map", def: "a picture of a town or a country with streets and places", tr: "карта", ex: "Mum can see Mia on a map." },
    { word: "dot", def: "a very small round mark", tr: "точка", ex: "Mia is a little blue dot." },
    { word: "worried", def: "not calm; afraid that something bad can happen", tr: "обеспокоенный, встревоженный", ex: "Mum is not worried." },
    { word: "alone", def: "without other people", tr: "один, одна (без других)", ex: "Can I go alone?" }
  ],

  paragraphs: [
`My name is Mia. I am eleven years old, and I live in a big city with my mum and my dog, Pepper. I have a small phone. There is an app on it, and the app shows my mum where I am.`,
`Every morning, I walk to school with my friend Leo. Mum is at work, but she can see me on a map on her phone. I am a little blue dot. The dot goes along Green Street, past the park and into the school.`,
`After school, I go to the library or to the park. Mum looks at the map. “Where are you, Mia?” she writes. “In the park with Leo,” I answer. Then Mum is happy, and she is not worried.`,
`Sometimes I don’t like the app. My grandma says, “When I was eleven, nobody knew where I was all day!” She played in the street with her friends and came home for dinner.`,
`Last week I asked Mum, “Can I go to the shop alone, without the app?” Mum thought for a long time. Then she said, “OK. Ten minutes. Then come home.” It was only ten minutes, but I felt very big.`
  ],

  questions: [
    { after: 1, kind: "Multiple choice", q: "What does the app on Mia’s phone do?",
      options: ["It plays music.", "It shows Mum where Mia is.", "It helps Mia with homework.", "It takes photos."], answer: "B",
      explain: "“There is an app on it, and the app shows my mum where I am.”" },
    { after: 2, kind: "Multiple choice", q: "Who does Mia walk to school with?",
      options: ["her mum", "her grandma", "her friend Leo", "her dog"], answer: "C",
      explain: "“Every morning, I walk to school with my friend Leo.” Mum is at work." },

    { type: "tfng", kind: "True / False / Not given", q: "Read the sentences. Are they true, false or not in the text?",
      items: [["Mia lives in a small village.", "F"], ["Mum works in the morning.", "T"], ["Leo has a phone too.", "NG"], ["Grandma played in the street when she was a child.", "T"], ["Mum says “no” to the shop.", "F"]],
      explain: "Mia lives in a <i>big city</i>. “Mum is at work” in the morning. The text says nothing about Leo’s phone. Grandma “played in the street with her friends”. Mum says “OK. Ten minutes.”" },
    { type: "match", kind: "Vocabulary matching", q: "Match the words with their meanings.",
      pairs: [["app", "a small program on a phone"], ["map", "a picture of streets and places"], ["dot", "a very small round mark"], ["alone", "without other people"], ["worried", "afraid that something bad can happen"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "Complete the questions with words from the box.",
      text: "1. {{Where}} are you, Mia? — In the park.<br>2. {{What}} is your dog’s name? — Pepper.<br>3. {{Does}} Mia walk to school? — Yes, she does.<br>4. {{Who}} does Mia walk with? — With Leo.",
      explain: "<b>Where</b> → a place. <b>What</b> → a thing or a name. <b>Who</b> → a person. With he/she/it we make questions with <b>Does</b>: <i>Does Mia walk…?</i> (not <i>Does Mia walks</i>)." },
    { kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "Which question is correct?",
      options: ["Does Mia lives in a city?", "Does Mia live in a city?", "Do Mia live in a city?", "Mia does live in a city?"], answer: "B",
      explain: "<b>Does</b> + he/she/it + verb <b>without -s</b>: <i>Does Mia live…?</i>" },
    { type: "order", kind: "Reorder", q: "Put Mia’s day in the right order. Use the arrows.",
      items: ["Mia walks to school with Leo.", "Mia goes to the park after school.", "Mum writes “Where are you?”", "Mia answers: “In the park with Leo.”"] },
    { type: "open", kind: "Personal response", q: "Write 2–3 sentences. Do you like the app on Mia’s phone? Why or why not?",
      minWords: 15, maxWords: 40,
      model: "I don’t like the app. I want to go to the park alone. But my mum is happy with the app.",
      criteria: ["You say <b>yes</b> or <b>no</b>.", "You give a reason with <b>because</b> or <b>but</b>.", "You use the present simple: I like, she is, I want."] },
    { type: "discuss", kind: "Discussion", q: "Talk with a partner or think about these questions.",
      items: ["At what age can children go to the shop alone?", "Is the app good for Mum? Is it good for Mia?", "What did your grandparents do after school when they were children?"],
      tips: "Keep it simple: I think…, because…, but… Write useful words on the board: app, map, alone, worried, safe." }
  ]
});
