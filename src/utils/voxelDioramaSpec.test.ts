import test from "node:test";
import assert from "node:assert/strict";
import { ALL_SYLLABUS_CHAPTERS } from "../data/syllabus";
import { SUBJECTS } from "../types/history";
import {
  buildKaraokeWordTokens,
  buildKineticHeadline,
  CHAPTER_DIORAMA_PRESETS,
  computeDioramaCameraPose,
  dioramaTerrainHeightAt,
  getArchetypeForSubject,
  getChapterDioramaConfig,
  mapHotspotsToVoxelNodes,
  SUBJECT_VOXEL_PALETTES,
} from "./voxelDioramaSpec";

test("all 5 subjects have bespoke voxel diorama palettes and archetypes", () => {
  for (const subj of SUBJECTS) {
    assert.ok(SUBJECT_VOXEL_PALETTES[subj.id], `Missing palette for ${subj.id}`);
    const archetype = getArchetypeForSubject(subj.id);
    assert.ok(
      ["citadel", "capitol", "basin", "courtyard", "arena"].includes(archetype),
      `Unexpected archetype ${archetype}`
    );
  }
});

test("all 71 NCERT chapters map to bespoke unique 3D diorama presets and valid hotspot positions", () => {
  assert.equal(ALL_SYLLABUS_CHAPTERS.length, 71, "Expected 71 chapters across 5 subjects");
  const seenVariants = new Set<string>();
  const hexRegex = /^#[0-9A-Fa-f]{6}$/;

  for (const chapter of ALL_SYLLABUS_CHAPTERS) {
    assert.ok(CHAPTER_DIORAMA_PRESETS[chapter.id], `Missing preset for chapter ${chapter.id}`);
    const config = getChapterDioramaConfig(chapter);
    assert.equal(config.chapterId, chapter.id);
    assert.ok(!seenVariants.has(config.variant), `Duplicate variant ${config.variant}`);
    seenVariants.add(config.variant);
    assert.ok(config.sceneTag.trim().length > 4, `Empty sceneTag for ${chapter.id}`);

    for (const [k, hex] of Object.entries(config.palette)) {
      assert.match(hex, hexRegex, `Invalid hex ${k}=${hex} on ${chapter.id}`);
    }

    const topic = chapter.topics[0];
    assert.ok(topic, `Expected topic for ${chapter.id}`);
    const nodes = mapHotspotsToVoxelNodes(topic.hotspots, config.archetype);
    assert.equal(nodes.length, topic.hotspots.length);

    for (const node of nodes) {
      const groundY = dioramaTerrainHeightAt(node.worldX, node.worldZ, config.archetype);
      assert.ok(node.worldY > groundY, "Node beacon sits clearly above terrain height");
      assert.ok(Math.abs(node.worldX) <= 8, "Node stays inside diorama bounds");
      assert.ok(Math.abs(node.worldZ) <= 6, "Node depth stays inside diorama bounds");
      assert.ok(node.badgeTitlePrimary.length > 0);
    }
  }
  assert.equal(seenVariants.size, 71);
});

test("buildKineticHeadline produces crisp uppercase 2-line Mehrangarh-style titles", () => {
  const ch1 = ALL_SYLLABUS_CHAPTERS[0];
  const topic = ch1.topics[0];
  const cue = topic.narrationCues[0];
  const hs = topic.hotspots.find((h) => h.id === cue.hotspotId) ?? topic.hotspots[0];

  const headline = buildKineticHeadline(topic, cue, hs, ch1.chapterNumber, ch1.topics.length);
  assert.equal(headline.badgeText, `CH ${ch1.chapterNumber} · ${topic.number}/${ch1.topics.length}`);
  assert.equal(headline.topLine, headline.topLine.toUpperCase());
  assert.equal(headline.bottomLine, headline.bottomLine.toUpperCase());
  assert.ok(headline.topLine.length > 0);
  assert.ok(headline.bottomLine.length > 0);
});

test("buildKaraokeWordTokens highlights active words along cue timeline", () => {
  const text = "Is kile ki neev par ek shraap hai";
  const tokensStart = buildKaraokeWordTokens(text, 0.05, ["shraap", "kile"]);
  assert.equal(tokensStart.length, 8);
  assert.equal(tokensStart[0].isHighlighted, true);

  const tokensMid = buildKaraokeWordTokens(text, 0.78, ["shraap", "kile"]);
  assert.equal(tokensMid[6].word, "shraap");
  assert.equal(tokensMid[6].isHighlighted, true);
  assert.equal(tokensMid[6].isAccentKeyword, true);
});

test("computeDioramaCameraPose cycles dramatic shots cleanly across cues", () => {
  const ch1 = ALL_SYLLABUS_CHAPTERS[0];
  const nodes = mapHotspotsToVoxelNodes(ch1.topics[0].hotspots, "citadel");

  const shot0 = computeDioramaCameraPose(0, nodes[0], true);
  const shot1 = computeDioramaCameraPose(1, nodes[0], true);
  const shot2 = computeDioramaCameraPose(2, nodes[0], true);
  const shot3 = computeDioramaCameraPose(3, nodes[0], true);
  assert.deepEqual(
    [shot0.shotKind, shot1.shotKind, shot2.shotKind, shot3.shotKind],
    ["establishing", "closeup", "topdown", "rampart"]
  );

  const wide = computeDioramaCameraPose(1, nodes[0], false);
  assert.equal(wide.shotKind, "establishing");
});
