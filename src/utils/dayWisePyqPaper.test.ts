import test from "node:test";
import assert from "node:assert/strict";
import { ALL_COMMAND_CHAPTERS, BUILTIN_PYQ_BANK } from "../data/commandData";
import { SUBJECT_MAP } from "../types/command";
import { ensureDailyPyqSlots, generateStudyPlan2027 } from "./commandPlanner";
import {
  buildDayWisePyqSchedule,
  getAttachedPyqsForTask,
  getDayWisePaperForDate,
  getPaperCompletionStats,
  resolveAttachedPyqsForTopic,
} from "./dayWisePyqPaper";

test("buildDayWisePyqSchedule arranges 1 real paper per day for all 86 days and covers all 330 PYQs in Round 1", () => {
  const schedule = buildDayWisePyqSchedule(BUILTIN_PYQ_BANK);
  assert.equal(schedule.length, 86);
  assert.equal(schedule[0].dayNumber, 1);
  assert.equal(schedule[0].date, "2027-01-01");
  assert.equal(schedule[85].dayNumber, 86);
  assert.equal(schedule[85].date, "2027-03-27");

  // Round 1 (Days 1–30) must include every single unique (subject × year) paper
  // and cover all 330 unique questions with zero duplicates.
  const round1 = schedule.slice(0, 30);
  const paperKeys = new Set<string>();
  const seenQuestionIds = new Set<string>();
  for (const paper of round1) {
    assert.equal(paper.round, 1);
    const key = `${paper.subjectId}::${paper.yearLabel}`;
    assert.ok(!paperKeys.has(key), `Duplicate Round 1 paper: ${key}`);
    paperKeys.add(key);
    assert.ok(paper.questions.length >= 4, `Paper too small: ${paper.paperTitle}`);
    assert.equal(paper.totalMarks, paper.questions.reduce((s, q) => s + q.marks, 0));
    // Section A (MCQs) must precede Section B (Blueprints)
    let seenBlueprint = false;
    for (const q of paper.questions) {
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question in Round 1: ${q.id}`);
      seenQuestionIds.add(q.id);
      if (q.type === "blueprint") seenBlueprint = true;
      if (seenBlueprint) assert.equal(q.type, "blueprint", "MCQs must appear before Blueprints");
    }
  }
  assert.equal(paperKeys.size, 30);
  assert.equal(seenQuestionIds.size, 330);

  // Rounds 2 & 3 never assign a subject after its 2027 board exam date has passed
  for (const paper of schedule.slice(30)) {
    assert.ok(
      SUBJECT_MAP[paper.subjectId].boardDate >= paper.date,
      `Scheduled ${paper.subjectId} after board date on ${paper.date}`
    );
  }
});

test("getPaperCompletionStats computes solved count and completion flag accurately", () => {
  const schedule = buildDayWisePyqSchedule(BUILTIN_PYQ_BANK);
  const day1 = schedule[0];
  const empty = getPaperCompletionStats(day1, new Set());
  assert.equal(empty.solved, 0);
  assert.equal(empty.complete, false);
  assert.equal(empty.pct, 0);

  const partial = getPaperCompletionStats(day1, new Set([day1.questions[0].id]));
  assert.equal(partial.solved, 1);
  assert.equal(partial.complete, false);

  const full = getPaperCompletionStats(day1, new Set(day1.questions.map((q) => q.id)));
  assert.equal(full.solved, day1.questions.length);
  assert.equal(full.complete, true);
  assert.equal(full.pct, 100);
});

test("Every chapter and daily Morning/Evening PYQ task resolves real attached PYQs and a day paper", () => {
  const schedule = buildDayWisePyqSchedule(BUILTIN_PYQ_BANK);
  const resolver = (sub: typeof ALL_COMMAND_CHAPTERS[number]["subjectId"], chId: string | undefined, title: string) =>
    resolveAttachedPyqsForTopic(sub, chId, title, BUILTIN_PYQ_BANK, ALL_COMMAND_CHAPTERS).map((q) => q.id);

  // Every single one of the 71 chapters resolves >= 3 chapter-matched PYQs
  for (const ch of ALL_COMMAND_CHAPTERS) {
    const matched = resolveAttachedPyqsForTopic(
      ch.subjectId,
      ch.chapterId,
      ch.title,
      BUILTIN_PYQ_BANK,
      ALL_COMMAND_CHAPTERS
    );
    assert.ok(matched.length >= 3, `Expected >= 3 PYQs for ${ch.chapterId}, got ${matched.length}`);
    assert.ok(matched.every((q) => q.subjectId === ch.subjectId));
  }

  // Generated plan attaches PYQ IDs on every Morning and Evening task and maps to a day paper
  const plan = generateStudyPlan2027(
    ALL_COMMAND_CHAPTERS.map((ch) => ({
      chapterId: ch.chapterId,
      subjectId: ch.subjectId,
      title: `Ch. ${ch.chapterNumber}: ${ch.title}`,
    })),
    "2027-01-01",
    "2027-03-27",
    resolver
  );

  for (const day of plan) {
    const paper = getDayWisePaperForDate(schedule, day.date);
    assert.ok(paper, `Missing day paper for ${day.date}`);
    const pyqTasks = day.tasks.filter((t) => t.kind === "pyq");
    assert.equal(pyqTasks.length, 2);
    for (const t of pyqTasks) {
      assert.ok(Array.isArray(t.attachedPyqIds) && t.attachedPyqIds.length > 0);
      const resolved = getAttachedPyqsForTask(t, BUILTIN_PYQ_BANK, ALL_COMMAND_CHAPTERS);
      assert.equal(resolved.length, t.attachedPyqIds.length);
    }
  }

  // Legacy saved PYQ task without attachedPyqIds still gets backfilled cleanly
  const migrated = ensureDailyPyqSlots(
    [
      {
        date: "2027-01-01",
        phase: "Pre-Board 2 Sprint",
        tasks: [
          {
            id: "legacy-morning",
            subjectId: "history",
            chapterId: "ch-1",
            title: "Morning PYQ · Ch. 1: Bricks, Beads and Bones",
            kind: "pyq",
            slot: "morning",
            durationMinutes: 30,
            completed: false,
          },
        ],
      },
    ],
    resolver
  );
  assert.ok((migrated[0].tasks[0].attachedPyqIds?.length ?? 0) >= 6);
});
