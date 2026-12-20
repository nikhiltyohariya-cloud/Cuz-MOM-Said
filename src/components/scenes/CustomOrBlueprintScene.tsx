import { FilePlus2, Layers } from "lucide-react";
import type { Chapter, Hotspot, Topic } from "../../types/history";
import { SceneStageFrame } from "../SceneStageFrame";

interface CustomOrBlueprintSceneProps {
  chapter: Chapter;
  topic: Topic | null;
  syncedHotspotId: string | null;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: Hotspot) => void;
  onOpenAddJson: () => void;
}

export function CustomOrBlueprintScene({
  chapter,
  topic,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
  onOpenAddJson,
}: CustomOrBlueprintSceneProps) {
  const highlight = activeHotspotId ?? syncedHotspotId;

  if (!chapter.isLoaded || !topic) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <svg
          viewBox="0 0 800 320"
          className="mb-4 max-h-56 w-full max-w-2xl select-none"
          aria-hidden="true"
        >
          <rect
            x="40"
            y="24"
            width="720"
            height="272"
            rx="10"
            fill="#faf6ed"
            stroke="#3d4f5c"
            strokeDasharray="6 6"
            strokeWidth="1.5"
          />
          <circle cx="160" cy="160" r="54" fill="none" stroke="#c29b48" strokeWidth="1.5" />
          <circle cx="400" cy="160" r="68" fill="none" stroke="#b55239" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="640" cy="160" r="54" fill="none" stroke="#3d4f5c" strokeWidth="1.5" />
          <line x1="214" y1="160" x2="332" y2="160" stroke="#3d4f5c" strokeDasharray="5 4" className="anim-route-flow" />
          <line x1="468" y1="160" x2="586" y2="160" stroke="#3d4f5c" strokeDasharray="5 4" className="anim-route-flow" />
          <text x="400" y="156" textAnchor="middle" fill="#2c221e" fontSize="14" fontWeight="700">
            Archival Blueprint Canvas
          </text>
          <text x="400" y="176" textAnchor="middle" fill="#5a4a42" fontSize="11">
            Theme {chapter.chapterNumber} · {chapter.period}
          </text>
        </svg>

        <div className="max-w-lg space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#5a4a42]">
            <span>{chapter.bookLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Ch. {chapter.chapterNumber}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-archival">{chapter.period}</span>
          </div>

          <h2 className="font-serif-display text-2xl font-bold text-[#2c221e]">
            {chapter.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#5a4a42]">
            {chapter.overview}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenAddJson}
              className="inline-flex items-center gap-2 rounded-lg bg-[#b55239] px-5 py-2.5 text-sm font-semibold text-[#faf6ed] shadow-sm transition-colors hover:bg-[#943d27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b55239]"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              Add Chapter JSON
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <SceneStageFrame
      hotspots={topic.hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <button
          type="button"
          onClick={onOpenAddJson}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#2c221e]/20 bg-[#f5efe2] px-2.5 py-1 text-xs font-medium text-[#2c221e] hover:border-[#b55239]"
        >
          <Layers className="h-3.5 w-3.5 text-[#b55239]" aria-hidden="true" />
          Edit / Replace JSON
        </button>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label={`Interactive blueprint diagram for ${topic.title}`}
      >
        <rect
          x="52"
          y="62"
          width="896"
          height="422"
          rx="10"
          fill="#faf6ed"
          stroke="#3d4f5c"
          strokeOpacity="0.3"
        />
        <text x="500" y="96" textAnchor="middle" fill="#2c221e" fontSize="16" fontWeight="700">
          {topic.title}
        </text>
        <text x="500" y="116" textAnchor="middle" fill="#5a4a42" fontSize="11.5">
          {topic.subtitle} · {topic.timeframe}
        </text>

        {/* Connective Schematic Lines Between Hotspots */}
        {topic.hotspots.map((hs, idx) => {
          const next = topic.hotspots[idx + 1];
          if (!next) return null;
          return (
            <line
              key={`${hs.id}-${next.id}`}
              x1={hs.x * 10}
              y1={hs.y * 5.4}
              x2={next.x * 10}
              y2={next.y * 5.4}
              stroke="#c29b48"
              strokeWidth="2.5"
              strokeDasharray="8 5"
              className="anim-route-flow"
            />
          );
        })}

        {topic.hotspots.map((hs) => {
          const isActive = highlight === hs.id;
          return (
            <g key={hs.id} transform={`translate(${hs.x * 10}, ${hs.y * 5.4})`}>
              <circle
                r="42"
                fill={isActive ? "#f9e7e0" : "#efe6d3"}
                stroke={isActive ? "#b55239" : "#3d4f5c"}
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <text
                x="0"
                y="58"
                textAnchor="middle"
                fill="#5a4a42"
                fontSize="10.5"
                fontWeight="600"
              >
                {hs.dateOrPeriod}
              </text>
            </g>
          );
        })}
      </svg>
    </SceneStageFrame>
  );
}
