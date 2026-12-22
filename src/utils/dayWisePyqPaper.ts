import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type CommandChapter,
  type PlannerTask,
  type PyqQuestion,
} from "../types/command";
import { enumerateDateRangeIso } from "./commandDates";

export interface DayWisePyqPaper {
  dayNumber: number;
  date: string; // YYYY-MM-DD
  subjectId: BoardsSubjectId;
  subjectCode: string;
  subjectName: string;
  yearLabel: string;
  paperCode: string;
  paperTitle: string;
  round: 1 | 2 | 3;
  roundLabel: string;
  mcqQuestions: PyqQuestion[];
  blueprintQuestions: PyqQuestion[];
  questions: PyqQuestion[];
  totalMarks: number;
  estimatedMinutes: number;
}

const YEAR_PRIORITY = [
  "2025 Sample",
  "2024 Board",
  "2023 Board",
  "2022 Board",
  "2020 Board",
  "2019 Board",
];

// Exam-chronological subject order (earliest board first)
const EXAM_SUBJECT_ORDER: BoardsSubjectId[] = ["pe", "geography", "english", "polsci", "history"];

function sortQuestionsForPaper(questions: PyqQuestion[]): {
  mcqQuestions: PyqQuestion[];
  blueprintQuestions: PyqQuestion[];
  ordered: PyqQuestion[];
} {
  const mcqQuestions = questions.filter((q) => q.type === "mcq");
  const blueprintQuestions = questions
    .filter((q) => q.type === "blueprint")
    .sort((a, b) => a.marks - b.marks);
  return {
    mcqQuestions,
    blueprintQuestions,
    ordered: [...mcqQuestions, ...blueprintQuestions],
  };
}

function shortYearTag(yearLabel: string): string {
  const yr = yearLabel.match(/\d{4}/)?.[0] ?? "PYQ";
  return /sample/i.test(yearLabel) ? `${yr}-SP` : `${yr}-PYQ`;
}

function buildPaperLookup(questions: PyqQuestion[]): Map<BoardsSubjectId, Map<string, PyqQuestion[]>> {
  const bySubject = new Map<BoardsSubjectId, Map<string, PyqQuestion[]>>();
  for (const cfg of SUBJECT_CONFIGS) {
    bySubject.set(cfg.id, new Map());
  }
  for (const q of questions) {
    let yearMap = bySubject.get(q.subjectId);
    if (!yearMap) {
      yearMap = new Map();
      bySubject.set(q.subjectId, yearMap);
    }
    const list = yearMap.get(q.year) ?? [];
    list.push(q);
    yearMap.set(q.year, list);
  }
  return bySubject;
}

function getOrderedYearsForSubject(yearMap: Map<string, PyqQuestion[]>): string[] {
  const keys = Array.from(yearMap.keys());
  return keys.sort((a, b) => {
    const ia = YEAR_PRIORITY.indexOf(a);
    const ib = YEAR_PRIORITY.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return b.localeCompare(a);
  });
}

/**
 * Arranges inbuilt PYQs into one structured board question paper per day
 * across the Jan 1 – Mar 27, 2027 schedule:
 * - Days 1–30 (Round 1): Covers all 30 unique (subject × board year) papers
 *   (all 330/330 unique questions with zero duplicates).
 * - Days 31–60 (Round 2) & Days 61–86 (Round 3): Cycles through remaining
 *   upcoming board subjects (automatically dropping exams after their date).
 */
export function buildDayWisePyqSchedule(
  questions: PyqQuestion[],
  startIso = "2027-01-01",
  endIso = "2027-03-27"
): DayWisePyqPaper[] {
  const dates = enumerateDateRangeIso(startIso, endIso);
  const bySubject = buildPaperLookup(questions);
  const yearListBySubject = new Map<BoardsSubjectId, string[]>();
  const yearPtrBySubject = new Map<BoardsSubjectId, number>();

  for (const sub of EXAM_SUBJECT_ORDER) {
    const ym = bySubject.get(sub) ?? new Map();
    yearListBySubject.set(sub, getOrderedYearsForSubject(ym));
    yearPtrBySubject.set(sub, 0);
  }

  // Round 1 deck: exact 30 unique (subject, year) papers interleaved across subjects
  const round1Queue: Array<{ subjectId: BoardsSubjectId; yearLabel: string }> = [];
  const maxYears = Math.max(
    0,
    ...EXAM_SUBJECT_ORDER.map((s) => (yearListBySubject.get(s) ?? []).length)
  );
  for (let yIdx = 0; yIdx < maxYears; yIdx += 1) {
    for (const sub of EXAM_SUBJECT_ORDER) {
      const years = yearListBySubject.get(sub) ?? [];
      if (yIdx < years.length) {
        round1Queue.push({ subjectId: sub, yearLabel: years[yIdx] });
      }
    }
  }

  let prevSubject: BoardsSubjectId | null = null;
  let roundCycleIdx = 0;

  return dates.map((date, idx) => {
    const dayNumber = idx + 1;
    let subjectId: BoardsSubjectId;
    let yearLabel: string;
    let round: 1 | 2 | 3;
    let roundLabel: string;

    if (idx < round1Queue.length) {
      const pick = round1Queue[idx];
      subjectId = pick.subjectId;
      yearLabel = pick.yearLabel;
      round = 1;
      roundLabel = "Round 1 · Official Paper";
      // Advance subject pointer so Round 2 starts cleanly on the next cycle
      yearPtrBySubject.set(subjectId, (yearPtrBySubject.get(subjectId) ?? 0) + 1);
    } else {
      const remaining = EXAM_SUBJECT_ORDER.filter((sub) => SUBJECT_MAP[sub].boardDate >= date);
      const pool = remaining.length > 0 ? remaining : ["history" as BoardsSubjectId];
      let chosen = pool[roundCycleIdx % pool.length];
      if (pool.length > 1 && chosen === prevSubject) {
        roundCycleIdx += 1;
        chosen = pool[roundCycleIdx % pool.length];
      }
      roundCycleIdx += 1;
      subjectId = chosen;

      const years = yearListBySubject.get(subjectId) ?? [];
      const ptr = yearPtrBySubject.get(subjectId) ?? 0;
      yearLabel = years.length > 0 ? years[ptr % years.length] : "Board Set";
      yearPtrBySubject.set(subjectId, ptr + 1);

      if (dayNumber <= 60) {
        round = 2;
        roundLabel = "Round 2 · Timed Re-Attempt";
      } else {
        round = 3;
        roundLabel = "Round 3 · Final Board Drill";
      }
    }

    prevSubject = subjectId;

    const cfg = SUBJECT_MAP[subjectId];
    const rawQuestions = bySubject.get(subjectId)?.get(yearLabel) ?? [];
    const { mcqQuestions, blueprintQuestions, ordered } = sortQuestionsForPaper(rawQuestions);
    const totalMarks = ordered.reduce((sum, q) => sum + q.marks, 0);
    const estimatedMinutes = Math.max(15, Math.round((totalMarks * 1.8) / 5) * 5);

    return {
      dayNumber,
      date,
      subjectId,
      subjectCode: cfg.code,
      subjectName: cfg.name,
      yearLabel,
      paperCode: `${cfg.code} · ${shortYearTag(yearLabel)}`,
      paperTitle: `${cfg.name} (${cfg.code}) — ${yearLabel} Paper`,
      round,
      roundLabel,
      mcqQuestions,
      blueprintQuestions,
      questions: ordered,
      totalMarks,
      estimatedMinutes,
    };
  });
}

export function getPaperCompletionStats(
  paper: DayWisePyqPaper,
  solvedIds: Set<string>
): { solved: number; total: number; complete: boolean; pct: number } {
  const total = paper.questions.length;
  if (total === 0) return { solved: 0, total: 0, complete: false, pct: 0 };
  const solved = paper.questions.filter((q) => solvedIds.has(q.id)).length;
  return {
    solved,
    total,
    complete: solved >= total,
    pct: Math.round((solved / total) * 100),
  };
}

export function getDayWisePaperForDate(
  schedule: DayWisePyqPaper[],
  date: string
): DayWisePyqPaper | undefined {
  return schedule.find((p) => p.date === date);
}

function stripChapterPrefix(raw: string): string {
  return raw
    .replace(/^(Morning|Evening)\s+PYQ(?:\s*\([^)]+\))?\s*·\s*/i, "")
    .replace(/^(Theme|Unit|Ch\.?)\s*\d+\s*:\s*/i, "")
    .trim()
    .toLowerCase();
}

export function resolveAttachedPyqsForTopic(
  subjectId: BoardsSubjectId,
  chapterId: string | undefined,
  title: string,
  questions: PyqQuestion[],
  chapters: Array<Pick<CommandChapter, "chapterId" | "subjectId" | "title">>
): PyqQuestion[] {
  const chapterFromId = chapterId
    ? chapters.find((c) => c.chapterId === chapterId)?.title
    : undefined;
  const targetClean = stripChapterPrefix(chapterFromId ?? title);
  const subjectQuestions = questions.filter((q) => q.subjectId === subjectId);

  if (targetClean.length >= 3) {
    const matched = subjectQuestions.filter((q) => {
      const qClean = stripChapterPrefix(q.chapter);
      return qClean.includes(targetClean) || targetClean.includes(qClean);
    });
    if (matched.length > 0) {
      return sortQuestionsForPaper(matched).ordered;
    }
  }

  return sortQuestionsForPaper(subjectQuestions.slice(0, 6)).ordered;
}

export function getAttachedPyqsForTask(
  task: Pick<PlannerTask, "subjectId" | "chapterId" | "title" | "attachedPyqIds">,
  questions: PyqQuestion[],
  chapters: Array<Pick<CommandChapter, "chapterId" | "subjectId" | "title">>
): PyqQuestion[] {
  if (task.attachedPyqIds && task.attachedPyqIds.length > 0) {
    const byId = new Map(questions.map((q) => [q.id, q]));
    const resolved = task.attachedPyqIds
      .map((id) => byId.get(id))
      .filter((q): q is PyqQuestion => Boolean(q));
    if (resolved.length > 0) {
      return sortQuestionsForPaper(resolved).ordered;
    }
  }
  return resolveAttachedPyqsForTopic(
    task.subjectId,
    task.chapterId,
    task.title,
    questions,
    chapters
  );
}
