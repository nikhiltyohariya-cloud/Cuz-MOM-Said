export type BoardsSubjectId = "pe" | "geography" | "english" | "polsci" | "history";

export type CommandTabId =
  | "overview"
  | "planner"
  | "explainer"
  | "mindmaps"
  | "flashcards"
  | "pyq"
  | "dailysolver"
  | "boardlab"
  | "vault";

export type KoreModelChoice =
  | "gemini-3.8-flash-lite-tts"
  | "gemini-3.8-flash-tts"
  | "gemini-3.1-flash-tts-preview"
  | "gemini-2.5-flash-preview-tts";

export type AudioSourceTier = "indexeddb" | "server-tts" | "idle";

export interface SubjectConfig {
  id: BoardsSubjectId;
  code: string;
  name: string;
  shortName: string;
  preBoard2Date: string; // YYYY-MM-DD
  boardDate: string; // YYYY-MM-DD
  examWindow: string;
  accentHex: string;
  unitLabel: string;
  totalChapters: number;
}

export const SUBJECT_CONFIGS: SubjectConfig[] = [
  {
    id: "pe",
    code: "048",
    name: "Physical Education",
    shortName: "Physical Ed",
    preBoard2Date: "2027-01-09",
    boardDate: "2027-02-18",
    examWindow: "10:30 AM – 1:30 PM IST",
    accentHex: "#38BDF8",
    unitLabel: "units",
    totalChapters: 10,
  },
  {
    id: "geography",
    code: "029",
    name: "Geography",
    shortName: "Geography",
    preBoard2Date: "2027-01-05",
    boardDate: "2027-02-25",
    examWindow: "10:30 AM – 1:30 PM IST",
    accentHex: "#10B981",
    unitLabel: "chapters",
    totalChapters: 17,
  },
  {
    id: "english",
    code: "001",
    name: "English Elective",
    shortName: "English",
    preBoard2Date: "2027-01-13",
    boardDate: "2027-03-05",
    examWindow: "10:30 AM – 1:30 PM IST",
    accentHex: "#F472B6",
    unitLabel: "chapters",
    totalChapters: 17,
  },
  {
    id: "polsci",
    code: "028",
    name: "Political Science",
    shortName: "Pol Sci",
    preBoard2Date: "2027-01-11",
    boardDate: "2027-03-19",
    examWindow: "10:30 AM – 1:30 PM IST",
    accentHex: "#818CF8",
    unitLabel: "chapters",
    totalChapters: 15,
  },
  {
    id: "history",
    code: "027",
    name: "History",
    shortName: "History",
    preBoard2Date: "2027-01-07",
    boardDate: "2027-03-27",
    examWindow: "10:30 AM – 1:30 PM IST",
    accentHex: "#D4AF37",
    unitLabel: "themes",
    totalChapters: 12,
  },
];

export const SUBJECT_MAP: Record<BoardsSubjectId, SubjectConfig> = SUBJECT_CONFIGS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BoardsSubjectId, SubjectConfig>
);

export type ExplainerVisualType =
  | "diagram"
  | "map-pins"
  | "timeline"
  | "flowchart"
  | "comparison"
  | "bullet-reveal"
  | "key-term";

export interface VisualNode {
  id: string;
  label: string;
  sublabel?: string;
  x?: number;
  y?: number;
}

export interface VisualEdge {
  from: string;
  to: string;
  label?: string;
}

export interface VisualItem {
  title: string;
  detail: string;
  side?: "left" | "right";
}

export interface ExplainerScene {
  sceneId: string;
  title: string;
  narration: string;
  keyTakeaway: string;
  visualType: ExplainerVisualType;
  visualData: {
    nodes?: VisualNode[];
    edges?: VisualEdge[];
    items?: VisualItem[];
    highlightTerms?: string[];
  };
}

export interface TopicJsonSchema {
  topicId: string;
  subjectId: BoardsSubjectId;
  subject: string;
  chapter: string;
  chapterId?: string;
  title: string;
  estimatedMinutes: number;
  voiceClipId?: string;
  isCustom?: boolean;
  scenes: ExplainerScene[];
}

export interface CommandChapter {
  chapterId: string;
  subjectId: BoardsSubjectId;
  chapterNumber: number;
  bookLabel: string;
  title: string;
  period: string;
  overview: string;
  topicCount: number;
}

export interface MindMapNode {
  id: string;
  label: string;
  detail: string;
  children?: MindMapNode[];
}

export interface ChapterMindMap {
  chapterId: string;
  subjectId: BoardsSubjectId;
  chapterNumber: number;
  title: string;
  root: MindMapNode;
}

export interface FlashcardItem {
  id: string;
  subjectId: BoardsSubjectId;
  chapterId: string;
  chapterTitle: string;
  front: string;
  back: string;
  tag: string;
}

export interface FlashcardSrsState {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  lapses: number;
  dueDate: string; // YYYY-MM-DD
  lastReviewedAt: string;
}

export type PyqQuestionType = "mcq" | "blueprint";

export interface PyqQuestion {
  id: string;
  subjectId: BoardsSubjectId;
  year: string;
  marks: number;
  type: PyqQuestionType;
  chapter: string;
  question: string;
  options?: string[];
  correctIndex?: number;
  answerKey: string;
  blueprintPoints?: string[];
}

export interface PyqAttempt {
  questionId: string;
  subjectId: BoardsSubjectId;
  isCorrect: boolean;
  selectedOption?: number;
  marksAwarded: number;
  maxMarks: number;
  attemptedAt: string;
}

export type PlannerTaskKind = "learn" | "mindmap" | "flashcards" | "pyq" | "revision";

export type PlannerTaskSlot = "morning" | "evening";

export interface PlannerTask {
  id: string;
  subjectId: BoardsSubjectId;
  chapterId?: string;
  title: string;
  kind: PlannerTaskKind;
  slot?: PlannerTaskSlot;
  attachedPyqIds?: string[];
  durationMinutes: number;
  completed: boolean;
}

export interface PlannerDay {
  date: string; // YYYY-MM-DD
  phase: string;
  tasks: PlannerTask[];
}

export interface FocusSessionLog {
  id: string;
  subjectId: BoardsSubjectId;
  minutes: number;
  mode: "focus" | "sprint" | "mock";
  completedAt: string; // ISO
  dateIso: string; // YYYY-MM-DD
}

export interface AchievementUnlockLog {
  id: string;
  title: string;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  xpBonus: number;
  unlockedAt: string;
}

export interface CommandProgressStats {
  chaptersMastered: number;
  explainersWatched: number;
  cardsReviewed: number;
  pyqSolved: number;
  plannerTasksDone: number;
  focusMinutes: number;
  vaultPdfsStored: number;
  voiceClipsCached: number;
  customTopicsImported: number;
}

export interface VoiceClipRecord {
  id: string;
  title: string;
  subject?: string;
  chapter?: string;
  text: string;
  voice: string;
  model: string;
  mimeType: string;
  wavBase64: string;
  savedAt: string;
  source: "imported" | "synthesized";
}

export interface VaultPdfRecord {
  id: string;
  name: string;
  subjectId: BoardsSubjectId | "general";
  chapterTag: string;
  sizeBytes: number;
  addedAt: string;
  dataBase64: string;
  mimeType: string;
}

export type DailyPyqTargetMode = "full-3hr" | "2-pyq-drill";

export interface DailyPyqScoreLog {
  id: string;
  slotDate?: string;
  subjectId: BoardsSubjectId;
  paperCode: string;
  filename?: string;
  marksObtained: number;
  maxMarks: number;
  percentage: number;
  timeTakenMinutes: number;
  targetMode: DailyPyqTargetMode;
  weakChapters: string[];
  mistakesNote: string;
  loggedAt: string; // ISO
}

export interface DailyPyqPdfRecord {
  slotKey: string; // e.g. "2026-12-18::set1" or "2026-12-18::set2"
  date: string;
  setNumber: 1 | 2 | 3;
  subjectId: BoardsSubjectId;
  fileName: string;
  sizeBytes: number;
  mimeType: string;
  dataBase64: string;
  addedAt: string;
}

export interface CommandSettings {
  preferredModel: KoreModelChoice;
  playbackSpeed: 0.75 | 1 | 1.25 | 1.5;
  dailyFocusGoalMinutes: number;
  pomodoroMinutes: number;
  slot1Preference?: "morning" | "night";
  pyqTargetPercent?: number;
}

export interface BoardLabProgress {
  mapsSolved: string[];
  picturesSolved: string[];
  grammarSolved: string[];
}

export interface CommandBackupPayload {
  app: "Cuz MOM Said" | "BOARDS 2027: COMMAND CENTER";
  version: 1;
  exportedAt: string;
  masteredChapterIds: string[];
  watchedTopicIds: string[];
  flashcardSrs: Record<string, FlashcardSrsState>;
  pyqAttempts: PyqAttempt[];
  plannerDays: PlannerDay[];
  focusSessions: FocusSessionLog[];
  xp: number;
  unlockHistory: AchievementUnlockLog[];
  settings: CommandSettings;
  customTopics: TopicJsonSchema[];
  boardLabProgress?: BoardLabProgress;
  dailyPyqScores?: DailyPyqScoreLog[];
}
