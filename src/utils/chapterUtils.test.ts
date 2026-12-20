import test from "node:test";
import assert from "node:assert/strict";
import { ALL_SYLLABUS_CHAPTERS, INITIAL_SYLLABUS, SAMPLE_CHAPTER_JSON_TEMPLATE } from "../data/syllabus";
import {
  calculateChapterProgress,
  getCueIndexForHotspot,
  getDeclinePhaseFromProgress,
  sanitizeProgressState,
  serializeAllChaptersBundle,
  serializeChapterToJson,
  toggleTopicCompletion,
  validateAndNormalizeChapterJson,
} from "./chapterUtils";

test("ALL_SYLLABUS_CHAPTERS loads all 71 CBSE Class 12 chapters across all 5 subjects", () => {
  assert.equal(ALL_SYLLABUS_CHAPTERS.length, 71);
  assert.equal(INITIAL_SYLLABUS.length, 12);
  assert.equal(INITIAL_SYLLABUS.filter((c) => c.bookPart === "I").length, 4);
  assert.equal(INITIAL_SYLLABUS.filter((c) => c.bookPart === "II").length, 4);
  assert.equal(INITIAL_SYLLABUS.filter((c) => c.bookPart === "III").length, 4);

  assert.equal(ALL_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === "history").length, 12);
  assert.equal(ALL_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === "polsci").length, 15);
  assert.equal(ALL_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === "geography").length, 17);
  assert.equal(ALL_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === "english").length, 17);
  assert.equal(ALL_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === "pe").length, 10);

  for (const chapter of ALL_SYLLABUS_CHAPTERS) {
    assert.equal(chapter.isLoaded, true, `${chapter.id} should be loaded`);
    assert.ok(chapter.topics.length >= 3, `${chapter.id} should have at least 3 topics`);
    for (const topic of chapter.topics) {
      assert.ok(topic.hotspots.length >= 2, `${chapter.id}/${topic.id} should have >=2 hotspots`);
      assert.ok(topic.narrationCues.length >= 2, `${chapter.id}/${topic.id} should have >=2 cues`);
      assert.ok(
        topic.examNotes.fiveMarkBlueprint.question.length > 0 &&
          topic.examNotes.fiveMarkBlueprint.points.length >= 3,
        `${chapter.id}/${topic.id} should have 5-mark blueprint`
      );
    }
  }
});

test("toggleTopicCompletion and calculateChapterProgress work accurately", () => {
  const ch1 = INITIAL_SYLLABUS[0];
  let completed: Record<string, string[]> = {};

  completed = toggleTopicCompletion(completed, "ch-1", "t1-subsistence");
  completed = toggleTopicCompletion(completed, "ch-1", "t2-mohenjodaro");
  assert.deepEqual(calculateChapterProgress(ch1, completed), {
    completedCount: 2,
    totalCount: 7,
    percent: 29,
  });

  // Toggling again removes it
  completed = toggleTopicCompletion(completed, "ch-1", "t1-subsistence");
  assert.deepEqual(calculateChapterProgress(ch1, completed), {
    completedCount: 1,
    totalCount: 7,
    percent: 14,
  });
});

test("validateAndNormalizeChapterJson validates bad JSON, normalizes templates, and preserves sceneKey on round-trip", () => {
  const badSyntax = validateAndNormalizeChapterJson("{not valid", "ch-2");
  assert.equal(badSyntax.ok, false);

  const missingTopics = validateAndNormalizeChapterJson(JSON.stringify({ title: "Test" }), "ch-2");
  assert.equal(missingTopics.ok, false);

  const valid = validateAndNormalizeChapterJson(
    JSON.stringify(SAMPLE_CHAPTER_JSON_TEMPLATE),
    "ch-2"
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.chapterId, "ch-2");
    assert.equal(valid.topics.length, 1);
    assert.equal(valid.topics[0].sceneKey, "blueprint-custom");
    assert.equal(valid.topics[0].hotspots.length, 2);
  }

  const ch2 = ALL_SYLLABUS_CHAPTERS.find((c) => c.id === "ch-2");
  assert.ok(ch2);
  const serializedChapter = serializeChapterToJson(ch2);
  const roundTrip = validateAndNormalizeChapterJson(serializedChapter, "ch-2");
  assert.equal(roundTrip.ok, true);
  if (roundTrip.ok) {
    assert.equal(roundTrip.topics.length, ch2.topics.length);
    assert.equal(roundTrip.topics[0].sceneKey, ch2.topics[0].sceneKey);
  }

  const bundleJson = serializeAllChaptersBundle(ALL_SYLLABUS_CHAPTERS);
  const parsedBundle = JSON.parse(bundleJson) as { totalChapters: number; chapters: unknown[] };
  assert.equal(parsedBundle.totalChapters, 71);
  assert.equal(parsedBundle.chapters.length, 71);

  const bundleRoundTrip = validateAndNormalizeChapterJson(bundleJson, "ps-2");
  assert.equal(bundleRoundTrip.ok, true);
  if (bundleRoundTrip.ok) {
    assert.equal(bundleRoundTrip.chapterId, "ps-2");
  }
});

test("sanitizeProgressState handles corrupted or partial localStorage payloads", () => {
  const fallback = sanitizeProgressState(null);
  assert.equal(fallback.lastChapterId, "ch-1");
  assert.equal(fallback.playbackSpeed, 1);
  assert.equal(fallback.voiceMode, "kore");

  const valid = sanitizeProgressState({
    lastChapterId: "ch-5",
    playbackSpeed: 1.25,
    voiceMode: "browser",
    completedTopics: { "ch-1": ["t1-subsistence", 123] },
  });
  assert.equal(valid.lastChapterId, "ch-5");
  assert.equal(valid.playbackSpeed, 1.25);
  assert.equal(valid.voiceMode, "browser");
  assert.deepEqual(valid.completedTopics["ch-1"], ["t1-subsistence"]);
});

test("getDeclinePhaseFromProgress and getCueIndexForHotspot map states cleanly", () => {
  assert.equal(getDeclinePhaseFromProgress(10).phaseName, "Mature Harappan Peak");
  assert.equal(getDeclinePhaseFromProgress(50).phaseName, "Transition & Ecological Stress");
  assert.equal(getDeclinePhaseFromProgress(75).phaseName, "Late Harappan Rural Shift");
  assert.equal(getDeclinePhaseFromProgress(95).phaseName, "ASI Rediscovery & Stratigraphy");

  const topic2 = INITIAL_SYLLABUS[0].topics[1];
  assert.equal(getCueIndexForHotspot(topic2, "hs-drainage"), 2);
  assert.equal(getCueIndexForHotspot(topic2, "nonexistent"), -1);
});

