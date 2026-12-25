import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileAudio,
  FileText,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ALL_SYLLABUS_CHAPTERS } from "../../data/syllabus";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type CommandSettings,
  type TopicJsonSchema,
  type VaultPdfRecord,
} from "../../types/command";
import {
  parseAndValidateAudioPack,
  serializeAudioPack,
  type OfflineAudioClipRecord,
} from "../../utils/audioPackUtils";
import {
  base64ToBlobUrl,
  fileToBase64,
  formatBytes,
} from "../../utils/commandVaultDb";
import {
  countPinnedOfflineUrls,
  findBundledClip,
  listAllCachedAudioClips,
  pinBundledAudioForOffline,
  saveManyAudioClips,
  type BundledAudioManifest,
} from "../../utils/offlineAudioStore";

interface VaultViewProps {
  settings: CommandSettings;
  pdfs: VaultPdfRecord[];
  customTopics: TopicJsonSchema[];
  bundledManifest: BundledAudioManifest | null;
  onRefreshManifest: () => Promise<void>;
  onUpdateSettings: (patch: Partial<CommandSettings>) => void;
  onAddPdf: (pdf: VaultPdfRecord) => Promise<void>;
  onDeletePdf: (id: string) => Promise<void>;
  onDeleteCustomTopic: (topicId: string) => Promise<void>;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => Promise<void>;
  onResetAllData: () => Promise<void>;
}

export const VaultView: React.FC<VaultViewProps> = ({
  settings,
  pdfs,
  customTopics,
  bundledManifest,
  onRefreshManifest,
  onUpdateSettings,
  onAddPdf,
  onDeletePdf,
  onDeleteCustomTopic,
  onExportBackup,
  onImportBackup,
  onResetAllData,
}) => {
  const [pdfSubject, setPdfSubject] = useState<BoardsSubjectId | "general">("history");
  const [pdfChapterTag, setPdfChapterTag] = useState("");
  const [previewPdf, setPreviewPdf] = useState<{ record: VaultPdfRecord; url: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Offline Kore Voice Pack state
  const [cachedClips, setCachedClips] = useState<OfflineAudioClipRecord[]>([]);
  const [pinnedCount, setPinnedCount] = useState(0);
  const [isPinning, setIsPinning] = useState(false);
  const [isDownloadingPack, setIsDownloadingPack] = useState(false);
  const [packProgress, setPackProgress] = useState<string | null>(null);
  const [packNotice, setPackNotice] = useState<{ tone: "ok" | "warn"; text: string } | null>(null);
  const [playingClipId, setPlayingClipId] = useState<string | null>(null);
  const clipAudioRef = useRef<HTMLAudioElement | null>(null);
  const stopDownloadRef = useRef(false);
  const packInputRef = useRef<HTMLInputElement>(null);

  const pdfInputRef = useRef<HTMLInputElement>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);

  const loadAudioStats = async () => {
    const [clips, pinned] = await Promise.all([
      listAllCachedAudioClips(),
      countPinnedOfflineUrls(),
    ]);
    setCachedClips(clips);
    setPinnedCount(pinned);
  };

  useEffect(() => {
    void loadAudioStats();
    return () => {
      stopDownloadRef.current = true;
      clipAudioRef.current?.pause();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (previewPdf?.url) URL.revokeObjectURL(previewPdf.url);
    };
  }, [previewPdf]);

  const handlePdfUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      const dataBase64 = await fileToBase64(file);
      await onAddPdf({
        id: `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        subjectId: pdfSubject,
        chapterTag: pdfChapterTag.trim() || "Revision PDF",
        sizeBytes: file.size,
        addedAt: new Date().toISOString(),
        dataBase64,
        mimeType: file.type || "application/pdf",
      });
    }
    setPdfChapterTag("");
  };

  const openPdfPreview = (rec: VaultPdfRecord) => {
    if (previewPdf?.url) URL.revokeObjectURL(previewPdf.url);
    const url = base64ToBlobUrl(rec.dataBase64, rec.mimeType || "application/pdf");
    setPreviewPdf({ record: rec, url });
  };

  const totalPdfBytes = pdfs.reduce((sum, p) => sum + p.sizeBytes, 0);
  const bundledList = bundledManifest ? Object.values(bundledManifest.clips) : [];
  const computedTotalCues = ALL_SYLLABUS_CHAPTERS.reduce(
    (s, ch) => s + ch.topics.reduce((ts, t) => ts + t.narrationCues.length, 0),
    0
  );
  const totalSyllabusCues = bundledManifest?.totalCuesInSyllabus ?? computedTotalCues;
  const totalBundledBytes = bundledList.reduce((sum, c) => sum + (c.sizeBytes || 0), 0);

  const toggleClipPreview = (cueId: string, url: string) => {
    if (playingClipId === cueId) {
      clipAudioRef.current?.pause();
      setPlayingClipId(null);
      return;
    }
    const audio = clipAudioRef.current ?? new Audio();
    clipAudioRef.current = audio;
    audio.pause();
    audio.src = url;
    audio.playbackRate = settings.playbackSpeed || 1;
    audio.onended = () => setPlayingClipId(null);
    audio.onerror = () => setPlayingClipId(null);
    setPlayingClipId(cueId);
    void audio.play().catch(() => setPlayingClipId(null));
  };

  const handlePinAllOffline = async () => {
    if (!bundledManifest || bundledList.length === 0) return;
    setIsPinning(true);
    setPackNotice(null);
    try {
      const done = await pinBundledAudioForOffline(bundledManifest, (d, t) => {
        setPackProgress(`Pinning offline ${d}/${t}…`);
      });
      await loadAudioStats();
      setPackNotice({
        tone: "ok",
        text: `Pinned ${Math.max(0, done - 1)} Kore MP3 clips in browser storage for zero-network playback.`,
      });
    } catch {
      setPackNotice({ tone: "warn", text: "Could not pin files in Cache Storage." });
    } finally {
      setPackProgress(null);
      setIsPinning(false);
    }
  };

  const handleDownloadRemaining = async () => {
    const missing = ALL_SYLLABUS_CHAPTERS.flatMap((ch) =>
      ch.topics.flatMap((t) =>
        t.narrationCues
          .filter((c) => !findBundledClip(bundledManifest, c.id, c.hinglishText))
          .map((c) => ({
            chapterId: ch.id,
            subjectId: ch.subjectId,
            topicId: t.id,
            topicTitle: t.title,
            cue: c,
          }))
      )
    );
    if (missing.length === 0) {
      setPackNotice({
        tone: "ok",
        text: `All ${totalSyllabusCues} Kore Hinglish clips are already downloaded offline!`,
      });
      return;
    }

    stopDownloadRef.current = false;
    setIsDownloadingPack(true);
    setPackNotice(null);
    let saved = 0;

    for (let i = 0; i < missing.length; i += 1) {
      if (stopDownloadRef.current) break;
      const item = missing[i];
      setPackProgress(`Downloading ${i + 1}/${missing.length}: ${item.cue.id}…`);
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: item.cue.hinglishText,
            modelId: "gemini-3.8-flash-tts",
            cueId: item.cue.id,
            topicId: item.topicId,
            topicTitle: item.topicTitle,
            chapterId: item.chapterId,
            subjectId: item.subjectId,
            highlightTag: item.cue.highlightTag,
            persistToBundled: true,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string; rateLimited?: boolean };
        if (!res.ok) {
          setPackNotice({
            tone: "warn",
            text:
              data.error ||
              `Stopped after ${saved} new clip${saved === 1 ? "" : "s"} (HTTP ${res.status}).`,
          });
          break;
        }
        saved += 1;
      } catch {
        setPackNotice({ tone: "warn", text: "Network offline — paused downloading." });
        break;
      }
    }

    setPackProgress(null);
    setIsDownloadingPack(false);
    await onRefreshManifest();
    await loadAudioStats();
    if (saved > 0) {
      setPackNotice({
        tone: "ok",
        text: `Downloaded ${saved} new Kore Hinglish MP3 clip${saved === 1 ? "" : "s"} directly into inbuilt offline storage.`,
      });
    }
  };

  const handleImportPackJson = async (file: File) => {
    const res = parseAndValidateAudioPack(await file.text());
    if (!res.ok) {
      setPackNotice({ tone: "warn", text: res.error });
      return;
    }
    const count = await saveManyAudioClips(res.clips);
    await loadAudioStats();
    setPackNotice({
      tone: "ok",
      text: `Imported ${count} offline Kore clip${count === 1 ? "" : "s"} into IndexedDB.`,
    });
  };

  const handleExportPackJson = () => {
    if (cachedClips.length === 0) return;
    const blob = new Blob([serializeAudioPack(cachedClips, "gemini-3.8-flash-tts")], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kore-hinglish-offline-pack-${cachedClips.length}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
          Offline Vault &amp; Settings
        </h1>
        <p className="text-sm text-[#9BA1B0]">
          Manage inbuilt offline Kore Hinglish MP3 packs, IndexedDB study PDFs, backups, and study defaults.
        </p>
      </div>

      {/* PDF Vault */}
      <section className="cc-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-[#F4F5F7]">Study PDF Vault (IndexedDB)</h2>
          </div>
          <span className="font-mono-data text-xs text-[#9BA1B0]">
            {pdfs.length} files · {formatBytes(totalPdfBytes)}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-4">
            <label htmlFor="vault-pdf-subject" className="block text-xs text-[#9BA1B0]">
              Subject tag
            </label>
            <select
              id="vault-pdf-subject"
              value={pdfSubject}
              onChange={(e) => setPdfSubject(e.target.value as BoardsSubjectId | "general")}
              className="mt-1 min-h-[38px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-3 text-xs text-[#F4F5F7]"
            >
              <option value="general">General / Sample Paper</option>
              {SUBJECT_CONFIGS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.code})
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-5">
            <label htmlFor="vault-pdf-tag" className="block text-xs text-[#9BA1B0]">
              Chapter or note label
            </label>
            <input
              id="vault-pdf-tag"
              type="text"
              value={pdfChapterTag}
              onChange={(e) => setPdfChapterTag(e.target.value)}
              placeholder="e.g., History Map Pack 2027"
              className="mt-1 min-h-[38px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-3 text-xs text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div className="flex items-end md:col-span-3">
            <input
              ref={pdfInputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(e) => {
                void handlePdfUpload(e.target.files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => pdfInputRef.current?.click()}
              className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              Upload PDF
            </button>
          </div>
        </div>

        {pdfs.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/[0.12] bg-[#0A0B0F] p-5 text-center text-xs text-[#9BA1B0]">
            No PDFs stored yet. Upload NCERT chapters, sample papers, or handwritten notes to access them offline anytime.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {pdfs.map((p) => {
              const cfg = p.subjectId !== "general" ? SUBJECT_MAP[p.subjectId] : null;
              return (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#191C27] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F4F5F7]">{p.name}</p>
                    <p className="mt-0.5 font-mono-data text-[11px] text-[#9BA1B0]">
                      <span style={{ color: cfg?.accentHex ?? "#D4AF37" }}>
                        {cfg ? cfg.shortName : "General"}
                      </span>{" "}
                      · {p.chapterTag} · {formatBytes(p.sizeBytes)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openPdfPreview(p)}
                      className="min-h-[32px] rounded-md border border-white/[0.1] bg-[#12141C] px-2.5 py-1 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => void onDeletePdf(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#12141C] text-[#F43F5E] hover:bg-[#F43F5E]/15 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Inbuilt Kore Hinglish Offline Voice Pack */}
      <section className="cc-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <FileAudio className="h-4 w-4 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-[#F4F5F7]">
              Inbuilt Kore Hinglish Voice Pack (Offline)
            </h2>
          </div>
          <span className="font-mono-data text-xs text-[#9BA1B0]">
            {bundledList.length}/{totalSyllabusCues} inbuilt ({formatBytes(totalBundledBytes)}) ·{" "}
            {pinnedCount} pinned · {cachedClips.length} IndexedDB
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isDownloadingPack || bundledList.length >= totalSyllabusCues}
            onClick={() => void handleDownloadRemaining()}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] disabled:opacity-45 cursor-pointer"
          >
            {isDownloadingPack ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download Missing ({Math.max(0, totalSyllabusCues - bundledList.length)})
          </button>

          <button
            type="button"
            disabled={isPinning || bundledList.length === 0}
            onClick={() => void handlePinAllOffline()}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-semibold text-[#6EE7B7] hover:bg-[#10B981]/20 disabled:opacity-45 cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Pin Offline (Zero-Network)
          </button>

          <input
            ref={packInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleImportPackJson(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => packInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#191C27] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            Import Pack (.json)
          </button>

          <button
            type="button"
            disabled={cachedClips.length === 0}
            onClick={handleExportPackJson}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#191C27] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 disabled:opacity-40 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export Pack (.json)
          </button>

          {isDownloadingPack && (
            <button
              type="button"
              onClick={() => {
                stopDownloadRef.current = true;
              }}
              className="min-h-[38px] rounded-lg border border-[#F43F5E]/40 px-3 text-xs font-semibold text-[#FDA4AF] cursor-pointer"
            >
              Pause
            </button>
          )}
        </div>

        {packProgress && (
          <p className="font-mono-data text-xs text-[#D4AF37]">{packProgress}</p>
        )}

        {packNotice && (
          <p
            className={`rounded-lg border px-3 py-2 text-xs font-medium ${
              packNotice.tone === "ok"
                ? "border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]"
                : "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#FCD34D]"
            }`}
          >
            {packNotice.text}
          </p>
        )}

        {bundledList.length > 0 && (
          <ul className="cc-scroll max-h-[260px] space-y-2 overflow-y-auto pr-1">
            {bundledList.map((clip) => {
              const isThisPlaying = playingClipId === clip.cueId;
              return (
                <li
                  key={clip.cueId}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#10B981]/20 bg-[#191C27] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 truncate text-xs font-semibold text-[#F4F5F7]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span className="truncate">
                        {clip.cueId} · {clip.highlightTag}
                      </span>
                    </p>
                    <p className="font-mono-data text-[10px] text-[#9BA1B0]">
                      {clip.topicTitle} · {clip.voice} · {formatBytes(clip.sizeBytes)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleClipPreview(clip.cueId, clip.url)}
                      aria-label={isThisPlaying ? `Pause ${clip.cueId}` : `Play ${clip.cueId}`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981] hover:bg-[#10B981]/25 cursor-pointer"
                    >
                      {isThisPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    </button>
                    <a
                      href={clip.url}
                      download={`${clip.cueId}.mp3`}
                      aria-label={`Download ${clip.cueId} MP3`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/50"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Study Preferences */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="cc-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-[#F4F5F7] border-b border-white/[0.08] pb-3">
            Study Preferences
          </h2>

          <div className="space-y-3">
            <div>
              <label htmlFor="pref-daily-goal" className="block text-xs text-[#9BA1B0]">
                Daily focus goal (minutes)
              </label>
              <input
                id="pref-daily-goal"
                type="number"
                min={15}
                max={600}
                step={15}
                value={settings.dailyFocusGoalMinutes}
                onChange={(e) =>
                  onUpdateSettings({
                    dailyFocusGoalMinutes: Math.max(15, Number(e.target.value) || 120),
                  })
                }
                className="mt-1 min-h-[38px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-3 font-mono-data text-xs text-[#F4F5F7]"
              />
            </div>

            <div>
              <label htmlFor="pref-pomodoro" className="block text-xs text-[#9BA1B0]">
                Default focus session (minutes)
              </label>
              <input
                id="pref-pomodoro"
                type="number"
                min={5}
                max={180}
                step={5}
                value={settings.pomodoroMinutes}
                onChange={(e) =>
                  onUpdateSettings({
                    pomodoroMinutes: Math.max(5, Number(e.target.value) || 25),
                  })
                }
                className="mt-1 min-h-[38px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-3 font-mono-data text-xs text-[#F4F5F7]"
              />
            </div>
          </div>
        </section>

        {/* Backup, Restore & Reset */}
        <section className="cc-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-[#F4F5F7] border-b border-white/[0.08] pb-3">
            Backup, Custom Topics &amp; Reset
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#D4AF37]" />
              Export Backup JSON
            </button>

            <input
              ref={backupInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) await onImportBackup(await f.text());
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => backupInputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-[#D4AF37]" />
              Restore Backup
            </button>
          </div>

          {customTopics.length > 0 && (
            <div className="space-y-1.5 border-t border-white/[0.08] pt-3">
              <p className="text-xs font-semibold text-[#9BA1B0]">
                Custom Topic JSONs ({customTopics.length})
              </p>
              <ul className="space-y-1">
                {customTopics.map((t) => (
                  <li key={t.topicId} className="flex items-center justify-between text-xs text-[#F4F5F7]">
                    <span className="truncate">{t.title}</span>
                    <button
                      type="button"
                      onClick={() => void onDeleteCustomTopic(t.topicId)}
                      className="text-[#F43F5E] hover:underline cursor-pointer shrink-0 ml-2"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-white/[0.08] pt-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-1.5 text-xs font-semibold text-[#FDA4AF] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Local Progress
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#FDA4AF]">Reset XP, chapters, SRS &amp; progress?</span>
                <button
                  type="button"
                  onClick={async () => {
                    await onResetAllData();
                    setConfirmReset(false);
                  }}
                  className="min-h-[32px] rounded-md bg-[#F43F5E] px-3 py-1 text-xs font-bold text-white cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[32px] rounded-md border border-white/[0.1] px-3 py-1 text-xs text-[#9BA1B0] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Inline PDF Viewer Modal */}
      {previewPdf && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewPdf.record.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0F]/85 p-4 backdrop-blur-sm"
        >
          <div className="cc-card flex h-[85vh] w-full max-w-5xl flex-col rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="truncate text-sm font-bold text-[#F4F5F7]">{previewPdf.record.name}</p>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(previewPdf.url);
                  setPreviewPdf(null);
                }}
                aria-label="Close PDF preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#191C27] text-[#F4F5F7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe
              src={previewPdf.url}
              title={previewPdf.record.name}
              className="w-full flex-1 rounded-lg border border-white/[0.08] bg-[#191C27]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
