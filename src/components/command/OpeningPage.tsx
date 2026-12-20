import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { computeAllExamCountdowns, getTodayIstIso } from "../../utils/commandDates";
import { computeLevelFromXp } from "../../utils/commandXp";

interface OpeningPageProps {
  xp: number;
  masteredCount: number;
  pyqSolvedCount: number;
  totalPyqs: number;
  onEnter: () => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({
  xp,
  masteredCount,
  pyqSolvedCount,
  totalPyqs,
  onEnter,
}) => {
  const [heroError, setHeroError] = useState(false);
  const [iconError, setIconError] = useState(false);

  const todayIso = getTodayIstIso();
  const nextBoard = computeAllExamCountdowns(todayIso)[0];
  const levelInfo = computeLevelFromXp(xp);
  const hasProgress = xp > 0 || masteredCount > 0 || pyqSolvedCount > 0;

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0B0F] text-[#F4F5F7]">
      {/* Artwork backdrop: full-bleed on tablet/desktop, top-framed on mobile so both figures stay clear */}
      <div className="pointer-events-none relative h-[46vh] w-full shrink-0 sm:absolute sm:inset-0 sm:h-full">
        {!heroError ? (
          <img
            src="/assets/cuz-mom-said-opening.jpg?v=3"
            alt="Cuz MOM Said — Set your heart ablaze opening scene"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#191C27] via-[#0A0B0F] to-[#261117]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F] via-[#0A0B0F]/40 to-[#0A0B0F]/20 sm:via-[#0A0B0F]/35 sm:to-[#0A0B0F]/15" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#0A0B0F]/80 via-[#0A0B0F]/25 to-transparent" />
      </div>

      {/* Top minimal bar */}
      <header className="absolute inset-x-0 top-0 z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:relative sm:px-8 sm:py-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#12141C] shadow-lg">
            {!iconError ? (
              <img
                src="/assets/cuz-mom-said-icon.png?v=3"
                alt="Cuz MOM Said app icon"
                referrerPolicy="no-referrer"
                onError={() => setIconError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-mono-data text-xs font-bold text-[#D4AF37]">
                CM
              </span>
            )}
          </div>
          <span className="text-base font-extrabold tracking-tight text-[#F4F5F7] drop-shadow whitespace-nowrap">
            Cuz MOM Said
          </span>
        </div>

        <div className="hidden items-center gap-3 font-mono-data text-xs text-[#F4F5F7] drop-shadow sm:flex whitespace-nowrap">
          <span>CBSE Class 12 Boards 2027</span>
          <span className="text-white/40" aria-hidden="true">·</span>
          <span className="font-semibold text-[#D4AF37]">
            {nextBoard ? `${Math.max(0, nextBoard.daysToBoard)}d to ${nextBoard.shortName}` : "2027 Boards"}
          </span>
        </div>
      </header>

      {/* Main Focal Hero Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-8 pt-4 sm:px-8 sm:pb-14 sm:pt-20">
        <div className="max-w-xl space-y-4 sm:space-y-5">
          <p className="text-xs font-semibold text-[#D4AF37]">
            CBSE Class 12 Humanities &amp; Physical Education
            <span className="mx-2 text-white/35" aria-hidden="true">·</span>
            <span className="text-[#E5E7EB]">Boards 2027 Command Center</span>
          </p>

          <h1
            className="font-serif-display font-bold tracking-tight text-[#F4F5F7] text-balance leading-[1.06]"
            style={{ fontSize: "clamp(2.35rem, 5vw, 4.25rem)" }}
          >
            Cuz MOM Said
          </h1>

          <p className="max-w-lg text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
            All 71 NCERT chapters, {totalPyqs} CBSE board PYQs, board maps, picture questions, grammar drills, and 655 offline Kore explainers.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.14] pt-4 font-mono-data text-xs text-[#E5E7EB]">
            <span>
              <strong className="text-[#D4AF37]">{masteredCount}/71</strong> Chapters
            </span>
            <span>
              <strong className="text-[#D4AF37]">{pyqSolvedCount}/{totalPyqs}</strong> PYQs
            </span>
            <span>
              <strong className="text-[#D4AF37]">655</strong> Offline Audio Clips
            </span>
            {hasProgress && (
              <span>
                Level <strong className="text-[#10B981]">{levelInfo.level}</strong> ({levelInfo.xp} XP)
              </span>
            )}
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={onEnter}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-extrabold text-[#0A0B0F] shadow-xl transition-transform duration-150 hover:bg-[#E2BF4E] active:scale-[0.99] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span>{hasProgress ? "Continue Command Center" : "Enter Command Center"}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
