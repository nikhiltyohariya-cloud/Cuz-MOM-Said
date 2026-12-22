import React, { useState } from "react";
import {
  Archive,
  CalendarDays,
  Compass,
  FileQuestion,
  GitBranch,
  Layers,
  MapPin,
  PlaySquare,
  Sparkles,
  Timer,
} from "lucide-react";
import type { CommandTabId } from "../../types/command";
import { formatClockTimer } from "../../utils/commandDates";
import { computeLevelFromXp } from "../../utils/commandXp";
import { PWAInstallButton } from "./PWAInstallButton";

interface TabDef {
  id: CommandTabId;
  label: string;
  shortcut: string;
  icon: React.FC<{ className?: string }>;
}

export const COMMAND_TABS: TabDef[] = [
  { id: "overview", label: "Overview", shortcut: "1", icon: Compass },
  { id: "planner", label: "Planner", shortcut: "2", icon: CalendarDays },
  { id: "explainer", label: "Explainer", shortcut: "3", icon: PlaySquare },
  { id: "mindmaps", label: "Maps", shortcut: "4", icon: GitBranch },
  { id: "flashcards", label: "Cards", shortcut: "5", icon: Layers },
  { id: "pyq", label: "PYQs", shortcut: "6", icon: FileQuestion },
  { id: "boardlab", label: "Board Lab", shortcut: "7", icon: MapPin },
  { id: "vault", label: "Vault", shortcut: "8", icon: Archive },
];

interface TopCommandBarProps {
  activeTab: CommandTabId;
  xp: number;
  timerSecondsLeft: number;
  timerRunning: boolean;
  chatOpen?: boolean;
  onSelectTab: (id: CommandTabId) => void;
  onOpenTimerModal: () => void;
  onOpenChatbot: () => void;
}

export const TopCommandBar: React.FC<TopCommandBarProps> = ({
  activeTab,
  xp,
  timerSecondsLeft,
  timerRunning,
  chatOpen = false,
  onSelectTab,
  onOpenTimerModal,
  onOpenChatbot,
}) => {
  const levelInfo = computeLevelFromXp(xp);
  const [iconError, setIconError] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#0A0B0F]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 lg:h-16 lg:flex-nowrap lg:gap-3 lg:py-0">
        {/* Left: Brand Icon + Title + Compact Global Level/XP */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectTab("overview")}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#D4AF37]/50 bg-[#12141C]">
              {!iconError ? (
                <img
                  src="/assets/cuz-mom-said-icon.png?v=3"
                  alt="Cuz MOM Said"
                  referrerPolicy="no-referrer"
                  onError={() => setIconError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-mono-data text-xs font-bold text-[#D4AF37]">CM</span>
              )}
            </span>
            <span className="text-sm font-extrabold tracking-tight text-[#F4F5F7] sm:text-base">
              Cuz MOM Said
            </span>
          </button>

          <span className="hidden h-4 w-px bg-white/[0.12] sm:inline-block" aria-hidden="true" />

          <div className="hidden items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#12141C] px-2.5 py-1 text-[11px] font-mono-data sm:flex whitespace-nowrap">
            <span className="font-semibold text-[#D4AF37]">LVL {levelInfo.level}</span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span className="text-[#F4F5F7]">{levelInfo.xp} XP</span>
          </div>
        </div>

        {/* Center: Prominent Horizontal Segmented Section Switcher */}
        <nav
          aria-label="Command center sections"
          className="no-scrollbar order-3 flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#12141C] p-1 lg:order-2 lg:w-auto"
        >
          {COMMAND_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={active ? "page" : undefined}
                title={`${tab.label} (${tab.shortcut})`}
                className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  active
                    ? "bg-[#D4AF37] text-[#0A0B0F]"
                    : "text-[#9BA1B0] hover:bg-[#191C27] hover:text-[#F4F5F7]"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? "text-[#0A0B0F]" : "text-[#9BA1B0]"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: AI Study Tutor + Live Focus Timer + Install Prompt */}
        <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={onOpenChatbot}
            aria-label="Open AI Study Tutor"
            data-testid="open-chatbot-btn"
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
              chatOpen
                ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0B0F]"
                : "border-[#D4AF37]/40 bg-[#12141C] text-[#D4AF37] hover:bg-[#D4AF37]/15"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>AI Tutor</span>
          </button>
          <button
            type="button"
            onClick={onOpenTimerModal}
            aria-label="Open focus timer"
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-data text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
              timerRunning
                ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]"
                : "border-white/[0.12] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
            }`}
          >
            <Timer className="h-3.5 w-3.5 shrink-0" />
            <span>{timerRunning ? formatClockTimer(timerSecondsLeft) : "Focus Timer"}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
