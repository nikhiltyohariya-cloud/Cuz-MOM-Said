import { BookOpenCheck, FileText, HardDrive } from "lucide-react";
import { SUBJECTS, type Chapter, type SubjectId } from "../types/history";

interface TopNavBarProps {
  activeSubjectId: SubjectId;
  chaptersInSubject: Chapter[];
  activeChapter: Chapter;
  completedCount: number;
  totalCount: number;
  bundledAudioCount: number;
  isNotesOpen: boolean;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectChapter: (chapterId: string) => void;
  onOpenOfflineAudio: () => void;
  onToggleNotes: () => void;
}

export function TopNavBar({
  activeSubjectId,
  chaptersInSubject,
  activeChapter,
  completedCount,
  totalCount,
  bundledAudioCount,
  isNotesOpen,
  onSelectSubject,
  onSelectChapter,
  onOpenOfflineAudio,
  onToggleNotes,
}: TopNavBarProps) {
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId) ?? SUBJECTS[0];

  return (
    <header className="z-30 shrink-0 border-b border-[#2c221e]/15 bg-[#faf6ed] px-3 py-1.5 sm:px-5 sm:py-2">
      <div className="mx-auto max-w-[1440px] space-y-1.5">
        {/* Row 1: Brand + Chapter Dropdown + Progress + Exam Notes */}
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <BookOpenCheck className="h-5 w-5 text-[#b55239]" aria-hidden="true" />
            <span className="font-serif-display text-sm sm:text-base font-bold tracking-tight text-[#2c221e] whitespace-nowrap">
              ChronoCanvas Studio
            </span>
          </div>

          <div className="hidden md:flex flex-1 items-center justify-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0 flex-1 max-w-md">
              <label htmlFor="chapter-select" className="sr-only">
                Select CBSE Chapter
              </label>
              <select
                id="chapter-select"
                value={activeChapter.id}
                onChange={(e) => onSelectChapter(e.target.value)}
                className="w-full truncate rounded-md border border-[#2c221e]/20 bg-[#f5efe2] px-2.5 py-1 text-xs sm:text-sm font-medium text-[#2c221e] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#b55239]"
              >
                {chaptersInSubject.map((chap) => (
                  <option key={chap.id} value={chap.id}>
                    Ch. {chap.chapterNumber}: {chap.title}
                    {chap.isLoaded ? " · 2D Visual" : ""}
                  </option>
                ))}
              </select>
            </div>

            {totalCount > 0 && (
              <div className="hidden lg:flex items-center gap-2 shrink-0" aria-label="Topic progress">
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#2c221e]/12">
                  <div
                    className="h-full rounded-full bg-[#b55239] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="font-mono-archival text-xs font-medium text-[#5a4a42] whitespace-nowrap">
                  {completedCount}/{totalCount} Done
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenOfflineAudio}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#2c221e]/20 bg-[#f5efe2] px-2 sm:px-2.5 py-1 text-xs font-semibold text-[#3d4f5c] transition-colors hover:border-[#3d4f5c] hover:text-[#2c221e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d4f5c]"
            >
              <HardDrive className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                Offline Audio{bundledAudioCount > 0 ? ` (${bundledAudioCount})` : ""}
              </span>
              <span className="sm:hidden">Audio</span>
            </button>

            <button
              type="button"
              onClick={onToggleNotes}
              aria-expanded={isNotesOpen}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border px-2 sm:px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b55239] ${
                isNotesOpen
                  ? "border-[#b55239] bg-[#b55239] text-[#faf6ed]"
                  : "border-[#2c221e]/20 bg-[#f5efe2] text-[#2c221e] hover:border-[#b55239]"
              }`}
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Exam Notes</span>
              <span className="sm:hidden">Notes</span>
            </button>
          </div>
        </div>

        {/* Row 2: 5-Subject Switcher Tabs + Mobile Chapter Select */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5 border-t border-[#2c221e]/8 pt-1.5">
          <div
            role="tablist"
            aria-label="CBSE Class 12 Humanities Subjects"
            className="flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0"
          >
            {SUBJECTS.map((sub) => {
              const active = activeSubjectId === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectSubject(sub.id)}
                  className={`whitespace-nowrap shrink-0 rounded px-2 py-1 text-[11px] sm:px-2.5 sm:text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#b55239] ${
                    active
                      ? "bg-[#2c221e] text-[#faf6ed] shadow-xs"
                      : "bg-[#ebe2cf]/65 text-[#5a4a42] hover:bg-[#ebe2cf] hover:text-[#2c221e]"
                  }`}
                >
                  {sub.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Mobile chapter dropdown */}
          <div className="flex md:hidden items-center gap-2 min-w-0">
            <label htmlFor="chapter-select-mobile" className="sr-only">
              Select CBSE Chapter
            </label>
            <select
              id="chapter-select-mobile"
              value={activeChapter.id}
              onChange={(e) => onSelectChapter(e.target.value)}
              className="w-full truncate rounded-md border border-[#2c221e]/20 bg-[#f5efe2] px-2 py-1 text-xs font-medium text-[#2c221e]"
            >
              {chaptersInSubject.map((chap) => (
                <option key={chap.id} value={chap.id}>
                  Ch. {chap.chapterNumber}: {chap.title}
                  {chap.isLoaded ? " · 2D Visual" : ""}
                </option>
              ))}
            </select>
          </div>

          <p className="hidden lg:block text-[11px] font-medium text-[#5a4a42] whitespace-nowrap">
            NCERT 2026–27 · {activeSubject.syllabusLabel}
          </p>
        </div>
      </div>
    </header>
  );
}
