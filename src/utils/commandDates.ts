import { SUBJECT_CONFIGS, type BoardsSubjectId } from "../types/command";

export interface ExamCountdownItem {
  subjectId: BoardsSubjectId;
  code: string;
  name: string;
  shortName: string;
  accentHex: string;
  unitLabel: string;
  totalChapters: number;
  preBoard2Date: string;
  boardDate: string;
  examWindow: string;
  daysToPreBoard2: number;
  daysToBoard: number;
}

const MS_PER_DAY = 86_400_000;

export function getTodayIstIso(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

export function parseIsoDateUtc(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const a = parseIsoDateUtc(fromIso).getTime();
  const b = parseIsoDateUtc(toIso).getTime();
  return Math.round((b - a) / MS_PER_DAY);
}

export function addDaysIso(iso: string, delta: number): string {
  const dt = parseIsoDateUtc(iso);
  dt.setUTCDate(dt.getUTCDate() + delta);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function enumerateDateRangeIso(startIso: string, endIso: string): string[] {
  const out: string[] = [];
  let cursor = startIso;
  while (cursor <= endIso) {
    out.push(cursor);
    cursor = addDaysIso(cursor, 1);
  }
  return out;
}

export function formatDisplayDate(iso: string): string {
  const dt = parseIsoDateUtc(iso);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(dt);
}

export function formatShortWeekdayDate(iso: string): string {
  const dt = parseIsoDateUtc(iso);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(dt);
}

export function computeAllExamCountdowns(todayIso: string = getTodayIstIso()): ExamCountdownItem[] {
  return SUBJECT_CONFIGS.map((cfg) => ({
    subjectId: cfg.id,
    code: cfg.code,
    name: cfg.name,
    shortName: cfg.shortName,
    accentHex: cfg.accentHex,
    unitLabel: cfg.unitLabel,
    totalChapters: cfg.totalChapters,
    preBoard2Date: cfg.preBoard2Date,
    boardDate: cfg.boardDate,
    examWindow: cfg.examWindow,
    daysToPreBoard2: diffDaysIso(todayIso, cfg.preBoard2Date),
    daysToBoard: diffDaysIso(todayIso, cfg.boardDate),
  })).sort((a, b) => a.daysToBoard - b.daysToBoard);
}

export function formatClockTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
