import express from "express";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import {
  buildChatSystemInstruction,
  buildStatelessInteractionInput,
  MAX_MESSAGE_LENGTH,
  normalizeSubjectScope,
  sanitizeChatHistory,
  sanitizeStudyContext,
} from "./src/utils/chatTutor";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_AUDIO_DIR = path.resolve(__dirname, "public/audio");
const CUES_DIR = path.join(PUBLIC_AUDIO_DIR, "cues");
const MANIFEST_PATH = path.join(PUBLIC_AUDIO_DIR, "manifest.json");

const ALLOWED_TTS_MODELS = new Set([
  "gemini-3.8-flash-lite-tts",
  "gemini-3.8-flash-tts",
]);

// Dedicated v1beta client for Gemini TTS models (SDK 3.0+ defaults to v1).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Live API (BidiGenerateContent) also requires v1beta at client construction time.
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Interactions API client for the CBSE Boards AI Study Tutor chatbot.
const chatAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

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

const DEFAULT_TOTAL_CUES = 655;

function hashText(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

function safeFileId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80);
}

function readManifest(): ManifestFile {
  try {
    if (fs.existsSync(MANIFEST_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")) as ManifestFile;
      if (parsed && typeof parsed === "object" && parsed.clips && typeof parsed.clips === "object") {
        return parsed;
      }
    }
  } catch {
    // Return empty fallback manifest
  }
  return {
    version: 1,
    voice: "Kore",
    language: "hi-IN",
    model: "gemini-3.8-flash-tts",
    generatedAt: new Date().toISOString(),
    totalCuesInSyllabus: DEFAULT_TOTAL_CUES,
    clips: {},
  };
}

function writeManifest(manifest: ManifestFile): void {
  fs.mkdirSync(PUBLIC_AUDIO_DIR, { recursive: true });
  manifest.generatedAt = new Date().toISOString();
  const tmpPath = `${MANIFEST_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(manifest, null, 2));
  fs.renameSync(tmpPath, MANIFEST_PATH);
}

function hasUsableApiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0);
}

const modelCooldowns = new Map<string, { until: number; message: string }>();

function encodeWavBase64ToMp3Buffer(wavBase64: string, tempKey: string): { buffer: Buffer; mimeType: string; ext: string } {
  fs.mkdirSync(CUES_DIR, { recursive: true });
  const wavPath = path.join(CUES_DIR, `${tempKey}.tmp.wav`);
  const mp3Path = path.join(CUES_DIR, `${tempKey}.tmp.mp3`);
  try {
    fs.writeFileSync(wavPath, Buffer.from(wavBase64, "base64"));
    execFileSync(
      "ffmpeg",
      ["-y", "-i", wavPath, "-ac", "1", "-ar", "24000", "-b:a", "48k", mp3Path],
      { stdio: "ignore" }
    );
    const mp3Buf = fs.readFileSync(mp3Path);
    return { buffer: mp3Buf, mimeType: "audio/mpeg", ext: "mp3" };
  } catch {
    return { buffer: Buffer.from(wavBase64, "base64"), mimeType: "audio/wav", ext: "wav" };
  } finally {
    try {
      if (fs.existsSync(wavPath)) fs.unlinkSync(wavPath);
      if (fs.existsSync(mp3Path)) fs.unlinkSync(mp3Path);
    } catch {
      // ignore temp cleanup errors
    }
  }
}

async function synthLiveKoreMp3(
  text: string,
  tempKey: string
): Promise<{ buffer: Buffer; mimeType: string; ext: string; model: string }> {
  fs.mkdirSync(CUES_DIR, { recursive: true });
  const pcmPath = path.join(CUES_DIR, `${tempKey}.live.tmp.pcm`);
  const mp3Path = path.join(CUES_DIR, `${tempKey}.live.tmp.mp3`);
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
          if (sc?.turnComplete) doneResolve();
        },
        onerror: (err: unknown) => doneReject(err),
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
      new Promise((_, rej) => setTimeout(() => rej(new Error("Live turn timeout (45s)")), 45000)),
    ]);

    const pcm = Buffer.concat(chunks);
    const minPcmBytes = Math.floor(Math.max(1.5, text.length / 26) * 48000);
    if (pcm.length < minPcmBytes) {
      throw new Error(`Gemini Live returned short PCM (${pcm.length} < ${minPcmBytes} bytes)`);
    }

    fs.writeFileSync(pcmPath, pcm);
    execFileSync(
      "ffmpeg",
      ["-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", pcmPath, "-ac", "1", "-ar", "24000", "-b:a", "48k", mp3Path],
      { stdio: "ignore" }
    );
    return {
      buffer: fs.readFileSync(mp3Path),
      mimeType: "audio/mpeg",
      ext: "mp3",
      model: "gemini-4-live",
    };
  } finally {
    try {
      session?.close();
    } catch {
      // ignore close errors
    }
    try {
      if (fs.existsSync(pcmPath)) fs.unlinkSync(pcmPath);
      if (fs.existsSync(mp3Path)) fs.unlinkSync(mp3Path);
    } catch {
      // ignore temp cleanup errors
    }
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "256kb" }));

  // Serve bundled offline audio cleanly in both dev & production
  app.use("/audio", express.static(PUBLIC_AUDIO_DIR, { maxAge: "7d" }));

  app.get("/api/health", (_req, res) => {
    const manifest = readManifest();
    const now = Date.now();
    const cooldowns: Record<string, string> = {};
    for (const [m, info] of modelCooldowns.entries()) {
      if (info.until > now) cooldowns[m] = info.message;
    }
    res.json({
      ok: true,
      ttsConfigured: hasUsableApiKey(),
      chatConfigured: hasUsableApiKey(),
      bundledClipsCount: Object.keys(manifest.clips).length,
      totalCuesInSyllabus: manifest.totalCuesInSyllabus || DEFAULT_TOTAL_CUES,
      rateLimitedModels: cooldowns,
    });
  });

  app.get("/api/audio-pack/manifest", (_req, res) => {
    const manifest = readManifest();
    res.setHeader("Cache-Control", "no-store");
    res.json(manifest);
  });

  app.post("/api/tts", async (req, res) => {
    const body = (req.body ?? {}) as {
      text?: unknown;
      modelId?: unknown;
      cueId?: unknown;
      topicId?: unknown;
      topicTitle?: unknown;
      chapterId?: unknown;
      subjectId?: unknown;
      highlightTag?: unknown;
      persistToBundled?: unknown;
    };

    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text || text.length > 2000) {
      res.status(400).json({ error: "Please provide valid narration text (1–2000 chars)." });
      return;
    }

    const requestedModel =
      typeof body.modelId === "string" && ALLOWED_TTS_MODELS.has(body.modelId)
        ? body.modelId
        : "gemini-3.8-flash-tts";

    const cueId =
      typeof body.cueId === "string" && body.cueId.trim()
        ? safeFileId(body.cueId.trim())
        : `cue-${hashText(text)}`;

    // Tier 1: Serve immediately from inbuilt bundled disk audio with ZERO API call
    const manifest = readManifest();
    const existing =
      manifest.clips[cueId] ??
      Object.values(manifest.clips).find((c) => c.text.trim() === text);
    if (existing) {
      const diskPath = path.join(PUBLIC_AUDIO_DIR, existing.url.replace(/^\/audio\//, ""));
      if (fs.existsSync(diskPath) && fs.statSync(diskPath).size > 500) {
        const fileBuf = fs.readFileSync(diskPath);
        res.json({
          bundled: true,
          cueId: existing.cueId,
          url: existing.url,
          mimeType: existing.mimeType,
          modelId: existing.model,
          base64: fileBuf.toString("base64"),
          sizeBytes: fileBuf.length,
        });
        return;
      }
    }

    if (!hasUsableApiKey()) {
      res.status(503).json({
        error: "GEMINI_API_KEY is not configured on the server.",
        missingKey: true,
      });
      return;
    }

    // Try requested model first, then fallback to the other allowed Gemini 3.8 TTS model if not cooled down
    const now = Date.now();
    const candidates = [
      requestedModel,
      ...Array.from(ALLOWED_TTS_MODELS).filter((m) => m !== requestedModel),
    ];

    let lastErrorMessage = "";
    let sawRateLimit = false;

    for (const model of candidates) {
      const cooldown = modelCooldowns.get(model);
      if (cooldown && cooldown.until > now) {
        sawRateLimit = true;
        lastErrorMessage = cooldown.message;
        continue;
      }

      try {
        const interaction = await audioAi.interactions.create({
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
          generation_config: {
            speech_config: [{ language: "hi-IN", voice: "Kore" }],
          },
          store: false,
        });

        const wavBase64 = interaction.output_audio?.data;
        if (!wavBase64) {
          throw new Error("Gemini TTS returned empty audio data.");
        }

        const encoded = encodeWavBase64ToMp3Buffer(wavBase64, cueId);
        let savedUrl: string | undefined;

        if (body.persistToBundled !== false) {
          fs.mkdirSync(CUES_DIR, { recursive: true });
          const fileName = `${cueId}.${encoded.ext}`;
          const finalPath = path.join(CUES_DIR, fileName);
          fs.writeFileSync(finalPath, encoded.buffer);
          savedUrl = `/audio/cues/${fileName}`;

          const latestManifest = readManifest();
          latestManifest.clips[cueId] = {
            cueId,
            topicId: typeof body.topicId === "string" ? body.topicId : "custom",
            topicTitle: typeof body.topicTitle === "string" ? body.topicTitle : cueId,
            chapterId: typeof body.chapterId === "string" ? body.chapterId : "custom",
            subjectId: typeof body.subjectId === "string" ? body.subjectId : "history",
            highlightTag: typeof body.highlightTag === "string" ? body.highlightTag : "Narration",
            text,
            textHash: hashText(text),
            url: savedUrl,
            mimeType: encoded.mimeType,
            voice: "Kore",
            model,
            sizeBytes: encoded.buffer.length,
            savedAt: new Date().toISOString(),
          };
          writeManifest(latestManifest);
        }

        res.json({
          bundled: Boolean(savedUrl),
          cueId,
          url: savedUrl,
          mimeType: encoded.mimeType,
          modelId: model,
          base64: encoded.buffer.toString("base64"),
          sizeBytes: encoded.buffer.length,
        });
        return;
      } catch (err: unknown) {
        const anyErr = err as { status?: number; message?: string };
        const msg = String(anyErr?.message || err);
        lastErrorMessage = msg;
        if (anyErr?.status === 429 || /429|rate limit|quota/i.test(msg)) {
          sawRateLimit = true;
          const isDaily = /per day|daily|Free Tier/i.test(msg);
          modelCooldowns.set(model, {
            until: now + (isDaily ? 15 * 60 * 1000 : 30 * 1000),
            message: msg,
          });
          continue;
        }
        break;
      }
    }

    if (sawRateLimit) {
      // Fall back to gemini-4-live with Kore voice so offline download continues seamlessly
      try {
        const liveEncoded = await synthLiveKoreMp3(text, cueId);
        let savedUrl: string | undefined;

        if (body.persistToBundled !== false) {
          fs.mkdirSync(CUES_DIR, { recursive: true });
          const fileName = `${cueId}.${liveEncoded.ext}`;
          const finalPath = path.join(CUES_DIR, fileName);
          fs.writeFileSync(finalPath, liveEncoded.buffer);
          savedUrl = `/audio/cues/${fileName}`;

          const latestManifest = readManifest();
          latestManifest.clips[cueId] = {
            cueId,
            topicId: typeof body.topicId === "string" ? body.topicId : "custom",
            topicTitle: typeof body.topicTitle === "string" ? body.topicTitle : cueId,
            chapterId: typeof body.chapterId === "string" ? body.chapterId : "custom",
            subjectId: typeof body.subjectId === "string" ? body.subjectId : "history",
            highlightTag: typeof body.highlightTag === "string" ? body.highlightTag : "Narration",
            text,
            textHash: hashText(text),
            url: savedUrl,
            mimeType: liveEncoded.mimeType,
            voice: "Kore",
            model: liveEncoded.model,
            sizeBytes: liveEncoded.buffer.length,
            savedAt: new Date().toISOString(),
          };
          writeManifest(latestManifest);
        }

        res.json({
          bundled: Boolean(savedUrl),
          cueId,
          url: savedUrl,
          mimeType: liveEncoded.mimeType,
          modelId: liveEncoded.model,
          base64: liveEncoded.buffer.toString("base64"),
          sizeBytes: liveEncoded.buffer.length,
        });
        return;
      } catch (liveErr: unknown) {
        const liveMsg = String((liveErr as { message?: string })?.message || liveErr);
        res.status(429).json({
          error:
            "Kore TTS daily Free Tier limit reached (10 requests/day per model) and Live fallback was busy/rate-limited. Inbuilt & cached clips still play offline.",
          detail: `${lastErrorMessage.slice(0, 140)} | Live: ${liveMsg.slice(0, 120)}`,
          rateLimited: true,
        });
        return;
      }
    }

    res.status(502).json({
      error: lastErrorMessage.slice(0, 240) || "Failed to generate Kore Hinglish audio.",
    });
  });

  app.post("/api/chat", async (req, res) => {
    const body = (req.body ?? {}) as {
      message?: unknown;
      history?: unknown;
      subjectScope?: unknown;
      studyContext?: unknown;
      stream?: unknown;
    };

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({
        error: `Please enter a question between 1 and ${MAX_MESSAGE_LENGTH} characters.`,
      });
      return;
    }

    if (!hasUsableApiKey()) {
      res.status(503).json({
        error:
          "GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets to chat with the AI Study Tutor.",
        missingKey: true,
      });
      return;
    }

    const subjectScope = normalizeSubjectScope(body.subjectScope);
    const studyContext = sanitizeStudyContext(body.studyContext);
    const history = sanitizeChatHistory(body.history);
    const input = buildStatelessInteractionInput(history, message);
    const systemInstruction = buildChatSystemInstruction(subjectScope, studyContext);
    const wantsStream = body.stream !== false;

    try {
      if (!wantsStream) {
        const interaction = await chatAi.interactions.create({
          model: "gemini-helium",
          input,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: "low" },
          store: false,
        });
        const reply = interaction.output_text?.trim() ?? "";
        if (!reply) {
          res.status(502).json({ error: "Tutor returned an empty response. Please retry." });
          return;
        }
        res.json({ reply, model: "gemini-helium" });
        return;
      }

      const stream = await chatAi.interactions.create({
        model: "gemini-helium",
        input,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: "low" },
        stream: true,
        store: false,
      });

      let clientClosed = false;
      req.on("close", () => {
        clientClosed = true;
      });

      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders?.();

      let emittedChars = 0;
      for await (const event of stream) {
        if (clientClosed) break;
        if (event.event_type === "step.delta" && event.delta.type === "text" && event.delta.text) {
          emittedChars += event.delta.text.length;
          res.write(`data: ${JSON.stringify({ type: "delta", text: event.delta.text })}\n\n`);
        }
      }

      if (!clientClosed) {
        if (emittedChars === 0) {
          res.write(
            `data: ${JSON.stringify({
              type: "error",
              error: "Tutor returned an empty response. Please try rephrasing your question.",
            })}\n\n`
          );
        } else {
          res.write(`data: ${JSON.stringify({ type: "done", model: "gemini-helium" })}\n\n`);
        }
        res.end();
      }
    } catch (err: unknown) {
      const anyErr = err as { status?: number; message?: string };
      const rawMsg = String(anyErr?.message || err);
      const status = typeof anyErr?.status === "number" ? anyErr.status : 502;
      let friendly = rawMsg.slice(0, 240) || "Failed to reach Gemini API.";
      let outStatus = status;

      if (status === 403 || /PERMISSION_DENIED/i.test(rawMsg)) {
        outStatus = 403;
        friendly =
          "Gemini API access denied (403). Please verify your GEMINI_API_KEY in Settings > Secrets.";
      } else if (status === 400 && /API_KEY_INVALID|API key not valid/i.test(rawMsg)) {
        outStatus = 400;
        friendly =
          "Gemini API key appears invalid. Please check GEMINI_API_KEY in Settings > Secrets.";
      } else if (status === 429 || /RESOURCE_EXHAUSTED|rate limit|quota/i.test(rawMsg)) {
        outStatus = 429;
        friendly =
          "Gemini API quota/rate limit reached. Wait a moment and retry, or check your key in Settings > Secrets.";
      }

      if (!res.headersSent) {
        res.status(outStatus).json({ error: friendly });
      } else {
        res.write(`data: ${JSON.stringify({ type: "error", error: friendly })}\n\n`);
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    const manifest = readManifest();
    console.log(
      `Server listening on http://localhost:${port} (bundled Kore clips: ${Object.keys(manifest.clips).length})`
    );
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
