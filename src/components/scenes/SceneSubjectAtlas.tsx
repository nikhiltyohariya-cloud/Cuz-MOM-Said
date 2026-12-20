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
          lines[maxLines - 1] = prev.length > maxChars - 1 ? `${prev.slice(0, maxChars - 1)}…` : `${prev}…`;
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

function renderCardMiniDiagram(
  sceneKey: AtlasSceneKey,
  idx: number,
  cx: number,
  cy: number,
  accent: string,
  secondary: string,
  isHighlighted: boolean
) {
  const strokeMain = isHighlighted ? accent : secondary;

  switch (sceneKey) {
    case "hist-timeline":
    case "hist-archive":
      return (
        <g aria-hidden="true">
          <rect
            x={cx - 46}
            y={cy - 24}
            width="92"
            height="48"
            rx="6"
            fill="#f5efe2"
            stroke={strokeMain}
            strokeWidth="1.6"
          />
          <circle cx={cx - 24} cy={cy} r="12" fill="none" stroke={accent} strokeWidth="1.6" className="anim-seal-sway" />
          <line x1={cx - 4} y1={cy - 10} x2={cx + 36} y2={cy - 10} stroke={secondary} strokeWidth="2" />
          <line x1={cx - 4} y1={cy} x2={cx + 30} y2={cy} stroke={secondary} strokeWidth="1.5" opacity="0.7" />
          <line x1={cx - 4} y1={cy + 10} x2={cx + 22} y2={cy + 10} stroke={secondary} strokeWidth="1.5" opacity="0.55" />
        </g>
      );

    case "hist-route":
    case "pol-geopolitics":
    case "geo-spatial":
      return (
        <g aria-hidden="true">
          <rect x={cx - 56} y={cy - 26} width="112" height="52" rx="8" fill="#f5efe2" stroke={strokeMain} strokeWidth="1.5" />
          <line x1={cx - 48} y1={cy - 6} x2={cx + 48} y2={cy - 6} stroke={secondary} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
          <line x1={cx} y1={cy - 22} x2={cx} y2={cy + 22} stroke={secondary} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
          <path
            d={`M ${cx - 38} ${cy + 12} Q ${cx} ${cy - 20} ${cx + 38} ${cy + 6}`}
            fill="none"
            stroke={accent}
            strokeWidth="2.2"
            strokeDasharray="6 4"
            className="anim-route-flow"
          />
          <circle cx={cx - 38} cy={cy + 12} r="4.5" fill={accent} />
          <circle cx={cx + 38} cy={cy + 6} r="4.5" fill={secondary} />
        </g>
      );

    case "pol-constitution":
    case "eng-rhetoric":
      return (
        <g aria-hidden="true">
          <path d={`M ${cx - 48} ${cy - 6} L ${cx} ${cy - 26} L ${cx + 48} ${cy - 6} Z`} fill="#ebe2cf" stroke={strokeMain} strokeWidth="1.6" />
          <rect x={cx - 38} y={cy - 4} width="12" height="26" rx="2" fill="#f5efe2" stroke={secondary} strokeWidth="1.4" />
          <rect x={cx - 6} y={cy - 4} width="12" height="26" rx="2" fill="#f5efe2" stroke={accent} strokeWidth="1.6" />
          <rect x={cx + 26} y={cy - 4} width="12" height="26" rx="2" fill="#f5efe2" stroke={secondary} strokeWidth="1.4" />
          <line x1={cx - 50} y1={cy + 24} x2={cx + 50} y2={cy + 24} stroke={strokeMain} strokeWidth="2.4" />
        </g>
      );

    case "pol-diplomacy":
    case "pe-nutrition":
      return (
        <g aria-hidden="true">
          <circle cx={cx - 16} cy={cy} r="20" fill="none" stroke={accent} strokeWidth="2.4" className="anim-seal-sway" />
          <circle cx={cx + 16} cy={cy} r="20" fill="none" stroke={secondary} strokeWidth="2.4" className="anim-seal-sway" />
          <circle cx={cx} cy={cy} r="5.5" fill={accent} />
        </g>
      );

    case "geo-metrics":
    case "pe-training": {
      const h1 = idx === 0 ? 18 : idx === 1 ? 26 : 36;
      const h2 = idx === 0 ? 30 : idx === 1 ? 38 : 22;
      const h3 = idx === 0 ? 40 : idx === 1 ? 24 : 42;
      return (
        <g aria-hidden="true">
          <line x1={cx - 52} y1={cy + 22} x2={cx + 52} y2={cy + 22} stroke="#5a4a42" strokeWidth="1.6" />
          <rect x={cx - 38} y={cy + 22 - h1} width="16" height={h1} rx="3" fill={secondary} opacity="0.75" />
          <rect x={cx - 8} y={cy + 22 - h2} width="16" height={h2} rx="3" fill={accent} />
          <rect x={cx + 22} y={cy + 22 - h3} width="16" height={h3} rx="3" fill="#c29b48" />
          <polyline
            points={`${cx - 30},${cy + 16 - h1} ${cx},${cy + 16 - h2} ${cx + 30},${cy + 16 - h3}`}
            fill="none"
            stroke="#2c221e"
            strokeWidth="1.6"
          />
        </g>
      );
    }

    case "geo-system":
      return (
        <g aria-hidden="true">
          <circle cx={cx - 22} cy={cy} r="18" fill="none" stroke={accent} strokeWidth="2.2" strokeDasharray="5 3" className="anim-route-flow" />
          <circle cx={cx + 22} cy={cy} r="18" fill="none" stroke={secondary} strokeWidth="2.2" strokeDasharray="5 3" className="anim-route-flow" />
          <circle cx={cx - 22} cy={cy} r="5" fill={accent} />
          <circle cx={cx + 22} cy={cy} r="5" fill={secondary} />
        </g>
      );

    case "eng-arc":
    case "eng-motifs":
      return (
        <g aria-hidden="true">
          <path
            d={`M ${cx - 52} ${cy + 18} Q ${cx} ${cy - 30} ${cx + 52} ${cy + 16}`}
            fill="none"
            stroke={accent}
            strokeWidth="2.6"
            strokeDasharray="6 4"
            className="anim-route-flow"
          />
          <circle cx={cx} cy={cy - 6} r="7" fill="#faf6ed" stroke={secondary} strokeWidth="2" />
          <circle cx={cx - 46} cy={cy + 14} r="4" fill={accent} />
          <circle cx={cx + 46} cy={cy + 14} r="4" fill={accent} />
        </g>
      );

    case "pe-biomech":
      return (
        <g aria-hidden="true">
          <line x1={cx - 46} y1={cy + 14} x2={cx + 46} y2={cy - 12} stroke="#2c221e" strokeWidth="3" strokeLinecap="round" />
          <polygon points={`${cx - 10},${cy + 24} ${cx},${cy + 4} ${cx + 10},${cy + 24}`} fill={accent} />
          <path
            d={`M ${cx - 38} ${cy + 8} Q ${cx + 4} ${cy - 28} ${cx + 42} ${cy - 12}`}
            fill="none"
            stroke={secondary}
            strokeWidth="2"
            strokeDasharray="5 4"
            className="anim-route-flow"
          />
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
  const highlightedId = activeHotspotId ?? syncedHotspotId;
  const visibleHotspots = hotspots.slice(0, 3);
  const columnCenters = [200, 500, 800];

  const subtitleLines = wrapLines(topic.subtitle || chapter.overview, 86, 1);

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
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
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2c221e" strokeOpacity="0.045" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="1000" height="540" fill="url(#atlasGrid)" />

        {/* Archival Header Strip (sits safely above hotspot pin rail at y=119) */}
        <rect
          x="64"
          y="16"
          width="872"
          height="66"
          rx="10"
          fill="#faf6ed"
          stroke={palette.accent}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <text
          x="84"
          y="40"
          fill={palette.accent}
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="0.8"
        >
          {`${palette.badgeLabel.toUpperCase()} · ${chapter.bookLabel.toUpperCase()} · CH. ${chapter.chapterNumber}`}
        </text>
        <text x="84" y="66" fill="#2c221e" fontSize="16" fontWeight="700">
          {subtitleLines[0] ?? topic.title}
        </text>
        <text x="916" y="42" textAnchor="end" fill="#5a4a42" fontSize="11.5" fontWeight="600">
          {topic.timeframe}
        </text>

        {/* Thematic Flow Rail aligned behind Hotspot Pins at y=119 */}
        {visibleHotspots.length > 1 && (
          <g aria-hidden="true">
            <path
              d={
                sceneKey === "eng-arc"
                  ? "M 200 119 Q 350 96 500 119 Q 650 96 800 119"
                  : "M 200 119 L 800 119"
              }
              fill="none"
              stroke={palette.accent}
              strokeWidth="2.5"
              strokeDasharray="8 6"
              className="anim-route-flow"
              opacity="0.7"
            />
            {visibleHotspots.map((hs, idx) => {
              const cx = columnCenters[idx] ?? 500;
              const isActive = highlightedId === hs.id;
              return (
                <g key={`rail-${hs.id}`}>
                  <line
                    x1={cx}
                    y1="126"
                    x2={cx}
                    y2="152"
                    stroke={isActive ? palette.accent : "#2c221e"}
                    strokeOpacity={isActive ? 0.9 : 0.25}
                    strokeWidth={isActive ? 2.4 : 1.4}
                  />
                  <circle
                    cx={cx}
                    cy="119"
                    r="16"
                    fill="#faf6ed"
                    stroke={isActive ? palette.accent : palette.secondary}
                    strokeWidth={isActive ? 2.5 : 1.5}
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* 3 Thematic Concept Cards */}
        {visibleHotspots.map((hs, idx) => {
          const cx = columnCenters[idx] ?? 500;
          const cardX = cx - 136;
          const cardY = 146;
          const cardW = 272;
          const cardH = 306;
          const isHighlighted = highlightedId === hs.id;
          const isDimmed = Boolean(highlightedId) && !isHighlighted;

          const titleLines = wrapLines(hs.label, 25, 2);
          const summaryLines = wrapLines(hs.examSummary, 36, 3);
          const sourceLines = wrapLines(hs.primarySource, 34, 1);
          const keywordLine = wrapLines(hs.keywords.slice(0, 3).join(" · "), 34, 1)[0] ?? "";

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
                width={cardW}
                height={cardH}
                rx="12"
                fill={isHighlighted ? palette.accentSoft : "#faf6ed"}
                stroke={isHighlighted ? palette.accent : "#2c221e"}
                strokeOpacity={isHighlighted ? 0.95 : 0.22}
                strokeWidth={isHighlighted ? 2.4 : 1.5}
              />

              {/* Top Mini Diagram Box inside Card */}
              <rect
                x={cardX + 14}
                y={cardY + 12}
                width={cardW - 28}
                height="64"
                rx="8"
                fill={isHighlighted ? "#faf6ed" : "#f5efe2"}
                stroke="#2c221e"
                strokeOpacity="0.1"
              />
              {renderCardMiniDiagram(
                sceneKey,
                idx,
                cx,
                cardY + 44,
                palette.accent,
                palette.secondary,
                isHighlighted
              )}

              {/* Period / Date Tag */}
              <rect
                x={cardX + 14}
                y={cardY + 84}
                width={cardW - 28}
                height="20"
                rx="5"
                fill={palette.secondarySoft}
              />
              <text
                x={cx}
                y={cardY + 98}
                textAnchor="middle"
                fill={palette.secondary}
                fontSize="10.5"
                fontWeight="700"
              >
                {wrapLines(hs.dateOrPeriod, 34, 1)[0] ?? hs.dateOrPeriod}
              </text>

              {/* Hotspot Title */}
              {titleLines.map((line, lineIdx) => (
                <text
                  key={`t-${lineIdx}`}
                  x={cx}
                  y={cardY + 124 + lineIdx * 17}
                  textAnchor="middle"
                  fill="#2c221e"
                  fontSize="14"
                  fontWeight="700"
                >
                  {line}
                </text>
              ))}

              {/* Exam Summary Excerpt */}
              {summaryLines.map((line, lineIdx) => (
                <text
                  key={`s-${lineIdx}`}
                  x={cardX + 16}
                  y={cardY + 164 + lineIdx * 16}
                  fill="#5a4a42"
                  fontSize="11.2"
                >
                  {line}
                </text>
              ))}

              {/* Keywords Strip */}
              {keywordLine && (
                <g>
                  <rect
                    x={cardX + 14}
                    y={cardY + 216}
                    width={cardW - 28}
                    height="24"
                    rx="5"
                    fill="#ebe2cf"
                  />
                  <text
                    x={cx}
                    y={cardY + 232}
                    textAnchor="middle"
                    fill={palette.accent}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {keywordLine}
                  </text>
                </g>
              )}

              {/* Primary Source Footer */}
              <line
                x1={cardX + 16}
                y1={cardY + 252}
                x2={cardX + cardW - 16}
                y2={cardY + 252}
                stroke="#2c221e"
                strokeOpacity="0.1"
              />
              <text
                x={cardX + 16}
                y={cardY + 268}
                fill="#8b6b23"
                fontSize="9.5"
                fontWeight="700"
              >
                NCERT EVIDENCE
              </text>
              {sourceLines.map((line, lineIdx) => (
                <text
                  key={`src-${lineIdx}`}
                  x={cardX + 16}
                  y={cardY + 284 + lineIdx * 13}
                  fill="#2c221e"
                  fontSize="10"
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </SceneStageFrame>
  );
}
