import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  HardDrive,
  Loader2,
  Pause,
  Play,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ALL_SYLLABUS_CHAPTERS } from "../data/syllabus";
import type { Chapter, Topic, TtsModelId } from "../types/history";
import {
  parseAndValidateAudioPack,
  serializeAudioPack,
  type OfflineAudioClipRecord,
} from "../utils/audioPackUtils";
import {
  clearAllCachedAudioClips,
  countPinnedOfflineUrls,
  findBundledClip,
  listAllCachedAudioClips,
  pinBundledAudioForOffline,
  saveManyAudioClips,
  type BundledAudioManifest,
} from "../utils/offlineAudioStore";

interface OfflineAudioModalProps {
  isOpen: boolean;
  activeChapter: Chapter;
  activeTopic: Topic | null;
  ttsModelId: TtsModelId;
  bundledManifest: BundledAudioManifest | null;
  onChangeTtsModel: (modelId: TtsModelId) => void;
  resolveKoreAudioUri: (
    text: string,
    opts?: {
      cueId?: string;
      topicId?: string;
      topicTitle?: string;
      chapterId?: string;
      subjectId?: string;
      highlightTag?: string;
    }
  ) => Promise<{ uri: string; tier: string; mimeType: string }>;
  onRefreshAudioIndex: () => Promise<void>;
  onClearRateLimit: () => void;
  onClose: () => void;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function OfflineAudioModal({
  isOpen,
  activeChapter,
  activeTopic,
  ttsModelId,
  bundledManifest,
  onChangeTtsModel,
  resolveKoreAudioUri,
  onRefreshAudioIndex,
  onClearRateLimit,
  onClose,
}: OfflineAudioModalProps) {
  const [cachedClips, setCachedClips] = useState<OfflineAudioClipRecord[]>([]);
  const [pinnedCount, setPinnedCount] = useState(0);
  const [isPinning, setIsPinning] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number; label: string } | null>(
    null
  );
  const [statusMsg, setStatusMsg] = useState<{ tone: "ok" | "warn"; text: string } | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const abortRef = useRef(false);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const loadStats = async () => {
    const [clips, pinned] = await Promise.all([
      listAllCachedAudioClips(),
      countPinnedOfflineUrls(),
    ]);
    setCachedClips(clips);
    setPinnedCount(pinned);
  };

  useEffect(() => {
    if (!isOpen) return;
    void loadStats();
    void onRefreshAudioIndex();
    return () => {
      abortRef.current = true;
      previewAudioRef.current?.pause();
    };
  }, [isOpen, onRefreshAudioIndex]);

  if (!isOpen) return null;

  const bundledList = bundledManifest ? Object.values(bundledManifest.clips) : [];
  const bundledCount = bundledList.length;
  const computedTotalCues = ALL_SYLLABUS_CHAPTERS.reduce(
    (s, ch) => s + ch.topics.reduce((ts, t) => ts + t.narrationCues.length, 0),
    0
  );
  const totalSyllabusCues = bundledManifest?.totalCuesInSyllabus ?? computedTotalCues;
  const bundledBytes = bundledList.reduce((s, c) => s + (c.sizeBytes || 0), 0);
  const cachedBytes = cachedClips.reduce((s, c) => s + Math.round((c.base64.length * 3) / 4), 0);

  const chapterCues = activeChapter.topics.flatMap((t) =>
    t.narrationCues.map((c) => ({
      chapterId: activeChapter.id,
      subjectId: activeChapter.subjectId,
      topicId: t.id,
      topicTitle: t.title,
      cue: c,
    }))
  );
  const chapterBundledCount = chapterCues.filter((item) =>
    Boolean(findBundledClip(bundledManifest, item.cue.id, item.cue.hinglishText))
  ).length;

  const runBatchDownload = async (
    scope: "topic" | "chapter" | "all"
  ) => {
    const targets: typeof chapterCues = [];
    if (scope === "topic" && activeTopic) {
      for (const c of activeTopic.narrationCues) {
        targets.push({
          chapterId: activeChapter.id,
          subjectId: activeChapter.subjectId,
          topicId: activeTopic.id,
          topicTitle: activeTopic.title,
          cue: c,
        });
      }
    } else if (scope === "chapter") {
      targets.push(...chapterCues);
    } else {
      for (const ch of ALL_SYLLABUS_CHAPTERS) {
        for (const t of ch.topics) {
          for (const c of t.narrationCues) {
            targets.push({
              chapterId: ch.id,
              subjectId: ch.subjectId,
              topicId: t.id,
              topicTitle: t.title,
              cue: c,
            });
          }
        }
      }
    }

    const missing = targets.filter(
      (item) => !findBundledClip(bundledManifest, item.cue.id, item.cue.hinglishText)
    );

    if (missing.length === 0) {
      setStatusMsg({ tone: "ok", text: "Every clip in this selection is already downloaded offline!" });
      return;
    }

    abortRef.current = false;
    onClearRateLimit();
    setDownloading(true);
    setStatusMsg(null);
    let saved = 0;

    for (let i = 0; i < missing.length; i += 1) {
      if (abortRef.current) {
        setStatusMsg({
          tone: "warn",
          text: `Paused after saving ${saved} clips. Everything saved plays offline immediately.`,
        });
        break;
      }
      const item = missing[i];
      setProgress({
        done: i,
        total: missing.length,
        label: `Downloading ${item.cue.id} (${item.topicTitle})…`,
      });
      try {
        await resolveKoreAudioUri(item.cue.hinglishText, {
          cueId: item.cue.id,
          topicId: item.topicId,
          topicTitle: item.topicTitle,
          chapterId: item.chapterId,
          subjectId: item.subjectId,
          highlightTag: item.cue.highlightTag,
        });
        saved += 1;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Download stopped.";
        setStatusMsg({
          tone: "warn",
          text: `${msg} (Saved ${saved} new clip${saved === 1 ? "" : "s"} before pausing.)`,
        });
        break;
      }
    }

    setProgress(null);
    setDownloading(false);
    await onRefreshAudioIndex();
    await loadStats();
    if (!abortRef.current && saved > 0 && saved === missing.length) {
      setStatusMsg({
        tone: "ok",
        text: `Downloaded ${saved} Kore Hinglish clip${saved === 1 ? "" : "s"} directly into inbuilt offline storage!`,
      });
    }
  };

  const handlePinAllOffline = async () => {
    if (!bundledManifest || bundledCount === 0) return;
    setIsPinning(true);
    setStatusMsg(null);
    try {
      const done = await pinBundledAudioForOffline(bundledManifest, (d, total) => {
        setProgress({ done: d, total, label: `Pinning clip ${d}/${total} for offline play…` });
      });
      await loadStats();
      setStatusMsg({
        tone: "ok",
        text: `Pinned ${Math.max(0, done - 1)} Kore MP3 clips in browser offline storage — ready in Airplane Mode!`,
      });
    } catch {
      setStatusMsg({ tone: "warn", text: "Could not pin files in Cache Storage on this browser." });
    } finally {
      setProgress(null);
      setIsPinning(false);
    }
  };

  const handleImportPack = async (file: File) => {
    const raw = await file.text();
    const res = parseAndValidateAudioPack(raw);
    if (!res.ok) {
      setStatusMsg({ tone: "warn", text: res.error });
      return;
    }
    const count = await saveManyAudioClips(res.clips);
    await loadStats();
    await onRefreshAudioIndex();
    setStatusMsg({
      tone: "ok",
      text: `Imported ${count} offline Kore clip${count === 1 ? "" : "s"} into IndexedDB!`,
    });
  };

  const handleExportPack = () => {
    if (cachedClips.length === 0) return;
    const json = serializeAudioPack(cachedClips, ttsModelId);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kore-hinglish-offline-pack-${cachedClips.length}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const togglePlayPreview = (id: string, url: string) => {
    if (playingId === id) {
      previewAudioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    const audio = previewAudioRef.current ?? new Audio();
    previewAudioRef.current = audio;
    audio.pause();
    audio.src = url;
    audio.onended = () => setPlayingId(null);
    audio.onerror = () => setPlayingId(null);
    setPlayingId(id);
    void audio.play().catch(() => setPlayingId(null));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c221e]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offline-audio-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#2c221e]/20 bg-[#faf6ed] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2c221e]/15 px-5 py-3.5">
          <div>
            <p className="text-[11px] font-semibold text-[#b55239]">
              Zero-Network Offline Storage · Kore Hinglish Voice
            </p>
            <h2
              id="offline-audio-title"
              className="font-serif-display text-lg font-bold text-[#2c221e]"
            >
              Inbuilt Offline Kore Audio Manager
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              abortRef.current = true;
              previewAudioRef.current?.pause();
              onClose();
            }}
            aria-label="Close offline audio modal"
            className="rounded-md p-1.5 text-[#5a4a42] hover:bg-[#2c221e]/10 hover:text-[#2c221e]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="archival-scroll flex-1 space-y-4 overflow-y-auto p-5 text-xs text-[#2c221e]">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-[#2e6f40]/30 bg-[#e6efe8] p-3">
              <p className="text-[11px] font-semibold text-[#2e6f40]">Inbuilt Bundled MP3</p>
              <p className="mt-0.5 font-mono-archival text-lg font-bold text-[#2c221e]">
                {bundledCount}/{totalSyllabusCues}
              </p>
              <p className="text-[11px] text-[#5a4a42]">{formatSize(bundledBytes)} in app</p>
            </div>
            <div className="rounded-lg border border-[#3d4f5c]/25 bg-[#f5efe2] p-3">
              <p className="text-[11px] font-semibold text-[#3d4f5c]">Browser IndexedDB</p>
              <p className="mt-0.5 font-mono-archival text-lg font-bold text-[#2c221e]">
                {cachedClips.length}
              </p>
              <p className="text-[11px] text-[#5a4a42]">{formatSize(cachedBytes)} cached</p>
            </div>
            <div className="rounded-lg border border-[#c29b48]/35 bg-[#f5efe2] p-3">
              <p className="text-[11px] font-semibold text-[#8a6a21]">Pinned Offline</p>
              <p className="mt-0.5 font-mono-archival text-lg font-bold text-[#2c221e]">
                {pinnedCount}/{bundledCount}
              </p>
              <p className="text-[11px] text-[#5a4a42]">Zero-network ready</p>
            </div>
          </div>

          {/* Model Selection */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2c221e]/12 bg-[#f5efe2] px-3 py-2.5">
            <label htmlFor="modal-tts-model" className="font-semibold text-[#2c221e]">
              Kore TTS Model (for downloading missing clips)
            </label>
            <select
              id="modal-tts-model"
              value={ttsModelId}
              onChange={(e) => onChangeTtsModel(e.target.value as TtsModelId)}
              className="rounded border border-[#2c221e]/20 bg-[#faf6ed] px-2.5 py-1 text-xs font-medium text-[#2c221e]"
            >
              <option value="gemini-3.8-flash-tts">Gemini 3.8 Flash TTS (Expressive)</option>
              <option value="gemini-3.8-flash-lite-tts">Gemini 3.8 Flash Lite TTS (Fast)</option>
            </select>
          </div>

          {/* Download & Pin Actions */}
          <div className="space-y-2">
            <p className="font-semibold text-[#5a4a42]">
              Download Missing Clips into Inbuilt Offline Storage
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={downloading || !activeTopic}
                onClick={() => void runBatchDownload("topic")}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#b55239] px-3 py-1.5 font-semibold text-[#faf6ed] hover:bg-[#943d27] disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Current Topic
              </button>
              <button
                type="button"
                disabled={downloading}
                onClick={() => void runBatchDownload("chapter")}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#b55239] bg-[#f9e7e0] px-3 py-1.5 font-semibold text-[#943d27] hover:bg-[#f2d6cb] disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Ch. {activeChapter.chapterNumber} ({chapterBundledCount}/{chapterCues.length})
              </button>
              <button
                type="button"
                disabled={downloading || bundledCount >= totalSyllabusCues}
                onClick={() => void runBatchDownload("all")}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2c221e]/25 bg-[#f5efe2] px-3 py-1.5 font-semibold text-[#2c221e] hover:border-[#b55239] disabled:opacity-45"
              >
                <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
                Download All Missing ({Math.max(0, totalSyllabusCues - bundledCount)})
              </button>
              <button
                type="button"
                disabled={isPinning || bundledCount === 0}
                onClick={() => void handlePinAllOffline()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2e6f40]/40 bg-[#e6efe8] px-3 py-1.5 font-semibold text-[#2e6f40] hover:bg-[#d8e8dc] disabled:opacity-45"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Pin Offline (Airplane Mode)
              </button>
              {downloading && (
                <button
                  type="button"
                  onClick={() => {
                    abortRef.current = true;
                  }}
                  className="rounded-md border border-[#b55239] px-3 py-1.5 font-semibold text-[#b55239]"
                >
                  Pause
                </button>
              )}
            </div>
          </div>

          {progress && (
            <div className="space-y-1 rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#b55239]" aria-hidden="true" />
                  {progress.label}
                </span>
                <span className="font-mono-archival font-semibold">
                  {progress.done}/{progress.total}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2c221e]/12">
                <div
                  className="h-full rounded-full bg-[#b55239] transition-all"
                  style={{ width: `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {statusMsg && (
            <div
              className={`rounded-md border px-3 py-2 font-medium ${
                statusMsg.tone === "ok"
                  ? "border-[#2e6f40]/35 bg-[#e6efe8] text-[#2e6f40]"
                  : "border-[#c29b48]/50 bg-[#fbf3de] text-[#7c5c13]"
              }`}
            >
              {statusMsg.text}
            </div>
          )}

          {/* Import / Export Offline Voice Pack (.json) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2c221e]/12 bg-[#f5efe2] p-3">
            <div>
              <p className="font-semibold text-[#2c221e]">Offline Voice Pack (.json)</p>
              <p className="text-[11px] text-[#5a4a42]">
                Import a Kore pack JSON file to play instantly offline without network.
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <input
                ref={importRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleImportPack(f);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-2.5 py-1 font-semibold hover:border-[#b55239]"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Import JSON
              </button>
              <button
                type="button"
                disabled={cachedClips.length === 0}
                onClick={handleExportPack}
                className="inline-flex items-center gap-1 rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-2.5 py-1 font-semibold hover:border-[#b55239] disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export JSON
              </button>
              {cachedClips.length > 0 && (
                <button
                  type="button"
                  onClick={async () => {
                    await clearAllCachedAudioClips();
                    await loadStats();
                    await onRefreshAudioIndex();
                    setStatusMsg({ tone: "ok", text: "Cleared browser IndexedDB audio cache." });
                  }}
                  aria-label="Clear IndexedDB audio cache"
                  className="rounded-md border border-[#b55239]/30 bg-[#f9e7e0] p-1 text-[#943d27]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Bundled Clips Preview List */}
          <div className="space-y-1.5">
            <p className="font-semibold text-[#5a4a42]">
              Inbuilt Kore Clips Ready Offline ({bundledCount})
            </p>
            {bundledList.length === 0 ? (
              <p className="rounded-md border border-dashed border-[#2c221e]/20 p-4 text-center text-[#5a4a42]">
                No bundled MP3 clips yet. Click Download above or import a Kore JSON pack.
              </p>
            ) : (
              <ul className="max-h-52 space-y-1.5 overflow-y-auto pr-1 archival-scroll">
                {bundledList.map((clip) => {
                  const isThisPlaying = playingId === clip.cueId;
                  return (
                    <li
                      key={clip.cueId}
                      className="flex items-center justify-between gap-2 rounded-md border border-[#2e6f40]/20 bg-[#f5efe2] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-semibold text-[#2c221e]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2e6f40]" />
                          <span className="truncate">
                            {clip.cueId} · {clip.highlightTag}
                          </span>
                        </p>
                        <p className="truncate text-[11px] text-[#5a4a42]">
                          {clip.topicTitle} · {formatSize(clip.sizeBytes)}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => togglePlayPreview(clip.cueId, clip.url)}
                          aria-label={isThisPlaying ? `Pause ${clip.cueId}` : `Play ${clip.cueId}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2e6f40]/35 bg-[#e6efe8] text-[#2e6f40]"
                        >
                          {isThisPlaying ? (
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <a
                          href={clip.url}
                          download={`${clip.cueId}.mp3`}
                          aria-label={`Download ${clip.cueId} MP3`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2c221e]/15 bg-[#faf6ed] text-[#2c221e]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#2c221e]/15 bg-[#f5efe2] px-5 py-3 text-[11px] text-[#5a4a42]">
          <span>
            Offline Pack: Inbuilt Kore {bundledCount || totalSyllabusCues} MP3s → IndexedDB (Zero Device Voice)
          </span>
          <button
            type="button"
            onClick={() => {
              abortRef.current = true;
              previewAudioRef.current?.pause();
              onClose();
            }}
            className="rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-3.5 py-1 text-xs font-semibold text-[#2c221e] hover:border-[#b55239]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
