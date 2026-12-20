import { useCallback, useEffect, useRef, useState } from "react";
import type {
  AudioTierStatus,
  NarrationCue,
  PlaybackSpeed,
  SubjectId,
  TtsModelId,
  VoiceMode,
} from "../types/history";
import { buildAudioCacheKey } from "../utils/audioPackUtils";
import {
  fetchUrlAsDataUri,
  findBundledClip,
  getCachedAudioClipAnyModel,
  listAllCachedAudioClips,
  loadBundledAudioManifest,
  saveCachedAudioClip,
  toDataUri,
  type BundledAudioManifest,
} from "../utils/offlineAudioStore";
import { estimateCueDurationSeconds } from "../utils/videoTimeline";

export class TtsRateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TtsRateLimitError";
  }
}

interface UseNarrationPlayerOptions {
  subjectId: SubjectId;
  chapterId: string;
  topicId: string | null;
  topicTitle?: string;
  cues: NarrationCue[];
  speed: PlaybackSpeed;
  voiceMode: VoiceMode;
  ttsModelId: TtsModelId;
  autoAdvanceTopic?: boolean;
  onRequestNextTopic?: () => boolean;
  onTopicFinished?: (topicId: string) => void;
  onManifestUpdated?: (manifest: BundledAudioManifest) => void;
}

interface PendingTopicCueState {
  cueIndex: number;
  autoPlay: boolean;
}

export function useNarrationPlayer({
  subjectId,
  chapterId,
  topicId,
  topicTitle,
  cues,
  speed,
  voiceMode,
  ttsModelId,
  autoAdvanceTopic = false,
  onRequestNextTopic,
  onTopicFinished,
  onManifestUpdated,
}: UseNarrationPlayerOptions) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [currentCueIndex, setCurrentCueIndex] = useState(0);
  const [cueElapsedSeconds, setCueElapsedSeconds] = useState(0);
  const [cueDurations, setCueDurations] = useState<Record<string, number>>({});
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [audioTierStatus, setAudioTierStatus] = useState<AudioTierStatus>("bundled");
  const [bundledManifest, setBundledManifest] = useState<BundledAudioManifest | null>(null);
  const [cachedClipCount, setCachedClipCount] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackSessionRef = useRef(0);
  const isPlayingRef = useRef(false);
  const speedRef = useRef(speed);
  const cuesRef = useRef(cues);
  const topicIdRef = useRef(topicId);
  const topicTitleRef = useRef(topicTitle);
  const chapterIdRef = useRef(chapterId);
  const subjectIdRef = useRef(subjectId);
  const voiceModeRef = useRef(voiceMode);
  const ttsModelRef = useRef(ttsModelId);
  const manifestRef = useRef<BundledAudioManifest | null>(null);
  const rateLimitedRef = useRef(false);
  const autoAdvanceRef = useRef(autoAdvanceTopic);
  const onRequestNextTopicRef = useRef(onRequestNextTopic);
  const onTopicFinishedRef = useRef(onTopicFinished);
  const onManifestUpdatedRef = useRef(onManifestUpdated);
  const pendingTopicStateRef = useRef<PendingTopicCueState | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  isPlayingRef.current = isPlaying;
  speedRef.current = speed;
  cuesRef.current = cues;
  topicIdRef.current = topicId;
  topicTitleRef.current = topicTitle;
  chapterIdRef.current = chapterId;
  subjectIdRef.current = subjectId;
  voiceModeRef.current = voiceMode;
  ttsModelRef.current = ttsModelId;
  manifestRef.current = bundledManifest;
  autoAdvanceRef.current = autoAdvanceTopic;
  onRequestNextTopicRef.current = onRequestNextTopic;
  onTopicFinishedRef.current = onTopicFinished;
  onManifestUpdatedRef.current = onManifestUpdated;

  const refreshAudioIndex = useCallback(async () => {
    const [manifest, cached] = await Promise.all([
      loadBundledAudioManifest(),
      listAllCachedAudioClips(),
    ]);
    if (manifest) {
      setBundledManifest(manifest);
      manifestRef.current = manifest;
      onManifestUpdatedRef.current?.(manifest);
    }
    setCachedClipCount(cached.length);
  }, []);

  useEffect(() => {
    void refreshAudioIndex();
  }, [refreshAudioIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const stopAllAudio = useCallback(() => {
    playbackSessionRef.current += 1;
    clearFallbackTimer();
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.pause();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsLoadingAudio(false);
  }, [clearFallbackTimer]);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  const clearKoreRateLimit = useCallback(() => {
    rateLimitedRef.current = false;
    setAudioNotice(null);
  }, []);

  const resolveKoreAudioUri = useCallback(
    async (
      text: string,
      opts?: {
        cueId?: string;
        topicId?: string;
        topicTitle?: string;
        chapterId?: string;
        subjectId?: string;
        highlightTag?: string;
        allowOnline?: boolean;
      }
    ): Promise<{ uri: string; tier: AudioTierStatus; mimeType: string }> => {
      const trimmed = text.trim();
      const targetCueId = opts?.cueId;

      // 1. Inbuilt Bundled MP3 (zero API call, works offline with SW/Cache Storage)
      const bundled = findBundledClip(manifestRef.current, targetCueId, trimmed);
      if (bundled) {
        return { uri: bundled.url, tier: "bundled", mimeType: bundled.mimeType };
      }

      // 2. IndexedDB Browser Offline Cache (downloaded or imported JSON pack)
      const cached = await getCachedAudioClipAnyModel(trimmed, targetCueId);
      if (cached) {
        return {
          uri: toDataUri(cached.base64, cached.mimeType),
          tier: "cached",
          mimeType: cached.mimeType,
        };
      }

      if (opts?.allowOnline === false) {
        throw new Error("Clip not cached offline yet.");
      }

      if (rateLimitedRef.current) {
        throw new TtsRateLimitError(
          "Daily Free Tier quota reached (10/day per model). Inbuilt & cached clips play offline."
        );
      }

      // 3. Server-side Gemini Kore TTS proxy (saves straight to public/audio/ + IndexedDB!)
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: trimmed,
          modelId: ttsModelRef.current,
          cueId: targetCueId,
          topicId: opts?.topicId ?? topicIdRef.current ?? undefined,
          topicTitle: opts?.topicTitle ?? topicTitleRef.current ?? undefined,
          chapterId: opts?.chapterId ?? chapterIdRef.current,
          subjectId: opts?.subjectId ?? subjectIdRef.current,
          highlightTag: opts?.highlightTag,
          persistToBundled: true,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        bundled?: boolean;
        cueId?: string;
        url?: string;
        mimeType?: string;
        modelId?: TtsModelId;
        base64?: string;
        error?: string;
        rateLimited?: boolean;
      };

      if (!res.ok) {
        if (res.status === 429 || payload.rateLimited) {
          rateLimitedRef.current = true;
          throw new TtsRateLimitError(
            payload.error ||
              "Kore TTS daily Free Tier limit reached (10 requests/day per model)."
          );
        }
        throw new Error(payload.error || `Kore TTS request failed (${res.status})`);
      }

      const mimeType = payload.mimeType || "audio/mpeg";
      const usedModel: TtsModelId = payload.modelId ?? ttsModelRef.current;

      if (payload.base64) {
        await saveCachedAudioClip({
          cacheKey: buildAudioCacheKey(usedModel, trimmed),
          cueId: payload.cueId ?? targetCueId,
          text: trimmed,
          modelId: usedModel,
          mimeType,
          base64: payload.base64,
          updatedAt: Date.now(),
        });
        setCachedClipCount((n) => n + 1);
      }

      if (payload.bundled && payload.url) {
        void refreshAudioIndex();
        return { uri: payload.url, tier: "bundled", mimeType };
      }

      if (payload.base64) {
        return { uri: toDataUri(payload.base64, mimeType), tier: "online", mimeType };
      }

      if (payload.url) {
        return { uri: payload.url, tier: "bundled", mimeType };
      }

      throw new Error("Kore TTS returned no audio data.");
    },
    [refreshAudioIndex]
  );

  const fetchKoreAudioUri = useCallback(
    async (text: string, cueId?: string): Promise<string> => {
      const resolved = await resolveKoreAudioUri(text, { cueId });
      if (resolved.uri.startsWith("data:")) return resolved.uri;
      const dataUri = await fetchUrlAsDataUri(resolved.uri);
      return dataUri ?? resolved.uri;
    },
    [resolveKoreAudioUri]
  );

  const finishTopicOrStop = useCallback(() => {
    const finishedId = topicIdRef.current;
    if (finishedId) {
      onTopicFinishedRef.current?.(finishedId);
    }

    if (autoAdvanceRef.current && onRequestNextTopicRef.current) {
      pendingTopicStateRef.current = { cueIndex: 0, autoPlay: true };
      const advanced = onRequestNextTopicRef.current();
      if (advanced) {
        return;
      }
      pendingTopicStateRef.current = null;
    }

    setIsPlaying(false);
    setCueElapsedSeconds(0);
  }, []);

  const runTimedVisualFallback = useCallback(
    (cueIndex: number, sessionId: number, onAdvance: (nextIdx: number) => void) => {
      const cue = cuesRef.current[cueIndex];
      if (!cue) {
        setIsPlaying(false);
        return;
      }
      clearFallbackTimer();
      setAudioTierStatus("device");
      const targetDuration = estimateCueDurationSeconds(cue.hinglishText);
      const startedAt = Date.now();

      fallbackTimerRef.current = window.setInterval(() => {
        if (playbackSessionRef.current !== sessionId || !isPlayingRef.current) {
          clearFallbackTimer();
          return;
        }
        const elapsed = ((Date.now() - startedAt) / 1000) * speedRef.current;
        if (elapsed >= targetDuration) {
          clearFallbackTimer();
          const nextIdx = cueIndex + 1;
          if (nextIdx < cuesRef.current.length) {
            onAdvance(nextIdx);
          } else {
            finishTopicOrStop();
          }
        } else {
          setCueElapsedSeconds(elapsed);
        }
      }, 250);
    },
    [clearFallbackTimer, finishTopicOrStop]
  );

  const speakWithBrowserVoice = useCallback(
    (cueIndex: number, sessionId: number, onAdvance: (nextIdx: number) => void) => {
      const cue = cuesRef.current[cueIndex];
      if (!cue) {
        setIsPlaying(false);
        return;
      }
      setAudioTierStatus("device");

      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        runTimedVisualFallback(cueIndex, sessionId, onAdvance);
        return;
      }

      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) {
        runTimedVisualFallback(cueIndex, sessionId, onAdvance);
        return;
      }

      window.speechSynthesis.cancel();
      clearFallbackTimer();
      const startedAt = Date.now();
      let speechStarted = false;
      fallbackTimerRef.current = window.setInterval(() => {
        if (playbackSessionRef.current !== sessionId || !isPlayingRef.current) {
          clearFallbackTimer();
          return;
        }
        const elapsed = ((Date.now() - startedAt) / 1000) * speedRef.current;
        if (!speechStarted && elapsed > 0.9) {
          window.speechSynthesis.cancel();
          runTimedVisualFallback(cueIndex, sessionId, onAdvance);
          return;
        }
        setCueElapsedSeconds(elapsed);
      }, 250);

      const utterance = new SpeechSynthesisUtterance(cue.hinglishText);
      const preferredVoice =
        voices.find((v) => v.lang.toLowerCase() === "en-in") ??
        voices.find((v) => v.lang.toLowerCase() === "hi-in") ??
        voices.find((v) => v.lang.toLowerCase().startsWith("en"));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
        utterance.lang = preferredVoice.lang;
      } else {
        utterance.lang = "en-IN";
      }
      utterance.rate = speedRef.current;

      utterance.onstart = () => {
        speechStarted = true;
      };

      utterance.onend = () => {
        clearFallbackTimer();
        if (playbackSessionRef.current !== sessionId || !isPlayingRef.current) return;
        const nextIdx = cueIndex + 1;
        if (nextIdx < cuesRef.current.length) {
          onAdvance(nextIdx);
        } else {
          finishTopicOrStop();
        }
      };

      utterance.onerror = () => {
        clearFallbackTimer();
        if (playbackSessionRef.current !== sessionId) return;
        runTimedVisualFallback(cueIndex, sessionId, onAdvance);
      };

      window.speechSynthesis.speak(utterance);
    },
    [clearFallbackTimer, finishTopicOrStop, runTimedVisualFallback]
  );

  const playCueAtIndex = useCallback(
    async (cueIndex: number) => {
      const cue = cuesRef.current[cueIndex];
      if (!cue) {
        setIsPlaying(false);
        return;
      }

      stopAllAudio();
      const sessionId = playbackSessionRef.current;
      setCurrentCueIndex(cueIndex);
      setCueElapsedSeconds(0);
      setIsPlaying(true);

      const advance = (nextIdx: number) => {
        void playCueAtIndex(nextIdx);
      };

      if (voiceModeRef.current === "browser") {
        setAudioNotice(null);
        speakWithBrowserVoice(cueIndex, sessionId, advance);
        return;
      }

      // Kore offline-first waterfall: Bundled MP3 -> IndexedDB -> /api/tts -> Browser fallback
      setIsLoadingAudio(true);
      try {
        const resolved = await resolveKoreAudioUri(cue.hinglishText, {
          cueId: cue.id,
          topicId: topicIdRef.current ?? undefined,
          topicTitle: topicTitleRef.current,
          chapterId: chapterIdRef.current,
          subjectId: subjectIdRef.current,
          highlightTag: cue.highlightTag,
          allowOnline: true,
        });
        if (playbackSessionRef.current !== sessionId) return;

        setAudioTierStatus(resolved.tier);
        setAudioNotice(null);
        setIsLoadingAudio(false);

        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.src = resolved.uri;
        audio.playbackRate = speedRef.current;

        audio.onloadedmetadata = () => {
          if (Number.isFinite(audio.duration) && audio.duration > 0.2) {
            setCueDurations((prev) =>
              prev[cue.id] === audio.duration ? prev : { ...prev, [cue.id]: audio.duration }
            );
          }
        };

        audio.ontimeupdate = () => {
          if (playbackSessionRef.current !== sessionId) return;
          setCueElapsedSeconds(audio.currentTime || 0);
        };

        audio.onended = () => {
          if (playbackSessionRef.current !== sessionId) return;
          const nextIdx = cueIndex + 1;
          if (nextIdx < cuesRef.current.length) {
            advance(nextIdx);
          } else {
            finishTopicOrStop();
          }
        };

        audio.onerror = () => {
          if (playbackSessionRef.current !== sessionId) return;
          setAudioNotice("Could not decode Kore clip — switched to device voice fallback.");
          speakWithBrowserVoice(cueIndex, sessionId, advance);
        };

        await audio.play();
      } catch (err) {
        if (playbackSessionRef.current !== sessionId) return;
        setIsLoadingAudio(false);
        if (err instanceof TtsRateLimitError) {
          setAudioNotice(
            "Clip not yet downloaded & daily Kore quota (10/day) is full — playing local voice fallback."
          );
        } else {
          setAudioNotice(
            "Clip not cached offline yet — playing local voice fallback. Download packs in Offline Audio."
          );
        }
        speakWithBrowserVoice(cueIndex, sessionId, advance);
      }
    },
    [finishTopicOrStop, resolveKoreAudioUri, speakWithBrowserVoice, stopAllAudio]
  );

  // Sync status badge when cue or mode changes while paused
  useEffect(() => {
    const cue = cues[currentCueIndex];
    if (!cue) return;
    if (voiceMode === "browser") {
      setAudioTierStatus("device");
      return;
    }
    const bundled = findBundledClip(bundledManifest, cue.id, cue.hinglishText);
    if (bundled) {
      setAudioTierStatus("bundled");
      return;
    }
    let active = true;
    void getCachedAudioClipAnyModel(cue.hinglishText, cue.id).then((hit) => {
      if (!active) return;
      setAudioTierStatus(hit ? "cached" : "online");
    });
    return () => {
      active = false;
    };
  }, [bundledManifest, cues, currentCueIndex, voiceMode, cachedClipCount]);

  useEffect(() => {
    const pending = pendingTopicStateRef.current;
    pendingTopicStateRef.current = null;

    stopAllAudio();
    setCueElapsedSeconds(0);

    if (pending && cues.length > 0) {
      const clampedIdx = Math.max(0, Math.min(cues.length - 1, pending.cueIndex));
      setCurrentCueIndex(clampedIdx);
      if (pending.autoPlay) {
        void playCueAtIndex(clampedIdx);
        return;
      }
    }

    setIsPlaying(false);
    setCurrentCueIndex(0);
  }, [topicId, cues, stopAllAudio, playCueAtIndex]);

  const prepareTopicTransition = useCallback((cueIndex: number, autoPlay: boolean) => {
    pendingTopicStateRef.current = { cueIndex, autoPlay };
  }, []);

  const togglePlay = useCallback(() => {
    if (cuesRef.current.length === 0) return;
    if (isPlayingRef.current) {
      stopAllAudio();
      setIsPlaying(false);
    } else {
      void playCueAtIndex(currentCueIndex);
    }
  }, [currentCueIndex, playCueAtIndex, stopAllAudio]);

  const stepCue = useCallback(
    (delta: -1 | 1) => {
      const nextIdx = Math.max(0, Math.min(cuesRef.current.length - 1, currentCueIndex + delta));
      if (isPlayingRef.current) {
        void playCueAtIndex(nextIdx);
      } else {
        setCurrentCueIndex(nextIdx);
        setCueElapsedSeconds(0);
      }
    },
    [currentCueIndex, playCueAtIndex]
  );

  const jumpToCue = useCallback(
    (cueIndex: number, forceAutoPlay?: boolean) => {
      if (cueIndex < 0 || cueIndex >= cuesRef.current.length) return;
      if (forceAutoPlay ?? isPlayingRef.current) {
        void playCueAtIndex(cueIndex);
      } else {
        setCurrentCueIndex(cueIndex);
        setCueElapsedSeconds(0);
      }
    },
    [playCueAtIndex]
  );

  return {
    isPlaying,
    isLoadingAudio,
    currentCueIndex,
    currentCue: cues[currentCueIndex] ?? null,
    cueElapsedSeconds,
    cueDurations,
    audioNotice,
    audioTierStatus,
    bundledManifest,
    cachedClipCount,
    togglePlay,
    stepCue,
    jumpToCue,
    stopAllAudio,
    prepareTopicTransition,
    resolveKoreAudioUri,
    fetchKoreAudioUri,
    refreshAudioIndex,
    clearKoreRateLimit,
  };
}
