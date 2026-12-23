import type { Chapter, Hotspot, StudioSceneKey, SubjectId, Topic } from "../../types/history";
import { SceneStageFrame } from "../SceneStageFrame";

export type AtlasSceneKey = Extract<
  StudioSceneKey,
  | "hist-timeline"
  | "hist-route"
  | "hist-archive"
  | "pol-geopolitics"
  | "pol-constitution"
  | "pol-diplomacy"
  | "geo-spatial"
  | "geo-metrics"
  | "geo-system"
  | "eng-arc"
  | "eng-motifs"
  | "eng-rhetoric"
  | "pe-biomech"
  | "pe-nutrition"
  | "pe-training"
>;

interface SceneSubjectAtlasProps {
  sceneKey: AtlasSceneKey;
  chapter: Chapter;
  topic: Topic;
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  onSelectHotspot: (hs: Hotspot) => void;
}

interface PaletteConfig {
  accent: string;
  accentSoft: string;
  secondary: string;
  secondarySoft: string;
  badgeLabel: string;
}

const SCENE_PALETTES: Record<SubjectId, PaletteConfig> = {
  history: {
    accent: "#b55239",
    accentSoft: "#f9e7e0",
    secondary: "#8b6b23",
    secondarySoft: "#f7efda",
    badgeLabel: "Archival Chronicle",
  },
  polsci: {
    accent: "#3d4f5c",
    accentSoft: "#e7edf1",
    secondary: "#b55239",
    secondarySoft: "#f9e7e0",
    badgeLabel: "Political Framework",
  },
  geography: {
    accent: "#2e6f40",
    accentSoft: "#e6efe8",
    secondary: "#3d4f5c",
    secondarySoft: "#e7edf1",
    badgeLabel: "Spatial Analysis",
  },
  english: {
    accent: "#7a3b48",
    accentSoft: "#f6e7ea",
    secondary: "#8b6b23",
    secondarySoft: "#f7efda",
    badgeLabel: "Literary Study",
  },
  pe: {
    accent: "#b55239",
    accentSoft: "#f9e7e0",
    secondary: "#2e6f40",
    secondarySoft: "#e6efe8",
    badgeLabel: "Sports Science",
  },
};

type Archetype =
  | "timeline"
  | "route"
  | "architecture"
  | "geopolitics"
  | "metrics"
  | "cycle"
  | "arc"
  | "constellation"
  | "biomech";

function getArchetype(sceneKey: AtlasSceneKey): Archetype {
  switch (sceneKey) {
    case "hist-timeline":
      return "timeline";
    case "hist-route":
    case "geo-spatial":
      return "route";
    case "hist-archive":
    case "pol-constitution":
      return "architecture";
    case "pol-geopolitics":
    case "pol-diplomacy":
      return "geopolitics";
    case "geo-metrics":
    case "pe-training":
      return "metrics";
    case "geo-system":
    case "pe-nutrition":
      return "cycle";
    case "eng-arc":
      return "arc";
    case "eng-motifs":
    case "eng-rhetoric":
      return "constellation";
    case "pe-biomech":
      return "biomech";
  }
}

interface NodeSlot {
  cx: number;
  cy: number;
  w: number;
  h: number;
}

function getLayoutSlots(archetype: Archetype): NodeSlot[] {
  switch (archetype) {
    case "timeline":
      return [
        { cx: 200, cy: 166, w: 266, h: 158 },
        { cx: 500, cy: 354, w: 266, h: 158 },
        { cx: 800, cy: 166, w: 266, h: 158 },
      ];
    case "route":
      return [
        { cx: 200, cy: 344, w: 266, h: 158 },
        { cx: 500, cy: 168, w: 266, h: 158 },
        { cx: 800, cy: 336, w: 266, h: 158 },
      ];
    case "architecture":
      return [
        { cx: 200, cy: 260, w: 262, h: 274 },
        { cx: 500, cy: 260, w: 262, h: 274 },
        { cx: 800, cy: 260, w: 262, h: 274 },
      ];
    case "geopolitics":
      return [
        { cx: 208, cy: 170, w: 266, h: 158 },
        { cx: 500, cy: 354, w: 266, h: 158 },
        { cx: 792, cy: 170, w: 266, h: 158 },
      ];
    case "metrics":
      return [
        { cx: 208, cy: 344, w: 260, h: 156 },
        { cx: 500, cy: 258, w: 260, h: 156 },
        { cx: 792, cy: 172, w: 260, h: 156 },
      ];
    case "cycle":
      return [
        { cx: 500, cy: 168, w: 266, h: 156 },
        { cx: 208, cy: 352, w: 266, h: 156 },
        { cx: 792, cy: 352, w: 266, h: 156 },
      ];
    case "arc":
      return [
        { cx: 200, cy: 348, w: 264, h: 156 },
        { cx: 500, cy: 170, w: 264, h: 156 },
        { cx: 800, cy: 342, w: 264, h: 156 },
      ];
    case "constellation":
      return [
        { cx: 208, cy: 172, w: 264, h: 156 },
        { cx: 500, cy: 354, w: 264, h: 156 },
        { cx: 792, cy: 172, w: 264, h: 156 },
      ];
    case "biomech":
      return [
        { cx: 200, cy: 342, w: 264, h: 156 },
        { cx: 500, cy: 170, w: 264, h: 156 },
        { cx: 800, cy: 342, w: 264, h: 156 },
      ];
  }
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = "";

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length === maxLines) {
          const prev = lines[maxLines - 1];
          lines[maxLines - 1] =
            prev.length > maxChars - 1 ? `${prev.slice(0, maxChars - 1)}…` : `${prev}…`;
          return lines;
        }
      }
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function renderStageSubstrate(
  archetype: Archetype,
  palette: PaletteConfig,
  topicTitle: string,
  slots: NodeSlot[]
) {
  switch (archetype) {
    case "timeline":
      return (
        <g aria-hidden="true">
          {/* Chronological Spine at y=268 */}
          <line x1="90" y1="268" x2="910" y2="268" stroke="#2c221e" strokeWidth="3" strokeOpacity="0.24" />
          <path
            d="M 100 268 L 900 268"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
            strokeDasharray="10 6"
            className="anim-route-flow"
          />
          <polygon points="906,262 920,268 906,274" fill={palette.accent} />
          {/* Connectors from Timeline Spine to Alternating Milestone Plaques */}
          <line x1="200" y1="246" x2="200" y2="268" stroke={palette.accent} strokeWidth="2" />
          <line x1="500" y1="268" x2="500" y2="292" stroke={palette.secondary} strokeWidth="2" />
          <line x1="800" y1="246" x2="800" y2="268" stroke={palette.accent} strokeWidth="2" />
          <circle cx="200" cy="268" r="8" fill="#faf6ed" stroke={palette.accent} strokeWidth="2.5" />
          <circle cx="500" cy="268" r="8" fill="#faf6ed" stroke={palette.secondary} strokeWidth="2.5" />
          <circle cx="800" cy="268" r="8" fill="#faf6ed" stroke={palette.accent} strokeWidth="2.5" />
          <text x="96" y="258" fill="#5a4a42" fontSize="10" fontWeight="700">
            ORIGIN
          </text>
          <text x="904" y="256" textAnchor="end" fill="#5a4a42" fontSize="10" fontWeight="700">
            OUTCOME
          </text>
        </g>
      );

    case "route":
      return (
        <g aria-hidden="true">
          {/* Subtle Topographic Graticule & Contour Lines */}
          <ellipse cx="500" cy="285" rx="390" ry="175" fill="none" stroke={palette.secondary} strokeOpacity="0.14" strokeDasharray="4 6" />
          <ellipse cx="500" cy="285" rx="260" ry="118" fill="none" stroke={palette.secondary} strokeOpacity="0.18" />
          {/* Compass Rose */}
          <g transform="translate(895, 134)">
            <circle r="24" fill="#faf6ed" stroke={palette.secondary} strokeWidth="1.4" strokeOpacity="0.55" />
            <polygon points="0,-18 4,-4 18,0 4,4 0,18 -4,4 -18,0 -4,-4" fill={palette.accent} opacity="0.8" />
            <text x="0" y="-27" textAnchor="middle" fill="#5a4a42" fontSize="9.5" fontWeight="700">N</text>
          </g>
          {/* Animated Route Curves Connecting the 3 Hubs */}
          <path
            d={`M ${slots[0].cx} ${slots[0].cy - 76} Q 340 165 ${slots[1].cx} ${slots[1].cy}`}
            fill="none"
            stroke={palette.accent}
            strokeWidth="2.8"
            strokeDasharray="8 6"
            className="anim-route-flow"
          />
          <path
            d={`M ${slots[1].cx} ${slots[1].cy} Q 660 165 ${slots[2].cx} ${slots[2].cy - 76}`}
            fill="none"
            stroke={palette.secondary}
            strokeWidth="2.8"
            strokeDasharray="8 6"
            className="anim-route-flow"
          />
        </g>
      );

    case "architecture":
      return (
        <g aria-hidden="true">
          {/* Classical Constitutional / Archival Pediment */}
          <polygon
            points="72,148 500,88 928,148"
            fill="#ebe2cf"
            stroke={palette.accent}
            strokeWidth="2.2"
          />
          <text x="500" y="133" textAnchor="middle" fill={palette.accent} fontSize="11.5" fontWeight="700" letterSpacing="0.8">
            {wrapLines(topicTitle.toUpperCase(), 58, 1)[0]}
          </text>
          <rect x="64" y="148" width="872" height="12" rx="3" fill={palette.accent} opacity="0.85" />
          {/* Foundation Plinth */}
          <rect x="64" y="440" width="872" height="16" rx="4" fill="#2c221e" opacity="0.85" />
          <rect x="84" y="456" width="832" height="10" rx="2" fill={palette.secondary} opacity="0.65" />
        </g>
      );

    case "geopolitics":
      return (
        <g aria-hidden="true">
          {/* Concentric Strategic Radar */}
          <circle cx="500" cy="276" r="185" fill="none" stroke={palette.accent} strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="500" cy="276" r="115" fill="none" stroke={palette.secondary} strokeOpacity="0.2" strokeDasharray="5 5" />
          <circle cx="500" cy="252" r="24" fill={palette.accentSoft} stroke={palette.accent} strokeWidth="2" />
          <text x="500" y="256" textAnchor="middle" fill={palette.accent} fontSize="10" fontWeight="700">AXIS</text>
          {/* Triangle Diplomatic Vectors */}
          <path
            d={`M ${slots[0].cx + 80} ${slots[0].cy} L ${slots[2].cx - 80} ${slots[2].cy}`}
            fill="none"
            stroke={palette.accent}
            strokeWidth="2.4"
            strokeDasharray="7 5"
            className="anim-route-flow"
          />
          <path
            d={`M ${slots[0].cx + 30} ${slots[0].cy + 77} L ${slots[1].cx - 90} ${slots[1].cy}`}
            fill="none"
            stroke={palette.secondary}
            strokeWidth="2.2"
            strokeDasharray="6 5"
            className="anim-route-flow"
          />
          <path
            d={`M ${slots[2].cx - 30} ${slots[2].cy + 77} L ${slots[1].cx + 90} ${slots[1].cy}`}
            fill="none"
            stroke={palette.secondary}
            strokeWidth="2.2"
            strokeDasharray="6 5"
            className="anim-route-flow"
          />
        </g>
      );

    case "metrics":
      return (
        <g aria-hidden="true">
          {/* Coordinate Axis Grid */}
          <line x1="72" y1="100" x2="72" y2="450" stroke="#2c221e" strokeWidth="2" strokeOpacity="0.35" />
          <line x1="72" y1="450" x2="928" y2="450" stroke="#2c221e" strokeWidth="2" strokeOpacity="0.35" />
          {[180, 270, 360].map((y) => (
            <line key={y} x1="72" y1={y} x2="928" y2={y} stroke="#2c221e" strokeOpacity="0.08" strokeDasharray="4 4" />
          ))}
          {/* Ascending Data Bars Behind Metric Nodes */}
          <rect x="145" y="428" width="140" height="22" rx="3" fill={palette.secondary} opacity="0.28" />
          <rect x="430" y="342" width="140" height="108" rx="3" fill={palette.accent} opacity="0.2" />
          <rect x="715" y="254" width="140" height="196" rx="3" fill="#c29b48" opacity="0.24" />
          {/* Ascending Trend Polyline */}
          <path
            d="M 215 280 Q 380 230 500 192 T 785 106"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
            strokeDasharray="8 5"
            className="anim-route-flow"
          />
          <polygon points="778,100 794,104 784,116" fill={palette.accent} />
        </g>
      );

    case "cycle":
      return (
        <g aria-hidden="true">
          {/* Continuous Circular Feedback Orbital Loop */}
          <circle
            cx="500"
            cy="288"
            r="146"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3.2"
            strokeDasharray="10 6"
            className="anim-route-flow"
            opacity="0.7"
          />
          <circle cx="500" cy="288" r="46" fill={palette.secondarySoft} stroke={palette.secondary} strokeWidth="2" />
          <text x="500" y="285" textAnchor="middle" fill={palette.secondary} fontSize="10.5" fontWeight="700">CORE</text>
          <text x="500" y="299" textAnchor="middle" fill="#5a4a42" fontSize="9.5" fontWeight="600">CYCLE</text>
        </g>
      );

    case "arc":
      return (
        <g aria-hidden="true">
          {/* Freytag Dramatic Plot Curve */}
          <line x1="84" y1="436" x2="916" y2="436" stroke="#2c221e" strokeOpacity="0.16" strokeDasharray="4 4" />
          <path
            d="M 100 410 C 260 390, 360 118, 500 118 C 640 118, 740 375, 900 398"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3.5"
            strokeDasharray="9 5"
            className="anim-route-flow"
          />
          <circle cx="500" cy="118" r="7" fill={palette.accent} />
          <text x="128" y="426" fill="#5a4a42" fontSize="10" fontWeight="700">EXPOSITION</text>
          <text x="500" y="102" textAnchor="middle" fill={palette.accent} fontSize="10.5" fontWeight="700">CLIMAX APEX</text>
          <text x="872" y="426" textAnchor="end" fill="#5a4a42" fontSize="10" fontWeight="700">RESOLUTION</text>
        </g>
      );

    case "constellation":
      return (
        <g aria-hidden="true">
          <circle cx="500" cy="264" r="34" fill={palette.accentSoft} stroke={palette.accent} strokeWidth="2.2" />
          <text x="500" y="268" textAnchor="middle" fill={palette.accent} fontSize="10.5" fontWeight="700">MOTIF</text>
          {slots.map((s, i) => (
            <line
              key={i}
              x1="500"
              y1="264"
              x2={s.cx}
              y2={s.cy}
              stroke={palette.secondary}
              strokeWidth="2.2"
              strokeDasharray="6 5"
              className="anim-route-flow"
            />
          ))}
        </g>
      );

    case "biomech":
      return (
        <g aria-hidden="true">
          {/* Parabolic Trajectory & Lever Triangle */}
          <line x1="72" y1="436" x2="928" y2="436" stroke="#2c221e" strokeWidth="2" strokeOpacity="0.3" />
          <path
            d="M 135 426 Q 500 54 865 426"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
            strokeDasharray="8 5"
            className="anim-route-flow"
          />
          <polygon points="484,436 500,404 516,436" fill={palette.secondary} opacity="0.7" />
          <text x="500" y="452" textAnchor="middle" fill="#5a4a42" fontSize="10" fontWeight="700">
            FORCE · FULCRUM · MOMENTUM
          </text>
        </g>
      );
  }
}

export function SceneSubjectAtlas({
  sceneKey,
  chapter,
  topic,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  onSelectHotspot,
}: SceneSubjectAtlasProps) {
  const palette = SCENE_PALETTES[chapter.subjectId];
  const archetype = getArchetype(sceneKey);
  const slots = getLayoutSlots(archetype);
  const highlightedId = activeHotspotId ?? syncedHotspotId;
  const visibleHotspots = hotspots.slice(0, 3);
  const subtitleLines = wrapLines(topic.subtitle || chapter.overview, 86, 1);
  const cornerPinHotspots = visibleHotspots.map((hs, idx) => {
    const slot = slots[idx] ?? { cx: 500, cy: 280, w: 264, h: 156 };
    const cardX = slot.cx - slot.w / 2;
    const cardY = slot.cy - slot.h / 2;
    return {
      ...hs,
      x: Math.round(((cardX + 10) / 10) * 10) / 10,
      y: Math.round(((cardY + 2) / 5.4) * 10) / 10,
    };
  });

  return (
    <SceneStageFrame
      hotspots={cornerPinHotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      compactPins={true}
      onSelectHotspot={onSelectHotspot}
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label={`${chapter.title}: ${topic.title}`}
      >
        <defs>
          <pattern id="atlasGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2c221e" strokeOpacity="0.04" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="1000" height="540" fill="url(#atlasGrid)" />

        {/* Archival Header Strip */}
        <rect
          x="64"
          y="14"
          width="872"
          height="58"
          rx="10"
          fill="#faf6ed"
          stroke={palette.accent}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <text
          x="84"
          y="35"
          fill={palette.accent}
          fontSize="11"
          fontWeight="700"
          letterSpacing="0.8"
        >
          {`${palette.badgeLabel.toUpperCase()} · ${chapter.bookLabel.toUpperCase()} · CH. ${chapter.chapterNumber}`}
        </text>
        <text x="84" y="59" fill="#2c221e" fontSize="15" fontWeight="700">
          {subtitleLines[0] ?? topic.title}
        </text>
        <text x="916" y="37" textAnchor="end" fill="#5a4a42" fontSize="11" fontWeight="600">
          {topic.timeframe}
        </text>

        {/* Subject-Specific 2D Visual Substrate */}
        {renderStageSubstrate(archetype, palette, topic.title, slots)}

        {/* Positioned Interactive Concept Plaques Matched to 2D Coordinates */}
        {visibleHotspots.map((hs, idx) => {
          const slot = slots[idx] ?? { cx: 500, cy: 280, w: 256, h: 150 };
          const cardX = slot.cx - slot.w / 2;
          const cardY = slot.cy - slot.h / 2;
          const isHighlighted = highlightedId === hs.id;
          const isDimmed = Boolean(highlightedId) && !isHighlighted;
          const isTall = slot.h > 200;

          const titleLines = wrapLines(hs.label, 27, 2);
          const summaryLines = wrapLines(hs.examSummary, isTall ? 35 : 37, isTall ? 5 : 3);
          const keywordLine = wrapLines(hs.keywords.slice(0, 3).join(" · "), 34, 1)[0] ?? "";
          const sourceLine = wrapLines(hs.primarySource, 34, 1)[0] ?? "";

          return (
            <g
              key={hs.id}
              opacity={isDimmed ? 0.56 : 1}
              className="cursor-pointer transition-opacity duration-200"
              onClick={() => onSelectHotspot(hs)}
            >
              <rect
                x={cardX}
                y={cardY}
                width={slot.w}
                height={slot.h}
                rx="11"
                fill={isHighlighted ? palette.accentSoft : "#faf6ed"}
                stroke={isHighlighted ? palette.accent : "#2c221e"}
                strokeOpacity={isHighlighted ? 0.95 : 0.25}
                strokeWidth={isHighlighted ? 2.5 : 1.5}
              />

              {isTall && (
                <g aria-hidden="true">
                  <line x1={cardX + 22} y1={cardY + 12} x2={cardX + 22} y2={cardY + slot.h - 12} stroke={palette.accent} strokeOpacity="0.14" strokeWidth="2" />
                  <line x1={cardX + slot.w - 22} y1={cardY + 12} x2={cardX + slot.w - 22} y2={cardY + slot.h - 12} stroke={palette.accent} strokeOpacity="0.14" strokeWidth="2" />
                </g>
              )}

              {/* Step & Period Tag */}
              <rect
                x={cardX + 20}
                y={cardY + 8}
                width={slot.w - 30}
                height="19"
                rx="5"
                fill={palette.secondarySoft}
              />
              <text
                x={slot.cx + 5}
                y={cardY + 21}
                textAnchor="middle"
                fill={palette.secondary}
                fontSize="10"
                fontWeight="700"
              >
                {wrapLines(hs.dateOrPeriod, 32, 1)[0]}
              </text>

              {/* Node Heading */}
              {titleLines.map((line, lIdx) => (
                <text
                  key={`t-${lIdx}`}
                  x={slot.cx}
                  y={cardY + 42 + lIdx * 15}
                  textAnchor="middle"
                  fill="#2c221e"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {line}
                </text>
              ))}

              {/* Crisp Summary Excerpt */}
              {summaryLines.map((line, lIdx) => (
                <text
                  key={`s-${lIdx}`}
                  x={cardX + 13}
                  y={cardY + (titleLines.length > 1 ? 74 : 62) + lIdx * 13.5}
                  fill="#5a4a42"
                  fontSize="10.4"
                >
                  {line}
                </text>
              ))}

              {/* Keywords Footer Strip */}
              {keywordLine && (
                <g>
                  <rect
                    x={cardX + 12}
                    y={cardY + slot.h - (isTall ? 56 : 32)}
                    width={slot.w - 24}
                    height="22"
                    rx="4"
                    fill="#ebe2cf"
                  />
                  <text
                    x={slot.cx}
                    y={cardY + slot.h - (isTall ? 41 : 17)}
                    textAnchor="middle"
                    fill={palette.accent}
                    fontSize="10"
                    fontWeight="700"
                  >
                    {keywordLine}
                  </text>
                </g>
              )}

              {isTall && sourceLine && (
                <text
                  x={slot.cx}
                  y={cardY + slot.h - 14}
                  textAnchor="middle"
                  fill="#5a4a42"
                  fontSize="9.8"
                >
                  {sourceLine}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </SceneStageFrame>
  );
}
