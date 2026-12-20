import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type FlashcardItem,
  type FlashcardSrsState,
} from "../../types/command";
import { getDeckStats, isCardDue, type SrsGrade } from "../../utils/commandSrs";

interface FlashcardsViewProps {
  cards: FlashcardItem[];
  srsMap: Record<string, FlashcardSrsState>;
  onReviewCard: (cardId: string, grade: SrsGrade) => void;
}

const GRADE_BTNS: Array<{ grade: SrsGrade; label: string; hint: string; colorClass: string }> = [
  { grade: 1, label: "Again", hint: "1d", colorClass: "border-[#F43F5E]/45 bg-[#F43F5E]/15 text-[#FDA4AF]" },
  { grade: 2, label: "Hard", hint: "1–3d", colorClass: "border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#FCD34D]" },
  { grade: 3, label: "Good", hint: "3–6d", colorClass: "border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37]" },
  { grade: 4, label: "Easy", hint: "5–10d+", colorClass: "border-[#10B981]/45 bg-[#10B981]/15 text-[#6EE7B7]" },
];

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  cards,
  srsMap,
  onReviewCard,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [dueOnly, setDueOnly] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(
    () =>
      cards.filter((c) => {
        if (subjectFilter !== "all" && c.subjectId !== subjectFilter) return false;
        if (dueOnly && !isCardDue(srsMap[c.id])) return false;
        return true;
      }),
    [cards, subjectFilter, dueOnly, srsMap]
  );

  const stats = useMemo(
    () => getDeckStats(deck.map((c) => c.id), srsMap),
    [deck, srsMap]
  );

  const safeIdx = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIdx];
  const cfg = current ? SUBJECT_MAP[current.subjectId] : SUBJECT_CONFIGS[0];

  const handleGrade = (grade: SrsGrade) => {
    if (!current) return;
    onReviewCard(current.id, grade);
    setFlipped(false);
    setIndex((i) => (deck.length > 1 ? (i + 1) % deck.length : 0));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        setFlipped(false);
        setIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
      } else if (e.key === "ArrowLeft") {
        setFlipped(false);
        setIndex((i) => (deck.length > 0 ? (i - 1 + deck.length) % deck.length : 0));
      } else if (flipped && ["1", "2", "3", "4"].includes(e.key)) {
        handleGrade(Number(e.key) as SrsGrade);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
            3D SM-2 Flashcards
          </h1>
          <p className="text-sm text-[#9BA1B0]">
            Active recall deck built from all 71 NCERT chapters. Shortcuts: Space to flip, 1–4 to rate.
          </p>
        </div>

        <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#12141C] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7]">
          <input
            type="checkbox"
            checked={dueOnly}
            onChange={(e) => {
              setDueOnly(e.target.checked);
              setIndex(0);
              setFlipped(false);
            }}
            className="accent-[#D4AF37]"
          />
          Due Only ({stats.due})
        </label>
      </div>

      {/* Filters & Deck Metrics */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSubjectFilter("all");
              setIndex(0);
              setFlipped(false);
            }}
            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              subjectFilter === "all"
                ? "bg-[#D4AF37] text-[#0A0B0F]"
                : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
            }`}
          >
            All ({cards.length})
          </button>
          {SUBJECT_CONFIGS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSubjectFilter(c.id);
                setIndex(0);
                setFlipped(false);
              }}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                subjectFilter === c.id
                  ? "border border-[#D4AF37]/45 bg-[#191C27] text-[#F4F5F7]"
                  : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono-data text-xs text-[#9BA1B0]">
          <span>Reviewed: {stats.reviewed}</span>
          <span>·</span>
          <span className="text-[#10B981]">Mastered: {stats.mastered}</span>
        </div>
      </div>

      {current ? (
        <div className="mx-auto max-w-3xl space-y-4">
          {/* 3D Card */}
          <div className="flashcard-perspective">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label={flipped ? "Show question side" : "Reveal answer side"}
              className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded-2xl"
            >
              <div className={`flashcard-inner ${flipped ? "is-flipped" : ""}`}>
                {/* Front */}
                <div className="flashcard-face cc-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-data font-semibold" style={{ color: cfg.accentHex }}>
                      {cfg.name} · {current.tag}
                    </span>
                    <span className="font-mono-data text-[#9BA1B0]">
                      {safeIdx + 1} / {deck.length}
                    </span>
                  </div>
                  <div className="my-6">
                    <p className="text-xs text-[#9BA1B0]">{current.chapterTitle}</p>
                    <h2 className="mt-2 text-xl font-bold leading-snug text-[#F4F5F7] sm:text-2xl">
                      {current.front}
                    </h2>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#9BA1B0]">
                    <span className="inline-flex items-center gap-1.5 text-[#D4AF37]">
                      <RotateCw className="h-3.5 w-3.5" />
                      Click or press Space to flip
                    </span>
                    {srsMap[current.id] && (
                      <span className="font-mono-data">
                        Next interval: {srsMap[current.id].intervalDays}d
                      </span>
                    )}
                  </div>
                </div>

                {/* Back */}
                <div className="flashcard-face flashcard-back flex flex-col justify-between rounded-2xl border border-[#D4AF37]/45 bg-[#191C27] p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-data font-semibold text-[#D4AF37]">
                      Model Board Answer
                    </span>
                    <span className="font-mono-data text-[#9BA1B0]">{cfg.shortName}</span>
                  </div>
                  <p className="my-6 text-sm leading-relaxed text-[#F4F5F7] sm:text-base">
                    {current.back}
                  </p>
                  <p className="text-xs text-[#9BA1B0]">
                    Rate your recall below to schedule the next SM-2 review interval.
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setIndex((i) => (i - 1 + deck.length) % deck.length);
                }}
                aria-label="Previous card"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:bg-[#191C27] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="min-h-[40px] rounded-lg border border-white/[0.1] bg-[#12141C] px-4 py-2 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
              >
                {flipped ? "Show Question" : "Reveal Answer"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setIndex((i) => (i + 1) % deck.length);
                }}
                aria-label="Next card"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:bg-[#191C27] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {GRADE_BTNS.map((btn) => (
                <button
                  key={btn.grade}
                  type="button"
                  onClick={() => handleGrade(btn.grade)}
                  className={`min-h-[40px] rounded-lg border px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-transform hover:scale-[1.02] ${btn.colorClass}`}
                >
                  {btn.label} <span className="font-mono-data opacity-80">({btn.hint})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="cc-card flex min-h-[260px] flex-col items-center justify-center rounded-2xl p-6 text-center">
          <p className="text-base font-bold text-[#10B981]">All caught up for today!</p>
          <p className="mt-1 text-xs text-[#9BA1B0]">
            No cards are currently due under this filter. Disable Due Only to practice freely.
          </p>
        </div>
      )}
    </div>
  );
};
