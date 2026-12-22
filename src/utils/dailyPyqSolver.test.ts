import test from "node:test";
import assert from "node:assert/strict";
import { ALL_COMMAND_CHAPTERS } from "../data/commandData";
import type { DailyPyqPdfRecord, DailyPyqScoreLog } from "../types/command";
import { generateStudyPlan2027 } from "./commandPlanner";
import {
  buildDailySolverSchedule,
  computeScoreTrackerAnalytics,
  formatHmsTimer,
  getAverageColorTier,
  getDefaultMaxMarksForSubject,
  HISTORY_PREPOPULATED_QUEUE,
  matchPdfFilenameToSlot,
} from "./dailyPyqSolver";

function makePlan() {
  return generateStudyPlan2027(
    ALL_COMMAND_CHAPTERS.map((ch) => ({
      chapterId: ch.chapterId,
      subjectId: ch.subjectId,
      title: `Ch. ${ch.chapterNumber}: ${ch.title}`,
    }))
  );
}

test("HISTORY_PREPOPULATED_QUEUE contains all 18 exact filenames mapped to History days Jan 1 2027 – Feb 4 2027", () => {
  assert.equal(HISTORY_PREPOPULATED_QUEUE.length, 18);
  assert.equal(HISTORY_PREPOPULATED_QUEUE[0].date, "2027-01-01");
  assert.equal(HISTORY_PREPOPULATED_QUEUE[0].assignedFilename, "2385-1_61-1-1_History.pdf");
  assert.equal(HISTORY_PREPOPULATED_QUEUE[0].set2Filename, "2385-1_61-1-2_History.pdf");
  assert.equal(HISTORY_PREPOPULATED_QUEUE[0].set3Filename, "2385-1_61-1-3_History.pdf");
  assert.equal(HISTORY_PREPOPULATED_QUEUE[17].date, "2027-02-04");
  assert.equal(HISTORY_PREPOPULATED_QUEUE[17].assignedFilename, "61-4-1 History.pdf");

  const schedule = buildDailySolverSchedule(makePlan());
  assert.equal(schedule.length, 86);
  for (const entry of HISTORY_PREPOPULATED_QUEUE) {
    const slot = schedule.find((s) => s.date === entry.date);
    assert.ok(slot, `Expected slot on ${entry.date}`);
    assert.equal(slot.subjectId, "history");
    assert.equal(slot.assignedFilename, entry.assignedFilename);
    assert.ok(slot.extraSetFiles, `Expected Extra Sets drawer on ${entry.date}`);
  }
});

test("matchPdfFilenameToSlot auto-matches primary History PDFs, Set 2/3 extras, and Subject PYQ sets", () => {
  const schedule = buildDailySolverSchedule(makePlan());

  const m1 = matchPdfFilenameToSlot("2385-1_61-1-1_History.pdf", schedule);
  assert.deepEqual(m1, { date: "2027-01-01", setNumber: 1, subjectId: "history" });

  const m2 = matchPdfFilenameToSlot("61-3-2_History.pdf", schedule);
  assert.deepEqual(m2, { date: "2027-01-05", setNumber: 2, subjectId: "history" });

  const m3 = matchPdfFilenameToSlot("61-1-3 (History).pdf", schedule);
  assert.deepEqual(m3, { date: "2027-01-11", setNumber: 3, subjectId: "history" });

  const m4 = matchPdfFilenameToSlot("Pol Sci PYQ Set 1.pdf", schedule);
  assert.ok(m4 && m4.subjectId === "polsci" && m4.setNumber === 1);
});

test("getDefaultMaxMarksForSubject & formatHmsTimer follow CBSE 2027 marks & timer rules", () => {
  assert.equal(getDefaultMaxMarksForSubject("history"), 80);
  assert.equal(getDefaultMaxMarksForSubject("polsci"), 80);
  assert.equal(getDefaultMaxMarksForSubject("english"), 80);
  assert.equal(getDefaultMaxMarksForSubject("geography"), 70);
  assert.equal(getDefaultMaxMarksForSubject("pe"), 70);

  assert.equal(formatHmsTimer(10800), "03:00:00");
  assert.equal(formatHmsTimer(5400), "01:30:00");
  assert.equal(formatHmsTimer(65), "00:01:05");

  assert.equal(getAverageColorTier(85), "green");
  assert.equal(getAverageColorTier(74.5), "gold");
  assert.equal(getAverageColorTier(69.9), "red");
  assert.equal(getAverageColorTier(null), "neutral");
});

test("computeScoreTrackerAnalytics computes KPI cards, target gap, subject averages, and trend chart", () => {
  const schedule = buildDailySolverSchedule(makePlan());
  const scores: DailyPyqScoreLog[] = [
    {
      id: "s1",
      slotDate: "2027-01-01",
      subjectId: "history",
      paperCode: "61/1/1",
      marksObtained: 72,
      maxMarks: 80,
      percentage: 90,
      timeTakenMinutes: 165,
      targetMode: "2-pyq-drill",
      weakChapters: ["Theme 3"],
      mistakesNote: "Missed timeline date",
      loggedAt: "2027-01-01T12:00:00.000Z",
    },
    {
      id: "s2",
      slotDate: "2027-01-02",
      subjectId: "polsci",
      paperCode: "028-S01",
      marksObtained: 64,
      maxMarks: 80,
      percentage: 80,
      timeTakenMinutes: 85,
      targetMode: "2-pyq-drill",
      weakChapters: [],
      mistakesNote: "",
      loggedAt: "2027-01-02T12:00:00.000Z",
    },
  ];
  const pdfs: DailyPyqPdfRecord[] = [
    {
      slotKey: "2027-01-01::set1",
      date: "2027-01-01",
      setNumber: 1,
      subjectId: "history",
      fileName: "2385-1_61-1-1_History.pdf",
      sizeBytes: 1024,
      mimeType: "application/pdf",
      dataBase64: "JVBERg==",
      addedAt: "2027-01-01T09:00:00.000Z",
    },
  ];

  const allStats = computeScoreTrackerAnalytics(scores, schedule, pdfs, 95, "all");
  assert.equal(allStats.overallAvgPercent, 85);
  assert.equal(allStats.avgColorTier, "green");
  assert.equal(allStats.papersSolvedCount, 2);
  assert.equal(allStats.totalScheduleDays, 86);
  assert.equal(allStats.highestScore?.percentage, 90);
  assert.equal(allStats.targetGapPercent, -10);
  assert.equal(allStats.pdfsAttachedCount, 1);
  assert.equal(allStats.perSubject.history.avgPercent, 90);
  assert.equal(allStats.perSubject.polsci.avgPercent, 80);
  assert.equal(allStats.trendPoints.length, 2);

  const histOnly = computeScoreTrackerAnalytics(scores, schedule, pdfs, 95, "history");
  assert.equal(histOnly.overallAvgPercent, 90);
  assert.equal(histOnly.papersSolvedCount, 1);
  assert.equal(histOnly.trendPoints.length, 1);
});
