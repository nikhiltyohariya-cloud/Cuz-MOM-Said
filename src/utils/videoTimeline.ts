import type { Hotspot, Topic } from "../types/history";

export interface TimelineCueSegment {
  cueId: string;
  cueIndex: number;
  hotspotId: string;
  highlightTag: string;
  hinglishText: string;
  duration: number;
  startTime: number;
  endTime: number;
}

export interface TimelineTopicSegment {
  topicId: string;
  topicIndex: number;
  topicNumber: number;
  title: string;
  startTime: number;
  endTime: number;
  duration: number;
  cues: TimelineCueSegment[];
}

export interface ChapterTimeline {
  segments: TimelineTopicSegment[];
  totalDuration: number;
}

export interface TimelinePosition {
  topicIndex: number;
  cueIndex: number;
  clampedTime: number;
  overallProgress: number; // 0 to 1
}

export interface CameraFocusTransform {
  scale: number;
  translateXPercent: number;
  translateYPercent: number;
}

export function estimateCueDurationSeconds(hinglishText: string): number {
  const words = hinglishText.trim().split(/\s+/).filter(Boolean).length;
  const rawSeconds = words / 2.45 + 1.2;
  return Math.max(4.5, Math.min(16, Math.round(rawSeconds * 10) / 10));
}

export function buildChapterTimeline(
  topics: Topic[],
  measuredDurations: Record<string, number> = {}
): ChapterTimeline {
  const segments: TimelineTopicSegment[] = [];
  let cursor = 0;

  topics.forEach((topic, topicIndex) => {
    const topicStart = cursor;
    const cues: TimelineCueSegment[] = [];

    topic.narrationCues.forEach((cue, cueIndex) => {
      const measured = measuredDurations[cue.id];
      const duration =
        typeof measured === "number" && Number.isFinite(measured) && measured > 0.5
          ? Math.round(measured * 10) / 10
          : estimateCueDurationSeconds(cue.hinglishText);

      const startTime = cursor;
      const endTime = startTime + duration;
      cursor = endTime;

      cues.push({
        cueId: cue.id,
        cueIndex,
        hotspotId: cue.hotspotId,
        highlightTag: cue.highlightTag,
        hinglishText: cue.hinglishText,
        duration,
        startTime,
        endTime,
      });
    });

    const topicEnd = cursor;
    segments.push({
      topicId: topic.id,
      topicIndex,
      topicNumber: topic.number,
      title: topic.title,
      startTime: topicStart,
      endTime: topicEnd,
      duration: Math.max(0, topicEnd - topicStart),
      cues,
    });
  });

  return {
    segments,
    totalDuration: cursor,
  };
}

export function findTimelinePositionAtTime(
  timeline: ChapterTimeline,
  seconds: number
): TimelinePosition {
  if (timeline.segments.length === 0 || timeline.totalDuration <= 0) {
    return {
      topicIndex: 0,
      cueIndex: 0,
      clampedTime: 0,
      overallProgress: 0,
    };
  }

  const clampedTime = Math.max(0, Math.min(timeline.totalDuration, seconds));
  const overallProgress = clampedTime / timeline.totalDuration;

  for (const segment of timeline.segments) {
    if (clampedTime <= segment.endTime || segment.topicIndex === timeline.segments.length - 1) {
      for (const cue of segment.cues) {
        if (clampedTime <= cue.endTime || cue.cueIndex === segment.cues.length - 1) {
          return {
            topicIndex: segment.topicIndex,
            cueIndex: cue.cueIndex,
            clampedTime,
            overallProgress,
          };
        }
      }
      return {
        topicIndex: segment.topicIndex,
        cueIndex: 0,
        clampedTime,
        overallProgress,
      };
    }
  }

  const lastSegment = timeline.segments[timeline.segments.length - 1];
  return {
    topicIndex: lastSegment.topicIndex,
    cueIndex: Math.max(0, lastSegment.cues.length - 1),
    clampedTime,
    overallProgress,
  };
}

export function getTimelineTimeForPosition(
  timeline: ChapterTimeline,
  topicIndex: number,
  cueIndex: number,
  cueElapsedSeconds = 0
): number {
  const segment = timeline.segments[topicIndex];
  if (!segment) return 0;
  const cue = segment.cues[cueIndex];
  if (!cue) return segment.startTime;
  const boundedElapsed = Math.max(0, Math.min(cue.duration, cueElapsedSeconds));
  return cue.startTime + boundedElapsed;
}

export function computeCameraFocusTransform(
  hotspot: Hotspot | null,
  enabled: boolean
): CameraFocusTransform {
  if (!enabled || !hotspot) {
    return {
      scale: 1,
      translateXPercent: 0,
      translateYPercent: 0,
    };
  }

  const scale = 1.08;
  // Gentle pan clamped safely within 1.08x zoom bounds so outer diagram edges stay visible
  const maxShift = 3.5;
  const rawX = (50 - hotspot.x) * 0.14;
  const rawY = (50 - hotspot.y) * 0.14;

  return {
    scale,
    translateXPercent: Math.max(-maxShift, Math.min(maxShift, Math.round(rawX * 100) / 100)),
    translateYPercent: Math.max(-maxShift, Math.min(maxShift, Math.round(rawY * 100) / 100)),
  };
}

export function formatVideoTimestamp(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
