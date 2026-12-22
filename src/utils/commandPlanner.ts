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

export const PLAN_START_ISO = "2027-01-01";
export const PLAN_END_ISO = "2027-03-27";

export function getPhaseLabel(iso: string): string {
  if (iso <= "2027-01-04") {
    return "Phase 1 · Pre-Board 2 Revision & Daily PYQ Sprint";
  }
  if (iso <= "2027-01-13") {
    return "Phase 2 · Pre-Board 2 Exam Window";
  }
  return "Phase 3 · Final Board Exam & Gap-Day Revision";
}

function pickSecondarySubject(date: string, idx: number, humPrimary: BoardsSubjectId): BoardsSubjectId {
  if (date <= "2027-02-18") {
    const cycle: BoardsSubjectId[] = ["geography", "pe", "english"];
    return cycle[idx % cycle.length];
  }
  if (date <= "2027-02-25") {
    return idx % 2 === 0 ? "geography" : "english";
  }
  if (date <= "2027-03-05") {
    return "english";
  }
  return humPrimary;
}

export type AttachedPyqResolver = (
  subjectId: BoardsSubjectId,
  chapterId: string | undefined,
  title: string
) => string[];

function buildDailyPyqTasks(
  date: string,
  primarySubject: BoardsSubjectId,
  secondarySubject: BoardsSubjectId,
  primaryTitle: string,
  secondaryTitle: string,
  primaryChapterId?: string,
  secondaryChapterId?: string,
  resolveAttachedPyqIds?: AttachedPyqResolver
): { morning: PlannerTask; evening: PlannerTask } {
  const sameSubject = primarySubject === secondarySubject;
  const morningIds = resolveAttachedPyqIds?.(primarySubject, primaryChapterId, primaryTitle);
  const eveningIds = resolveAttachedPyqIds?.(secondarySubject, secondaryChapterId, secondaryTitle);
  const morning: PlannerTask = {
    id: `${date}-${primarySubject}-pyq-morning`,
    subjectId: primarySubject,
    chapterId: primaryChapterId,
    title: sameSubject
      ? `Morning PYQ (MCQs) · ${primaryTitle}`
      : `Morning PYQ · ${primaryTitle}`,
    kind: "pyq",
    slot: "morning",
    ...(morningIds && morningIds.length > 0 ? { attachedPyqIds: morningIds } : {}),
    durationMinutes: 30,
    completed: false,
  };
  const evening: PlannerTask = {
    id: `${date}-${secondarySubject}-pyq-evening`,
    subjectId: secondarySubject,
    chapterId: secondaryChapterId,
    title: sameSubject
      ? `Evening PYQ (Blueprints) · ${secondaryTitle}`
      : `Evening PYQ · ${secondaryTitle}`,
    kind: "pyq",
    slot: "evening",
    ...(eveningIds && eveningIds.length > 0 ? { attachedPyqIds: eveningIds } : {}),
    durationMinutes: 30,
    completed: false,
  };
  return { morning, evening };
}

export function generateStudyPlan2027(
  chapters: PlannerChapterSeed[],
  startIso = PLAN_START_ISO,
  endIso = PLAN_END_ISO,
  resolveAttachedPyqIds?: AttachedPyqResolver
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
    const phase = getPhaseLabel(date);

    // STRICT ALTERNATION: History (027) on even days, Pol Sci (028) on odd days. Never same day!
    const humPrimary: BoardsSubjectId = idx % 2 === 0 ? "history" : "polsci";
    const humChapter = nextChapter(humPrimary);

    // Secondary subject rotated by exam urgency
    const secondary = pickSecondarySubject(date, idx, humPrimary);
    const secChapter = nextChapter(secondary);

    const { morning, evening } = buildDailyPyqTasks(
      date,
      humPrimary,
      secondary,
      humChapter.title,
      secChapter.title,
      humChapter.chapterId,
      secChapter.chapterId,
      resolveAttachedPyqIds
    );

    const tasks: PlannerTask[] = [
      morning,
      {
        id: `${date}-${humPrimary}-1`,
        subjectId: humPrimary,
        chapterId: humChapter.chapterId,
        title: humChapter.title,
        kind: date > "2027-02-15" ? "revision" : "learn",
        durationMinutes: 75,
        completed: false,
      },
      {
        id: `${date}-${secondary}-2`,
        subjectId: secondary,
        chapterId: secChapter.chapterId,
        title: secChapter.title,
        kind: idx % 3 === 0 ? "mindmap" : idx % 3 === 1 ? "flashcards" : "revision",
        durationMinutes: 50,
        completed: false,
      },
      evening,
    ];

    return { date, phase, tasks };
  });
}

/**
 * Idempotently upgrades existing saved plans so the schedule starts cleanly
 * on Jan 1, 2027 (`2027-01-01` – `2027-03-27`, 86 days), drops any legacy
 * pre-Jan-1 days, ensures every day has a morning and an evening PYQ task
 * (with attached PYQ IDs when resolver is provided), and updates phase labels
 * without losing user progress or violating the History / Political Science rule.
 */
export function ensureDailyPyqSlots(
  days: PlannerDay[],
  resolveAttachedPyqIds?: AttachedPyqResolver,
  seedChapters?: PlannerChapterSeed[]
): PlannerDay[] {
  const validSubjects = new Set<BoardsSubjectId>([
    "pe",
    "geography",
    "english",
    "polsci",
    "history",
  ]);
  let workingDays = days
    .filter((d) => d && typeof d.date === "string" && d.date >= PLAN_START_ISO && d.date <= PLAN_END_ISO)
    .map((d) => ({
      ...d,
      tasks: Array.isArray(d.tasks)
        ? d.tasks.filter((t) => t && validSubjects.has(t.subjectId))
        : [],
    }));

  if (seedChapters && seedChapters.length > 0) {
    const canonical = generateStudyPlan2027(
      seedChapters,
      PLAN_START_ISO,
      PLAN_END_ISO,
      resolveAttachedPyqIds
    );
    const byDate = new Map(workingDays.map((d) => [d.date, d]));
    workingDays = canonical.map((canonDay) => {
      const savedDay = byDate.get(canonDay.date);
      return savedDay && savedDay.tasks.length > 0 ? savedDay : canonDay;
    });
  }

  return workingDays.map((day, idx) => {
    const canonicalPhase = getPhaseLabel(day.date);
    const hasMorningPyq = day.tasks.some((t) => t.kind === "pyq" && t.slot === "morning");
    const hasEveningPyq = day.tasks.some((t) => t.kind === "pyq" && t.slot === "evening");

    const existingPrimary = day.tasks.find(
      (t) => t.subjectId === "history" || t.subjectId === "polsci"
    );
    const humPrimary: BoardsSubjectId =
      existingPrimary?.subjectId ?? (idx % 2 === 0 ? "history" : "polsci");
    const existingSecondary = day.tasks.find(
      (t) => t.subjectId !== "history" && t.subjectId !== "polsci"
    );
    const secondary: BoardsSubjectId =
      existingSecondary?.subjectId ?? pickSecondarySubject(day.date, idx, humPrimary);

    const { morning, evening } = buildDailyPyqTasks(
      day.date,
      humPrimary,
      secondary,
      existingPrimary?.title ?? "Board PYQ Set",
      existingSecondary?.title ?? "Board PYQ Set",
      existingPrimary?.chapterId,
      existingSecondary?.chapterId,
      resolveAttachedPyqIds
    );

    let changed = day.phase !== canonicalPhase;
    let nextTasks = [...day.tasks];
    if (!hasMorningPyq) {
      nextTasks.unshift(morning);
      changed = true;
    }
    if (!hasEveningPyq) {
      nextTasks.push(evening);
      changed = true;
    }

    if (resolveAttachedPyqIds) {
      nextTasks = nextTasks.map((t) => {
        if (t.kind !== "pyq" || (t.attachedPyqIds && t.attachedPyqIds.length > 0)) {
          return t;
        }
        const ids = resolveAttachedPyqIds(t.subjectId, t.chapterId, t.title);
        if (ids.length === 0) return t;
        changed = true;
        return { ...t, attachedPyqIds: ids };
      });
    }

    return changed ? { ...day, phase: canonicalPhase, tasks: nextTasks } : day;
  });
}
