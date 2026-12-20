import type {
  Chapter,
  PlaybackSpeed,
  ProgressState,
  StudioSceneKey,
  SubjectId,
  Topic,
  TtsModelId,
  VoiceMode,
} from "../types/history";

export const STORAGE_KEYS = {
  PROGRESS: "chronocanvas_progress_v1",
  CUSTOM_CHAPTERS: "chronocanvas_custom_chapters_v1",
} as const;

export const DEFAULT_PROGRESS: ProgressState = {
  lastSubjectId: "history",
  lastChapterId: "ch-1",
  lastChapterBySubject: { history: "ch-1" },
  lastTopicByChapter: { "ch-1": "t1-subsistence" },
  completedTopics: {},
  playbackSpeed: 1,
  voiceMode: "kore",
  ttsModelId: "gemini-3.8-flash-tts",
};

const VALID_SPEEDS: PlaybackSpeed[] = [0.75, 1, 1.25, 1.5];
const VALID_SUBJECTS: SubjectId[] = ["history", "polsci", "geography", "english", "pe"];
const VALID_MODELS: TtsModelId[] = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];

const VALID_SCENE_KEYS = new Set<StudioSceneKey>([
  "subsistence",
  "mohenjodaro",
  "social",
  "craft",
  "procurement",
  "seals",
  "decline",
  "history-vedic",
  "history-buddhism",
  "history-stupa",
  "history-amaravati",
  "pol-bipolarity",
  "pol-gorbachev",
  "pol-shock-therapy",
  "pol-unipolarity",
  "pol-india-post-soviet",
  "pol-nation-challenges",
  "pol-partition",
  "pol-princely-states",
  "pol-states-reorg",
  "geo-hd-growth",
  "geo-hd-pillars",
  "geo-hd-index",
  "geo-hd-approaches",
  "geo-railways",
  "geo-canals",
  "geo-waterways",
  "geo-cyberspace",
  "eng-marquez-crash",
  "eng-marquez-web",
  "eng-marquez-arc",
  "eng-marquez-motifs",
  "eng-donne-morning",
  "eng-donne-noon",
  "eng-donne-afternoon",
  "eng-donne-conceit",
  "pe-committees",
  "pe-knockout",
  "pe-league",
  "pe-intramural",
  "pe-yoga-obesity",
  "pe-yoga-diabetes",
  "pe-yoga-asthma",
  "pe-yoga-hypertension",
  "hist-timeline",
  "hist-route",
  "hist-archive",
  "pol-geopolitics",
  "pol-constitution",
  "pol-diplomacy",
  "geo-spatial",
  "geo-metrics",
  "geo-system",
  "eng-arc",
  "eng-motifs",
  "eng-rhetoric",
  "pe-biomech",
  "pe-nutrition",
  "pe-training",
  "blueprint-custom",
]);

export function sanitizeProgressState(raw: unknown): ProgressState {
  if (!raw || typeof raw !== "object") {
    return {
      ...DEFAULT_PROGRESS,
      lastChapterBySubject: { ...DEFAULT_PROGRESS.lastChapterBySubject },
      lastTopicByChapter: { ...DEFAULT_PROGRESS.lastTopicByChapter },
      completedTopics: {},
    };
  }
  const obj = raw as Record<string, unknown>;
  const speed = VALID_SPEEDS.includes(obj.playbackSpeed as PlaybackSpeed)
    ? (obj.playbackSpeed as PlaybackSpeed)
    : 1;
  const voiceMode: VoiceMode = obj.voiceMode === "browser" ? "browser" : "kore";
  const lastSubjectId: SubjectId = VALID_SUBJECTS.includes(obj.lastSubjectId as SubjectId)
    ? (obj.lastSubjectId as SubjectId)
    : "history";
  const ttsModelId: TtsModelId = VALID_MODELS.includes(obj.ttsModelId as TtsModelId)
    ? (obj.ttsModelId as TtsModelId)
    : "gemini-3.8-flash-tts";

  const completedTopics: Record<string, string[]> = {};
  if (obj.completedTopics && typeof obj.completedTopics === "object") {
    for (const [chapId, list] of Object.entries(obj.completedTopics as Record<string, unknown>)) {
      if (Array.isArray(list)) {
        completedTopics[chapId] = list.filter((item): item is string => typeof item === "string");
      }
    }
  }

  const lastTopicByChapter: Record<string, string> = {};
  if (obj.lastTopicByChapter && typeof obj.lastTopicByChapter === "object") {
    for (const [chapId, tid] of Object.entries(obj.lastTopicByChapter as Record<string, unknown>)) {
      if (typeof tid === "string") {
        lastTopicByChapter[chapId] = tid;
      }
    }
  }

  const lastChapterBySubject: Partial<Record<SubjectId, string>> = {};
  if (obj.lastChapterBySubject && typeof obj.lastChapterBySubject === "object") {
    for (const [subId, chapId] of Object.entries(obj.lastChapterBySubject as Record<string, unknown>)) {
      if (VALID_SUBJECTS.includes(subId as SubjectId) && typeof chapId === "string") {
        lastChapterBySubject[subId as SubjectId] = chapId;
      }
    }
  }

  return {
    lastSubjectId,
    lastChapterId: typeof obj.lastChapterId === "string" ? obj.lastChapterId : "ch-1",
    lastChapterBySubject,
    lastTopicByChapter,
    completedTopics,
    playbackSpeed: speed,
    voiceMode,
    ttsModelId,
  };
}

export function toggleTopicCompletion(
  completedMap: Record<string, string[]>,
  chapterId: string,
  topicId: string
): Record<string, string[]> {
  const existing = completedMap[chapterId] ?? [];
  const nextList = existing.includes(topicId)
    ? existing.filter((id) => id !== topicId)
    : [...existing, topicId];

  return {
    ...completedMap,
    [chapterId]: nextList,
  };
}

export function calculateChapterProgress(
  chapter: Chapter,
  completedMap: Record<string, string[]>
): { completedCount: number; totalCount: number; percent: number } {
  const totalCount = chapter.topics.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, percent: 0 };
  }
  const validIds = new Set(chapter.topics.map((t) => t.id));
  const completedCount = (completedMap[chapter.id] ?? []).filter((id) => validIds.has(id)).length;
  const percent = Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percent };
}

export interface ChapterValidationResult {
  ok: true;
  chapterId: string;
  topics: Topic[];
  title?: string;
  period?: string;
  overview?: string;
}

export interface ChapterValidationError {
  ok: false;
  error: string;
}

export function validateAndNormalizeChapterJson(
  jsonText: string,
  fallbackChapterId: string
): ChapterValidationResult | ChapterValidationError {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: "Invalid JSON syntax. Please check commas, quotes, and brackets." };
  }

  if (!parsed || typeof parsed !== "object") {
    return { ok: false, error: "Chapter JSON must be an object with a topics array." };
  }

  let obj = parsed as Record<string, unknown>;
  if (!Array.isArray(obj.topics) && Array.isArray(obj.chapters) && obj.chapters.length > 0) {
    const bundleMatch = obj.chapters.find(
      (item): item is Record<string, unknown> =>
        Boolean(
          item &&
            typeof item === "object" &&
            ((item as Record<string, unknown>).chapterId === fallbackChapterId ||
              (item as Record<string, unknown>).id === fallbackChapterId)
        )
    );
    const selected = bundleMatch ?? (obj.chapters[0] as Record<string, unknown>);
    if (selected && typeof selected === "object") {
      obj = selected;
    }
  }

  const chapterId =
    typeof obj.chapterId === "string" && obj.chapterId.trim()
      ? obj.chapterId.trim()
      : typeof obj.id === "string" && obj.id.trim()
        ? obj.id.trim()
        : fallbackChapterId;

  if (!Array.isArray(obj.topics) || obj.topics.length === 0) {
    return { ok: false, error: "The JSON must include a non-empty 'topics' array." };
  }

  const normalizedTopics: Topic[] = [];

  for (let i = 0; i < obj.topics.length; i += 1) {
    const rawTopic = obj.topics[i];
    if (!rawTopic || typeof rawTopic !== "object") {
      return { ok: false, error: `Topic at index ${i} must be an object.` };
    }
    const t = rawTopic as Record<string, unknown>;
    const title = typeof t.title === "string" ? t.title.trim() : "";
    if (!title) {
      return { ok: false, error: `Topic at index ${i} is missing a 'title'.` };
    }

    const topicId = typeof t.id === "string" && t.id.trim() ? t.id.trim() : `${chapterId}-t${i + 1}`;
    const rawHotspots = Array.isArray(t.hotspots) ? t.hotspots : [];
    const hotspots = rawHotspots.map((hs, hsIdx) => {
      const h = (hs && typeof hs === "object" ? hs : {}) as Record<string, unknown>;
      return {
        id: typeof h.id === "string" && h.id.trim() ? h.id.trim() : `${topicId}-hs${hsIdx + 1}`,
        label: typeof h.label === "string" && h.label.trim() ? h.label.trim() : `Key Point ${hsIdx + 1}`,
        x: typeof h.x === "number" ? Math.min(88, Math.max(12, h.x)) : 25 + ((hsIdx * 22) % 60),
        y: typeof h.y === "number" ? Math.min(82, Math.max(18, h.y)) : 32 + ((hsIdx * 18) % 45),
        dateOrPeriod: typeof h.dateOrPeriod === "string" ? h.dateOrPeriod : "NCERT Reference",
        keywords: Array.isArray(h.keywords)
          ? h.keywords.filter((k): k is string => typeof k === "string")
          : [],
        primarySource: typeof h.primarySource === "string" ? h.primarySource : "NCERT Primary Evidence",
        examSummary: typeof h.examSummary === "string" && h.examSummary.trim()
          ? h.examSummary.trim()
          : "Refer to NCERT Chapter notes for board exam detail.",
        hinglishHook: typeof h.hinglishHook === "string" ? h.hinglishHook : "",
      };
    });

    const rawCues = Array.isArray(t.narrationCues) ? t.narrationCues : [];
    const narrationCues = rawCues.length > 0
      ? rawCues.map((c, cIdx) => {
          const cue = (c && typeof c === "object" ? c : {}) as Record<string, unknown>;
          return {
            id: typeof cue.id === "string" && cue.id.trim() ? cue.id.trim() : `${topicId}-cue${cIdx + 1}`,
            hotspotId: typeof cue.hotspotId === "string" && cue.hotspotId.trim()
              ? cue.hotspotId.trim()
              : (hotspots[cIdx]?.id ?? hotspots[0]?.id ?? ""),
            hinglishText: typeof cue.hinglishText === "string" && cue.hinglishText.trim()
              ? cue.hinglishText.trim()
              : `${title} ka important NCERT concept samjhte hain.`,
            highlightTag: typeof cue.highlightTag === "string" ? cue.highlightTag : `Part ${cIdx + 1}`,
          };
        })
      : [
          {
            id: `${topicId}-cue1`,
            hotspotId: hotspots[0]?.id ?? "",
            hinglishText: `${title} — chalo is topic ke key board exam points revise karte hain!`,
            highlightTag: "Overview",
          },
        ];

    const rawNotes = (t.examNotes && typeof t.examNotes === "object" ? t.examNotes : {}) as Record<string, unknown>;
    const rawBlueprint = (rawNotes.fiveMarkBlueprint && typeof rawNotes.fiveMarkBlueprint === "object"
      ? rawNotes.fiveMarkBlueprint
      : {}) as Record<string, unknown>;

    const sceneKey: StudioSceneKey =
      typeof t.sceneKey === "string" && VALID_SCENE_KEYS.has(t.sceneKey as StudioSceneKey)
        ? (t.sceneKey as StudioSceneKey)
        : "blueprint-custom";

    normalizedTopics.push({
      id: topicId,
      number: typeof t.number === "number" ? t.number : i + 1,
      title,
      subtitle: typeof t.subtitle === "string" ? t.subtitle : "Custom CBSE Chapter Topic",
      timeframe: typeof t.timeframe === "string" ? t.timeframe : "NCERT Syllabus",
      sceneKey,
      hotspots,
      narrationCues,
      examNotes: {
        keyTerms: Array.isArray(rawNotes.keyTerms)
          ? rawNotes.keyTerms
              .filter((kt): kt is { term: string; definition: string } =>
                Boolean(kt && typeof kt === "object" && "term" in kt && "definition" in kt)
              )
          : [],
        importantDates: Array.isArray(rawNotes.importantDates)
          ? rawNotes.importantDates
              .filter((d): d is { date: string; event: string } =>
                Boolean(d && typeof d === "object" && "date" in d && "event" in d)
              )
          : [],
        primarySources: Array.isArray(rawNotes.primarySources)
          ? rawNotes.primarySources.filter((s): s is string => typeof s === "string")
          : [],
        hinglishRecallHook: typeof rawNotes.hinglishRecallHook === "string"
          ? rawNotes.hinglishRecallHook
          : `${title} ke keywords aur dates highlight karo!`,
        fiveMarkBlueprint: {
          question: typeof rawBlueprint.question === "string"
            ? rawBlueprint.question
            : `Explain the major developments covered under ${title}.`,
          intro: typeof rawBlueprint.intro === "string"
            ? rawBlueprint.intro
            : `${title} represents a central theme in NCERT Class 12 History.`,
          points: Array.isArray(rawBlueprint.points)
            ? rawBlueprint.points.filter((p): p is string => typeof p === "string")
            : hotspots.map((hs) => `${hs.label}: ${hs.examSummary}`),
          conclusion: typeof rawBlueprint.conclusion === "string"
            ? rawBlueprint.conclusion
            : "These historical developments shaped the broader socio-political trajectory of the period.",
        },
      },
    });
  }

  return {
    ok: true,
    chapterId,
    topics: normalizedTopics,
    title: typeof obj.title === "string" ? obj.title.trim() : undefined,
    period: typeof obj.period === "string" ? obj.period.trim() : undefined,
    overview: typeof obj.overview === "string" ? obj.overview.trim() : undefined,
  };
}

export interface DeclinePhaseInfo {
  yearLabel: string;
  phaseName: string;
  urbanDensity: number; // 0 to 1
  riverFlow: number; // 0 to 1
  forestCover: number; // 0 to 1
  sealsActive: boolean;
  caption: string;
}

export function getDeclinePhaseFromProgress(sliderValue: number): DeclinePhaseInfo {
  // sliderValue: 0 (2600 BCE Peak) -> 100 (1924 CE Discovery)
  if (sliderValue < 30) {
    return {
      yearLabel: "c. 2600–2000 BCE",
      phaseName: "Mature Harappan Peak",
      urbanDensity: 1,
      riverFlow: 1,
      forestCover: 0.95,
      sealsActive: true,
      caption: "Standardized 1:2:4 bricks, full river flow, thriving seals, chert weights & overseas trade.",
    };
  }
  if (sliderValue < 65) {
    return {
      yearLabel: "c. 1900 BCE",
      phaseName: "Transition & Ecological Stress",
      urbanDensity: 0.55,
      riverFlow: 0.45,
      forestCover: 0.4,
      sealsActive: false,
      caption: "Deforestation, floods & river shifts begin; unifying Harappan state weakens.",
    };
  }
  if (sliderValue < 88) {
    return {
      yearLabel: "c. 1800 BCE",
      phaseName: "Late Harappan Rural Shift",
      urbanDensity: 0.2,
      riverFlow: 0.25,
      forestCover: 0.25,
      sealsActive: false,
      caption: "Cholistan abandoned; migrations east/south into Gujarat, Haryana & Western UP.",
    };
  }
  return {
    yearLabel: "1924–1944 CE",
    phaseName: "ASI Rediscovery & Stratigraphy",
    urbanDensity: 0.25,
    riverFlow: 0.4,
    forestCover: 0.35,
    sealsActive: true,
    caption: "John Marshall announces civilisation (1924); R.E.M. Wheeler introduces stratigraphy (1944).",
  };
}

export function getCueIndexForHotspot(topic: Topic, hotspotId: string): number {
  return topic.narrationCues.findIndex((cue) => cue.hotspotId === hotspotId);
}

export function serializeChapterToJson(chapter: Chapter): string {
  return JSON.stringify(
    {
      chapterId: chapter.id,
      subjectId: chapter.subjectId,
      bookPart: chapter.bookPart,
      bookLabel: chapter.bookLabel,
      chapterNumber: chapter.chapterNumber,
      title: chapter.title,
      period: chapter.period,
      overview: chapter.overview,
      topics: chapter.topics,
    },
    null,
    2
  );
}

export function serializeAllChaptersBundle(chapters: Chapter[]): string {
  return JSON.stringify(
    {
      studio: "ChronoCanvas Studio: Class 12 Humanities",
      syllabus: "CBSE NCERT 2026-27",
      totalChapters: chapters.length,
      exportedAt: new Date().toISOString(),
      chapters: chapters.map((chapter) => ({
        chapterId: chapter.id,
        subjectId: chapter.subjectId,
        bookPart: chapter.bookPart,
        bookLabel: chapter.bookLabel,
        chapterNumber: chapter.chapterNumber,
        title: chapter.title,
        period: chapter.period,
        overview: chapter.overview,
        topics: chapter.topics,
      })),
    },
    null,
    2
  );
}

