import type { FlashcardSrsState } from "../types/command";
import { addDaysIso, getTodayIstIso } from "./commandDates";

export type SrsGrade = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export function createInitialSrsState(cardId: string, todayIso: string = getTodayIstIso()): FlashcardSrsState {
  return {
    cardId,
    intervalDays: 0,
    easeFactor: 2.5,
    repetitions: 0,
    lapses: 0,
    dueDate: todayIso,
    lastReviewedAt: new Date().toISOString(),
  };
}

export function reviewFlashcard(
  prev: FlashcardSrsState | undefined,
  cardId: string,
  grade: SrsGrade,
  todayIso: string = getTodayIstIso()
): FlashcardSrsState {
  const base = prev ?? createInitialSrsState(cardId, todayIso);
  let { intervalDays, easeFactor, repetitions, lapses } = base;

  if (grade === 1) {
    repetitions = 0;
    lapses += 1;
    intervalDays = 1;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
  } else {
    if (repetitions === 0) {
      intervalDays = grade === 2 ? 1 : grade === 3 ? 3 : 5;
    } else if (repetitions === 1) {
      intervalDays = grade === 2 ? 3 : grade === 3 ? 6 : 10;
    } else {
      const mult = grade === 2 ? 1.2 : grade === 3 ? easeFactor : easeFactor * 1.3;
      intervalDays = Math.max(1, Math.round(intervalDays * mult));
    }
    repetitions += 1;
    const efDelta = grade === 2 ? -0.14 : grade === 3 ? 0 : 0.15;
    easeFactor = Math.max(1.3, Number((easeFactor + efDelta).toFixed(2)));
  }

  return {
    cardId,
    intervalDays,
    easeFactor,
    repetitions,
    lapses,
    dueDate: addDaysIso(todayIso, intervalDays),
    lastReviewedAt: new Date().toISOString(),
  };
}

export function isCardDue(
  state: FlashcardSrsState | undefined,
  todayIso: string = getTodayIstIso()
): boolean {
  if (!state) return true;
  return state.dueDate <= todayIso;
}

export function getDeckStats(
  cardIds: string[],
  srsMap: Record<string, FlashcardSrsState>,
  todayIso: string = getTodayIstIso()
): { total: number; due: number; reviewed: number; mastered: number } {
  let due = 0;
  let reviewed = 0;
  let mastered = 0;
  for (const id of cardIds) {
    const st = srsMap[id];
    if (st) {
      reviewed += 1;
      if (st.intervalDays >= 10) mastered += 1;
    }
    if (isCardDue(st, todayIso)) due += 1;
  }
  return { total: cardIds.length, due, reviewed, mastered };
}
