import test from "node:test";
import assert from "node:assert/strict";
import { SUBJECT_CONFIGS } from "../types/command";
import { BUILTIN_PYQ_BANK } from "../data/commandData";
import { BOARD_MAP_SETS } from "../data/boardLab/boardMapsData";
import { PICTURE_QUESTIONS } from "../data/boardLab/pictureQuestionsData";
import { GRAMMAR_CATEGORIES, GRAMMAR_EXERCISES } from "../data/boardLab/grammarPracticeData";
import { computeAllExamCountdowns, formatClockTimer } from "./commandDates";
import {
  canAssignSubjectOnDay,
  ensureDailyPyqSlots,
  generateStudyPlan2027,
  validatePlannerNoConflict,
} from "./commandPlanner";
import { reviewFlashcard } from "./commandSrs";
import {
  STARTER_TOPIC_JSON_TEMPLATE,
  validateAndNormalizeTopicJson,
} from "./commandTopicValidator";
import { computeLevelFromXp, computeStudyStreakDays, evaluateNewUnlocks } from "./commandXp";

test("SUBJECT_CONFIGS has exact 5 CBSE 2027 board dates and codes", () => {
  const byCode = Object.fromEntries(SUBJECT_CONFIGS.map((s) => [s.code, s]));
  assert.equal(byCode["048"].boardDate, "2027-02-18");
  assert.equal(byCode["048"].preBoard2Date, "2027-01-09");
  assert.equal(byCode["029"].boardDate, "2027-02-25");
  assert.equal(byCode["029"].preBoard2Date, "2027-01-05");
  assert.equal(byCode["001"].boardDate, "2027-03-05");
  assert.equal(byCode["001"].preBoard2Date, "2027-01-13");
  assert.equal(byCode["028"].boardDate, "2027-03-19");
  assert.equal(byCode["028"].preBoard2Date, "2027-01-11");
  assert.equal(byCode["027"].boardDate, "2027-03-27");
  assert.equal(byCode["027"].preBoard2Date, "2027-01-07");

  const cd = computeAllExamCountdowns("2027-01-01");
  assert.equal(cd[0].code, "048");
  assert.equal(cd[0].daysToBoard, 48);
  assert.equal(formatClockTimer(1505), "25:05");
});

test("generateStudyPlan2027 spans Jan 1 2027 to Mar 27 2027 (86 days, 3 phases) with ZERO History + Pol Sci conflicts", () => {
  const plan = generateStudyPlan2027([
    { chapterId: "h1", subjectId: "history", title: "Theme 1" },
    { chapterId: "p1", subjectId: "polsci", title: "Pol 1" },
    { chapterId: "g1", subjectId: "geography", title: "Geo 1" },
    { chapterId: "e1", subjectId: "english", title: "Eng 1" },
    { chapterId: "pe1", subjectId: "pe", title: "PE 1" },
  ]);
  assert.equal(plan.length, 86);
  assert.equal(plan[0].date, "2027-01-01");
  assert.equal(plan[0].phase, "Phase 1 · Pre-Board 2 Revision & Daily PYQ Sprint");
  const jan5 = plan.find((d) => d.date === "2027-01-05");
  assert.equal(jan5?.phase, "Phase 2 · Pre-Board 2 Exam Window");
  const jan14 = plan.find((d) => d.date === "2027-01-14");
  assert.equal(jan14?.phase, "Phase 3 · Final Board Exam & Gap-Day Revision");
  assert.equal(plan[plan.length - 1].date, "2027-03-27");
  const check = validatePlannerNoConflict(plan);
  assert.equal(check.valid, true);
  assert.deepEqual(check.conflictDates, []);

  // Every day must schedule 2 PYQ sessions: one morning and one evening
  for (const day of plan) {
    const morningPyqs = day.tasks.filter((t) => t.kind === "pyq" && t.slot === "morning");
    const eveningPyqs = day.tasks.filter((t) => t.kind === "pyq" && t.slot === "evening");
    assert.equal(morningPyqs.length, 1, `Expected 1 morning PYQ on ${day.date}`);
    assert.equal(eveningPyqs.length, 1, `Expected 1 evening PYQ on ${day.date}`);
    if (day.date <= "2027-03-05") {
      assert.notEqual(
        morningPyqs[0].subjectId,
        eveningPyqs[0].subjectId,
        `Expected 2 distinct PYQ subjects on ${day.date}`
      );
    }
  }

  // Verify manual guard blocks Pol Sci on History day
  const blocked = canAssignSubjectOnDay(plan[0].tasks, "polsci");
  assert.equal(blocked.allowed, false);
  const allowed = canAssignSubjectOnDay(plan[0].tasks, "geography");
  assert.equal(allowed.allowed, true);
});

test("ensureDailyPyqSlots migrates legacy plans to start 1 Jan 2027 (86d) without losing Jan 1+ progress", () => {
  const legacyPlan = [
    {
      date: "2026-12-22",
      phase: "Legacy Dec Day",
      tasks: [
        {
          id: "dec-old",
          subjectId: "history" as const,
          chapterId: "h1",
          title: "Old Dec Task",
          kind: "learn" as const,
          durationMinutes: 60,
          completed: true,
        },
      ],
    },
    {
      date: "2027-01-01",
      phase: "Pre-Board 2 Sprint",
      tasks: [
        {
          id: "old-h1",
          subjectId: "history" as const,
          chapterId: "h1",
          title: "Ch. 1: Bricks, Beads and Bones",
          kind: "learn" as const,
          durationMinutes: 75,
          completed: true,
        },
        {
          id: "old-g1",
          subjectId: "geography" as const,
          chapterId: "g1",
          title: "Ch. 1: Human Geography",
          kind: "mindmap" as const,
          durationMinutes: 50,
          completed: false,
        },
      ],
    },
  ];
  const migrated = ensureDailyPyqSlots(legacyPlan, undefined, [
    { chapterId: "h1", subjectId: "history", title: "Theme 1" },
    { chapterId: "p1", subjectId: "polsci", title: "Pol 1" },
  ]);
  assert.equal(migrated.length, 86);
  assert.equal(migrated[0].date, "2027-01-01");
  assert.equal(migrated.some((d) => d.date < "2027-01-01"), false);
  const jan1 = migrated.find((d) => d.date === "2027-01-01")!;
  assert.equal(jan1.phase, "Phase 1 · Pre-Board 2 Revision & Daily PYQ Sprint");
  assert.equal(jan1.tasks.length, 4);
  assert.equal(jan1.tasks.filter((t) => t.kind === "pyq" && t.slot === "morning").length, 1);
  assert.equal(jan1.tasks.filter((t) => t.kind === "pyq" && t.slot === "evening").length, 1);
  assert.equal(jan1.tasks.find((t) => t.id === "old-h1")?.completed, true);
  assert.equal(validatePlannerNoConflict(migrated).valid, true);

  // Idempotent on second call
  const twice = ensureDailyPyqSlots(migrated);
  assert.equal(twice.length, 86);
  assert.equal(twice.find((d) => d.date === "2027-01-01")?.tasks.length, 4);
});

test("validateAndNormalizeTopicJson accepts starter schema and rejects bad payloads", () => {
  const ok = validateAndNormalizeTopicJson(STARTER_TOPIC_JSON_TEMPLATE);
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.topic.subjectId, "history");
    assert.equal(ok.topic.scenes.length, 2);
  }
  const bad = validateAndNormalizeTopicJson('{"title": "no id"}');
  assert.equal(bad.ok, false);
});

test("SM-2 reviewFlashcard advances intervals cleanly and tracks lapses", () => {
  const s1 = reviewFlashcard(undefined, "c1", 3, "2027-01-01");
  assert.equal(s1.intervalDays, 3);
  assert.equal(s1.dueDate, "2027-01-04");

  const s2 = reviewFlashcard(s1, "c1", 4, "2027-01-04");
  assert.equal(s2.intervalDays, 10);

  const lapse = reviewFlashcard(s2, "c1", 1, "2027-01-14");
  assert.equal(lapse.lapses, 1);
  assert.equal(lapse.intervalDays, 1);
});

test("XP curve, streaks, and multi-tier achievements calculate accurately", () => {
  const lvl = computeLevelFromXp(320);
  assert.equal(lvl.level, 2);
  assert.equal(lvl.progressPercent, 28);

  const streak = computeStudyStreakDays(
    [
      { id: "1", subjectId: "history", minutes: 25, mode: "focus", completedAt: "", dateIso: "2027-01-10" },
      { id: "2", subjectId: "geography", minutes: 30, mode: "focus", completedAt: "", dateIso: "2027-01-09" },
      { id: "3", subjectId: "pe", minutes: 25, mode: "focus", completedAt: "", dateIso: "2027-01-08" },
    ],
    "2027-01-10"
  );
  assert.equal(streak, 3);

  const res = evaluateNewUnlocks(
    {
      chaptersMastered: 6,
      explainersWatched: 3,
      cardsReviewed: 10,
      pyqSolved: 3,
      plannerTasksDone: 4,
      focusMinutes: 30,
      vaultPdfsStored: 1,
      voiceClipsCached: 0,
      customTopicsImported: 0,
    },
    []
  );
  assert.equal(res.newLogs.length, 7);
  assert.ok(res.bonusXp >= 400);
});

test("BUILTIN_PYQ_BANK contains 330 unique, valid CBSE Class 12 PYQs (66 per subject)", () => {
  assert.equal(BUILTIN_PYQ_BANK.length, 330);

  const ids = new Set<string>();
  const prompts = new Set<string>();
  const countBySubject: Record<string, { total: number; mcq: number; blueprint: number }> = {};

  for (const q of BUILTIN_PYQ_BANK) {
    assert.ok(!ids.has(q.id), `Duplicate PYQ id: ${q.id}`);
    ids.add(q.id);

    const normPrompt = q.question.trim().toLowerCase();
    assert.ok(!prompts.has(normPrompt), `Duplicate PYQ prompt: ${q.id}`);
    prompts.add(normPrompt);

    const bucket = (countBySubject[q.subjectId] ??= { total: 0, mcq: 0, blueprint: 0 });
    bucket.total += 1;

    if (q.type === "mcq") {
      bucket.mcq += 1;
      assert.ok(Array.isArray(q.options) && q.options.length === 4, `MCQ options invalid: ${q.id}`);
      assert.equal(new Set(q.options).size, 4, `Duplicate MCQ option in ${q.id}`);
      assert.ok(
        typeof q.correctIndex === "number" && q.correctIndex >= 0 && q.correctIndex < 4,
        `Invalid correctIndex in ${q.id}`
      );
    } else {
      bucket.blueprint += 1;
      assert.ok(
        Array.isArray(q.blueprintPoints) && q.blueprintPoints.length >= 3,
        `Blueprint points invalid: ${q.id}`
      );
    }
    assert.ok(q.answerKey.trim().length > 5, `Empty answerKey in ${q.id}`);
  }

  for (const sub of ["history", "polsci", "geography", "english", "pe"]) {
    assert.equal(countBySubject[sub]?.total, 66, `${sub} should have 66 PYQs`);
    assert.equal(countBySubject[sub]?.mcq, 40, `${sub} should have 40 MCQs`);
    assert.equal(countBySubject[sub]?.blueprint, 26, `${sub} should have 26 Blueprints`);
  }

  // Legacy IDs preserved
  for (const legacyId of ["pyq-hist-1", "pyq-pol-1", "pyq-geo-1", "pyq-eng-1", "pyq-pe-1"]) {
    assert.ok(ids.has(legacyId), `Missing legacy PYQ ID ${legacyId}`);
  }
});

test("Board Lab datasets: Maps, Picture Questions, and Grammar Practice are complete and valid", () => {
  // 1. Maps
  assert.equal(BOARD_MAP_SETS.length, 6);
  const mapIds = new Set<string>();
  const pinIds = new Set<string>();
  for (const set of BOARD_MAP_SETS) {
    assert.ok(!mapIds.has(set.id), `Duplicate map set: ${set.id}`);
    mapIds.add(set.id);
    assert.ok(set.pins.length >= 10, `Map set too sparse: ${set.id}`);
    for (const pin of set.pins) {
      assert.ok(!pinIds.has(pin.id), `Duplicate pin id: ${pin.id}`);
      pinIds.add(pin.id);
      assert.ok(pin.x >= 0 && pin.x <= 100, `Pin x out of bounds: ${pin.id}`);
      assert.ok(pin.y >= 0 && pin.y <= 100, `Pin y out of bounds: ${pin.id}`);
      assert.ok(pin.ncertFact.trim().length > 10);
      assert.ok(pin.boardPrompt.trim().length > 10);
    }
  }

  // 2. Picture Questions
  assert.equal(PICTURE_QUESTIONS.length, 20);
  const picIds = new Set<string>();
  for (const pq of PICTURE_QUESTIONS) {
    assert.ok(!picIds.has(pq.id), `Duplicate picture question: ${pq.id}`);
    picIds.add(pq.id);
    assert.equal(pq.options.length, 4);
    assert.equal(new Set(pq.options).size, 4, `Duplicate option in ${pq.id}`);
    assert.ok(pq.correctIndex >= 0 && pq.correctIndex < 4);
    assert.ok(pq.subQuestions.length >= 2);
  }

  // 3. Grammar Practice
  assert.equal(GRAMMAR_CATEGORIES.length, 6);
  assert.equal(GRAMMAR_EXERCISES.length, 36);
  const gramIds = new Set<string>();
  for (const ex of GRAMMAR_EXERCISES) {
    assert.ok(!gramIds.has(ex.id), `Duplicate grammar exercise: ${ex.id}`);
    gramIds.add(ex.id);
    assert.equal(ex.options.length, 4);
    assert.equal(new Set(ex.options).size, 4, `Duplicate option in ${ex.id}`);
    assert.ok(ex.correctIndex >= 0 && ex.correctIndex < 4);
    assert.ok(ex.ruleExplanation.trim().length > 15);
  }
});
