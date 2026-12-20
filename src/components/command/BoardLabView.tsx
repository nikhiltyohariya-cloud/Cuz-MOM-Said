import React, { useMemo, useState } from "react";
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  HelpCircle,
  Image as ImageIcon,
  MapPin,
  Search,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import type { BoardsSubjectId } from "../../types/command";
import { SUBJECT_MAP } from "../../types/command";
import { BOARD_MAP_SETS, type BoardMapPin } from "../../data/boardLab/boardMapsData";
import {
  PICTURE_QUESTIONS,
  type PictureQuestionItem,
} from "../../data/boardLab/pictureQuestionsData";
import {
  GRAMMAR_CATEGORIES,
  GRAMMAR_EXERCISES,
  type GrammarCategoryId,
  type GrammarExercise,
} from "../../data/boardLab/grammarPracticeData";
import { IndiaBoardMapSvg, PicturePlateSvg, WorldBoardMapSvg } from "./BoardLabVisuals";

export type BoardLabSubTab = "maps" | "pictures" | "grammar";

export interface BoardLabProgress {
  mapsSolved: string[];
  picturesSolved: string[];
  grammarSolved: string[];
}

interface BoardLabViewProps {
  progress: BoardLabProgress;
  onSolveMapPin: (pinId: string) => void;
  onSolvePicture: (questionId: string) => void;
  onSolveGrammar: (exerciseId: string) => void;
}

export const BoardLabView: React.FC<BoardLabViewProps> = ({
  progress,
  onSolveMapPin,
  onSolvePicture,
  onSolveGrammar,
}) => {
  const [subTab, setSubTab] = useState<BoardLabSubTab>("maps");

  // --- Board Maps State ---
  const [activeMapSetId, setActiveMapSetId] = useState<string>(BOARD_MAP_SETS[0].id);
  const [mapMode, setMapMode] = useState<"explore" | "quiz">("explore");
  const [selectedPinId, setSelectedPinId] = useState<string>(BOARD_MAP_SETS[0].pins[0].id);
  const [quizPinIndex, setQuizPinIndex] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<{
    clickedPin: BoardMapPin;
    correct: boolean;
  } | null>(null);

  // --- Picture Questions State ---
  const [picSubjectFilter, setPicSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [selectedPicId, setSelectedPicId] = useState<string>(PICTURE_QUESTIONS[0].id);
  const [picSelectedOptions, setPicSelectedOptions] = useState<Record<string, number>>({});
  const [picRevealSubs, setPicRevealSubs] = useState<Record<string, boolean>>({});

  // --- Grammar Lab State ---
  const [gramCatFilter, setGramCatFilter] = useState<GrammarCategoryId | "all">("all");
  const [gramDiffFilter, setGramDiffFilter] = useState<
    "all" | "Foundation" | "Board Standard" | "Honours"
  >("all");
  const [gramSearch, setGramSearch] = useState("");
  const [selectedGramId, setSelectedGramId] = useState<string>(GRAMMAR_EXERCISES[0].id);
  const [gramSelectedOptions, setGramSelectedOptions] = useState<Record<string, number>>({});
  const [gramTypedInputs, setGramTypedInputs] = useState<Record<string, string>>({});
  const [gramTypedResult, setGramTypedResult] = useState<Record<string, "correct" | "wrong">>({});
  const [gramShowHint, setGramShowHint] = useState<Record<string, boolean>>({});

  const totalPinsCount = useMemo(
    () => BOARD_MAP_SETS.reduce((sum, s) => sum + s.pins.length, 0),
    []
  );

  // Derived active map set & pin
  const activeMapSet = useMemo(
    () => BOARD_MAP_SETS.find((s) => s.id === activeMapSetId) ?? BOARD_MAP_SETS[0],
    [activeMapSetId]
  );

  const activePin = useMemo(
    () => activeMapSet.pins.find((p) => p.id === selectedPinId) ?? activeMapSet.pins[0],
    [activeMapSet, selectedPinId]
  );

  const quizTargetPin = activeMapSet.pins[quizPinIndex % activeMapSet.pins.length];

  const handleSelectMapSet = (setId: string) => {
    const nextSet = BOARD_MAP_SETS.find((s) => s.id === setId) ?? BOARD_MAP_SETS[0];
    setActiveMapSetId(nextSet.id);
    setSelectedPinId(nextSet.pins[0].id);
    setQuizPinIndex(0);
    setQuizFeedback(null);
  };

  const handlePinClick = (pin: BoardMapPin) => {
    setSelectedPinId(pin.id);
    if (mapMode === "quiz") {
      const isCorrect = pin.id === quizTargetPin.id;
      setQuizFeedback({ clickedPin: pin, correct: isCorrect });
      if (isCorrect) {
        onSolveMapPin(pin.id);
      }
    }
  };

  // Derived Picture Questions
  const filteredPictures = useMemo(() => {
    if (picSubjectFilter === "all") return PICTURE_QUESTIONS;
    return PICTURE_QUESTIONS.filter((q) => q.subjectId === picSubjectFilter);
  }, [picSubjectFilter]);

  const activePicture: PictureQuestionItem = useMemo(() => {
    return (
      filteredPictures.find((q) => q.id === selectedPicId) ??
      filteredPictures[0] ??
      PICTURE_QUESTIONS[0]
    );
  }, [filteredPictures, selectedPicId]);

  const activePicIndex = filteredPictures.findIndex((q) => q.id === activePicture.id);
  const chosenPicOption = picSelectedOptions[activePicture.id];
  const picAnswered = typeof chosenPicOption === "number";

  const handleAnswerPicture = (idx: number) => {
    setPicSelectedOptions((prev) => ({ ...prev, [activePicture.id]: idx }));
    if (idx === activePicture.correctIndex) {
      onSolvePicture(activePicture.id);
    }
  };

  // Derived Grammar Exercises
  const filteredGrammar = useMemo(() => {
    const q = gramSearch.trim().toLowerCase();
    return GRAMMAR_EXERCISES.filter((ex) => {
      if (gramCatFilter !== "all" && ex.category !== gramCatFilter) return false;
      if (gramDiffFilter !== "all" && ex.difficulty !== gramDiffFilter) return false;
      if (q) {
        const hay = `${ex.prompt} ${ex.sentence} ${ex.ruleExplanation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [gramCatFilter, gramDiffFilter, gramSearch]);

  const activeGrammar: GrammarExercise | undefined = useMemo(() => {
    if (filteredGrammar.length === 0) return undefined;
    return filteredGrammar.find((g) => g.id === selectedGramId) ?? filteredGrammar[0];
  }, [filteredGrammar, selectedGramId]);

  const activeGramIndex = activeGrammar
    ? filteredGrammar.findIndex((g) => g.id === activeGrammar.id)
    : -1;

  const handleAnswerGrammarOption = (ex: GrammarExercise, idx: number) => {
    setGramSelectedOptions((prev) => ({ ...prev, [ex.id]: idx }));
    if (idx === ex.correctIndex) {
      onSolveGrammar(ex.id);
    }
  };

  const handleCheckTypedGrammar = (ex: GrammarExercise) => {
    const val = (gramTypedInputs[ex.id] ?? "").trim().toLowerCase();
    if (!val || !ex.acceptedTextAnswers) return;
    const isOk = ex.acceptedTextAnswers.some((ans) => ans.trim().toLowerCase() === val);
    setGramTypedResult((prev) => ({ ...prev, [ex.id]: isOk ? "correct" : "wrong" }));
    if (isOk) {
      setGramSelectedOptions((prev) => ({ ...prev, [ex.id]: ex.correctIndex }));
      onSolveGrammar(ex.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + 3 Sub-Tabs */}
      <section className="cc-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#D4AF37]">
              CBSE Class 12 Visual &amp; Language Mastery · Offline Practice Suite
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
              Board Lab: Maps, Picture Questions &amp; Grammar
            </h1>
            <p className="mt-1 text-sm text-[#9BA1B0]">
              Practice every mandatory India &amp; World map pin, source/cartoon visual plate, and Class 12 English grammar rule with instant marking keys.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:flex sm:items-center">
            <div className="rounded-xl border border-white/[0.08] bg-[#191C27] px-3.5 py-2.5 text-center sm:text-left">
              <p className="text-[11px] text-[#9BA1B0]">Map Pins</p>
              <p className="font-mono-data text-base font-bold text-[#10B981]">
                {progress.mapsSolved.length}/{totalPinsCount}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#191C27] px-3.5 py-2.5 text-center sm:text-left">
              <p className="text-[11px] text-[#9BA1B0]">Picture Qs</p>
              <p className="font-mono-data text-base font-bold text-[#38BDF8]">
                {progress.picturesSolved.length}/{PICTURE_QUESTIONS.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#191C27] px-3.5 py-2.5 text-center sm:text-left">
              <p className="text-[11px] text-[#9BA1B0]">Grammar</p>
              <p className="font-mono-data text-base font-bold text-[#F472B6]">
                {progress.grammarSolved.length}/{GRAMMAR_EXERCISES.length}
              </p>
            </div>
          </div>
        </div>

        {/* Sub-module Switcher */}
        <div
          role="tablist"
          aria-label="Board Lab modules"
          className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4"
        >
          {[
            {
              id: "maps" as BoardLabSubTab,
              label: `All Board Maps (${BOARD_MAP_SETS.length} Sets · ${totalPinsCount} Pins)`,
              icon: MapPin,
            },
            {
              id: "pictures" as BoardLabSubTab,
              label: `Picture-Based Questions (${PICTURE_QUESTIONS.length})`,
              icon: ImageIcon,
            },
            {
              id: "grammar" as BoardLabSubTab,
              label: `Grammar Practice (${GRAMMAR_EXERCISES.length})`,
              icon: BookOpenCheck,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0B0F]"
                    : "border-white/[0.1] bg-[#191C27] text-[#9BA1B0] hover:border-[#D4AF37]/40 hover:text-[#F4F5F7]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SUB-TAB 1: ALL CBSE BOARD MAPS                                        */}
      {/* ===================================================================== */}
      {subTab === "maps" && (
        <div className="space-y-4">
          {/* Map Set Picker */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {BOARD_MAP_SETS.map((set) => {
              const cfg = SUBJECT_MAP[set.subjectId];
              const isSelected = set.id === activeMapSet.id;
              const solvedInSet = set.pins.filter((p) => progress.mapsSolved.includes(p.id)).length;
              return (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => handleSelectMapSet(set.id)}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#D4AF37] bg-[#D4AF37]/10"
                      : "border-white/[0.08] bg-[#12141C] hover:border-white/25 hover:bg-[#191C27]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono-data text-[11px]">
                    <span style={{ color: cfg.accentHex }}>
                      {cfg.shortName} · {set.chapterRef}
                    </span>
                    <span className="text-[#9BA1B0]">
                      {solvedInSet}/{set.pins.length}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#F4F5F7] line-clamp-1">{set.title}</p>
                </button>
              );
            })}
          </div>

          {/* Map Workspace */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Interactive Map Frame */}
            <section className="cc-card rounded-2xl p-4 sm:p-5 lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#F4F5F7]">{activeMapSet.title}</h2>
                  <p className="text-xs text-[#9BA1B0]">{activeMapSet.subtitle}</p>
                </div>

                {/* Study vs Quiz Mode Switch */}
                <div className="flex items-center rounded-xl border border-white/[0.1] bg-[#0A0B0F] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMapMode("explore");
                      setQuizFeedback(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      mapMode === "explore"
                        ? "bg-[#D4AF37] text-[#0A0B0F]"
                        : "text-[#9BA1B0] hover:text-[#F4F5F7]"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Study Pins
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMapMode("quiz");
                      setQuizFeedback(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      mapMode === "quiz"
                        ? "bg-[#38BDF8] text-[#0A0B0F]"
                        : "text-[#9BA1B0] hover:text-[#F4F5F7]"
                    }`}
                  >
                    <Target className="h-3.5 w-3.5" />
                    Locate Quiz
                  </button>
                </div>
              </div>

              {/* Quiz Prompt Bar */}
              {mapMode === "quiz" && (
                <div className="mb-3 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-data text-[11px] font-semibold text-[#38BDF8]">
                      PIN LOCATOR {quizPinIndex + 1}/{activeMapSet.pins.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizPinIndex((i) => (i + 1) % activeMapSet.pins.length);
                        setQuizFeedback(null);
                      }}
                      className="text-xs font-semibold text-[#F4F5F7] underline decoration-white/30 underline-offset-4 hover:text-[#D4AF37] cursor-pointer"
                    >
                      Next Prompt
                    </button>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#F4F5F7]">
                    {quizTargetPin.boardPrompt}
                  </p>
                  {quizFeedback && (
                    <div
                      className={`mt-2 flex items-center gap-2 text-xs font-semibold ${
                        quizFeedback.correct ? "text-[#10B981]" : "text-[#F59E0B]"
                      }`}
                    >
                      {quizFeedback.correct ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0" />
                      )}
                      <span>
                        {quizFeedback.correct
                          ? `Correct! ${quizFeedback.clickedPin.name} (${quizFeedback.clickedPin.region}) — +20 XP`
                          : `You clicked ${quizFeedback.clickedPin.name} (${quizFeedback.clickedPin.region}). Try another pin on the map!`}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* SVG Canvas + Clickable Pins Overlay */}
              <div
                className={`relative mx-auto w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0E16] ${
                  activeMapSet.scope === "world" ? "aspect-[16/10]" : "aspect-square max-w-[560px]"
                }`}
              >
                {activeMapSet.scope === "world" ? (
                  <WorldBoardMapSvg />
                ) : (
                  <IndiaBoardMapSvg
                    showHistoricalNw={
                      activeMapSet.id === "map-hist-harappan" ||
                      activeMapSet.id === "map-hist-ashoka-mahajanapada" ||
                      activeMapSet.id === "map-hist-medieval-vijayanagara"
                    }
                  />
                )}

                {/* Numbered Pins */}
                {activeMapSet.pins.map((pin, idx) => {
                  const isActive = pin.id === activePin.id && mapMode === "explore";
                  const isSolved = progress.mapsSolved.includes(pin.id);
                  const isQuizCorrect =
                    mapMode === "quiz" && quizFeedback?.correct && quizFeedback.clickedPin.id === pin.id;

                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => handlePinClick(pin)}
                      aria-label={mapMode === "quiz" ? `Map pin ${idx + 1}` : `${idx + 1}. ${pin.name}`}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                        isActive || isQuizCorrect ? "z-20 scale-125" : "z-10 hover:z-20 hover:scale-110"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono-data text-[10px] font-extrabold shadow-lg ${
                          isQuizCorrect
                            ? "border-[#10B981] bg-[#10B981] text-[#0A0B0F]"
                            : isActive
                              ? "border-[#F4F5F7] bg-[#D4AF37] text-[#0A0B0F]"
                              : isSolved
                                ? "border-[#10B981]/80 bg-[#10B981]/25 text-[#6EE7B7]"
                                : "border-[#D4AF37]/80 bg-[#12141C]/95 text-[#F4F5F7]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      {mapMode === "explore" && (
                        <span
                          className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-[#0A0B0F]/95 px-1.5 py-0.5 text-[10px] font-semibold text-[#F4F5F7] shadow border border-white/15 ${
                            isActive ? "block" : "hidden group-hover:block"
                          }`}
                        >
                          {pin.name}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Right: Pin Dossier & Quick Pin Index */}
            <section className="cc-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-5">
              <div className="space-y-4">
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#191C27] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-data text-xs font-semibold text-[#D4AF37]">
                      {activePin.category} · {activePin.region}
                    </span>
                    {progress.mapsSolved.includes(activePin.id) && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Reviewed
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 text-lg font-extrabold text-[#F4F5F7]">
                    {mapMode === "quiz" ? "Selected Pin Info" : activePin.name}
                  </h3>

                  {mapMode === "explore" ? (
                    <>
                      <p className="mt-2 text-sm leading-relaxed text-[#E5E7EB]">
                        {activePin.ncertFact}
                      </p>
                      <div className="mt-3 rounded-lg border border-white/[0.08] bg-[#0A0B0F]/70 p-3">
                        <p className="text-[11px] font-semibold text-[#38BDF8]">
                          CBSE Exam Identification Prompt
                        </p>
                        <p className="mt-0.5 text-xs text-[#9BA1B0]">{activePin.boardPrompt}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSolveMapPin(activePin.id)}
                        disabled={progress.mapsSolved.includes(activePin.id)}
                        className={`mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                          progress.mapsSolved.includes(activePin.id)
                            ? "border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981] cursor-default"
                            : "bg-[#D4AF37] text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer"
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {progress.mapsSolved.includes(activePin.id)
                          ? "Pin Marked Reviewed"
                          : "Mark Pin Reviewed (+20 XP)"}
                      </button>
                    </>
                  ) : (
                    <p className="mt-2 text-xs leading-relaxed text-[#9BA1B0]">
                      Click any numbered marker on the outline map to locate{" "}
                      <strong className="text-[#F4F5F7]">{quizTargetPin.category}</strong>. Correct clicks automatically mark the pin mastered and award +20 XP.
                    </p>
                  )}
                </div>

                {/* All Pins in Set List */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-bold text-[#9BA1B0]">
                      {mapMode === "quiz"
                        ? "Map Coordinates Legend (Names Hidden During Quiz)"
                        : `All ${activeMapSet.pins.length} Map Locations`}
                    </p>
                  </div>
                  <div className="grid max-h-[300px] grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                    {activeMapSet.pins.map((pin, idx) => {
                      const reviewed = progress.mapsSolved.includes(pin.id);
                      const selected = pin.id === activePin.id;
                      return (
                        <button
                          key={pin.id}
                          type="button"
                          onClick={() => handlePinClick(pin)}
                          className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                            selected && mapMode === "explore"
                              ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F4F5F7]"
                              : reviewed
                                ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#6EE7B7]"
                                : "border-white/[0.08] bg-[#191C27] text-[#E5E7EB] hover:border-white/25"
                          }`}
                        >
                          <span className="font-mono-data font-bold text-[#D4AF37]">
                            {idx + 1}.
                          </span>
                          <span className="truncate font-semibold">
                            {mapMode === "quiz" ? `Pin #${idx + 1} (${pin.region})` : pin.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 2: PICTURE-BASED QUESTIONS                                    */}
      {/* ===================================================================== */}
      {subTab === "pictures" && (
        <div className="space-y-4">
          {/* Subject Filter Strip */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all" as const, label: `All Visual Plates (${PICTURE_QUESTIONS.length})` },
              { id: "history" as const, label: "History (027)" },
              { id: "polsci" as const, label: "Pol Sci (028)" },
              { id: "geography" as const, label: "Geography (029)" },
              { id: "pe" as const, label: "Physical Ed (048)" },
            ].map((item) => {
              const active = picSubjectFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPicSubjectFilter(item.id);
                    const first =
                      item.id === "all"
                        ? PICTURE_QUESTIONS[0]
                        : PICTURE_QUESTIONS.find((q) => q.subjectId === item.id);
                    if (first) setSelectedPicId(first.id);
                  }}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    active
                      ? "border-[#38BDF8] bg-[#38BDF8] text-[#0A0B0F]"
                      : "border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Picker List */}
            <aside className="cc-card rounded-2xl p-4 lg:col-span-4">
              <p className="mb-2.5 text-xs font-bold text-[#9BA1B0]">
                Visual Question Bank ({filteredPictures.length})
              </p>
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                {filteredPictures.map((q, idx) => {
                  const cfg = SUBJECT_MAP[q.subjectId];
                  const active = q.id === activePicture.id;
                  const solved = progress.picturesSolved.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedPicId(q.id)}
                      className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#D4AF37] bg-[#D4AF37]/12"
                          : "border-white/[0.08] bg-[#191C27] hover:border-white/25"
                      }`}
                    >
                      <span className="mt-0.5 font-mono-data text-xs font-bold text-[#D4AF37]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-data">
                          <span style={{ color: cfg.accentHex }}>{cfg.shortName}</span>
                          {solved && (
                            <span className="inline-flex items-center gap-1 text-[#10B981]">
                              <CheckCircle2 className="h-3 w-3" /> Solved
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-bold text-[#F4F5F7] line-clamp-2">
                          {q.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Interactive Visual Question Card */}
            <section className="cc-card rounded-2xl p-5 lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div>
                  <p className="font-mono-data text-xs font-semibold text-[#D4AF37]">
                    {activePicture.chapterRef}
                  </p>
                  <h2 className="mt-0.5 text-lg font-extrabold text-[#F4F5F7]">
                    {activePicture.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activePicIndex <= 0}
                    onClick={() =>
                      activePicIndex > 0 && setSelectedPicId(filteredPictures[activePicIndex - 1].id)
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <button
                    type="button"
                    disabled={activePicIndex >= filteredPictures.length - 1}
                    onClick={() =>
                      activePicIndex < filteredPictures.length - 1 &&
                      setSelectedPicId(filteredPictures[activePicIndex + 1].id)
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                  >
                    Next <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* SVG Visual Plate */}
              <div className="space-y-2">
                <PicturePlateSvg visualId={activePicture.visualId} />
                <p className="text-xs italic text-[#9BA1B0]">{activePicture.caption}</p>
              </div>

              {/* Question & 4 Options */}
              <div className="space-y-3">
                <p className="text-sm font-bold leading-relaxed text-[#F4F5F7]">
                  {activePicture.question}
                </p>

                <div className="grid grid-cols-1 gap-2.5">
                  {activePicture.options.map((opt, idx) => {
                    const isPicked = chosenPicOption === idx;
                    const isRight = idx === activePicture.correctIndex;
                    let cls =
                      "border-white/[0.1] bg-[#191C27] text-[#E5E7EB] hover:border-[#D4AF37]/50";
                    if (picAnswered) {
                      if (isRight) {
                        cls = "border-[#10B981] bg-[#10B981]/15 text-[#6EE7B7]";
                      } else if (isPicked) {
                        cls = "border-[#EF4444] bg-[#EF4444]/15 text-[#FCA5A5]";
                      } else {
                        cls = "border-white/[0.06] bg-[#12141C] text-[#9BA1B0]";
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerPicture(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                      >
                        <span className="font-mono-data font-extrabold text-[#D4AF37]">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Explanation & Board Tip */}
              {picAnswered && (
                <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#10B981]">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>
                      {chosenPicOption === activePicture.correctIndex
                        ? "Accurate Analysis (+20 XP)"
                        : "NCERT Visual Answer Key"}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#E5E7EB]">
                    {activePicture.explanation}
                  </p>
                  <p className="border-t border-white/[0.1] pt-2 text-xs text-[#D4AF37]">
                    <strong>Examiner Scoring Tip:</strong> {activePicture.boardTip}
                  </p>
                </div>
              )}

              {/* Sub-questions Toggle */}
              <div className="border-t border-white/[0.08] pt-3">
                <button
                  type="button"
                  onClick={() =>
                    setPicRevealSubs((prev) => ({
                      ...prev,
                      [activePicture.id]: !prev[activePicture.id],
                    }))
                  }
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#191C27] px-3.5 py-2 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/45 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>
                    {picRevealSubs[activePicture.id]
                      ? "Hide Board Sub-Questions"
                      : `Reveal ${activePicture.subQuestions.length} Board Viva / 1-Mark Sub-Questions`}
                  </span>
                </button>

                {picRevealSubs[activePicture.id] && (
                  <div className="mt-3 space-y-2.5">
                    {activePicture.subQuestions.map((sub, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-white/[0.08] bg-[#191C27] p-3 text-xs"
                      >
                        <p className="font-bold text-[#F4F5F7]">
                          Q{i + 1}. {sub.prompt}
                        </p>
                        <p className="mt-1 text-[#6EE7B7]">Ans: {sub.answer}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-TAB 3: GRAMMAR PRACTICE                                           */}
      {/* ===================================================================== */}
      {subTab === "grammar" && (
        <div className="space-y-4">
          {/* Category Filter + Search + Difficulty */}
          <section className="cc-card rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setGramCatFilter("all")}
                className={`min-h-[36px] rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  gramCatFilter === "all"
                    ? "border-[#F472B6] bg-[#F472B6] text-[#0A0B0F]"
                    : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
                }`}
              >
                All Topics ({GRAMMAR_EXERCISES.length})
              </button>
              {GRAMMAR_CATEGORIES.map((cat) => {
                const active = gramCatFilter === cat.id;
                const count = GRAMMAR_EXERCISES.filter((e) => e.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setGramCatFilter(cat.id)}
                    className={`min-h-[36px] rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      active
                        ? "border-[#F472B6] bg-[#F472B6] text-[#0A0B0F]"
                        : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9BA1B0]" />
                <input
                  type="search"
                  value={gramSearch}
                  onChange={(e) => setGramSearch(e.target.value)}
                  placeholder="Search grammar rules, tenses, speech, clauses..."
                  className="min-h-[38px] w-full rounded-xl border border-white/[0.1] bg-[#0A0B0F] pl-9 pr-3 text-xs text-[#F4F5F7] placeholder:text-[#9BA1B0] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "Foundation", "Board Standard", "Honours"] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setGramDiffFilter(diff)}
                    className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                      gramDiffFilter === diff
                        ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]"
                        : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
                    }`}
                  >
                    {diff === "all" ? "All Levels" : diff}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {filteredGrammar.length === 0 || !activeGrammar ? (
            <div className="cc-card rounded-2xl p-8 text-center">
              <p className="text-sm font-semibold text-[#F4F5F7]">
                No grammar drills match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setGramCatFilter("all");
                  setGramDiffFilter("all");
                  setGramSearch("");
                }}
                className="mt-3 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#0A0B0F] cursor-pointer"
              >
                Reset Grammar Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Left Exercise Queue */}
              <aside className="cc-card rounded-2xl p-4 lg:col-span-4">
                <p className="mb-2.5 text-xs font-bold text-[#9BA1B0]">
                  Drill Queue ({filteredGrammar.length})
                </p>
                <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                  {filteredGrammar.map((ex, idx) => {
                    const cat = GRAMMAR_CATEGORIES.find((c) => c.id === ex.category);
                    const solved = progress.grammarSolved.includes(ex.id);
                    const active = ex.id === activeGrammar.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setSelectedGramId(ex.id)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                          active
                            ? "border-[#D4AF37] bg-[#D4AF37]/12"
                            : "border-white/[0.08] bg-[#191C27] hover:border-white/25"
                        }`}
                      >
                        <span className="mt-0.5 font-mono-data text-xs font-bold text-[#F472B6]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 font-mono-data text-[10px]">
                            <span className="text-[#9BA1B0]">{cat?.label}</span>
                            {solved && (
                              <span className="inline-flex items-center gap-1 text-[#10B981]">
                                <CheckCircle2 className="h-3 w-3" /> Done
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-[#F4F5F7] line-clamp-2">
                            {ex.sentence}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Right Active Grammar Drill Workspace */}
              <section className="cc-card rounded-2xl p-5 lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono-data text-xs">
                      <span className="font-semibold text-[#F472B6]">
                        {GRAMMAR_CATEGORIES.find((c) => c.id === activeGrammar.category)?.label}
                      </span>
                      <span className="text-white/25" aria-hidden="true">·</span>
                      <span className="text-[#D4AF37]">{activeGrammar.difficulty}</span>
                    </div>
                    <h2 className="mt-1 text-base font-extrabold text-[#F4F5F7]">
                      {activeGrammar.prompt}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={activeGramIndex <= 0}
                      onClick={() =>
                        activeGramIndex > 0 &&
                        setSelectedGramId(filteredGrammar[activeGramIndex - 1].id)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" /> Prev
                    </button>
                    <button
                      type="button"
                      disabled={activeGramIndex >= filteredGrammar.length - 1}
                      onClick={() =>
                        activeGramIndex < filteredGrammar.length - 1 &&
                        setSelectedGramId(filteredGrammar[activeGramIndex + 1].id)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#191C27] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] disabled:opacity-40 cursor-pointer"
                    >
                      Next <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Target Sentence Display */}
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0B0E16] p-4">
                  <p className="font-mono-data text-sm leading-relaxed text-[#F4F5F7] sm:text-base">
                    {activeGrammar.sentence}
                  </p>
                  {activeGrammar.hint && (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setGramShowHint((prev) => ({
                            ...prev,
                            [activeGrammar.id]: !prev[activeGrammar.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline cursor-pointer"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        <span>
                          {gramShowHint[activeGrammar.id] ? activeGrammar.hint : "Show Grammar Hint"}
                        </span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Optional Direct Fill-in Box for Editing & Cloze */}
                {activeGrammar.acceptedTextAnswers && activeGrammar.acceptedTextAnswers.length > 0 && (
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      value={gramTypedInputs[activeGrammar.id] ?? ""}
                      onChange={(e) =>
                        setGramTypedInputs((prev) => ({
                          ...prev,
                          [activeGrammar.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCheckTypedGrammar(activeGrammar);
                      }}
                      placeholder="Optional: Type exact fix / blank answer directly..."
                      className="min-h-[40px] flex-1 rounded-xl border border-white/[0.12] bg-[#0A0B0F] px-3.5 text-xs font-mono-data text-[#F4F5F7] placeholder:text-[#9BA1B0] focus:border-[#D4AF37] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleCheckTypedGrammar(activeGrammar)}
                      className="min-h-[40px] rounded-xl bg-[#38BDF8] px-4 py-2 text-xs font-bold text-[#0A0B0F] hover:bg-[#60CAFA] cursor-pointer whitespace-nowrap"
                    >
                      Verify Typed Answer
                    </button>
                    {gramTypedResult[activeGrammar.id] === "wrong" && (
                      <span className="text-xs font-semibold text-[#F59E0B]">
                        Try again or pick below
                      </span>
                    )}
                  </div>
                )}

                {/* 4 Options */}
                <div className="grid grid-cols-1 gap-2.5">
                  {activeGrammar.options.map((opt, idx) => {
                    const picked = gramSelectedOptions[activeGrammar.id];
                    const answered = typeof picked === "number";
                    const isRight = idx === activeGrammar.correctIndex;
                    const isPicked = picked === idx;
                    let cls =
                      "border-white/[0.1] bg-[#191C27] text-[#E5E7EB] hover:border-[#D4AF37]/50";
                    if (answered) {
                      if (isRight) {
                        cls = "border-[#10B981] bg-[#10B981]/15 text-[#6EE7B7]";
                      } else if (isPicked) {
                        cls = "border-[#EF4444] bg-[#EF4444]/15 text-[#FCA5A5]";
                      } else {
                        cls = "border-white/[0.06] bg-[#12141C] text-[#9BA1B0]";
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerGrammarOption(activeGrammar, idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                      >
                        <span className="font-mono-data font-extrabold text-[#F472B6]">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Rule Explanation */}
                {typeof gramSelectedOptions[activeGrammar.id] === "number" && (
                  <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 p-4 space-y-1.5">
                    <p className="text-xs font-bold text-[#10B981]">
                      {gramSelectedOptions[activeGrammar.id] === activeGrammar.correctIndex
                        ? "Grammar Rule Mastered (+20 XP)"
                        : "Grammar Rule Breakdown"}
                    </p>
                    <p className="text-xs leading-relaxed text-[#E5E7EB]">
                      {activeGrammar.ruleExplanation}
                    </p>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
