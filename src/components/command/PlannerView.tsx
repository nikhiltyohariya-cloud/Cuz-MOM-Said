import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Circle,
  Plus,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type CommandChapter,
  type PlannerDay,
  type PlannerTask,
  type PlannerTaskKind,
} from "../../types/command";
import { formatShortWeekdayDate } from "../../utils/commandDates";
import {
  canAssignSubjectOnDay,
  validatePlannerNoConflict,
} from "../../utils/commandPlanner";

interface PlannerViewProps {
  plannerDays: PlannerDay[];
  chapters: CommandChapter[];
  masteredChapterIds: string[];
  onToggleTask: (date: string, taskId: string) => void;
  onAddTask: (date: string, task: Omit<PlannerTask, "id" | "completed">) => void;
  onRegeneratePlan: () => void;
  onToggleChapterMastered: (chapterId: string) => void;
}

const MONTHS = [
  { id: "2027-01", label: "January 2027" },
  { id: "2027-02", label: "February 2027" },
  { id: "2027-03", label: "March 2027" },
];

export const PlannerView: React.FC<PlannerViewProps> = ({
  plannerDays,
  chapters,
  masteredChapterIds,
  onToggleTask,
  onAddTask,
  onRegeneratePlan,
  onToggleChapterMastered,
}) => {
  const [subView, setSubView] = useState<"calendar" | "syllabus">("calendar");
  const [monthFilter, setMonthFilter] = useState("2027-01");
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [selectedDate, setSelectedDate] = useState<string>(plannerDays[0]?.date ?? "2027-01-01");

  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState<BoardsSubjectId>("geography");
  const [newKind, setNewKind] = useState<PlannerTaskKind>("revision");
  const [newDuration, setNewDuration] = useState(45);
  const [conflictError, setConflictError] = useState<string | null>(null);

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
      durationMinutes: newDuration,
    });
    setNewTitle("");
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
            86-day board schedule (Jan 1 – Mar 27, 2027) with all 71 NCERT chapters.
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
                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => {
                      setSelectedDate(day.date);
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
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {day.tasks.map((t) => (
                        <span
                          key={t.id}
                          className="h-1.5 w-6 rounded-full"
                          style={{
                            backgroundColor: SUBJECT_MAP[t.subjectId].accentHex,
                            opacity: t.completed ? 1 : 0.45,
                          }}
                          title={`${SUBJECT_MAP[t.subjectId].name}: ${t.title}`}
                        />
                      ))}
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
                      return (
                        <li key={task.id}>
                          <button
                            type="button"
                            onClick={() => onToggleTask(activeDay.date, task.id)}
                            className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                              task.completed
                                ? "border-[#10B981]/30 bg-[#10B981]/10"
                                : "border-white/[0.08] bg-[#191C27] hover:border-white/[0.2]"
                            }`}
                          >
                            {task.completed ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                            ) : (
                              <Circle className="h-4 w-4 shrink-0 text-[#9BA1B0]" />
                            )}
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-sm font-semibold ${
                                  task.completed ? "text-[#10B981] line-through" : "text-[#F4F5F7]"
                                }`}
                              >
                                {task.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#9BA1B0]">
                                <span style={{ color: cfg.accentHex }}>
                                  {cfg.name} ({cfg.code})
                                </span>{" "}
                                · <span className="capitalize">{task.kind}</span> ·{" "}
                                <span className="font-mono-data">{task.durationMinutes}m</span>
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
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
                  <div className="grid grid-cols-3 gap-2">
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
