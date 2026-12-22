import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Printer,
  XCircle,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type PyqAttempt,
  type PyqQuestion,
} from "../../types/command";
import { formatShortWeekdayDate, getTodayIstIso } from "../../utils/commandDates";
import {
  buildDayWisePyqSchedule,
  getPaperCompletionStats,
  type DayWisePyqPaper,
} from "../../utils/dayWisePyqPaper";

interface DayWisePaperPanelProps {
  questions: PyqQuestion[];
  latestAttemptByQuestion: Map<string, PyqAttempt>;
  sessionAnswers: Record<string, number>;
  revealedBlueprints: Record<string, boolean>;
  presetDayDate?: string;
  presetDayNonce?: number;
  onChooseOption: (q: PyqQuestion, optIdx: number) => void;
  onToggleBlueprint: (qId: string) => void;
  onSelfGradeBlueprint: (q: PyqQuestion, mastered: boolean) => void;
}

const MONTH_FILTERS = [
  { id: "2027-01", label: "Jan (31d)" },
  { id: "2027-02", label: "Feb (28d)" },
  { id: "2027-03", label: "Mar (27d)" },
  { id: "all", label: "All 86d" },
];

export const DayWisePaperPanel: React.FC<DayWisePaperPanelProps> = ({
  questions,
  latestAttemptByQuestion,
  sessionAnswers,
  revealedBlueprints,
  presetDayDate,
  presetDayNonce,
  onChooseOption,
  onToggleBlueprint,
  onSelfGradeBlueprint,
}) => {
  const schedule = useMemo(() => buildDayWisePyqSchedule(questions), [questions]);
  const [monthFilter, setMonthFilter] = useState<string>(() =>
    presetDayDate ? presetDayDate.slice(0, 7) : "2027-01"
  );
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [selectedDayNum, setSelectedDayNum] = useState<number>(() => {
    if (!presetDayDate) return 1;
    return schedule.find((p) => p.date === presetDayDate)?.dayNumber ?? 1;
  });

  React.useEffect(() => {
    if (!presetDayDate) return;
    const match = schedule.find((p) => p.date === presetDayDate);
    if (match) {
      setSelectedDayNum(match.dayNumber);
      setMonthFilter(match.date.slice(0, 7));
      setSubjectFilter("all");
    }
  }, [presetDayDate, presetDayNonce, schedule]);

  const solvedIds = useMemo(
    () => new Set(latestAttemptByQuestion.keys()),
    [latestAttemptByQuestion]
  );

  const visiblePapers = useMemo(
    () =>
      schedule.filter((p) => {
        if (monthFilter !== "all" && !p.date.startsWith(monthFilter)) return false;
        if (subjectFilter !== "all" && p.subjectId !== subjectFilter) return false;
        return true;
      }),
    [schedule, monthFilter, subjectFilter]
  );

  const activePaper: DayWisePyqPaper | undefined = useMemo(
    () =>
      schedule.find((p) => p.dayNumber === selectedDayNum) ??
      visiblePapers[0] ??
      schedule[0],
    [schedule, selectedDayNum, visiblePapers]
  );

  const completedRound1Count = useMemo(
    () =>
      schedule
        .slice(0, 30)
        .filter((p) => getPaperCompletionStats(p, solvedIds).complete).length,
    [schedule, solvedIds]
  );

  const handleJumpNextUnsolved = () => {
    const todayIso = getTodayIstIso();
    const target =
      schedule.find(
        (p) => p.date >= todayIso && !getPaperCompletionStats(p, solvedIds).complete
      ) ??
      schedule.find((p) => !getPaperCompletionStats(p, solvedIds).complete) ??
      schedule[0];
    if (target) {
      setSelectedDayNum(target.dayNumber);
      if (monthFilter !== "all") {
        setMonthFilter(target.date.slice(0, 7));
      }
      setSubjectFilter("all");
    }
  };

  const activeStats = activePaper
    ? getPaperCompletionStats(activePaper, solvedIds)
    : { solved: 0, total: 0, complete: false, pct: 0 };

  const activeCfg = activePaper ? SUBJECT_MAP[activePaper.subjectId] : SUBJECT_CONFIGS[0];

  const renderQuestionCard = (q: PyqQuestion, numberLabel: string) => {
    const savedAttempt = latestAttemptByQuestion.get(q.id);
    const picked = sessionAnswers[q.id] ?? savedAttempt?.selectedOption;
    const answered = picked !== undefined;
    const correct = picked === q.correctIndex;
    const blueprintOpen = Boolean(revealedBlueprints[q.id]);

    return (
      <article
        key={q.id}
        className="rounded-xl border border-white/[0.08] bg-[#12141C] p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-[#9BA1B0]">
            <span className="font-mono-data font-bold text-[#F4F5F7]">{numberLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{q.chapter}</span>
            {savedAttempt && (
              <span
                className={`rounded px-1.5 py-0.5 font-mono-data text-[10px] font-semibold ${
                  savedAttempt.isCorrect
                    ? "bg-[#10B981]/15 text-[#6EE7B7]"
                    : "bg-[#F59E0B]/15 text-[#FCD34D]"
                }`}
              >
                {savedAttempt.isCorrect ? "Solved" : "Reviewed"}
              </span>
            )}
          </div>
          <span className="font-mono-data font-bold text-[#D4AF37]">
            {q.marks} {q.marks === 1 ? "Mark" : "Marks"}
          </span>
        </div>

        <h4 className="text-sm font-bold leading-snug text-[#F4F5F7]">{q.question}</h4>

        {q.type === "mcq" && q.options && (
          <div className="no-print grid grid-cols-1 gap-2 sm:grid-cols-2">
            {q.options.map((opt, idx) => {
              const isPicked = picked === idx;
              const isRight = idx === q.correctIndex;
              let cls =
                "border-white/[0.08] bg-[#191C27] text-[#F4F5F7] hover:border-[#D4AF37]/45";
              if (answered) {
                if (isRight) cls = "border-[#10B981] bg-[#10B981]/15 text-[#6EE7B7]";
                else if (isPicked) cls = "border-[#F43F5E] bg-[#F43F5E]/15 text-[#FDA4AF]";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onChooseOption(q, idx)}
                  className={`flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer ${cls}`}
                >
                  <strong className="font-mono-data">
                    {String.fromCharCode(65 + idx)}.
                  </strong>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {q.type === "mcq" && q.options && (
          <div className="hidden print:grid grid-cols-2 gap-x-6 gap-y-1 pl-2 text-xs">
            {q.options.map((o, i) => (
              <p key={o}>
                ({String.fromCharCode(65 + i)}) {o}
              </p>
            ))}
          </div>
        )}

        {q.type === "mcq" && answered && (
          <div
            className={`no-print flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
              correct
                ? "border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]"
                : "border-[#F43F5E]/35 bg-[#F43F5E]/10 text-[#FDA4AF]"
            }`}
          >
            {correct ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <div>
              <p className="font-bold">
                {correct ? "Correct answer!" : "Review the key concept:"}
              </p>
              <p className="mt-0.5 text-[#F4F5F7]/90">{q.answerKey}</p>
            </div>
          </div>
        )}

        {q.type === "blueprint" && (
          <div className="no-print space-y-2.5">
            <button
              type="button"
              onClick={() => onToggleBlueprint(q.id)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-[#D4AF37]" />
              {blueprintOpen ? "Hide Marking Scheme" : "Reveal Marking Scheme"}
            </button>

            {blueprintOpen && (
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#191C27] p-3.5 space-y-2">
                <p className="text-xs font-semibold text-[#D4AF37]">{q.answerKey}</p>
                <ul className="space-y-1 text-xs text-[#F4F5F7]">
                  {q.blueprintPoints?.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-data text-[#D4AF37]">{idx + 1}.</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-2.5">
                  <button
                    type="button"
                    onClick={() => onSelfGradeBlueprint(q, true)}
                    className="min-h-[32px] rounded-lg border border-[#10B981]/45 bg-[#10B981]/15 px-3 py-1 text-xs font-semibold text-[#6EE7B7] cursor-pointer"
                  >
                    Self-Grade: Mastered (+30 XP)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelfGradeBlueprint(q, false)}
                    className="min-h-[32px] rounded-lg border border-[#F59E0B]/45 bg-[#F59E0B]/15 px-3 py-1 text-xs font-semibold text-[#FCD34D] cursor-pointer"
                  >
                    Needs Revision (+12 XP)
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      {/* Left: Day-Wise Schedule Picker */}
      <aside className="no-print cc-card flex flex-col gap-3 rounded-2xl p-4 xl:col-span-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#F4F5F7]">
              <CalendarDays className="h-4 w-4 text-[#D4AF37]" />
              Day-Wise Question Papers
            </h2>
            <p className="mt-0.5 text-[11px] text-[#9BA1B0]">
              1 arranged board paper per day · {completedRound1Count}/30 Round 1 done
            </p>
          </div>
          <button
            type="button"
            onClick={handleJumpNextUnsolved}
            className="min-h-[30px] rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 text-[11px] font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer whitespace-nowrap"
          >
            Next Unsolved
          </button>
        </div>

        {/* Month Tabs */}
        <div className="grid grid-cols-4 gap-1 rounded-lg border border-white/[0.08] bg-[#0A0B0F] p-1">
          {MONTH_FILTERS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMonthFilter(m.id)}
              className={`min-h-[30px] rounded-md px-1.5 text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                monthFilter === m.id
                  ? "bg-[#191C27] text-[#D4AF37]"
                  : "text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              {m.label.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Subject Quick Filter */}
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setSubjectFilter("all")}
            className={`rounded-md px-2 py-1 text-[10px] font-semibold cursor-pointer ${
              subjectFilter === "all"
                ? "bg-[#F4F5F7] text-[#0A0B0F]"
                : "border border-white/[0.08] bg-[#0A0B0F] text-[#9BA1B0] hover:text-[#F4F5F7]"
            }`}
          >
            All
          </button>
          {SUBJECT_CONFIGS.map((cfg) => (
            <button
              key={cfg.id}
              type="button"
              onClick={() => setSubjectFilter(cfg.id)}
              className={`rounded-md px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                subjectFilter === cfg.id
                  ? "border border-[#D4AF37]/50 bg-[#191C27] text-[#F4F5F7]"
                  : "border border-white/[0.08] bg-[#0A0B0F] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              {cfg.shortName}
            </button>
          ))}
        </div>

        {/* Day List */}
        <div className="cc-scroll max-h-[640px] space-y-2 overflow-y-auto pr-1">
          {visiblePapers.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#9BA1B0]">
              No papers scheduled for this filter.
            </p>
          ) : (
            visiblePapers.map((paper) => {
              const cfg = SUBJECT_MAP[paper.subjectId];
              const stats = getPaperCompletionStats(paper, solvedIds);
              const selected = activePaper?.dayNumber === paper.dayNumber;
              return (
                <button
                  key={paper.dayNumber}
                  type="button"
                  onClick={() => setSelectedDayNum(paper.dayNumber)}
                  className={`flex w-full flex-col gap-1.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                    selected
                      ? "border-[#D4AF37] bg-[#191C27]"
                      : stats.complete
                      ? "border-[#10B981]/35 bg-[#10B981]/10 hover:border-[#10B981]/60"
                      : "border-white/[0.08] bg-[#0A0B0F] hover:border-white/[0.2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono-data text-[10px]">
                    <span className="font-bold text-[#F4F5F7]">
                      Day {paper.dayNumber} · {formatShortWeekdayDate(paper.date)}
                    </span>
                    <span
                      className={
                        stats.complete ? "text-[#10B981] font-semibold" : "text-[#9BA1B0]"
                      }
                    >
                      {stats.solved}/{stats.total} · {paper.totalMarks} mk
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-[#F4F5F7]">
                      <span style={{ color: cfg.accentHex }}>{cfg.shortName}</span> ·{" "}
                      {paper.yearLabel}
                    </p>
                    {stats.complete && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    )}
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#12141C]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${stats.pct}%`,
                        backgroundColor: stats.complete ? "#10B981" : cfg.accentHex,
                      }}
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Right: Arranged Day Paper */}
      <section className="print-paper cc-card rounded-2xl p-5 xl:col-span-8 space-y-5">
        {activePaper ? (
          <>
            {/* Paper Header */}
            <header className="space-y-3 border-b border-white/[0.1] pb-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono-data text-[11px]">
                    <span className="font-bold text-[#D4AF37]">
                      Day {activePaper.dayNumber} / 86
                    </span>
                    <span aria-hidden="true" className="text-[#9BA1B0]">·</span>
                    <span className="text-[#9BA1B0]">
                      {formatShortWeekdayDate(activePaper.date)}, 2027
                    </span>
                    <span aria-hidden="true" className="text-[#9BA1B0]">·</span>
                    <span className="text-[#9BA1B0]">{activePaper.roundLabel}</span>
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#F4F5F7]">
                    {activePaper.paperTitle}
                  </h2>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#9BA1B0]">
                    <span className="font-semibold" style={{ color: activeCfg.accentHex }}>
                      Paper {activePaper.paperCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      {activePaper.questions.length} Qs ({activePaper.mcqQuestions.length} MCQ,{" "}
                      {activePaper.blueprintQuestions.length} Blueprint)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-data font-semibold text-[#F4F5F7]">
                      {activePaper.totalMarks} Marks
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono-data">
                      <Clock className="h-3.5 w-3.5" />
                      {activePaper.estimatedMinutes} min
                    </span>
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={activePaper.dayNumber <= 1}
                    onClick={() => setSelectedDayNum((d) => Math.max(1, d - 1))}
                    aria-label="Previous day paper"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0A0B0F] px-2.5 text-xs font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={activePaper.dayNumber >= schedule.length}
                    onClick={() =>
                      setSelectedDayNum((d) => Math.min(schedule.length, d + 1))
                    }
                    aria-label="Next day paper"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0A0B0F] px-2.5 text-xs font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print Paper
                  </button>
                </div>
              </div>

              {/* Paper Completion Bar */}
              <div className="no-print space-y-1">
                <div className="flex items-center justify-between font-mono-data text-[11px] text-[#9BA1B0]">
                  <span>
                    Progress: {activeStats.solved}/{activeStats.total} questions solved
                  </span>
                  <span className={activeStats.complete ? "text-[#10B981] font-bold" : "text-[#D4AF37]"}>
                    {activeStats.pct}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A0B0F]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${activeStats.pct}%`,
                      backgroundColor: activeStats.complete ? "#10B981" : activeCfg.accentHex,
                    }}
                  />
                </div>
              </div>
            </header>

            {/* Section A: MCQs */}
            {activePaper.mcqQuestions.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                  <h3 className="text-sm font-bold text-[#F4F5F7]">
                    Section A — Multiple Choice Questions (1 Mark Each)
                  </h3>
                  <span className="font-mono-data text-xs text-[#9BA1B0]">
                    {activePaper.mcqQuestions.length} × 1 = {activePaper.mcqQuestions.length} Marks
                  </span>
                </div>
                <div className="space-y-3">
                  {activePaper.mcqQuestions.map((q, idx) =>
                    renderQuestionCard(q, `Q${idx + 1}`)
                  )}
                </div>
              </div>
            )}

            {/* Section B: Short & Long Answer Blueprints */}
            {activePaper.blueprintQuestions.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                  <h3 className="text-sm font-bold text-[#F4F5F7]">
                    Section B — Structured Answer Blueprints (3–8 Marks)
                  </h3>
                  <span className="font-mono-data text-xs text-[#9BA1B0]">
                    {activePaper.blueprintQuestions.length} Qs ·{" "}
                    {activePaper.blueprintQuestions.reduce((s, q) => s + q.marks, 0)} Marks
                  </span>
                </div>
                <div className="space-y-3">
                  {activePaper.blueprintQuestions.map((q, idx) =>
                    renderQuestionCard(q, `Q${activePaper.mcqQuestions.length + idx + 1}`)
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="py-10 text-center text-sm text-[#9BA1B0]">
            Select a day from the schedule to open its question paper.
          </p>
        )}
      </section>
    </div>
  );
};
