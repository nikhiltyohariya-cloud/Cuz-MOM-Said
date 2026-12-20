import { useRef, useState } from "react";
import { Download, FileUp, FolderDown, X } from "lucide-react";
import { SAMPLE_CHAPTER_JSON_TEMPLATE } from "../data/syllabus";
import type { Chapter } from "../types/history";
import { serializeAllChaptersBundle, serializeChapterToJson } from "../utils/chapterUtils";

interface AddChapterModalProps {
  isOpen: boolean;
  chapter: Chapter;
  allChapters?: Chapter[];
  onClose: () => void;
  onSubmitJson: (jsonText: string) => string | null; // returns error string or null on success
}

function triggerJsonDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function AddChapterModal({
  isOpen,
  chapter,
  allChapters = [],
  onClose,
  onSubmitJson,
}: AddChapterModalProps) {
  const [jsonText, setJsonText] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleLoadCurrentChapter = () => {
    setJsonText(serializeChapterToJson(chapter));
    setErrorMsg(null);
    setNoticeMsg(`Loaded JSON for "${chapter.title}" into the editor.`);
  };

  const handleLoadTemplate = () => {
    const template = {
      ...SAMPLE_CHAPTER_JSON_TEMPLATE,
      chapterId: chapter.id,
      title: chapter.title,
      period: chapter.period,
      overview: chapter.overview,
    };
    setJsonText(JSON.stringify(template, null, 2));
    setErrorMsg(null);
    setNoticeMsg("Loaded sample chapter template.");
  };

  const handleDownloadChapter = () => {
    const safeSlug = chapter.id.replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
    triggerJsonDownload(`chronocanvas-${safeSlug}.json`, serializeChapterToJson(chapter));
    setErrorMsg(null);
    setNoticeMsg(`Downloaded chronocanvas-${safeSlug}.json`);
  };

  const handleDownloadAllBundle = () => {
    const list = allChapters.length > 0 ? allChapters : [chapter];
    triggerJsonDownload(
      `chronocanvas-class12-all-${list.length}-chapters.json`,
      serializeAllChaptersBundle(list)
    );
    setErrorMsg(null);
    setNoticeMsg(`Downloaded all ${list.length} chapters bundle (.json).`);
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      setJsonText(text);
      setErrorMsg(null);
      setNoticeMsg(`Loaded ${file.name}. Review below and click Save Chapter to apply.`);
    } catch {
      setErrorMsg("Could not read the selected JSON file.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jsonText.trim()) {
      setErrorMsg("Please paste Chapter JSON, upload a .json file, or load a template first.");
      return;
    }
    const err = onSubmitJson(jsonText);
    if (err) {
      setErrorMsg(err);
    } else {
      setErrorMsg(null);
      setNoticeMsg(null);
      onClose();
    }
  };

  const totalChaptersCount = allChapters.length > 0 ? allChapters.length : 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c221e]/45 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-chapter-modal-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-[#2c221e]/20 bg-[#faf6ed] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#2c221e]/12 px-5 py-4">
          <div className="min-w-0 pr-3">
            <p className="text-xs font-medium text-[#5a4a42]">
              {chapter.bookLabel} · Ch. {chapter.chapterNumber}
            </p>
            <h2
              id="add-chapter-modal-title"
              className="font-serif-display truncate text-lg font-bold text-[#2c221e]"
            >
              Chapter JSON File: {chapter.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Chapter JSON File modal"
            className="rounded p-1.5 text-[#5a4a42] hover:bg-[#2c221e]/8 hover:text-[#2c221e]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
          {/* Chapter File Export / Import Actions */}
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#2c221e]/12 bg-[#f5efe2] p-2.5">
            <button
              type="button"
              onClick={handleDownloadChapter}
              className="inline-flex items-center gap-1.5 rounded border border-[#2c221e]/20 bg-[#faf6ed] px-2.5 py-1.5 text-xs font-semibold text-[#2c221e] hover:border-[#b55239] hover:text-[#b55239]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Chapter .json</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadAllBundle}
              className="inline-flex items-center gap-1.5 rounded border border-[#b55239]/35 bg-[#faf6ed] px-2.5 py-1.5 text-xs font-semibold text-[#b55239] hover:bg-[#b55239] hover:text-[#faf6ed]"
            >
              <FolderDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download All {totalChaptersCount} Chapters .json</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileSelected}
              className="sr-only"
              aria-label="Upload chapter JSON file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded border border-[#3d4f5c]/30 bg-[#faf6ed] px-2.5 py-1.5 text-xs font-semibold text-[#3d4f5c] hover:border-[#3d4f5c]"
            >
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload .json File</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="chapter-json-input" className="text-xs font-semibold text-[#2c221e]">
              Edit or paste Chapter JSON (topics, hotspots, Hinglish cues &amp; 5-mark notes):
            </label>
            <div className="flex items-center gap-2">
              {chapter.isLoaded && chapter.topics.length > 0 && (
                <button
                  type="button"
                  onClick={handleLoadCurrentChapter}
                  className="rounded border border-[#2c221e]/20 bg-[#f5efe2] px-2.5 py-1 text-xs font-semibold text-[#2c221e] hover:border-[#b55239]"
                >
                  Inspect Current Chapter
                </button>
              )}
              <button
                type="button"
                onClick={handleLoadTemplate}
                className="rounded border border-[#3d4f5c]/30 bg-[#f5efe2] px-2.5 py-1 text-xs font-semibold text-[#3d4f5c] hover:border-[#3d4f5c]"
              >
                Load Sample Template
              </button>
            </div>
          </div>

          <textarea
            id="chapter-json-input"
            rows={11}
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder='{"chapterId": "ch-2", "topics": [...]}'
            className="font-mono-archival w-full flex-1 rounded-lg border border-[#2c221e]/20 bg-[#f5efe2] p-3 text-xs leading-relaxed text-[#2c221e] focus-visible:outline-2 focus-visible:outline-[#b55239]"
          />

          {noticeMsg && !errorMsg && (
            <p className="rounded border border-[#2e6f40]/35 bg-[#e6efe8] px-3 py-1.5 text-xs font-medium text-[#2e6f40]">
              {noticeMsg}
            </p>
          )}

          {errorMsg && (
            <p role="alert" className="rounded border border-[#b55239]/40 bg-[#f9e7e0] px-3 py-2 text-xs font-medium text-[#943d27]">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#2c221e]/20 px-4 py-2 text-xs font-semibold text-[#5a4a42] hover:text-[#2c221e]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#b55239] px-4 py-2 text-xs font-semibold text-[#faf6ed] hover:bg-[#943d27]"
            >
              Save Chapter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

