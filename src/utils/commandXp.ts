import type {
  AchievementUnlockLog,
  CommandProgressStats,
  FocusSessionLog,
} from "../types/command";
import { addDaysIso, getTodayIstIso } from "./commandDates";

export interface LevelInfo {
  level: number;
  title: string;
  xp: number;
  currentLevelFloor: number;
  nextLevelTarget: number;
  progressPercent: number;
}

const LEVEL_TITLES = [
  "Cadet Scholar",
  "Archive Apprentice",
  "Blueprint Reader",
  "Chronicle Strategist",
  "Board Contender",
  "Honours Fellow",
  "National Ranker",
  "Boards 2027 Sovereign",
];

export function computeLevelFromXp(xp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  const step = 250;
  const level = Math.floor(safeXp / step) + 1;
  const currentLevelFloor = (level - 1) * step;
  const nextLevelTarget = level * step;
  const progressPercent = Math.min(100, Math.round(((safeXp - currentLevelFloor) / step) * 100));
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  return { level, title, xp: safeXp, currentLevelFloor, nextLevelTarget, progressPercent };
}

export function computeStudyStreakDays(
  sessions: FocusSessionLog[],
  todayIso: string = getTodayIstIso()
): number {
  const activeDates = new Set(sessions.map((s) => s.dateIso));
  if (activeDates.size === 0) return 0;

  let streak = 0;
  let cursor = activeDates.has(todayIso) ? todayIso : addDaysIso(todayIso, -1);
  while (activeDates.has(cursor)) {
    streak += 1;
    cursor = addDaysIso(cursor, -1);
  }
  return streak;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  statKey: keyof CommandProgressStats;
  tiers: Array<{
    tier: "Bronze" | "Silver" | "Gold" | "Platinum";
    threshold: number;
    xpBonus: number;
  }>;
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = [
  {
    id: "syllabus-master",
    title: "Syllabus Conqueror",
    description: "Mark NCERT chapters and units mastered across all 5 subjects.",
    statKey: "chaptersMastered",
    tiers: [
      { tier: "Bronze", threshold: 5, xpBonus: 80 },
      { tier: "Silver", threshold: 20, xpBonus: 180 },
      { tier: "Gold", threshold: 45, xpBonus: 350 },
      { tier: "Platinum", threshold: 71, xpBonus: 600 },
    ],
  },
  {
    id: "focus-disciplined",
    title: "Deep Focus Architect",
    description: "Log focused study minutes using the live command timer.",
    statKey: "focusMinutes",
    tiers: [
      { tier: "Bronze", threshold: 25, xpBonus: 70 },
      { tier: "Silver", threshold: 120, xpBonus: 150 },
      { tier: "Gold", threshold: 360, xpBonus: 300 },
      { tier: "Platinum", threshold: 900, xpBonus: 550 },
    ],
  },
  {
    id: "explainer-explorer",
    title: "Visual Explainer Scholar",
    description: "Complete interactive 2D explainer topics.",
    statKey: "explainersWatched",
    tiers: [
      { tier: "Bronze", threshold: 3, xpBonus: 60 },
      { tier: "Silver", threshold: 15, xpBonus: 150 },
      { tier: "Gold", threshold: 50, xpBonus: 300 },
      { tier: "Platinum", threshold: 120, xpBonus: 550 },
    ],
  },
  {
    id: "srs-memory",
    title: "Active Recall Veteran",
    description: "Review 3D flashcards with SM-2 spaced repetition.",
    statKey: "cardsReviewed",
    tiers: [
      { tier: "Bronze", threshold: 10, xpBonus: 60 },
      { tier: "Silver", threshold: 50, xpBonus: 140 },
      { tier: "Gold", threshold: 150, xpBonus: 280 },
      { tier: "Platinum", threshold: 350, xpBonus: 500 },
    ],
  },
  {
    id: "pyq-marksman",
    title: "Board PYQ Tactician",
    description: "Solve previous-year questions and 5/8-mark blueprints.",
    statKey: "pyqSolved",
    tiers: [
      { tier: "Bronze", threshold: 3, xpBonus: 70 },
      { tier: "Silver", threshold: 10, xpBonus: 160 },
      { tier: "Gold", threshold: 20, xpBonus: 300 },
      { tier: "Platinum", threshold: 40, xpBonus: 500 },
    ],
  },
  {
    id: "vault-archivist",
    title: "Offline Vault Archivist",
    description: "Store Kore WAV voice clips or revision PDFs offline in IndexedDB.",
    statKey: "vaultPdfsStored",
    tiers: [
      { tier: "Bronze", threshold: 1, xpBonus: 60 },
      { tier: "Silver", threshold: 3, xpBonus: 140 },
      { tier: "Gold", threshold: 8, xpBonus: 260 },
      { tier: "Platinum", threshold: 15, xpBonus: 420 },
    ],
  },
  {
    id: "planner-disciplined",
    title: "Zero-Conflict Strategist",
    description: "Complete scheduled daily sessions in the 2027 study calendar.",
    statKey: "plannerTasksDone",
    tiers: [
      { tier: "Bronze", threshold: 4, xpBonus: 60 },
      { tier: "Silver", threshold: 20, xpBonus: 150 },
      { tier: "Gold", threshold: 60, xpBonus: 320 },
      { tier: "Platinum", threshold: 120, xpBonus: 550 },
    ],
  },
];

export function evaluateNewUnlocks(
  stats: CommandProgressStats,
  existingHistory: AchievementUnlockLog[]
): { newLogs: AchievementUnlockLog[]; bonusXp: number } {
  const existingIds = new Set(existingHistory.map((h) => h.id));
  const newLogs: AchievementUnlockLog[] = [];
  let bonusXp = 0;

  for (const def of ACHIEVEMENT_DEFS) {
    const val = stats[def.statKey];
    for (const tierCfg of def.tiers) {
      const unlockId = `${def.id}::${tierCfg.tier.toLowerCase()}`;
      if (val >= tierCfg.threshold && !existingIds.has(unlockId)) {
        newLogs.push({
          id: unlockId,
          title: `${def.title} (${tierCfg.tier})`,
          tier: tierCfg.tier,
          xpBonus: tierCfg.xpBonus,
          unlockedAt: new Date().toISOString(),
        });
        bonusXp += tierCfg.xpBonus;
      }
    }
  }

  return { newLogs, bonusXp };
}
