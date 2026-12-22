import React from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Moon,
  ShieldCheck,
  Sun,
  Timer,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type AchievementUnlockLog,
  type BoardsSubjectId,
  type CommandChapter,
  type CommandProgressStats,
  type CommandTabId,
  type FocusSessionLog,
  type PlannerDay,
  type PlannerTask,
  type PyqAttempt,
  type PyqQuestion,
} from "../../types/command";
import {
  computeAllExamCountdowns,
  formatClockTimer,
  formatDisplayDate,
  formatShortWeekdayDate,
  getTodayIstIso,
} from "../../utils/commandDates";
import {
  ACHIEVEMENT_DEFS,
  computeLevelFromXp,
  computeStudyStreakDays,
} from "../../utils/commandXp";
import {
  buildDayWisePyqSchedule,
  getAttachedPyqsForTask,
  getDayWisePaperForDate,
  getPaperCompletionStats,
} from "../../utils/dayWisePyqPaper";

interface OverviewViewProps {
  xp: number;
  masteredChapterIds: string[];
  watchedTopicIds: string[];
  totalTopics: number;
  dueCardsCount: number;
  pyqQuestions: PyqQuestion[];
  chapters: CommandChapter[];
  pyqAttempts: PyqAttempt[];
  plannerDays: PlannerDay[];
  focusSessions: FocusSessionLog[];
  dailyGoalMinutes: number;
  bundledAudioCount: number;
  vaultPdfsCount: number;
  unlockHistory: AchievementUnlockLog[];
  progressStats: CommandProgressStats;
  timerSecondsLeft: number;
  timerRunning: boolean;
  onNavigate: (tab: CommandTabId) => void;
  onTogglePlannerTask: (date: string, taskId: string) => void;
  onJumpToSubjectExplainer: (subjectId: BoardsSubjectId) => void;
  onOpenPyqTask: (task: PlannerTask) => void;
  onOpenDayPaper: (date: string) => void;
  onOpenTimerModal: () => void;
  onQuickToggleTimer: () => void;
  onShowOpening?: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  xp,
  masteredChapterIds,
  watchedTopicIds,
  totalTopics,
  dueCardsCount,
  pyqQuestions,
  chapters,
  pyqAttempts,
  plannerDays,
  focusSessions,
  dailyGoalMinutes,
  bundledAudioCount,
  vaultPdfsCount,
  unlockHistory,
  progressStats,
  timerSecondsLeft,
  timerRunning,
  onNavigate,
  onTogglePlannerTask,
  onJumpToSubjectExplainer,
  onOpenPyqTask,
  onOpenDayPaper,
  onOpenTimerModal,
  onQuickToggleTimer,
  onShowOpening,
}) => {
  const todayIso = getTodayIstIso();
  const countdowns = computeAllExamCountdowns(todayIso);
  const levelInfo = computeLevelFromXp(xp);
  const streakDays = computeStudyStreakDays(focusSessions, todayIso);

  const dayPaperSchedule = React.useMemo(
    () => buildDayWisePyqSchedule(pyqQuestions),
    [pyqQuestions]
  );
  const solvedPyqIds = React.useMemo(
    () => new Set(pyqAttempts.map((a) => a.questionId)),
    [pyqAttempts]
  );

  const todayMinutes = focusSessions
    .filter((s) => s.dateIso === todayIso)
    .reduce((sum, s) => sum + s.minutes, 0);
  const goalPct = Math.min(100, Math.round((todayMinutes / Math.max(1, dailyGoalMinutes)) * 100));

  const correctPyq = pyqAttempts.filter((a) => a.isCorrect).length;
  const pyqAccuracy = pyqAttempts.length > 0 ? Math.round((correctPyq / pyqAttempts.length) * 100) : null;

  const nextDay =
    plannerDays.find((d) => d.date >= todayIso && d.tasks.some((t) => !t.completed)) ??
    plannerDays.find((d) => d.tasks.some((t) => !t.completed)) ??
    plannerDays[0];

  const nextDayPaper = nextDay ? getDayWisePaperForDate(dayPaperSchedule, nextDay.date) : undefined;
  const nextDayPaperStats = nextDayPaper
    ? getPaperCompletionStats(nextDayPaper, solvedPyqIds)
    : undefined;

  const subjectMasteryRows = SUBJECT_CONFIGS.map((cfg) => {
    const prefix = `${cfg.id}-`;
    const mastered = masteredChapterIds.filter((id) => {
      if (cfg.id === "history") return id.startsWith("history-") || id.startsWith("hist-");
      if (cfg.id === "polsci") return id.startsWith("pol") || id.startsWith("ps-");
      if (cfg.id === "geography") return id.startsWith("geo");
      if (cfg.id === "english") return id.startsWith("eng");
      if (cfg.id === "pe") return id.startsWith("pe-") || id.startsWith("phys");
      return id.startsWith(prefix);
    }).length;
    const clamped = Math.min(cfg.totalChapters, mastered);
    const pct = Math.round((clamped / Math.max(1, cfg.totalChapters)) * 100);
    return { cfg, mastered: clamped, pct };
  });

  // Sort weakest/soonest board first
  const priorityFocus = [...subjectMasteryRows]
    .sort((a, b) => a.pct - b.pct || a.cfg.boardDate.localeCompare(b.cfg.boardDate))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Hero Banner Strip */}
      <section className="cc-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-medium text-[#D4AF37]">
                CBSE Class 12 Humanities &amp; Physical Education · 2027 Boards Command Center
              </p>
              {onShowOpening && (
                <button
                  type="button"
                  onClick={onShowOpening}
                  className="text-xs font-medium text-[#9BA1B0] underline decoration-white/20 underline-offset-4 hover:text-[#D4AF37] cursor-pointer whitespace-nowrap"
                >
                  Opening Page
                </button>
              )}
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#F4F5F7] sm:text-3xl">
              Cuz MOM Said
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#9BA1B0]">
              All 71 NCERT chapters, zero-conflict Jan 1 – Mar 27, 2027 calendar, animated 2D explainers, mind maps, SM-2 flashcards, 330 PYQ papers, and offline IndexedDB PDF vault.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
            {/* Level / XP Card */}
            <div className="cc-card-elevated flex min-w-[215px] flex-col justify-between rounded-xl p-4">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-[#9BA1B0]">Scholar Rank</p>
                  <p className="text-sm font-bold text-[#F4F5F7]">
                    Level {levelInfo.level} · {levelInfo.title}
                  </p>
                </div>
                <span className="font-mono-data text-sm font-bold text-[#D4AF37]">
                  {levelInfo.xp} XP
                </span>
              </div>
              <div className="mt-3">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A0B0F]">
                  <div
                    className="h-full rounded-full bg-[#D4AF37] transition-all duration-300"
                    style={{ width: `${levelInfo.progressPercent}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono-data text-[10px] text-[#9BA1B0]">
                  <span>{levelInfo.progressPercent}% to Lvl {levelInfo.level + 1}</span>
                  <span>{levelInfo.nextLevelTarget} XP</span>
                </div>
              </div>
            </div>

            {/* Inline Quick Focus Timer Box */}
            <div className="cc-card-elevated flex min-w-[205px] flex-col justify-between rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9BA1B0]">
                  <Timer className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Daily Focus
                </span>
                <span className="inline-flex items-center gap-1 font-mono-data text-[11px] text-[#F59E0B]">
                  <Flame className="h-3.5 w-3.5" />
                  {streakDays}d
                </span>
              </div>
              <div className="my-2 flex items-baseline justify-between">
                <span className="font-mono-data text-2xl font-bold text-[#F4F5F7]">
                  {formatClockTimer(timerSecondsLeft)}
                </span>
                <span className="font-mono-data text-[11px] text-[#9BA1B0]">
                  {todayMinutes}/{dailyGoalMinutes}m
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onQuickToggleTimer}
                  className="min-h-[32px] flex-1 rounded-lg bg-[#D4AF37] px-2.5 py-1 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
                >
                  {timerRunning ? "Pause" : "Start"}
                </button>
                <button
                  type="button"
                  onClick={onOpenTimerModal}
                  className="min-h-[32px] rounded-lg border border-white/[0.1] bg-[#12141C] px-2.5 py-1 text-xs font-medium text-[#F4F5F7] hover:bg-[#212533] cursor-pointer"
                >
                  Presets
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Live 2027 Exam Countdown Cards */}
      <section aria-labelledby="countdowns-heading" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="countdowns-heading" className="text-base font-bold text-[#F4F5F7]">
            2027 Board Exam Countdowns
          </h2>
          <span className="font-mono-data text-xs text-[#9BA1B0]">
            Today (IST): {formatDisplayDate(todayIso)} · 10:30 AM – 1:30 PM IST
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {countdowns.map((item) => {
            const mastery = subjectMasteryRows.find((r) => r.cfg.id === item.subjectId);
            const pct = mastery?.pct ?? 0;
            const urgent = item.daysToBoard <= 65;
            return (
              <button
                key={item.subjectId}
                type="button"
                onClick={() => onJumpToSubjectExplainer(item.subjectId)}
                className="cc-card group flex flex-col justify-between rounded-xl p-4 text-left transition-colors hover:border-[#D4AF37]/45 hover:bg-[#191C27] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-data text-[11px]">
                    <span className="font-semibold" style={{ color: item.accentHex }}>
                      Code {item.code}
                    </span>
                    <span className="text-[#9BA1B0]">
                      {mastery?.mastered ?? 0}/{item.totalChapters} {item.unitLabel}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#F4F5F7] group-hover:text-[#D4AF37]">
                    {item.name}
                  </h3>
                </div>

                <div className="mt-3">
                  <p className={`font-mono-data text-2xl font-extrabold ${urgent ? "text-[#F59E0B]" : "text-[#F4F5F7]"}`}>
                    {Math.max(0, item.daysToBoard)}d
                  </p>
                  <p className="mt-0.5 font-mono-data text-[11px] text-[#9BA1B0]">
                    Board: {formatDisplayDate(item.boardDate)}
                  </p>
                  <p className="font-mono-data text-[11px] text-[#9BA1B0]">
                    Pre-Board 2: {formatDisplayDate(item.preBoard2Date)} ({Math.max(0, item.daysToPreBoard2)}d)
                  </p>
                </div>

                <div className="mt-3">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#0A0B0F]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: item.accentHex }}
                    />
                  </div>
                  <p className="mt-1 font-mono-data text-[10px] text-[#9BA1B0]">
                    {pct}% mastered
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4-Metric Strip */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="cc-card rounded-xl p-4">
          <p className="text-xs font-medium text-[#9BA1B0]">Syllabus Mastery</p>
          <p className="mt-1 font-mono-data text-2xl font-bold text-[#F4F5F7]">
            {masteredChapterIds.length}/71
          </p>
          <p className="mt-0.5 text-[11px] text-[#10B981]">Chapters marked complete</p>
        </div>
        <div className="cc-card rounded-xl p-4">
          <p className="text-xs font-medium text-[#9BA1B0]">Explainers &amp; Vault</p>
          <p className="mt-1 font-mono-data text-2xl font-bold text-[#F4F5F7]">
            {watchedTopicIds.length}/{totalTopics}
          </p>
          <p className="mt-0.5 font-mono-data text-[11px] text-[#9BA1B0]">
            {bundledAudioCount} Kore · {vaultPdfsCount} PDFs offline
          </p>
        </div>
        <div className="cc-card rounded-xl p-4">
          <p className="text-xs font-medium text-[#9BA1B0]">Flashcards Due</p>
          <p className="mt-1 font-mono-data text-2xl font-bold text-[#F59E0B]">{dueCardsCount}</p>
          <p className="mt-0.5 text-[11px] text-[#9BA1B0]">SM-2 active recall queue</p>
        </div>
        <div className="cc-card rounded-xl p-4">
          <p className="text-xs font-medium text-[#9BA1B0]">PYQ Accuracy</p>
          <p className="mt-1 font-mono-data text-2xl font-bold text-[#F4F5F7]">
            {pyqAccuracy === null ? "—" : `${pyqAccuracy}%`}
          </p>
          <p className="mt-0.5 font-mono-data text-[11px] text-[#9BA1B0]">
            {pyqAttempts.length} questions solved
          </p>
        </div>
      </section>

      {/* Main Split: Next Scheduled Day + Subject Mastery Chart / Priority Focus */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Next Scheduled Day */}
        <section className="cc-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
              <div>
                <h2 className="text-base font-bold text-[#F4F5F7]">
                  Next Scheduled Day · {nextDay ? formatShortWeekdayDate(nextDay.date) : "—"}
                </h2>
                <p className="text-xs text-[#9BA1B0]">{nextDay?.phase ?? "2027 Calendar"}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
                <ShieldCheck className="h-4 w-4" />
                0 Hist + Pol Sci Conflicts
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {nextDay?.tasks.map((task) => {
                const cfg = SUBJECT_MAP[task.subjectId];
                const isMorning = task.slot === "morning";
                const isEvening = task.slot === "evening";
                const attachedQs =
                  task.kind === "pyq"
                    ? getAttachedPyqsForTask(task, pyqQuestions, chapters)
                    : [];
                const attachedSolved = attachedQs.filter((q) => solvedPyqIds.has(q.id)).length;
                return (
                  <li key={task.id}>
                    <div
                      className={`flex w-full items-center gap-2 rounded-xl border p-3 transition-colors ${
                        task.completed
                          ? "border-[#10B981]/30 bg-[#10B981]/10"
                          : "border-white/[0.08] bg-[#191C27] hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onTogglePlannerTask(nextDay.date, task.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10B981]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[#9BA1B0]" />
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
                          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#9BA1B0]">
                            <span style={{ color: cfg.accentHex }}>{cfg.name} ({cfg.code})</span>
                            <span aria-hidden="true">·</span>
                            <span className="capitalize">{task.kind === "pyq" ? "PYQ" : task.kind}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-data">{task.durationMinutes}m</span>
                            {attachedQs.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-data text-[#D4AF37]">
                                  {attachedSolved}/{attachedQs.length} attached
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      </button>
                      {task.kind === "pyq" && (
                        <button
                          type="button"
                          onClick={() => onOpenPyqTask(task)}
                          className="shrink-0 min-h-[32px] rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 text-[11px] font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer whitespace-nowrap"
                        >
                          Practice ({attachedQs.length})
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            {nextDay && nextDayPaper && nextDayPaperStats && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#D4AF37]/25 bg-[#12141C] px-3.5 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono-data text-[10px] font-bold uppercase tracking-wide text-[#D4AF37]">
                    Attached Day {nextDayPaper.dayNumber} Paper · {nextDayPaperStats.solved}/{nextDayPaperStats.total} Solved
                  </p>
                  <p className="truncate text-xs font-semibold text-[#F4F5F7]">
                    {nextDayPaper.paperTitle} ({nextDayPaper.totalMarks} Marks)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDayPaper(nextDay.date)}
                  className="shrink-0 min-h-[32px] rounded-lg bg-[#D4AF37] px-3 text-[11px] font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
                >
                  Open Paper
                </button>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
            <p className="text-xs text-[#9BA1B0]">
              Strict rule: History (027) and Political Science (028) alternate on separate days.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("planner")}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/20 cursor-pointer whitespace-nowrap"
            >
              Open Full Calendar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* Subject Mastery Chart + Priority Focus */}
        <section className="cc-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h2 className="text-base font-bold text-[#F4F5F7]">Subject Mastery Progress</h2>
              <span className="font-mono-data text-xs text-[#D4AF37]">Goal: {goalPct}% daily</span>
            </div>

            <div className="mt-4 space-y-3">
              {subjectMasteryRows.map(({ cfg, mastered, pct }) => (
                <div key={cfg.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#F4F5F7]">
                      {cfg.name}{" "}
                      <span className="font-mono-data text-[#9BA1B0]">({cfg.code})</span>
                    </span>
                    <span className="font-mono-data text-[#9BA1B0]">
                      {mastered}/{cfg.totalChapters} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#0A0B0F]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: cfg.accentHex }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-white/[0.08] pt-3.5">
            <p className="mb-2 text-xs font-semibold text-[#9BA1B0]">Priority Revision Focus</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {priorityFocus.map(({ cfg }) => (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => onJumpToSubjectExplainer(cfg.id)}
                  className="flex min-h-[42px] items-center justify-between rounded-lg border border-white/[0.08] bg-[#191C27] px-3 py-2 text-left text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/45 cursor-pointer"
                >
                  <span className="truncate">{cfg.shortName}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Achievements Snapshot Row */}
      <section className="cc-card rounded-2xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-[#F4F5F7]">Milestones &amp; Achievements</h2>
          </div>
          <span className="font-mono-data text-xs text-[#9BA1B0]">
            {unlockHistory.length} unlocked · {focusSessions.length} focus sessions logged
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENT_DEFS.slice(0, 4).map((def) => {
            const val = progressStats[def.statKey];
            const nextTier = def.tiers.find((t) => val < t.threshold) ?? def.tiers[def.tiers.length - 1];
            const pct = Math.min(100, Math.round((val / nextTier.threshold) * 100));
            return (
              <div
                key={def.id}
                className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#F4F5F7]">{def.title}</span>
                  <span className="font-mono-data text-[10px] text-[#D4AF37]">{nextTier.tier}</span>
                </div>
                <p className="mt-1 text-[11px] text-[#9BA1B0]">{def.description}</p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0A0B0F]">
                  <div
                    className="h-full rounded-full bg-[#D4AF37] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-1 flex items-center justify-between font-mono-data text-[10px] text-[#9BA1B0]">
                  <span>{val}/{nextTier.threshold}</span>
                  <span className="inline-flex items-center gap-0.5 text-[#D4AF37]">
                    <Clock className="h-3 w-3" />+{nextTier.xpBonus} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
