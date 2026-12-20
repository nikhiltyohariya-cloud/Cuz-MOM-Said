import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Focus,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import type {
  AudioTierStatus,
  NarrationCue,
  PlaybackSpeed,
  StageViewMode,
  Topic,
  VoiceMode,
} from "../types/history";
import { getAudioTierBadgeLabel } from "../utils/audioPackUtils";
import { formatVideoTimestamp, type ChapterTimeline } from "../utils/videoTimeline";

interface PlaybackDockProps {
  stageMode: StageViewMode;
  topics: Topic[];
  activeTopicIndex: number;
  completedTopicIds: string[];
  isPlaying: boolean;
  isLoadingAudio: boolean;
  speed: PlaybackSpeed;
  voiceMode: VoiceMode;
  audioTierStatus: AudioTierStatus;
  currentCue: NarrationCue | null;
  currentCueIndex: number;
  totalCues: number;
  audioNotice: string | null;
  chapterTimeline: ChapterTimeline;
  elapsedSeconds: number;
  showCaptions: boolean;
  autoZoom: boolean;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onPrevTopic: () => void;
  onNextTopic: () => void;
  onSelectTopic: (topicId: string) => void;
  onChangeSpeed: (speed: PlaybackSpeed) => void;
  onChangeVoiceMode: (mode: VoiceMode) => void;
  onStepCue: (delta: -1 | 1) => void;
  onSeekToTime: (seconds: number) => void;
  onToggleCaptions: () => void;
  onToggleAutoZoom: () => void;
  onToggleFullscreen: () => void;
}

const SPEEDS: PlaybackSpeed[] = [0.75, 1, 1.25, 1.5];

export function PlaybackDock({
  stageMode,
  topics,
  activeTopicIndex,
  completedTopicIds,
  isPlaying,
  isLoadingAudio,
  speed,
  voiceMode,
  audioTierStatus,
  currentCue,
  currentCueIndex,
  totalCues,
  audioNotice,
  chapterTimeline,
  elapsedSeconds,
  showCaptions,
  autoZoom,
  isFullscreen,
  onTogglePlay,
  onPrevTopic,
  onNextTopic,
  onSelectTopic,
  onChangeSpeed,
  onChangeVoiceMode,
  onStepCue,
  onSeekToTime,
  onToggleCaptions,
  onToggleAutoZoom,
  onToggleFullscreen,
}: PlaybackDockProps) {
  const hasTopics = topics.length > 0;
  const isVideo = stageMode === "video";
  const totalDuration = Math.max(1, chapterTimeline.totalDuration);
  const tierLabel = getAudioTierBadgeLabel(audioTierStatus);

  return (
    <footer className="z-30 shrink-0 border-t border-[#2c221e]/15 bg-[#faf6ed] px-3 py-2 sm:px-5 sm:py-2.5">
      <div className="mx-auto max-w-[1440px] space-y-1.5">
        {/* Video Scrubber Bar OR Interactive Hinglish Caption Bar */}
        {hasTopics && isVideo ? (
          <div className="flex items-center gap-2.5 rounded-md border border-[#2c221e]/12 bg-[#f5efe2] px-3 py-1.5">
            {/* Audio Wave / Speaking Indicator */}
            <div
              className="flex h-4 w-4 shrink-0 items-end justify-center gap-0.5"
              aria-hidden="true"
            >
              <span
                className={`w-0.5 rounded-full bg-[#b55239] ${
                  isPlaying ? "h-3.5 anim-wave-1" : "h-1.5 opacity-40"
                }`}
              />
              <span
                className={`w-0.5 rounded-full bg-[#b55239] ${
                  isPlaying ? "h-3.5 anim-wave-2" : "h-2.5 opacity-40"
                }`}
              />
              <span
                className={`w-0.5 rounded-full bg-[#b55239] ${
                  isPlaying ? "h-3.5 anim-wave-3" : "h-2 opacity-40"
                }`}
              />
            </div>

            <span className="font-mono-archival text-[11px] font-semibold text-[#2c221e] whitespace-nowrap">
              {formatVideoTimestamp(elapsedSeconds)}
            </span>

            {/* Interactive Timeline Scrubber with Topic Chapter Tick Marks */}
            <div className="relative flex flex-1 items-center">
              <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5">
                {chapterTimeline.segments.slice(1).map((seg) => {
                  const pct = (seg.startTime / totalDuration) * 100;
                  return (
                    <span
                      key={seg.topicId}
                      className="absolute top-0 h-1.5 w-0.5 bg-[#2c221e]/35"
                      style={{ left: `${pct}%` }}
                    />
                  );
                })}
              </div>
              <input
                type="range"
                min={0}
                max={Math.round(totalDuration * 10) / 10}
                step={0.5}
                value={Math.min(totalDuration, elapsedSeconds)}
                onChange={(e) => onSeekToTime(Number(e.target.value))}
                aria-label="Chapter video timeline scrubber"
                className="relative z-10 h-1.5 w-full cursor-pointer accent-[#b55239]"
              />
            </div>

            <span className="font-mono-archival text-[11px] text-[#5a4a42] whitespace-nowrap">
              {formatVideoTimestamp(totalDuration)}
            </span>

            <span
              data-testid="audio-tier-status"
              className="hidden sm:inline font-mono-archival text-[11px] font-medium text-[#3d4f5c] whitespace-nowrap"
            >
              {tierLabel}
            </span>
          </div>
        ) : (
          hasTopics &&
          currentCue && (
            <div className="flex items-center justify-between gap-2 rounded-md border border-[#2c221e]/12 bg-[#f5efe2] px-3 py-1.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className="flex h-4 w-5 shrink-0 items-end justify-center gap-0.5"
                  aria-hidden="true"
                >
                  <span
                    className={`w-0.5 rounded-full bg-[#b55239] ${
                      isPlaying ? "h-4 anim-wave-1" : "h-1.5 opacity-40"
                    }`}
                  />
                  <span
                    className={`w-0.5 rounded-full bg-[#b55239] ${
                      isPlaying ? "h-4 anim-wave-2" : "h-2.5 opacity-40"
                    }`}
                  />
                  <span
                    className={`w-0.5 rounded-full bg-[#b55239] ${
                      isPlaying ? "h-4 anim-wave-3" : "h-2 opacity-40"
                    }`}
                  />
                  <span
                    className={`w-0.5 rounded-full bg-[#b55239] ${
                      isPlaying ? "h-4 anim-wave-4" : "h-1.5 opacity-40"
                    }`}
                  />
                </div>

                <p className="truncate sm:whitespace-normal text-xs sm:text-[13px] leading-snug text-[#2c221e]">
                  <span className="font-semibold text-[#b55239]">
                    {tierLabel} · {currentCue.highlightTag}:{" "}
                  </span>
                  <span>{currentCue.hinglishText}</span>
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onStepCue(-1)}
                  disabled={currentCueIndex <= 0}
                  aria-label="Previous narration line"
                  className="rounded p-1 text-[#5a4a42] hover:bg-[#2c221e]/8 disabled:opacity-35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="font-mono-archival text-[11px] text-[#5a4a42] whitespace-nowrap">
                  {currentCueIndex + 1}/{totalCues}
                </span>
                <button
                  type="button"
                  onClick={() => onStepCue(1)}
                  disabled={currentCueIndex >= totalCues - 1}
                  aria-label="Next narration line"
                  className="rounded p-1 text-[#5a4a42] hover:bg-[#2c221e]/8 disabled:opacity-35"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )
        )}

        {audioNotice && (
          <p className="rounded border border-[#c29b48]/35 bg-[#f5efe2] px-2.5 py-1 text-[11px] font-medium text-[#5a4a42]">
            {audioNotice}
          </p>
        )}

        {/* Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Play/Pause + Prev/Next */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrevTopic}
              disabled={!hasTopics || activeTopicIndex <= 0}
              aria-label="Previous topic"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#2c221e]/18 bg-[#f5efe2] text-[#2c221e] hover:border-[#b55239] disabled:opacity-40"
            >
              <SkipBack className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              disabled={!hasTopics}
              aria-label={
                isPlaying
                  ? isVideo
                    ? "Pause video"
                    : "Pause narration"
                  : isVideo
                    ? "Watch chapter video"
                    : "Play Hinglish narration"
              }
              className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-md bg-[#b55239] px-3.5 text-xs sm:text-sm font-semibold text-[#faf6ed] shadow-xs transition-colors hover:bg-[#943d27] disabled:opacity-40"
            >
              {isLoadingAudio ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isPlaying ? "Pause" : isVideo ? "Watch Video" : "Narrate"}</span>
            </button>

            <button
              type="button"
              onClick={onNextTopic}
              disabled={!hasTopics || activeTopicIndex >= topics.length - 1}
              aria-label="Next topic"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#2c221e]/18 bg-[#f5efe2] text-[#2c221e] hover:border-[#b55239] disabled:opacity-40"
            >
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Topic Chapter Step Buttons */}
          {hasTopics && (
            <nav aria-label="Topic navigation" className="hidden md:flex items-center gap-1">
              {topics.map((t, idx) => {
                const isActive = idx === activeTopicIndex;
                const isDone = completedTopicIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTopic(t.id)}
                    aria-label={`Topic ${t.number}: ${t.title}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`h-7 min-w-7 rounded px-2 text-xs font-semibold font-mono-archival transition-colors ${
                      isActive
                        ? "bg-[#2c221e] text-[#faf6ed]"
                        : isDone
                          ? "border border-[#2e6f40]/40 bg-[#e6efe8] text-[#2e6f40]"
                          : "border border-[#2c221e]/15 bg-[#f5efe2] text-[#5a4a42] hover:border-[#b55239]"
                    }`}
                  >
                    {t.number}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Speed + Video Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isVideo && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onToggleCaptions}
                  aria-pressed={showCaptions}
                  aria-label={showCaptions ? "Hide subtitles" : "Show subtitles"}
                  title="Toggle Hinglish Subtitles"
                  className={`inline-flex h-8 items-center gap-1 rounded-md border px-2 text-[11px] font-semibold transition-colors ${
                    showCaptions
                      ? "border-[#2c221e] bg-[#2c221e] text-[#faf6ed]"
                      : "border-[#2c221e]/15 bg-[#f5efe2] text-[#5a4a42] hover:text-[#2c221e]"
                  }`}
                >
                  <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">CC</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleAutoZoom}
                  aria-pressed={autoZoom}
                  aria-label={autoZoom ? "Disable focus zoom" : "Enable focus zoom"}
                  title="Toggle Camera Focus Zoom"
                  className={`hidden sm:inline-flex h-8 items-center gap-1 rounded-md border px-2 text-[11px] font-semibold transition-colors ${
                    autoZoom
                      ? "border-[#3d4f5c] bg-[#3d4f5c] text-[#faf6ed]"
                      : "border-[#2c221e]/15 bg-[#f5efe2] text-[#5a4a42] hover:text-[#2c221e]"
                  }`}
                >
                  <Focus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleFullscreen}
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  title="Toggle Fullscreen Video"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2c221e]/15 bg-[#f5efe2] text-[#2c221e] hover:border-[#b55239]"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            <div
              role="group"
              aria-label="Voice engine selection"
              className="flex items-center rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-0.5"
            >
              <Volume2 className="mx-1.5 h-3.5 w-3.5 text-[#5a4a42] hidden sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onChangeVoiceMode("kore")}
                className={`whitespace-nowrap rounded px-2 py-1 text-[11px] font-semibold transition-colors ${
                  voiceMode === "kore"
                    ? "bg-[#3d4f5c] text-[#faf6ed]"
                    : "text-[#5a4a42] hover:text-[#2c221e]"
                }`}
              >
                Kore AI
              </button>
              <button
                type="button"
                onClick={() => onChangeVoiceMode("browser")}
                className={`whitespace-nowrap rounded px-2 py-1 text-[11px] font-semibold transition-colors ${
                  voiceMode === "browser"
                    ? "bg-[#3d4f5c] text-[#faf6ed]"
                    : "text-[#5a4a42] hover:text-[#2c221e]"
                }`}
              >
                Browser
              </button>
            </div>

            <div
              role="group"
              aria-label="Playback speed"
              className="flex items-center rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-0.5"
            >
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChangeSpeed(s)}
                  className={`whitespace-nowrap rounded px-1.5 sm:px-2 py-1 text-[11px] font-semibold font-mono-archival transition-colors ${
                    speed === s
                      ? "bg-[#b55239] text-[#faf6ed]"
                      : "text-[#5a4a42] hover:text-[#2c221e]"
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
