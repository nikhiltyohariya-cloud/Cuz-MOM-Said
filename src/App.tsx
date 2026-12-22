import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ALL_CHAPTER_MIND_MAPS,
  ALL_COMMAND_CHAPTERS,
  BUILTIN_EXPLAINER_TOPICS,
  BUILTIN_FLASHCARDS,
  BUILTIN_PYQ_BANK,
} from "./data/commandData";
import type {
  AchievementUnlockLog,
  BoardLabProgress,
  BoardsSubjectId,
  CommandBackupPayload,
  CommandProgressStats,
  CommandSettings,
  CommandTabId,
  FlashcardSrsState,
  FocusSessionLog,
  PlannerDay,
  PlannerTask,
  PyqAttempt,
  TopicJsonSchema,
  VaultPdfRecord,
} from "./types/command";
import { getTodayIstIso } from "./utils/commandDates";
import { ensureDailyPyqSlots, generateStudyPlan2027 } from "./utils/commandPlanner";
import { getDeckStats, reviewFlashcard, type SrsGrade } from "./utils/commandSrs";
import { commandStorage, DEFAULT_SETTINGS } from "./utils/commandStorage";
import {
  clearCustomTopicsFromDb,
  deleteCustomTopicFromDb,
  deleteVaultPdfFromDb,
  listCustomTopicsFromDb,
  listVaultPdfsFromDb,
  saveCustomTopicToDb,
  saveVaultPdfToDb,
} from "./utils/commandVaultDb";
import { evaluateNewUnlocks } from "./utils/commandXp";
import {
  loadBundledAudioManifest,
  type BundledAudioManifest,
} from "./utils/offlineAudioStore";
import {
  buildDayWisePyqSchedule,
  getAttachedPyqsForTask,
  getDayWisePaperForDate,
  resolveAttachedPyqsForTopic,
} from "./utils/dayWisePyqPaper";
import type { ChatStudyContext } from "./utils/chatTutor";
import { COMMAND_TABS, TopCommandBar } from "./components/command/TopCommandBar";
import { OpeningPage } from "./components/command/OpeningPage";
import { FocusTimerModal } from "./components/command/FocusTimerModal";
import { StudyChatbotDrawer } from "./components/command/StudyChatbotDrawer";
import { OverviewView } from "./components/command/OverviewView";
import { PlannerView } from "./components/command/PlannerView";
import { ChronoCanvasExplainer } from "./components/ChronoCanvasExplainer";
import { MindMapView } from "./components/command/MindMapView";
import { FlashcardsView } from "./components/command/FlashcardsView";
import { PyqSolverView } from "./components/command/PyqSolverView";
import { BoardLabView } from "./components/command/BoardLabView";
import { VaultView } from "./components/command/VaultView";

function resolvePlanPyqIds(
  subjectId: BoardsSubjectId,
  chapterId: string | undefined,
  title: string
): string[] {
  return resolveAttachedPyqsForTopic(
    subjectId,
    chapterId,
    title,
    BUILTIN_PYQ_BANK,
    ALL_COMMAND_CHAPTERS
  ).map((q) => q.id);
}

const PLAN_CHAPTER_SEEDS = ALL_COMMAND_CHAPTERS.map((ch) => ({
  chapterId: ch.chapterId,
  subjectId: ch.subjectId,
  title: `Ch. ${ch.chapterNumber}: ${ch.title}`,
}));

function buildInitialPlan(): PlannerDay[] {
  const saved = commandStorage.loadPlannerDays();
  if (saved && saved.length > 0) {
    return ensureDailyPyqSlots(saved, resolvePlanPyqIds, PLAN_CHAPTER_SEEDS);
  }
  return generateStudyPlan2027(
    PLAN_CHAPTER_SEEDS,
    "2027-01-01",
    "2027-03-27",
    resolvePlanPyqIds
  );
}

function downloadJsonFile(filename: string, jsonContent: string): void {
  const blob = new Blob([jsonContent], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [showOpening, setShowOpening] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return new URLSearchParams(window.location.search).get("autostart") !== "1";
  });
  const [activeTab, setActiveTab] = useState<CommandTabId>("overview");
  const [explainerPreset, setExplainerPreset] = useState<BoardsSubjectId | "all">("all");
  const [explainerPresetNonce, setExplainerPresetNonce] = useState(0);
  const [pyqPreset, setPyqPreset] = useState<{
    subjectId: BoardsSubjectId | "all";
    mode?: "practice" | "daywise";
    dayDate?: string;
    questionIds?: string[];
    taskLabel?: string;
  }>({ subjectId: "all" });
  const [pyqPresetNonce, setPyqPresetNonce] = useState(0);
  const [settings, setSettings] = useState<CommandSettings>(() => commandStorage.loadSettings());
  const [masteredChapterIds, setMasteredChapterIds] = useState<string[]>(() =>
    commandStorage.loadMasteredChapters()
  );
  const [watchedTopicIds, setWatchedTopicIds] = useState<string[]>(() =>
    commandStorage.loadWatchedTopics()
  );
  const [flashcardSrs, setFlashcardSrs] = useState<Record<string, FlashcardSrsState>>(() =>
    commandStorage.loadFlashcardSrs()
  );
  const [pyqAttempts, setPyqAttempts] = useState<PyqAttempt[]>(() =>
    commandStorage.loadPyqAttempts()
  );
  const [plannerDays, setPlannerDays] = useState<PlannerDay[]>(() => buildInitialPlan());
  const [focusSessions, setFocusSessions] = useState<FocusSessionLog[]>(() =>
    commandStorage.loadFocusSessions()
  );
  const [xp, setXp] = useState<number>(() => commandStorage.loadXp());
  const [unlockHistory, setUnlockHistory] = useState<AchievementUnlockLog[]>(() =>
    commandStorage.loadUnlockHistory()
  );
  const [boardLabProgress, setBoardLabProgress] = useState<BoardLabProgress>(() =>
    commandStorage.loadBoardLabProgress()
  );

  // IndexedDB hydrated stores + inbuilt offline Kore manifest
  const [customTopics, setCustomTopics] = useState<TopicJsonSchema[]>([]);
  const [vaultPdfs, setVaultPdfs] = useState<VaultPdfRecord[]>([]);
  const [bundledManifest, setBundledManifest] = useState<BundledAudioManifest | null>(null);

  // Live Global Focus Timer & AI Study Tutor state
  const [chatOpen, setChatOpen] = useState(false);
  const [timerModalOpen, setTimerModalOpen] = useState(false);
  const [timerSubject, setTimerSubject] = useState<BoardsSubjectId>("history");
  const [timerDurationMinutes, setTimerDurationMinutes] = useState<number>(
    settings.pomodoroMinutes || 25
  );
  const [timerMode, setTimerMode] = useState<"focus" | "sprint" | "mock">("focus");
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(
    (settings.pomodoroMinutes || 25) * 60
  );
  const [timerRunning, setTimerRunning] = useState(false);

  const [toast, setToast] = useState<{ message: string; tone: "ok" | "warn" } | null>(null);

  const showToast = useCallback((message: string, tone: "ok" | "warn" = "ok") => {
    setToast({ message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  // Persist localStorage slices
  useEffect(() => commandStorage.saveSettings(settings), [settings]);
  useEffect(() => commandStorage.saveMasteredChapters(masteredChapterIds), [masteredChapterIds]);
  useEffect(() => commandStorage.saveWatchedTopics(watchedTopicIds), [watchedTopicIds]);
  useEffect(() => commandStorage.saveFlashcardSrs(flashcardSrs), [flashcardSrs]);
  useEffect(() => commandStorage.savePyqAttempts(pyqAttempts), [pyqAttempts]);
  useEffect(() => commandStorage.savePlannerDays(plannerDays), [plannerDays]);
  useEffect(() => commandStorage.saveFocusSessions(focusSessions), [focusSessions]);
  useEffect(() => commandStorage.saveXp(xp), [xp]);
  useEffect(() => commandStorage.saveUnlockHistory(unlockHistory), [unlockHistory]);
  useEffect(() => commandStorage.saveBoardLabProgress(boardLabProgress), [boardLabProgress]);

  const refreshBundledManifest = useCallback(async () => {
    const manifest = await loadBundledAudioManifest();
    if (manifest) setBundledManifest(manifest);
  }, []);

  // Hydrate IndexedDB stores and bundled Kore manifest on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [dbTopics, dbPdfs, manifest] = await Promise.all([
        listCustomTopicsFromDb(),
        listVaultPdfsFromDb(),
        loadBundledAudioManifest(),
      ]);
      if (!active) return;
      setCustomTopics(dbTopics);
      setVaultPdfs(dbPdfs);
      if (manifest) setBundledManifest(manifest);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Log completed focus session helper
  const recordFocusSession = useCallback(
    (minutes: number, subjectId: BoardsSubjectId, mode: "focus" | "sprint" | "mock") => {
      const cleanMin = Math.max(1, Math.round(minutes));
      const log: FocusSessionLog = {
        id: `focus-${Date.now()}`,
        subjectId,
        minutes: cleanMin,
        mode,
        completedAt: new Date().toISOString(),
        dateIso: getTodayIstIso(),
      };
      setFocusSessions((prev) => [log, ...prev]);
      const earned = cleanMin * 2;
      setXp((x) => x + earned);
      showToast(`Logged ${cleanMin}m focus session (+${earned} XP)`);
    },
    [showToast]
  );

  // Live 1-second timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          recordFocusSession(timerDurationMinutes, timerSubject, timerMode);
          return timerDurationMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, timerDurationMinutes, timerSubject, timerMode, recordFocusSession]);

  // Global keyboard shortcuts: 1-8 switch top bar tabs
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["1", "2", "3", "4", "5", "6", "7", "8"].includes(e.key)) {
        const tab = COMMAND_TABS[Number(e.key) - 1];
        if (tab) setActiveTab(tab.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const progressStats = useMemo<CommandProgressStats>(() => {
    const tasksDone = plannerDays.reduce(
      (sum, d) => sum + d.tasks.filter((t) => t.completed).length,
      0
    );
    const focusMinutes = focusSessions.reduce((sum, s) => sum + s.minutes, 0);
    return {
      chaptersMastered: masteredChapterIds.length,
      explainersWatched: watchedTopicIds.length,
      cardsReviewed: Object.keys(flashcardSrs).length,
      pyqSolved: pyqAttempts.length,
      plannerTasksDone: tasksDone,
      focusMinutes,
      vaultPdfsStored: vaultPdfs.length,
      voiceClipsCached: 0,
      customTopicsImported: customTopics.length,
    };
  }, [
    masteredChapterIds.length,
    watchedTopicIds.length,
    flashcardSrs,
    pyqAttempts.length,
    plannerDays,
    focusSessions,
    vaultPdfs.length,
    customTopics.length,
  ]);

  useEffect(() => {
    const { newLogs, bonusXp } = evaluateNewUnlocks(progressStats, unlockHistory);
    if (newLogs.length > 0) {
      setUnlockHistory((prev) => [...newLogs, ...prev]);
      setXp((prev) => prev + bonusXp);
      showToast(`Achievement unlocked: ${newLogs[0].title} (+${bonusXp} XP)`);
    }
  }, [progressStats]); // eslint-disable-line react-hooks/exhaustive-deps

  const allTopics = useMemo(
    () => [...customTopics, ...BUILTIN_EXPLAINER_TOPICS],
    [customTopics]
  );

  const dueCardsCount = useMemo(
    () => getDeckStats(BUILTIN_FLASHCARDS.map((c) => c.id), flashcardSrs).due,
    [flashcardSrs]
  );

  const toggleChapterMastered = useCallback((chapterId: string) => {
    setMasteredChapterIds((prev) => {
      const exists = prev.includes(chapterId);
      if (!exists) setXp((x) => x + 50);
      return exists ? prev.filter((id) => id !== chapterId) : [...prev, chapterId];
    });
  }, []);

  const markTopicWatched = useCallback((topicId: string) => {
    setWatchedTopicIds((prev) => {
      if (prev.includes(topicId)) return prev;
      setXp((x) => x + 35);
      return [...prev, topicId];
    });
  }, []);

  const handleReviewFlashcard = useCallback((cardId: string, grade: SrsGrade) => {
    setFlashcardSrs((prev) => ({
      ...prev,
      [cardId]: reviewFlashcard(prev[cardId], cardId, grade),
    }));
    setXp((x) => x + (grade >= 3 ? 15 : 8));
  }, []);

  const handleRecordPyqAttempt = useCallback((attempt: PyqAttempt) => {
    setPyqAttempts((prev) => [attempt, ...prev]);
    setXp((x) => x + (attempt.isCorrect ? 30 : 12));
  }, []);

  const handleSolveBoardMapPin = useCallback((pinId: string) => {
    setBoardLabProgress((prev) => {
      if (prev.mapsSolved.includes(pinId)) return prev;
      setXp((x) => x + 20);
      return { ...prev, mapsSolved: [...prev.mapsSolved, pinId] };
    });
  }, []);

  const handleSolveBoardPicture = useCallback((questionId: string) => {
    setBoardLabProgress((prev) => {
      if (prev.picturesSolved.includes(questionId)) return prev;
      setXp((x) => x + 20);
      return { ...prev, picturesSolved: [...prev.picturesSolved, questionId] };
    });
  }, []);

  const handleSolveBoardGrammar = useCallback((exerciseId: string) => {
    setBoardLabProgress((prev) => {
      if (prev.grammarSolved.includes(exerciseId)) return prev;
      setXp((x) => x + 20);
      return { ...prev, grammarSolved: [...prev.grammarSolved, exerciseId] };
    });
  }, []);

  const handleTogglePlannerTask = useCallback((date: string, taskId: string) => {
    let awarded = false;
    setPlannerDays((prev) =>
      prev.map((day) =>
        day.date !== date
          ? day
          : {
              ...day,
              tasks: day.tasks.map((t) => {
                if (t.id !== taskId) return t;
                if (!t.completed) awarded = true;
                return { ...t, completed: !t.completed };
              }),
            }
      )
    );
    if (awarded) setXp((x) => x + 25);
  }, []);

  const handleAddPlannerTask = useCallback(
    (date: string, task: Omit<PlannerTask, "id" | "completed">) => {
      setPlannerDays((prev) =>
        prev.map((day) =>
          day.date === date
            ? {
                ...day,
                tasks: [
                  ...day.tasks,
                  { ...task, id: `custom-${date}-${Date.now()}`, completed: false },
                ],
              }
            : day
        )
      );
      showToast("Study session added to calendar.");
    },
    [showToast]
  );

  const handleRegeneratePlan = useCallback(() => {
    setPlannerDays(
      generateStudyPlan2027(
        ALL_COMMAND_CHAPTERS.map((ch) => ({
          chapterId: ch.chapterId,
          subjectId: ch.subjectId,
          title: `Ch. ${ch.chapterNumber}: ${ch.title}`,
        })),
        "2027-01-01",
        "2027-03-27",
        resolvePlanPyqIds
      )
    );
    showToast("Regenerated conflict-free Jan 1 – Mar 27, 2027 schedule.");
  }, [showToast]);

  const handleImportCustomTopic = useCallback(
    async (topic: TopicJsonSchema) => {
      await saveCustomTopicToDb(topic);
      setCustomTopics((prev) => [topic, ...prev.filter((t) => t.topicId !== topic.topicId)]);
      setXp((x) => x + 40);
      showToast(`Imported topic: ${topic.title}`);
    },
    [showToast]
  );

  const handleDeleteCustomTopic = useCallback(
    async (topicId: string) => {
      await deleteCustomTopicFromDb(topicId);
      setCustomTopics((prev) => prev.filter((t) => t.topicId !== topicId));
      showToast("Removed custom topic.");
    },
    [showToast]
  );

  const handleAddPdf = useCallback(
    async (pdf: VaultPdfRecord) => {
      await saveVaultPdfToDb(pdf);
      setVaultPdfs((prev) => [pdf, ...prev]);
      setXp((x) => x + 20);
      showToast(`Saved PDF offline: ${pdf.name}`);
    },
    [showToast]
  );

  const handleDeletePdf = useCallback(
    async (id: string) => {
      await deleteVaultPdfFromDb(id);
      setVaultPdfs((prev) => prev.filter((p) => p.id !== id));
      showToast("Deleted PDF from vault.");
    },
    [showToast]
  );

  const handleExportBackup = useCallback(() => {
    const payload: CommandBackupPayload = {
      app: "Cuz MOM Said",
      version: 1,
      exportedAt: new Date().toISOString(),
      masteredChapterIds,
      watchedTopicIds,
      flashcardSrs,
      pyqAttempts,
      plannerDays,
      focusSessions,
      xp,
      unlockHistory,
      settings,
      customTopics,
      boardLabProgress,
    };
    downloadJsonFile("cuz-mom-said-boards-2027-backup.json", JSON.stringify(payload, null, 2));
    showToast("Exported backup JSON.");
  }, [
    boardLabProgress,
    customTopics,
    flashcardSrs,
    focusSessions,
    masteredChapterIds,
    plannerDays,
    pyqAttempts,
    settings,
    showToast,
    unlockHistory,
    watchedTopicIds,
    xp,
  ]);

  const handleImportBackup = useCallback(
    async (rawJson: string) => {
      const res = commandStorage.validateBackup(rawJson);
      if (!res.ok) {
        showToast(res.error, "warn");
        return;
      }
      const p = res.payload;
      setMasteredChapterIds(p.masteredChapterIds);
      setWatchedTopicIds(p.watchedTopicIds);
      setFlashcardSrs(p.flashcardSrs);
      setPyqAttempts(p.pyqAttempts);
      if (p.plannerDays.length > 0) {
        setPlannerDays(ensureDailyPyqSlots(p.plannerDays, resolvePlanPyqIds, PLAN_CHAPTER_SEEDS));
      }
      setFocusSessions(p.focusSessions);
      setXp(p.xp);
      setUnlockHistory(p.unlockHistory);
      setSettings(p.settings);
      if (p.boardLabProgress) setBoardLabProgress(p.boardLabProgress);
      if (p.customTopics.length > 0) {
        for (const t of p.customTopics) await saveCustomTopicToDb(t);
        setCustomTopics(p.customTopics);
      }
      showToast("Restored backup successfully.");
    },
    [showToast]
  );

  const handleResetAllData = useCallback(async () => {
    commandStorage.resetAll();
    await clearCustomTopicsFromDb();
    setMasteredChapterIds([]);
    setWatchedTopicIds([]);
    setFlashcardSrs({});
    setPyqAttempts([]);
    setFocusSessions([]);
    setXp(0);
    setUnlockHistory([]);
    setBoardLabProgress({ mapsSolved: [], picturesSolved: [], grammarSolved: [] });
    setCustomTopics([]);
    setSettings(DEFAULT_SETTINGS);
    setPlannerDays(
      generateStudyPlan2027(
        ALL_COMMAND_CHAPTERS.map((ch) => ({
          chapterId: ch.chapterId,
          subjectId: ch.subjectId,
          title: `Ch. ${ch.chapterNumber}: ${ch.title}`,
        })),
        "2027-01-01",
        "2027-03-27",
        resolvePlanPyqIds
      )
    );
    showToast("Local progress reset.");
  }, [showToast]);

  const uniquePyqSolved = useMemo(
    () => new Set(pyqAttempts.map((a) => a.questionId)).size,
    [pyqAttempts]
  );

  const dayWiseSchedule = useMemo(
    () => buildDayWisePyqSchedule(BUILTIN_PYQ_BANK),
    []
  );

  const chatStudyContext = useMemo<ChatStudyContext>(() => {
    const todayIso = getTodayIstIso();
    const targetDay =
      plannerDays.find((d) => d.date >= todayIso && d.tasks.some((t) => !t.completed)) ??
      plannerDays.find((d) => d.date >= todayIso) ??
      plannerDays[0];
    const dayPaper = targetDay ? getDayWisePaperForDate(dayWiseSchedule, targetDay.date) : undefined;
    const morningTask = targetDay?.tasks.find((t) => t.slot === "morning" && t.kind === "pyq");
    const eveningTask = targetDay?.tasks.find((t) => t.slot === "evening" && t.kind === "pyq");
    const activeTabLabel = COMMAND_TABS.find((t) => t.id === activeTab)?.label ?? "Overview";

    return {
      activeTabLabel,
      nextDayDate: targetDay?.date,
      nextDayPaperTitle: dayPaper?.paperTitle,
      morningTaskTitle: morningTask?.title,
      eveningTaskTitle: eveningTask?.title,
      masteredCount: masteredChapterIds.length,
      totalChapters: ALL_COMMAND_CHAPTERS.length,
      pyqSolvedCount: uniquePyqSolved,
      totalPyqs: BUILTIN_PYQ_BANK.length,
      dueCardsCount,
    };
  }, [
    activeTab,
    dayWiseSchedule,
    dueCardsCount,
    masteredChapterIds.length,
    plannerDays,
    uniquePyqSolved,
  ]);

  const openPyqForTask = useCallback((task: PlannerTask) => {
    const attached = getAttachedPyqsForTask(task, BUILTIN_PYQ_BANK, ALL_COMMAND_CHAPTERS);
    const cleanLabel = task.title.replace(/^(Morning|Evening) PYQ(?:\s*\([^)]+\))?\s*·\s*/i, "");
    setPyqPreset({
      subjectId: task.subjectId,
      mode: "practice",
      questionIds: attached.map((q) => q.id),
      taskLabel: cleanLabel,
    });
    setPyqPresetNonce((n) => n + 1);
    setActiveTab("pyq");
  }, []);

  const openDayWisePaper = useCallback((date: string) => {
    setPyqPreset({
      subjectId: "all",
      mode: "daywise",
      dayDate: date,
    });
    setPyqPresetNonce((n) => n + 1);
    setActiveTab("pyq");
  }, []);

  if (showOpening) {
    return (
      <OpeningPage
        xp={xp}
        masteredCount={masteredChapterIds.length}
        pyqSolvedCount={uniquePyqSolved}
        totalPyqs={BUILTIN_PYQ_BANK.length}
        onEnter={() => setShowOpening(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0B0F] text-[#F4F5F7]">
      <TopCommandBar
        activeTab={activeTab}
        xp={xp}
        timerSecondsLeft={timerSecondsLeft}
        timerRunning={timerRunning}
        chatOpen={chatOpen}
        onSelectTab={setActiveTab}
        onOpenTimerModal={() => setTimerModalOpen(true)}
        onOpenChatbot={() => setChatOpen((prev) => !prev)}
      />

      {activeTab === "explainer" ? (
        <main className="w-full">
          <ChronoCanvasExplainer
            presetSubjectId={explainerPreset}
            presetNonce={explainerPresetNonce}
            onTopicCompleted={markTopicWatched}
            onBundledCountChange={() => void refreshBundledManifest()}
          />
        </main>
      ) : (
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-7">
        {activeTab === "overview" && (
          <OverviewView
            xp={xp}
            masteredChapterIds={masteredChapterIds}
            watchedTopicIds={watchedTopicIds}
            totalTopics={allTopics.length}
            dueCardsCount={dueCardsCount}
            pyqQuestions={BUILTIN_PYQ_BANK}
            chapters={ALL_COMMAND_CHAPTERS}
            pyqAttempts={pyqAttempts}
            plannerDays={plannerDays}
            focusSessions={focusSessions}
            dailyGoalMinutes={settings.dailyFocusGoalMinutes}
            bundledAudioCount={Object.keys(bundledManifest?.clips ?? {}).length}
            vaultPdfsCount={vaultPdfs.length}
            unlockHistory={unlockHistory}
            progressStats={progressStats}
            timerSecondsLeft={timerSecondsLeft}
            timerRunning={timerRunning}
            onNavigate={setActiveTab}
            onTogglePlannerTask={handleTogglePlannerTask}
            onJumpToSubjectExplainer={(subId) => {
              setExplainerPreset(subId);
              setExplainerPresetNonce((n) => n + 1);
              setActiveTab("explainer");
            }}
            onOpenPyqTask={openPyqForTask}
            onOpenDayPaper={openDayWisePaper}
            onOpenTimerModal={() => setTimerModalOpen(true)}
            onQuickToggleTimer={() => setTimerRunning((r) => !r)}
            onShowOpening={() => setShowOpening(true)}
          />
        )}

        {activeTab === "planner" && (
          <PlannerView
            plannerDays={plannerDays}
            chapters={ALL_COMMAND_CHAPTERS}
            pyqQuestions={BUILTIN_PYQ_BANK}
            pyqAttempts={pyqAttempts}
            masteredChapterIds={masteredChapterIds}
            onToggleTask={handleTogglePlannerTask}
            onAddTask={handleAddPlannerTask}
            onRegeneratePlan={handleRegeneratePlan}
            onToggleChapterMastered={toggleChapterMastered}
            onRecordPyqAttempt={handleRecordPyqAttempt}
            onOpenPyqTask={openPyqForTask}
            onOpenDayPaper={openDayWisePaper}
          />
        )}

        {activeTab === "mindmaps" && (
          <MindMapView
            mindMaps={ALL_CHAPTER_MIND_MAPS}
            masteredChapterIds={masteredChapterIds}
            onToggleChapterMastered={toggleChapterMastered}
          />
        )}

        {activeTab === "flashcards" && (
          <FlashcardsView
            cards={BUILTIN_FLASHCARDS}
            srsMap={flashcardSrs}
            onReviewCard={handleReviewFlashcard}
          />
        )}

        {activeTab === "pyq" && (
          <PyqSolverView
            questions={BUILTIN_PYQ_BANK}
            chapters={ALL_COMMAND_CHAPTERS}
            attempts={pyqAttempts}
            plannerDays={plannerDays}
            presetSubjectId={pyqPreset.subjectId}
            presetMode={pyqPreset.mode}
            presetDayDate={pyqPreset.dayDate}
            presetQuestionIds={pyqPreset.questionIds}
            presetTaskLabel={pyqPreset.taskLabel}
            presetNonce={pyqPresetNonce}
            onTogglePlannerTask={handleTogglePlannerTask}
            onRecordAttempt={handleRecordPyqAttempt}
          />
        )}

        {activeTab === "boardlab" && (
          <BoardLabView
            progress={boardLabProgress}
            onSolveMapPin={handleSolveBoardMapPin}
            onSolvePicture={handleSolveBoardPicture}
            onSolveGrammar={handleSolveBoardGrammar}
          />
        )}

        {activeTab === "vault" && (
          <VaultView
            settings={settings}
            pdfs={vaultPdfs}
            customTopics={customTopics}
            bundledManifest={bundledManifest}
            onRefreshManifest={refreshBundledManifest}
            onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
            onAddPdf={handleAddPdf}
            onDeletePdf={handleDeletePdf}
            onDeleteCustomTopic={handleDeleteCustomTopic}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onResetAllData={handleResetAllData}
          />
        )}
      </main>
      )}

      <FocusTimerModal
        open={timerModalOpen}
        subjectId={timerSubject}
        durationMinutes={timerDurationMinutes}
        secondsLeft={timerSecondsLeft}
        running={timerRunning}
        mode={timerMode}
        onClose={() => setTimerModalOpen(false)}
        onSubjectChange={setTimerSubject}
        onSelectPreset={(mins, mode) => {
          setTimerRunning(false);
          setTimerDurationMinutes(mins);
          setTimerMode(mode);
          setTimerSecondsLeft(mins * 60);
        }}
        onToggleRun={() => setTimerRunning((r) => !r)}
        onReset={() => {
          setTimerRunning(false);
          setTimerSecondsLeft(timerDurationMinutes * 60);
        }}
        onLogCompleteNow={() => {
          setTimerRunning(false);
          const elapsedMin = Math.max(
            1,
            Math.round((timerDurationMinutes * 60 - timerSecondsLeft) / 60) || timerDurationMinutes
          );
          recordFocusSession(elapsedMin, timerSubject, timerMode);
          setTimerSecondsLeft(timerDurationMinutes * 60);
          setTimerModalOpen(false);
        }}
      />

      <StudyChatbotDrawer
        open={chatOpen}
        studyContext={chatStudyContext}
        onClose={() => setChatOpen(false)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`no-print fixed top-20 right-5 z-50 flex items-center gap-3 rounded-lg border px-4 py-2.5 text-xs font-semibold shadow-xl ${
            toast.tone === "warn"
              ? "border-[#F59E0B]/50 bg-[#191C27] text-[#FCD34D]"
              : "border-[#10B981]/50 bg-[#191C27] text-[#6EE7B7]"
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer leading-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
