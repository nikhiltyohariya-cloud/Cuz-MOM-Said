import type { AudioTierStatus, SubjectId, TtsModelId } from "../types/history";

export interface OfflineAudioClipRecord {
  cacheKey: string;
  text: string;
  modelId: TtsModelId;
  mimeType: string;
  base64: string;
  updatedAt: number;
}

export interface AudioPackFile {
  app: "ChronoCanvas Studio";
  version: 1;
  exportedAt: string;
  modelId: TtsModelId;
  clips: OfflineAudioClipRecord[];
}

export function buildAudioCacheKey(modelId: TtsModelId, text: string): string {
  return `${modelId}::Kore::${text.trim()}`;
}

export function buildBundledMp3Path(
  subjectId: SubjectId,
  chapterId: string,
  topicId: string
): string {
  const safeSub = subjectId.replace(/[^a-z0-9-_]/gi, "-");
  const safeChap = chapterId.replace(/[^a-z0-9-_]/gi, "-");
  const safeTopic = topicId.replace(/[^a-z0-9-_]/gi, "-");
  return `./audio/${safeSub}-${safeChap}-${safeTopic}.mp3`;
}

export function getAudioTierBadgeLabel(tier: AudioTierStatus): string {
  switch (tier) {
    case "bundled":
      return "Bundled MP3 (Kore)";
    case "cached":
      return "Cached Offline (Kore)";
    case "online":
      return "Online (Kore API)";
    case "timed":
    default:
      return "Kore Pack (Timed Captions)";
  }
}

export function serializeAudioPack(
  clips: OfflineAudioClipRecord[],
  modelId: TtsModelId
): string {
  const pack: AudioPackFile = {
    app: "ChronoCanvas Studio",
    version: 1,
    exportedAt: new Date().toISOString(),
    modelId,
    clips,
  };
  return JSON.stringify(pack);
}

export function parseAndValidateAudioPack(
  rawJson: string
): { ok: true; clips: OfflineAudioClipRecord[] } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "Invalid Audio Pack JSON syntax." };
  }

  const rawClips = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === "object" && Array.isArray((parsed as { clips?: unknown }).clips)
      ? (parsed as { clips: unknown[] }).clips
      : null;

  if (!rawClips) {
    return { ok: false, error: "Audio Pack must contain a 'clips' array." };
  }

  const validClips: OfflineAudioClipRecord[] = [];
  for (const item of rawClips) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Record<string, unknown>;
    const rawBase64 =
      typeof rec.base64 === "string"
        ? rec.base64.trim()
        : typeof rec.wavBase64 === "string"
          ? rec.wavBase64.trim()
          : typeof rec.audioBase64 === "string"
            ? rec.audioBase64.trim()
            : "";
    const dataUriMatch = rawBase64.match(/^data:(audio\/[a-z0-9.+-]+);base64,(.+)$/i);
    const base64 = dataUriMatch ? dataUriMatch[2] : rawBase64;
    const text = typeof rec.text === "string" ? rec.text.trim() : "";
    if (!base64 || !text) continue;

    const modelId: TtsModelId =
      rec.modelId === "gemini-3.8-flash-tts" || rec.model === "gemini-3.8-flash-tts"
        ? "gemini-3.8-flash-tts"
        : "gemini-3.8-flash-lite-tts";
    const cacheKey =
      typeof rec.cacheKey === "string" && rec.cacheKey.trim()
        ? rec.cacheKey.trim()
        : buildAudioCacheKey(modelId, text);
    const inferredMime =
      dataUriMatch?.[1] ||
      (typeof rec.mimeType === "string" && rec.mimeType.startsWith("audio/")
        ? rec.mimeType
        : "audio/wav");

    validClips.push({
      cacheKey,
      text,
      modelId,
      mimeType: inferredMime,
      base64,
      updatedAt:
        typeof rec.updatedAt === "number"
          ? rec.updatedAt
          : typeof rec.savedAt === "string"
            ? Date.parse(rec.savedAt) || Date.now()
            : Date.now(),
    });
  }

  if (validClips.length === 0) {
    return { ok: false, error: "No valid audio clips found inside Audio Pack." };
  }

  return { ok: true, clips: validClips };
}

export interface KnockoutMetrics {
  teams: number;
  nextPowerOfTwo: number;
  totalMatches: number;
  numByes: number;
  numRounds: number;
  upperHalfTeams: number;
  lowerHalfTeams: number;
}

export function computeKnockoutMetrics(teams: number): KnockoutMetrics {
  const safeTeams = Math.max(2, Math.min(64, Math.floor(teams)));
  let nextPow = 2;
  let rounds = 1;
  while (nextPow < safeTeams) {
    nextPow *= 2;
    rounds += 1;
  }
  const upperHalfTeams = safeTeams % 2 === 0 ? safeTeams / 2 : (safeTeams + 1) / 2;
  const lowerHalfTeams = safeTeams - upperHalfTeams;

  return {
    teams: safeTeams,
    nextPowerOfTwo: nextPow,
    totalMatches: safeTeams - 1,
    numByes: nextPow - safeTeams,
    numRounds: rounds,
    upperHalfTeams,
    lowerHalfTeams,
  };
}
