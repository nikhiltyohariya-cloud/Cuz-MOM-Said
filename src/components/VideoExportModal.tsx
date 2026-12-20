import { useEffect, useRef, useState } from "react";
import { Download, Film, Loader2, X } from "lucide-react";
import type { Chapter, Topic, VoiceMode } from "../types/history";
import {
  exportChapterVideo,
  getSupportedVideoMimeType,
  type VideoExportProgress,
  type VideoExportResult,
} from "../utils/videoExporter";
import { estimateCueDurationSeconds, formatVideoTimestamp } from "../utils/videoTimeline";

interface VideoExportModalProps {
  isOpen: boolean;
  chapter: Chapter;
  activeTopic: Topic | null;
  voiceMode: VoiceMode;
  fetchKoreAudioUri: (text: string, cueId?: string) => Promise<string>;
  activateTopicForCapture: (topicId: string, hotspotId: string) => Promise<SVGSVGElement | null>;
  onClose: () => void;
}

export function VideoExportModal({
  isOpen,
  chapter,
  activeTopic,
  voiceMode,
  fetchKoreAudioUri,
  activateTopicForCapture,
  onClose,
}: VideoExportModalProps) {
  const [scope, setScope] = useState<"topic" | "chapter">("topic");
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState<VideoExportProgress | null>(null);
  const [result, setResult] = useState<VideoExportResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const isSupported = typeof window !== "undefined" ? Boolean(getSupportedVideoMimeType()) : true;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!isOpen && result?.url) {
      URL.revokeObjectURL(result.url);
      setResult(null);
      setProgress(null);
      setErrorMsg(null);
    }
  }, [isOpen, result]);

  if (!isOpen) return null;

  const topicsToExport =
    scope === "topic" && activeTopic ? [activeTopic] : chapter.topics;

  const estimatedSeconds =
    1.6 +
    topicsToExport.reduce(
      (sum, t) =>
        sum +
        t.narrationCues.reduce(
          (cSum, c) => cSum + estimateCueDurationSeconds(c.hinglishText),
          0
        ),
      0
    );

  const handleStartExport = async () => {
    if (topicsToExport.length === 0) return;
    if (result?.url) {
      URL.revokeObjectURL(result.url);
    }
    setResult(null);
    setErrorMsg(null);
    setIsExporting(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const exportResult = await exportChapterVideo({
        chapter,
        topicsToExport,
        voiceMode,
        fetchKoreAudioUri,
        activateTopicForCapture,
        previewCanvas: previewCanvasRef.current,
        onProgress: setProgress,
        signal: controller.signal,
      });
      setResult(exportResult);
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") {
        setErrorMsg((err as Error)?.message || "Could not render WebM video.");
      }
    } finally {
      setIsExporting(false);
    }
  };

  const handleCancelOrClose = () => {
    if (isExporting) {
      abortRef.current?.abort();
      setIsExporting(false);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c221e]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-video-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#2c221e]/20 bg-[#faf6ed] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2c221e]/15 px-5 py-3.5">
          <div>
            <p className="text-[11px] font-semibold text-[#b55239]">
              {chapter.bookLabel} · Ch. {chapter.chapterNumber} · WebM Video Renderer
            </p>
            <h2 id="export-video-title" className="font-serif-display text-lg font-bold text-[#2c221e]">
              Export Hinglish Explainer Video
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCancelOrClose}
            aria-label="Close export modal"
            className="rounded-md p-1.5 text-[#5a4a42] hover:bg-[#2c221e]/10 hover:text-[#2c221e]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="archival-scroll flex-1 space-y-4 overflow-y-auto p-5">
          {!isSupported && (
            <div className="rounded-md border border-[#b55239]/35 bg-[#f9e7e0] p-3 text-xs text-[#943d27]">
              MediaRecorder WebM recording is not supported in this browser. You can still watch the
              continuous animated video directly inside ChronoCanvas Video Mode.
            </div>
          )}

          {/* Scope Selector */}
          {!isExporting && !result && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#5a4a42]">Choose Video Scope</p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setScope("topic")}
                  disabled={!activeTopic}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    scope === "topic"
                      ? "border-[#b55239] bg-[#f9e7e0]/60"
                      : "border-[#2c221e]/15 bg-[#f5efe2] hover:border-[#b55239]/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#2c221e]">
                    <span>Current Topic Clip</span>
                    <span className="font-mono-archival text-[#b55239]">
                      ~{formatVideoTimestamp(
                        1.6 +
                          (activeTopic?.narrationCues.reduce(
                            (s, c) => s + estimateCueDurationSeconds(c.hinglishText),
                            0
                          ) ?? 0)
                      )}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-[#5a4a42]">
                    {activeTopic ? `Topic ${activeTopic.number}: ${activeTopic.title}` : "No topic"}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setScope("chapter")}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    scope === "chapter"
                      ? "border-[#b55239] bg-[#f9e7e0]/60"
                      : "border-[#2c221e]/15 bg-[#f5efe2] hover:border-[#b55239]/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#2c221e]">
                    <span>Full Chapter Video ({chapter.topics.length} Topics)</span>
                    <span className="font-mono-archival text-[#b55239]">
                      ~{formatVideoTimestamp(
                        1.6 +
                          chapter.topics.reduce(
                            (sum, t) =>
                              sum +
                              t.narrationCues.reduce(
                                (cSum, c) => cSum + estimateCueDurationSeconds(c.hinglishText),
                                0
                              ),
                            0
                          )
                      )}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-[#5a4a42]">
                    Ch. {chapter.chapterNumber}: {chapter.title}
                  </p>
                </button>
              </div>
              <p className="text-xs text-[#5a4a42]">
                Renders a 1280×720 HD WebM video with animated 2D NCERT visuals, focal zoom,
                Hinglish subtitles, and offline Kore audio track when cached (estimated render
                time: ~{formatVideoTimestamp(estimatedSeconds)}).
              </p>
            </div>
          )}

          {/* Live Rendering Preview */}
          {isExporting && (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-lg border border-[#2c221e]/20 bg-[#f5efe2]">
                <canvas
                  ref={previewCanvasRef}
                  width={640}
                  height={360}
                  className="block aspect-video w-full"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[#2c221e]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#b55239]" aria-hidden="true" />
                    {progress?.label ?? "Preparing video…"}
                  </span>
                  <span className="font-mono-archival font-semibold text-[#b55239]">
                    {progress?.percent ?? 0}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#2c221e]/12">
                  <div
                    className="h-full rounded-full bg-[#b55239] transition-all duration-200"
                    style={{ width: `${progress?.percent ?? 0}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Completed Video Preview & Download */}
          {result && (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-lg border border-[#2c221e]/20 bg-[#1f1714]">
                <video
                  src={result.url}
                  controls
                  playsInline
                  className="aspect-video w-full"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#2e6f40]/30 bg-[#e6efe8] px-3 py-2 text-xs text-[#2e6f40]">
                <span className="font-semibold">
                  Video ready ({formatVideoTimestamp(result.durationSeconds)} ·{" "}
                  {(result.blob.size / (1024 * 1024)).toFixed(2)} MB)
                </span>
                <a
                  href={result.url}
                  download={result.filename}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#2e6f40] px-3 py-1.5 font-semibold text-[#faf6ed] hover:bg-[#235732]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Save {result.filename}
                </a>
              </div>
              {result.audioNotice && (
                <p className="rounded-md border border-[#c29b48]/40 bg-[#f5efe2] px-3 py-2 text-xs text-[#5a4a42]">
                  {result.audioNotice}
                </p>
              )}
            </div>
          )}

          {errorMsg && (
            <p className="rounded-md border border-[#b55239]/35 bg-[#f9e7e0] px-3 py-2 text-xs font-medium text-[#943d27]">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-[#2c221e]/15 bg-[#f5efe2] px-5 py-3">
          <button
            type="button"
            onClick={handleCancelOrClose}
            className="rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-4 py-1.5 text-xs font-semibold text-[#2c221e] hover:border-[#b55239]"
          >
            {isExporting ? "Cancel Render" : "Close"}
          </button>

          {!isExporting && !result && (
            <button
              type="button"
              onClick={() => void handleStartExport()}
              disabled={!isSupported || topicsToExport.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#b55239] px-4 py-1.5 text-xs font-semibold text-[#faf6ed] hover:bg-[#943d27] disabled:opacity-45"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              Render &amp; Download Video
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
