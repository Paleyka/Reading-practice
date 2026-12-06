/* ШАБЛОН УРОКА — Paper & Words
   1. Скопируйте файл и назовите его, например, venice.js (латиница в нижнем регистре, цифры, дефис).
   2. Допишите "venice" в lessons/catalog.js. Урок откроется по адресу lesson.html#venice.
   Длинные тексты пишите в обратных кавычках `…` — внутри можно ставить и ' и ".
   В текстах можно использовать: <b>жирный</b>, <i>курсив</i>, <mark>слово</mark> (выделить),
   <mark class="s">целое предложение</mark>, [[A]] [[B]] [[C]] [[D]] — квадратики для задания "insert". */
Lesson({
  title: "Lesson title",
  level: "B1",                          // A1 A2 B1 B2 C1 C2 — определяет раздел и цвета
  topic: "Travel",                      // фильтр «Topic»
  genre: "Personal story",              // фильтр «Genre»
  grammar: "Past simple",               // фильтр «Grammar focus»; необязательно
  vocabFocus: "Travel & transport",     // фильтр «Vocabulary focus»; необязательно
  intro: "One or two sentences that make people want to read.",
  // minutes: 10,                       // иначе посчитается само по числу слов и заданий
  // audio: "lessons/audio/venice.mp3", // своя озвучка; без неё работает «Read aloud» голосом браузера
  cover: {
    style: "collage",                   // "collage" | "clay" | "riso" | "zine"
    word: "venice"                      // слово на обложке; по умолчанию — topic
    // color: "#3255A4",                // свой основной цвет обложки
    // image: "lessons/img/venice.jpg"  // или своя картинка вместо нарисованной обложки
  },

  warmup: ["A question before reading?", "Another one?"],
  vocabulary: [
    // word — как в тексте (подсветится первое появление); forms — другие формы; tr — перевод (кнопка Translations)
    { word: "example", forms: ["examples"], def: "a thing that shows what others are like", tr: "пример", ex: "Here is an example." }
  ],

  paragraphs: [
`First paragraph with an example.`,
`Second paragraph. [[A]] Sentence one. [[B]] Sentence two. [[C]] Sentence three. [[D]]`
  ],

  questions: [
    // after: N — задание сразу после абзаца N. Без after — в блоке после текста.
    // section: "…" — название блока после текста (иначе подберётся по типу задания).
    // kind: "…" — подпись над заданием. explain: "…" — объяснение после проверки.

    // 1. Один ответ (multiple choice, vocabulary in context, grammar discovery…)
    { after: 1, kind: "Multiple choice", q: "Question?", options: ["A", "B", "C", "D"], answer: "B", explain: "Why." },

    // 2. Вставка предложения — квадратики [[A]]…[[D]] стоят в абзаце 2
    { after: 2, type: "insert", kind: "Insert text", q: "Where does the sentence fit?", sentence: "The sentence.", answer: "C" },

    // 3. Несколько ответов: pick — сколько выбрать, points — баллов (минус 1 за каждую ошибку)
    { type: "multi", pick: 2, points: 2, kind: "Multiple answer", q: "Choose TWO.", options: ["…", "…", "…", "…"], answer: ["A", "C"] },

    // 4. True / False / Not given (или labels: ["Yes", "No", "Not given"]) — по баллу за строку
    { type: "tfng", kind: "True / False / Not given", q: "True, false or not given?",
      items: [["Statement one.", "T"], ["Statement two.", "F"], ["Statement three.", "NG"]] },

    // 5. Сопоставление слов и значений — по баллу за пару
    { type: "match", kind: "Vocabulary matching", q: "Match the words.", pairs: [["word", "meaning"], ["word 2", "meaning 2"]] },

    // 6. Пропуски: {{ответ}} или {{ответ|другой вариант}}; bank: true — показать слова
    { type: "gap", kind: "Fill in the blanks", bank: true, q: "Complete the text.", text: "I {{went|walked}} to the {{market}} yesterday." },

    // 7. Ввести слово (sentence completion, vocabulary)
    { type: "input", kind: "Sentence completion", q: "Type one word.", answer: ["word", "words"] },

    // 8. Расставить по порядку — items в ПРАВИЛЬНОМ порядке, сайт сам перемешает
    { type: "order", kind: "Reorder", q: "Put in order.", items: ["First", "Second", "Third"] },

    // 9. Открытый ответ (open question, paraphrasing, summary, personal response, critical thinking) — без баллов
    { type: "open", kind: "Summary writing", q: "Summarise in 50–70 words.", minWords: 50, maxWords: 70,
      model: "A suggested answer.", criteria: ["Point to check 1.", "Point to check 2."] },

    // 10. Обсуждение — без баллов; tips видны только в режиме учителя
    { type: "discuss", kind: "Discussion", q: "Discuss.", items: ["Question 1?", "Question 2?"], tips: "Note for the teacher." }
  ]
});
