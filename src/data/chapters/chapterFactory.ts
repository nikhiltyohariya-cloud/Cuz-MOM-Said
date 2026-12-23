import type { Hotspot, StudioSceneKey, Topic } from "../../types/history";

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

function getHotspotCoordinatesForSceneKey(
  sceneKey: StudioSceneKey
): Array<{ x: number; y: number }> {
  switch (sceneKey) {
    case "hist-timeline":
      return [
        { x: 20, y: 17 },
        { x: 50, y: 54 },
        { x: 80, y: 17 },
      ];
    case "hist-route":
    case "geo-spatial":
      return [
        { x: 20, y: 50 },
        { x: 50, y: 19 },
        { x: 80, y: 49 },
      ];
    case "hist-archive":
    case "pol-constitution":
      return [
        { x: 20, y: 31 },
        { x: 50, y: 31 },
        { x: 80, y: 31 },
      ];
    case "pol-geopolitics":
    case "pol-diplomacy":
      return [
        { x: 21, y: 20 },
        { x: 50, y: 54 },
        { x: 79, y: 20 },
      ];
    case "geo-metrics":
    case "pe-training":
      return [
        { x: 21.5, y: 52 },
        { x: 50, y: 36 },
        { x: 78.5, y: 20 },
      ];
    case "geo-system":
    case "pe-nutrition":
      return [
        { x: 50, y: 18 },
        { x: 21, y: 54 },
        { x: 79, y: 54 },
      ];
    case "eng-arc":
      return [
        { x: 20, y: 52 },
        { x: 50, y: 19 },
        { x: 80, y: 50 },
      ];
    case "eng-motifs":
    case "eng-rhetoric":
      return [
        { x: 21, y: 21 },
        { x: 50, y: 54 },
        { x: 79, y: 21 },
      ];
    case "pe-biomech":
      return [
        { x: 20, y: 50 },
        { x: 50, y: 19 },
        { x: 80, y: 50 },
      ];
    default:
      return [
        { x: 20, y: 22 },
        { x: 50, y: 22 },
        { x: 80, y: 22 },
      ];
  }
}

function chooseDiverseSceneKey(
  baseSceneKey: StudioSceneKey,
  nodeIdx: number,
  node: RichHotspotSpec
): StudioSceneKey {
  const combined = `${node.label} ${node.dateOrPeriod} ${node.keywords.join(" ")}`.toLowerCase();

  if (baseSceneKey.startsWith("hist-")) {
    if (/(route|trade|travel|march|revolt|canal|expedition|migration|coast|hill)/.test(combined)) {
      return "hist-route";
    }
    if (/(edict|source|constitution|assembly|proclamation|text|law|settlement|temple|archive)/.test(combined)) {
      return "hist-archive";
    }
    return nodeIdx === 1 ? "hist-timeline" : baseSceneKey;
  }

  if (baseSceneKey.startsWith("pol-")) {
    if (/(article|amendment|act|commission|election|constitution|unsc|charter|consensus)/.test(combined)) {
      return "pol-constitution";
    }
    if (/(treaty|accord|saarc|asean|bilateral|dialogue|peace|diplomacy)/.test(combined)) {
      return "pol-diplomacy";
    }
    return nodeIdx === 1 ? "pol-diplomacy" : baseSceneKey;
  }

  if (baseSceneKey.startsWith("geo-")) {
    if (/(density|rate|phase|growth|ratio|share|table|index|composition|stage|percent)/.test(combined)) {
      return "geo-metrics";
    }
    if (/(cycle|watershed|system|conservation|sustainable|pollution|pyramid|ecology)/.test(combined)) {
      return "geo-system";
    }
    if (/(belt|port|corridor|canal|highway|region|map|distribution|migration)/.test(combined)) {
      return "geo-spatial";
    }
    return nodeIdx === 2 ? "geo-system" : baseSceneKey;
  }

  if (baseSceneKey.startsWith("eng-")) {
    const cycle: StudioSceneKey[] = ["eng-arc", "eng-motifs", "eng-rhetoric"];
    return cycle[nodeIdx % cycle.length];
  }

  if (baseSceneKey.startsWith("pe-")) {
    if (/(calorie|diet|vitamin|mineral|triad|eating|nutrition|protein|bmi)/.test(combined)) {
      return "pe-nutrition";
    }
    if (/(cycle|test|fartlek|interval|circuit|flexibility|score|step)/.test(combined)) {
      return "pe-training";
    }
    return "pe-biomech";
  }

  return baseSceneKey;
}

export function buildTopicsFromSpecs(specs: RichTopicSpec[]): Topic[] {
  const topics: Topic[] = [];
  let topicNumber = 1;

  for (const spec of specs) {
    spec.nodes.forEach((node, idx) => {
      const resolvedSceneKey = chooseDiverseSceneKey(spec.sceneKey, idx, node);
      const coords = getHotspotCoordinatesForSceneKey(resolvedSceneKey);

      const primaryTerm = spec.keyTerms[idx % Math.max(1, spec.keyTerms.length)];
      const secondaryTerm = spec.keyTerms[(idx + 1) % Math.max(1, spec.keyTerms.length)];
      const dateEntry = spec.importantDates[idx % Math.max(1, spec.importantDates.length)];

      const termSummaryParts = [
        primaryTerm ? `${primaryTerm.term}: ${primaryTerm.definition}` : "",
        secondaryTerm && secondaryTerm.term !== primaryTerm?.term
          ? `${secondaryTerm.term}: ${secondaryTerm.definition}`
          : "",
        dateEntry ? `Key Milestone (${dateEntry.date}): ${dateEntry.event}.` : "",
      ].filter(Boolean);

      const pointA = spec.fiveMarkPoints[idx % spec.fiveMarkPoints.length] ?? spec.fiveMarkIntro;
      const pointB =
        spec.fiveMarkPoints[(idx + 1) % spec.fiveMarkPoints.length] ?? spec.fiveMarkConclusion;

      const hotspots: Hotspot[] = [
        {
          id: node.id,
          label: node.label,
          x: coords[0].x,
          y: coords[0].y,
          dateOrPeriod: node.dateOrPeriod,
          keywords: node.keywords,
          primarySource: node.primarySource,
          examSummary: node.examSummary,
          hinglishHook: node.hinglishHook,
        },
        {
          id: `${node.id}-evidence`,
          label: node.keywords.slice(0, 2).join(" · ") || "NCERT Evidence & Terms",
          x: coords[1].x,
          y: coords[1].y,
          dateOrPeriod: dateEntry?.date ?? spec.timeframe,
          keywords: [
            ...node.keywords.slice(0, 2),
            ...(primaryTerm ? [primaryTerm.term] : []),
          ].slice(0, 4),
          primarySource: spec.primarySources[0] ?? node.primarySource,
          examSummary:
            termSummaryParts.join(" ") ||
            `Core NCERT anchors for ${node.label}: ${node.keywords.join(", ")}.`,
          hinglishHook: spec.hinglishRecallHook,
        },
        {
          id: `${node.id}-exam`,
          label: "Board Exam Answer Points",
          x: coords[2].x,
          y: coords[2].y,
          dateOrPeriod: "CBSE 5-Mark Focus",
          keywords: [
            "Structured Recall",
            node.narrationTag,
            ...(node.keywords[2] ? [node.keywords[2]] : []),
          ].slice(0, 3),
          primarySource: spec.fiveMarkQuestion,
          examSummary: `${pointA} ${pointB !== pointA ? pointB : ""} ${spec.fiveMarkConclusion}`.trim(),
          hinglishHook: node.hinglishHook,
        },
      ];

      topics.push({
        id: `${spec.id}-n${idx + 1}`,
        number: topicNumber,
        title: node.label,
        subtitle: `${spec.title} · ${node.primarySource}`,
        timeframe: node.dateOrPeriod || spec.timeframe,
        sceneKey: resolvedSceneKey,
        hotspots,
        narrationCues: [
          {
            // Preserves exact cueId from /public/audio/manifest.json for offline Kore playback
            id: `cue-${spec.id}-${idx + 1}`,
            hotspotId: hotspots[0].id,
            highlightTag: node.narrationTag,
            hinglishText: node.hinglishNarration,
          },
          {
            id: `cue-${spec.id}-${idx + 1}-evidence`,
            hotspotId: hotspots[1].id,
            highlightTag: "NCERT Evidence & Terms",
            hinglishText: `${node.label} ke liye key NCERT points aur terms pakke rakho: ${node.keywords.slice(0, 3).join(", ")}. Recall trick: ${spec.hinglishRecallHook}`,
          },
          {
            id: `cue-${spec.id}-${idx + 1}-exam`,
            hotspotId: hotspots[2].id,
            highlightTag: "Board Exam Strategy",
            hinglishText: `Exam mein '${spec.fiveMarkQuestion}' aaye toh yeh structured point zaroor likhna: ${pointA}`,
          },
        ],
        examNotes: {
          keyTerms: spec.keyTerms,
          importantDates: spec.importantDates,
          primarySources: spec.primarySources,
          hinglishRecallHook: node.hinglishHook || spec.hinglishRecallHook,
          fiveMarkBlueprint: {
            question: spec.fiveMarkQuestion,
            intro: spec.fiveMarkIntro,
            points: spec.fiveMarkPoints,
            conclusion: spec.fiveMarkConclusion,
          },
        },
      });

      topicNumber += 1;
    });
  }

  return topics;
}
