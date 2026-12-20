import test from "node:test";
import assert from "node:assert/strict";
import {
  buildAudioCacheKey,
  buildBundledMp3Path,
  computeKnockoutMetrics,
  getAudioTierBadgeLabel,
  parseAndValidateAudioPack,
  serializeAudioPack,
} from "./audioPackUtils";

test("buildAudioCacheKey and buildBundledMp3Path produce deterministic safe keys", () => {
  assert.equal(
    buildAudioCacheKey("gemini-3.8-flash-lite-tts", "  Hello CBSE  "),
    "gemini-3.8-flash-lite-tts::Kore::Hello CBSE"
  );
  assert.equal(
    buildBundledMp3Path("polsci", "ps-1", "ps1-collapse"),
    "./audio/polsci-ps-1-ps1-collapse.mp3"
  );
});

test("getAudioTierBadgeLabel maps all 4 audio waterfall tiers accurately", () => {
  assert.equal(getAudioTierBadgeLabel("bundled"), "Bundled MP3 (Kore)");
  assert.equal(getAudioTierBadgeLabel("cached"), "Cached Offline (Kore)");
  assert.equal(getAudioTierBadgeLabel("online"), "Online (Kore API)");
  assert.equal(getAudioTierBadgeLabel("timed"), "Kore Pack (Timed Captions)");
});

test("serializeAudioPack and parseAndValidateAudioPack round-trip valid clips and reject malformed input", () => {
  const json = serializeAudioPack(
    [
      {
        cacheKey: "gemini-3.8-flash-lite-tts::Kore::Namaste",
        text: "Namaste",
        modelId: "gemini-3.8-flash-lite-tts",
        mimeType: "audio/wav",
        base64: "UklGRg==",
        updatedAt: 1700000000000,
      },
    ],
    "gemini-3.8-flash-lite-tts"
  );

  const parsed = parseAndValidateAudioPack(json);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.clips.length, 1);
    assert.equal(parsed.clips[0].text, "Namaste");
    assert.equal(parsed.clips[0].mimeType, "audio/wav");
  }

  assert.equal(parseAndValidateAudioPack("not-json").ok, false);
  assert.equal(parseAndValidateAudioPack(JSON.stringify({ clips: [] })).ok, false);

  const korePack = parseAndValidateAudioPack(
    JSON.stringify([
      {
        id: "hist-ch01-t01",
        text: "Harappan diet",
        model: "gemini-3.8-flash-tts",
        wavBase64: "data:audio/wav;base64,UklGRg==",
        savedAt: "2026-12-18T10:00:00.000Z",
      },
      {
        id: "hist-ch01-t02",
        text: "Mohenjodaro grid",
        audioBase64: "UklGRh==",
      },
    ])
  );
  assert.equal(korePack.ok, true);
  if (korePack.ok) {
    assert.equal(korePack.clips.length, 2);
    assert.equal(korePack.clips[0].base64, "UklGRg==");
    assert.equal(korePack.clips[0].modelId, "gemini-3.8-flash-tts");
    assert.equal(korePack.clips[1].base64, "UklGRh==");
  }
});

test("computeKnockoutMetrics matches CBSE Physical Education fixture formulas", () => {
  const eleven = computeKnockoutMetrics(11);
  assert.equal(eleven.nextPowerOfTwo, 16);
  assert.equal(eleven.totalMatches, 10);
  assert.equal(eleven.numByes, 5);
  assert.equal(eleven.numRounds, 4);
  assert.equal(eleven.upperHalfTeams, 6);
  assert.equal(eleven.lowerHalfTeams, 5);

  const eight = computeKnockoutMetrics(8);
  assert.equal(eight.numByes, 0);
  assert.equal(eight.totalMatches, 7);
  assert.equal(eight.numRounds, 3);
});
