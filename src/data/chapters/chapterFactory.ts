import type { StudioSceneKey, Topic } from "../../types/history";

export interface RichHotspotSpec {
  id: string;
  label: string;
  dateOrPeriod: string;
  keywords: string[];
  primarySource: string;
  examSummary: string;
  hinglishHook: string;
  narrationTag: string;
  hinglishNarration: string;
}

export interface RichTopicSpec {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  timeframe: string;
  sceneKey: StudioSceneKey;
  nodes: [RichHotspotSpec, RichHotspotSpec, RichHotspotSpec];
  keyTerms: Array<{ term: string; definition: string }>;
  importantDates: Array<{ date: string; event: string }>;
  primarySources: string[];
  hinglishRecallHook: string;
  fiveMarkQuestion: string;
  fiveMarkIntro: string;
  fiveMarkPoints: string[];
  fiveMarkConclusion: string;
}

// Coordinates aligned cleanly with the 3 visual zones in SceneSubjectAtlas (1000x540)
const NODE_POSITIONS: Array<{ x: number; y: number }> = [
  { x: 20, y: 22 },
  { x: 50, y: 22 },
  { x: 80, y: 22 },
];

export function buildTopicsFromSpecs(specs: RichTopicSpec[]): Topic[] {
  return specs.map((spec) => ({
    id: spec.id,
    number: spec.number,
    title: spec.title,
    subtitle: spec.subtitle,
    timeframe: spec.timeframe,
    sceneKey: spec.sceneKey,
    hotspots: spec.nodes.map((node, idx) => ({
      id: node.id,
      label: node.label,
      x: NODE_POSITIONS[idx].x,
      y: NODE_POSITIONS[idx].y,
      dateOrPeriod: node.dateOrPeriod,
      keywords: node.keywords,
      primarySource: node.primarySource,
      examSummary: node.examSummary,
      hinglishHook: node.hinglishHook,
    })),
    narrationCues: spec.nodes.map((node, idx) => ({
      id: `cue-${spec.id}-${idx + 1}`,
      hotspotId: node.id,
      highlightTag: node.narrationTag,
      hinglishText: node.hinglishNarration,
    })),
    examNotes: {
      keyTerms: spec.keyTerms,
      importantDates: spec.importantDates,
      primarySources: spec.primarySources,
      hinglishRecallHook: spec.hinglishRecallHook,
      fiveMarkBlueprint: {
        question: spec.fiveMarkQuestion,
        intro: spec.fiveMarkIntro,
        points: spec.fiveMarkPoints,
        conclusion: spec.fiveMarkConclusion,
      },
    },
  }));
}
