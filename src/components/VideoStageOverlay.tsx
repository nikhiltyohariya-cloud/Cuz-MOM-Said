import { Loader2, Play } from "lucide-react";
import type { AudioTierStatus, NarrationCue, Topic } from "../types/history";
import { getAudioTierBadgeLabel } from "../utils/audioPackUtils";

interface VideoStageOverlayProps {
  topic: Topic;
  totalTopics: number;
  currentCue: NarrationCue | null;
  currentCueIndex: number;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  showCaptions: boolean;
  audioTierStatus: AudioTierStatus;
  onTogglePlay: () => void;
}

export function VideoStageOverlay({
  topic,
  totalTopics,
  currentCue,
  currentCueIndex,
  isPlaying,
  isLoadingAudio,
  showCaptions,
  audioTierStatus,
  onTogglePlay,
}: VideoStageOverlayProps) {
  return (
    <>
      {/* Subtle Top-Left Broadcast Topic Stamp */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-2 rounded-md bg-[#1f1714]/80 px-2.5 py-1 text-[11px] font-medium text-[#faf6ed]">
        <span className="font-mono-archival text-[#e7be6a]">
          {topic.number}/{totalTopics}
        </span>
        <span aria-hidden="true" className="text-[#faf6ed]/40">
          ·
        </span>
        <span className="max-w-[200px] sm:max-w-xs truncate">{topic.title}</span>
      </div>

      {/* Centered Play Affordance when Paused */}
      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#1f1714]/15">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label="Play chapter video"
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#faf6ed]/30 bg-[#1f1714]/88 px-5 py-3 text-sm font-semibold text-[#faf6ed] shadow-lg transition-transform hover:scale-105 hover:bg-[#b55239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#faf6ed]"
          >
            {isLoadingAudio ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
            )}
            <span>{currentCueIndex > 0 ? "Resume Video" : "Play Chapter Video"}</span>
          </button>
        </div>
      )}

      {/* Lower-Third Synchronized Hinglish Subtitles */}
      {showCaptions && currentCue && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#1a1310]/94 via-[#1a1310]/76 to-transparent px-4 pb-3 pt-10 sm:px-8 sm:pb-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-0.5 text-[11px] font-semibold tracking-wide text-[#e7be6a]">
              {getAudioTierBadgeLabel(audioTierStatus)} · {currentCue.highlightTag}
            </p>
            <p className="text-xs sm:text-sm md:text-[15px] font-medium leading-snug text-[#faf6ed] drop-shadow-xs">
              {currentCue.hinglishText}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
