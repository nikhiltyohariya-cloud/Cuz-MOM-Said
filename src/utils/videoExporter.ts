import type { Chapter, Hotspot, NarrationCue, Topic, VoiceMode } from "../types/history";
import { computeCameraFocusTransform, estimateCueDurationSeconds, formatVideoTimestamp } from "./videoTimeline";

export interface VideoExportProgress {
  phase: "preparing" | "recording" | "finalizing";
  label: string;
  percent: number;
  elapsedSeconds: number;
  totalSeconds: number;
}

export interface VideoExportResult {
  blob: Blob;
  url: string;
  filename: string;
  mimeType: string;
  durationSeconds: number;
  audioNotice?: string;
}

interface PreparedCueItem {
  topic: Topic;
  cue: NarrationCue;
  hotspot: Hotspot | null;
  audioBuffer: AudioBuffer | null;
  durationSeconds: number;
}

const VIDEO_WIDTH = 1280;
const VIDEO_HEIGHT = 720;

export function getSupportedVideoMimeType(): string | null {
  if (typeof MediaRecorder === "undefined") return null;
  const candidates = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return mime;
    }
  }
  return null;
}

async function dataUriToArrayBuffer(uri: string): Promise<ArrayBuffer> {
  const res = await fetch(uri);
  return res.arrayBuffer();
}

async function serializeSvgToImage(svgEl: SVGSVGElement): Promise<HTMLImageElement> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", "1000");
  clone.setAttribute("height", "540");

  const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
  styleEl.textContent = `
    text { font-family: Georgia, "Times New Roman", system-ui, sans-serif; }
  `;
  clone.insertBefore(styleEl, clone.firstChild);

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawArchivalGrid(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#f5efe2";
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  ctx.strokeStyle = "rgba(61, 79, 92, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= VIDEO_WIDTH; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, VIDEO_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= VIDEO_HEIGHT; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIDEO_WIDTH, y);
    ctx.stroke();
  }
}

function drawTitleCardFrame(
  ctx: CanvasRenderingContext2D,
  chapter: Chapter,
  topicsCount: number,
  progress01: number
) {
  drawArchivalGrid(ctx);

  // Archival inner frame
  ctx.strokeStyle = "rgba(44, 34, 30, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, VIDEO_WIDTH - 96, VIDEO_HEIGHT - 96);

  ctx.save();
  ctx.globalAlpha = Math.min(1, progress01 * 3);

  ctx.fillStyle = "#b55239";
  ctx.font = '600 18px "IBM Plex Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText(
    `CHRONOCANVAS · CBSE CLASS 12 HISTORY · PART ${chapter.bookPart}`,
    VIDEO_WIDTH / 2,
    220
  );

  ctx.fillStyle = "#2c221e";
  ctx.font = '700 46px Georgia, "Playfair Display", serif';
  ctx.fillText(`Theme ${chapter.chapterNumber}: ${chapter.title}`, VIDEO_WIDTH / 2, 295);

  ctx.fillStyle = "#5a4a42";
  ctx.font = '500 22px system-ui, sans-serif';
  ctx.fillText(
    `${chapter.period} · ${topicsCount} Visual ${topicsCount === 1 ? "Topic" : "Topics"} in Hinglish`,
    VIDEO_WIDTH / 2,
    350
  );

  // Decorative gold rule
  ctx.strokeStyle = "#c29b48";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(VIDEO_WIDTH / 2 - 120, 392);
  ctx.lineTo(VIDEO_WIDTH / 2 + 120, 392);
  ctx.stroke();

  ctx.fillStyle = "#3d4f5c";
  ctx.font = '600 17px system-ui, sans-serif';
  ctx.fillText("Animated 2D NCERT Explainer · Synchronized Kore Narration", VIDEO_WIDTH / 2, 438);
  ctx.restore();
}

function drawCueVideoFrame(
  ctx: CanvasRenderingContext2D,
  svgImage: HTMLImageElement | null,
  chapter: Chapter,
  topic: Topic,
  totalTopicsInChapter: number,
  cue: NarrationCue,
  hotspot: Hotspot | null,
  cueProgress01: number,
  elapsedSeconds: number,
  totalSeconds: number
) {
  drawArchivalGrid(ctx);

  // Top Header Strip (54px)
  ctx.fillStyle = "#faf6ed";
  ctx.fillRect(0, 0, VIDEO_WIDTH, 54);
  ctx.strokeStyle = "rgba(44, 34, 30, 0.16)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 54);
  ctx.lineTo(VIDEO_WIDTH, 54);
  ctx.stroke();

  ctx.fillStyle = "#b55239";
  ctx.font = '700 15px "IBM Plex Mono", monospace';
  ctx.textAlign = "left";
  ctx.fillText(`THEME ${chapter.chapterNumber} · TOPIC ${topic.number}/${totalTopicsInChapter}`, 32, 33);

  ctx.fillStyle = "#2c221e";
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText(topic.title, 280, 34);

  ctx.fillStyle = "#5a4a42";
  ctx.font = '600 14px "IBM Plex Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText(
    `${formatVideoTimestamp(elapsedSeconds)} / ${formatVideoTimestamp(totalSeconds)}`,
    VIDEO_WIDTH - 32,
    33
  );

  // Stage Area (1280 x 666 below header, preserving 1000:540 SVG centered)
  const stageTop = 58;
  const stageHeight = VIDEO_HEIGHT - stageTop;
  const svgAspect = 1000 / 540;
  let drawW = VIDEO_WIDTH - 48;
  let drawH = drawW / svgAspect;
  if (drawH > stageHeight - 20) {
    drawH = stageHeight - 20;
    drawW = drawH * svgAspect;
  }
  const baseX = (VIDEO_WIDTH - drawW) / 2;
  const baseY = stageTop + (stageHeight - drawH) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(baseX, baseY, drawW, drawH);
  ctx.clip();

  // Gentle eased Ken Burns focal zoom toward active hotspot
  const focus = computeCameraFocusTransform(hotspot, Boolean(hotspot));
  const ease = Math.sin(Math.min(1, cueProgress01 * 1.4) * (Math.PI / 2));
  const scale = 1 + (focus.scale - 1) * ease;
  const tx = (focus.translateXPercent / 100) * drawW * ease;
  const ty = (focus.translateYPercent / 100) * drawH * ease;

  const centerX = baseX + drawW / 2;
  const centerY = baseY + drawH / 2;
  ctx.translate(centerX + tx, centerY + ty);
  ctx.scale(scale, scale);
  ctx.translate(-centerX, -centerY);

  if (svgImage) {
    ctx.drawImage(svgImage, baseX, baseY, drawW, drawH);
  }

  // Animated Spotlight Ring on Active Hotspot
  if (hotspot) {
    const hx = baseX + (hotspot.x / 100) * drawW;
    const hy = baseY + (hotspot.y / 100) * drawH;
    const pulse = (cueProgress01 * 2.5) % 1;

    ctx.beginPath();
    ctx.arc(hx, hy, 16 + pulse * 20, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(181, 82, 57, ${1 - pulse})`;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(hx, hy, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#b55239";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#faf6ed";
    ctx.stroke();
  }
  ctx.restore();

  // Subtle stage border
  ctx.strokeStyle = "rgba(44, 34, 30, 0.16)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(baseX, baseY, drawW, drawH);

  // Lower-Third Dark Subtitle Gradient Scrim
  const scrimH = 144;
  const grad = ctx.createLinearGradient(0, VIDEO_HEIGHT - scrimH, 0, VIDEO_HEIGHT);
  grad.addColorStop(0, "rgba(26, 19, 16, 0)");
  grad.addColorStop(0.35, "rgba(26, 19, 16, 0.80)");
  grad.addColorStop(1, "rgba(26, 19, 16, 0.94)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, VIDEO_HEIGHT - scrimH, VIDEO_WIDTH, scrimH);

  // Subtitle Tag + Wrapped Hinglish Caption
  ctx.textAlign = "center";
  ctx.fillStyle = "#e7be6a";
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText(`Kore · ${cue.highlightTag}`, VIDEO_WIDTH / 2, VIDEO_HEIGHT - 84);

  ctx.fillStyle = "#faf6ed";
  ctx.font = '500 22px system-ui, sans-serif';
  const lines = wrapCanvasText(ctx, cue.hinglishText, VIDEO_WIDTH - 220).slice(0, 2);
  lines.forEach((line, idx) => {
    ctx.fillText(line, VIDEO_WIDTH / 2, VIDEO_HEIGHT - 54 + idx * 28);
  });
}

export async function exportChapterVideo({
  chapter,
  topicsToExport,
  voiceMode,
  fetchKoreAudioUri,
  activateTopicForCapture,
  previewCanvas,
  onProgress,
  signal,
}: {
  chapter: Chapter;
  topicsToExport: Topic[];
  voiceMode: VoiceMode;
  fetchKoreAudioUri: (text: string, cueId?: string) => Promise<string>;
  activateTopicForCapture: (topicId: string, hotspotId: string) => Promise<SVGSVGElement | null>;
  previewCanvas?: HTMLCanvasElement | null;
  onProgress: (info: VideoExportProgress) => void;
  signal: AbortSignal;
}): Promise<VideoExportResult> {
  const mimeType = getSupportedVideoMimeType();
  if (!mimeType) {
    throw new Error("This browser does not support WebM video recording (MediaRecorder).");
  }

  const audioCtx = new AudioContext();
  const dest = audioCtx.createMediaStreamDestination();
  const offscreenCanvas = document.createElement("canvas");
  offscreenCanvas.width = VIDEO_WIDTH;
  offscreenCanvas.height = VIDEO_HEIGHT;
  const ctx = offscreenCanvas.getContext("2d");
  if (!ctx) {
    await audioCtx.close();
    throw new Error("Could not initialize 2D video rendering canvas.");
  }

  const totalCuesCount = topicsToExport.reduce((sum, t) => sum + t.narrationCues.length, 0);
  const preparedItems: PreparedCueItem[] = [];
  let prepIndex = 0;
  let koreRateLimited = false;
  let audioNotice: string | undefined;

  try {
    // Phase 1: Prepare audio tracks & exact durations before recording starts
    for (const topic of topicsToExport) {
      for (const cue of topic.narrationCues) {
        if (signal.aborted) throw new DOMException("Export cancelled", "AbortError");
        prepIndex += 1;
        onProgress({
          phase: "preparing",
          label: `Preparing audio (${prepIndex}/${totalCuesCount}): ${topic.title}`,
          percent: Math.round((prepIndex / Math.max(1, totalCuesCount)) * 28),
          elapsedSeconds: 0,
          totalSeconds: 0,
        });

        let audioBuffer: AudioBuffer | null = null;
        let durationSeconds = estimateCueDurationSeconds(cue.hinglishText);

        if (voiceMode === "kore" && !koreRateLimited) {
          try {
            const uri = await fetchKoreAudioUri(cue.hinglishText, cue.id);
            const buf = await dataUriToArrayBuffer(uri);
            audioBuffer = await audioCtx.decodeAudioData(buf);
            if (Number.isFinite(audioBuffer.duration) && audioBuffer.duration > 0.4) {
              durationSeconds = audioBuffer.duration + 0.35;
            }
          } catch (err) {
            if (err instanceof Error && (err.name === "TtsRateLimitError" || /429|rate limit|quota/i.test(err.message))) {
              koreRateLimited = true;
              audioNotice =
                "Some uncached cues hit the Kore daily limit — exported bundled audio plus timed subtitles for the rest.";
            }
          }
        }

        const hotspot = topic.hotspots.find((h) => h.id === cue.hotspotId) ?? null;
        preparedItems.push({
          topic,
          cue,
          hotspot,
          audioBuffer,
          durationSeconds,
        });
      }
    }

    const introDuration = 1.6;
    const totalVideoDuration =
      introDuration + preparedItems.reduce((sum, item) => sum + item.durationSeconds, 0);

    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }

    // Create subtle silent keep-alive oscillator so MediaRecorder audio track stays active cleanly
    const silentGain = audioCtx.createGain();
    silentGain.gain.value = 0.0001;
    const silentOsc = audioCtx.createOscillator();
    silentOsc.connect(silentGain);
    silentGain.connect(dest);
    silentOsc.start();

    const videoStream = offscreenCanvas.captureStream(30);
    const combinedStream = new MediaStream([
      ...videoStream.getVideoTracks(),
      ...dest.stream.getAudioTracks(),
    ]);

    const recorder = new MediaRecorder(combinedStream, {
      mimeType,
      videoBitsPerSecond: 2_800_000,
    });
    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    const recordingStopped = new Promise<void>((resolve) => {
      recorder.onstop = () => resolve();
    });

    const syncPreview = () => {
      if (!previewCanvas) return;
      const pCtx = previewCanvas.getContext("2d");
      if (!pCtx) return;
      pCtx.drawImage(offscreenCanvas, 0, 0, previewCanvas.width, previewCanvas.height);
    };

    const runTimedLoop = (
      durationMs: number,
      onTick: (progress01: number) => void
    ): Promise<void> => {
      return new Promise<void>((resolve, reject) => {
        const start = performance.now();
        const step = () => {
          if (signal.aborted) {
            window.clearInterval(timer);
            reject(new DOMException("Export cancelled", "AbortError"));
            return;
          }
          const elapsedMs = performance.now() - start;
          const p = Math.min(1, elapsedMs / Math.max(1, durationMs));
          onTick(p);
          syncPreview();
          if (p >= 1) {
            window.clearInterval(timer);
            resolve();
          }
        };
        step();
        const timer = window.setInterval(step, 33);
      });
    };

    recorder.start(250);

    // Title Card Segment
    await runTimedLoop(introDuration * 1000, (p) => {
      drawTitleCardFrame(ctx, chapter, topicsToExport.length, p);
      onProgress({
        phase: "recording",
        label: `Recording archival title card…`,
        percent: 30,
        elapsedSeconds: p * introDuration,
        totalSeconds: totalVideoDuration,
      });
    });

    // Cue Segments
    let elapsedCursor = introDuration;
    for (let i = 0; i < preparedItems.length; i += 1) {
      if (signal.aborted) throw new DOMException("Export cancelled", "AbortError");
      const item = preparedItems[i];
      const svgEl = await activateTopicForCapture(item.topic.id, item.cue.hotspotId);
      const svgImg = svgEl ? await serializeSvgToImage(svgEl).catch(() => null) : null;

      let activeSource: AudioBufferSourceNode | null = null;
      if (item.audioBuffer) {
        activeSource = audioCtx.createBufferSource();
        activeSource.buffer = item.audioBuffer;
        activeSource.connect(dest);
        activeSource.start();
      }

      const segmentStart = elapsedCursor;
      try {
        await runTimedLoop(item.durationSeconds * 1000, (p) => {
          const currentSec = segmentStart + p * item.durationSeconds;
          drawCueVideoFrame(
            ctx,
            svgImg,
            chapter,
            item.topic,
            chapter.topics.length,
            item.cue,
            item.hotspot,
            p,
            currentSec,
            totalVideoDuration
          );
          onProgress({
            phase: "recording",
            label: `Topic ${item.topic.number}/${chapter.topics.length} · ${item.cue.highlightTag}`,
            percent: Math.min(98, 30 + Math.round((currentSec / totalVideoDuration) * 68)),
            elapsedSeconds: currentSec,
            totalSeconds: totalVideoDuration,
          });
        });
      } finally {
        if (activeSource) {
          try {
            activeSource.stop();
          } catch {
            // Already stopped
          }
        }
      }

      elapsedCursor += item.durationSeconds;
    }

    onProgress({
      phase: "finalizing",
      label: "Finalizing WebM video file…",
      percent: 99,
      elapsedSeconds: totalVideoDuration,
      totalSeconds: totalVideoDuration,
    });

    silentOsc.stop();
    recorder.stop();
    await recordingStopped;

    const blob = new Blob(chunks, { type: mimeType });
    const url = URL.createObjectURL(blob);
    const suffix =
      topicsToExport.length === 1
        ? `Topic-${topicsToExport[0].number}`
        : "Full-Chapter";
    const filename = `ChronoCanvas-Theme${chapter.chapterNumber}-${suffix}.webm`;

    return {
      blob,
      url,
      filename,
      mimeType,
      durationSeconds: totalVideoDuration,
      audioNotice,
    };
  } finally {
    await audioCtx.close().catch(() => {});
  }
}
