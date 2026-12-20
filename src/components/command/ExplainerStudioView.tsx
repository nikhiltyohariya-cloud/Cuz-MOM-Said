import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  FileJson,
  Headphones,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  X,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type AudioSourceTier,
  type BoardsSubjectId,
  type KoreModelChoice,
  type TopicJsonSchema,
  type VoiceClipRecord,
} from "../../types/command";
import {
  STARTER_TOPIC_JSON_TEMPLATE,
  validateAndNormalizeTopicJson,
} from "../../utils/commandTopicValidator";
import { SceneCanvas2D } from "./SceneCanvas2D";

interface ExplainerStudioViewProps {
  topics: TopicJsonSchema[];
  initialSubjectFilter: BoardsSubjectId | "all";
  watchedTopicIds: string[];
  voiceClipsById: Record<string, VoiceClipRecord>;
  preferredModel: KoreModelChoice;
  playbackSpeed: 0.75 | 1 | 1.25 | 1.5;
  isSpeaking: boolean;
  isSynthesizing: boolean;
  activeTier: AudioSourceTier;
  lastVoiceError: string | null;
  onImportCustomTopic: (topic: TopicJsonSchema) => Promise<void>;
  onDeleteCustomTopic: (topicId: string) => Promise<void>;
  onMarkTopicWatched: (topicId: string) => void;
  onPlayNarration: (req: {
    clipId: string;
    title: string;
    text: string;
    subject: string;
    chapter: string;
    onEnded?: () => void;
  }) => void;
  onStopNarration: () => void;
  onCacheKoreClip: (req: {
    clipId: string;
    title: string;
    text: string;
    subject: string;
    chapter: string;
  }) => Promise<VoiceClipRecord | null>;
  onSpeedChange: (speed: 0.75 | 1 | 1.25 | 1.5) => void;
}

const SPEED_OPTIONS: Array<0.75 | 1 | 1.25 | 1.5> = [0.75, 1, 1.25, 1.5];

export const ExplainerStudioView: React.FC<ExplainerStudioViewProps> = ({
  topics,
  initialSubjectFilter,
  watchedTopicIds,
  voiceClipsById,
  preferredModel,
  playbackSpeed,
  isSpeaking,
  isSynthesizing,
  activeTier,
  lastVoiceError,
  onImportCustomTopic,
  onDeleteCustomTopic,
  onMarkTopicWatched,
  onPlayNarration,
  onStopNarration,
  onCacheKoreClip,
  onSpeedChange,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">(initialSubjectFilter);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopicId, setActiveTopicId] = useState<string>(topics[0]?.topicId ?? "");
  const [sceneIdx, setSceneIdx] = useState(0);
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [rawJsonInput, setRawJsonInput] = useState(STARTER_TOPIC_JSON_TEMPLATE);
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSubjectFilter(initialSubjectFilter);
  }, [initialSubjectFilter]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topics.filter((t) => {
      if (subjectFilter !== "all" && t.subjectId !== subjectFilter) return false;
      if (q && !`${t.topicId} ${t.title} ${t.chapter} ${t.subject}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [topics, subjectFilter, searchQuery]);

  const activeTopic = useMemo(
    () => topics.find((t) => t.topicId === activeTopicId) ?? filteredTopics[0] ?? topics[0],
    [topics, activeTopicId, filteredTopics]
  );

  const safeSceneIdx = activeTopic ? Math.min(sceneIdx, activeTopic.scenes.length - 1) : 0;
  const activeScene = activeTopic?.scenes[safeSceneIdx];
  const subjectCfg = activeTopic ? SUBJECT_MAP[activeTopic.subjectId] : SUBJECT_CONFIGS[0];

  const sceneClipId = activeTopic && activeScene ? `${activeTopic.topicId}::scene-${activeScene.sceneId}` : "";
  const matchedPackClip = activeTopic ? voiceClipsById[activeTopic.topicId] : undefined;
  const sceneCachedClip = sceneClipId ? voiceClipsById[sceneClipId] : undefined;
  const isTopicWatched = activeTopic ? watchedTopicIds.includes(activeTopic.topicId) : false;

  const handlePlayToggle = () => {
    if (!activeTopic || !activeScene) return;
    if (isSpeaking) {
      onStopNarration();
      return;
    }
    const targetClipId = matchedPackClip ? matchedPackClip.id : sceneClipId;
    onPlayNarration({
      clipId: targetClipId,
      title: `${activeTopic.title} — ${activeScene.title}`,
      text: activeScene.narration,
      subject: activeTopic.subject,
      chapter: activeTopic.chapter,
      onEnded: () => {
        if (safeSceneIdx < activeTopic.scenes.length - 1) {
          setSceneIdx(safeSceneIdx + 1);
        } else {
          onMarkTopicWatched(activeTopic.topicId);
        }
      },
    });
  };

  const handleImportJsonText = async () => {
    const res = validateAndNormalizeTopicJson(rawJsonInput);
    if (!res.ok) {
      setJsonError(res.error);
      return;
    }
    setJsonError(null);
    await onImportCustomTopic(res.topic);
    setActiveTopicId(res.topic.topicId);
    setSceneIdx(0);
    setShowJsonModal(false);
  };

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    let firstId: string | null = null;
    for (const file of Array.from(files)) {
      const content = await file.text();
      const res = validateAndNormalizeTopicJson(content);
      if (!res.ok) {
        setJsonError(`${file.name}: ${res.error}`);
        setRawJsonInput(content);
        setShowJsonModal(true);
        return;
      }
      await onImportCustomTopic(res.topic);
      if (!firstId) firstId = res.topic.topicId;
    }
    if (firstId) {
      setActiveTopicId(firstId);
      setSceneIdx(0);
    }
  };

  const tierLabel =
    matchedPackClip || sceneCachedClip || activeTier === "indexeddb"
      ? "Cached Kore WAV"
      : "Device Voice Fallback";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
            2D Explainer Studio
          </h1>
          <p className="text-sm text-[#9BA1B0]">
            Animated SVG scenes across 227 NCERT topics with custom Topic JSON import &amp; offline Kore audio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            multiple
            className="hidden"
            onChange={(e) => {
              void handleFilesSelected(e.target.files);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#12141C] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5 text-[#D4AF37]" />
            Upload Topic JSON
          </button>
          <button
            type="button"
            onClick={() => {
              setJsonError(null);
              setShowJsonModal(true);
            }}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/12 px-3.5 py-1.5 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer whitespace-nowrap"
          >
            <FileJson className="h-3.5 w-3.5" />
            Paste Topic JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Library */}
        <aside
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            void handleFilesSelected(e.dataTransfer.files);
          }}
          className={`cc-card flex flex-col rounded-2xl p-4 xl:col-span-4 ${
            dragActive ? "border-[#D4AF37]" : ""
          }`}
        >
          <div className="mb-3 flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setSubjectFilter("all")}
              className={`min-h-[28px] rounded-md px-2 py-1 text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                subjectFilter === "all"
                  ? "bg-[#D4AF37] text-[#0A0B0F]"
                  : "bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              All ({topics.length})
            </button>
            {SUBJECT_CONFIGS.map((cfg) => (
              <button
                key={cfg.id}
                type="button"
                onClick={() => setSubjectFilter(cfg.id)}
                className={`min-h-[28px] rounded-md px-2 py-1 text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                  subjectFilter === cfg.id
                    ? "border border-[#D4AF37]/45 bg-[#191C27] text-[#F4F5F7]"
                    : "bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                {cfg.id === "pe" ? "PE" : cfg.shortName}
              </button>
            ))}
          </div>

          <div className="relative mb-3">
            <label htmlFor="explainer-search" className="sr-only">
              Search explainer topics
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              id="explainer-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topic, chapter or ID..."
              className="min-h-[38px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] pl-9 pr-3 text-xs text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <p className="mb-2 font-mono-data text-[11px] text-[#9BA1B0]">
            {filteredTopics.length} topics · Drag &amp; drop .json to import
          </p>

          <ul className="cc-scroll max-h-[520px] space-y-2 overflow-y-auto pr-1">
            {filteredTopics.map((topic) => {
              const cfg = SUBJECT_MAP[topic.subjectId];
              const isSelected = activeTopic?.topicId === topic.topicId;
              const hasAudio = Boolean(voiceClipsById[topic.topicId]);
              const watched = watchedTopicIds.includes(topic.topicId);
              return (
                <li
                  key={topic.topicId}
                  className={`rounded-xl border p-3 transition-colors ${
                    isSelected
                      ? "border-[#D4AF37]/70 bg-[#191C27]"
                      : "border-white/[0.08] bg-[#0A0B0F] hover:border-white/[0.2]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onStopNarration();
                      setActiveTopicId(topic.topicId);
                      setSceneIdx(0);
                    }}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-data text-[10px] font-semibold" style={{ color: cfg.accentHex }}>
                        {cfg.shortName} · {topic.scenes.length} scenes
                      </span>
                      <span className="flex items-center gap-1.5 text-[10px]">
                        {hasAudio && (
                          <span className="inline-flex items-center gap-0.5 text-[#10B981]">
                            <Headphones className="h-3 w-3" /> WAV
                          </span>
                        )}
                        {watched && <CheckCircle2 className="h-3 w-3 text-[#10B981]" />}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#F4F5F7]">{topic.title}</p>
                    <p className="mt-0.5 truncate text-xs text-[#9BA1B0]">{topic.chapter}</p>
                  </button>
                  {topic.isCustom && (
                    <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] pt-2">
                      <span className="font-mono-data text-[10px] text-[#D4AF37]">Custom JSON</span>
                      <button
                        type="button"
                        onClick={() => void onDeleteCustomTopic(topic.topicId)}
                        className="inline-flex items-center gap-1 text-[11px] text-[#F43F5E] hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" /> Remove
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Active Stage */}
        <section className="cc-card flex flex-col rounded-2xl p-4 xl:col-span-8">
          {activeTopic && activeScene ? (
            <>
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BA1B0]">
                    <span className="font-semibold" style={{ color: subjectCfg.accentHex }}>
                      {activeTopic.subject}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTopic.chapter}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-data">{activeTopic.estimatedMinutes} min</span>
                  </div>
                  <h2 className="mt-0.5 text-xl font-bold text-[#F4F5F7]">{activeTopic.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onMarkTopicWatched(activeTopic.topicId)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    isTopicWatched
                      ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]"
                      : "border-white/[0.1] bg-[#191C27] text-[#F4F5F7] hover:border-[#D4AF37]/45"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isTopicWatched ? "Completed" : "Mark Complete"}
                </button>
              </div>

              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-data text-xs text-[#9BA1B0]">
                    Scene {safeSceneIdx + 1} of {activeTopic.scenes.length} · {activeScene.visualType}
                  </span>
                  <h3 className="text-base font-bold text-[#F4F5F7]">{activeScene.title}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-data text-xs text-[#9BA1B0]">
                  <Volume2 className="h-3.5 w-3.5" style={{ color: subjectCfg.accentHex }} />
                  {tierLabel}
                </span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3">
                <SceneCanvas2D scene={activeScene} accentHex={subjectCfg.accentHex} />
              </div>

              {/* Playback Dock positioned directly under the visual stage for instant access above the fold */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0A0B0F] px-3 py-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onStopNarration();
                      setSceneIdx(Math.max(0, safeSceneIdx - 1));
                    }}
                    disabled={safeSceneIdx === 0}
                    aria-label="Previous scene"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#191C27] text-[#F4F5F7] hover:bg-[#212533] disabled:opacity-40 cursor-pointer"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handlePlayToggle}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-1.5 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
                  >
                    {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isSpeaking ? "Pause Audio" : matchedPackClip || sceneCachedClip ? "Play Kore WAV" : "Play Narration"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onStopNarration();
                      setSceneIdx(Math.min(activeTopic.scenes.length - 1, safeSceneIdx + 1));
                    }}
                    disabled={safeSceneIdx >= activeTopic.scenes.length - 1}
                    aria-label="Next scene"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#191C27] text-[#F4F5F7] hover:bg-[#212533] disabled:opacity-40 cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      void onCacheKoreClip({
                        clipId: sceneClipId,
                        title: `${activeTopic.title} — ${activeScene.title}`,
                        text: activeScene.narration,
                        subject: activeTopic.subject,
                        chapter: activeTopic.chapter,
                      })
                    }
                    disabled={isSynthesizing}
                    title={`Synthesize via ${preferredModel} and cache offline`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {isSynthesizing ? "Caching..." : sceneCachedClip ? "Re-cache Kore" : "Cache Kore Audio"}
                  </button>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141C] p-1">
                  {SPEED_OPTIONS.map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => onSpeedChange(sp)}
                      className={`min-h-[28px] rounded-md px-2.5 py-1 font-mono-data text-xs font-semibold cursor-pointer ${
                        playbackSpeed === sp
                          ? "bg-[#D4AF37] text-[#0A0B0F]"
                          : "text-[#9BA1B0] hover:text-[#F4F5F7]"
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>
              </div>

              {lastVoiceError && (
                <p className="mt-2.5 rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-2 text-xs text-[#F59E0B]">
                  {lastVoiceError}
                </p>
              )}

              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
                <div className="rounded-lg border border-white/[0.08] bg-[#191C27] p-3 md:col-span-8">
                  <p className="text-[11px] font-semibold text-[#9BA1B0]">Kore AI Narration</p>
                  <p className="cc-scroll mt-1 max-h-[84px] overflow-y-auto pr-1 text-xs leading-relaxed text-[#F4F5F7]">
                    {activeScene.narration}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-[#191C27] p-3 md:col-span-4">
                  <p className="text-[11px] font-semibold" style={{ color: subjectCfg.accentHex }}>
                    Key Exam Takeaway
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                    {activeScene.keyTakeaway}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex min-h-[320px] items-center justify-center text-sm text-[#9BA1B0]">
              Select a topic or import a Topic JSON file to begin.
            </div>
          )}
        </section>
      </div>

      {showJsonModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="json-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0F]/80 p-4 backdrop-blur-sm"
        >
          <div className="cc-card w-full max-w-2xl rounded-2xl p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 id="json-modal-title" className="text-lg font-bold text-[#F4F5F7]">
                  Import Topic JSON
                </h2>
                <p className="text-xs text-[#9BA1B0]">
                  Paste a valid scene JSON object. Stored permanently in IndexedDB.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowJsonModal(false)}
                aria-label="Close JSON importer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={rawJsonInput}
              onChange={(e) => {
                setRawJsonInput(e.target.value);
                setJsonError(null);
              }}
              rows={13}
              spellCheck={false}
              aria-label="Topic JSON editor"
              className="cc-scroll w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] p-3 font-mono-data text-xs leading-relaxed text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
            />
            {jsonError && (
              <p className="mt-2 rounded-lg border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-2 text-xs text-[#FDA4AF]">
                {jsonError}
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setRawJsonInput(STARTER_TOPIC_JSON_TEMPLATE)}
                className="min-h-[38px] rounded-lg border border-white/[0.1] bg-[#191C27] px-3.5 py-1.5 text-xs font-semibold text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
              >
                Reset Starter Template
              </button>
              <button
                type="button"
                onClick={() => void handleImportJsonText()}
                className="min-h-[38px] rounded-lg bg-[#D4AF37] px-4 py-1.5 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
              >
                Validate &amp; Save Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
