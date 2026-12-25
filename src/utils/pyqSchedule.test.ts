import test from "node:test";
import assert from "node:assert/strict";
import {
  buildDailyPyqSchedule,
  BUILTIN_PYQ_BANK,
  computePyqAnalytics,
  getDailyTimingSlotsForDate,
  getDefaultMaxMarks,
  HISTORY_ARCHIVE_FILENAMES,
  matchPdfFilenameToSlots,
  PYQ_START_DATE_ISO,
} from "../data/pyqScheduleData";
import { SUBJECT_CONFIGS, type DailyPyqScoreLog } from "../types/command";

test("buildDailyPyqSchedule starts 25 Dec 2026 and assigns 1 PYQ set of every subject per day with non-overlapping adjusted timings", () => {
  const days = buildDailyPyqSchedule(PYQ_START_DATE_ISO, 30);
  assert.equal(days.length, 30);
  assert.equal(days[0].date, "2026-12-25");

  const expectedSubjects = new Set(SUBJECT_CONFIGS.map((s) => s.id));
  const assignedHistoryFiles = new Set<string>();

  for (const day of days) {
    assert.equal(day.slots.length, 5, `Day ${day.date} must have 5 subject slots`);
    const daySubjects = new Set(day.slots.map((s) => s.subjectId));
    assert.deepEqual(daySubjects, expectedSubjects);

    // Verify strictly non-overlapping chronological slots and History never adjacent to Pol Sci
    for (let i = 0; i < day.slots.length; i += 1) {
      const cur = day.slots[i];
      assert.ok(cur.endMinutesFromMidnight > cur.startMinutesFromMidnight);
      if (i > 0) {
        const prev = day.slots[i - 1];
        assert.ok(
          cur.startMinutesFromMidnight > prev.endMinutesFromMidnight,
          `Overlapping slots on ${day.date}`
        );
        assert.equal(
          (prev.subjectId === "history" && cur.subjectId === "polsci") ||
            (prev.subjectId === "polsci" && cur.subjectId === "history"),
          false,
          `History & Pol Sci must never run back-to-back on ${day.date}`
        );
      }

      if (cur.subjectId === "history" && cur.phaseId !== "phase2") {
        assignedHistoryFiles.add(cur.expectedFilename);
      }
    }
  }

  // All 18 unique archive History filenames assigned cleanly without skipping
  for (const archiveFile of HISTORY_ARCHIVE_FILENAMES) {
    assert.ok(
      assignedHistoryFiles.has(archiveFile),
      `Missing History archive filename: ${archiveFile}`
    );
  }

  // Phase 2 Pre-Board 2 dates shift morning timings cleanly to afternoon/evening (>= 14:30)
  const pb2Timings = getDailyTimingSlotsForDate("2027-01-07");
  assert.ok(pb2Timings[0].startMinutesFromMidnight >= 14 * 60 + 30);

  const regularTimings = getDailyTimingSlotsForDate("2026-12-25");
  assert.equal(regularTimings[0].startMinutesFromMidnight, 8 * 60 + 30);
});

test("matchPdfFilenameToSlots matches exact History archive PDFs and subject codes cleanly", () => {
  const days = buildDailyPyqSchedule(PYQ_START_DATE_ISO, 30);
  const used = new Set<string>();

  const m1 = matchPdfFilenameToSlots("2385-1_61-1-1_History.pdf", days, used);
  assert.ok(m1);
  assert.equal(m1.date, "2026-12-25");
  assert.equal(m1.subjectId, "history");
  used.add(m1.slotKey);

  const m2 = matchPdfFilenameToSlots("PolSci_028_Day3.pdf", days, used);
  assert.ok(m2);
  assert.equal(m2.subjectId, "polsci");
  assert.equal(m2.dayNumber, 3);
});

test("computePyqAnalytics, default max marks, and built-in PYQ bank cover all 5 subjects", () => {
  assert.equal(getDefaultMaxMarks("history"), 80);
  assert.equal(getDefaultMaxMarks("polsci"), 80);
  assert.equal(getDefaultMaxMarks("english"), 80);
  assert.equal(getDefaultMaxMarks("geography"), 70);
  assert.equal(getDefaultMaxMarks("pe"), 70);

  for (const cfg of SUBJECT_CONFIGS) {
    assert.ok(BUILTIN_PYQ_BANK[cfg.id].length >= 3, `Missing built-in PYQs for ${cfg.id}`);
  }

  const logs: DailyPyqScoreLog[] = [
    {
      id: "l1",
      slotDate: "2026-12-25",
      subjectId: "history",
      paperCode: "61-1-1 (027)",
      marksObtained: 72,
      maxMarks: 80,
      percentage: 90,
      timeTakenMinutes: 75,
      targetMode: "2-pyq-drill",
      weakChapters: [],
      mistakesNote: "",
      loggedAt: "2026-12-25T11:30:00Z",
    },
    {
      id: "l2",
      slotDate: "2026-12-25",
      subjectId: "pe",
      paperCode: "75-1-1 (048)",
      marksObtained: 56,
      maxMarks: 70,
      percentage: 80,
      timeTakenMinutes: 55,
      targetMode: "2-pyq-drill",
      weakChapters: [],
      mistakesNote: "",
      loggedAt: "2026-12-25T09:30:00Z",
    },
  ];

  const stats = computePyqAnalytics(logs, 150, 95, "all");
  assert.equal(stats.solvedCount, 2);
  assert.equal(stats.overallAveragePercent, 85);
  assert.equal(stats.highestScoreLog?.id, "l1");
  assert.equal(stats.targetGapPercent, -10);
});
