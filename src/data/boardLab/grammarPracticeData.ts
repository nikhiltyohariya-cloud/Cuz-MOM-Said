export type GrammarCategoryId =
  | "editing"
  | "cloze"
  | "transformation"
  | "reported-speech"
  | "clauses"
  | "reordering";

export interface GrammarCategoryConfig {
  id: GrammarCategoryId;
  label: string;
  description: string;
}

export const GRAMMAR_CATEGORIES: GrammarCategoryConfig[] = [
  {
    id: "editing",
    label: "Editing & Error Fix",
    description: "Spot the grammatical error in each sentence and apply the accurate board-exam correction.",
  },
  {
    id: "cloze",
    label: "Gap-Filling / Cloze",
    description: "Complete contextual CBSE passages using exact determiners, modals, tenses, and prepositions.",
  },
  {
    id: "transformation",
    label: "Transformation & Voice",
    description: "Convert Active/Passive voice, Degrees of Comparison, and Conditional inversions cleanly.",
  },
  {
    id: "reported-speech",
    label: "Reported Speech",
    description: "Master direct-to-indirect narration shifts across statements, questions, and commands.",
  },
  {
    id: "clauses",
    label: "Clauses & Connectors",
    description: "Combine ideas accurately using noun, relative, and adverbial subordinating clauses.",
  },
  {
    id: "reordering",
    label: "Sentence Reordering",
    description: "Assemble jumbled CBSE syntax segments into grammatically sound formal prose.",
  },
];

export interface GrammarExercise {
  id: string;
  category: GrammarCategoryId;
  difficulty: "Foundation" | "Board Standard" | "Honours";
  prompt: string;
  sentence: string;
  hint?: string;
  options: string[];
  correctIndex: number;
  acceptedTextAnswers?: string[];
  ruleExplanation: string;
}

export const GRAMMAR_EXERCISES: GrammarExercise[] = [
  // 1. Editing & Error Correction (6)
  {
    id: "gram-edit-1",
    category: "editing",
    difficulty: "Board Standard",
    prompt: "Choose the accurate correction for the underlined grammatical error:",
    sentence: "Neither the historian nor the archivists [was aware] of the missing 1946 correspondence.",
    hint: "Rule of Proximity with 'Neither... nor...'",
    options: ["were aware", "is aware", "has been aware", "was been aware"],
    correctIndex: 0,
    acceptedTextAnswers: ["were aware"],
    ruleExplanation:
      "When two subjects are joined by 'neither... nor...', the verb agrees with the nearer subject ('archivists', plural) -> 'were aware'.",
  },
  {
    id: "gram-edit-2",
    category: "editing",
    difficulty: "Foundation",
    prompt: "Identify the correct verb form to replace the bracketed error:",
    sentence: "Each of the seventy-one NCERT chapters [contain] essential primary-source excerpts.",
    hint: "'Each of + plural noun' takes a singular verb.",
    options: ["contains", "have contained", "are containing", "were containing"],
    correctIndex: 0,
    acceptedTextAnswers: ["contains"],
    ruleExplanation:
      "Distributive pronouns like 'Each', 'Everyone', and 'Neither' always take a singular verb ('contains').",
  },
  {
    id: "gram-edit-3",
    category: "editing",
    difficulty: "Board Standard",
    prompt: "Select the grammatically sound correction for the tense error:",
    sentence: "By the time the Cabinet Mission arrived in March 1946, negotiations [have already stalled] twice.",
    hint: "Earlier past action preceding a simple past event.",
    options: ["had already stalled", "has already stalled", "are already stalling", "were already stall"],
    correctIndex: 0,
    acceptedTextAnswers: ["had already stalled"],
    ruleExplanation:
      "An event completed before another past event ('arrived') requires the Past Perfect tense ('had already stalled').",
  },
  {
    id: "gram-edit-4",
    category: "editing",
    difficulty: "Board Standard",
    prompt: "Fix the preposition and tense error in the bracketed segment:",
    sentence: "She has been preparing her Geography map portfolio [since three weeks].",
    hint: "Period of time vs. point of time.",
    options: ["for three weeks", "from three weeks", "until three weeks", "by three weeks"],
    correctIndex: 0,
    acceptedTextAnswers: ["for three weeks"],
    ruleExplanation:
      "Use 'for' with a duration/period of time ('for three weeks'), and 'since' only with a fixed starting point (e.g., 'since Monday').",
  },
  {
    id: "gram-edit-5",
    category: "editing",
    difficulty: "Honours",
    prompt: "Correct the dangling/correlative error in the bracketed phrase:",
    sentence: "Scarcely had the bell rung [than] the examinees opened their question booklets.",
    hint: "Correlative pair for 'Scarcely / Hardly'",
    options: ["when", "then", "since", "unless"],
    correctIndex: 0,
    acceptedTextAnswers: ["when"],
    ruleExplanation:
      "'No sooner' pairs with 'than', whereas 'Hardly' and 'Scarcely' strictly pair with 'when'.",
  },
  {
    id: "gram-edit-6",
    category: "editing",
    difficulty: "Board Standard",
    prompt: "Choose the accurate replacement for the faulty comparative:",
    sentence: "Gandhi's Champaran inquiry proved far [more effective] as earlier petitions.",
    hint: "Correlative conjunction for comparative degree.",
    options: ["more effective than", "most effective than", "effective as", "more effective to"],
    correctIndex: 0,
    acceptedTextAnswers: ["more effective than"],
    ruleExplanation:
      "Comparative adjectives ('more effective') take 'than', whereas 'as... as' is reserved for the positive degree.",
  },

  // 2. Gap-Filling / Cloze (6)
  {
    id: "gram-cloze-1",
    category: "cloze",
    difficulty: "Foundation",
    prompt: "Fill the blank with the most appropriate determiner:",
    sentence: "Although _______ candidates attempted the 8-mark source question, few cited specific dates.",
    options: ["several", "much", "every", "little"],
    correctIndex: 0,
    acceptedTextAnswers: ["several"],
    ruleExplanation:
      "'Candidates' is a plural countable noun; 'several' fits plural countables, whereas 'much/little' are uncountable and 'every' requires singular.",
  },
  {
    id: "gram-cloze-2",
    category: "cloze",
    difficulty: "Board Standard",
    prompt: "Select the accurate modal verb expressing past unfulfilled obligation:",
    sentence: "The committee _______ verified the boundary coordinates before publishing the gazetteer.",
    options: ["ought to have", "must be", "shall have to", "might be"],
    correctIndex: 0,
    acceptedTextAnswers: ["ought to have"],
    ruleExplanation:
      "'Ought to have + past participle' expresses moral/procedural duty in the past that was neglected.",
  },
  {
    id: "gram-cloze-3",
    category: "cloze",
    difficulty: "Board Standard",
    prompt: "Choose the accurate preposition to complete the formal sentence:",
    sentence: "The speaker's measured argument was entirely consistent _______ archival records.",
    options: ["with", "to", "for", "upon"],
    correctIndex: 0,
    acceptedTextAnswers: ["with"],
    ruleExplanation:
      "'Consistent with' is the standard academic collocation meaning in agreement with.",
  },
  {
    id: "gram-cloze-4",
    category: "cloze",
    difficulty: "Honours",
    prompt: "Choose the correct subjunctive / conditional verb form:",
    sentence: "Had the Vijayanagara rulers fortified the northern frontier earlier, the outcome _______ different.",
    options: ["might have been", "will be", "would be", "has been"],
    correctIndex: 0,
    acceptedTextAnswers: ["might have been"],
    ruleExplanation:
      "Type-3 Inverted Conditional ('Had + S + V3') requires 'would/might/could have + V3' in the main clause.",
  },
  {
    id: "gram-cloze-5",
    category: "cloze",
    difficulty: "Foundation",
    prompt: "Select the correct article / zero-article option:",
    sentence: "_______ honesty shown by the young narrator won the respect of the entire village.",
    options: ["The", "An", "A", "Some"],
    correctIndex: 0,
    acceptedTextAnswers: ["the"],
    ruleExplanation:
      "Abstract nouns are normally uncountable without articles, EXCEPT when specified by a post-modifier ('shown by the young narrator') -> 'The honesty'.",
  },
  {
    id: "gram-cloze-6",
    category: "cloze",
    difficulty: "Board Standard",
    prompt: "Complete the phrasal verb in context:",
    sentence: "The historian refused to _______ the subtle contradictions in the royal chronicle.",
    options: ["gloss over", "gloss into", "gloss away", "gloss out"],
    correctIndex: 0,
    acceptedTextAnswers: ["gloss over"],
    ruleExplanation:
      "'Gloss over' is an idiomatic phrasal verb meaning to treat a flaw or contradiction superficially or ignore it.",
  },

  // 3. Transformation & Voice (6)
  {
    id: "gram-trans-1",
    category: "transformation",
    difficulty: "Board Standard",
    prompt: "Convert to Passive Voice without changing the tense:",
    sentence: "James Prinsep deciphered the Brahmi and Kharosthi scripts in 1838.",
    options: [
      "The Brahmi and Kharosthi scripts were deciphered by James Prinsep in 1838.",
      "The Brahmi and Kharosthi scripts are deciphered by James Prinsep in 1838.",
      "The Brahmi and Kharosthi scripts had been deciphered by James Prinsep in 1838.",
      "James Prinsep was deciphered by the Brahmi and Kharosthi scripts in 1838.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Simple Past Active ('deciphered') converts to Simple Past Passive ('were deciphered', plural matching compound subject 'scripts').",
  },
  {
    id: "gram-trans-2",
    category: "transformation",
    difficulty: "Honours",
    prompt: "Transform using 'No sooner... than' while keeping the original meaning:",
    sentence: "As soon as the Monsoon arrived, the canal reservoirs filled to capacity.",
    options: [
      "No sooner did the Monsoon arrive than the canal reservoirs filled to capacity.",
      "No sooner had the Monsoon arrived when the canal reservoirs filled to capacity.",
      "No sooner the Monsoon arrived than the canal reservoirs filled to capacity.",
      "No sooner did the Monsoon arrived than the canal reservoirs filled to capacity.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Negative inversion 'No sooner' places the auxiliary 'did' before the subject with the base verb 'arrive', paired strictly with 'than'.",
  },
  {
    id: "gram-trans-3",
    category: "transformation",
    difficulty: "Board Standard",
    prompt: "Rewrite removing 'too... to' using 'so... that':",
    sentence: "The Harappan script is too terse to be decoded easily without bilingual texts.",
    options: [
      "The Harappan script is so terse that it cannot be decoded easily without bilingual texts.",
      "The Harappan script is so terse that it could not be decoded easily without bilingual texts.",
      "The Harappan script is very terse to be decoded easily without bilingual texts.",
      "The Harappan script is so terse for it not to be decoded easily.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Present tense 'is too... to...' transforms into 'is so... that [subject] cannot...'.",
  },
  {
    id: "gram-trans-4",
    category: "transformation",
    difficulty: "Board Standard",
    prompt: "Convert into the Positive Degree without changing meaning:",
    sentence: "Mohenjodaro is one of the best-planned urban settlements of the Bronze Age.",
    options: [
      "Very few urban settlements of the Bronze Age are as well-planned as Mohenjodaro.",
      "No other urban settlement of the Bronze Age is as well-planned as Mohenjodaro.",
      "Some urban settlements of the Bronze Age are better planned than Mohenjodaro.",
      "Mohenjodaro is better planned than all urban settlements of the Bronze Age.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "'One of the + superlative' converts to 'Very few + plural noun + plural verb + as... as...' (not 'No other').",
  },
  {
    id: "gram-trans-5",
    category: "transformation",
    difficulty: "Honours",
    prompt: "Convert the affirmative assertion into an emphatic Negative sentence (meaning preserved):",
    sentence: "Only a disciplined daily schedule guarantees conflict-free syllabus mastery.",
    options: [
      "Nothing but a disciplined daily schedule guarantees conflict-free syllabus mastery.",
      "No other thing except a schedule cannot guarantee syllabus mastery.",
      "Never does a disciplined daily schedule guarantee conflict-free syllabus mastery.",
      "Not only a disciplined daily schedule fails to guarantee syllabus mastery.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "'Only' at the start transforms cleanly into 'Nothing but' (for things) or 'None but' (for persons) while retaining affirmative logic.",
  },
  {
    id: "gram-trans-6",
    category: "transformation",
    difficulty: "Foundation",
    prompt: "Convert the Imperative into Passive Voice:",
    sentence: "Annotate every primary source excerpt with its exact century.",
    options: [
      "Let every primary source excerpt be annotated with its exact century.",
      "Every primary source excerpt was annotated with its exact century.",
      "Let every primary source excerpt to be annotated with its exact century.",
      "Every primary source excerpt is being annotated with its exact century.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Imperative passive follows the structure: 'Let + object + be + V3 (past participle)'.",
  },

  // 4. Reported Speech (6)
  {
    id: "gram-rep-1",
    category: "reported-speech",
    difficulty: "Foundation",
    prompt: "Convert into Indirect Speech:",
    sentence: "The mentor said, 'Write three analytical points before quoting the passage.'",
    options: [
      "The mentor advised us to write three analytical points before quoting the passage.",
      "The mentor said that write three analytical points before quoting the passage.",
      "The mentor asked us that we write three analytical points before quoting the passage.",
      "The mentor advised us for writing three analytical points before quoting the passage.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Imperative advice converts to 'advised + object + to-infinitive' ('to write').",
  },
  {
    id: "gram-rep-2",
    category: "reported-speech",
    difficulty: "Board Standard",
    prompt: "Transform the Wh-question accurately into Indirect Speech:",
    sentence: "Meera asked her partner, 'Why did Bernier criticize Mughal land ownership yesterday?'",
    options: [
      "Meera asked her partner why Bernier had criticized Mughal land ownership the previous day.",
      "Meera asked her partner why did Bernier criticize Mughal land ownership yesterday.",
      "Meera asked her partner that why Bernier criticized Mughal land ownership the previous day.",
      "Meera asked her partner why Bernier has criticized Mughal land ownership the next day.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Wh-questions drop 'that' and 'did', shift subject before verb, backshift simple past -> past perfect ('had criticized'), and shift 'yesterday' -> 'the previous day'.",
  },
  {
    id: "gram-rep-3",
    category: "reported-speech",
    difficulty: "Honours",
    prompt: "Convert the universal truth/scientific statement into Indirect Speech:",
    sentence: "The Geography teacher explained, 'The Suez Canal links the Mediterranean and Red Sea at sea level.'",
    options: [
      "The Geography teacher explained that the Suez Canal links the Mediterranean and Red Sea at sea level.",
      "The Geography teacher explained that the Suez Canal had linked the Mediterranean and Red Sea.",
      "The Geography teacher asked if the Suez Canal linked the Mediterranean and Red Sea.",
      "The Geography teacher explained that the Suez Canal was linking the Mediterranean and Red Sea.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Universal geographical truths and unchanging facts retain the Simple Present tense ('links') even after a past reporting verb.",
  },
  {
    id: "gram-rep-4",
    category: "reported-speech",
    difficulty: "Board Standard",
    prompt: "Transform the Yes/No question into Reported Speech:",
    sentence: "The examiner asked, 'Have you labelled all five iron-ore mines on the outline map?'",
    options: [
      "The examiner asked whether I had labelled all five iron-ore mines on the outline map.",
      "The examiner asked whether had I labelled all five iron-ore mines on the outline map.",
      "The examiner asked that if I have labelled all five iron-ore mines on the outline map.",
      "The examiner told whether I labelled all five iron-ore mines on the outline map.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Yes/No questions take 'if/whether' with assertive word order ('I had labelled') and backshift Present Perfect -> Past Perfect.",
  },
  {
    id: "gram-rep-5",
    category: "reported-speech",
    difficulty: "Board Standard",
    prompt: "Convert the Exclamatory sentence into Indirect Speech:",
    sentence: "Rohan exclaimed, 'How intricate the waterworks of Hampi are!'",
    options: [
      "Rohan exclaimed with wonder that the waterworks of Hampi were very intricate.",
      "Rohan exclaimed that how intricate the waterworks of Hampi were.",
      "Rohan told with wonder how intricate are the waterworks of Hampi.",
      "Rohan asked how intricate the waterworks of Hampi had been.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "'How + adjective' exclamation becomes 'that [subject] + past verb + very + adjective', dropping 'how'.",
  },
  {
    id: "gram-rep-6",
    category: "reported-speech",
    difficulty: "Honours",
    prompt: "Convert the 'Let us' proposal into Indirect Speech:",
    sentence: "Arjun said to the study group, 'Let us revise all 12 History themes before Friday.'",
    options: [
      "Arjun suggested to the study group that they should revise all 12 History themes before Friday.",
      "Arjun ordered the study group to let us revise all 12 History themes before Friday.",
      "Arjun said that let them revise all 12 History themes before Friday.",
      "Arjun proposed the study group that they will revise all 12 History themes before Friday.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "'Let us' proposals convert to 'suggested/proposed to + object + that they should + V1'.",
  },

  // 5. Clauses & Connectors (6)
  {
    id: "gram-clause-1",
    category: "clauses",
    difficulty: "Foundation",
    prompt: "Combine the sentences using an appropriate Non-Defining Relative Clause:",
    sentence: "Amartya Sen wrote 'The Argumentative Indian'. He won the Nobel Prize in 1998.",
    options: [
      "Amartya Sen, who won the Nobel Prize in 1998, wrote 'The Argumentative Indian'.",
      "Amartya Sen, which won the Nobel Prize in 1998, wrote 'The Argumentative Indian'.",
      "Amartya Sen that won the Nobel Prize in 1998 wrote 'The Argumentative Indian'.",
      "Amartya Sen, whom won the Nobel Prize in 1998, wrote 'The Argumentative Indian'.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Non-defining clauses referring to people use 'who' (subject case) enclosed in commas—never 'that' or 'which'.",
  },
  {
    id: "gram-clause-2",
    category: "clauses",
    difficulty: "Board Standard",
    prompt: "Choose the correct Subordinating Conjunction of Concession:",
    sentence: "_______ the evidence from Harappan seals is plentiful, the script itself remains undeciphered.",
    options: ["Although", "Because", "Unless", "Provided that"],
    correctIndex: 0,
    acceptedTextAnswers: ["although"],
    ruleExplanation:
      "'Although' introduces an Adverb Clause of Concession contrasting two true facts; never pair 'although' with 'but' in the main clause.",
  },
  {
    id: "gram-clause-3",
    category: "clauses",
    difficulty: "Board Standard",
    prompt: "Select the accurate Noun Clause completing the formal claim:",
    sentence: "What historians debate most fiercely is _______.",
    options: [
      "whether Harappan society functioned as a single centralized state",
      "that did Harappan society function as a single centralized state",
      "whether did Harappan society functioned as a single state",
      "if was Harappan society a single centralized state",
    ],
    correctIndex: 0,
    ruleExplanation:
      "A Noun Clause acting as subject complement uses 'whether + S + V' in declarative (non-question) word order.",
  },
  {
    id: "gram-clause-4",
    category: "clauses",
    difficulty: "Honours",
    prompt: "Combine using an Adverbial Clause of Condition ('Lest'):",
    sentence: "Revise the map locations systematically. Otherwise you might confuse Kalibangan with Rakhigarhi.",
    options: [
      "Revise the map locations systematically lest you should confuse Kalibangan with Rakhigarhi.",
      "Revise the map locations systematically lest you will not confuse Kalibangan with Rakhigarhi.",
      "Revise the map locations systematically lest you must not confuse Kalibangan with Rakhigarhi.",
      "Revise the map locations systematically unless you should confuse Kalibangan with Rakhigarhi.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "'Lest' (= for fear that) is already negative (never add 'not') and takes 'should + V1' or the bare subjunctive.",
  },
  {
    id: "gram-clause-5",
    category: "clauses",
    difficulty: "Board Standard",
    prompt: "Identify the grammatically valid Participle Synthesis:",
    sentence: "She completed the 20-mark grammar drill. Then she immediately checked every rule note.",
    options: [
      "Having completed the 20-mark grammar drill, she immediately checked every rule note.",
      "Completing the 20-mark grammar drill, every rule note was checked by her.",
      "Having been completed the grammar drill, she checked every rule note.",
      "Completed the 20-mark grammar drill, she immediately checked every rule note.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Sequential actions by the SAME subject ('she') combine cleanly with the Perfect Participle ('Having + V3'), avoiding a dangling participle.",
  },
  {
    id: "gram-clause-6",
    category: "clauses",
    difficulty: "Foundation",
    prompt: "Select the accurate Relative Pronoun for possessive reference:",
    sentence: "The poet _______ essays explore childhood memory will open the literary festival.",
    options: ["whose", "who's", "whom", "which"],
    correctIndex: 0,
    acceptedTextAnswers: ["whose"],
    ruleExplanation:
      "'Whose' is the possessive relative determiner modifying 'essays'; 'who's' is a contraction for 'who is/has'.",
  },

  // 6. Sentence Reordering / Syntax (6)
  {
    id: "gram-reord-1",
    category: "reordering",
    difficulty: "Foundation",
    prompt: "Rearrange the segments into a coherent formal sentence:",
    sentence: "(P) accurate historical interpretation / (Q) requires both / (R) archaeological artefacts / (S) and critical textual scrutiny",
    options: [
      "Accurate historical interpretation requires both archaeological artefacts and critical textual scrutiny.",
      "Requires both accurate historical interpretation archaeological artefacts and critical textual scrutiny.",
      "Archaeological artefacts requires both accurate historical interpretation and critical textual scrutiny.",
      "Both requires accurate historical interpretation archaeological artefacts and critical textual scrutiny.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Subject ('Accurate historical interpretation') + transitive verb ('requires') + correlative object ('both X and Y').",
  },
  {
    id: "gram-reord-2",
    category: "reordering",
    difficulty: "Board Standard",
    prompt: "Choose the only syntactically valid ordering:",
    sentence: "(P) in his essays / (Q) Orwell demonstrates / (R) shapes political thought / (S) how careless language",
    options: [
      "In his essays, Orwell demonstrates how careless language shapes political thought.",
      "Orwell demonstrates how careless language in his essays shapes political thought.",
      "How careless language shapes political thought demonstrates Orwell in his essays.",
      "Orwell in his essays shapes political thought how careless language demonstrates.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Fronted prepositional phrase ('In his essays,') + S ('Orwell') + V ('demonstrates') + Noun Clause Object ('how careless language shapes political thought').",
  },
  {
    id: "gram-reord-3",
    category: "reordering",
    difficulty: "Honours",
    prompt: "Assemble the conditional reflection cleanly:",
    sentence: "(P) not only / (Q) does daily revision / (R) sharpen recall / (S) but it also calms exam anxiety",
    options: [
      "Not only does daily revision sharpen recall, but it also calms exam anxiety.",
      "Not only daily revision does sharpen recall, but it also calms exam anxiety.",
      "Daily revision not only does sharpen recall, but calms also exam anxiety.",
      "Does daily revision sharpen recall not only, but also it calms exam anxiety.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "When 'Not only' opens a sentence, auxiliary-subject inversion ('does daily revision') is mandatory before pairing with 'but... also'.",
  },
  {
    id: "gram-reord-4",
    category: "reordering",
    difficulty: "Board Standard",
    prompt: "Order the segments into standard academic prose:",
    sentence: "(P) preserved in libraries / (Q) rare vernacular pamphlets / (R) illuminate ordinary voices / (S) often omitted from state chronicles",
    options: [
      "Rare vernacular pamphlets preserved in libraries illuminate ordinary voices often omitted from state chronicles.",
      "Preserve in libraries rare vernacular pamphlets often omitted from state chronicles illuminate ordinary voices.",
      "Ordinary voices often omitted from state chronicles preserved in libraries illuminate rare vernacular pamphlets.",
      "Rare vernacular pamphlets illuminate often omitted from state chronicles ordinary voices preserved in libraries.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Head noun ('Rare vernacular pamphlets') + reduced relative modifier ('preserved in libraries') + verb ('illuminate') + modified object ('ordinary voices often omitted...').",
  },
  {
    id: "gram-reord-5",
    category: "reordering",
    difficulty: "Foundation",
    prompt: "Arrange into a balanced CBSE literary-analysis sentence:",
    sentence: "(P) through vivid sensory imagery / (Q) the poem contrasts / (R) fleeting human ambition / (S) with enduring nature",
    options: [
      "Through vivid sensory imagery, the poem contrasts fleeting human ambition with enduring nature.",
      "The poem contrasts with enduring nature fleeting human ambition through vivid sensory imagery.",
      "Fleeting human ambition contrasts the poem with enduring nature through vivid sensory imagery.",
      "Through vivid sensory imagery contrasts the poem fleeting human ambition with enduring nature.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "'Contrast X with Y' keeps the direct object ('fleeting human ambition') immediately before 'with enduring nature'.",
  },
  {
    id: "gram-reord-6",
    category: "reordering",
    difficulty: "Honours",
    prompt: "Assemble the complex sentence maintaining parallel structure:",
    sentence: "(P) to write concise essays / (Q) students must learn / (R) to evaluate evidence / (S) and to edit mercilessly",
    options: [
      "Students must learn to evaluate evidence, to write concise essays, and to edit mercilessly.",
      "To write concise essays students must learn evaluating evidence and edit mercilessly.",
      "Students must learn to evaluate evidence, write concise essays, and editing mercilessly.",
      "Students learn must to evaluate evidence, to write concise essays, and to edit mercilessly.",
    ],
    correctIndex: 0,
    ruleExplanation:
      "Parallel infinitives ('to evaluate...', 'to write...', 'and to edit...') preserve clean rhythm and syntactic symmetry.",
  },
];
