import type {
  BoardsSubjectId,
  PlannerDay,
  PlannerTask,
} from "../types/command";
import { enumerateDateRangeIso } from "./commandDates";

export interface PlannerChapterSeed {
  chapterId: string;
  subjectId: BoardsSubjectId;
  title: string;
}

export function hasHistoryPolSciConflict(tasks: PlannerTask[]): boolean {
  let hasHist = false;
  let hasPol = false;
  for (const t of tasks) {
    if (t.subjectId === "history") hasHist = true;
    if (t.subjectId === "polsci") hasPol = true;
    if (hasHist && hasPol) return true;
  }
  return false;
}

export function canAssignSubjectOnDay(
  existingTasks: PlannerTask[],
  candidateSubject: BoardsSubjectId
): { allowed: boolean; reason?: string } {
  if (
    candidateSubject === "polsci" &&
    existingTasks.some((t) => t.subjectId === "history")
  ) {
    return {
      allowed: false,
      reason:
        "Political Science (028) and History (027) cannot be scheduled on the same day. Pick another day.",
    };
  }
  if (
    candidateSubject === "history" &&
    existingTasks.some((t) => t.subjectId === "polsci")
  ) {
    return {
      allowed: false,
      reason:
        "History (027) and Political Science (028) cannot be scheduled on the same day. Pick another day.",
    };
  }
  return { allowed: true };
}

export function validatePlannerNoConflict(days: PlannerDay[]): {
  valid: boolean;
  conflictDates: string[];
} {
  const conflictDates: string[] = [];
  for (const day of days) {
    if (hasHistoryPolSciConflict(day.tasks)) {
      conflictDates.push(day.date);
    }
  }
  return { valid: conflictDates.length === 0, conflictDates };
}

function getPhaseLabel(iso: string): string {
  if (iso <= "2027-01-13") return "Pre-Board 2 Sprint";
  if (iso <= "2027-02-17") return "Core Revision Block";
  if (iso <= "2027-02-25") return "PE & Geography Boards";
  if (iso <= "2027-03-05") return "English Elective Board";
  if (iso <= "2027-03-19") return "Political Science Final";
  return "History Grand Finale";
}

export function generateStudyPlan2027(
  chapters: PlannerChapterSeed[],
  startIso = "2027-01-01",
  endIso = "2027-03-27"
): PlannerDay[] {
  const dates = enumerateDateRangeIso(startIso, endIso);
  const bySubject: Record<BoardsSubjectId, PlannerChapterSeed[]> = {
    history: chapters.filter((c) => c.subjectId === "history"),
    polsci: chapters.filter((c) => c.subjectId === "polsci"),
    geography: chapters.filter((c) => c.subjectId === "geography"),
    english: chapters.filter((c) => c.subjectId === "english"),
    pe: chapters.filter((c) => c.subjectId === "pe"),
  };

  const ptr: Record<BoardsSubjectId, number> = {
    history: 0,
    polsci: 0,
    geography: 0,
    english: 0,
    pe: 0,
  };

  const nextChapter = (sub: BoardsSubjectId): PlannerChapterSeed => {
    const pool = bySubject[sub];
    if (pool.length === 0) {
      return { chapterId: `${sub}-rev`, subjectId: sub, title: "Core Syllabus Revision" };
    }
    const item = pool[ptr[sub] % pool.length];
    ptr[sub] += 1;
    return item;
  };

  return dates.map((date, idx) => {
    const tasks: PlannerTask[] = [];
    const phase = getPhaseLabel(date);

    // STRICT ALTERNATION: History (027) on even days, Pol Sci (028) on odd days. Never same day!
    const humPrimary: BoardsSubjectId = idx % 2 === 0 ? "history" : "polsci";
    const humChapter = nextChapter(humPrimary);

    tasks.push({
      id: `${date}-${humPrimary}-1`,
      subjectId: humPrimary,
      chapterId: humChapter.chapterId,
      title: humChapter.title,
      kind: date > "2027-02-15" ? "pyq" : "learn",
      durationMinutes: 75,
      completed: false,
    });

    // Secondary subject rotated by exam urgency
    let secondary: BoardsSubjectId;
    if (date <= "2027-02-18") {
      const cycle: BoardsSubjectId[] = ["geography", "pe", "english"];
      secondary = cycle[idx % cycle.length];
    } else if (date <= "2027-02-25") {
      secondary = idx % 2 === 0 ? "geography" : "english";
    } else if (date <= "2027-03-05") {
      secondary = "english";
    } else {
      secondary = humPrimary;
    }

    const secChapter = nextChapter(secondary);
    tasks.push({
      id: `${date}-${secondary}-2`,
      subjectId: secondary,
      chapterId: secChapter.chapterId,
      title: secChapter.title,
      kind: idx % 3 === 0 ? "mindmap" : idx % 3 === 1 ? "flashcards" : "revision",
      durationMinutes: 50,
      completed: false,
    });

    return { date, phase, tasks };
  });
}
