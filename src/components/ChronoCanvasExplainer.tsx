import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, CheckCircle2, ChevronDown, Film, FileJson, ListChecks, MonitorPlay, MousePointerClick } from "lucide-react";
import { ALL_SYLLABUS_CHAPTERS } from "../data/syllabus";
import { useNarrationPlayer } from "../hooks/useNarrationPlayer";
import type {
  Chapter,
  Hotspot,
  PlaybackSpeed,
  ProgressState,
  StageViewMode,
  SubjectId,
  Topic,
  TtsModelId,
} from "../types/history";
import {
  calculateChapterProgress,
  DEFAULT_PROGRESS,
  getCueIndexForHotspot,
  sanitizeProgressState,
  STORAGE_KEYS,
  toggleTopicCompletion,
  validateAndNormalizeChapterJson,
} from "../utils/chapterUtils";
import {
  buildChapterTimeline,
  computeCameraFocusTransform,
  findTimelinePositionAtTime,
  getTimelineTimeForPosition,
} from "../utils/videoTimeline";
import { AddChapterModal } from "./AddChapterModal";
import { BackdropCanvas } from "./BackdropCanvas";
import { ExamNotesDrawer } from "./ExamNotesDrawer";
import { HotspotPopup } from "./HotspotPopup";
import { OfflineAudioModal } from "./OfflineAudioModal";
import { PlaybackDock } from "./PlaybackDock";
import { VideoStageProvider } from "./SceneStageFrame";
import { TopNavBar } from "./TopNavBar";
import { VideoExportModal } from "./VideoExportModal";
import { VideoStageOverlay } from "./VideoStageOverlay";
import { VoxelDioramaStage } from "./explainer/VoxelDioramaStage";
import { CustomOrBlueprintScene } from "./scenes/CustomOrBlueprintScene";
import { SceneEnglish } from "./scenes/SceneEnglish";
import { SceneGeography } from "./scenes/SceneGeography";
import {
  SceneMohenjodaro,
  SceneSocial,
  SceneSubsistence,
} from "./scenes/SceneGroupEarly";
import {
  SceneCraft,
  SceneDecline,
  SceneProcurement,
  SceneSeals,
} from "./scenes/SceneGroupLate";
import { SceneHistoryTheme4 } from "./scenes/SceneHistoryTheme4";
import { ScenePhysicalEd } from "./scenes/ScenePhysicalEd";
import { ScenePolSci } from "./scenes/ScenePolSci";
import { SceneSubjectAtlas, type AtlasSceneKey } from "./scenes/SceneSubjectAtlas";

interface CustomChapterOverride {
  topics: Topic[];
  title?: string;
  period?: string;
  overview?: string;
}

const ATLAS_SCENE_KEYS = new Set<string>([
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
]);

function loadStoredProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return raw ? sanitizeProgressState(JSON.parse(raw)) : sanitizeProgressState(DEFAULT_PROGRESS);
  } catch {
    return sanitizeProgressState(DEFAULT_PROGRESS);
  }
}

function loadCustomChapterOverrides(): Record<string, CustomChapterOverride> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.CUSTOM_CHAPTERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Record<string, CustomChapterOverride>;
  } catch {
    return {};
  }
}

interface ChronoCanvasExplainerProps {
  presetSubjectId?: SubjectId | "all";
  presetNonce?: number;
  onTopicCompleted?: (topicId: string) => void;
  onBundledCountChange?: (count: number) => void;
}

export function ChronoCanvasExplainer({
  presetSubjectId,
  presetNonce,
  onTopicCompleted,
  onBundledCountChange,
}: ChronoCanvasExplainerProps) {
  const [progress, setProgress] = useState<ProgressState>(() => loadStoredProgress());
  const [customChapters, setCustomChapters] = useState<Record<string, CustomChapterOverride>>(() =>
    loadCustomChapterOverrides()
  );

  const [stageMode, setStageMode] = useState<StageViewMode>("reel3d");
  const [showCaptions, setShowCaptions] = useState(true);
  const [autoZoom, setAutoZoom] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isAddChapterOpen, setIsAddChapterOpen] = useState(false);
  const [isOfflineAudioOpen, setIsOfflineAudioOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const id = window.setTimeout(() => setToastMsg(null), 3200);
    return () => window.clearTimeout(id);
  }, [toastMsg]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CUSTOM_CHAPTERS, JSON.stringify(customChapters));
    } catch {
      // Ignore quota errors
    }
  }, [customChapters]);

  const chapters: Chapter[] = useMemo(() => {
    return ALL_SYLLABUS_CHAPTERS.map((chap) => {
      const override = customChapters[chap.id];
      if (!override) return chap;
      return {
        ...chap,
        isLoaded: true,
        isCustom: true,
        title: override.title ?? chap.title,
        period: override.period ?? chap.period,
        overview: override.overview ?? chap.overview,
        topics: override.topics,
      };
    });
  }, [customChapters]);

  const chaptersInSubject = useMemo(
    () => chapters.filter((c) => c.subjectId === progress.lastSubjectId),
    [chapters, progress.lastSubjectId]
  );

  const activeChapter = useMemo(() => {
    return (
      chaptersInSubject.find((c) => c.id === progress.lastChapterId) ??
      chaptersInSubject[0] ??
      chapters[0]
    );
  }, [chapters, chaptersInSubject, progress.lastChapterId]);

  const activeTopicIndex = useMemo(() => {
    const rememberedId = progress.lastTopicByChapter[activeChapter.id];
    const foundIdx = activeChapter.topics.findIndex((t) => t.id === rememberedId);
    return foundIdx >= 0 ? foundIdx : 0;
  }, [activeChapter, progress.lastTopicByChapter]);

  const activeTopic = activeChapter.topics[activeTopicIndex] ?? null;

  // Apply subject preset when jumped from Overview card
  useEffect(() => {
    if (!presetSubjectId || presetSubjectId === "all") return;
    const targetChapters = chapters.filter((c) => c.subjectId === presetSubjectId);
    if (targetChapters.length === 0) return;
    setProgress((prev) => {
      const rememberedChapId = prev.lastChapterBySubject[presetSubjectId];
      const nextChap =
        targetChapters.find((c) => c.id === rememberedChapId) ?? targetChapters[0];
      return {
        ...prev,
        lastSubjectId: presetSubjectId,
        lastChapterId: nextChap.id,
        lastChapterBySubject: {
          ...prev.lastChapterBySubject,
          [presetSubjectId]: nextChap.id,
        },
      };
    });
    setActiveHotspotId(null);
  }, [presetSubjectId, presetNonce]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSelectSubject = useCallback(
    (subjectId: SubjectId) => {
      const list = chapters.filter((c) => c.subjectId === subjectId);
      if (list.length === 0) return;
      setProgress((prev) => {
        const rememberedId = prev.lastChapterBySubject[subjectId];
        const nextChap = list.find((c) => c.id === rememberedId) ?? list[0];
        return {
          ...prev,
          lastSubjectId: subjectId,
          lastChapterId: nextChap.id,
          lastChapterBySubject: {
            ...prev.lastChapterBySubject,
            [subjectId]: nextChap.id,
          },
        };
      });
      setActiveHotspotId(null);
    },
    [chapters]
  );

  const handleSelectChapter = useCallback(
    (chapterId: string) => {
      const found = chapters.find((c) => c.id === chapterId);
      if (!found) return;
      setProgress((prev) => ({
        ...prev,
        lastSubjectId: found.subjectId,
        lastChapterId: found.id,
        lastChapterBySubject: {
          ...prev.lastChapterBySubject,
          [found.subjectId]: found.id,
        },
      }));
      setActiveHotspotId(null);
    },
    [chapters]
  );

  const handleSelectTopic = useCallback(
    (topicId: string) => {
      setProgress((prev) => ({
        ...prev,
        lastTopicByChapter: {
          ...prev.lastTopicByChapter,
          [activeChapter.id]: topicId,
        },
      }));
      setActiveHotspotId(null);
      setIsTopicMenuOpen(false);
    },
    [activeChapter.id]
  );

  const handleMarkTopicCompleted = useCallback(
    (topicId: string) => {
      setProgress((prev) => {
        const existing = prev.completedTopics[activeChapter.id] ?? [];
        if (existing.includes(topicId)) return prev;
        return {
          ...prev,
          completedTopics: toggleTopicCompletion(prev.completedTopics, activeChapter.id, topicId),
        };
      });
      onTopicCompleted?.(topicId);
    },
    [activeChapter.id, onTopicCompleted]
  );

  const handleToggleComplete = useCallback(() => {
    if (!activeTopic) return;
    setProgress((prev) => {
      const existing = prev.completedTopics[activeChapter.id] ?? [];
      const markingDone = !existing.includes(activeTopic.id);
      if (markingDone) onTopicCompleted?.(activeTopic.id);
      return {
        ...prev,
        completedTopics: toggleTopicCompletion(
          prev.completedTopics,
          activeChapter.id,
          activeTopic.id
        ),
      };
    });
  }, [activeChapter.id, activeTopic, onTopicCompleted]);

  const handleRequestNextTopic = useCallback((): boolean => {
    if (activeTopicIndex < activeChapter.topics.length - 1) {
      const nextTopic = activeChapter.topics[activeTopicIndex + 1];
      handleSelectTopic(nextTopic.id);
      return true;
    }
    return false;
  }, [activeChapter.topics, activeTopicIndex, handleSelectTopic]);

  const player = useNarrationPlayer({
    subjectId: activeChapter.subjectId,
    chapterId: activeChapter.id,
    topicId: activeTopic?.id ?? null,
    topicTitle: activeTopic?.title,
    cues: activeTopic?.narrationCues ?? [],
    speed: progress.playbackSpeed,
    ttsModelId: progress.ttsModelId,
    autoAdvanceTopic: stageMode === "video" || stageMode === "reel3d",
    onRequestNextTopic: handleRequestNextTopic,
    onTopicFinished: handleMarkTopicCompleted,
    onManifestUpdated: (manifest) => {
      onBundledCountChange?.(Object.keys(manifest.clips).length);
    },
  });

  const chapterTimeline = useMemo(
    () => buildChapterTimeline(activeChapter.topics, player.cueDurations),
    [activeChapter.topics, player.cueDurations]
  );

  const elapsedSeconds = useMemo(
    () =>
      getTimelineTimeForPosition(
        chapterTimeline,
        activeTopicIndex,
        player.currentCueIndex,
        player.cueElapsedSeconds
      ),
    [chapterTimeline, activeTopicIndex, player.currentCueIndex, player.cueElapsedSeconds]
  );

  const syncedHotspotId = player.currentCue?.hotspotId ?? null;
  const activeHotspot: Hotspot | null = useMemo(() => {
    if (!activeTopic || !activeHotspotId) return null;
    return activeTopic.hotspots.find((h) => h.id === activeHotspotId) ?? null;
  }, [activeHotspotId, activeTopic]);

  const spotlightHotspot: Hotspot | null = useMemo(() => {
    if (!activeTopic || !syncedHotspotId) return null;
    return activeTopic.hotspots.find((h) => h.id === syncedHotspotId) ?? null;
  }, [activeTopic, syncedHotspotId]);

  const cameraFocus = useMemo(
    () =>
      computeCameraFocusTransform(
        spotlightHotspot,
        (stageMode === "video" || stageMode === "reel3d") && autoZoom
      ),
    [spotlightHotspot, stageMode, autoZoom]
  );

  const handleSelectHotspot = useCallback(
    (hs: Hotspot) => {
      setActiveHotspotId(hs.id);
      if (activeTopic) {
        const cueIdx = getCueIndexForHotspot(activeTopic, hs.id);
        if (cueIdx >= 0) {
          player.jumpToCue(cueIdx, false);
        }
      }
    },
    [activeTopic, player]
  );

  const handlePrevTopic = useCallback(() => {
    if (activeTopicIndex > 0) {
      const prevTopic = activeChapter.topics[activeTopicIndex - 1];
      player.prepareTopicTransition(
        0,
        player.isPlaying && (stageMode === "video" || stageMode === "reel3d")
      );
      handleSelectTopic(prevTopic.id);
    }
  }, [activeChapter.topics, activeTopicIndex, handleSelectTopic, player, stageMode]);

  const handleNextTopic = useCallback(() => {
    if (activeTopicIndex < activeChapter.topics.length - 1) {
      const nextTopic = activeChapter.topics[activeTopicIndex + 1];
      player.prepareTopicTransition(
        0,
        player.isPlaying && (stageMode === "video" || stageMode === "reel3d")
      );
      handleSelectTopic(nextTopic.id);
    }
  }, [activeChapter.topics, activeTopicIndex, handleSelectTopic, player, stageMode]);

  const handleSeekToTime = useCallback(
    (seconds: number) => {
      const pos = findTimelinePositionAtTime(chapterTimeline, seconds);
      const targetTopic = activeChapter.topics[pos.topicIndex];
      if (!targetTopic) return;
      if (pos.topicIndex !== activeTopicIndex) {
        player.prepareTopicTransition(pos.cueIndex, player.isPlaying);
        handleSelectTopic(targetTopic.id);
      } else {
        player.jumpToCue(pos.cueIndex, player.isPlaying);
      }
    },
    [activeChapter.topics, activeTopicIndex, chapterTimeline, handleSelectTopic, player]
  );

  const handleToggleFullscreen = useCallback(() => {
    const el = stageContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const handleSubmitChapterJson = useCallback(
    (jsonText: string): string | null => {
      const res = validateAndNormalizeChapterJson(jsonText, activeChapter.id);
      if (!res.ok) return res.error;
      const targetId = chapters.some((c) => c.id === res.chapterId)
        ? res.chapterId
        : activeChapter.id;
      setCustomChapters((prev) => ({
        ...prev,
        [targetId]: {
          topics: res.topics,
          title: res.title,
          period: res.period,
          overview: res.overview,
        },
      }));
      const targetChap = chapters.find((c) => c.id === targetId);
      setProgress((prev) => ({
        ...prev,
        lastSubjectId: targetChap?.subjectId ?? prev.lastSubjectId,
        lastChapterId: targetId,
        lastTopicByChapter: {
          ...prev.lastTopicByChapter,
          [targetId]: res.topics[0].id,
        },
      }));
      setActiveHotspotId(null);
      setToastMsg(`Loaded ${res.topics.length} topic${res.topics.length === 1 ? "" : "s"} into chapter.`);
      return null;
    },
    [activeChapter.id, chapters]
  );

  const activateTopicForCapture = useCallback(
    async (topicId: string, hotspotId: string): Promise<SVGSVGElement | null> => {
      handleSelectTopic(topicId);
      setActiveHotspotId(hotspotId);
      await new Promise((resolve) => window.setTimeout(resolve, 180));
      return (
        stageContainerRef.current?.querySelector<SVGSVGElement>("svg[role='img']") ??
        stageContainerRef.current?.querySelector<SVGSVGElement>("svg") ??
        null
      );
    },
    [handleSelectTopic]
  );

  const { completedCount, totalCount } = calculateChapterProgress(
    activeChapter,
    progress.completedTopics
  );
  const completedTopicIds = progress.completedTopics[activeChapter.id] ?? [];

  const renderScene = () => {
    if (!activeTopic || !activeChapter.isLoaded) {
      return (
        <CustomOrBlueprintScene
          chapter={activeChapter}
          topic={activeTopic}
          syncedHotspotId={syncedHotspotId}
          activeHotspotId={activeHotspotId}
          onSelectHotspot={handleSelectHotspot}
          onOpenAddJson={() => setIsAddChapterOpen(true)}
        />
      );
    }

    const commonProps = {
      hotspots: activeTopic.hotspots,
      activeHotspotId,
      syncedHotspotId,
      onSelectHotspot: handleSelectHotspot,
    };

    switch (activeTopic.sceneKey) {
      case "subsistence":
        return <SceneSubsistence {...commonProps} />;
      case "mohenjodaro":
        return <SceneMohenjodaro {...commonProps} />;
      case "social":
        return <SceneSocial {...commonProps} />;
      case "craft":
        return <SceneCraft {...commonProps} />;
      case "procurement":
        return <SceneProcurement {...commonProps} />;
      case "seals":
        return <SceneSeals {...commonProps} />;
      case "decline":
        return <SceneDecline {...commonProps} />;
      case "history-vedic":
      case "history-buddhism":
      case "history-stupa":
      case "history-amaravati":
        return <SceneHistoryTheme4 sceneKey={activeTopic.sceneKey} {...commonProps} />;
      case "pol-bipolarity":
      case "pol-gorbachev":
      case "pol-shock-therapy":
      case "pol-unipolarity":
      case "pol-india-post-soviet":
      case "pol-nation-challenges":
      case "pol-partition":
      case "pol-princely-states":
      case "pol-states-reorg":
        return <ScenePolSci sceneKey={activeTopic.sceneKey} {...commonProps} />;
      case "geo-hd-growth":
      case "geo-hd-pillars":
      case "geo-hd-index":
      case "geo-hd-approaches":
      case "geo-railways":
      case "geo-canals":
      case "geo-waterways":
      case "geo-cyberspace":
        return <SceneGeography sceneKey={activeTopic.sceneKey} {...commonProps} />;
      case "eng-marquez-crash":
      case "eng-marquez-web":
      case "eng-marquez-arc":
      case "eng-marquez-motifs":
      case "eng-donne-morning":
      case "eng-donne-noon":
      case "eng-donne-afternoon":
      case "eng-donne-conceit":
        return <SceneEnglish sceneKey={activeTopic.sceneKey} {...commonProps} />;
      case "pe-committees":
      case "pe-knockout":
      case "pe-league":
      case "pe-intramural":
      case "pe-yoga-obesity":
      case "pe-yoga-diabetes":
      case "pe-yoga-asthma":
      case "pe-yoga-hypertension":
        return <ScenePhysicalEd sceneKey={activeTopic.sceneKey} {...commonProps} />;
      default:
        if (ATLAS_SCENE_KEYS.has(activeTopic.sceneKey)) {
          return (
            <SceneSubjectAtlas
              sceneKey={activeTopic.sceneKey as AtlasSceneKey}
              chapter={activeChapter}
              topic={activeTopic}
              {...commonProps}
            />
          );
        }
        return (
          <CustomOrBlueprintScene
            chapter={activeChapter}
            topic={activeTopic}
            syncedHotspotId={syncedHotspotId}
            activeHotspotId={activeHotspotId}
            onSelectHotspot={handleSelectHotspot}
            onOpenAddJson={() => setIsAddChapterOpen(true)}
          />
        );
    }
  };

  return (
    <div
      ref={stageContainerRef}
      className="flex h-[calc(100vh-4rem)] min-h-[600px] w-full flex-col overflow-hidden bg-[#f5efe2] text-[#2c221e]"
    >
      {/* Original ChronoCanvas Studio Top Navigation Bar */}
      <TopNavBar
        activeSubjectId={progress.lastSubjectId}
        chaptersInSubject={chaptersInSubject}
        activeChapter={activeChapter}
        completedCount={completedCount}
        totalCount={totalCount}
        bundledAudioCount={Object.keys(player.bundledManifest?.clips ?? {}).length}
        isNotesOpen={isNotesOpen}
        onSelectSubject={handleSelectSubject}
        onSelectChapter={handleSelectChapter}
        onOpenOfflineAudio={() => setIsOfflineAudioOpen(true)}
        onToggleNotes={() => setIsNotesOpen((o) => !o)}
      />

      {/* Compact Stage Header Strip: Topic Title + Chapter Topics Popover + Video/Interactive Switch */}
      {activeTopic && (
        <div className="relative z-30 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#2c221e]/10 bg-[#f5efe2] px-3 py-1.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsTopicMenuOpen((o) => !o)}
                aria-expanded={isTopicMenuOpen}
                aria-haspopup="listbox"
                data-testid="chapter-topics-menu-btn"
                className="inline-flex items-center gap-1 rounded bg-[#2c221e] px-2 py-0.5 text-[11px] font-semibold text-[#faf6ed] transition-colors hover:bg-[#b55239] whitespace-nowrap"
              >
                <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono-archival">
                  {activeTopic.number}/{activeChapter.topics.length}
                </span>
                <ChevronDown className="h-3 w-3 opacity-80" aria-hidden="true" />
              </button>

              {isTopicMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsTopicMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="listbox"
                    aria-label={`All topics in ${activeChapter.title}`}
                    className="absolute left-0 top-full z-40 mt-1.5 w-[min(90vw,360px)] overflow-hidden rounded-lg border border-[#2c221e]/20 bg-[#faf6ed] shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-[#2c221e]/10 bg-[#ebe2cf]/60 px-3 py-2">
                      <span className="text-xs font-bold text-[#2c221e] truncate">
                        All {activeChapter.topics.length} Topics · Ch. {activeChapter.chapterNumber}
                      </span>
                      <span className="font-mono-archival text-[10px] font-semibold text-[#5a4a42] whitespace-nowrap">
                        {completedCount}/{totalCount} Done
                      </span>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-[#2c221e]/8">
                      {activeChapter.topics.map((t) => {
                        const isActive = t.id === activeTopic.id;
                        const isDone = completedTopicIds.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onClick={() => handleSelectTopic(t.id)}
                            className={`flex w-full items-start gap-2.5 px-3 py-2 text-left transition-colors ${
                              isActive
                                ? "bg-[#f9e7e0] text-[#2c221e]"
                                : "hover:bg-[#f5efe2] text-[#2c221e]"
                            }`}
                          >
                            <span
                              className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono-archival text-[11px] font-bold ${
                                isActive
                                  ? "bg-[#b55239] text-[#faf6ed]"
                                  : isDone
                                    ? "bg-[#e6efe8] text-[#2e6f40]"
                                    : "bg-[#ebe2cf] text-[#5a4a42]"
                              }`}
                            >
                              {t.number}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold leading-snug text-[#2c221e]">
                                {t.title}
                              </p>
                              <p className="font-mono-archival text-[10px] text-[#5a4a42] truncate">
                                {t.timeframe}
                              </p>
                            </div>
                            {isDone && (
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2e6f40]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <h2 className="font-serif-display truncate text-sm sm:text-base font-bold text-[#2c221e]">
              {activeTopic.title}
            </h2>
            <span className="hidden md:inline font-mono-archival text-[11px] text-[#5a4a42] whitespace-nowrap">
              · {activeTopic.timeframe}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label="Stage view mode"
              className="flex items-center rounded-md border border-[#2c221e]/15 bg-[#faf6ed] p-0.5"
            >
              <button
                type="button"
                onClick={() => setStageMode("reel3d")}
                aria-pressed={stageMode === "reel3d"}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  stageMode === "reel3d"
                    ? "bg-[#2c221e] text-[#faf6ed]"
                    : "text-[#5a4a42] hover:text-[#2c221e]"
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3D Reel</span>
              </button>
              <button
                type="button"
                onClick={() => setStageMode("video")}
                aria-pressed={stageMode === "video"}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  stageMode === "video"
                    ? "bg-[#b55239] text-[#faf6ed]"
                    : "text-[#5a4a42] hover:text-[#2c221e]"
                }`}
              >
                <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                <span>2D Video</span>
              </button>
              <button
                type="button"
                onClick={() => setStageMode("interactive")}
                aria-pressed={stageMode === "interactive"}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  stageMode === "interactive"
                    ? "bg-[#2c221e] text-[#faf6ed]"
                    : "text-[#5a4a42] hover:text-[#2c221e]"
                }`}
              >
                <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsAddChapterOpen(true)}
              className="inline-flex items-center gap-1 rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-2.5 py-1 text-[11px] font-semibold text-[#2c221e] hover:border-[#b55239] whitespace-nowrap"
            >
              <FileJson className="h-3.5 w-3.5 text-[#b55239]" aria-hidden="true" />
              <span className="hidden sm:inline">Chapter .json</span>
            </button>

            <button
              type="button"
              onClick={() => setIsExportModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1 rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-2.5 py-1 text-[11px] font-semibold text-[#3d4f5c] hover:border-[#3d4f5c] whitespace-nowrap"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export Video</span>
            </button>
          </div>
        </div>
      )}

      {/* Main 3D / 2D Explainer Stage */}
      <div className="relative flex flex-1 min-h-0 flex-col overflow-y-auto md:overflow-hidden bg-[#f5efe2]">
        <div className="relative h-[260px] sm:h-[330px] md:h-full w-full shrink-0 md:flex-1 md:min-h-0">
          {stageMode === "reel3d" && activeTopic ? (
            <div className="relative z-10 h-full w-full">
              <VoxelDioramaStage
                chapter={activeChapter}
                topic={activeTopic}
                activeHotspotId={activeHotspotId}
                syncedHotspotId={syncedHotspotId}
                currentCue={player.currentCue}
                currentCueIndex={player.currentCueIndex}
                cueElapsedSeconds={player.cueElapsedSeconds}
                cueDurationSeconds={
                  (player.currentCue && player.cueDurations[player.currentCue.id]) || 7
                }
                isPlaying={player.isPlaying}
                isLoadingAudio={player.isLoadingAudio}
                showCaptions={showCaptions}
                autoZoom={autoZoom}
                audioTierStatus={player.audioTierStatus}
                onTogglePlay={player.togglePlay}
                onSelectHotspot={handleSelectHotspot}
              />

              {activeHotspot && activeHotspotId && (
                <div className="pointer-events-none absolute inset-x-3 bottom-14 z-20 hidden md:flex justify-end sm:inset-x-5">
                  <div className="pointer-events-auto">
                    <HotspotPopup
                      hotspot={activeHotspot}
                      onClose={() => setActiveHotspotId(null)}
                    />
                  </div>
                </div>
              )}

              {toastMsg && (
                <div
                  role="status"
                  className="pointer-events-none absolute right-4 top-12 z-30 rounded-md border border-[#2e6f40]/40 bg-[#e6efe8] px-3 py-1.5 text-xs font-semibold text-[#2e6f40] shadow-md"
                >
                  {toastMsg}
                </div>
              )}
            </div>
          ) : (
            <>
              <BackdropCanvas />

              <VideoStageProvider
                value={{
                  stageMode,
                  cameraFocus,
                  spotlightHotspot,
                }}
              >
                <div className="relative z-10 h-full w-full">
                  {renderScene()}

                  {stageMode === "video" && activeTopic && (
                    <VideoStageOverlay
                      topic={activeTopic}
                      totalTopics={activeChapter.topics.length}
                      currentCue={player.currentCue}
                      currentCueIndex={player.currentCueIndex}
                      isPlaying={player.isPlaying}
                      isLoadingAudio={player.isLoadingAudio}
                      showCaptions={showCaptions}
                      audioTierStatus={player.audioTierStatus}
                      onTogglePlay={player.togglePlay}
                    />
                  )}

                  {stageMode === "interactive" && activeHotspot && (
                    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 hidden md:flex justify-end sm:inset-x-5 sm:bottom-4">
                      <div className="pointer-events-auto">
                        <HotspotPopup
                          hotspot={activeHotspot}
                          onClose={() => setActiveHotspotId(null)}
                        />
                      </div>
                    </div>
                  )}

                  {toastMsg && (
                    <div
                      role="status"
                      className="pointer-events-none absolute right-4 top-3 z-30 rounded-md border border-[#2e6f40]/40 bg-[#e6efe8] px-3 py-1.5 text-xs font-semibold text-[#2e6f40] shadow-md"
                    >
                      {toastMsg}
                    </div>
                  )}
                </div>
              </VideoStageProvider>
            </>
          )}
        </div>

        {/* Mobile Readable Concept Cards Below 2D Diagram */}
        {activeTopic && (
          <section
            aria-label="Topic key concepts"
            className="md:hidden border-t border-[#2c221e]/12 bg-[#f5efe2] px-3 py-3 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#5a4a42] leading-snug">
                  {activeTopic.subtitle}
                </p>
              </div>
              {activeHotspot && (
                <button
                  type="button"
                  onClick={() => setActiveHotspotId(null)}
                  className="shrink-0 rounded border border-[#2c221e]/20 bg-[#faf6ed] px-2 py-0.5 text-[11px] font-semibold text-[#2c221e]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="space-y-2">
              {activeTopic.hotspots.map((hs, idx) => {
                const isSelected = activeHotspotId === hs.id || syncedHotspotId === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => handleSelectHotspot(hs)}
                    className={`w-full text-left rounded-lg border p-2.5 transition-colors ${
                      isSelected
                        ? "border-[#b55239] bg-[#f9e7e0]"
                        : "border-[#2c221e]/15 bg-[#faf6ed]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c221e]">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2c221e] font-mono-archival text-[10px] text-[#faf6ed]">
                          {idx + 1}
                        </span>
                        <span>{hs.label}</span>
                      </span>
                      <span className="font-mono-archival text-[10px] font-semibold text-[#b55239] shrink-0">
                        {hs.dateOrPeriod}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#43352f]">
                      {hs.examSummary}
                    </p>
                    <p className="mt-1.5 font-mono-archival text-[10px] font-semibold text-[#2e6f40]">
                      {hs.keywords.slice(0, 3).join(" · ")}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Original ChronoCanvas Studio Playback Dock */}
      <PlaybackDock
        stageMode={stageMode}
        topics={activeChapter.topics}
        activeTopicIndex={activeTopicIndex}
        completedTopicIds={completedTopicIds}
        isPlaying={player.isPlaying}
        isLoadingAudio={player.isLoadingAudio}
        speed={progress.playbackSpeed}
        audioTierStatus={player.audioTierStatus}
        currentCue={player.currentCue}
        currentCueIndex={player.currentCueIndex}
        totalCues={activeTopic?.narrationCues.length ?? 0}
        audioNotice={player.audioNotice}
        chapterTimeline={chapterTimeline}
        elapsedSeconds={elapsedSeconds}
        showCaptions={showCaptions}
        autoZoom={autoZoom}
        isFullscreen={isFullscreen}
        onTogglePlay={player.togglePlay}
        onPrevTopic={handlePrevTopic}
        onNextTopic={handleNextTopic}
        onSelectTopic={handleSelectTopic}
        onChangeSpeed={(speed: PlaybackSpeed) =>
          setProgress((prev) => ({ ...prev, playbackSpeed: speed }))
        }
        onStepCue={player.stepCue}
        onSeekToTime={handleSeekToTime}
        onToggleCaptions={() => setShowCaptions((c) => !c)}
        onToggleAutoZoom={() => setAutoZoom((z) => !z)}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Drawers & Modals */}
      <ExamNotesDrawer
        isOpen={isNotesOpen}
        chapter={activeChapter}
        topic={activeTopic}
        isCompleted={activeTopic ? completedTopicIds.includes(activeTopic.id) : false}
        onToggleComplete={handleToggleComplete}
        onOpenChapterFile={() => {
          setIsNotesOpen(false);
          setIsAddChapterOpen(true);
        }}
        onClose={() => setIsNotesOpen(false)}
      />

      <AddChapterModal
        isOpen={isAddChapterOpen}
        chapter={activeChapter}
        allChapters={chapters}
        onClose={() => setIsAddChapterOpen(false)}
        onSubmitJson={handleSubmitChapterJson}
      />

      <OfflineAudioModal
        isOpen={isOfflineAudioOpen}
        activeChapter={activeChapter}
        activeTopic={activeTopic}
        ttsModelId={progress.ttsModelId}
        bundledManifest={player.bundledManifest}
        onChangeTtsModel={(ttsModelId: TtsModelId) =>
          setProgress((prev) => ({ ...prev, ttsModelId }))
        }
        resolveKoreAudioUri={player.resolveKoreAudioUri}
        onRefreshAudioIndex={player.refreshAudioIndex}
        onClearRateLimit={player.clearKoreRateLimit}
        onClose={() => setIsOfflineAudioOpen(false)}
      />

      <VideoExportModal
        isOpen={isExportModalOpen}
        chapter={activeChapter}
        activeTopic={activeTopic}
        voiceMode={progress.voiceMode}
        fetchKoreAudioUri={player.fetchKoreAudioUri}
        activateTopicForCapture={activateTopicForCapture}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
