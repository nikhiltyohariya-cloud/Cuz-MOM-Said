import { CheckCircle2, Circle, FileJson, X } from "lucide-react";
import type { Chapter, Topic } from "../types/history";

interface ExamNotesDrawerProps {
  isOpen: boolean;
  chapter: Chapter;
  topic: Topic | null;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onOpenChapterFile?: () => void;
  onClose: () => void;
}

export function ExamNotesDrawer({
  isOpen,
  chapter,
  topic,
  isCompleted,
  onToggleComplete,
  onOpenChapterFile,
  onClose,
}: ExamNotesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-[#2c221e]/35">
      <aside
        aria-label="Exam Notes and 5-Mark Framework"
        className="archival-scroll flex h-full w-full max-w-md flex-col border-l border-[#2c221e]/20 bg-[#faf6ed] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#2c221e]/12 px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5a4a42]">
              {chapter.bookLabel} · Ch. {chapter.chapterNumber}
            </p>
            <h2 className="font-serif-display text-lg font-bold text-[#2c221e] truncate">
              Exam Notes &amp; 5-Mark Framework
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Exam Notes drawer"
            className="rounded-md p-1.5 text-[#5a4a42] hover:bg-[#2c221e]/8 hover:text-[#2c221e] focus-visible:outline-2 focus-visible:outline-[#b55239]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="archival-scroll flex-1 space-y-6 overflow-y-auto px-5 py-4">
          {!topic ? (
            <p className="text-sm text-[#5a4a42]">
              Add Chapter JSON to inspect topic-wise CBSE exam notes and 5-mark frameworks for{" "}
              <strong className="text-[#2c221e]">{chapter.title}</strong>.
            </p>
          ) : (
            <>
              <div className="flex items-start justify-between gap-3 border-b border-[#2c221e]/10 pb-4">
                <div>
                  <p className="font-mono-archival text-xs font-medium text-[#b55239]">
                    Topic {topic.number} · {topic.timeframe}
                  </p>
                  <h3 className="font-serif-display text-xl font-bold text-[#2c221e]">
                    {topic.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onToggleComplete}
                  className={`inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    isCompleted
                      ? "border-[#2e6f40] bg-[#2e6f40] text-[#faf6ed]"
                      : "border-[#2c221e]/25 bg-[#f5efe2] text-[#2c221e] hover:border-[#b55239]"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isCompleted ? "Revised" : "Mark Revised"}</span>
                </button>
              </div>

              {/* Hinglish Recall Hook */}
              <section className="rounded-lg border border-[#c29b48]/40 bg-[#f5efe2] p-3.5">
                <h4 className="text-xs font-bold tracking-wide text-[#943d27]">
                  Quick Hinglish Recall Hook
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#2c221e]">
                  {topic.examNotes.hinglishRecallHook}
                </p>
              </section>

              {/* Key Terms */}
              {topic.examNotes.keyTerms.length > 0 && (
                <section>
                  <h4 className="font-serif-display text-sm font-bold text-[#2c221e]">
                    Key NCERT Terms
                  </h4>
                  <dl className="mt-2 space-y-2.5">
                    {topic.examNotes.keyTerms.map((item) => (
                      <div key={item.term} className="border-b border-[#2c221e]/8 pb-2">
                        <dt className="text-xs font-bold text-[#3d4f5c]">{item.term}</dt>
                        <dd className="mt-0.5 text-xs leading-relaxed text-[#2c221e]">
                          {item.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {/* Important Dates & Primary Sources */}
              <section className="grid gap-4">
                {topic.examNotes.importantDates.length > 0 && (
                  <div>
                    <h4 className="font-serif-display text-sm font-bold text-[#2c221e]">
                      Important Dates &amp; Figures
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs">
                      {topic.examNotes.importantDates.map((d) => (
                        <li key={d.date} className="flex gap-2">
                          <span className="font-mono-archival shrink-0 font-semibold text-[#b55239]">
                            {d.date}
                          </span>
                          <span className="text-[#2c221e]">{d.event}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {topic.examNotes.primarySources.length > 0 && (
                  <div>
                    <h4 className="font-serif-display text-sm font-bold text-[#2c221e]">
                      Primary &amp; Archaeological Sources
                    </h4>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#5a4a42]">
                      {topic.examNotes.primarySources.map((src) => (
                        <li key={src}>{src}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* 5-Mark Board Answer Blueprint */}
              <section className="rounded-lg border border-[#2c221e]/15 bg-[#f5efe2] p-4">
                <p className="text-xs font-bold text-[#3d4f5c]">
                  5-Mark Board Answer Blueprint
                </p>
                <p className="mt-1 font-serif-display text-sm font-bold text-[#2c221e]">
                  Q: {topic.examNotes.fiveMarkBlueprint.question}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-[#2c221e]">
                  <strong className="text-[#943d27]">Introduction: </strong>
                  {topic.examNotes.fiveMarkBlueprint.intro}
                </p>

                <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#2c221e]">
                  {topic.examNotes.fiveMarkBlueprint.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ol>

                <p className="mt-2.5 border-t border-[#2c221e]/10 pt-2 text-xs leading-relaxed text-[#5a4a42]">
                  <strong className="text-[#2c221e]">Conclusion: </strong>
                  {topic.examNotes.fiveMarkBlueprint.conclusion}
                </p>
              </section>
            </>
          )}
        </div>

        {onOpenChapterFile && (
          <div className="flex items-center justify-between gap-2 border-t border-[#2c221e]/12 bg-[#f5efe2] px-5 py-3">
            <span className="text-[11px] font-medium text-[#5a4a42]">
              Export or customize chapter data
            </span>
            <button
              type="button"
              onClick={onOpenChapterFile}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2c221e]/20 bg-[#faf6ed] px-3 py-1.5 text-xs font-semibold text-[#2c221e] hover:border-[#b55239] hover:text-[#b55239]"
            >
              <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chapter .json File</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
