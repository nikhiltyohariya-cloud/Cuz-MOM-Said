import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  Moon,
  Printer,
  Search,
  Sun,
  XCircle,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type CommandChapter,
  type PlannerDay,
  type PyqAttempt,
  type PyqQuestion,
  type PyqQuestionType,
} from "../../types/command";
import { formatShortWeekdayDate, getTodayIstIso } from "../../utils/commandDates";
import {
  buildDayWisePyqSchedule,
  getAttachedPyqsForTask,
  getDayWisePaperForDate,
} from "../../utils/dayWisePyqPaper";
import { DayWisePaperPanel } from "./DayWisePaperPanel";

interface PyqSolverViewProps {
  questions: PyqQuestion[];
  chapters: CommandChapter[];
  attempts: PyqAttempt[];
  plannerDays: PlannerDay[];
  presetSubjectId?: BoardsSubjectId | "all";
  presetMode?: "practice" | "daywise";
  presetDayDate?: string;
  presetQuestionIds?: string[];
  presetTaskLabel?: string;
  presetNonce?: number;
  onTogglePlannerTask: (date: string, taskId: string) => void;
  onRecordAttempt: (attempt: PyqAttempt) => void;
}

const PAGE_SIZE = 20;

export const PyqSolverView: React.FC<PyqSolverViewProps> = ({
  questions,
  chapters,
  attempts,
  plannerDays,
  presetSubjectId,
  presetMode,
  presetDayDate,
  presetQuestionIds,
  presetTaskLabel,
  presetNonce,
  onTogglePlannerTask,
  onRecordAttempt,
}) => {
  const [mode, setMode] = useState<"practice" | "daywise" | "analytics" | "print">(
    () => (presetNonce && presetNonce > 0 && presetMode ? presetMode : "practice")
  );
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">(
    () => (presetNonce && presetNonce > 0 && presetSubjectId ? presetSubjectId : "all")
  );
  const [typeFilter, setTypeFilter] = useState<PyqQuestionType | "all">("all");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [unattemptedOnly, setUnattemptedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedTaskIds, setFocusedTaskIds] = useState<string[] | null>(() =>
    presetNonce && presetNonce > 0 && presetQuestionIds && presetQuestionIds.length > 0
      ? presetQuestionIds
      : null
  );
  const [focusedTaskLabel, setFocusedTaskLabel] = useState<string | null>(() =>
    presetNonce && presetNonce > 0 && presetQuestionIds && presetQuestionIds.length > 0
      ? presetTaskLabel ?? "Attached Session PYQs"
      : null
  );
  const [dayPaperTarget, setDayPaperTarget] = useState<{ date: string; nonce: number } | null>(
    () =>
      presetNonce && presetNonce > 0 && presetMode === "daywise" && presetDayDate
        ? { date: presetDayDate, nonce: presetNonce }
        : null
  );
  const [page, setPage] = useState(1);
  const [revealedBlueprints, setRevealedBlueprints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!presetNonce || presetNonce <= 0) return;
    if (presetMode === "daywise") {
      setMode("daywise");
      if (presetDayDate) {
        setDayPaperTarget({ date: presetDayDate, nonce: presetNonce });
      }
      return;
    }
    setMode("practice");
    if (presetSubjectId) setSubjectFilter(presetSubjectId);
    if (presetQuestionIds && presetQuestionIds.length > 0) {
      setFocusedTaskIds(presetQuestionIds);
      setFocusedTaskLabel(presetTaskLabel ?? "Attached Session PYQs");
    } else {
      setFocusedTaskIds(null);
      setFocusedTaskLabel(null);
    }
    setPage(1);
  }, [presetSubjectId, presetMode, presetDayDate, presetQuestionIds, presetTaskLabel, presetNonce]);

  const scheduledDay = useMemo(() => {
    const todayIso = getTodayIstIso();
    return (
      plannerDays.find(
        (d) =>
          d.date >= todayIso &&
          d.tasks.some((t) => t.kind === "pyq" && !t.completed)
      ) ??
      plannerDays.find((d) => d.tasks.some((t) => t.kind === "pyq" && !t.completed)) ??
      plannerDays[0]
    );
  }, [plannerDays]);

  const dailyPyqTasks = useMemo(() => {
    if (!scheduledDay) return [];
    const pyqs = scheduledDay.tasks.filter((t) => t.kind === "pyq");
    const morning = pyqs.find((t) => t.slot === "morning");
    const evening = pyqs.find((t) => t.slot === "evening");
    return [morning, evening].filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [scheduledDay]);

  // Hydrate latest attempt per question so answers persist across reloads
  const latestAttemptByQuestion = useMemo(() => {
    const map = new Map<string, PyqAttempt>();
    for (const att of attempts) {
      map.set(att.questionId, att);
    }
    return map;
  }, [attempts]);

  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});

  const availableYears = useMemo(() => {
    const set = new Set<string>();
    for (const q of questions) set.add(q.year);
    return Array.from(set);
  }, [questions]);

  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of questions) {
      counts[q.subjectId] = (counts[q.subjectId] ?? 0) + 1;
    }
    return counts;
  }, [questions]);

  const dayPaperSchedule = useMemo(
    () => buildDayWisePyqSchedule(questions),
    [questions]
  );

  const scheduledDayPaper = scheduledDay
    ? getDayWisePaperForDate(dayPaperSchedule, scheduledDay.date)
    : undefined;

  const focusedIdSet = useMemo(
    () => (focusedTaskIds ? new Set(focusedTaskIds) : null),
    [focusedTaskIds]
  );

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (focusedIdSet && !focusedIdSet.has(q.id)) return false;
      if (subjectFilter !== "all" && q.subjectId !== subjectFilter) return false;
      if (typeFilter !== "all" && q.type !== typeFilter) return false;
      if (yearFilter !== "all" && q.year !== yearFilter) return false;
      if (unattemptedOnly && latestAttemptByQuestion.has(q.id)) return false;
      if (
        query &&
        !q.question.toLowerCase().includes(query) &&
        !q.chapter.toLowerCase().includes(query) &&
        !q.year.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [questions, focusedIdSet, subjectFilter, typeFilter, yearFilter, unattemptedOnly, searchQuery, latestAttemptByQuestion]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [subjectFilter, typeFilter, yearFilter, unattemptedOnly, searchQuery, focusedTaskIds]);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const handleChooseOption = (q: PyqQuestion, optIdx: number) => {
    setSessionAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    const isCorrect = optIdx === q.correctIndex;
    onRecordAttempt({
      questionId: q.id,
      subjectId: q.subjectId,
      isCorrect,
      selectedOption: optIdx,
      marksAwarded: isCorrect ? q.marks : 0,
      maxMarks: q.marks,
      attemptedAt: new Date().toISOString(),
    });
  };

  const handleSelfGradeBlueprint = (q: PyqQuestion, mastered: boolean) => {
    onRecordAttempt({
      questionId: q.id,
      subjectId: q.subjectId,
      isCorrect: mastered,
      marksAwarded: mastered ? q.marks : Math.round(q.marks * 0.5),
      maxMarks: q.marks,
      attemptedAt: new Date().toISOString(),
    });
  };

  const analyticsRows = useMemo(
    () =>
      SUBJECT_CONFIGS.map((cfg) => {
        const subTotal = subjectCounts[cfg.id] ?? 0;
        const subAttempts = attempts.filter((a) => a.subjectId === cfg.id);
        const uniqueSolved = new Set(subAttempts.map((a) => a.questionId)).size;
        const correct = subAttempts.filter((a) => a.isCorrect).length;
        const pct = subAttempts.length > 0 ? Math.round((correct / subAttempts.length) * 100) : 0;
        return { cfg, subTotal, uniqueSolved, total: subAttempts.length, correct, pct };
      }),
    [attempts, subjectCounts]
  );

  const uniqueSolvedTotal = latestAttemptByQuestion.size;

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
              PYQ Solver &amp; Analytics
            </h1>
            <span className="rounded-md border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2 py-0.5 font-mono-data text-xs font-bold text-[#D4AF37]">
              {uniqueSolvedTotal}/{questions.length} Solved
            </span>
          </div>
          <p className="text-sm text-[#9BA1B0]">
            {questions.length} CBSE Class 12 board MCQs &amp; 3–8 mark answer blueprints across all 71 chapters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141C] p-1">
            {(
              [
                { id: "practice", label: "Practice" },
                { id: "daywise", label: "Day-Wise Papers" },
                { id: "analytics", label: "Analytics" },
                { id: "print", label: "Print Bank" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  mode === m.id
                    ? "bg-[#D4AF37] text-[#0A0B0F]"
                    : "text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode === "print" && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Now
            </button>
          )}
        </div>
      </div>

      {/* Daily Morning & Evening PYQ Schedule Strip */}
      {scheduledDay && dailyPyqTasks.length > 0 && (
        <section
          aria-label="Daily morning and evening PYQ sessions"
          className="no-print cc-card rounded-2xl p-4"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-[#F4F5F7]">
                Daily 2-Subject PYQ Target · {formatShortWeekdayDate(scheduledDay.date)}
              </h2>
              {scheduledDayPaper && (
                <button
                  type="button"
                  onClick={() => {
                    setDayPaperTarget({ date: scheduledDay.date, nonce: Date.now() });
                    setMode("daywise");
                  }}
                  className="rounded-md border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2 py-0.5 font-mono-data text-[10px] font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer whitespace-nowrap"
                >
                  Day {scheduledDayPaper.dayNumber} Paper: {SUBJECT_MAP[scheduledDayPaper.subjectId].shortName} · {scheduledDayPaper.yearLabel} →
                </button>
              )}
            </div>
            <span className="font-mono-data text-[11px] text-[#9BA1B0]">
              {dailyPyqTasks.filter((t) => t.completed).length}/{dailyPyqTasks.length} completed · +25 XP each
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {dailyPyqTasks.map((task) => {
              const cfg = SUBJECT_MAP[task.subjectId];
              const isMorning = task.slot === "morning";
              const attachedQs = getAttachedPyqsForTask(task, questions, chapters);
              const attachedSolved = attachedQs.filter((q) => latestAttemptByQuestion.has(q.id)).length;
              const cleanLabel = task.title.replace(/^(Morning|Evening) PYQ(?:\s*\([^)]+\))?\s*·\s*/i, "");
              const active =
                mode === "practice" &&
                focusedTaskLabel === cleanLabel &&
                subjectFilter === task.subjectId;
              return (
                <div
                  key={task.id}
                  className={`flex items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                    task.completed
                      ? "border-[#10B981]/35 bg-[#10B981]/10"
                      : active
                      ? "border-[#D4AF37]/50 bg-[#191C27]"
                      : "border-white/[0.08] bg-[#12141C]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onTogglePlannerTask(scheduledDay.date, task.id)}
                    aria-label={task.completed ? `Unmark ${task.title}` : `Mark ${task.title} complete`}
                    className="shrink-0 cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                    ) : (
                      <Circle className="h-5 w-5 text-[#9BA1B0] hover:text-[#D4AF37]" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      {isMorning ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#FCD34D]">
                          <Sun className="h-3 w-3" aria-hidden="true" />
                          Morning PYQ
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#C7D2FE]">
                          <Moon className="h-3 w-3" aria-hidden="true" />
                          Evening PYQ
                        </span>
                      )}
                      <span className="font-mono-data text-[10px] text-[#9BA1B0]">
                        · {task.durationMinutes}m ·{" "}
                        <span className="text-[#D4AF37]">
                          {attachedSolved}/{attachedQs.length} attached
                        </span>
                      </span>
                    </div>
                    <p
                      className={`truncate text-xs font-semibold ${
                        task.completed ? "text-[#10B981] line-through" : "text-[#F4F5F7]"
                      }`}
                    >
                      <span style={{ color: task.completed ? undefined : cfg.accentHex }}>
                        {cfg.name} ({cfg.code})
                      </span>{" "}
                      — {cleanLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubjectFilter(task.subjectId);
                      setFocusedTaskIds(attachedQs.map((q) => q.id));
                      setFocusedTaskLabel(cleanLabel);
                      setMode("practice");
                      setPage(1);
                    }}
                    className={`shrink-0 min-h-[30px] rounded-lg px-2.5 text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#D4AF37] text-[#0A0B0F]"
                        : "border border-white/[0.1] bg-[#0A0B0F] text-[#F4F5F7] hover:border-[#D4AF37]/45"
                    }`}
                  >
                    {active ? "Active" : `Focus (${attachedQs.length})`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Subject Filters */}
      {mode !== "daywise" && (
        <div className="no-print flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setSubjectFilter("all");
            setFocusedTaskIds(null);
            setFocusedTaskLabel(null);
          }}
          className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
            subjectFilter === "all" && !focusedTaskIds
              ? "bg-[#F4F5F7] text-[#0A0B0F]"
              : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
          }`}
        >
          All Subjects ({questions.length})
        </button>
        {SUBJECT_CONFIGS.map((cfg) => (
          <button
            key={cfg.id}
            type="button"
            onClick={() => {
              setSubjectFilter(cfg.id);
              setFocusedTaskIds(null);
              setFocusedTaskLabel(null);
            }}
            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              subjectFilter === cfg.id && !focusedTaskIds
                ? "border border-[#D4AF37]/45 bg-[#191C27] text-[#F4F5F7]"
                : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
            }`}
          >
            {cfg.shortName} ({subjectCounts[cfg.id] ?? 0})
          </button>
        ))}
        </div>
      )}

      {mode !== "daywise" && mode !== "analytics" && focusedTaskIds && focusedTaskLabel && (
        <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-2 text-xs">
          <span className="font-semibold text-[#D4AF37]">
            Attached Session PYQs: <span className="text-[#F4F5F7]">{focusedTaskLabel}</span> ({focusedTaskIds.length} Qs)
          </span>
          <button
            type="button"
            onClick={() => {
              setFocusedTaskIds(null);
              setFocusedTaskLabel(null);
            }}
            className="rounded-md border border-[#D4AF37]/40 bg-[#0A0B0F] px-2.5 py-1 text-[11px] font-semibold text-[#F4F5F7] hover:border-[#D4AF37] cursor-pointer"
          >
            Show All Subject PYQs
          </button>
        </div>
      )}

      {/* Secondary Search & Filter Bar */}
      {mode !== "analytics" && mode !== "daywise" && (
        <div className="no-print flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.08] bg-[#12141C] p-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter, keyword, or year..."
              aria-label="Search PYQ questions"
              className="min-h-[34px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] pl-8 pr-3 text-xs text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "All Types" },
                { id: "mcq", label: "MCQs (1m)" },
                { id: "blueprint", label: "Blueprints (3–8m)" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTypeFilter(item.id)}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold cursor-pointer ${
                  typeFilter === item.id
                    ? "border border-[#D4AF37]/45 bg-[#191C27] text-[#D4AF37]"
                    : "border border-white/[0.08] bg-[#0A0B0F] text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                {item.label}
              </button>
            ))}

            <select
              aria-label="Filter by exam year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="min-h-[34px] rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-2.5 text-xs text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="all">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setUnattemptedOnly((v) => !v)}
              className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold cursor-pointer ${
                unattemptedOnly
                  ? "border border-[#10B981]/50 bg-[#10B981]/15 text-[#6EE7B7]"
                  : "border border-white/[0.08] bg-[#0A0B0F] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              Unattempted
            </button>
          </div>

          <span className="font-mono-data text-xs text-[#9BA1B0] ml-auto px-1">
            {filtered.length} matched
          </span>
        </div>
      )}

      {mode === "daywise" && (
        <DayWisePaperPanel
          questions={questions}
          latestAttemptByQuestion={latestAttemptByQuestion}
          sessionAnswers={sessionAnswers}
          revealedBlueprints={revealedBlueprints}
          presetDayDate={dayPaperTarget?.date}
          presetDayNonce={dayPaperTarget?.nonce}
          onChooseOption={handleChooseOption}
          onToggleBlueprint={(qId) =>
            setRevealedBlueprints((prev) => ({ ...prev, [qId]: !prev[qId] }))
          }
          onSelfGradeBlueprint={handleSelfGradeBlueprint}
        />
      )}

      {mode === "practice" && (
        <div className="space-y-4">
          {paginated.length === 0 ? (
            <div className="cc-card rounded-2xl p-8 text-center text-sm text-[#9BA1B0]">
              No PYQs match your active filters. Try clearing the search or year filter.
            </div>
          ) : (
            paginated.map((q) => {
              const cfg = SUBJECT_MAP[q.subjectId];
              const savedAttempt = latestAttemptByQuestion.get(q.id);
              const picked = sessionAnswers[q.id] ?? savedAttempt?.selectedOption;
              const answered = picked !== undefined;
              const correct = picked === q.correctIndex;
              const blueprintOpen = Boolean(revealedBlueprints[q.id]);

              return (
                <article key={q.id} className="cc-card rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-[#9BA1B0]">
                      <span className="font-semibold" style={{ color: cfg.accentHex }}>
                        {cfg.name} ({cfg.code})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.chapter}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-data">{q.year}</span>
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

                  <h2 className="text-base font-bold leading-snug text-[#F4F5F7]">{q.question}</h2>

                  {q.type === "mcq" && q.options && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const isPicked = picked === idx;
                        const isRight = idx === q.correctIndex;
                        let cls = "border-white/[0.08] bg-[#191C27] text-[#F4F5F7] hover:border-[#D4AF37]/45";
                        if (answered) {
                          if (isRight) cls = "border-[#10B981] bg-[#10B981]/15 text-[#6EE7B7]";
                          else if (isPicked) cls = "border-[#F43F5E] bg-[#F43F5E]/15 text-[#FDA4AF]";
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleChooseOption(q, idx)}
                            className={`flex min-h-[42px] items-center gap-2.5 rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${cls}`}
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

                  {q.type === "mcq" && answered && (
                    <div
                      className={`flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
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
                        <p className="font-bold">{correct ? "Correct answer!" : "Review the key concept:"}</p>
                        <p className="mt-0.5 text-[#F4F5F7]/90">{q.answerKey}</p>
                      </div>
                    </div>
                  )}

                  {q.type === "blueprint" && (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedBlueprints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#D4AF37]" />
                        {blueprintOpen ? "Hide Marking Scheme" : "Reveal Marking Scheme"}
                      </button>

                      {blueprintOpen && (
                        <div className="rounded-xl border border-[#D4AF37]/30 bg-[#191C27] p-4 space-y-2.5">
                          <p className="text-xs font-semibold text-[#D4AF37]">{q.answerKey}</p>
                          <ul className="space-y-1.5 text-xs text-[#F4F5F7]">
                            {q.blueprintPoints?.map((pt, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-mono-data text-[#D4AF37]">{idx + 1}.</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-3">
                            <button
                              type="button"
                              onClick={() => handleSelfGradeBlueprint(q, true)}
                              className="min-h-[34px] rounded-lg border border-[#10B981]/45 bg-[#10B981]/15 px-3 py-1 text-xs font-semibold text-[#6EE7B7] cursor-pointer"
                            >
                              Self-Grade: Mastered (+30 XP)
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSelfGradeBlueprint(q, false)}
                              className="min-h-[34px] rounded-lg border border-[#F59E0B]/45 bg-[#F59E0B]/15 px-3 py-1 text-xs font-semibold text-[#FCD34D] cursor-pointer"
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
            })
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#12141C] px-4 py-2.5 text-xs">
              <span className="font-mono-data text-[#9BA1B0]">
                Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of{" "}
                {filtered.length} PYQs
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0A0B0F] px-3 font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <span className="font-mono-data text-[#D4AF37]">
                  Page {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0A0B0F] px-3 font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === "analytics" && (
        <div className="cc-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#D4AF37]" />
              <h2 className="text-base font-bold text-[#F4F5F7]">Accuracy &amp; Coverage by Subject</h2>
            </div>
            <span className="font-mono-data text-xs text-[#9BA1B0]">
              {uniqueSolvedTotal}/{questions.length} PYQs practiced
            </span>
          </div>

          <div className="space-y-4">
            {analyticsRows.map(({ cfg, subTotal, uniqueSolved, total, correct, pct }) => (
              <div key={cfg.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#F4F5F7]">
                    {cfg.name} ({cfg.code})
                  </span>
                  <span className="font-mono-data text-[#9BA1B0]">
                    {uniqueSolved}/{subTotal} covered · {correct}/{total} accurate ·{" "}
                    {total > 0 ? `${pct}%` : "No attempts yet"}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#0A0B0F]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: cfg.accentHex }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "print" && (
        <div className="print-paper cc-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-white/[0.15] pb-4 text-center">
            <h2 className="text-xl font-extrabold tracking-tight">
              CBSE Class 12 Boards 2027 · Practice Question Paper
            </h2>
            <p className="mt-1 font-mono-data text-xs text-[#9BA1B0]">
              Time: 10:30 AM – 1:30 PM IST · {filtered.length} Questions · Read all instructions carefully.
            </p>
          </div>
          <ol className="space-y-5 list-decimal pl-5">
            {filtered.map((q) => (
              <li key={q.id} className="space-y-1.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-semibold">{q.question}</p>
                  <span className="font-mono-data text-xs shrink-0">[{q.marks}m]</span>
                </div>
                {q.type === "mcq" && q.options && (
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 pl-2 text-xs">
                    {q.options.map((o, i) => (
                      <p key={o}>
                        ({String.fromCharCode(65 + i)}) {o}
                      </p>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};
