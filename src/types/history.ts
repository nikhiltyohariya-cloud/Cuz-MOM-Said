export type SubjectId = "history" | "polsci" | "geography" | "english" | "pe";

export type BookPart = "I" | "II" | "III";

export type PlaybackSpeed = 0.75 | 1 | 1.25 | 1.5;

export type VoiceMode = "kore" | "browser";

export type StageViewMode = "video" | "interactive";

export type AudioTierStatus = "bundled" | "cached" | "online" | "device";

export type TtsModelId = "gemini-3.8-flash-lite-tts" | "gemini-3.8-flash-tts";

export interface SubjectInfo {
  id: SubjectId;
  shortLabel: string;
  fullName: string;
  syllabusLabel: string;
}

export const SUBJECTS: SubjectInfo[] = [
  {
    id: "history",
    shortLabel: "History",
    fullName: "History",
    syllabusLabel: "Themes in Indian History I–III",
  },
  {
    id: "polsci",
    shortLabel: "Pol Sci",
    fullName: "Political Science",
    syllabusLabel: "World & Indian Politics",
  },
  {
    id: "geography",
    shortLabel: "Geography",
    fullName: "Geography",
    syllabusLabel: "Human & India Geography",
  },
  {
    id: "english",
    shortLabel: "English Elective",
    fullName: "English Elective",
    syllabusLabel: "Kaleidoscope Anthology",
  },
  {
    id: "pe",
    shortLabel: "Physical Ed",
    fullName: "Physical Education",
    syllabusLabel: "CBSE Code 048",
  },
];

export interface Hotspot {
  id: string;
  label: string;
  x: number; // Percentage 0-100 across the SVG stage
  y: number; // Percentage 0-100 down the SVG stage
  dateOrPeriod: string;
  keywords: string[];
  primarySource: string;
  examSummary: string;
  hinglishHook: string;
}

export interface NarrationCue {
  id: string;
  hotspotId: string;
  hinglishText: string;
  highlightTag: string;
}

export interface ExamNotes {
  keyTerms: Array<{ term: string; definition: string }>;
  importantDates: Array<{ date: string; event: string }>;
  primarySources: string[];
  hinglishRecallHook: string;
  fiveMarkBlueprint: {
    question: string;
    intro: string;
    points: string[];
    conclusion: string;
  };
}

export type Theme1SceneKey =
  | "subsistence"
  | "mohenjodaro"
  | "social"
  | "craft"
  | "procurement"
  | "seals"
  | "decline";

export type StudioSceneKey =
  | Theme1SceneKey
  | "history-vedic"
  | "history-buddhism"
  | "history-stupa"
  | "history-amaravati"
  | "pol-bipolarity"
  | "pol-gorbachev"
  | "pol-shock-therapy"
  | "pol-unipolarity"
  | "pol-india-post-soviet"
  | "pol-nation-challenges"
  | "pol-partition"
  | "pol-princely-states"
  | "pol-states-reorg"
  | "geo-hd-growth"
  | "geo-hd-pillars"
  | "geo-hd-index"
  | "geo-hd-approaches"
  | "geo-railways"
  | "geo-canals"
  | "geo-waterways"
  | "geo-cyberspace"
  | "eng-marquez-crash"
  | "eng-marquez-web"
  | "eng-marquez-arc"
  | "eng-marquez-motifs"
  | "eng-donne-morning"
  | "eng-donne-noon"
  | "eng-donne-afternoon"
  | "eng-donne-conceit"
  | "pe-committees"
  | "pe-knockout"
  | "pe-league"
  | "pe-intramural"
  | "pe-yoga-obesity"
  | "pe-yoga-diabetes"
  | "pe-yoga-asthma"
  | "pe-yoga-hypertension"
  | "hist-timeline"
  | "hist-route"
  | "hist-archive"
  | "pol-geopolitics"
  | "pol-constitution"
  | "pol-diplomacy"
  | "geo-spatial"
  | "geo-metrics"
  | "geo-system"
  | "eng-arc"
  | "eng-motifs"
  | "eng-rhetoric"
  | "pe-biomech"
  | "pe-nutrition"
  | "pe-training"
  | "blueprint-custom";

export interface Topic {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  timeframe: string;
  sceneKey: StudioSceneKey;
  hotspots: Hotspot[];
  narrationCues: NarrationCue[];
  examNotes: ExamNotes;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  bookPart: BookPart;
  bookLabel: string;
  chapterNumber: number;
  title: string;
  period: string;
  overview: string;
  isLoaded: boolean;
  isCustom?: boolean;
  topics: Topic[];
}

export interface ProgressState {
  lastSubjectId: SubjectId;
  lastChapterId: string;
  lastChapterBySubject: Partial<Record<SubjectId, string>>;
  lastTopicByChapter: Record<string, string>;
  completedTopics: Record<string, string[]>; // chapterId -> topicId[]
  playbackSpeed: PlaybackSpeed;
  voiceMode: VoiceMode;
  ttsModelId: TtsModelId;
}
