/* PTE Reading Academy: lessons 5.0–5.7 and interactive worked examples (5.8).
   Blocks: {h, html} text; widgets: hl (click sentences), kw (click key words), mc, pair (collocation), pos (part of speech). */
PTE.setMethod({
  intro: "How the PTE Academic Reading section works, what each task assesses, how it is scored and how to improve. Official exam rules are marked in blue; our recommended preparation strategies are marked in orange.",
  lessons: [
    { id: "tasks", n: "5.0", title: "The five task types", lead: "Format, skills assessed and official scoring for every Reading task.",
      blocks: [
        { h: "What the Reading section looks like", html: `<div class="official"><p><b>Official format.</b> According to Pearson, the Reading section of PTE Academic takes about 23–30 minutes and contains five task types. There is one timer for the whole section, not a separate timer for each question, and you cannot return to a question after moving on.</p></div>
          <table class="tbl"><thead><tr><th>Task</th><th>Passage</th><th>What you do</th><th>Official scoring</th></tr></thead><tbody>
          <tr><td>Reading &amp; Writing: Fill in the Blanks</td><td>up to 200 words</td><td>choose one of four options from a dropdown for each gap</td><td>1 point per correct gap (partial credit); also counts towards Writing</td></tr>
          <tr><td>Multiple Choice, Multiple Answers</td><td>up to 350 words</td><td>select all correct options</td><td>+1 for each correct option, −1 for each incorrect option, minimum 0</td></tr>
          <tr><td>Reorder Paragraph</td><td>up to 110 words</td><td>put 4–5 text boxes in order</td><td>1 point for each correct adjacent pair</td></tr>
          <tr><td>Reading: Fill in the Blanks</td><td>up to 80 words</td><td>drag words from a box into gaps</td><td>1 point per correct gap</td></tr>
          <tr><td>Multiple Choice, Single Answer</td><td>up to 110 words</td><td>choose one correct option</td><td>1 point or 0</td></tr></tbody></table>` },
        { h: "Which skills are assessed?", html: `<p>The two Fill in the Blanks tasks mainly test <b>vocabulary, collocations, grammar and word forms in context</b>. Reorder Paragraph tests <b>cohesion</b>: how sentences are linked by reference words, logical order and linking expressions. The multiple-choice tasks test <b>comprehension</b>: main ideas, details, inference, the writer’s purpose and recognising paraphrases.</p>
          <div class="strategy"><p><b>Strategy.</b> Because partial credit is given in four of the five tasks, never leave a gap or box empty: a sensible answer may still earn points. The exception is Multiple Answers, where a wrong choice costs a point.</p></div>` },
        { w: "mc", h: "Check yourself", q: "In Multiple Choice, Multiple Answers, a student chooses three options: two are correct and one is wrong. What is the score?", o: ["3", "2", "1", "0"], ans: 2, why: "Two correct options give +2 and the wrong option gives −1, so the score is 1." },
        { w: "mc", q: "In Reorder Paragraph, the correct order is A–B–C–D. A student answers A–B–D–C. How many points?", o: ["1", "2", "3", "0"], ans: 0, why: "Only the pair A–B is a correct adjacent pair. B–D and D–C are not pairs in the original order, so the score is 1." }
      ] },
    { id: "skim", n: "5.1", title: "Skimming and scanning", lead: "Find the main idea quickly, locate details and recognise paraphrased information.",
      blocks: [
        { h: "Skimming: reading for gist", html: `<p>Skimming means reading quickly to understand the general idea. Look at the <b>first sentence of each paragraph</b> (often the topic sentence), the <b>last sentence</b> of the passage (often the conclusion) and any repeated key words. Ignore examples, numbers and names on the first read.</p>` },
        { h: "Scanning: reading for specific information", html: `<p>Scanning means moving your eyes quickly to find a particular word, number or idea. Before scanning, decide what you are looking for — a date, a name, a cause, a result. Remember that the passage will often use a <b>paraphrase</b> rather than the exact words in the question: <i>‘fewer workers’</i> may appear as <i>‘a smaller workforce’</i>.</p>` },
        { w: "hl", h: "Practice: find the topic sentence", instr: "Click the sentence that expresses the main idea of this paragraph.", s: ["Many cities are replacing car parks with small public gardens.", "In Paris, several streets near schools have been closed to traffic and planted with trees.", "Similar projects can be found in Barcelona, where ‘superblocks’ limit traffic in groups of streets.", "Supporters say these changes reduce noise and heat and encourage people to walk."], a: [0], why: "The first sentence states the general trend; the others give examples and effects." },
        { w: "kw", h: "Practice: key words", instr: "Click the 4–6 words you would scan for to answer: ‘When did the first public library in the town open?’", text: "The town’s first public library opened in 1883 in a converted warehouse near the harbour. It was funded by local merchants and offered free membership to residents.", a: ["first", "public", "library", "opened", "1883"], why: "Scan for the question’s key words (first, public, library, open) and for a date, because ‘when’ asks for a time." },
        { w: "mc", h: "Practice: recognising paraphrase", q: "Passage: ‘The scheme was abandoned after two years because it proved too costly.’ Which option says the same thing?", o: ["The project ended because it was too expensive.", "The scheme cost very little.", "The project lasted more than two years.", "The scheme was popular but slow."], ans: 0, why: "abandoned = ended; too costly = too expensive." }
      ] },
    { id: "context", n: "5.2", title: "Understanding context", lead: "Work out meaning from surrounding words, grammar, contrast, examples, definitions and cause and effect.",
      blocks: [
        { h: "Clues around the gap", html: `<ul><li><b>Surrounding vocabulary:</b> words before and after the gap often form a collocation (<i>conduct ___ research</i>).</li><li><b>Grammatical structure:</b> an article (<i>a, the</i>) usually comes before a noun; <i>to</i> is often followed by a verb.</li><li><b>Contrast:</b> <i>however, although, while, but</i> signal an opposite idea.</li><li><b>Examples:</b> <i>such as, for instance</i> show what kind of thing is meant.</li><li><b>Definitions:</b> dashes, commas and phrases such as <i>known as, which means</i> often explain a term.</li><li><b>Cause and effect:</b> <i>because, therefore, as a result</i> show logical relationships.</li></ul>` },
        { w: "mc", h: "Practice: contrast clue", q: "‘The first model was bulky; the new one, by contrast, is remarkably ___.’", o: ["compact", "heavy", "expensive", "old"], ans: 0, why: "‘by contrast’ signals the opposite of ‘bulky’ (large and awkward): compact." },
        { w: "mc", h: "Practice: definition clue", q: "‘Many farmers practise crop rotation — growing different crops in the same field in successive seasons — to protect the soil.’ What does ‘successive’ mean?", o: ["following one after another", "very successful", "unusual", "early"], ans: 0, why: "The definition describes seasons that follow one after another." },
        { w: "mc", h: "Practice: cause and effect", q: "‘Because the bridge was closed for repairs, traffic was ___ through the town centre.’", o: ["diverted", "invented", "reduced to zero", "repaired"], ans: 0, why: "The cause (closed bridge) leads to the result: traffic sent another way — diverted." }
      ] },
    { id: "colloc", n: "5.3", title: "Collocation recognition", lead: "Why certain words naturally go together — and why grammatically possible options can still be wrong.",
      blocks: [
        { h: "What is a collocation?", html: `<p>A collocation is a combination of words that expert speakers use frequently, for example <i>heavy rain</i> (not <i>strong rain</i>) or <i>make a decision</i> (not <i>do a decision</i>). In PTE gaps, several options may be grammatically correct, but only one forms a natural collocation with the words around it. Learning words <b>in chunks</b> is therefore more useful than learning single words.</p>` },
        { w: "pair", h: "Compare", good: "conduct research", bad: "make research", why: "<i>Research</i> collocates with <i>conduct</i>, <i>carry out</i> or <i>do</i>. <i>Make</i> is used with other nouns: make a decision, make progress." },
        { w: "pair", good: "pose a threat", bad: "do a threat", why: "<i>Pose a threat / a risk / a question</i> means present or create it." },
        { w: "pair", good: "reach a conclusion", bad: "achieve a conclusion", why: "We <i>reach</i> or <i>draw</i> a conclusion; we <i>achieve</i> a goal or a result." },
        { w: "pair", good: "play a role", bad: "make a role", why: "<i>Play a role / a part in</i> something." },
        { w: "pair", good: "raise awareness", bad: "rise awareness", why: "<i>Raise</i> takes an object (raise awareness, raise prices); <i>rise</i> has no object (prices rise)." },
        { h: "Common patterns", html: `<p>Notice <b>verb + noun</b> (<i>allocate resources</i>), <b>adjective + noun</b> (<i>significant impact</i>), <b>noun + preposition</b> (<i>demand for</i>), <b>verb + preposition</b> (<i>depend on</i>) and <b>adverb + adjective</b> (<i>highly unlikely</i>). See also <a href="#/colloc">Collocations &amp; Lexical Patterns</a>.</p>` }
      ] },
    { id: "pos", n: "5.4", title: "Identifying parts of speech", lead: "Predict whether a gap needs a noun, verb, adjective or adverb before you look at the options.",
      blocks: [
        { h: "Look before you choose", html: `<p>Before reading the options, look at the words immediately around the gap:</p><ul><li>after <i>a / an / the / this / their</i> or an adjective → usually a <b>noun</b></li><li>after <i>to</i>, a modal verb (<i>can, should</i>) or a subject → usually a <b>verb</b></li><li>before a noun, or after <i>be / become / seem</i> → usually an <b>adjective</b></li><li>modifying a verb, an adjective or a whole sentence → usually an <b>adverb</b> (often -ly)</li></ul>` },
        { w: "pos", h: "Practice 1", s: "The rapid ______ of technology has transformed communication.", a: "noun", o: ["develop", "development", "developed", "developing"], ans: 1, why: "After the adjective <i>rapid</i> and before <i>of</i>, we need a noun: development." },
        { w: "pos", h: "Practice 2", s: "The new policy is likely to ______ the number of accidents.", a: "verb", o: ["reduction", "reduce", "reduced", "reducible"], ans: 1, why: "After <i>likely to</i> we need a bare infinitive: reduce." },
        { w: "pos", h: "Practice 3", s: "Prices rose ______ during the first half of the year.", a: "adverb", o: ["sharp", "sharpen", "sharply", "sharpness"], ans: 2, why: "The gap modifies the verb <i>rose</i>, so an adverb is needed: sharply." },
        { w: "pos", h: "Practice 4", s: "The results were ______ with earlier studies.", a: "adjective", o: ["consistency", "consistent", "consistently", "consist"], ans: 1, why: "After <i>were</i> we need an adjective: consistent (with)." }
      ] },
    { id: "organise", n: "5.5", title: "Understanding text organisation", lead: "How writers introduce topics, develop arguments, give evidence and link ideas — essential for Reorder Paragraph.",
      blocks: [
        { h: "The shape of an academic paragraph", html: `<ol><li><b>Introducing a topic:</b> a general statement that makes sense on its own, without pronouns pointing back.</li><li><b>Developing an argument:</b> explanations, reasons and details.</li><li><b>Providing evidence:</b> studies, data, examples (<i>for instance, a 2019 study found…</i>).</li><li><b>Contrasting information:</b> <i>however, yet, on the other hand</i>.</li><li><b>Drawing conclusions:</b> <i>therefore, as a result, this suggests that</i>.</li></ol>` },
        { h: "Reference and substitution", html: `<p>Words like <i>this, these, such, it, they, the former, the latter</i> and noun phrases with <i>the</i> (<i>the study, the project</i>) refer back to something already mentioned. A sentence containing them <b>cannot come first</b>. Find what each one refers to: that sentence must come earlier.</p><p><b>Lexical chains:</b> a writer often repeats a key idea using synonyms (<i>a survey → the research → this investigation</i>). Following the chain helps you build the order.</p>` },
        { w: "hl", h: "Practice: which sentence can open the paragraph?", instr: "Click the ONE sentence that can begin the paragraph.", s: ["This approach, however, was expensive.", "In the 1990s, several cities experimented with free public bicycles.", "As a result, most of these early schemes closed within a few years.", "Many of the bicycles were stolen or damaged."], a: [1], why: "Only this sentence introduces the topic without referring back to anything. ‘This approach’, ‘As a result’ and ‘the bicycles’ all need earlier context." },
        { w: "mc", h: "Practice: cohesive devices", q: "Which word most clearly shows that a sentence gives a RESULT of the previous one?", o: ["Consequently", "Moreover", "Nevertheless", "For example"], ans: 0, why: "Consequently = as a result. Moreover adds; Nevertheless contrasts; For example illustrates." }
      ] },
    { id: "distract", n: "5.6", title: "Recognising distractors", lead: "The common traps in multiple-choice options and how to avoid them.",
      blocks: [
        { h: "Typical distractors", html: `<ul><li><b>Extreme statements:</b> <i>always, never, all, completely</i> — check whether the passage is really so absolute.</li><li><b>Incorrect paraphrasing:</b> the option uses words from the passage but changes the meaning.</li><li><b>Similar vocabulary, different meaning:</b> e.g. <i>economic</i> vs <i>economical</i>.</li><li><b>Unsupported conclusions:</b> true in real life but not stated or implied in the passage.</li><li><b>Partially correct answers:</b> half the option is right, half is wrong.</li><li><b>Irrelevant information:</b> correct details that do not answer the question.</li><li><b>Correlation vs causation:</b> the passage says two things happen together; the option says one causes the other.</li><li><b>Reversed cause and effect:</b> the option swaps what causes what.</li></ul>` },
        { w: "mc", h: "Spot the trap", q: "Passage: ‘Countries with more cyclists tend to have lower rates of obesity.’ Which option is a correlation–causation trap?", o: ["Cycling causes lower obesity in these countries.", "There is a link between cycling and lower obesity.", "Some countries have many cyclists.", "Obesity rates differ between countries."], ans: 0, why: "The passage reports an association (‘tend to have’); option A claims cause." },
        { w: "mc", q: "Passage: ‘Most participants improved after the training.’ Which option is an extreme-statement trap?", o: ["All participants improved after the training.", "Many participants improved.", "The training helped a majority.", "Some participants may not have improved."], ans: 0, why: "‘Most’ does not mean ‘all’." },
        { w: "mc", q: "Passage: ‘The museum, which opened in 1990, attracts many tourists.’ Question: Why do tourists visit the museum? Which option is ‘correct but irrelevant’?", o: ["It opened in 1990.", "It is popular with tourists.", "The passage does not give a reason.", "It is a museum."], ans: 0, why: "The date is true but does not answer ‘why’. In fact the passage gives no reason." }
      ] },
    { id: "time", n: "5.7", title: "Time management", lead: "How to manage the shared Reading timer — official rules versus recommended strategies.",
      blocks: [
        { h: "Official rules", html: `<div class="official"><ul><li>The Reading section has one shared timer of about 23–30 minutes, depending on the test version.</li><li>There is no separate timer for each question.</li><li>Once you move to the next question, you cannot return.</li><li>Multiple Choice, Multiple Answers uses negative marking: each incorrect option selected subtracts one point, and the minimum score for the question is zero.</li></ul></div>` },
        { h: "Recommended strategies (not official rules)", html: `<div class="strategy"><ul><li><b>Prioritise:</b> Fill in the Blanks tasks are numerous and partial credit is available, so they deserve steady attention. A common guideline is about 2–2½ minutes for a dropdown passage and about 1½ minutes for a drag-and-drop passage.</li><li><b>Do not get stuck:</b> if one gap takes more than 30–40 seconds, choose the most likely option and move on.</li><li><b>Multiple Answers:</b> select only options you are confident about. If you are unsure, one confident answer is safer than several guesses.</li><li><b>Single Answer:</b> read the question first, then the passage.</li><li><b>Reorder:</b> find the opening sentence and any obvious pairs first; even if the full order is uncertain, correct pairs earn points.</li><li><b>Watch the clock:</b> check that you have roughly half the time left at about halfway through the section.</li></ul></div>` },
        { w: "mc", h: "Decide under pressure", q: "You have one minute left and a Multiple Answers question. You are sure about option B and unsure about D and E. What is the best decision?", o: ["Select only B.", "Select B, D and E.", "Select nothing.", "Select all options."], ans: 0, why: "B earns +1. Each wrong guess would cost −1, so adding uncertain options is risky." }
      ] }
  ]
});

/* ---------- worked examples (3 per task type) ---------- */
const WS = (t0, t1, t2, t3, t4, t5) => [t0, t1, t2, t3, t4, t5];

PTE.walk({ id: "w-fib1", title: "Collocation and word form", skill: "Dropdown gaps: collocations, prepositions, word forms",
  item: { id: "w-fib1", type: "fib", title: "Public libraries", gt: ["colloc", "prep", "form", "link"],
    text: "Public libraries have had to {{*adapt|adopt|adept|adjust to}} to rapid changes in the way people read. Many now lend e-books and offer free internet access, which is particularly important {{*for|with|by|at}} people who cannot afford it at home. Visitor numbers have fallen in some places, but libraries remain {{*highly|high|height|heighten}} valued as quiet public spaces. {{*Nevertheless|Therefore|Similarly|For example}}, budget cuts have forced some to reduce their opening hours.",
    ex: ["<b>adapt to</b> = change to suit new conditions. <i>Adopt</i> = start using; <i>adept</i> = skilful (adjective); <i>adjust to</i> would create ‘adjust to to’.", "Something is important <b>for</b> people.", "An adverb modifies the adjective/participle <i>valued</i>: <b>highly</b>.", "The budget cuts contrast with the positive picture: <b>Nevertheless</b>."] },
  steps: WS(
    { txt: "<p>Read the whole passage first, ignoring the gaps. It is about how public libraries are changing. Four gaps test different skills.</p>", hl: [{ p: "Public libraries", n: "Topic of the passage" }] },
    { txt: "<p>Gap 1 comes before <i>to rapid changes</i>. Gap 3 comes before <i>valued</i>. Gap 4 starts a new sentence after a positive idea.</p>", hl: [{ p: "to rapid changes", n: "The word after the gap is a preposition" }, { p: "valued as quiet public spaces", n: "The gap modifies ‘valued’" }] },
    { txt: "<p><b>Gap 1:</b> which verb is followed by <i>to</i> and means ‘change to suit’? <b>Gap 2:</b> important ___ people → preposition. <b>Gap 3:</b> before a participle → adverb. <b>Gap 4:</b> the next idea (budget cuts) is negative → contrast.</p>", hl: [{ p: "budget cuts", n: "Negative idea after positive ones → contrast" }] },
    { txt: "<p>Eliminate: <i>adopt</i> (meaning: start using), <i>adept</i> (adjective); <i>with/by/at</i>; <i>high/height/heighten</i> (not adverbs); <i>Therefore, Similarly, For example</i> (not contrast).</p>" },
    { txt: "<p>Answers: <b>adapt — for — highly — Nevertheless</b>.</p>" },
    { txt: "<p>Review: collocation (<i>adapt to</i>), dependent preposition (<i>important for</i>), word form (adverb + participle) and discourse marker (contrast). Practise more in <a href='#/pattern/colloc'>Practise this pattern</a>.</p>" }) });

PTE.walk({ id: "w-fib2", title: "Grammar in context", skill: "Dropdown gaps: tense, relative pronouns, articles",
  item: { id: "w-fib2", type: "fib", title: "The first vaccines", gt: ["grammar", "grammar", "vocab", "grammar"],
    text: "In 1796, the English doctor Edward Jenner {{*tested|has tested|tests|had been testing}} the idea that infection with cowpox could protect people against smallpox. The boy {{*whom|which|whose|where}} he inoculated did not develop smallpox when he was later exposed to it. Jenner’s method {{*spread|spreads|spreading|was spread out}} quickly across Europe, and the word ‘vaccine’ comes from the Latin word for cow. Smallpox was finally declared eradicated in 1980, {{*making|made|to make|makes}} it the first human disease to be eliminated worldwide.",
    ex: ["A finished event in 1796 → past simple: <b>tested</b>.", "The boy is the object of ‘inoculated’ → <b>whom</b> (or who/that). <i>Which</i> is for things; <i>whose</i> shows possession.", "Past simple of the irregular verb: <b>spread</b>.", "A participle clause expressing a result: <b>making</b> it the first…"] },
  steps: WS(
    { txt: "<p>This passage is a short history. Notice the dates: verb tenses will matter.</p>", hl: [{ p: "In 1796", n: "A finished past time" }, { p: "in 1980", n: "Another finished past time" }] },
    { txt: "<p>Gaps 1 and 3 are main verbs. Gap 2 follows a noun (<i>The boy</i>). Gap 4 follows a comma at the end of a sentence.</p>", hl: [{ p: "The boy", n: "A relative pronoun for a person is needed" }] },
    { txt: "<p>A finished time (1796) needs the past simple. A person needs who/whom. After a comma, a participle clause can show a result.</p>" },
    { txt: "<p>Eliminate present tenses (<i>tests, spreads</i>), the present perfect (wrong with a past date), <i>which/where</i>, and finite verbs after the comma.</p>" },
    { txt: "<p>Answers: <b>tested — whom — spread — making</b>.</p>" },
    { txt: "<p>Review: with a specific past date, use the past simple. Participle clauses (<i>…, making it…</i>) are common in academic writing.</p>" }) });

PTE.walk({ id: "w-fib3", title: "Meaning and semantic precision", skill: "Dropdown gaps: choosing between words with similar meanings",
  item: { id: "w-fib3", type: "fib", title: "Coral reefs", gt: ["vocab", "vocab", "colloc", "vocab"],
    text: "Coral reefs cover a tiny fraction of the ocean floor, yet they {{*support|carry|hold up|bear}} an extraordinary variety of marine life. When water temperatures rise for long periods, corals expel the algae that live inside them and turn white, a process known as {{*bleaching|whitening|cleaning|fading out}}. If conditions improve quickly, the corals can recover; if not, they may die. Scientists warn that repeated heatwaves are giving reefs too little time to {{*recover|recuperate from|repair up|restore}} between events, which {{*poses|places|puts up|gives}} a serious threat to many coastal communities.",
    ex: ["Ecosystems <b>support</b> life (= make it possible). <i>Carry/hold up/bear</i> refer to physical weight.", "The scientific term is <b>bleaching</b>.", "<b>recover</b> (intransitive) fits ‘time to recover’; <i>recuperate from</i> needs an object; <i>restore</i> needs an object.", "<b>pose a threat</b> is the fixed collocation."] },
  steps: WS(
    { txt: "<p>The passage describes coral reefs and the danger of heat. Several options are close in meaning: precision is the key.</p>", hl: [{ p: "Coral reefs", n: "Topic" }] },
    { txt: "<p>Look at what each gap connects: reefs + marine life; a process + its name; time + to ___; ___ + a serious threat.</p>", hl: [{ p: "a serious threat", n: "Look for the verb that collocates with ‘threat’" }, { p: "a process known as", n: "A definition clue: we need a technical name" }] },
    { txt: "<p>Gap 1 is about making life possible, not carrying weight. Gap 2 needs a technical term. Gap 3 needs a verb without an object. Gap 4 needs the verb that collocates with <i>threat</i>.</p>" },
    { txt: "<p>Eliminate physical verbs (<i>carry, hold up, bear</i>), general words (<i>whitening, cleaning</i>), verbs needing objects, and <i>places/puts up/gives</i>.</p>" },
    { txt: "<p>Answers: <b>support — bleaching — recover — poses</b>.</p>" },
    { txt: "<p>Review: when options are near-synonyms, test each one in the exact sentence and check its grammar (object or no object) and collocations.</p>" }) });

PTE.walk({ id: "w-mcm1", title: "Supported statements", skill: "Multiple Answers: finding evidence for each option",
  item: { id: "w-mcm1", type: "mcm", title: "Four-day working week", sk: ["comp", "paraphrase"],
    text: "In 2022, dozens of British companies took part in a six-month trial of a four-day working week, in which employees received their full salary for reduced hours. The organisers reported that most participating companies chose to continue with the shorter week after the trial ended. Employees reported lower levels of stress and better sleep, and many companies said that productivity was maintained.\n\nCritics point out that the companies volunteered to take part, so they may have been especially suited to the change. Most were small or medium-sized office-based businesses; it is less clear how the model would work in hospitals, schools or factories, where staff must be present for fixed hours.",
    q: "Which of the following statements are supported by the passage?",
    options: ["Most participating companies continued with the four-day week.", "Employees in the trial received lower salaries.", "Employees reported less stress.", "The trial proved that the model works in hospitals.", "The participating companies may not represent all types of employers."],
    answer: [0, 2, 4],
    ex: ["Correct: ‘most participating companies chose to continue’.", "Contradicted: they received ‘their full salary’.", "Correct: ‘lower levels of stress’.", "Unsupported: it is ‘less clear’ how it would work in hospitals.", "Correct: companies volunteered and were mostly office-based."] },
  steps: WS(
    { txt: "<p>Read the question: <i>which statements are supported</i>. More than one is correct, and wrong choices cost points.</p>", hl: [{ p: "Which of the following statements are supported", n: "The task: find evidence for each option" }] },
    { txt: "<p>Skim the passage: paragraph 1 gives the results of a trial; paragraph 2 gives criticisms.</p>", hl: [{ p: "chose to continue", n: "Evidence for option A" }, { p: "lower levels of stress", n: "Evidence for option C" }] },
    { txt: "<p>Check each option against the text. Watch for paraphrases: ‘may have been especially suited’ ≈ ‘may not represent all types of employers’.</p>", hl: [{ p: "volunteered to take part", n: "Evidence for option E" }] },
    { txt: "<p>Eliminate B (reversed: full salary) and D (unsupported: hospitals are mentioned as uncertain).</p>", elim: [1, 3] },
    { txt: "<p>Select <b>A, C and E</b>.</p>" },
    { txt: "<p>Review: an option is correct only if you can point to evidence. ‘Less clear’ is never proof.</p>" }) });

PTE.walk({ id: "w-mcm2", title: "The writer’s position", skill: "Multiple Answers: distinguishing facts from opinions",
  item: { id: "w-mcm2", type: "mcm", title: "Homework debate", sk: ["comp", "inference"],
    text: "Homework is one of the most persistent debates in education. Research on its effects suggests a mixed picture: for older secondary students, moderate amounts of homework are associated with better results, while for young primary pupils the academic benefits appear small. In my view, schools should therefore treat homework very differently at different ages. Asking seven-year-olds to complete worksheets every evening seems to bring little benefit and may reduce time for reading for pleasure, play and family life. For teenagers, however, well-designed tasks can help them build the independent study habits they will need later.",
    q: "Which of the following reflect the writer’s own opinion rather than reported research?",
    options: ["Schools should treat homework differently at different ages.", "Moderate homework is associated with better results for older students.", "Daily worksheets for seven-year-olds seem to bring little benefit.", "The academic benefits for young pupils appear small.", "Well-designed tasks can help teenagers build study habits."],
    answer: [0, 2, 4],
    ex: ["Opinion: introduced by ‘In my view’ and ‘should’.", "Reported research: ‘Research… suggests’.", "Opinion: the writer’s judgement (‘seems to bring little benefit and may reduce time…’).", "Reported research: part of the research summary.", "Opinion: the writer’s recommendation for teenagers."] },
  steps: WS(
    { txt: "<p>The question asks for the writer’s <b>opinion</b>, not research findings. This is a fact-versus-opinion task.</p>", hl: [{ p: "writer’s own opinion rather than reported research", n: "Key instruction" }] },
    { txt: "<p>Find the boundary between reported research and the writer’s view.</p>", hl: [{ p: "Research on its effects suggests", n: "Reported research begins" }, { p: "In my view", n: "The writer’s opinion begins" }] },
    { txt: "<p>Opinion markers: <i>In my view, should, seems to</i>. Research markers: <i>Research suggests, are associated with, appear</i>.</p>" },
    { txt: "<p>Eliminate B and D: they belong to the research summary, even if the writer agrees with them.</p>", elim: [1, 3] },
    { txt: "<p>Select <b>A, C and E</b>.</p>" },
    { txt: "<p>Review: look for signal phrases that show who is speaking — the writer, researchers or critics.</p>" }) });

PTE.walk({ id: "w-mcm3", title: "Avoiding negative marking", skill: "Multiple Answers: when to select fewer options",
  item: { id: "w-mcm3", type: "mcm", title: "Night trains", sk: ["comp", "inference"],
    text: "After decades of decline, overnight trains have returned to several European routes. Rail companies have introduced new sleeper services between cities such as Vienna, Brussels and Paris, partly because some travellers want to avoid the carbon emissions of short flights. Night trains also save the cost of a hotel and allow passengers to arrive in a city centre in the morning. However, operating them is expensive: carriages are used only once a day, and staff are needed throughout the night. Some services have relied on public subsidies, and ticket prices can be higher than those of budget airlines.",
    q: "According to the passage, which are advantages of night trains for passengers?",
    options: ["They can replace a night in a hotel.", "They are always cheaper than flights.", "They arrive in city centres in the morning.", "They are cheap to operate.", "They run on every European route."],
    answer: [0, 2],
    ex: ["Correct: they ‘save the cost of a hotel’.", "Contradicted: prices can be higher than budget airlines.", "Correct: passengers ‘arrive in a city centre in the morning’.", "Contradicted: operating them is expensive — and this is about operators, not passengers.", "Overgeneralisation: only ‘several’ routes."] },
  steps: WS(
    { txt: "<p>The question asks only about advantages <b>for passengers</b>. Options about operators are irrelevant even if true.</p>", hl: [{ p: "advantages of night trains for passengers", n: "Narrow focus" }] },
    { txt: "<p>Find advantages in the passage.</p>", hl: [{ p: "save the cost of a hotel", n: "Advantage 1" }, { p: "arrive in a city centre in the morning", n: "Advantage 2" }] },
    { txt: "<p>Notice traps: ‘always’ (extreme), ‘every route’ (overgeneralisation), and an option about costs for companies.</p>" },
    { txt: "<p>Eliminate B, D and E.</p>", elim: [1, 3, 4] },
    { txt: "<p>Select only <b>A and C</b>. Adding an uncertain option would risk −1.</p>" },
    { txt: "<p>Review: there may be only two correct answers. Do not select extra options to be safe — that is the opposite of safe.</p>" }) });

PTE.walk({ id: "w-ro1", title: "Finding the opening sentence", skill: "Reorder: topic sentences and reference words",
  item: { id: "w-ro1", type: "ro", title: "The printing press",
    items: ["Around 1450, Johannes Gutenberg developed a printing press with movable metal type.",
      "His invention made it possible to produce books far more quickly than by copying them by hand.",
      "As a result, the price of books fell, and printed material spread rapidly across Europe.",
      "This wider access to information contributed to major changes in religion, science and education."],
    links: ["‘His invention’ refers to Gutenberg’s printing press.", "‘As a result’ gives the effect of faster book production.", "‘This wider access to information’ summarises the spread of printed material."] },
  steps: WS(
    { txt: "<p>Read all the boxes quickly. The topic is the printing press.</p>" },
    { txt: "<p>Look for a sentence that makes sense on its own, with no pronouns or linkers pointing back.</p>", hl: [{ p: "Around 1450, Johannes Gutenberg", n: "A full name and a date: a typical opening" }] },
    { txt: "<p>Mark reference words: <i>His invention, As a result, This wider access</i>. Each needs an earlier sentence.</p>", hl: [{ p: "His invention", n: "Refers back to a person and an invention" }, { p: "As a result", n: "Needs a cause before it" }, { p: "This wider access", n: "Summarises an earlier idea" }] },
    { txt: "<p>The sentences with <i>His</i>, <i>As a result</i> and <i>This</i> cannot come first.</p>" },
    { txt: "<p>Order: Gutenberg → His invention → As a result → This wider access.</p>" },
    { txt: "<p>Review: start with the sentence that introduces the topic, then follow the chain of reference words.</p>" }) });

PTE.walk({ id: "w-ro2", title: "Following a logical sequence", skill: "Reorder: process and chronological markers",
  item: { id: "w-ro2", type: "ro", title: "How a bill becomes law",
    items: ["In many parliaments, a proposed law, called a bill, must pass through several stages.",
      "First, it is introduced and its main principles are debated.",
      "Next, a committee examines the bill in detail and may suggest amendments.",
      "The amended version is then voted on by the whole parliament.",
      "Only after it has been approved, and usually formally signed, does the bill become law."],
    links: ["‘it’ refers to the bill; ‘First’ begins the sequence of stages.", "‘Next’ continues the sequence.", "‘The amended version’ refers to the bill after the committee’s amendments.", "‘Only after it has been approved’ completes the process."] },
  steps: WS(
    { txt: "<p>The boxes describe a process. Sequence markers will be decisive.</p>" },
    { txt: "<p>Find the general statement that names the topic.</p>", hl: [{ p: "must pass through several stages", n: "Introduces the process" }] },
    { txt: "<p>Mark the sequence: <i>First → Next → then → Only after</i>. Also note ‘The amended version’, which needs amendments to be mentioned earlier.</p>", hl: [{ p: "First,", n: "Step 1" }, { p: "Next,", n: "Step 2" }, { p: "The amended version", n: "Needs the committee’s amendments before it" }] },
    { txt: "<p>‘Only after it has been approved’ must be last: approval is the final stage.</p>" },
    { txt: "<p>Order: introduction → First → Next → vote → becomes law.</p>" },
    { txt: "<p>Review: in process texts, combine sequence markers with logic — you cannot vote on an amended version before it has been amended.</p>" }) });

PTE.walk({ id: "w-ro3", title: "Pairs before the whole order", skill: "Reorder: securing partial credit with pairs",
  item: { id: "w-ro3", type: "ro", title: "A new species",
    items: ["In 2014, researchers working in a remote forest noticed a small frog with an unusual call.",
      "Recordings of the call did not match any species in existing databases.",
      "Genetic tests later confirmed that the frog was new to science.",
      "The discovery shows how much remains unknown, even about relatively well-studied groups of animals."],
    links: ["‘the call’ refers to the unusual call in sentence 1.", "‘later’ follows the recordings; genetic tests confirmed what the recordings suggested.", "‘The discovery’ summarises the whole story."] },
  steps: WS(
    { txt: "<p>If the full order seems difficult, look for pairs you are sure about: each correct adjacent pair earns one point.</p>" },
    { txt: "<p>Pair 1: ‘an unusual call’ → ‘Recordings of the call’.</p>", hl: [{ p: "an unusual call", n: "First mention" }, { p: "Recordings of the call", n: "Refers back with ‘the’" }] },
    { txt: "<p>Pair 2: ‘did not match any species’ → ‘Genetic tests later confirmed’. The tests check what the recordings suggested.</p>", hl: [{ p: "later confirmed", n: "Time marker: after the recordings" }] },
    { txt: "<p>‘The discovery’ summarises everything, so it comes last.</p>", hl: [{ p: "The discovery", n: "A summarising noun: usually at the end" }] },
    { txt: "<p>Order: frog noticed → recordings → genetic tests → the discovery.</p>" },
    { txt: "<p>Review: <i>a</i> introduces something new; <i>the</i> refers to something already mentioned. This article change is a strong clue.</p>" }) });

PTE.walk({ id: "w-dd1", title: "Predict the part of speech", skill: "Drag and drop: grammar first, then meaning",
  item: { id: "w-dd1", type: "dd", title: "Bees and crops", gt: ["form", "grammar", "vocab"],
    text: "Bees play a {{crucial}} role in agriculture by pollinating many crops. However, their numbers have {{declined}} in several regions because of habitat loss, disease and pesticides. Farmers increasingly plant wild flowers to {{attract}} bees back to their fields.",
    bank: ["crucially", "decline", "attraction"],
    ex: ["Before the noun <i>role</i> we need an adjective: <b>crucial</b>.", "Present perfect: have <b>declined</b>.", "<b>to attract</b> — infinitive of purpose."] },
  steps: WS(
    { txt: "<p>Read the passage and the word bank. There are more words than gaps.</p>" },
    { txt: "<p>For each gap, look at the words around it.</p>", hl: [{ p: "role in agriculture", n: "A noun follows the gap" }, { p: "their numbers have", n: "Auxiliary ‘have’ before the gap" }, { p: "bees back to their fields", n: "Object after the gap" }] },
    { txt: "<p>Gap 1: adjective before a noun. Gap 2: past participle after <i>have</i>. Gap 3: verb after <i>to</i> (purpose).</p>" },
    { txt: "<p>Eliminate wrong forms: <i>crucially</i> (adverb), <i>decline</i> (base form), <i>attraction</i> (noun).</p>" },
    { txt: "<p>Answers: <b>crucial — declined — attract</b>.</p>" },
    { txt: "<p>Review: distractors in drag-and-drop are often the same word family. Identify the part of speech first.</p>" }) });

PTE.walk({ id: "w-dd2", title: "Collocation in a short text", skill: "Drag and drop: verb–noun and adjective–noun pairs",
  item: { id: "w-dd2", type: "dd", title: "Clinical trials", gt: ["colloc", "colloc", "colloc"],
    text: "Before a new medicine is approved, researchers must {{conduct}} clinical trials to test whether it is safe and effective. The results are then {{submitted}} to regulators, who decide whether the benefits outweigh the {{potential}} risks.",
    bank: ["make", "given", "possibly"],
    ex: ["<b>conduct trials</b> (not make trials).", "Results are <b>submitted</b> to regulators (officially presented).", "<b>potential risks</b>: an adjective before a noun."] },
  steps: WS(
    { txt: "<p>A short scientific text. Several bank words could fit grammatically.</p>" },
    { txt: "<p>Identify the noun each gap connects with.</p>", hl: [{ p: "clinical trials", n: "Which verb goes with ‘trials’?" }, { p: "to regulators", n: "Results are ___ to regulators" }] },
    { txt: "<p>Think of collocations: conduct trials; submit results to; potential risks.</p>" },
    { txt: "<p>Eliminate <i>make</i> (wrong collocation), <i>given</i> (less precise for official documents) and <i>possibly</i> (adverb).</p>" },
    { txt: "<p>Answers: <b>conduct — submitted — potential</b>.</p>" },
    { txt: "<p>Review: academic texts use precise verbs (<i>conduct, submit, approve</i>). Learn them with their nouns.</p>" }) });

PTE.walk({ id: "w-dd3", title: "Linking words in context", skill: "Drag and drop: contrast and addition",
  item: { id: "w-dd3", type: "dd", title: "Remote work", gt: ["link", "link", "vocab"],
    text: "Remote work can save employees hours of commuting each week. {{However}}, some workers report feeling isolated from their colleagues. Many companies {{therefore}} combine home working with regular office days, an arrangement often called {{hybrid}} working.",
    bank: ["Moreover", "despite", "remote"],
    ex: ["A disadvantage follows an advantage: <b>However</b>. <i>Moreover</i> would add a similar point.", "The companies’ decision is a result of both points: <b>therefore</b>.", "The usual term is <b>hybrid</b> working (a mix of home and office)."] },
  steps: WS(
    { txt: "<p>The passage presents an advantage, a disadvantage and a solution.</p>" },
    { txt: "<p>Notice the relationship between the sentences.</p>", hl: [{ p: "save employees hours", n: "Advantage" }, { p: "feeling isolated", n: "Disadvantage → contrast needed" }] },
    { txt: "<p>Gap 1 links advantage → disadvantage (contrast). Gap 2 shows a conclusion (result). Gap 3 needs the name of the arrangement.</p>" },
    { txt: "<p>Eliminate <i>Moreover</i> (addition), <i>despite</i> (needs a noun after it) and <i>remote</i> (not a combination).</p>" },
    { txt: "<p>Answers: <b>However — therefore — hybrid</b>.</p>" },
    { txt: "<p>Review: identify the logical relationship (contrast, result, addition, example) before choosing a linker.</p>" }) });

PTE.walk({ id: "w-mcs1", title: "Main idea", skill: "Single Answer: summary questions",
  item: { id: "w-mcs1", type: "mcs", title: "Urban beekeeping", sk: ["comp"],
    text: "Beekeeping has become popular in many cities, with hives appearing on rooftops and in community gardens. Supporters see urban hives as a way to help struggling bee populations. However, some ecologists warn that adding large numbers of honeybees can increase competition for flowers with wild bees, which are often more at risk. They argue that planting more flowers and reducing pesticide use would do more to support pollinators than simply adding hives.",
    q: "Which statement best summarises the passage?",
    options: ["Urban beekeeping is popular, but planting flowers may help pollinators more than adding hives.", "Honeybees are more at risk than wild bees.", "Cities should ban beekeeping.", "Pesticides are not used in cities."], answer: 0,
    ex: ["Correct: it includes the trend and the ecologists’ main argument.", "Reversed: wild bees are ‘often more at risk’.", "Too extreme: nobody proposes a ban.", "Unsupported."] },
  steps: WS(
    { txt: "<p>The question asks for the best summary: the answer must cover the whole passage, not one detail.</p>", hl: [{ p: "best summarises", n: "Whole-passage question" }] },
    { txt: "<p>Identify the structure: a trend → a positive view → <i>However</i> → a warning and an alternative.</p>", hl: [{ p: "However", n: "The main argument follows" }] },
    { txt: "<p>The final sentence contains the ecologists’ recommendation — the key point.</p>", hl: [{ p: "would do more to support pollinators", n: "Main conclusion" }] },
    { txt: "<p>Eliminate B (reversed), C (extreme) and D (unsupported).</p>", elim: [1, 2, 3] },
    { txt: "<p>Choose <b>A</b>.</p>" },
    { txt: "<p>Review: a good summary includes the topic and the main argument, often found after <i>However</i>.</p>" }) });

PTE.walk({ id: "w-mcs2", title: "Inference", skill: "Single Answer: what must be true",
  item: { id: "w-mcs2", type: "mcs", title: "A library survey", sk: ["inference"],
    text: "A survey of a city’s public libraries found that visits on weekday mornings had fallen by a third over five years, while visits on weekday evenings and Saturdays had risen. During the same period, the number of residents working full-time had increased. Library managers are now considering changing their opening hours.",
    q: "What can be inferred from the passage?",
    options: ["Managers may extend evening and weekend opening because that is when demand is growing.", "Libraries will close on Saturdays.", "Fewer people work full-time than five years ago.", "Morning visits have doubled."], answer: 0,
    ex: ["Correct inference: visits are rising in the evenings and on Saturdays, and managers are considering new hours.", "Contradicted: Saturday visits have risen.", "Contradicted: full-time work increased.", "Contradicted: morning visits fell."] },
  steps: WS(
    { txt: "<p>An inference question: the answer is not stated, but it must follow logically from the text.</p>", hl: [{ p: "inferred", n: "Read between the lines" }] },
    { txt: "<p>Collect the facts: mornings down, evenings and Saturdays up, more full-time workers, managers considering changes.</p>", hl: [{ p: "had fallen by a third", n: "Mornings: down" }, { p: "had risen", n: "Evenings and Saturdays: up" }, { p: "considering changing their opening hours", n: "Possible action" }] },
    { txt: "<p>Connect them: more people work during the day, so demand shifts to evenings and weekends.</p>" },
    { txt: "<p>Eliminate B, C and D: each contradicts a stated fact.</p>", elim: [1, 2, 3] },
    { txt: "<p>Choose <b>A</b>.</p>" },
    { txt: "<p>Review: a valid inference combines facts from the passage; it never contradicts them.</p>" }) });

PTE.walk({ id: "w-mcs3", title: "The meaning of a highlighted expression", skill: "Single Answer: figurative language",
  item: { id: "w-mcs3", type: "mcs", title: "A double-edged sword", sk: ["vocab", "inference"],
    text: "Social media has transformed political campaigns. Candidates can reach millions of voters directly, without relying on newspapers or television. Yet the same tools allow false stories to spread quickly and make it easy to target voters with misleading messages. For democracies, social media has become a <b>double-edged sword</b>.",
    q: "What does the highlighted expression suggest about social media?",
    options: ["It brings both important benefits and serious risks.", "It is used mainly for violence.", "It is completely harmful to democracy.", "It is too expensive for candidates."], answer: 0,
    ex: ["Correct: a double-edged sword cuts both ways — it has advantages and disadvantages, as the passage shows.", "Literal misreading of the idiom.", "Extreme: the passage also lists benefits.", "Unsupported."] },
  steps: WS(
    { txt: "<p>The question focuses on an expression. Its meaning must fit the whole passage.</p>", hl: [{ p: "double-edged sword", n: "The expression to interpret" }] },
    { txt: "<p>Find the two sides of the argument in the passage.</p>", hl: [{ p: "reach millions of voters directly", n: "Benefit" }, { p: "allow false stories to spread quickly", n: "Risk" }] },
    { txt: "<p>The word <i>Yet</i> joins a benefit and a risk — exactly the meaning of a sword with two cutting edges.</p>", hl: [{ p: "Yet", n: "Contrast between benefit and risk" }] },
    { txt: "<p>Eliminate B (literal), C (extreme) and D (unsupported).</p>", elim: [1, 2, 3] },
    { txt: "<p>Choose <b>A</b>.</p>" },
    { txt: "<p>Review: idioms are rarely literal. Use the surrounding sentences to confirm the meaning.</p>" }) });
