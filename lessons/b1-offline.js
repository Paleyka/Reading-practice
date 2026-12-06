Lesson({
  title: "Thirty Days Offline",
  level: "B1",
  topic: "Technology & social media",
  genre: "Journal entries",
  grammar: "Present perfect vs past simple",
  vocabFocus: "Habits & technology",
  intro: "One person deletes every social media app for a month and keeps a diary. Funny, honest and surprisingly useful.",
  cover: { style: "riso", word: "offline" },

  warmup: [
    "How many hours a day do you think you spend on your phone?",
    "Could you live without social media for a month? What would be the hardest part?"
  ],
  vocabulary: [
    { word: "break", def: "a short rest from something", tr: "перерыв, передышка", ex: "I need a break." },
    { word: "automatically", def: "without thinking about it", tr: "автоматически", ex: "My thumb moves automatically." },
    { word: "stared", forms: ["stare"], def: "looked at something for a long time", tr: "уставился", ex: "I stared at it for a second." },
    { word: "left out", def: "feeling that other people do not include you", tr: "чувствовать себя лишним", ex: "I felt left out at work." },
    { word: "attention", def: "the act of noticing or focusing on something", tr: "внимание", ex: "My attention is valuable." },
    { word: "valuable", def: "very important or useful", tr: "ценный", ex: "My attention is valuable." }
  ],

  paragraphs: [
`<b>Day 1.</b> I have deleted every social media app from my phone. My friends think I have gone crazy, but I need a break. Last month I checked my screen time and nearly fell off my chair: five hours a day. Five hours! That is more time than I spend eating, cooking and exercising together.`,
`<b>Day 4.</b> This is harder than I expected. Every time I pick up my phone, my thumb moves automatically to the place where the apps used to be. Twice today I unlocked the screen for no reason at all, stared at it for a second, and put it down again. It feels like reaching for a light switch in a house where the electricity has been cut off.`,
`<b>Day 11.</b> Something strange has happened: I have started to notice things. [[A]] On the bus this morning, I watched an old man teach his granddaughter how to fold a paper boat. [[B]] A week ago, I would have missed it completely, because my eyes would have been on my screen. [[C]] I have also read two novels, which is two more than I read all last year. [[D]]`,
`<b>Day 19.</b> Not everything is better. I missed a friend’s birthday party because the invitation was only posted online, and I felt left out when everyone at work was talking about a video I hadn’t seen. Being offline, I have learned, has a social cost. Some people have started texting me instead, which is lovely, but others have simply disappeared from my life.`,
`<b>Day 30.</b> So, will I go back? Yes, but differently. I have decided to keep the apps off my phone and check them on my laptop twice a week. The biggest lesson of this month is simple: my attention is valuable, and I want to choose where it goes. Before, other people’s posts chose for me.`
  ],

  questions: [
    { after: 1, kind: "Factual information", q: "Why did the writer decide to stop using social media?",
      options: ["A doctor told them to.", "They were shocked by how much time they spent on their phone.", "Their friends asked them to.", "Their phone was broken."], answer: "B",
      explain: "They “checked my screen time and nearly fell off my chair: five hours a day.”" },
    { after: 2, kind: "Vocabulary in context", q: "The writer compares picking up the phone to “reaching for a light switch in a house where the electricity has been cut off.” What does this comparison show?",
      options: ["The writer’s phone has no battery.", "The habit continues even though it no longer has a purpose.", "The writer is afraid of the dark.", "The apps are hidden in a different place."], answer: "B",
      explain: "Like reaching for a switch that does nothing, the writer picks up the phone out of habit, even though the apps are gone." },
    { after: 3, type: "insert", kind: "Insert text", q: "Where would this sentence best fit in the Day 11 entry? Click a square in the text or choose below.",
      sentence: "Half the bus was watching them, smiling.",
      answer: "B",
      explain: "“Them” refers to the old man and his granddaughter, so the sentence must come straight after the paper boat sentence — square B." },
    { after: 4, kind: "Factual information", q: "According to the Day 19 entry, what is one disadvantage of being offline?",
      options: ["The writer’s phone bill went up.", "The writer missed an invitation that was only online.", "The writer’s boss was angry.", "The writer could not read the news."], answer: "B",
      explain: "“I missed a friend’s birthday party because the invitation was only posted online.”" },

    { type: "tfng", kind: "True / False / Not given", q: "Are these statements true, false or not given in the text?",
      items: [["The writer’s screen time was about five hours a day.", "T"], ["On Day 4, the writer found the experiment easy.", "F"], ["The old man on the bus was the writer’s neighbour.", "NG"], ["In one month, the writer read more novels than in the whole of the previous year.", "T"], ["All of the writer’s friends started texting more.", "F"]],
      explain: "Day 4 begins “This is harder than I expected.” The text says nothing about who the old man was. Only <i>some</i> friends started texting; others “disappeared”." },
    { type: "match", kind: "Vocabulary matching", q: "Match the words and phrases from the diary with their meanings.",
      pairs: [["a break", "a short rest from something"], ["automatically", "without thinking"], ["left out", "not included by others"], ["valuable", "very important or useful"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar",
      q: "Complete each sentence with the verb in brackets. Use the <b>present perfect</b> or the <b>past simple</b>.",
      text: "Last month I {{checked}} (check) my screen time. Since then, I {{have deleted|’ve deleted|'ve deleted}} (delete) every app. Yesterday I {{read}} (read) a whole novel. I {{have learned|have learnt|’ve learned|'ve learned|’ve learnt|'ve learnt}} (learn) a lot this month.",
      explain: "<b>Past simple</b> goes with finished time: last month, yesterday. <b>Present perfect</b> connects the past to now: since then, this month." },
    { kind: "Grammar discovery", section: "Vocabulary & grammar", q: "Why does the writer say “<i>I have deleted</i> every app” but “<i>Last month I checked</i> my screen time”?",
      options: ["Both forms mean exactly the same.", "“Last month” is a finished time, so it needs the past simple; “have deleted” shows a past action with a result now.", "The present perfect is only used in diaries.", "“Checked” is irregular."], answer: "B",
      explain: "Finished time words (last month, yesterday, in 2020) → past simple. A past action that matters now, with no finished time → present perfect." },
    { type: "open", kind: "Paraphrasing", q: "Paraphrase this sentence in your own words: “My attention is valuable, and I want to choose where it goes.”",
      minWords: 8, maxWords: 30,
      model: "I think my focus is precious, so I want to decide for myself what I spend it on.",
      criteria: ["The meaning is the same.", "You don’t repeat the key words <i>valuable</i> and <i>choose</i>.", "It is one clear sentence."] },
    { type: "discuss", kind: "Discussion", q: "Discuss with a partner.",
      items: ["Would you try this experiment? For how long?", "The writer says being offline “has a social cost”. Do you agree?", "What would you notice if you put your phone away for a day?"],
      tips: "Push students to use present perfect for experience: Have you ever…? I’ve never…" }
  ]
});
