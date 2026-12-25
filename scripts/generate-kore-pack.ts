import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { execFile } from "child_process";
import { promisify } from "util";
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";

const execFileAsync = promisify(execFile);
import { ALL_SYLLABUS_CHAPTERS } from "../src/data/syllabus";

dotenv.config();

const OUT_DIR = path.resolve("public/audio/cues");
const MANIFEST_PATH = path.resolve("public/audio/manifest.json");

interface ManifestClip {
  cueId: string;
  topicId: string;
  topicTitle: string;
  chapterId: string;
  subjectId: string;
  highlightTag: string;
  text: string;
  textHash: string;
  url: string;
  mimeType: string;
  voice: string;
  model: string;
  sizeBytes: number;
  savedAt: string;
}

interface ManifestFile {
  version: number;
  voice: string;
  language: string;
  model: string;
  generatedAt: string;
  totalCuesInSyllabus: number;
  clips: Record<string, ManifestClip>;
}

function hashText(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

function safeFileId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_");
}

function parseArg(name: string, fallback: string): string {
  const prefix = `--${name}=`;
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : fallback;
}

async function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function synthViaTts(
  audioAi: GoogleGenAI,
  model: string,
  text: string,
  tmpBase: string,
  mp3Path: string
): Promise<{ sizeBytes: number; usedModel: string }> {
  const tmpWav = `${tmpBase}.tmp.wav`;
  const tmpMp3 = `${tmpBase}.tmp.mp3`;
  try {
    const res = await audioAi.interactions.create({
      model,
      input: [
        {
          type: "text",
          text,
          annotations: [
            {
              type: "speech_metadata",
              style: "Warm, clear, engaging Indian CBSE Class 12 teacher speaking natural Hinglish",
            },
          ],
        },
      ],
      response_format: { type: "audio" },
      generation_config: { speech_config: [{ language: "hi-IN", voice: "Kore" }] },
      store: false,
    });

    const b64 = res.output_audio?.data;
    if (!b64) {
      throw new Error("Empty output_audio payload");
    }

    fs.writeFileSync(tmpWav, Buffer.from(b64, "base64"));
    await execFileAsync("ffmpeg", [
      "-y",
      "-i",
      tmpWav,
      "-ac",
      "1",
      "-ar",
      "24000",
      "-b:a",
      "48k",
      tmpMp3,
    ]);
    fs.renameSync(tmpMp3, mp3Path);
    return { sizeBytes: fs.statSync(mp3Path).size, usedModel: model };
  } finally {
    try {
      if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
      if (fs.existsSync(tmpMp3)) fs.unlinkSync(tmpMp3);
    } catch {
      // ignore cleanup errors
    }
  }
}

async function synthViaLive(
  liveAi: GoogleGenAI,
  text: string,
  tmpBase: string,
  mp3Path: string
): Promise<{ sizeBytes: number; usedModel: string }> {
  const tmpPcm = `${tmpBase}.tmp.pcm`;
  const tmpMp3 = `${tmpBase}.tmp.mp3`;
  const chunks: Buffer[] = [];
  let settled = false;
  let doneResolve!: () => void;
  let doneReject!: (err: unknown) => void;

  const donePromise = new Promise<void>((res, rej) => {
    doneResolve = () => {
      if (!settled) {
        settled = true;
        res();
      }
    };
    doneReject = (err: unknown) => {
      if (!settled) {
        settled = true;
        rej(err);
      }
    };
  });
  donePromise.catch(() => {});

  let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
  try {
    session = await liveAi.live.connect({
      model: "gemini-4-live",
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } },
        },
        systemInstruction:
          "You are a voice-over synthesizer for an Indian CBSE Class 12 teacher. Read the exact Hinglish text sent by the user verbatim, clearly and naturally with an engaging Indian accent. Output ONLY the spoken text—never add greetings, intro, commentary, or extra words.",
      },
      callbacks: {
        onmessage: (msg: LiveServerMessage) => {
          const sc = msg.serverContent;
          for (const part of sc?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              chunks.push(Buffer.from(part.inlineData.data, "base64"));
            }
          }
          if (sc?.turnComplete) {
            doneResolve();
          }
        },
        onerror: (err: unknown) => {
          doneReject(err);
        },
        onclose: (ev: { code?: number; reason?: string }) => {
          if (!settled) {
            doneReject(new Error(`Live socket closed (${ev?.code ?? "?"}): ${ev?.reason || "closed"}`));
          }
        },
      },
    });

    session.sendClientContent({
      turns: [{ role: "user", parts: [{ text }] }],
      turnComplete: true,
    });

    await Promise.race([
      donePromise,
      new Promise((_, rej) => setTimeout(() => rej(new Error("Live turn timeout (42s)")), 42000)),
    ]);

    const pcm = Buffer.concat(chunks);
    // 24kHz 16-bit mono = 48000 bytes/sec. Require proportional duration to reject truncated turns.
    const minPcmBytes = Math.floor(Math.max(1.4, text.length / 48) * 48000);
    if (pcm.length < minPcmBytes) {
      throw new Error(`Live PCM too short (${pcm.length} < ${minPcmBytes} bytes)`);
    }

    fs.writeFileSync(tmpPcm, pcm);
    await execFileAsync("ffmpeg", [
      "-y",
      "-f",
      "s16le",
      "-ar",
      "24000",
      "-ac",
      "1",
      "-i",
      tmpPcm,
      "-ac",
      "1",
      "-ar",
      "24000",
      "-b:a",
      "48k",
      tmpMp3,
    ]);
    fs.renameSync(tmpMp3, mp3Path);
    return { sizeBytes: fs.statSync(mp3Path).size, usedModel: "gemini-4-live" };
  } finally {
    try {
      session?.close();
    } catch {
      // ignore close errors
    }
    try {
      if (fs.existsSync(tmpPcm)) fs.unlinkSync(tmpPcm);
      if (fs.existsSync(tmpMp3)) fs.unlinkSync(tmpMp3);
    } catch {
      // ignore cleanup errors
    }
  }
}

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set.");
    process.exit(1);
  }

  const subjectFilter = parseArg("subject", "all");
  const chapterFilter = parseArg("chapter", "all");
  const limit = Number(parseArg("limit", "9999"));
  const concurrency = Math.max(1, Math.min(32, Number(parseArg("concurrency", "12"))));
  const engine = parseArg("engine", "auto"); // auto | tts | live
  const model = parseArg("model", "gemini-3.8-flash-tts");

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const allCues: Array<{
    chapterId: string;
    subjectId: string;
    topicId: string;
    topicTitle: string;
    cueId: string;
    text: string;
    highlightTag: string;
  }> = [];

  for (const ch of ALL_SYLLABUS_CHAPTERS) {
    if (subjectFilter !== "all" && ch.subjectId !== subjectFilter) continue;
    if (chapterFilter !== "all" && ch.id !== chapterFilter) continue;
    for (const t of ch.topics) {
      for (const c of t.narrationCues) {
        allCues.push({
          chapterId: ch.id,
          subjectId: ch.subjectId,
          topicId: t.id,
          topicTitle: t.title,
          cueId: c.id,
          text: c.hinglishText.trim(),
          highlightTag: c.highlightTag,
        });
      }
    }
  }

  const totalSyllabusCues = ALL_SYLLABUS_CHAPTERS.reduce(
    (s, ch) => s + ch.topics.reduce((ts, t) => ts + t.narrationCues.length, 0),
    0
  );

  const manifest: ManifestFile = fs.existsSync(MANIFEST_PATH)
    ? (JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")) as ManifestFile)
    : {
        version: 1,
        voice: "Kore",
        language: "hi-IN",
        model,
        generatedAt: new Date().toISOString(),
        totalCuesInSyllabus: totalSyllabusCues,
        clips: {},
      };
  manifest.totalCuesInSyllabus = totalSyllabusCues;

  // Reconcile any valid MP3s already written to disk if a prior run was interrupted
  for (const item of allCues) {
    const fileName = `${safeFileId(item.cueId)}.mp3`;
    const mp3Path = path.join(OUT_DIR, fileName);
    const minMp3Bytes = Math.max(8000, item.text.length * 60);
    if (fs.existsSync(mp3Path)) {
      const sz = fs.statSync(mp3Path).size;
      if (sz < minMp3Bytes) {
        fs.unlinkSync(mp3Path);
        delete manifest.clips[item.cueId];
      } else if (!manifest.clips[item.cueId]) {
        manifest.clips[item.cueId] = {
          cueId: item.cueId,
          topicId: item.topicId,
          topicTitle: item.topicTitle,
          chapterId: item.chapterId,
          subjectId: item.subjectId,
          highlightTag: item.highlightTag,
          text: item.text,
          textHash: hashText(item.text),
          url: `/audio/cues/${fileName}`,
          mimeType: "audio/mpeg",
          voice: "Kore",
          model: "gemini-4-live",
          sizeBytes: sz,
          savedAt: new Date().toISOString(),
        };
      }
    }
  }

  const missing = allCues.filter((item) => {
    const fileName = `${safeFileId(item.cueId)}.mp3`;
    const mp3Path = path.join(OUT_DIR, fileName);
    const minMp3Bytes = Math.max(8000, item.text.length * 60);
    return !(manifest.clips[item.cueId] && fs.existsSync(mp3Path) && fs.statSync(mp3Path).size >= minMp3Bytes);
  });

  const target = missing.slice(0, limit);
  console.log(
    JSON.stringify({
      filter: { subject: subjectFilter, chapter: chapterFilter, limit, concurrency, engine, model },
      totalInFilter: allCues.length,
      alreadyDone: allCues.length - missing.length,
      toGenerateNow: target.length,
    })
  );

  if (target.length === 0) {
    const tmpPath = `${MANIFEST_PATH}.tmp`;
    manifest.generatedAt = new Date().toISOString();
    fs.writeFileSync(tmpPath, JSON.stringify(manifest, null, 2));
    fs.renameSync(tmpPath, MANIFEST_PATH);
    console.log("All matching clips are already downloaded offline.");
    return;
  }

  const audioAi = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: "v1beta",
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });

  let cursor = 0;
  let completed = 0;
  let failed = 0;
  let ttsExhausted = engine === "live";
  let stopForQuota = false;

  const flushManifest = () => {
    manifest.generatedAt = new Date().toISOString();
    const tmpPath = `${MANIFEST_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(manifest, null, 2));
    fs.renameSync(tmpPath, MANIFEST_PATH);
  };
  flushManifest();

  async function processItem(item: (typeof target)[number]) {
    const fileName = `${safeFileId(item.cueId)}.mp3`;
    const mp3Path = path.join(OUT_DIR, fileName);
    const tmpBase = path.join(OUT_DIR, safeFileId(item.cueId));

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      if (stopForQuota) return;
      try {
        let res: { sizeBytes: number; usedModel: string };
        if (!ttsExhausted && engine !== "live") {
          try {
            res = await synthViaTts(audioAi, model, item.text, tmpBase, mp3Path);
          } catch (ttsErr: unknown) {
            const anyErr = ttsErr as { status?: number; message?: string };
            const msg = String(anyErr?.message || ttsErr);
            if (
              engine === "auto" &&
              (anyErr?.status === 429 || /429|rate limit|quota|Free Tier/i.test(msg))
            ) {
              if (!ttsExhausted) {
                ttsExhausted = true;
                console.warn("TTS daily quota hit -> switching seamlessly to gemini-4-live (Kore)!");
              }
              res = await synthViaLive(audioAi, item.text, tmpBase, mp3Path);
            } else {
              throw ttsErr;
            }
          }
        } else {
          res = await synthViaLive(audioAi, item.text, tmpBase, mp3Path);
        }

        manifest.clips[item.cueId] = {
          cueId: item.cueId,
          topicId: item.topicId,
          topicTitle: item.topicTitle,
          chapterId: item.chapterId,
          subjectId: item.subjectId,
          highlightTag: item.highlightTag,
          text: item.text,
          textHash: hashText(item.text),
          url: `/audio/cues/${fileName}`,
          mimeType: "audio/mpeg",
          voice: "Kore",
          model: res.usedModel,
          sizeBytes: res.sizeBytes,
          savedAt: new Date().toISOString(),
        };
        completed += 1;
        if (completed % 5 === 0 || completed === target.length) {
          flushManifest();
        }
        console.log(
          `OK [${completed}/${target.length}] ${item.chapterId}/${fileName} (${Math.round(res.sizeBytes / 1024)} KB, ${res.usedModel}) total=${Object.keys(manifest.clips).length}`
        );
        return;
      } catch (err: unknown) {
        const anyErr = err as { status?: number; message?: string };
        const status = anyErr?.status;
        const msg = String(anyErr?.message || err);
        if (status === 429 && /per day|daily|Free Tier/i.test(msg)) {
          console.error("DAILY_QUOTA_HIT:", msg.slice(0, 300));
          stopForQuota = true;
          flushManifest();
          return;
        }
        if (/quota|resource exhausted|429/i.test(msg) && attempt === 4) {
          console.error("QUOTA_STOP:", msg.slice(0, 300));
          stopForQuota = true;
          flushManifest();
          return;
        }
        if (attempt < 4) {
          const waitMs = 1500 * attempt + Math.floor(Math.random() * 800);
          console.warn(`RETRY ${attempt}/4 ${item.cueId} (${status || "ws"}): ${msg.slice(0, 90)}`);
          await sleep(waitMs);
          continue;
        }
        failed += 1;
        console.error(`FAIL ${item.cueId}:`, status, msg.slice(0, 200));
        return;
      }
    }
  }

  const workers = Array.from({ length: concurrency }, async () => {
    while (!stopForQuota) {
      const idx = cursor;
      cursor += 1;
      if (idx >= target.length) return;
      await processItem(target[idx]);
    }
  });

  await Promise.all(workers);
  flushManifest();
  console.log(
    JSON.stringify({
      done: true,
      completed,
      failed,
      stopForQuota,
      manifestTotal: Object.keys(manifest.clips).length,
      totalSyllabusCues,
    })
  );
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
