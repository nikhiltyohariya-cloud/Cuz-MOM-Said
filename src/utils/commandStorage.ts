import type {
  AchievementUnlockLog,
  BoardLabProgress,
  CommandBackupPayload,
  CommandSettings,
  DailyPyqScoreLog,
  FlashcardSrsState,
  FocusSessionLog,
  PlannerDay,
  PyqAttempt,
} from "../types/command";

const KEYS = {
  mastered: "boards2027_cc_mastered_chapters_v1",
  watched: "boards2027_cc_watched_topics_v1",
  srs: "boards2027_cc_flashcard_srs_v1",
  pyq: "boards2027_cc_pyq_attempts_v1",
  planner: "boards2027_cc_planner_days_v1",
  focus: "boards2027_cc_focus_sessions_v1",
  xp: "boards2027_cc_xp_v1",
  unlocks: "boards2027_cc_unlocks_v1",
  settings: "boards2027_cc_settings_v1",
  boardlab: "boards2027_cc_boardlab_v1",
  dailyPyqScores: "boards2027_cc_daily_pyq_scores_v1",
} as const;

export const DEFAULT_SETTINGS: CommandSettings = {
  preferredModel: "gemini-3.8-flash-lite-tts",
  playbackSpeed: 1,
  dailyFocusGoalMinutes: 120,
  pomodoroMinutes: 25,
  slot1Preference: "morning",
  pyqTargetPercent: 95,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export const commandStorage = {
  loadMasteredChapters: (): string[] => readJson<string[]>(KEYS.mastered, []),
  saveMasteredChapters: (ids: string[]) => writeJson(KEYS.mastered, ids),

  loadWatchedTopics: (): string[] => readJson<string[]>(KEYS.watched, []),
  saveWatchedTopics: (ids: string[]) => writeJson(KEYS.watched, ids),

  loadFlashcardSrs: (): Record<string, FlashcardSrsState> =>
    readJson<Record<string, FlashcardSrsState>>(KEYS.srs, {}),
  saveFlashcardSrs: (map: Record<string, FlashcardSrsState>) => writeJson(KEYS.srs, map),

  loadPyqAttempts: (): PyqAttempt[] => readJson<PyqAttempt[]>(KEYS.pyq, []),
  savePyqAttempts: (attempts: PyqAttempt[]) => writeJson(KEYS.pyq, attempts),

  loadPlannerDays: (): PlannerDay[] | null => {
    const saved = readJson<PlannerDay[] | null>(KEYS.planner, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : null;
  },
  savePlannerDays: (days: PlannerDay[]) => writeJson(KEYS.planner, days),

  loadFocusSessions: (): FocusSessionLog[] => readJson<FocusSessionLog[]>(KEYS.focus, []),
  saveFocusSessions: (sessions: FocusSessionLog[]) => writeJson(KEYS.focus, sessions),

  loadXp: (): number => {
    const val = readJson<number>(KEYS.xp, 0);
    return typeof val === "number" && Number.isFinite(val) ? Math.max(0, val) : 0;
  },
  saveXp: (xp: number) => writeJson(KEYS.xp, xp),

  loadUnlockHistory: (): AchievementUnlockLog[] =>
    readJson<AchievementUnlockLog[]>(KEYS.unlocks, []),
  saveUnlockHistory: (logs: AchievementUnlockLog[]) => writeJson(KEYS.unlocks, logs),

  loadSettings: (): CommandSettings => {
    const s = readJson<Partial<CommandSettings>>(KEYS.settings, {});
    return {
      preferredModel: s.preferredModel ?? DEFAULT_SETTINGS.preferredModel,
      playbackSpeed: s.playbackSpeed ?? DEFAULT_SETTINGS.playbackSpeed,
      dailyFocusGoalMinutes:
        typeof s.dailyFocusGoalMinutes === "number" && s.dailyFocusGoalMinutes >= 15
          ? s.dailyFocusGoalMinutes
          : DEFAULT_SETTINGS.dailyFocusGoalMinutes,
      pomodoroMinutes:
        typeof s.pomodoroMinutes === "number" && s.pomodoroMinutes >= 5
          ? s.pomodoroMinutes
          : DEFAULT_SETTINGS.pomodoroMinutes,
      slot1Preference: s.slot1Preference === "night" ? "night" : "morning",
      pyqTargetPercent:
        typeof s.pyqTargetPercent === "number" && s.pyqTargetPercent >= 50 && s.pyqTargetPercent <= 100
          ? s.pyqTargetPercent
          : 95,
    };
  },
  saveSettings: (settings: CommandSettings) => writeJson(KEYS.settings, settings),

  loadBoardLabProgress: (): BoardLabProgress => {
    const raw = readJson<Partial<BoardLabProgress>>(KEYS.boardlab, {});
    return {
      mapsSolved: Array.isArray(raw.mapsSolved) ? raw.mapsSolved : [],
      picturesSolved: Array.isArray(raw.picturesSolved) ? raw.picturesSolved : [],
      grammarSolved: Array.isArray(raw.grammarSolved) ? raw.grammarSolved : [],
    };
  },
  saveBoardLabProgress: (progress: BoardLabProgress) => writeJson(KEYS.boardlab, progress),

  loadDailyPyqScores: (): DailyPyqScoreLog[] =>
    readJson<DailyPyqScoreLog[]>(KEYS.dailyPyqScores, []),
  saveDailyPyqScores: (scores: DailyPyqScoreLog[]) => writeJson(KEYS.dailyPyqScores, scores),

  resetAll: () => {
    Object.values(KEYS).forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // Ignore
      }
    });
  },

  validateBackup: (
    rawJson: string
  ): { ok: true; payload: CommandBackupPayload } | { ok: false; error: string } => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      return { ok: false, error: "Invalid JSON backup file." };
    }
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, error: "Backup root must be a JSON object." };
    }
    const obj = parsed as Partial<CommandBackupPayload>;
    if (!Array.isArray(obj.masteredChapterIds) || !Array.isArray(obj.plannerDays)) {
      return { ok: false, error: "Backup JSON is missing required study state fields." };
    }
    return {
      ok: true,
      payload: {
        app: obj.app === "BOARDS 2027: COMMAND CENTER" ? "BOARDS 2027: COMMAND CENTER" : "Cuz MOM Said",
        version: 1,
        exportedAt: obj.exportedAt ?? new Date().toISOString(),
        masteredChapterIds: obj.masteredChapterIds,
        watchedTopicIds: Array.isArray(obj.watchedTopicIds) ? obj.watchedTopicIds : [],
        flashcardSrs: obj.flashcardSrs && typeof obj.flashcardSrs === "object" ? obj.flashcardSrs : {},
        pyqAttempts: Array.isArray(obj.pyqAttempts) ? obj.pyqAttempts : [],
        plannerDays: obj.plannerDays,
        focusSessions: Array.isArray(obj.focusSessions) ? obj.focusSessions : [],
        xp: typeof obj.xp === "number" ? obj.xp : 0,
        unlockHistory: Array.isArray(obj.unlockHistory) ? obj.unlockHistory : [],
        settings: obj.settings ? { ...DEFAULT_SETTINGS, ...obj.settings } : DEFAULT_SETTINGS,
        customTopics: Array.isArray(obj.customTopics) ? obj.customTopics : [],
        boardLabProgress:
          obj.boardLabProgress && typeof obj.boardLabProgress === "object"
            ? {
                mapsSolved: Array.isArray(obj.boardLabProgress.mapsSolved)
                  ? obj.boardLabProgress.mapsSolved
                  : [],
                picturesSolved: Array.isArray(obj.boardLabProgress.picturesSolved)
                  ? obj.boardLabProgress.picturesSolved
                  : [],
                grammarSolved: Array.isArray(obj.boardLabProgress.grammarSolved)
                  ? obj.boardLabProgress.grammarSolved
                  : [],
              }
            : undefined,
        dailyPyqScores: Array.isArray(obj.dailyPyqScores) ? obj.dailyPyqScores : [],
      },
    };
  },
};
