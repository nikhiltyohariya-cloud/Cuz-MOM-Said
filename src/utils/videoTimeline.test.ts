import test from "node:test";
import assert from "node:assert/strict";
import { INITIAL_SYLLABUS } from "../data/syllabus";
import {
  buildChapterTimeline,
  computeCameraFocusTransform,
  estimateCueDurationSeconds,
  findTimelinePositionAtTime,
  formatVideoTimestamp,
  getTimelineTimeForPosition,
} from "./videoTimeline";

test("estimateCueDurationSeconds stays within bounded natural reading range", () => {
  assert.equal(estimateCueDurationSeconds("Short line"), 4.5);
  const medium = estimateCueDurationSeconds(
    "Chalo Harappan diet decode karte hain Archaeo-botanists ko charred grains mile hain wheat barley lentil chickpea aur sesame common the"
  );
  assert.equal(medium >= 6 && medium <= 14, true);
});

test("buildChapterTimeline builds contiguous segments for all 7 Theme 1 topics", () => {
  const theme1 = INITIAL_SYLLABUS[0];
  const timeline = buildChapterTimeline(theme1.topics);

  assert.equal(timeline.segments.length, 7);
  assert.equal(timeline.segments[0].startTime, 0);
  assert.equal(timeline.totalDuration > 120, true);

  for (let i = 1; i < timeline.segments.length; i += 1) {
    assert.equal(
      Math.abs(timeline.segments[i].startTime - timeline.segments[i - 1].endTime) < 0.001,
      true
    );
  }
});

test("buildChapterTimeline incorporates measured Kore audio durations cleanly", () => {
  const theme1 = INITIAL_SYLLABUS[0];
  const firstCueId = theme1.topics[0].narrationCues[0].id;
  const timeline = buildChapterTimeline(theme1.topics, { [firstCueId]: 11.4 });

  assert.equal(timeline.segments[0].cues[0].duration, 11.4);
  assert.equal(timeline.segments[0].cues[1].startTime, 11.4);
});

test("findTimelinePositionAtTime and getTimelineTimeForPosition round-trip accurately", () => {
  const theme1 = INITIAL_SYLLABUS[0];
  const timeline = buildChapterTimeline(theme1.topics);

  const startOfTopic3Cue2 = getTimelineTimeForPosition(timeline, 2, 1, 0.5);
  const pos = findTimelinePositionAtTime(timeline, startOfTopic3Cue2);
  assert.equal(pos.topicIndex, 2);
  assert.equal(pos.cueIndex, 1);

  const clampedEnd = findTimelinePositionAtTime(timeline, 99999);
  assert.equal(clampedEnd.topicIndex, 6);
  assert.equal(clampedEnd.overallProgress, 1);
});

test("computeCameraFocusTransform clamps pan within safe edges and formatVideoTimestamp formats MM:SS", () => {
  const edgeFocus = computeCameraFocusTransform(
    {
      id: "edge",
      label: "Corner",
      x: 5,
      y: 95,
      dateOrPeriod: "",
      keywords: [],
      primarySource: "",
      examSummary: "",
      hinglishHook: "",
    },
    true
  );
  assert.equal(edgeFocus.scale, 1.08);
  assert.equal(edgeFocus.translateXPercent <= 3.5, true);
  assert.equal(edgeFocus.translateYPercent >= -3.5, true);

  const disabled = computeCameraFocusTransform(null, false);
  assert.equal(disabled.scale, 1);
  assert.equal(disabled.translateXPercent, 0);

  assert.equal(formatVideoTimestamp(0), "00:00");
  assert.equal(formatVideoTimestamp(125), "02:05");
});
