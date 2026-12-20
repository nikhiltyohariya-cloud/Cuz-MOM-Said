import React from "react";
import { CheckCircle2, Pause, Play, RotateCcw, Timer, X } from "lucide-react";
import { SUBJECT_CONFIGS, SUBJECT_MAP, type BoardsSubjectId } from "../../types/command";
import { formatClockTimer } from "../../utils/commandDates";

interface FocusTimerModalProps {
  open: boolean;
  subjectId: BoardsSubjectId;
  durationMinutes: number;
  secondsLeft: number;
  running: boolean;
  mode: "focus" | "sprint" | "mock";
  onClose: () => void;
  onSubjectChange: (id: BoardsSubjectId) => void;
  onSelectPreset: (minutes: number, mode: "focus" | "sprint" | "mock") => void;
  onToggleRun: () => void;
  onReset: () => void;
  onLogCompleteNow: () => void;
}

const PRESETS: Array<{ label: string; minutes: number; mode: "focus" | "sprint" | "mock" }> = [
  { label: "Sprint · 15m", minutes: 15, mode: "sprint" },
  { label: "Pomodoro · 25m", minutes: 25, mode: "focus" },
  { label: "Deep Block · 50m", minutes: 50, mode: "focus" },
  { label: "Board Paper · 180m", minutes: 180, mode: "mock" },
];

export const FocusTimerModal: React.FC<FocusTimerModalProps> = ({
  open,
  subjectId,
  durationMinutes,
  secondsLeft,
  running,
  mode,
  onClose,
  onSubjectChange,
  onSelectPreset,
  onToggleRun,
  onReset,
  onLogCompleteNow,
}) => {
  if (!open) return null;

  const totalSecs = Math.max(1, durationMinutes * 60);
  const progress = Math.min(100, Math.round(((totalSecs - secondsLeft) / totalSecs) * 100));
  const activeCfg = SUBJECT_MAP[subjectId];
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-timer-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0F]/80 p-4 backdrop-blur-sm"
    >
      <div className="cc-card w-full max-w-md rounded-2xl p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Timer className="h-4 w-4 text-[#D4AF37]" />
            <h2 id="focus-timer-title" className="text-base font-bold text-[#F4F5F7]">
              Focus Timer
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close focus timer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Circular Monospace Progress Ring */}
        <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 160 160" aria-hidden="true">
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="8"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={running ? "#10B981" : "#D4AF37"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: "stroke-dashoffset 0.35s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono-data text-3xl font-bold text-[#F4F5F7]">
              {formatClockTimer(secondsLeft)}
            </span>
            <span className="mt-1 text-[11px] font-medium text-[#9BA1B0]">
              {running ? "In progress" : mode === "mock" ? "Board mock" : "Ready"} · {activeCfg.shortName}
            </span>
          </div>
        </div>

        {/* Presets */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          {PRESETS.map((p) => {
            const active = durationMinutes === p.minutes && mode === p.mode;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => onSelectPreset(p.minutes, p.mode)}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 font-mono-data text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                    : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Subject Selector */}
        <div className="mt-4">
          <label htmlFor="focus-subject" className="block text-xs font-medium text-[#9BA1B0]">
            Active subject
          </label>
          <select
            id="focus-subject"
            value={subjectId}
            onChange={(e) => onSubjectChange(e.target.value as BoardsSubjectId)}
            className="mt-1.5 min-h-[40px] w-full rounded-lg border border-white/[0.08] bg-[#0A0B0F] px-3 text-xs font-medium text-[#F4F5F7] focus:border-[#D4AF37] focus:outline-none"
          >
            {SUBJECT_CONFIGS.map((cfg) => (
              <option key={cfg.id} value={cfg.id}>
                {cfg.name} ({cfg.code})
              </option>
            ))}
          </select>
        </div>

        {/* Controls */}
        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleRun}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Start Timer"}
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="Reset timer"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-white/[0.08] bg-[#191C27] text-[#F4F5F7] hover:bg-[#212533] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onLogCompleteNow}
            title="Complete and log this session"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-2 text-xs font-semibold text-[#10B981] hover:bg-[#10B981]/25 cursor-pointer whitespace-nowrap"
          >
            <CheckCircle2 className="h-4 w-4" />
            Log
          </button>
        </div>
      </div>
    </div>
  );
};
