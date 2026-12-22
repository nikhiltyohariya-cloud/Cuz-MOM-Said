import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Circle,
  Eye,
  FileText,
  Moon,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sun,
  XCircle,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type CommandChapter,
  type PlannerDay,
  type PlannerTask,
  type PlannerTaskKind,
  type PlannerTaskSlot,
  type PyqAttempt,
  type PyqQuestion,
} from "../../types/command";
import { formatShortWeekdayDate } from "../../utils/commandDates";
import {
  canAssignSubjectOnDay,
  validatePlannerNoConflict,
} from "../../utils/commandPlanner";
import {
  buildDayWisePyqSchedule,
  getAttachedPyqsForTask,
  getDayWisePaperForDate,
  getPaperCompletionStats,
} from "../../utils/dayWisePyqPaper";

interface PlannerViewProps {
  plannerDays: PlannerDay[];
  chapters: CommandChapter[];
  pyqQuestions: PyqQuestion[];
  pyqAttempts: PyqAttempt[];
  masteredChapterIds: string[];
  onToggleTask: (date: string, taskId: string) => void;
  onAddTask: (date: string, task: Omit<PlannerTask, "id" | "completed">) => void;
  onRegeneratePlan: () => void;
  onToggleChapterMastered: (chapterId: string) => void;
  onRecordPyqAttempt: (attempt: PyqAttempt) => void;
  onOpenPyqTask: (task: PlannerTask) => void;
  onOpenDayPaper: (date: string) => void;
}

const MONTHS = [
  { id: "2027-01", label: "January 2027" },
  { id: "2027-02", label: "February 2027" },
  { id: "2027-03", label: "March 2027" },
];

export const PlannerView: React.FC<PlannerViewProps> = ({
  plannerDays,
  chapters,
  pyqQuestions,
  pyqAttempts,
  masteredChapterIds,
  onToggleTask,
  onAddTask,
  onRegeneratePlan,
  onToggleChapterMastered,
  onRecordPyqAttempt,
  onOpenPyqTask,
  onOpenDayPaper,
}) => {
  const [subView, setSubView] = useState<"calendar" | "syllabus">("calendar");
  const [monthFilter, setMonthFilter] = useState("2027-01");
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [selectedDate, setSelectedDate] = useState<string>(plannerDays[0]?.date ?? "2027-01-01");

  const [expandedTaskIds, setExpandedTaskIds] = useState<Record<string, boolean>>({});
  const [showDayPaperPreview, setShowDayPaperPreview] = useState(false);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});
  const [revealedBlueprints, setRevealedBlueprints] = useState<Record<string, boolean>>({});

  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState<BoardsSubjectId>("geography");
  const [newKind, setNewKind] = useState<PlannerTaskKind>("revision");
  const [newSlot, setNewSlot] = useState<PlannerTaskSlot | "">("");
  const [newDuration, setNewDuration] = useState(45);
  const [conflictError, setConflictError] = useState<string | null>(null);

  const dayPaperSchedule = useMemo(
    () => buildDayWisePyqSchedule(pyqQuestions),
    [pyqQuestions]
  );

  const latestAttemptByQuestion = useMemo(() => {
    const map = new Map<string, PyqAttempt>();
    for (const att of pyqAttempts) map.set(att.questionId, att);
    return map;
  }, [pyqAttempts]);

  const solvedPyqIds = useMemo(
    () => new Set(latestAttemptByQuestion.keys()),
    [latestAttemptByQuestion]
  );

  const conflictCheck = useMemo(() => validatePlannerNoConflict(plannerDays), [plannerDays]);

  const visibleDays = useMemo(
    () =>
      plannerDays.filter((d) => {
        if (!d.date.startsWith(monthFilter)) return false;
        if (subjectFilter !== "all" && !d.tasks.some((t) => t.subjectId === subjectFilter)) {
          return false;
        }
        return true;
      }),
    [plannerDays, monthFilter, subjectFilter]
  );

  const activeDay = useMemo(
    () => plannerDays.find((d) => d.date === selectedDate) ?? visibleDays[0] ?? plannerDays[0],
    [plannerDays, selectedDate, visibleDays]
  );

  const filteredChapters = useMemo(
    () =>
      chapters.filter((ch) => (subjectFilter === "all" ? true : ch.subjectId === subjectFilter)),
    [chapters, subjectFilter]
  );

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDay) return;
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setConflictError("Please enter a study session title.");
      return;
    }
    const guard = canAssignSubjectOnDay(activeDay.tasks, newSubject);
    if (!guard.allowed) {
      setConflictError(guard.reason ?? "History and Political Science cannot share the same day.");
      return;
    }
    setConflictError(null);
    onAddTask(activeDay.date, {
      subjectId: newSubject,
      title: trimmed,
      kind: newKind,
      slot: newSlot || undefined,
      durationMinutes: newDuration,
    });
    setNewTitle("");
  };

  const handleChooseInlineOption = (q: PyqQuestion, optIdx: number) => {
    setSessionAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    const isCorrect = optIdx === q.correctIndex;
    onRecordPyqAttempt({
      questionId: q.id,
      subjectId: q.subjectId,
      isCorrect,
      selectedOption: optIdx,
      marksAwarded: isCorrect ? q.marks : 0,
      maxMarks: q.marks,
      attemptedAt: new Date().toISOString(),
    });
  };

  const handleSelfGradeInlineBlueprint = (q: PyqQuestion, mastered: boolean) => {
    onRecordPyqAttempt({
      questionId: q.id,
      subjectId: q.subjectId,
      isCorrect: mastered,
      marksAwarded: mastered ? q.marks : Math.round(q.marks * 0.5),
      maxMarks: q.marks,
      attemptedAt: new Date().toISOString(),
    });
  };

  const activeDayPaper = activeDay
    ? getDayWisePaperForDate(dayPaperSchedule, activeDay.date)
    : undefined;
  const activeDayPaperStats = activeDayPaper
    ? getPaperCompletionStats(activeDayPaper, solvedPyqIds)
    : undefined;

  const renderInlinePyqCard = (q: PyqQuestion, idx: number) => {
    const savedAttempt = latestAttemptByQuestion.get(q.id);
    const picked = sessionAnswers[q.id] ?? savedAttempt?.selectedOption;
    const answered = picked !== undefined;
    const correct = picked === q.correctIndex;
    const blueprintOpen = Boolean(revealedBlueprints[q.id]);

    return (
      <div
        key={q.id}
        className="rounded-lg border border-white/[0.08] bg-[#0A0B0F] p-3 space-y-2"
      >
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#9BA1B0]">
          <span className="font-mono-data">
            Q{idx + 1} · {q.year}
          </span>
          <span className="font-mono-data font-bold text-[#D4AF37]">
            {q.marks} {q.marks === 1 ? "Mark" : "Marks"}
          </span>
        </div>
        <p className="text-xs font-semibold leading-snug text-[#F4F5F7]">{q.question}</p>

        {q.type === "mcq" && q.options && (
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {q.options.map((opt, optIdx) => {
              const isPicked = picked === optIdx;
              const isRight = optIdx === q.correctIndex;
              let cls =
                "border-white/[0.08] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/45";
              if (answered) {
                if (isRight) cls = "border-[#10B981] bg-[#10B981]/15 text-[#6EE7B7]";
                else if (isPicked) cls = "border-[#F43F5E] bg-[#F43F5E]/15 text-[#FDA4AF]";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChooseInlineOption(q, optIdx)}
                  className={`flex min-h-[32px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-left text-[11px] cursor-pointer ${cls}`}
                >
                  <strong className="font-mono-data">
                    {String.fromCharCode(65 + optIdx)}.
                  </strong>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {q.type === "mcq" && answered && (
          <div
            className={`flex items-start gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] ${
              correct
                ? "border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]"
                : "border-[#F43F5E]/35 bg-[#F43F5E]/10 text-[#FDA4AF]"
            }`}
          >
            {correct ? (
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            ) : (
              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            )}
            <span>{q.answerKey}</span>
          </div>
        )}

        {q.type === "blueprint" && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() =>
                setRevealedBlueprints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
              }
              className="inline-flex min-h-[30px] items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#12141C] px-2.5 text-[11px] font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/45 cursor-pointer"
            >
              <Eye className="h-3 w-3 text-[#D4AF37]" />
              {blueprintOpen ? "Hide Scheme" : "Reveal Scheme"}
            </button>
            {blueprintOpen && (
              <div className="rounded-lg border border-[#D4AF37]/30 bg-[#12141C] p-2.5 space-y-1.5 text-[11px]">
                <p className="font-semibold text-[#D4AF37]">{q.answerKey}</p>
                <ul className="space-y-1 text-[#F4F5F7]">
                  {q.blueprintPoints?.map((pt, i) => (
                    <li key={i}>
                      {i + 1}. {pt}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSelfGradeInlineBlueprint(q, true)}
                    className="rounded border border-[#10B981]/45 bg-[#10B981]/15 px-2 py-1 text-[10px] font-semibold text-[#6EE7B7] cursor-pointer"
                  >
                    Mastered (+30 XP)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelfGradeInlineBlueprint(q, false)}
                    className="rounded border border-[#F59E0B]/45 bg-[#F59E0B]/15 px-2 py-1 text-[10px] font-semibold text-[#FCD34D] cursor-pointer"
                  >
                    Revise (+12 XP)
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
            Study Planner &amp; Syllabus Tracker
          </h1>
          <p className="text-sm text-[#9BA1B0]">
            86-day board schedule (Jan 1 – Mar 27, 2027) · 2 daily PYQs (morning &amp; evening) + all 71 NCERT chapters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141C] p-1">
            <button
              type="button"
              onClick={() => setSubView("calendar")}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                subView === "calendar"
                  ? "bg-[#D4AF37] text-[#0A0B0F]"
                  : "text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              Calendar (86d)
            </button>
            <button
              type="button"
              onClick={() => setSubView("syllabus")}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                subView === "syllabus"
                  ? "bg-[#D4AF37] text-[#0A0B0F]"
                  : "text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              Syllabus ({masteredChapterIds.length}/71)
            </button>
          </div>

          <button
            type="button"
            onClick={onRegeneratePlan}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#12141C] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5 text-[#D4AF37]" />
            Regenerate Plan
          </button>
        </div>
      </div>

      {/* Strict History / Pol Sci Separation Banner */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs ${
          conflictCheck.valid
            ? "border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]"
            : "border-[#F43F5E]/40 bg-[#F43F5E]/10 text-[#F43F5E]"
        }`}
      >
        <div className="flex items-center gap-2 font-semibold">
          {conflictCheck.valid ? (
            <ShieldCheck className="h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          )}
          <span>
            {conflictCheck.valid
              ? "Verified Conflict-Free · 0 days pair History (027) with Political Science (028)"
              : `Conflict detected on ${conflictCheck.conflictDates.join(", ")}`}
          </span>
        </div>
        <span className="font-mono-data text-[11px] opacity-85">Jan 1 – Mar 27, 2027</span>
      </div>

      {/* Subject Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSubjectFilter("all")}
            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              subjectFilter === "all"
                ? "bg-[#F4F5F7] text-[#0A0B0F]"
                : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
            }`}
          >
            All Subjects
          </button>
          {SUBJECT_CONFIGS.map((cfg) => (
            <button
              key={cfg.id}
              type="button"
              onClick={() => setSubjectFilter(cfg.id)}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                subjectFilter === cfg.id
                  ? "border border-[#D4AF37]/50 bg-[#191C27] text-[#F4F5F7]"
                  : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              {cfg.shortName} ({cfg.code})
            </button>
          ))}
        </div>

        {subView === "calendar" && (
          <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141C] p-1">
            {MONTHS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMonthFilter(m.id)}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  monthFilter === m.id
                    ? "bg-[#191C27] text-[#D4AF37]"
                    : "text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                {m.label.split(" ")[0]}
              </button>
            ))}
          </div>
        )}
      </div>

      {subView === "calendar" ? (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          {/* Calendar Grid */}
          <div className="cc-card rounded-2xl p-4 xl:col-span-7">
            <div className="cc-scroll grid max-h-[580px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 md:grid-cols-3">
              {visibleDays.map((day) => {
                const selected = activeDay?.date === day.date;
                const doneCount = day.tasks.filter((t) => t.completed).length;
                const hasHist = day.tasks.some((t) => t.subjectId === "history");
                const hasPol = day.tasks.some((t) => t.subjectId === "polsci");
                const dayPaper = getDayWisePaperForDate(dayPaperSchedule, day.date);
                const dayPaperStats = dayPaper
                  ? getPaperCompletionStats(dayPaper, solvedPyqIds)
                  : undefined;
                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => {
                      setSelectedDate(day.date);
                      setShowDayPaperPreview(false);
                      setConflictError(null);
                    }}
                    className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-[#D4AF37] bg-[#191C27]"
                        : "border-white/[0.08] bg-[#0A0B0F] hover:border-white/[0.2]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 font-mono-data text-[11px]">
                        <span className="font-semibold text-[#F4F5F7]">
                          {formatShortWeekdayDate(day.date)}
                        </span>
                        <span className="text-[#9BA1B0]">
                          {doneCount}/{day.tasks.length}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[10px] font-medium text-[#9BA1B0]">
                        {hasHist ? "History Day (027)" : hasPol ? "Pol Sci Day (028)" : day.phase}
                      </p>
                      {dayPaper && dayPaperStats && (
                        <p className="mt-1 truncate font-mono-data text-[10px] text-[#D4AF37]">
                          Paper: {SUBJECT_MAP[dayPaper.subjectId].shortName} ·{" "}
                          {dayPaper.yearLabel.replace(/\s+Sample$/i, " SP").replace(/\s+Board$/i, "")}{" "}
                          ({dayPaperStats.solved}/{dayPaperStats.total})
                        </p>
                      )}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {day.tasks.map((t) => (
                          <span
                            key={t.id}
                            className="h-1.5 w-5 rounded-full"
                            style={{
                              backgroundColor: SUBJECT_MAP[t.subjectId].accentHex,
                              opacity: t.completed ? 1 : 0.45,
                            }}
                            title={`${t.slot ? `${t.slot.toUpperCase()} · ` : ""}${SUBJECT_MAP[t.subjectId].name}: ${t.title}`}
                          />
                        ))}
                      </div>
                      <span className="font-mono-data text-[9px] text-[#9BA1B0]">
                        {day.tasks.filter((t) => t.kind === "pyq").length} PYQ
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Day Editor */}
          <aside className="cc-card flex flex-col justify-between rounded-2xl p-5 xl:col-span-5">
            {activeDay ? (
              <>
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
                        <CalendarDays className="h-3.5 w-3.5" />
                        <span className="font-mono-data">{activeDay.date}</span>
                      </div>
                      <h2 className="mt-0.5 text-lg font-bold text-[#F4F5F7]">
                        {formatShortWeekdayDate(activeDay.date)}
                      </h2>
                      <p className="text-xs text-[#9BA1B0]">{activeDay.phase}</p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {activeDay.tasks.map((task) => {
                      const cfg = SUBJECT_MAP[task.subjectId];
                      const isMorning = task.slot === "morning";
                      const isEvening = task.slot === "evening";
                      const attachedQs =
                        task.kind === "pyq"
                          ? getAttachedPyqsForTask(task, pyqQuestions, chapters)
                          : [];
                      const attachedSolved = attachedQs.filter((q) => solvedPyqIds.has(q.id)).length;
                      const isExpanded = Boolean(expandedTaskIds[task.id]);
                      return (
                        <li key={task.id} className="space-y-2">
                          <div
                            className={`flex w-full items-center gap-2 rounded-lg border p-3 transition-colors ${
                              task.completed
                                ? "border-[#10B981]/30 bg-[#10B981]/10"
                                : "border-white/[0.08] bg-[#191C27] hover:border-white/[0.2]"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onToggleTask(activeDay.date, task.id)}
                              className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                            >
                              {task.completed ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                              ) : (
                                <Circle className="h-4 w-4 shrink-0 text-[#9BA1B0]" />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {isMorning && (
                                    <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#FCD34D]">
                                      <Sun className="h-3 w-3" aria-hidden="true" />
                                      Morning
                                    </span>
                                  )}
                                  {isEvening && (
                                    <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#818CF8]/35 bg-[#818CF8]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#C7D2FE]">
                                      <Moon className="h-3 w-3" aria-hidden="true" />
                                      Evening
                                    </span>
                                  )}
                                  <p
                                    className={`truncate text-sm font-semibold ${
                                      task.completed ? "text-[#10B981] line-through" : "text-[#F4F5F7]"
                                    }`}
                                  >
                                    {isMorning || isEvening
                                      ? task.title.replace(/^(Morning|Evening) PYQ(?:\s*\([^)]+\))?\s*·\s*/i, "")
                                      : task.title}
                                  </p>
                                </div>
                                <p className="mt-0.5 text-xs text-[#9BA1B0]">
                                  <span style={{ color: cfg.accentHex }}>
                                    {cfg.name} ({cfg.code})
                                  </span>{" "}
                                  · <span className="capitalize">{task.kind === "pyq" ? "PYQ" : task.kind}</span> ·{" "}
                                  <span className="font-mono-data">{task.durationMinutes}m</span>
                                  {attachedQs.length > 0 && (
                                    <>
                                      {" "}·{" "}
                                      <span className="font-mono-data text-[#D4AF37]">
                                        {attachedSolved}/{attachedQs.length} PYQs
                                      </span>
                                    </>
                                  )}
                                </p>
                              </div>
                            </button>
                            {task.kind === "pyq" && (
                              <div className="flex shrink-0 items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedTaskIds((prev) => ({
                                      ...prev,
                                      [task.id]: !prev[task.id],
                                    }))
                                  }
                                  className="min-h-[30px] rounded-md border border-white/[0.12] bg-[#0A0B0F] px-2 text-[11px] font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/45 cursor-pointer whitespace-nowrap"
                                >
                                  {isExpanded ? "Hide" : `View (${attachedQs.length})`}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onOpenPyqTask(task)}
                                  className="min-h-[30px] rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 text-[11px] font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer whitespace-nowrap"
                                >
                                  Practice
                                </button>
                              </div>
                            )}
                          </div>

                          {isExpanded && attachedQs.length > 0 && (
                            <div className="cc-scroll max-h-[320px] space-y-2 overflow-y-auto rounded-lg border border-[#D4AF37]/25 bg-[#12141C] p-3">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-[#D4AF37]">
                                  Attached Session PYQs ({attachedSolved}/{attachedQs.length} solved)
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onOpenPyqTask(task)}
                                  className="font-semibold text-[#F4F5F7] underline decoration-[#D4AF37]/60 underline-offset-2 cursor-pointer"
                                >
                                  Open in PYQ Solver
                                </button>
                              </div>
                              {attachedQs.map((q, qIdx) => renderInlinePyqCard(q, qIdx))}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {/* Attached Arranged Day-Wise Paper Card */}
                  {activeDayPaper && activeDayPaperStats && (
                    <div className="mt-4 rounded-xl border border-[#D4AF37]/30 bg-[#12141C] p-3.5 space-y-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 font-mono-data text-[10px]">
                            <FileText className="h-3.5 w-3.5 text-[#D4AF37]" />
                            <span className="font-bold text-[#D4AF37]">
                              Attached Day {activeDayPaper.dayNumber} Question Paper
                            </span>
                            <span className="text-[#9BA1B0]">
                              · {activeDayPaperStats.solved}/{activeDayPaperStats.total} solved
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm font-bold text-[#F4F5F7]">
                            {activeDayPaper.paperTitle}
                          </p>
                          <p className="font-mono-data text-[11px] text-[#9BA1B0]">
                            {activeDayPaper.mcqQuestions.length} MCQs +{" "}
                            {activeDayPaper.blueprintQuestions.length} Blueprints ·{" "}
                            {activeDayPaper.totalMarks} Marks · {activeDayPaper.estimatedMinutes} min
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setShowDayPaperPreview((v) => !v)}
                            className="min-h-[30px] rounded-md border border-white/[0.12] bg-[#0A0B0F] px-2.5 text-[11px] font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/45 cursor-pointer whitespace-nowrap"
                          >
                            {showDayPaperPreview ? "Hide Questions" : "Preview Paper"}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenDayPaper(activeDay.date)}
                            className="min-h-[30px] rounded-md bg-[#D4AF37] px-2.5 text-[11px] font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
                          >
                            Open Full Paper
                          </button>
                        </div>
                      </div>

                      {showDayPaperPreview && (
                        <div className="cc-scroll max-h-[320px] space-y-2 overflow-y-auto border-t border-white/[0.08] pt-2.5">
                          {activeDayPaper.questions.map((q, qIdx) => renderInlinePyqCard(q, qIdx))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Add Session Form with Conflict Blocker */}
                <form
                  onSubmit={handleCreateTask}
                  className="mt-5 space-y-3 border-t border-white/[0.08] pt-4"
                >
                  <h3 className="text-xs font-bold text-[#F4F5F7]">Add Study Session</h3>
                  <div>
                    <label htmlFor="planner-task-title" className="sr-only">
                      Session title
                    </label>
                    <input
                      id="planner-task-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => {
                        setNewTitle(e.target.value);
                        setConflictError(null);
                      }}
                      placeholder="e.g., Solve Theme 1 8-Mark Blueprint"
                      className="min-h-[38px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-3 text-xs text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      aria-label="Task subject"
                      value={newSubject}
                      onChange={(e) => {
                        setNewSubject(e.target.value as BoardsSubjectId);
                        setConflictError(null);
                      }}
                      className="min-h-[36px] rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-2 text-xs text-[#F4F5F7]"
                    >
                      {SUBJECT_CONFIGS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.shortName} ({c.code})
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Task kind"
                      value={newKind}
                      onChange={(e) => setNewKind(e.target.value as PlannerTaskKind)}
                      className="min-h-[36px] rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-2 text-xs text-[#F4F5F7]"
                    >
                      <option value="learn">Learn</option>
                      <option value="mindmap">Mind Map</option>
                      <option value="flashcards">Flashcards</option>
                      <option value="pyq">PYQ</option>
                      <option value="revision">Revision</option>
                    </select>
                    <select
                      aria-label="Time of day slot"
                      value={newSlot}
                      onChange={(e) => setNewSlot(e.target.value as PlannerTaskSlot | "")}
                      className="min-h-[36px] rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-2 text-xs text-[#F4F5F7]"
                    >
                      <option value="">Anytime</option>
                      <option value="morning">Morning</option>
                      <option value="evening">Evening</option>
                    </select>
                    <input
                      type="number"
                      min={10}
                      max={240}
                      aria-label="Duration minutes"
                      value={newDuration}
                      onChange={(e) => setNewDuration(Math.max(10, Number(e.target.value) || 30))}
                      className="min-h-[36px] rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-2 font-mono-data text-xs text-[#F4F5F7]"
                    />
                  </div>

                  {conflictError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-2 text-xs font-medium text-[#FDA4AF]"
                    >
                      {conflictError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Add to {formatShortWeekdayDate(activeDay.date)}
                  </button>
                </form>
              </>
            ) : (
              <p className="text-sm text-[#9BA1B0]">Select a day from the calendar.</p>
            )}
          </aside>
        </div>
      ) : (
        /* 71-Chapter Syllabus Mastery Tracker */
        <div className="cc-card rounded-2xl p-4">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {filteredChapters.map((ch) => {
              const cfg = SUBJECT_MAP[ch.subjectId];
              const done = masteredChapterIds.includes(ch.chapterId);
              return (
                <button
                  key={ch.chapterId}
                  type="button"
                  onClick={() => onToggleChapterMastered(ch.chapterId)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    done
                      ? "border-[#10B981]/35 bg-[#10B981]/10"
                      : "border-white/[0.08] bg-[#191C27] hover:border-[#D4AF37]/40"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#9BA1B0]" />
                  )}
                  <div className="min-w-0">
                    <p className="font-mono-data text-[10px] font-semibold" style={{ color: cfg.accentHex }}>
                      {cfg.shortName} ({cfg.code}) · Ch. {ch.chapterNumber}
                    </p>
                    <p
                      className={`mt-0.5 text-sm font-semibold ${
                        done ? "text-[#10B981]" : "text-[#F4F5F7]"
                      }`}
                    >
                      {ch.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#9BA1B0]">
                      {ch.topicCount} topics · {ch.bookLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
