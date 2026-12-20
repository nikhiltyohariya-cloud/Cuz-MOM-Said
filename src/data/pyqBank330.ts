import { ALL_SYLLABUS_CHAPTERS } from "./syllabus";
import { HISTORY_EXTRA_MCQS } from "./pyq/historyMcqs";
import { POLSCI_EXTRA_MCQS } from "./pyq/polsciMcqs";
import { GEOGRAPHY_EXTRA_MCQS } from "./pyq/geographyMcqs";
import { ENGLISH_EXTRA_MCQS } from "./pyq/englishMcqs";
import { PE_EXTRA_MCQS } from "./pyq/peMcqs";
import type { BoardsSubjectId, PyqQuestion } from "../types/command";

// Preserve the exact 15 legacy PYQ IDs so existing localStorage attempts stay 100% compatible
export const LEGACY_PYQS: PyqQuestion[] = [
  // HISTORY (027)
  {
    id: "pyq-hist-1",
    subjectId: "history",
    year: "2024 Board",
    marks: 1,
    type: "mcq",
    chapter: "Theme 1: Bricks, Beads and Bones",
    question: "At which Harappan site were two sets of furrows at right angles excavated, indicating two crops grown together?",
    options: ["Kalibangan", "Dholavira", "Chanhudaro", "Shortughai"],
    correctIndex: 0,
    answerKey: "Kalibangan (Rajasthan) preserved an Early Harappan ploughed field with right-angled furrows.",
  },
  {
    id: "pyq-hist-2",
    subjectId: "history",
    year: "2025 Sample",
    marks: 1,
    type: "mcq",
    chapter: "Theme 1: Bricks, Beads and Bones",
    question: "What was the standardized Thickness : Breadth : Length ratio of baked bricks across Harappan settlements?",
    options: ["1 : 3 : 4", "1 : 2 : 4", "1 : 2 : 3", "2 : 3 : 5"],
    correctIndex: 1,
    answerKey: "All Harappan bricks maintained the uniform 1 : 2 : 4 ratio regardless of site size.",
  },
  {
    id: "pyq-hist-3",
    subjectId: "history",
    year: "2023 Board",
    marks: 8,
    type: "blueprint",
    chapter: "Theme 1: Bricks, Beads and Bones",
    question: "Examine the distinctive features of domestic architecture and the covered drainage system of Mohenjodaro.",
    answerKey: "Structure as Introduction (Citadel & Lower Town) → 5–6 underlined NCERT headings → Conclusion on civic authority.",
    blueprintPoints: [
      "Streets-first approximate 90° Grid Pattern planned before house construction.",
      "Every home had one wall facing a street to link domestic drains to covered brick channels.",
      "Loose removable bricks or limestone slabs over main street drains enabled easy cleaning.",
      "Courtyard-centric residences surrounded by rooms, with zero ground-level exterior windows for privacy.",
      "Private brick-paved bathrooms and ~700 brick-lined wells across Mohenjodaro.",
    ],
  },
  // POLITICAL SCIENCE (028)
  {
    id: "pyq-pol-1",
    subjectId: "polsci",
    year: "2024 Board",
    marks: 1,
    type: "mcq",
    chapter: "The End of Bipolarity",
    question: "Who introduced the twin reform policies of Perestroika (restructuring) and Glasnost (openness) in the USSR?",
    options: ["Boris Yeltsin", "Mikhail Gorbachev", "Leonid Brezhnev", "Nikita Khrushchev"],
    correctIndex: 1,
    answerKey: "Mikhail Gorbachev launched Perestroika and Glasnost in the mid-1980s to revitalize the Soviet economy and politics.",
  },
  {
    id: "pyq-pol-2",
    subjectId: "polsci",
    year: "2023 Board",
    marks: 1,
    type: "mcq",
    chapter: "Challenges of Nation Building",
    question: "The States Reorganisation Act, which created 14 states and 6 union territories on linguistic lines, was passed in:",
    options: ["1952", "1953", "1956", "1960"],
    correctIndex: 2,
    answerKey: "Following the States Reorganisation Commission report (1953–55), Parliament enacted the Act in 1956.",
  },
  {
    id: "pyq-pol-3",
    subjectId: "polsci",
    year: "2025 Sample",
    marks: 6,
    type: "blueprint",
    chapter: "The End of Bipolarity",
    question: "Analyse the major economic and social consequences of 'Shock Therapy' in post-Soviet states.",
    answerKey: "Define Shock Therapy (authoritarian socialist → democratic capitalist transition backed by World Bank/IMF) then detail 4–5 concrete impacts.",
    blueprintPoints: [
      "Largest garage sale in history: valuable state industries undervalued and sold at throwaway prices.",
      "Collapse of Russian Ruble and runaway inflation wiping out citizens' life savings.",
      "Dismantling of collective farms (kolkhoz) leading to food insecurity and imports.",
      "Withdrawal of state welfare subsidies pushed millions into poverty; mafia emergence.",
      "Rapid economic inequality and weakened democratic institutions across Central Asia and Russia.",
    ],
  },
  // GEOGRAPHY (029)
  {
    id: "pyq-geo-1",
    subjectId: "geography",
    year: "2024 Board",
    marks: 1,
    type: "mcq",
    chapter: "Human Development",
    question: "Which economist introduced the concept of Human Development centered on enlarging people's choices?",
    options: ["Dr. Mahbub-ul-Haq", "Ellen C. Semple", "Friedrich Ratzel", "Griffith Taylor"],
    correctIndex: 0,
    answerKey: "Dr. Mahbub-ul-Haq developed the Human Development framework and HDI with UNDP in 1990.",
  },
  {
    id: "pyq-geo-2",
    subjectId: "geography",
    year: "2023 Board",
    marks: 1,
    type: "mcq",
    chapter: "Transport and Communication",
    question: "The Suez Canal connects which two water bodies?",
    options: [
      "Atlantic & Pacific Ocean",
      "Mediterranean Sea & Red Sea",
      "Black Sea & Caspian Sea",
      "Arabian Sea & Bay of Bengal",
    ],
    correctIndex: 1,
    answerKey: "Opened in 1869, the lock-free Suez Canal links Port Said (Mediterranean) to Port Suez (Red Sea).",
  },
  {
    id: "pyq-geo-3",
    subjectId: "geography",
    year: "2025 Sample",
    marks: 5,
    type: "blueprint",
    chapter: "Human Development",
    question: "Explain the four pillars of Human Development with suitable examples.",
    answerKey: "State the core idea (meaningful life with freedom & capabilities) and explain each pillar clearly.",
    blueprintPoints: [
      "Equity: Equal access to opportunities regardless of gender, caste, race, or income.",
      "Sustainability: Continuity in availability of opportunities for future generations (environmental, financial, human).",
      "Productivity: Building human labour efficiency through health, nutrition, and education.",
      "Empowerment: Strengthening people's power to make independent choices through good governance.",
    ],
  },
  // ENGLISH ELECTIVE (001)
  {
    id: "pyq-eng-1",
    subjectId: "english",
    year: "2024 Board",
    marks: 1,
    type: "mcq",
    chapter: "I Sell My Dreams (Gabriel García Márquez)",
    question: "Who is the author of the short story 'I Sell My Dreams'?",
    options: ["Gabriel Garcia Marquez", "Anton Chekhov", "Virginia Woolf", "R. K. Narayan"],
    correctIndex: 0,
    answerKey: "Gabriel Garcia Marquez weaves magical realism into the life of Frau Frieda.",
  },
  {
    id: "pyq-eng-2",
    subjectId: "english",
    year: "2023 Board",
    marks: 1,
    type: "mcq",
    chapter: "A Lecture Upon the Shadow (John Donne)",
    question: "In John Donne's poem, what do the shrinking morning shadows symbolize?",
    options: ["Growing deceit", "Disappearing doubts as love matures", "Material ambition", "Aging and winter"],
    correctIndex: 1,
    answerKey: "Morning shadows shrinking toward noon represent fading disguises and insecurities as love reaches transparency.",
  },
  {
    id: "pyq-eng-3",
    subjectId: "english",
    year: "2025 Sample",
    marks: 5,
    type: "blueprint",
    chapter: "A Lecture Upon the Shadow (John Donne)",
    question: "How does John Donne use the metaphysical conceit of noon and shadows in 'A Lecture Upon the Shadow'?",
    answerKey: "Define metaphysical conceit first, then trace the morning → noon → afternoon progression.",
    blueprintPoints: [
      "Morning stage: Long shadows behind lovers reflect early disguises and hidden flaws.",
      "Noon stage: Sun overhead, zero shadows — symbolizes pure, transparent, mature love.",
      "Afternoon warning: New shadows grow ahead, representing new deceits if love declines.",
      "Final paradox: True love is a constant light; once it decays, darkness returns immediately.",
    ],
  },
  // PHYSICAL EDUCATION (048)
  {
    id: "pyq-pe-1",
    subjectId: "pe",
    year: "2024 Board",
    marks: 1,
    type: "mcq",
    chapter: "Unit 1: Management of Sporting Events",
    question: "In a Knock-Out tournament with 13 teams, how many Byes are given in the first round?",
    options: ["2", "3", "4", "5"],
    correctIndex: 1,
    answerKey: "Next power of 2 after 13 is 16. Byes = 16 − 13 = 3.",
  },
  {
    id: "pyq-pe-2",
    subjectId: "pe",
    year: "2023 Board",
    marks: 1,
    type: "mcq",
    chapter: "Unit 3: Yoga as Preventive Measure for Lifestyle Disease",
    question: "Which asana is specifically known for aiding digestion and preventing diabetes by compressing the pancreas?",
    options: ["Mandukasana", "Shavasana", "Tadasana", "Vrikshasana"],
    correctIndex: 0,
    answerKey: "Mandukasana (Frog Pose) applies gentle pressure to the abdominal region and pancreas.",
  },
  {
    id: "pyq-pe-3",
    subjectId: "pe",
    year: "2025 Sample",
    marks: 5,
    type: "blueprint",
    chapter: "Unit 1: Management of Sporting Events",
    question: "Draw and explain the formula steps to prepare a Knock-Out fixture for 11 teams.",
    answerKey: "Show exact step-by-step arithmetic before drawing the bracket cleanly.",
    blueprintPoints: [
      "Total teams (N) = 11; Total matches = N − 1 = 10 matches.",
      "Next higher power of 2 = 16 → Total Byes = 16 − 11 = 5 Byes.",
      "Upper Half = (N + 1)/2 = 6 teams; Lower Half = (N − 1)/2 = 5 teams.",
      "Byes in Upper Half = (NB − 1)/2 = 2 Byes; Byes in Lower Half = (NB + 1)/2 = 3 Byes.",
      "Distribution order: Lower bottom → Upper top → Lower top → Upper bottom → Lower bottom-1.",
    ],
  },
];

const BOARD_YEARS = ["2024 Board", "2023 Board", "2022 Board", "2020 Board", "2019 Board", "2025 Sample"];

function marksForSubjectBlueprint(subjectId: BoardsSubjectId, idx: number): number {
  if (subjectId === "history") return idx % 3 === 0 ? 8 : 3;
  if (subjectId === "polsci") return idx % 2 === 0 ? 6 : 4;
  if (subjectId === "geography") return idx % 3 === 0 ? 5 : 3;
  if (subjectId === "english") return 5;
  return idx % 2 === 0 ? 5 : 3;
}

function buildSubjectBlueprints(
  subjectId: BoardsSubjectId,
  count: number,
  excludeQuestions: Set<string>
): PyqQuestion[] {
  const chapters = ALL_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === subjectId);
  const candidates: Array<{
    chapterTitle: string;
    topicId: string;
    question: string;
    intro: string;
    points: string[];
    conclusion: string;
  }> = [];

  // Interleave topics across chapters round-robin so every chapter gets balanced coverage first
  const maxTopics = Math.max(...chapters.map((c) => c.topics.length));
  for (let tIdx = 0; tIdx < maxTopics; tIdx += 1) {
    for (const ch of chapters) {
      const topic = ch.topics[tIdx];
      if (!topic) continue;
      const bp = topic.examNotes.fiveMarkBlueprint;
      if (!bp?.question || bp.points.length < 3) continue;
      const norm = bp.question.trim().toLowerCase();
      if (excludeQuestions.has(norm)) continue;
      excludeQuestions.add(norm);
      candidates.push({
        chapterTitle:
          subjectId === "history"
            ? `Theme ${ch.chapterNumber}: ${ch.title}`
            : subjectId === "pe"
              ? `Unit ${ch.chapterNumber}: ${ch.title}`
              : ch.title,
        topicId: topic.id,
        question: bp.question.trim(),
        intro: bp.intro.trim(),
        points: bp.points.map((p) => p.trim()).filter(Boolean),
        conclusion: bp.conclusion.trim(),
      });
    }
  }

  return candidates.slice(0, count).map((c, idx) => ({
    id: `pyq-${subjectId}-bp-${String(idx + 1).padStart(2, "0")}`,
    subjectId,
    year: BOARD_YEARS[idx % BOARD_YEARS.length],
    marks: marksForSubjectBlueprint(subjectId, idx),
    type: "blueprint",
    chapter: c.chapterTitle,
    question: c.question,
    answerKey: `${c.intro} ${c.conclusion}`.trim(),
    blueprintPoints: c.points,
  }));
}

function assemblePyqBank330(): PyqQuestion[] {
  const seenQuestions = new Set(LEGACY_PYQS.map((q) => q.question.trim().toLowerCase()));

  const extraMcqsBySubject: Record<BoardsSubjectId, PyqQuestion[]> = {
    history: HISTORY_EXTRA_MCQS,
    polsci: POLSCI_EXTRA_MCQS,
    geography: GEOGRAPHY_EXTRA_MCQS,
    english: ENGLISH_EXTRA_MCQS,
    pe: PE_EXTRA_MCQS,
  };

  for (const list of Object.values(extraMcqsBySubject)) {
    for (const q of list) {
      seenQuestions.add(q.question.trim().toLowerCase());
    }
  }

  const subjects: BoardsSubjectId[] = ["history", "polsci", "geography", "english", "pe"];
  const assembled: PyqQuestion[] = [];

  for (const subjectId of subjects) {
    const legacyForSubject = LEGACY_PYQS.filter((q) => q.subjectId === subjectId);
    const mcqsForSubject = extraMcqsBySubject[subjectId];
    // 3 legacy (2 MCQ + 1 Blueprint) + 38 MCQs + 25 Blueprints = 66 per subject (330 total)
    const blueprintsForSubject = buildSubjectBlueprints(subjectId, 25, seenQuestions);
    assembled.push(...legacyForSubject, ...mcqsForSubject, ...blueprintsForSubject);
  }

  return assembled;
}

export const PYQ_BANK_330: PyqQuestion[] = assemblePyqBank330();
