import test from "node:test";
import assert from "node:assert/strict";
import { SUBJECT_CONFIGS } from "../types/command";
import { BOARD_MAP_SETS } from "../data/boardLab/boardMapsData";
import { PICTURE_QUESTIONS } from "../data/boardLab/pictureQuestionsData";
import { GRAMMAR_CATEGORIES, GRAMMAR_EXERCISES } from "../data/boardLab/grammarPracticeData";
import { computeAllExamCountdowns, formatClockTimer } from "./commandDates";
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
  assert.equal(res.newLogs.length, 5);
  assert.ok(res.bonusXp >= 300);
});

test("Board Lab datasets: Maps, Picture Questions, and Grammar Practice are complete and valid", () => {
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
