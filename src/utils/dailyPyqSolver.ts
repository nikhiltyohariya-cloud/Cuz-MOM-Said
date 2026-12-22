import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type DailyPyqPdfRecord,
  type DailyPyqScoreLog,
  type DailyPyqTargetMode,
  type PlannerDay,
} from "../types/command";
import { getPhaseLabel } from "./commandPlanner";

export interface HistoryQueueEntry {
  date: string;
  paperCode: string;
  assignedFilename: string;
  set2Filename: string;
  set3Filename: string;
}

export interface DailySolverSlot {
  date: string;
  dayNumber: number;
  phase: string;
  subjectId: BoardsSubjectId;
  paperCode: string;
  assignedFilename: string;
  extraSetFiles: {
    set2: string;
    set3: string;
  } | null;
  defaultTargetMode: DailyPyqTargetMode;
  secondarySubjectId?: BoardsSubjectId;
}

export interface ScoreTrackerAnalytics {
  overallAvgPercent: number | null;
  avgColorTier: "green" | "gold" | "red" | "neutral";
  papersSolvedCount: number;
  totalScheduleDays: number;
  completionPercent: number;
  highestScore: {
    percentage: number;
    marksObtained: number;
    maxMarks: number;
    subjectId: BoardsSubjectId;
    paperCode: string;
  } | null;
  targetPercent: number;
  targetGapPercent: number | null;
  pdfsAttachedCount: number;
  perSubject: Record<
    BoardsSubjectId,
    {
      avgPercent: number | null;
      solvedCount: number;
      totalSlots: number;
      latestPercent: number | null;
    }
  >;
  trendPoints: Array<{
    id: string;
    label: string;
    dateLabel: string;
    subjectId: BoardsSubjectId;
    paperCode: string;
    percentage: number;
    marksObtained: number;
    maxMarks: number;
    loggedAt: string;
  }>;
}

function deriveExtraHistorySets(filename: string): { set2: string; set3: string } {
  const base = filename.replace(/\.pdf$/i, "");
  // Match pattern like "...61-1-1..." or "...61-2-1..." -> replace the "-1" before "_" / " " / "(" / end
  const m = base.match(/^(.*61-\d+-)1(.*)$/);
  if (m) {
    return {
      set2: `${m[1]}2${m[2]}.pdf`,
      set3: `${m[1]}3${m[2]}.pdf`,
    };
  }
  return {
    set2: `${base} (Set 2).pdf`,
    set3: `${base} (Set 3).pdf`,
  };
}

function extractPaperCodeFromHistoryFilename(filename: string): string {
  const m = filename.match(/(?:^|[_-])(\d{2}-\d-\d)/);
  if (m) return m[1].replace(/-/g, "/");
  return filename.replace(/\.pdf$/i, "");
}

export const HISTORY_PREPOPULATED_QUEUE: HistoryQueueEntry[] = [
  { date: "2027-01-01", assignedFilename: "2385-1_61-1-1_History.pdf" },
  { date: "2027-01-03", assignedFilename: "2386-1_61-2-1_History.pdf" },
  { date: "2027-01-05", assignedFilename: "61-3-1_History.pdf" },
  { date: "2027-01-07", assignedFilename: "61-4-1_History.pdf" },
  { date: "2027-01-09", assignedFilename: "61-5-1_History.pdf" },
  { date: "2027-01-11", assignedFilename: "61-1-1 (History).pdf" },
  { date: "2027-01-13", assignedFilename: "61-2-1 (History).pdf" },
  { date: "2027-01-15", assignedFilename: "61-4-1_HISTORY.pdf" },
  { date: "2027-01-17", assignedFilename: "61-5-1_HISTORY.pdf" },
  { date: "2027-01-19", assignedFilename: "61-6-1_HISTORY.pdf" },
  { date: "2027-01-21", assignedFilename: "61-7-1_HISTORY.pdf" },
  { date: "2027-01-23", assignedFilename: "61-1-1_HISTORY.pdf" },
  { date: "2027-01-25", assignedFilename: "61-2-1_HISTORY.pdf" },
  { date: "2027-01-27", assignedFilename: "61-3-1_HISTORY.pdf" },
  { date: "2027-01-29", assignedFilename: "61-1-1 History.pdf" },
  { date: "2027-01-31", assignedFilename: "61-2-1 History.pdf" },
  { date: "2027-02-02", assignedFilename: "61-3-1 History.pdf" },
  { date: "2027-02-04", assignedFilename: "61-4-1 History.pdf" },
].map((row) => {
  const extra = deriveExtraHistorySets(row.assignedFilename);
  return {
    date: row.date,
    paperCode: extractPaperCodeFromHistoryFilename(row.assignedFilename),
    assignedFilename: row.assignedFilename,
    set2Filename: extra.set2,
    set3Filename: extra.set3,
  };
});

const HISTORY_BY_DATE = new Map<string, HistoryQueueEntry>(
  HISTORY_PREPOPULATED_QUEUE.map((entry) => [entry.date, entry])
);

export function getDefaultMaxMarksForSubject(subjectId: BoardsSubjectId): number {
  return subjectId === "geography" || subjectId === "pe" ? 70 : 80;
}

export function formatHmsTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getTargetModeDurationMinutes(mode: DailyPyqTargetMode): number {
  return mode === "full-3hr" ? 180 : 90;
}

export function buildDailySolverSchedule(plannerDays: PlannerDay[]): DailySolverSlot[] {
  const setCounters: Record<BoardsSubjectId, number> = {
    history: 0,
    polsci: 0,
    geography: 0,
    english: 0,
    pe: 0,
  };

  return plannerDays.map((day, idx) => {
    const phase = getPhaseLabel(day.date);
    const defaultTargetMode: DailyPyqTargetMode =
      day.date >= "2027-01-14" ? "full-3hr" : "2-pyq-drill";

    const histEntry = HISTORY_BY_DATE.get(day.date);
    const hasPol = day.tasks.some((t) => t.subjectId === "polsci");
    const hasHist = day.tasks.some((t) => t.subjectId === "history");
    const secondaryTask = day.tasks.find(
      (t) => t.subjectId !== "history" && t.subjectId !== "polsci"
    );

    if (histEntry) {
      setCounters.history += 1;
      return {
        date: day.date,
        dayNumber: idx + 1,
        phase,
        subjectId: "history",
        paperCode: histEntry.paperCode,
        assignedFilename: histEntry.assignedFilename,
        extraSetFiles: {
          set2: histEntry.set2Filename,
          set3: histEntry.set3Filename,
        },
        defaultTargetMode,
        secondarySubjectId: secondaryTask?.subjectId,
      };
    }

    // Rotate Pol Sci on Pol Sci days, and weave Geography / English / PE on remaining slots
    // while strictly honoring History & Pol Sci never sharing the same day.
    let subjectId: BoardsSubjectId;
    if (hasPol && !hasHist) {
      // Every 3rd Pol Sci day, foreground an upcoming elective (PE/Geo/Eng before their board dates)
      const beforePreBoardOrFeb = day.date <= "2027-03-05";
      if (beforePreBoardOrFeb && secondaryTask && idx % 6 === 3) {
        subjectId = secondaryTask.subjectId;
      } else {
        subjectId = "polsci";
      }
    } else if (hasHist && !hasPol) {
      if (day.date <= "2027-02-25" && secondaryTask && idx % 6 === 4) {
        subjectId = secondaryTask.subjectId;
      } else {
        subjectId = "history";
      }
    } else {
      subjectId = idx % 2 === 0 ? "history" : "polsci";
    }

    setCounters[subjectId] += 1;
    const setNum = setCounters[subjectId];
    const cfg = SUBJECT_MAP[subjectId];
    const prefix =
      subjectId === "polsci"
        ? "Pol Sci"
        : subjectId === "geography"
          ? "Geography"
          : subjectId === "english"
            ? "English"
            : subjectId === "pe"
              ? "Physical Ed"
              : "History";

    const paperCode = `${cfg.code}-S${String(setNum).padStart(2, "0")}`;
    const assignedFilename =
      subjectId === "history"
        ? `History_PYQ_Set_${setNum}.pdf`
        : `${prefix} PYQ Set ${setNum}.pdf`;

    const extraSetFiles =
      subjectId === "history"
        ? {
            set2: `History_PYQ_Set_${setNum}_Set2.pdf`,
            set3: `History_PYQ_Set_${setNum}_Set3.pdf`,
          }
        : null;

    return {
      date: day.date,
      dayNumber: idx + 1,
      phase,
      subjectId,
      paperCode,
      assignedFilename,
      extraSetFiles,
      defaultTargetMode,
      secondarySubjectId: secondaryTask?.subjectId,
    };
  });
}

function normalizeMatchKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.pdf$/i, "")
    .replace(/[^a-z0-9]+/g, "");
}

export function matchPdfFilenameToSlot(
  filename: string,
  schedule: DailySolverSlot[]
): { date: string; setNumber: 1 | 2 | 3; subjectId: BoardsSubjectId } | null {
  const norm = normalizeMatchKey(filename);
  if (!norm) return null;

  // 1. Exact or normalized match on assigned primary or extra Set 2 / Set 3 filename
  for (const slot of schedule) {
    if (normalizeMatchKey(slot.assignedFilename) === norm) {
      return { date: slot.date, setNumber: 1, subjectId: slot.subjectId };
    }
    if (slot.extraSetFiles) {
      if (normalizeMatchKey(slot.extraSetFiles.set2) === norm) {
        return { date: slot.date, setNumber: 2, subjectId: slot.subjectId };
      }
      if (normalizeMatchKey(slot.extraSetFiles.set3) === norm) {
        return { date: slot.date, setNumber: 3, subjectId: slot.subjectId };
      }
    }
  }

  // 2. Partial inclusion match (e.g. prefixed with folder or "(1)")
  for (const slot of schedule) {
    const primaryNorm = normalizeMatchKey(slot.assignedFilename);
    if (primaryNorm.length >= 6 && norm.includes(primaryNorm)) {
      return { date: slot.date, setNumber: 1, subjectId: slot.subjectId };
    }
    if (slot.extraSetFiles) {
      const s2 = normalizeMatchKey(slot.extraSetFiles.set2);
      const s3 = normalizeMatchKey(slot.extraSetFiles.set3);
      if (s2.length >= 6 && norm.includes(s2)) {
        return { date: slot.date, setNumber: 2, subjectId: slot.subjectId };
      }
      if (s3.length >= 6 && norm.includes(s3)) {
        return { date: slot.date, setNumber: 3, subjectId: slot.subjectId };
      }
    }
  }

  // 3. Date match (e.g. 2026-12-18 or 20261218)
  const dateHit = filename.match(/(\d{4})[-_]?(\d{2})[-_]?(\d{2})/);
  if (dateHit) {
    const iso = `${dateHit[1]}-${dateHit[2]}-${dateHit[3]}`;
    const slot = schedule.find((s) => s.date === iso);
    if (slot) {
      const setMatch = filename.match(/set\s*([23])/i);
      const setNumber = setMatch ? (Number(setMatch[1]) as 2 | 3) : 1;
      return { date: slot.date, setNumber, subjectId: slot.subjectId };
    }
  }

  // 4. Subject set pattern e.g. "Pol Sci PYQ Set 4" or "Geography Set 2"
  const lower = filename.toLowerCase();
  const subHint: BoardsSubjectId | null = lower.includes("pol")
    ? "polsci"
    : lower.includes("geo")
      ? "geography"
      : lower.includes("eng")
        ? "english"
        : lower.includes("phys") || /\bpe\b/.test(lower)
          ? "pe"
          : lower.includes("hist")
            ? "history"
            : null;
  const setNumHit = lower.match(/set[\s_-]*(\d+)/);
  if (subHint && setNumHit) {
    const nth = Number(setNumHit[1]);
    const matchingSlots = schedule.filter((s) => s.subjectId === subHint);
    const chosen = matchingSlots[nth - 1];
    if (chosen) {
      return { date: chosen.date, setNumber: 1, subjectId: subHint };
    }
  }

  return null;
}

export function getAverageColorTier(
  avgPercent: number | null
): "green" | "gold" | "red" | "neutral" {
  if (avgPercent === null) return "neutral";
  if (avgPercent >= 85) return "green";
  if (avgPercent >= 70) return "gold";
  return "red";
}

export function computeScoreTrackerAnalytics(
  scores: DailyPyqScoreLog[],
  schedule: DailySolverSlot[],
  attachedPdfs: DailyPyqPdfRecord[],
  targetPercent = 95,
  subjectFilter: BoardsSubjectId | "all" = "all"
): ScoreTrackerAnalytics {
  const filteredScores =
    subjectFilter === "all" ? scores : scores.filter((s) => s.subjectId === subjectFilter);
  const filteredSchedule =
    subjectFilter === "all" ? schedule : schedule.filter((s) => s.subjectId === subjectFilter);

  const avgOf = (list: DailyPyqScoreLog[]): number | null => {
    if (list.length === 0) return null;
    const sum = list.reduce((acc, s) => acc + s.percentage, 0);
    return Math.round((sum / list.length) * 10) / 10;
  };

  const overallAvgPercent = avgOf(filteredScores);
  const avgColorTier = getAverageColorTier(overallAvgPercent);

  const uniqueSolvedKeys = new Set(
    filteredScores.map((s) => s.slotDate || `${s.subjectId}::${s.paperCode}`)
  );
  const papersSolvedCount = Math.max(uniqueSolvedKeys.size, filteredScores.length > 0 ? uniqueSolvedKeys.size : 0);
  const totalScheduleDays = filteredSchedule.length;
  const completionPercent =
    totalScheduleDays > 0
      ? Math.min(100, Math.round((papersSolvedCount / totalScheduleDays) * 100))
      : 0;

  let highestScore: ScoreTrackerAnalytics["highestScore"] = null;
  for (const s of filteredScores) {
    if (!highestScore || s.percentage > highestScore.percentage) {
      highestScore = {
        percentage: Math.round(s.percentage * 10) / 10,
        marksObtained: s.marksObtained,
        maxMarks: s.maxMarks,
        subjectId: s.subjectId,
        paperCode: s.paperCode,
      };
    }
  }

  const targetGapPercent =
    overallAvgPercent !== null
      ? Math.round((overallAvgPercent - targetPercent) * 10) / 10
      : null;

  const attachedPrimaryDates = new Set(
    attachedPdfs
      .filter((p) => (subjectFilter === "all" ? true : p.subjectId === subjectFilter))
      .map((p) => p.date)
  );

  const perSubject = SUBJECT_CONFIGS.reduce((acc, cfg) => {
    const subScores = scores.filter((s) => s.subjectId === cfg.id);
    const subSlots = schedule.filter((sl) => sl.subjectId === cfg.id);
    const sorted = [...subScores].sort((a, b) => b.loggedAt.localeCompare(a.loggedAt));
    acc[cfg.id] = {
      avgPercent: avgOf(subScores),
      solvedCount: subScores.length,
      totalSlots: subSlots.length,
      latestPercent: sorted[0] ? Math.round(sorted[0].percentage * 10) / 10 : null,
    };
    return acc;
  }, {} as ScoreTrackerAnalytics["perSubject"]);

  const trendPoints = [...filteredScores]
    .sort((a, b) => (a.slotDate || a.loggedAt).localeCompare(b.slotDate || b.loggedAt))
    .map((s) => ({
      id: s.id,
      label: `${SUBJECT_MAP[s.subjectId].shortName} ${s.paperCode}`,
      dateLabel: s.slotDate || s.loggedAt.slice(0, 10),
      subjectId: s.subjectId,
      paperCode: s.paperCode,
      percentage: Math.round(s.percentage * 10) / 10,
      marksObtained: s.marksObtained,
      maxMarks: s.maxMarks,
      loggedAt: s.loggedAt,
    }));

  return {
    overallAvgPercent,
    avgColorTier,
    papersSolvedCount,
    totalScheduleDays,
    completionPercent,
    highestScore,
    targetPercent,
    targetGapPercent,
    pdfsAttachedCount: attachedPrimaryDates.size,
    perSubject,
    trendPoints,
  };
}
