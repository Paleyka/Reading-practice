Lesson({
  title: "In Praise of Boredom",
  level: "C2",
  topic: "Philosophy & culture",
  genre: "Essay",
  grammar: "Concession and contrast (admittedly, still, yet)",
  vocabFocus: "Abstract nouns & argument language",
  intro: "An essay that defends the one feeling we all try hardest to avoid — and asks what our phones might be taking from us.",
  cover: { style: "zine", word: "unfilled minutes" },

  warmup: [
    "When were you last truly bored? What did you do about it?",
    "Is boredom ever useful? Think of one argument for and one against."
  ],
  vocabulary: [
    { word: "apparatus", def: "a complex system or set of tools for a purpose", tr: "механизм, аппарат", ex: "an astonishing apparatus for curing boredom" },
    { word: "reflexively", def: "automatically, without conscious thought", tr: "рефлекторно", ex: "filled, almost reflexively, by the phone" },
    { word: "deprived", def: "without something that you need", tr: "лишённый", ex: "the mind, deprived of anything to fix upon" },
    { word: "conclusive", def: "proving something beyond doubt", tr: "убедительный, окончательный", ex: "The findings are not conclusive." },
    { word: "accord", def: "accord with: to agree with or match", tr: "согласовываться с", ex: "they accord with a familiar intuition" },
    { word: "indiscriminately", def: "without making careful distinctions", tr: "без разбора", ex: "to praise boredom indiscriminately" },
    { word: "pre-empted", forms: ["pre-empt"], def: "prevented by acting first", tr: "упреждён, предотвращён", ex: "Each pause is pre-empted." },
    { word: "renunciation", def: "the act of formally giving something up", tr: "отказ", ex: "a heroic renunciation of technology" }
  ],

  paragraphs: [
`Few experiences are as universally disliked as boredom. We treat it as a minor illness of modern life, something to be cured as quickly as possible, and we have built an astonishing apparatus for doing so. A queue, a delayed train, the four minutes before a meeting begins — each of these small vacancies in the day is now filled, almost reflexively, by the glowing rectangle in our pocket. It is worth asking, however, what exactly we are so eager to avoid, and what we might be losing in the process.`,
`Boredom is not simply the absence of stimulation. It is, rather, an uncomfortable awareness of that absence: a state in which the mind, deprived of anything to fix upon, turns back on itself. Philosophers have long regarded this as more than an inconvenience. For some, it was a kind of spiritual crisis; for others, a symptom of a culture that had lost its sense of purpose. Yet one need not adopt such grand interpretations to notice something simpler. When nothing outside demands our attention, attention does not disappear; it wanders. And where it wanders is often more interesting than where it was told to go.`,
`There is a modest but suggestive body of research indicating that people who have just performed a dull task sometimes do better on tests of creative thinking. The findings are not conclusive, and enthusiasts have occasionally overstated them. Still, they accord with a familiar intuition: that ideas arrive in the shower, on long walks, during the dreary stretches of a journey — precisely in those moments when the mind is left without instructions. Boredom, on this view, is not the enemy of thought but its waiting room.`,
`Admittedly, there is a danger of romanticising what is, for many people, genuinely painful. The boredom of a prisoner, of a worker trapped in repetitive labour, or of a teenager in a town with nothing to offer is not a creative opportunity but a form of deprivation. To praise boredom indiscriminately would be to mistake a privilege — the chosen idleness of the comfortable — for a universal good. The argument, then, must be narrower: it concerns not enforced emptiness, but the small, voluntary pauses that our devices now allow us to eliminate.`,
`And eliminate them we do. What is striking about the contemporary attention economy is not that it entertains us, but that it entertains us continuously, leaving no seam through which restlessness might enter. Each pause is pre-empted. The result is a curious paradox: we are rarely bored, yet we frequently report feeling empty, as though the constant supply of stimulation had crowded out the very thing it was meant to replace.`,
`None of this requires a heroic renunciation of technology. It requires, perhaps, only a willingness to tolerate a few unfilled minutes — to stand in the queue and let the mind drift, to look out of the train window without a purpose. Boredom is uncomfortable because it hands responsibility for our inner life back to us. That may be exactly why it is worth keeping.`
  ],

  questions: [
    { after: 1, kind: "Rhetorical purpose", q: "Why does the author refer to the phone as “the glowing rectangle in our pocket”?",
      options: ["To avoid naming a particular brand", "To make a familiar object seem strange, so that readers look at the habit more critically", "To suggest that phones are physically harmful", "To show admiration for modern design"], answer: "B",
      explain: "Describing the phone by its bare shape and light defamiliarises it: the habit suddenly looks odd rather than natural." },
    { after: 2, kind: "Factual information", q: "According to paragraph 2, what distinguishes boredom from a mere lack of stimulation?",
      options: ["It always leads to creativity.", "It involves an uncomfortable awareness of that lack.", "It is a spiritual crisis.", "It only affects people without purpose."], answer: "B",
      explain: "“Boredom is not simply the absence of stimulation. It is, rather, an uncomfortable awareness of that absence.”" },
    { after: 3, kind: "Inference", q: "How does the author treat the research mentioned in paragraph 3?",
      options: ["As decisive proof of the essay’s argument", "With caution — as support for an intuition rather than proof", "As irrelevant to the argument", "As evidence that boredom harms creativity"], answer: "B",
      explain: "The findings are “not conclusive” and sometimes “overstated”, but they “accord with a familiar intuition” — careful, hedged support." },
    { after: 4, kind: "Argument structure", q: "What is the function of paragraph 4 in the essay?",
      options: ["It abandons the main argument.", "It concedes a limitation and narrows the claim.", "It introduces a new topic.", "It gives a personal anecdote."], answer: "B",
      explain: "“Admittedly…” signals a concession: some boredom is real deprivation. The author then narrows the claim to “small, voluntary pauses”." },
    { after: 5, kind: "Vocabulary in context", q: "The phrase “leaving no seam through which restlessness might enter” suggests that…",
      options: ["entertainment is so continuous that there is no gap where boredom could appear", "people sew while they watch videos", "restlessness is caused by poor-quality entertainment", "boredom is impossible to experience today"], answer: "A",
      explain: "A seam is a small gap or join. Continuous entertainment leaves no gap at all for restlessness (boredom) to enter." },

    { type: "tfng", kind: "Yes / No / Not given", q: "Do these statements agree with the views of the author?",
      labels: ["Yes", "No", "Not given"],
      items: [["Boredom should be cured as quickly as possible.", "No"], ["Some forms of boredom are a genuine hardship.", "Yes"], ["People should give up smartphones entirely.", "No"], ["The author has personally conducted research on boredom.", "NG"], ["Constant stimulation may leave people feeling empty.", "Yes"]],
      explain: "The author rejects the “cure it quickly” attitude and says no “heroic renunciation” is needed. Paragraph 4 accepts that some boredom is deprivation. Nothing is said about the author’s own research." },
    { type: "multi", pick: 2, kind: "Multiple answer", q: "According to paragraph 3, which <b>TWO</b> situations are typical moments when ideas arrive?",
      options: ["in the shower", "during meetings", "on long walks", "while scrolling a feed", "at the start of a task"], answer: ["A", "C"],
      explain: "“Ideas arrive in the shower, on long walks, during the dreary stretches of a journey.”" },
    { type: "match", kind: "Vocabulary matching", q: "Match the words from the essay with their meanings.",
      pairs: [["reflexively", "automatically, without conscious thought"], ["conclusive", "proving something beyond doubt"], ["indiscriminately", "without careful distinctions"], ["pre-empt", "to prevent by acting first"], ["renunciation", "formally giving something up"]] },
    { type: "gap", kind: "Grammar discovery", section: "Vocabulary & grammar", bank: true,
      q: "The essay builds its argument with words of concession and contrast. Complete the sentences.",
      text: "{{Admittedly}}, boredom can be genuinely painful. The research is not conclusive; {{still}}, it accords with a familiar intuition. We are rarely bored, {{yet}} we often feel empty. {{Although}} our devices are useful, we can tolerate a few unfilled minutes.",
      explain: "<b>Admittedly</b> concedes a point; <b>still</b> returns to the argument after a concession; <b>yet</b> introduces a surprising contrast; <b>although</b> opens a concessive clause." },
    { type: "order", kind: "Reorder the argument", section: "Check your understanding", q: "Put these summaries of the six paragraphs in the order they appear.",
      items: ["We rush to eliminate boredom — but what are we losing?", "Boredom is an awareness of absence, and the mind starts to wander.", "Some research links dull tasks with creative thinking.", "Not all boredom is valuable; the claim is about voluntary pauses.", "Constant stimulation leaves no room for restlessness.", "We only need to tolerate a few unfilled minutes."] },
    { type: "open", kind: "Critical thinking", section: "Writing & thinking", q: "Evaluate the author’s argument. Which point is the strongest, and where is the essay weakest? (80–120 words)",
      minWords: 80, maxWords: 120,
      model: "The strongest move is the concession in paragraph 4: by admitting that enforced boredom is deprivation, the author limits the claim to voluntary pauses, which makes it far harder to dismiss. The weakest point is the evidence. The research is described only vaguely, and the link between constant stimulation and feeling “empty” rests on the word “report” without saying who reports it. The essay persuades through style and intuition more than through proof.",
      criteria: ["You name one specific strength and refer to the text.", "You name one specific weakness (evidence, logic or assumptions).", "You use evaluative language: convincing, unsupported, overstated, hedged…", "80–120 words."] },
    { type: "open", kind: "Summary writing", section: "Writing & thinking", q: "Summarise the essay in 50–70 words, in your own words.",
      minWords: 50, maxWords: 70,
      model: "The author argues that we fill every pause with our phones and so lose the benefits of boredom. Boredom makes the mind wander, which may help creative thinking, although the evidence is limited. Not all boredom is good: forced boredom is real hardship. The claim concerns small voluntary pauses, which constant entertainment removes, leaving people feeling empty. We should simply allow ourselves a few unfilled minutes.",
      criteria: ["Includes the main claim, the concession and the conclusion.", "No examples or minor details (queues, showers).", "Your own words, not copied sentences.", "50–70 words."] },
    { type: "discuss", kind: "Extended discussion", q: "Discuss in pairs or small groups.",
      items: ["Is the author’s distinction between “enforced” and “voluntary” boredom convincing?", "Who benefits from an “attention economy” that leaves no unfilled minutes?", "Design a one-week experiment to test the essay’s claims. What would you measure?"],
      tips: "Ask students to quote the text when they agree or disagree. Question 3 works well as a mini-project." }
  ]
});
