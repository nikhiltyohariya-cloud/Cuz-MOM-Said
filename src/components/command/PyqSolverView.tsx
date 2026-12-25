import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  FileText,
  FolderUp,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  BUILTIN_PYQ_BANK,
  computePyqAnalytics,
  findAttachedPdfForSlot,
  getDefaultMaxMarks,
  HISTORY_ARCHIVE_FILENAMES,
  matchPdfFilenameToSlots,
  PYQ_PHASES,
  PYQ_START_DATE_ISO,
  type DailyPyqDayGroup,
  type DailyPyqSlot,
  type PyqPhaseId,
} from "../../data/pyqScheduleData";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type DailyPyqPdfRecord,
  type DailyPyqScoreLog,
  type DailyPyqTargetMode,
} from "../../types/command";
import { formatClockTimer, formatDisplayDate } from "../../utils/commandDates";
import { base64ToBlobUrl, fileToBase64, formatBytes } from "../../utils/commandVaultDb";

interface PyqSolverViewProps {
  scheduleDays: DailyPyqDayGroup[];
  scoreLogs: DailyPyqScoreLog[];
  attachedPdfs: DailyPyqPdfRecord[];
  targetPercent: number;
  onUpdateTargetPercent: (next: number) => void;
  onSaveScoreLog: (log: DailyPyqScoreLog) => void;
  onAttachPdf: (record: DailyPyqPdfRecord) => Promise<void>;
  onBulkAttachPdfs: (records: DailyPyqPdfRecord[]) => Promise<void>;
  onDeletePdf: (slotKey: string) => Promise<void>;
  onLogTimerSession: (minutes: number, subjectId: BoardsSubjectId) => void;
}

export const PyqSolverView: React.FC<PyqSolverViewProps> = ({
  scheduleDays,
  scoreLogs,
  attachedPdfs,
  targetPercent,
  onUpdateTargetPercent,
  onSaveScoreLog,
  onAttachPdf,
  onBulkAttachPdfs,
  onDeletePdf,
  onLogTimerSession,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<PyqPhaseId | "all">("all");
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [selectedDate, setSelectedDate] = useState<string>(
    scheduleDays[0]?.date ?? PYQ_START_DATE_ISO
  );
  const [viewMode, setViewMode] = useState<"day" | "all-days">("day");
  const [chartExpanded, setChartExpanded] = useState<boolean>(false);
  const [extraSetsOpen, setExtraSetsOpen] = useState<boolean>(false);

  // Solver split-screen modal state
  const [activeSlot, setActiveSlot] = useState<DailyPyqSlot | null>(null);
  const [solverMode, setSolverMode] = useState<DailyPyqTargetMode>("2-pyq-drill");
  const [solverDurationMinutes, setSolverDurationMinutes] = useState<number>(60);
  const [solverSecondsLeft, setSolverSecondsLeft] = useState<number>(3600);
  const [solverRunning, setSolverRunning] = useState<boolean>(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<number, boolean>>({});

  // PDF Blob URL for active slot
  const [activePdfUrl, setActivePdfUrl] = useState<string | null>(null);

  // Quick Log / Self-Evaluation Form state
  const [quickLogOpen, setQuickLogOpen] = useState<boolean>(false);
  const [formSubject, setFormSubject] = useState<BoardsSubjectId>("history");
  const [formDate, setFormDate] = useState<string>(PYQ_START_DATE_ISO);
  const [formPaperCode, setFormPaperCode] = useState<string>("61-1-1 (027)");
  const [formMarksObtained, setFormMarksObtained] = useState<string>("72");
  const [formMaxMarks, setFormMaxMarks] = useState<string>("80");
  const [formTimeTaken, setFormTimeTaken] = useState<string>("60");
  const [formWeakChapters, setFormWeakChapters] = useState<string>("");
  const [formMistakesNote, setFormMistakesNote] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);

  // File input refs
  const singleFileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingAttachSlotRef = useRef<DailyPyqSlot | null>(null);
  const bulkFileInputRef = useRef<HTMLInputElement | null>(null);

  const totalScheduleSlots = useMemo(
    () => scheduleDays.reduce((sum, d) => sum + d.slots.length, 0),
    [scheduleDays]
  );

  const analytics = useMemo(
    () => computePyqAnalytics(scoreLogs, totalScheduleSlots, targetPercent, subjectFilter),
    [scoreLogs, totalScheduleSlots, targetPercent, subjectFilter]
  );

  const visibleDays = useMemo(() => {
    return scheduleDays.filter((d) => phaseFilter === "all" || d.phaseId === phaseFilter);
  }, [scheduleDays, phaseFilter]);

  useEffect(() => {
    if (visibleDays.length === 0) return;
    if (!visibleDays.some((d) => d.date === selectedDate)) {
      setSelectedDate(visibleDays[0].date);
    }
  }, [visibleDays, selectedDate]);

  const activeDay = useMemo(
    () => visibleDays.find((d) => d.date === selectedDate) ?? visibleDays[0] ?? scheduleDays[0],
    [visibleDays, selectedDate, scheduleDays]
  );

  const activeDayIdx = activeDay ? visibleDays.findIndex((d) => d.date === activeDay.date) : -1;

  // Build Blob URL when solving a slot with an attached PDF
  const activeSlotPdf = useMemo(
    () => (activeSlot ? findAttachedPdfForSlot(activeSlot, attachedPdfs) : undefined),
    [activeSlot, attachedPdfs]
  );

  useEffect(() => {
    if (!activeSlotPdf) {
      setActivePdfUrl(null);
      return;
    }
    const url = base64ToBlobUrl(activeSlotPdf.dataBase64, activeSlotPdf.mimeType || "application/pdf");
    setActivePdfUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [activeSlotPdf]);

  // Countdown tick inside Split-Screen Solver
  useEffect(() => {
    if (!solverRunning || !activeSlot) return;
    const id = window.setInterval(() => {
      setSolverSecondsLeft((prev) => {
        if (prev <= 1) {
          setSolverRunning(false);
          onLogTimerSession(solverDurationMinutes, activeSlot.subjectId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [solverRunning, activeSlot, solverDurationMinutes, onLogTimerSession]);

  const openSolverForSlot = (slot: DailyPyqSlot) => {
    setActiveSlot(slot);
    setSolverMode(slot.defaultTargetMode);
    setSolverDurationMinutes(slot.durationMinutes);
    setSolverSecondsLeft(slot.durationMinutes * 60);
    setSolverRunning(false);
    setRevealedKeys({});
    // Pre-fill self-evaluation form fields
    setFormSubject(slot.subjectId);
    setFormDate(slot.date);
    setFormPaperCode(slot.paperCode);
    setFormMaxMarks(String(slot.defaultMaxMarks));
    setFormMarksObtained("");
    setFormTimeTaken(String(slot.durationMinutes));
    setFormWeakChapters("");
    setFormMistakesNote("");
    setFormError(null);
  };

  const openQuickLog = () => {
    const fallbackSubject = subjectFilter === "all" ? "history" : subjectFilter;
    setFormSubject(fallbackSubject);
    setFormDate(activeDay?.date ?? PYQ_START_DATE_ISO);
    setFormPaperCode(
      activeDay?.slots.find((s) => s.subjectId === fallbackSubject)?.paperCode ??
        `${SUBJECT_MAP[fallbackSubject].code} Set 1`
    );
    setFormMaxMarks(String(getDefaultMaxMarks(fallbackSubject)));
    setFormMarksObtained("");
    setFormTimeTaken("60");
    setFormWeakChapters("");
    setFormMistakesNote("");
    setFormError(null);
    setQuickLogOpen(true);
  };

  const handleChangeSubjectInForm = (nextSub: BoardsSubjectId) => {
    setFormSubject(nextSub);
    setFormMaxMarks(String(getDefaultMaxMarks(nextSub)));
    const daySlot = activeDay?.slots.find((s) => s.subjectId === nextSub);
    if (daySlot) {
      setFormPaperCode(daySlot.paperCode);
    }
  };

  const handleSubmitScoreForm = (e: React.FormEvent, fromSolver: boolean) => {
    e.preventDefault();
    const obtained = Number(formMarksObtained);
    const max = Number(formMaxMarks);
    const mins = Number(formTimeTaken);

    if (!Number.isFinite(obtained) || !Number.isFinite(max) || max <= 0 || obtained < 0 || obtained > max) {
      setFormError(`Enter valid marks between 0 and ${Number.isFinite(max) && max > 0 ? max : 80}.`);
      return;
    }
    if (!Number.isFinite(mins) || mins < 1) {
      setFormError("Enter valid time taken in minutes (minimum 1 minute).");
      return;
    }

    const pct = Math.round((obtained / max) * 1000) / 10;
    const newLog: DailyPyqScoreLog = {
      id: `pyq-log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      slotDate: activeSlot?.date ?? formDate,
      subjectId: activeSlot?.subjectId ?? formSubject,
      paperCode: formPaperCode.trim() || "CBSE PYQ Set",
      filename: activeSlotPdf?.fileName ?? activeSlot?.expectedFilename,
      marksObtained: obtained,
      maxMarks: max,
      percentage: pct,
      timeTakenMinutes: Math.round(mins),
      targetMode: fromSolver ? solverMode : "2-pyq-drill",
      weakChapters: formWeakChapters
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      mistakesNote: formMistakesNote.trim(),
      loggedAt: new Date().toISOString(),
    };

    onSaveScoreLog(newLog);
    setFormError(null);
    if (fromSolver) {
      setSolverRunning(false);
      setActiveSlot(null);
    } else {
      setQuickLogOpen(false);
    }
  };

  const handleTriggerAttachPdf = (slot: DailyPyqSlot) => {
    pendingAttachSlotRef.current = slot;
    singleFileInputRef.current?.click();
  };

  const handleSingleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const slot = pendingAttachSlotRef.current;
    e.target.value = "";
    if (!file || !slot) return;
    const base64 = await fileToBase64(file);
    await onAttachPdf({
      slotKey: slot.slotKey,
      date: slot.date,
      setNumber: 1,
      subjectId: slot.subjectId,
      fileName: file.name,
      sizeBytes: file.size,
      mimeType: file.type || "application/pdf",
      dataBase64: base64,
      addedAt: new Date().toISOString(),
    });
  };

  const handleBulkFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []).filter((f) =>
      f.name.toLowerCase().endsWith(".pdf")
    );
    e.target.value = "";
    if (fileList.length === 0) return;

    const usedKeys = new Set(attachedPdfs.map((p) => p.slotKey));
    const records: DailyPyqPdfRecord[] = [];
    for (const file of fileList) {
      const matched = matchPdfFilenameToSlots(file.name, scheduleDays, usedKeys);
      if (!matched) continue;
      usedKeys.add(matched.slotKey);
      const base64 = await fileToBase64(file);
      records.push({
        slotKey: matched.slotKey,
        date: matched.date,
        setNumber: 1,
        subjectId: matched.subjectId,
        fileName: file.name,
        sizeBytes: file.size,
        mimeType: file.type || "application/pdf",
        dataBase64: base64,
        addedAt: new Date().toISOString(),
      });
    }
    if (records.length > 0) {
      await onBulkAttachPdfs(records);
    }
  };

  const scoreBySlotKey = useMemo(() => {
    const map = new Map<string, DailyPyqScoreLog>();
    for (const log of scoreLogs) {
      if (log.slotDate) {
        map.set(`${log.slotDate}::${log.subjectId}`, log);
      }
    }
    return map;
  }, [scoreLogs]);

  const filterSlotsForDay = (slots: DailyPyqSlot[]) =>
    subjectFilter === "all" ? slots : slots.filter((s) => s.subjectId === subjectFilter);

  const avgColorClass =
    analytics.overallAveragePercent === null
      ? "text-[#F4F5F7]"
      : analytics.overallAveragePercent >= 85
        ? "text-[#10B981]"
        : analytics.overallAveragePercent >= 70
          ? "text-[#D4AF37]"
          : "text-[#EF4444]";

  const avgStatusLabel =
    analytics.overallAveragePercent === null
      ? "No papers logged yet"
      : analytics.overallAveragePercent >= 85
        ? "On Track (85%+)"
        : analytics.overallAveragePercent >= 70
          ? "Building Momentum (70–84%)"
          : "Needs Focused Revision (<70%)";

  const attachedCount = attachedPdfs.length;
  const totalDayPlannedMinutes = activeDay
    ? activeDay.slots.reduce((sum, s) => sum + s.durationMinutes, 0)
    : 330;

  return (
    <div className="space-y-4">
      {/* Hidden File Inputs for Single & Bulk PDF Attachment */}
      <input
        ref={singleFileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={handleSingleFileSelected}
      />
      <input
        ref={bulkFileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={handleBulkFilesSelected}
      />

      {/* Top Score Tracker Dashboard */}
      <section className="cc-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#D4AF37]">
              Daily 5-Subject PYQ Sprint · Starting Dec 25, 2026
            </p>
            <h1 className="mt-0.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
              Daily PYQ Paper Solver &amp; Score Tracker
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-[#9BA1B0]">
              Solve 1 timed PYQ set for every subject each day—timings adjust automatically during the Jan 5–13 Pre-Board 2 window.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => bulkFileInputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#191C27] px-3.5 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer whitespace-nowrap"
            >
              <FolderUp className="h-4 w-4 text-[#38BDF8] shrink-0" />
              <span>Auto-Match PDFs ({attachedCount} Attached)</span>
            </button>

            <button
              type="button"
              onClick={openQuickLog}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#D4AF37] px-4 py-1.5 text-xs font-extrabold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>Quick Log Score</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3.5">
            <p className="text-xs font-medium text-[#9BA1B0]">Overall Average</p>
            <p className={`mt-1 font-mono-data text-2xl font-extrabold tabular-nums ${avgColorClass}`}>
              {analytics.overallAveragePercent !== null ? `${analytics.overallAveragePercent}%` : "—"}
            </p>
            <p className="mt-1 text-xs text-[#9BA1B0]">{avgStatusLabel}</p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3.5">
            <p className="text-xs font-medium text-[#9BA1B0]">PYQ Sets Solved</p>
            <p className="mt-1 font-mono-data text-2xl font-extrabold tabular-nums text-[#F4F5F7]">
              {analytics.solvedCount}{" "}
              <span className="text-sm font-normal text-[#9BA1B0]">/ {analytics.totalSlots}</span>
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-[#10B981] transition-all"
                style={{
                  width: `${Math.min(100, Math.round((analytics.solvedCount / Math.max(1, analytics.totalSlots)) * 100))}%`,
                }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3.5">
            <p className="text-xs font-medium text-[#9BA1B0]">Highest Score</p>
            {analytics.highestScoreLog ? (
              <>
                <p className="mt-1 font-mono-data text-2xl font-extrabold tabular-nums text-[#38BDF8]">
                  {analytics.highestScoreLog.marksObtained}/{analytics.highestScoreLog.maxMarks}
                </p>
                <p className="mt-1 text-xs text-[#9BA1B0] truncate">
                  {SUBJECT_MAP[analytics.highestScoreLog.subjectId].shortName} ·{" "}
                  {analytics.highestScoreLog.paperCode} ({analytics.highestScoreLog.percentage}%)
                </p>
              </>
            ) : (
              <>
                <p className="mt-1 font-mono-data text-2xl font-extrabold text-[#9BA1B0]">—</p>
                <p className="mt-1 text-xs text-[#9BA1B0]">Log a score to track peak</p>
              </>
            )}
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="pyq-target-pct" className="text-xs font-medium text-[#9BA1B0]">
                Board Target %
              </label>
              <input
                id="pyq-target-pct"
                type="number"
                min={50}
                max={100}
                value={targetPercent}
                onChange={(e) => {
                  const val = Math.max(50, Math.min(100, Number(e.target.value) || 95));
                  onUpdateTargetPercent(val);
                }}
                className="w-16 rounded border border-white/[0.15] bg-[#0A0B0F] px-2 py-0.5 text-right font-mono-data text-xs font-bold text-[#D4AF37] tabular-nums focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <p className="mt-1 font-mono-data text-2xl font-extrabold tabular-nums text-[#F4F5F7]">
              {analytics.targetGapPercent === null
                ? `${targetPercent}% Goal`
                : analytics.targetGapPercent >= 0
                  ? `+${analytics.targetGapPercent}%`
                  : `${analytics.targetGapPercent}%`}
            </p>
            <p className="mt-1 text-xs text-[#9BA1B0]">
              {analytics.targetGapPercent === null
                ? "Target benchmark line"
                : analytics.targetGapPercent >= 0
                  ? "Ahead of board target"
                  : "Gap to board target"}
            </p>
          </div>
        </div>

        {/* Subject-Wise Performance & Filter Bar */}
        <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter PYQs by subject"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subjectFilter === "all"}
              onClick={() => setSubjectFilter("all")}
              className={`min-h-[34px] shrink-0 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                subjectFilter === "all"
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0B0F]"
                  : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              All 5 Subjects ({scoreLogs.length} Logged)
            </button>

            {analytics.subjectBreakdown.map((sb) => {
              const active = subjectFilter === sb.subjectId;
              return (
                <button
                  key={sb.subjectId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSubjectFilter(sb.subjectId)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0B0F]"
                      : "border-white/[0.08] bg-[#191C27] text-[#E5E7EB] hover:border-white/25"
                  }`}
                >
                  <span>{sb.shortName}</span>
                  <span className={`font-mono-data text-[11px] tabular-nums ${active ? "text-[#0A0B0F]/80" : "text-[#9BA1B0]"}`}>
                    {sb.code} · {sb.averagePercent !== null ? `${sb.averagePercent}%` : `${sb.solvedCount}x`}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setChartExpanded((v) => !v)}
            aria-expanded={chartExpanded}
            className="inline-flex min-h-[36px] items-center gap-1.5 self-start rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/40 cursor-pointer whitespace-nowrap sm:self-auto"
          >
            {chartExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            <span>{chartExpanded ? "Hide Score Trend" : "Show Score Trend"}</span>
          </button>
        </div>

        {/* Collapsible SVG Score Trend Chart */}
        {chartExpanded && (
          <div className="rounded-xl border border-white/[0.08] bg-[#0B0E16] p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-[#9BA1B0]">
              <span>
                Score Progression ({subjectFilter === "all" ? "All Subjects" : SUBJECT_MAP[subjectFilter].name})
              </span>
              <span className="font-mono-data text-[#D4AF37]">Target: {targetPercent}%</span>
            </div>

            {analytics.trendLogs.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#9BA1B0]">
                Log your first PYQ score to plot performance against your {targetPercent}% board target.
              </p>
            ) : (
              <div className="w-full overflow-x-auto">
                <svg viewBox="0 0 720 170" className="h-40 w-full min-w-[440px]">
                  {/* Grid lines */}
                  {[100, 85, 70, 50].map((pct) => {
                    const y = 145 - (pct / 100) * 125;
                    return (
                      <g key={pct}>
                        <line x1="36" y1={y} x2="704" y2={y} stroke="#ffffff" strokeOpacity="0.08" />
                        <text x="4" y={y + 4} fill="#9BA1B0" fontSize="10" className="font-mono-data">
                          {pct}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Target dashed line */}
                  {(() => {
                    const ty = 145 - (targetPercent / 100) * 125;
                    return (
                      <line
                        x1="36"
                        y1={ty}
                        x2="704"
                        y2={ty}
                        stroke="#D4AF37"
                        strokeWidth="1.5"
                        strokeDasharray="6 4"
                      />
                    );
                  })()}

                  {/* Score Polyline + Dots */}
                  {(() => {
                    const pts = analytics.trendLogs.map((l, idx) => {
                      const x =
                        analytics.trendLogs.length === 1
                          ? 370
                          : 56 + (idx / (analytics.trendLogs.length - 1)) * 630;
                      const y = 145 - (Math.min(100, Math.max(0, l.percentage)) / 100) * 125;
                      return { x, y, log: l };
                    });
                    const poly = pts.map((p) => `${p.x},${p.y}`).join(" ");
                    return (
                      <>
                        {pts.length > 1 && (
                          <polyline
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={poly}
                          />
                        )}
                        {pts.map((p) => (
                          <g key={p.log.id}>
                            <circle
                              cx={p.x}
                              cy={p.y}
                              r="5"
                              fill={SUBJECT_MAP[p.log.subjectId].accentHex}
                              stroke="#0B0E16"
                              strokeWidth="2"
                            />
                            <text
                              x={p.x}
                              y={p.y - 9}
                              textAnchor="middle"
                              fill="#F4F5F7"
                              fontSize="10"
                              className="font-mono-data"
                            >
                              {p.log.percentage}%
                            </text>
                          </g>
                        ))}
                      </>
                    );
                  })()}
                </svg>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Daily Timetable Navigator & Phase Controls */}
      <section className="cc-card rounded-2xl p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
            role="group"
            aria-label="Study phase filter"
          >
            <button
              type="button"
              onClick={() => setPhaseFilter("all")}
              className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1 text-xs font-semibold cursor-pointer ${
                phaseFilter === "all"
                  ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                  : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              All 30 Days
            </button>
            {PYQ_PHASES.map((ph) => (
              <button
                key={ph.id}
                type="button"
                title={`${ph.label} (${ph.dateRangeLabel})`}
                onClick={() => setPhaseFilter(ph.id)}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1 text-xs font-semibold cursor-pointer ${
                  phaseFilter === ph.id
                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                    : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                {ph.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("day")}
              className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1 text-xs font-semibold cursor-pointer ${
                viewMode === "day"
                  ? "border-[#38BDF8] bg-[#38BDF8] text-[#0A0B0F]"
                  : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              Single Day View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("all-days")}
              className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1 text-xs font-semibold cursor-pointer ${
                viewMode === "all-days"
                  ? "border-[#38BDF8] bg-[#38BDF8] text-[#0A0B0F]"
                  : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              Full Schedule ({visibleDays.length} Days)
            </button>
          </div>
        </div>

        {/* Scrollable Date Strip when in Single Day View */}
        {viewMode === "day" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous day"
              disabled={activeDayIdx <= 0}
              onClick={() => activeDayIdx > 0 && setSelectedDate(visibleDays[activeDayIdx - 1].date)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#191C27] text-[#F4F5F7] disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5">
              {visibleDays.map((day) => {
                const isSel = day.date === activeDay?.date;
                const solvedInDay = day.slots.filter((s) => scoreBySlotKey.has(s.slotKey)).length;
                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => setSelectedDate(day.date)}
                    className={`flex shrink-0 flex-col items-start rounded-xl border px-3 py-1.5 text-left transition-colors cursor-pointer ${
                      isSel
                        ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0B0F]"
                        : "border-white/[0.08] bg-[#191C27] text-[#E5E7EB] hover:border-white/25"
                    }`}
                  >
                    <span className="font-mono-data text-[10px] font-bold">
                      Day {day.dayNumber} · {day.weekdayDate}
                    </span>
                    <span
                      className={`font-mono-data text-[10px] tabular-nums ${
                        isSel ? "text-[#0A0B0F]/80 font-semibold" : "text-[#9BA1B0]"
                      }`}
                    >
                      {solvedInDay}/5 solved{day.preBoard2ExamSubject ? " · PB2" : ""}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next day"
              disabled={activeDayIdx < 0 || activeDayIdx >= visibleDays.length - 1}
              onClick={() =>
                activeDayIdx >= 0 &&
                activeDayIdx < visibleDays.length - 1 &&
                setSelectedDate(visibleDays[activeDayIdx + 1].date)
              }
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#191C27] text-[#F4F5F7] disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Active Day(s) 5-Subject Schedule Cards */}
      {(viewMode === "day" && activeDay ? [activeDay] : visibleDays).map((day) => {
        const daySlots = filterSlotsForDay(day.slots);
        const pb2SubjectCfg = day.preBoard2ExamSubject
          ? SUBJECT_MAP[day.preBoard2ExamSubject]
          : null;
        const dayPlannedMins = day.slots.reduce((s, item) => s + item.durationMinutes, 0);

        return (
          <section key={day.date} className="cc-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-col gap-2 border-b border-white/[0.08] pb-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BA1B0]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#D4AF37]">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Day {day.dayNumber} · {day.weekdayDate}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{day.phaseLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-data tabular-nums">
                    {Math.floor(dayPlannedMins / 60)}h {dayPlannedMins % 60}m Total Across All 5 Subjects
                  </span>
                </div>
                <h2 className="mt-1 text-lg font-extrabold text-[#F4F5F7]">
                  1 PYQ Set Per Subject — Daily Adjusted Schedule
                </h2>
              </div>

              {pb2SubjectCfg && (
                <p className="font-mono-data text-xs font-semibold text-[#F59E0B]">
                  10:30 AM Pre-Board 2: {pb2SubjectCfg.name} ({pb2SubjectCfg.code}) · Slots shifted to Afternoon/Evening
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
              {daySlots.map((slot) => {
                const pdf = findAttachedPdfForSlot(slot, attachedPdfs);
                const logged = scoreBySlotKey.get(slot.slotKey);

                return (
                  <article
                    key={slot.slotKey}
                    className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#191C27] p-4 transition-colors hover:border-white/20"
                  >
                    <div className="space-y-2.5">
                      {/* Timing + Duration */}
                      <div className="flex items-center justify-between gap-2 font-mono-data text-[11px] tabular-nums">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#D4AF37]">
                          <Clock className="h-3 w-3 shrink-0" />
                          {slot.timeWindow}
                        </span>
                        <span className="text-[#9BA1B0]">{slot.durationMinutes}m</span>
                      </div>

                      {/* Subject Heading */}
                      <div>
                        <p
                          className="font-mono-data text-[11px] font-bold"
                          style={{ color: slot.accentHex }}
                        >
                          {slot.subjectName} · Code {slot.subjectCode}
                        </p>
                        <h3 className="mt-0.5 text-sm font-extrabold text-[#F4F5F7] leading-snug">
                          {slot.setLabel}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#9BA1B0]">{slot.focusRole}</p>
                      </div>

                      {/* Assigned Paper Metadata (No Pills) */}
                      <div className="border-t border-white/[0.07] pt-2 text-xs text-[#9BA1B0] space-y-1">
                        <p className="font-mono-data text-[11px] text-[#E5E7EB] truncate">
                          {pdf ? pdf.fileName : slot.expectedFilename}
                        </p>
                        <p className="font-mono-data text-[11px]">
                          Paper {slot.paperCode} · Max /{slot.defaultMaxMarks} ·{" "}
                          <span className={pdf ? "text-[#10B981]" : "text-[#9BA1B0]"}>
                            {pdf ? `PDF (${formatBytes(pdf.sizeBytes)})` : "Built-in PYQ Ready"}
                          </span>
                        </p>
                      </div>

                      {logged && (
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          <span className="font-mono-data tabular-nums">
                            Scored {logged.marksObtained}/{logged.maxMarks} ({logged.percentage}%)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3">
                      <button
                        type="button"
                        onClick={() => openSolverForSlot(slot)}
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-extrabold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
                      >
                        <Play className="h-3.5 w-3.5 shrink-0" />
                        <span>Solve Now</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTriggerAttachPdf(slot)}
                        aria-label={pdf ? `Replace PDF for ${slot.subjectName}` : `Attach PDF for ${slot.subjectName}`}
                        title={pdf ? "Replace attached PDF" : "Attach matching PYQ PDF"}
                        className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-white/[0.12] bg-[#12141C] px-2.5 py-1.5 text-xs font-semibold text-[#E5E7EB] hover:border-[#38BDF8] cursor-pointer whitespace-nowrap"
                      >
                        <Upload className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>{pdf ? "PDF" : "Attach"}</span>
                      </button>

                      {pdf && (
                        <button
                          type="button"
                          onClick={() => void onDeletePdf(slot.slotKey)}
                          aria-label={`Remove attached PDF for ${slot.subjectName}`}
                          className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-white/[0.08] bg-[#12141C] px-2 text-xs text-[#9BA1B0] hover:text-[#EF4444] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Collapsible Archive Sets Reference Drawer */}
      <section className="cc-card rounded-2xl p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setExtraSetsOpen((o) => !o)}
          aria-expanded={extraSetsOpen}
          className="flex w-full items-center justify-between text-left cursor-pointer"
        >
          <div>
            <h3 className="text-sm font-bold text-[#F4F5F7]">
              History PYQ Archive Series Mapping (18 Unique Series · Sets 2 &amp; 3 Reference)
            </h3>
            <p className="text-xs text-[#9BA1B0]">
              Upload all your `.pdf` files together using Auto-Match PDFs above to auto-link History archive filenames and subject codes across days.
            </p>
          </div>
          {extraSetsOpen ? (
            <ChevronUp className="h-4 w-4 text-[#9BA1B0] shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#9BA1B0] shrink-0" />
          )}
        </button>

        {extraSetsOpen && (
          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-white/[0.08] pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {HISTORY_ARCHIVE_FILENAMES.map((fname, idx) => (
              <div
                key={fname}
                className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#191C27] px-3 py-2 text-xs"
              >
                <span className="font-mono-data text-[#D4AF37]">Series {idx + 1}</span>
                <span className="font-mono-data text-[#E5E7EB] truncate ml-2">{fname}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Split-Screen PYQ Solver Modal */}
      {activeSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Solving ${activeSlot.subjectName} ${activeSlot.setLabel}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0A0B0F] text-[#F4F5F7]"
        >
          {/* Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] bg-[#12141C] px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono-data text-xs font-semibold text-[#D4AF37]">
                {activeSlot.weekdayDate} · {activeSlot.timeWindow} · {activeSlot.subjectName} ({activeSlot.subjectCode})
              </p>
              <h2 className="text-base font-extrabold text-[#F4F5F7] truncate">
                {activeSlot.setLabel} — {activeSlotPdf ? activeSlotPdf.fileName : activeSlot.expectedFilename}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleTriggerAttachPdf(activeSlot)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#38BDF8] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{activeSlotPdf ? "Replace PDF" : "Attach PDF"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSolverRunning(false);
                  setActiveSlot(null);
                }}
                aria-label="Close solver"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/[0.12] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#EF4444] cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>Exit</span>
              </button>
            </div>
          </header>

          {/* Split Panes */}
          <div className="grid flex-1 min-h-0 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
            {/* Left Pane: Attached PDF Viewer OR Built-in Subject PYQ Practice Questions */}
            <div className="border-b border-white/[0.1] bg-[#0B0E16] p-4 sm:p-5 lg:col-span-7 lg:border-b-0 lg:border-r lg:overflow-y-auto">
              {activePdfUrl && activeSlotPdf ? (
                <div className="flex h-full min-h-[460px] flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-[#9BA1B0]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#10B981]">
                      <FileText className="h-4 w-4" />
                      Offline PDF Loaded ({activeSlotPdf.fileName})
                    </span>
                    <a
                      href={activePdfUrl}
                      download={activeSlotPdf.fileName}
                      className="font-semibold text-[#D4AF37] underline underline-offset-4"
                    >
                      Download Copy
                    </a>
                  </div>
                  <iframe
                    title={`PYQ PDF Viewer — ${activeSlotPdf.fileName}`}
                    src={activePdfUrl}
                    className="h-full min-h-[460px] w-full rounded-xl border border-white/[0.1] bg-white"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#12141C] p-4">
                    <div>
                      <p className="text-xs font-semibold text-[#D4AF37]">
                        Built-In CBSE Question Bank ({activeSlot.subjectName})
                      </p>
                      <p className="mt-0.5 text-xs text-[#9BA1B0]">
                        No local PDF attached yet for {activeSlot.expectedFilename}. Practice these CBSE pattern questions now or attach your PDF above.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {BUILTIN_PYQ_BANK[activeSlot.subjectId].map((q, qIdx) => {
                      const revealed = Boolean(revealedKeys[qIdx]);
                      return (
                        <article
                          key={`${q.subjectId}-${qIdx}`}
                          className="rounded-xl border border-white/[0.08] bg-[#12141C] p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between text-xs text-[#9BA1B0]">
                            <span className="font-semibold text-[#38BDF8]">{q.section}</span>
                            <span className="font-mono-data font-bold text-[#D4AF37]">
                              {q.marks} Marks
                            </span>
                          </div>
                          <p className="text-sm font-bold leading-relaxed text-[#F4F5F7]">
                            Q{qIdx + 1}. {q.question}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedKeys((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }))
                            }
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1 text-xs font-semibold text-[#E5E7EB] hover:border-[#D4AF37]/45 cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#D4AF37]" />
                            <span>{revealed ? "Hide Marking Scheme" : "Reveal CBSE Marking Scheme"}</span>
                          </button>
                          {revealed && (
                            <ul className="space-y-1.5 border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-[#6EE7B7]">
                              {q.markingKey.map((pt, i) => (
                                <li key={i}>• {pt}</li>
                              ))}
                            </ul>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Pane: Exam Timer + Quick Self-Evaluation Form */}
            <aside className="bg-[#12141C] p-4 sm:p-5 lg:col-span-5 lg:overflow-y-auto space-y-5">
              {/* Timer Box */}
              <div className="rounded-xl border border-white/[0.08] bg-[#191C27] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#9BA1B0]">Exam Countdown Timer</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSolverRunning(false);
                        setSolverMode("2-pyq-drill");
                        setSolverDurationMinutes(activeSlot.durationMinutes);
                        setSolverSecondsLeft(activeSlot.durationMinutes * 60);
                        setFormTimeTaken(String(activeSlot.durationMinutes));
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        solverMode === "2-pyq-drill"
                          ? "bg-[#D4AF37] text-[#0A0B0F]"
                          : "bg-[#0A0B0F] text-[#9BA1B0]"
                      }`}
                    >
                      Slot ({activeSlot.durationMinutes}m)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSolverRunning(false);
                        setSolverMode("full-3hr");
                        setSolverDurationMinutes(180);
                        setSolverSecondsLeft(180 * 60);
                        setFormTimeTaken("180");
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        solverMode === "full-3hr"
                          ? "bg-[#D4AF37] text-[#0A0B0F]"
                          : "bg-[#0A0B0F] text-[#9BA1B0]"
                      }`}
                    >
                      Full 3-Hr
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono-data text-3xl font-extrabold tracking-tight text-[#F4F5F7] tabular-nums">
                    {formatClockTimer(solverSecondsLeft)}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSolverRunning((r) => !r)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-extrabold text-[#0A0B0F] cursor-pointer"
                    >
                      {solverRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{solverRunning ? "Pause" : "Start"}</span>
                    </button>
                    <button
                      type="button"
                      aria-label="Reset solver timer"
                      onClick={() => {
                        setSolverRunning(false);
                        setSolverSecondsLeft(solverDurationMinutes * 60);
                      }}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-white/[0.12] bg-[#12141C] px-2.5 text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Self-Evaluation Submission Form */}
              <form
                onSubmit={(e) => handleSubmitScoreForm(e, true)}
                className="rounded-xl border border-white/[0.08] bg-[#191C27] p-4 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#10B981]" />
                  <h3 className="text-sm font-bold text-[#F4F5F7]">Complete &amp; Log Evaluation</h3>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#EF4444]">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="solver-marks" className="block text-xs text-[#9BA1B0] mb-1">
                      Marks Obtained
                    </label>
                    <input
                      id="solver-marks"
                      type="number"
                      step="0.5"
                      min={0}
                      max={Number(formMaxMarks) || 80}
                      required
                      value={formMarksObtained}
                      onChange={(e) => setFormMarksObtained(e.target.value)}
                      placeholder="e.g. 72"
                      className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="solver-max" className="block text-xs text-[#9BA1B0] mb-1">
                      Max Marks
                    </label>
                    <input
                      id="solver-max"
                      type="number"
                      min={1}
                      max={100}
                      required
                      value={formMaxMarks}
                      onChange={(e) => setFormMaxMarks(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="solver-time" className="block text-xs text-[#9BA1B0] mb-1">
                      Time Taken (mins)
                    </label>
                    <input
                      id="solver-time"
                      type="number"
                      min={1}
                      required
                      value={formTimeTaken}
                      onChange={(e) => setFormTimeTaken(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="solver-code" className="block text-xs text-[#9BA1B0] mb-1">
                      Paper Code
                    </label>
                    <input
                      id="solver-code"
                      type="text"
                      value={formPaperCode}
                      onChange={(e) => setFormPaperCode(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="solver-weak" className="block text-xs text-[#9BA1B0] mb-1">
                    Weak Chapters (comma-separated)
                  </label>
                  <input
                    id="solver-weak"
                    type="text"
                    value={formWeakChapters}
                    onChange={(e) => setFormWeakChapters(e.target.value)}
                    placeholder="e.g. Ch. 4 Sanchi, Map Skills"
                    className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 text-xs text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="solver-notes" className="block text-xs text-[#9BA1B0] mb-1">
                    Mistakes &amp; Examiner Note
                  </label>
                  <textarea
                    id="solver-notes"
                    rows={3}
                    value={formMistakesNote}
                    onChange={(e) => setFormMistakesNote(e.target.value)}
                    placeholder="Write points missed or timeline confusion to revise..."
                    className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 text-xs text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2 text-xs font-extrabold text-[#0A0B0F] hover:bg-[#34D399] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Save PYQ Score (+50 XP)</span>
                </button>
              </form>
            </aside>
          </div>
        </div>
      )}

      {/* Quick Log Score Modal (Offline Paper Entry) */}
      {quickLogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Log PYQ Score"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <form
            onSubmit={(e) => handleSubmitScoreForm(e, false)}
            className="w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#12141C] p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div>
                <h2 className="text-base font-extrabold text-[#F4F5F7]">Quick Log PYQ Score</h2>
                <p className="text-xs text-[#9BA1B0]">
                  Default max marks auto-set to /80 or /70 per CBSE subject.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close quick log"
                onClick={() => setQuickLogOpen(false)}
                className="rounded-lg p-1.5 text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {formError && (
              <p role="alert" className="text-xs font-semibold text-[#EF4444]">
                {formError}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ql-subject" className="block text-xs text-[#9BA1B0] mb-1">
                  Subject
                </label>
                <select
                  id="ql-subject"
                  value={formSubject}
                  onChange={(e) => handleChangeSubjectInForm(e.target.value as BoardsSubjectId)}
                  className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 text-xs font-semibold text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                >
                  {SUBJECT_CONFIGS.map((cfg) => (
                    <option key={cfg.id} value={cfg.id}>
                      {cfg.name} ({cfg.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ql-date" className="block text-xs text-[#9BA1B0] mb-1">
                  Slot Date
                </label>
                <select
                  id="ql-date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-xs text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                >
                  {scheduleDays.map((d) => (
                    <option key={d.date} value={d.date}>
                      {formatDisplayDate(d.date)} (Day {d.dayNumber})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="ql-marks" className="block text-xs text-[#9BA1B0] mb-1">
                  Marks
                </label>
                <input
                  id="ql-marks"
                  type="number"
                  step="0.5"
                  min={0}
                  max={Number(formMaxMarks) || 80}
                  required
                  value={formMarksObtained}
                  onChange={(e) => setFormMarksObtained(e.target.value)}
                  placeholder="72"
                  className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ql-max" className="block text-xs text-[#9BA1B0] mb-1">
                  Max Marks
                </label>
                <input
                  id="ql-max"
                  type="number"
                  min={1}
                  max={100}
                  required
                  value={formMaxMarks}
                  onChange={(e) => setFormMaxMarks(e.target.value)}
                  className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ql-time" className="block text-xs text-[#9BA1B0] mb-1">
                  Mins
                </label>
                <input
                  id="ql-time"
                  type="number"
                  min={1}
                  required
                  value={formTimeTaken}
                  onChange={(e) => setFormTimeTaken(e.target.value)}
                  className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-sm text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ql-code" className="block text-xs text-[#9BA1B0] mb-1">
                Paper Code
              </label>
              <input
                id="ql-code"
                type="text"
                value={formPaperCode}
                onChange={(e) => setFormPaperCode(e.target.value)}
                className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 font-mono-data text-xs text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="ql-weak" className="block text-xs text-[#9BA1B0] mb-1">
                Weak Chapters (comma-separated)
              </label>
              <input
                id="ql-weak"
                type="text"
                value={formWeakChapters}
                onChange={(e) => setFormWeakChapters(e.target.value)}
                placeholder="e.g. Bhakti-Sufi, Harappan Seals"
                className="w-full rounded-lg border border-white/[0.12] bg-[#0A0B0F] px-3 py-2 text-xs text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setQuickLogOpen(false)}
                className="min-h-[38px] rounded-xl border border-white/[0.12] bg-[#191C27] px-4 py-2 text-xs font-semibold text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[38px] rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-extrabold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
              >
                Log Score
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
