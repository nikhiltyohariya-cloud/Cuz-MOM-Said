import { useEffect, useState } from "react";
import type { Hotspot } from "../../types/history";
import { SceneStageFrame, useVideoStage } from "../SceneStageFrame";

export interface SceneProps {
  hotspots: Hotspot[];
  syncedHotspotId: string | null;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: Hotspot) => void;
}

export function SceneSubsistence({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [showIrrigationPulse, setShowIrrigationPulse] = useState(true);
  const highlight = activeHotspotId ?? syncedHotspotId;

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-0.5">
          <button
            type="button"
            onClick={() => setShowIrrigationPulse(true)}
            className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              showIrrigationPulse
                ? "bg-[#3d4f5c] text-[#faf6ed]"
                : "text-[#5a4a42] hover:text-[#2c221e]"
            }`}
          >
            Canals &amp; Reservoir Flow
          </button>
          <button
            type="button"
            onClick={() => setShowIrrigationPulse(false)}
            className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              !showIrrigationPulse
                ? "bg-[#b55239] text-[#faf6ed]"
                : "text-[#5a4a42] hover:text-[#2c221e]"
            }`}
          >
            90° Furrow Grid
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label="Harappan Subsistence Strategies: Archaeo-botany grains, fauna, Kalibangan ploughed field, and Shortughai canals"
      >
        <defs>
          <linearGradient id="indusSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efe5cf" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f5efe2" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1000" height="540" fill="url(#indusSky)" />

        {/* Distant Aravalli / Indus Horizon */}
        <path
          d="M0 190 Q180 140 360 185 T720 175 T1000 188 L1000 540 L0 540 Z"
          fill="#e7dcc4"
          opacity="0.55"
        />

        {/* Grain Storage & Archaeo-botany Section (Top Left) */}
        <g
          transform="translate(55, 72)"
          opacity={highlight && highlight !== "hs-grains" ? 0.68 : 1}
        >
          <rect
            width="315"
            height="148"
            rx="8"
            fill="#faf6ed"
            stroke={highlight === "hs-grains" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-grains" ? 1 : 0.22}
            strokeWidth={highlight === "hs-grains" ? 2.5 : 1}
          />
          <text x="16" y="26" fill="#2c221e" fontSize="13" fontWeight="700">
            Archaeo-botany: Charred Grains
          </text>
          <text x="16" y="44" fill="#5a4a42" fontSize="11">
            Wheat · Barley · Lentil · Chickpea · Sesame
          </text>

          {/* Animated Wheat Stalks */}
          <g transform="translate(34, 76)">
            <g className="anim-float-gentle">
              <path d="M12 52 L12 10" stroke="#c29b48" strokeWidth="2.5" />
              <ellipse cx="6" cy="18" rx="5" ry="3" fill="#c29b48" transform="rotate(-25 6 18)" />
              <ellipse cx="18" cy="22" rx="5" ry="3" fill="#c29b48" transform="rotate(25 18 22)" />
              <ellipse cx="6" cy="30" rx="5" ry="3" fill="#c29b48" transform="rotate(-25 6 30)" />
              <ellipse cx="18" cy="34" rx="5" ry="3" fill="#c29b48" transform="rotate(25 18 34)" />
            </g>
            <text x="-6" y="66" fill="#2c221e" fontSize="10" fontWeight="600">
              Wheat / Barley
            </text>
          </g>

          {/* Millet Bowl (Gujarat) */}
          <g transform="translate(135, 76)">
            <path d="M0 24 Q24 52 48 24 Z" fill="#b55239" />
            <circle cx="14" cy="22" r="3" fill="#c29b48" />
            <circle cx="24" cy="20" r="3.5" fill="#c29b48" />
            <circle cx="34" cy="22" r="3" fill="#c29b48" />
            <text x="-8" y="64" fill="#2c221e" fontSize="10" fontWeight="600">
              Millets (Gujarat)
            </text>
          </g>

          {/* Rice Rare Indicator */}
          <g transform="translate(245, 76)">
            <circle cx="22" cy="24" r="18" fill="#ebe2cf" stroke="#3d4f5c" strokeDasharray="3 3" />
            <text x="22" y="28" textAnchor="middle" fill="#3d4f5c" fontSize="10" fontWeight="700">
              RARE
            </text>
            <text x="6" y="64" fill="#5a4a42" fontSize="10" fontWeight="600">
              Rice Finds
            </text>
          </g>
        </g>

        {/* Archaeo-zoology Section (Top Right) */}
        <g
          transform="translate(610, 72)"
          opacity={highlight && highlight !== "hs-animals" ? 0.68 : 1}
        >
          <rect
            width="335"
            height="148"
            rx="8"
            fill="#faf6ed"
            stroke={highlight === "hs-animals" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-animals" ? 1 : 0.22}
            strokeWidth={highlight === "hs-animals" ? 2.5 : 1}
          />
          <text x="16" y="26" fill="#2c221e" fontSize="13" fontWeight="700">
            Archaeo-zoology: Animal Remains
          </text>
          <text x="16" y="44" fill="#5a4a42" fontSize="11">
            Domesticated Livestock vs. Wild Fauna
          </text>

          {/* Zebu Bull Silhouette */}
          <g transform="translate(24, 68)">
            <path
              d="M12 42 L12 25 Q18 12 30 14 Q36 6 44 14 L64 16 Q72 18 72 28 L72 42 L65 42 L65 30 L26 30 L26 42 Z"
              fill="#3d4f5c"
            />
            <path d="M12 20 Q4 14 8 8" stroke="#3d4f5c" strokeWidth="2.5" fill="none" />
            <text x="2" y="62" fill="#2c221e" fontSize="10" fontWeight="600">
              Cattle / Sheep / Goat
            </text>
          </g>

          {/* Wild Gharial / Deer Icon */}
          <g transform="translate(185, 72)">
            <path
              d="M8 28 Q34 16 62 24 L82 22 L88 26 L68 30 Q42 36 10 34 Z"
              fill="#b55239"
              opacity="0.85"
            />
            <circle cx="72" cy="24" r="1.5" fill="#faf6ed" />
            <text x="0" y="58" fill="#2c221e" fontSize="10" fontWeight="600">
              Wild: Boar, Deer, Gharial
            </text>
          </g>
        </g>

        {/* Kalibangan Ploughed Field (Bottom Left) */}
        <g
          transform="translate(55, 258)"
          opacity={highlight && highlight !== "hs-plough" ? 0.68 : 1}
        >
          <rect
            width="430"
            height="228"
            rx="8"
            fill="#ebe2cf"
            stroke={highlight === "hs-plough" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-plough" ? 1 : 0.25}
            strokeWidth={highlight === "hs-plough" ? 2.5 : 1}
          />
          <text x="18" y="28" fill="#2c221e" fontSize="14" fontWeight="700">
            Kalibangan Field: Two Right-Angled Furrow Sets
          </text>
          <text x="18" y="46" fill="#5a4a42" fontSize="11">
            Terracotta Ploughs at Cholistan &amp; Banawali (Haryana)
          </text>

          {/* Ploughed Field Grid (Horizontal + Vertical intersecting at 90 deg) */}
          <g transform="translate(24, 64)">
            <rect width="260" height="136" rx="4" fill="#d9c6a5" stroke="#8a6c46" />
            {/* North-South Furrows */}
            {[28, 64, 100, 136, 172, 208, 240].map((x) => (
              <line
                key={x}
                x1={x}
                y1="6"
                x2={x}
                y2="130"
                stroke="#943d27"
                strokeWidth={!showIrrigationPulse ? 2.5 : 1.5}
                strokeDasharray={!showIrrigationPulse ? "8 4" : undefined}
                className={!showIrrigationPulse ? "anim-route-flow" : undefined}
                opacity="0.7"
              />
            ))}
            {/* East-West Furrows at 90 deg */}
            {[26, 56, 86, 114].map((y) => (
              <line
                key={y}
                x1="8"
                y1={y}
                x2="252"
                y2={y}
                stroke="#3d4f5c"
                strokeWidth={!showIrrigationPulse ? 2.5 : 1.5}
                strokeDasharray={!showIrrigationPulse ? "8 4" : undefined}
                className={!showIrrigationPulse ? "anim-route-flow" : undefined}
                opacity="0.75"
              />
            ))}
            <text x="130" y="76" textAnchor="middle" fill="#2c221e" fontSize="11" fontWeight="700">
              90° Dual-Crop Furrows
            </text>
          </g>

          {/* Terracotta Plough Model Callout */}
          <g transform="translate(302, 82)">
            <rect width="110" height="106" rx="6" fill="#faf6ed" stroke="#2c221e" strokeOpacity="0.18" />
            <path d="M18 68 L62 68 L84 42 L92 48 L66 76 L28 76 L18 88 Z" fill="#b55239" />
            <text x="55" y="24" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="700">
              Terracotta Plough
            </text>
            <text x="55" y="98" textAnchor="middle" fill="#5a4a42" fontSize="9.5">
              Banawali / Cholistan
            </text>
          </g>
        </g>

        {/* Shortughai Canals & Dholavira Reservoir (Bottom Right) */}
        <g
          transform="translate(515, 258)"
          opacity={highlight && highlight !== "hs-canals" ? 0.68 : 1}
        >
          <rect
            width="430"
            height="228"
            rx="8"
            fill="#faf6ed"
            stroke={highlight === "hs-canals" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-canals" ? 1 : 0.25}
            strokeWidth={highlight === "hs-canals" ? 2.5 : 1}
          />
          <text x="18" y="28" fill="#2c221e" fontSize="14" fontWeight="700">
            Irrigation: Shortughai Canals &amp; Dholavira Tanks
          </text>
          <text x="18" y="46" fill="#5a4a42" fontSize="11">
            Semi-arid agriculture + Saddle Querns for grinding grain
          </text>

          {/* Animated Canal Flow */}
          <g transform="translate(22, 68)">
            <path d="M0 32 Q90 12 180 32" fill="none" stroke="#3d4f5c" strokeWidth="14" strokeLinecap="round" opacity="0.22" />
            <path
              d="M0 32 Q90 12 180 32"
              fill="none"
              stroke="#3d4f5c"
              strokeWidth="4"
              strokeDasharray="10 6"
              className={showIrrigationPulse ? "anim-drain-flow" : undefined}
            />
            <text x="0" y="64" fill="#3d4f5c" fontSize="11" fontWeight="700">
              Shortughai Canal (Afghanistan)
            </text>
          </g>

          {/* Dholavira Stepped Stone Reservoir */}
          <g transform="translate(220, 72)">
            <rect width="184" height="86" rx="4" fill="#dfe6ea" stroke="#3d4f5c" strokeWidth="1.5" />
            <rect x="10" y="10" width="164" height="66" rx="2" fill="#b8ccd6" stroke="#3d4f5c" strokeOpacity="0.45" />
            <rect x="20" y="20" width="144" height="46" rx="2" fill="#7fa2b4" opacity="0.7" />
            <text x="92" y="47" textAnchor="middle" fill="#faf6ed" fontSize="11" fontWeight="700">
              Dholavira Reservoir
            </text>
            <text x="92" y="104" textAnchor="middle" fill="#5a4a42" fontSize="10">
              Stepped Stone Water Storage (Gujarat)
            </text>
          </g>

          {/* Saddle Quern */}
          <g transform="translate(24, 152)">
            <path d="M8 28 Q50 42 92 28 L86 42 Q50 52 14 42 Z" fill="#8b7d70" />
            <ellipse cx="50" cy="24" rx="22" ry="7" fill="#5a4a42" />
            <text x="105" y="34" fill="#2c221e" fontSize="10.5" fontWeight="600">
              Saddle Quern (Igneous Rock)
            </text>
          </g>
        </g>
      </svg>
    </SceneStageFrame>
  );
}

export function SceneMohenjodaro({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [viewMode, setViewMode] = useState<"cross-section" | "grid-drainage">("cross-section");
  const { stageMode } = useVideoStage();
  const highlight = activeHotspotId ?? syncedHotspotId;

  useEffect(() => {
    if (stageMode !== "video") return;
    if (syncedHotspotId === "hs-drainage") {
      setViewMode("grid-drainage");
    } else if (syncedHotspotId) {
      setViewMode("cross-section");
    }
  }, [stageMode, syncedHotspotId]);

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("cross-section")}
            className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              viewMode === "cross-section"
                ? "bg-[#b55239] text-[#faf6ed]"
                : "text-[#5a4a42] hover:text-[#2c221e]"
            }`}
          >
            Citadel vs. Lower Town
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid-drainage")}
            className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              viewMode === "grid-drainage"
                ? "bg-[#3d4f5c] text-[#faf6ed]"
                : "text-[#5a4a42] hover:text-[#2c221e]"
            }`}
          >
            90° Grid &amp; Drainage
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label="Mohenjodaro Planned Urban Centre: Citadel, Great Bath, Lower Town 1:2:4 bricks, and 90 degree grid drainage"
      >
        {viewMode === "cross-section" ? (
          <g>
            {/* Ground Horizon */}
            <line x1="30" y1="430" x2="970" y2="430" stroke="#2c221e" strokeOpacity="0.25" strokeWidth="2" />
            <text x="500" y="458" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Section Elevation · West (Citadel Mound) ————— East (Lower Town Residential)
            </text>

            {/* CITADEL MOUND (WEST) */}
            <g opacity={highlight && highlight !== "hs-citadel" ? 0.68 : 1}>
              <path d="M55 430 L85 210 L425 210 L455 430 Z" fill="#dfd2b8" stroke="#2c221e" strokeOpacity="0.3" />
              <text x="255" y="242" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">
                ELEVATED MUD-BRICK CITADEL PLATFORM
              </text>

              {/* Great Bath */}
              <g transform="translate(105, 86)">
                <rect width="190" height="124" rx="4" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
                <text x="95" y="22" textAnchor="middle" fill="#b55239" fontSize="12" fontWeight="700">
                  The Great Bath
                </text>
                {/* Tank */}
                <rect x="24" y="34" width="142" height="62" fill="#82aab9" stroke="#3d4f5c" strokeWidth="2" />
                {/* Steps North & South */}
                <path d="M24 34 L40 34 L40 50 L52 50 L52 64" fill="none" stroke="#faf6ed" strokeWidth="2" />
                <path d="M166 34 L150 34 L150 50 L138 50 L138 64" fill="none" stroke="#faf6ed" strokeWidth="2" />
                <text x="95" y="112" textAnchor="middle" fill="#3d4f5c" fontSize="10" fontWeight="600">
                  Gypsum Mortar · Watertight Bricks
                </text>
              </g>

              {/* Warehouse */}
              <g transform="translate(310, 108)">
                <rect width="102" height="102" rx="4" fill="#c79e7a" stroke="#2c221e" strokeOpacity="0.3" />
                <line x1="0" y1="45" x2="102" y2="45" stroke="#2c221e" strokeDasharray="4 3" />
                <text x="51" y="28" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
                  Wooden Roof
                </text>
                <text x="51" y="75" textAnchor="middle" fill="#faf6ed" fontSize="11" fontWeight="700">
                  Warehouse
                </text>
              </g>
            </g>

            {/* City Wall & Street Divider */}
            <rect x="466" y="260" width="24" height="170" fill="#b55239" opacity="0.82" />
            <text
              x="478"
              y="345"
              textAnchor="middle"
              fill="#faf6ed"
              fontSize="10"
              fontWeight="700"
              transform="rotate(-90 478 345)"
            >
              WALLED SEPARATION
            </text>

            {/* LOWER TOWN (EAST) */}
            <g opacity={highlight && !["hs-lowertown", "hs-domestic", "hs-drainage"].includes(highlight) ? 0.68 : 1}>
              <rect x="508" y="340" width="435" height="90" fill="#e5d9c3" stroke="#2c221e" strokeOpacity="0.25" />
              <text x="725" y="405" textAnchor="middle" fill="#5a4a42" fontSize="11" fontWeight="600">
                Lower Town Foundation Platforms
              </text>

              {/* Courtyard House */}
              <g transform="translate(530, 146)">
                <rect width="265" height="194" rx="4" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="1.5" />
                {/* Courtyard */}
                <rect x="78" y="60" width="110" height="134" fill="#efe6d3" stroke="#2c221e" strokeOpacity="0.2" />
                <text x="133" y="122" textAnchor="middle" fill="#2c221e" fontSize="11" fontWeight="700">
                  Central Courtyard
                </text>
                <text x="133" y="138" textAnchor="middle" fill="#5a4a42" fontSize="9.5">
                  (Cooking &amp; Weaving)
                </text>
                {/* Ground Wall Privacy Notice */}
                <rect x="4" y="120" width="70" height="72" fill="#d9c6a5" />
                <text x="39" y="152" textAnchor="middle" fill="#943d27" fontSize="9.5" fontWeight="700">
                  No Ground
                </text>
                <text x="39" y="164" textAnchor="middle" fill="#943d27" fontSize="9.5" fontWeight="700">
                  Windows
                </text>
                {/* Private Well */}
                <circle cx="228" cy="148" r="18" fill="#7fa2b4" stroke="#3d4f5c" strokeWidth="3" />
                <text x="228" y="182" textAnchor="middle" fill="#3d4f5c" fontSize="9.5" fontWeight="700">
                  ~700 Wells
                </text>
              </g>

              {/* 1:2:4 Brick Scale Box */}
              <g transform="translate(815, 146)">
                <rect width="126" height="122" rx="6" fill="#faf6ed" stroke="#c29b48" strokeWidth="1.5" />
                <text x="63" y="24" textAnchor="middle" fill="#2c221e" fontSize="11" fontWeight="700">
                  Standard Brick
                </text>
                <rect x="26" y="42" width="74" height="36" fill="#b55239" />
                <text x="63" y="64" textAnchor="middle" fill="#faf6ed" fontSize="12" fontWeight="700">
                  1 : 2 : 4
                </text>
                <text x="63" y="102" textAnchor="middle" fill="#5a4a42" fontSize="9.5">
                  T : B : L Uniform Ratio
                </text>
              </g>
            </g>

            {/* Underground Street Drain Line */}
            <g transform="translate(460, 340)">
              <rect x="0" y="0" width="485" height="22" fill="#3d4f5c" opacity="0.16" />
              <line
                x1="15"
                y1="11"
                x2="475"
                y2="11"
                stroke="#3d4f5c"
                strokeWidth="4"
                strokeDasharray="10 6"
                className="anim-drain-flow"
              />
            </g>
          </g>
        ) : (
          /* TOP-DOWN 90° GRID & COVERED DRAINAGE VIEW */
          <g>
            <rect x="70" y="65" width="860" height="410" rx="10" fill="#ebe2cf" stroke="#2c221e" strokeOpacity="0.25" />
            <text x="500" y="96" textAnchor="middle" fill="#2c221e" fontSize="15" fontWeight="700">
              Top-Down Blueprint: 90° Street Grid &amp; Covered Brick Drains
            </text>

            {/* City Blocks */}
            {[
              [110, 120, 220, 140],
              [390, 120, 220, 140],
              [670, 120, 220, 140],
              [110, 310, 220, 140],
              [390, 310, 220, 140],
              [670, 310, 220, 140],
            ].map(([bx, by, bw, bh], i) => (
              <g key={i} transform={`translate(${bx}, ${by})`}>
                <rect width={bw} height={bh} rx="4" fill="#faf6ed" stroke="#2c221e" strokeOpacity="0.28" />
                <rect x="60" y="34" width="100" height="72" fill="#efe6d3" stroke="#2c221e" strokeOpacity="0.15" />
                <text x="110" y="74" textAnchor="middle" fill="#5a4a42" fontSize="10" fontWeight="600">
                  House Block {i + 1}
                </text>
                {/* Domestic Drain Outlet into Street */}
                <line
                  x1="110"
                  y1={i < 3 ? 140 : 0}
                  x2="110"
                  y2={i < 3 ? 164 : -24}
                  stroke="#3d4f5c"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                  className="anim-drain-flow"
                />
              </g>
            ))}

            {/* 90-degree Intersecting Street Drains */}
            <line
              x1="90"
              y1="285"
              x2="910"
              y2="285"
              stroke="#3d4f5c"
              strokeWidth="6"
              strokeDasharray="12 6"
              className="anim-drain-flow"
            />
            <line
              x1="360"
              y1="110"
              x2="360"
              y2="465"
              stroke="#3d4f5c"
              strokeWidth="6"
              strokeDasharray="12 6"
              className="anim-drain-flow"
            />
            <line
              x1="640"
              y1="110"
              x2="640"
              y2="465"
              stroke="#3d4f5c"
              strokeWidth="6"
              strokeDasharray="12 6"
              className="anim-drain-flow"
            />

            {/* 90° Right-Angle Markers + Loose Brick Inspection Covers */}
            <g transform="translate(360, 285)">
              <rect x="0" y="-22" width="22" height="22" fill="none" stroke="#b55239" strokeWidth="2" />
              <text x="28" y="-8" fill="#b55239" fontSize="11" fontWeight="700">
                90° Intersection
              </text>
            </g>

            {/* Loose Brick Slab Callout */}
            <g transform="translate(462, 268)">
              <rect width="78" height="34" rx="3" fill="#b55239" stroke="#faf6ed" strokeWidth="1.5" />
              <text x="39" y="21" textAnchor="middle" fill="#faf6ed" fontSize="10" fontWeight="700">
                Loose Bricks
              </text>
            </g>
          </g>
        )}
      </svg>
    </SceneStageFrame>
  );
}

export function SceneSocial({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [filter, setFilter] = useState<"all" | "burials" | "artefacts">("all");
  const highlight = activeHotspotId ?? syncedHotspotId;

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-0.5">
          {(
            [
              ["all", "All Evidence"],
              ["burials", "Pit Burials"],
              ["artefacts", "Utilitarian vs. Luxury"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setFilter(val)}
              className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                filter === val
                  ? "bg-[#b55239] text-[#faf6ed]"
                  : "text-[#5a4a42] hover:text-[#2c221e]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label="Tracking Harappan Social Differences: Pit Burials, Hoards, Utilitarian vs. Luxurious Faience Artefacts"
      >
        {/* LEFT PANEL: BURIALS & HOARDS */}
        <g opacity={filter === "artefacts" ? 0.35 : 1}>
          <rect
            x="45"
            y="64"
            width="430"
            height="422"
            rx="10"
            fill="#faf6ed"
            stroke={highlight === "hs-burials" || highlight === "hs-hoards" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-burials" || highlight === "hs-hoards" ? 1 : 0.22}
            strokeWidth={highlight === "hs-burials" || highlight === "hs-hoards" ? 2 : 1}
          />
          <text x="68" y="96" fill="#2c221e" fontSize="14" fontWeight="700">
            Strategy 1: Harappan Pit Burials &amp; Hoards
          </text>

          {/* Soil Pit Cross Section */}
          <rect x="70" y="116" width="380" height="190" rx="6" fill="#d9c6a5" />
          {/* Brick Lining */}
          <rect x="86" y="132" width="16" height="158" fill="#b55239" opacity="0.75" />
          <rect x="418" y="132" width="16" height="158" fill="#b55239" opacity="0.75" />
          <text x="260" y="148" textAnchor="middle" fill="#2c221e" fontSize="11" fontWeight="700">
            Brick-Lined Burial Pit (No Massive Pyramids)
          </text>

          {/* Grave Goods */}
          <g transform="translate(135, 178)">
            <ellipse cx="32" cy="52" rx="22" ry="26" fill="#b55239" />
            <rect x="20" y="20" width="24" height="10" fill="#943d27" />
            <text x="32" y="96" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
              Pottery
            </text>
          </g>
          <g transform="translate(230, 184)">
            <circle cx="28" cy="30" r="20" fill="#c29b48" stroke="#2c221e" strokeWidth="1.5" />
            <rect x="24" y="48" width="8" height="24" fill="#c29b48" />
            <text x="28" y="90" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
              Copper Mirror
            </text>
          </g>
          <g transform="translate(325, 188)">
            <circle cx="22" cy="24" r="10" fill="none" stroke="#faf6ed" strokeWidth="3" />
            <circle cx="38" cy="24" r="10" fill="none" stroke="#faf6ed" strokeWidth="3" />
            <circle cx="30" cy="40" r="6" fill="#b55239" />
            <text x="30" y="86" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
              3 Shell Rings + Jasper
            </text>
          </g>

          {/* Hidden Hoard Box */}
          <g transform="translate(70, 330)">
            <rect width="380" height="132" rx="6" fill="#ebe2cf" stroke="#c29b48" strokeWidth="1.5" />
            <ellipse cx="64" cy="72" rx="30" ry="34" fill="#b55239" />
            <circle cx="58" cy="64" r="5" fill="#c29b48" />
            <circle cx="72" cy="66" r="5" fill="#c29b48" />
            <circle cx="64" cy="78" r="6" fill="#c29b48" />
            <text x="116" y="48" fill="#2c221e" fontSize="13" fontWeight="700">
              Hoards in Sealed Pots
            </text>
            <text x="116" y="70" fill="#5a4a42" fontSize="11">
              Gold jewellery &amp; valuables stored safely
            </text>
            <text x="116" y="88" fill="#5a4a42" fontSize="11">
              inside pots—NOT buried with the dead.
            </text>
          </g>
        </g>

        {/* RIGHT PANEL: UTILITARIAN VS LUXURIES */}
        <g opacity={filter === "burials" ? 0.35 : 1}>
          <rect
            x="510"
            y="64"
            width="445"
            height="422"
            rx="10"
            fill="#faf6ed"
            stroke={highlight === "hs-utilitarian" || highlight === "hs-luxuries" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-utilitarian" || highlight === "hs-luxuries" ? 1 : 0.22}
            strokeWidth={highlight === "hs-utilitarian" || highlight === "hs-luxuries" ? 2 : 1}
          />
          <text x="534" y="96" fill="#2c221e" fontSize="14" fontWeight="700">
            Strategy 2: Utilitarian vs. Luxurious Artefacts
          </text>

          {/* Utilitarian Row */}
          <g transform="translate(532, 118)">
            <rect width="400" height="162" rx="6" fill="#efe6d3" stroke="#3d4f5c" strokeOpacity="0.25" />
            <text x="16" y="26" fill="#3d4f5c" fontSize="12.5" fontWeight="700">
              UTILITARIAN · Ordinary Stone &amp; Clay · Found Everywhere
            </text>
            {/* Quern */}
            <g transform="translate(24, 52)">
              <path d="M0 32 Q36 46 72 32 L66 44 Q36 54 6 44 Z" fill="#8b7d70" />
              <text x="36" y="74" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
                Quern
              </text>
            </g>
            {/* Needle */}
            <g transform="translate(155, 52)">
              <line x1="12" y1="36" x2="62" y2="12" stroke="#5a4a42" strokeWidth="3.5" strokeLinecap="round" />
              <text x="36" y="74" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
                Needle
              </text>
            </g>
            {/* Flesh-Rubber */}
            <g transform="translate(282, 52)">
              <rect x="10" y="14" width="52" height="28" rx="8" fill="#b55239" opacity="0.82" />
              <text x="36" y="74" textAnchor="middle" fill="#2c221e" fontSize="10" fontWeight="600">
                Flesh-Rubber
              </text>
            </g>
          </g>

          {/* Luxuries Row */}
          <g transform="translate(532, 298)">
            <rect width="400" height="164" rx="6" fill="#e6ecf0" stroke="#3d4f5c" strokeWidth="1.5" />
            <text x="16" y="26" fill="#943d27" fontSize="12.5" fontWeight="700">
              LUXURIES · Rare / Complex Tech · Big Cities Only
            </text>
            {/* Faience Pot */}
            <g transform="translate(36, 48)">
              <g className="anim-float-gentle">
                <ellipse cx="32" cy="40" rx="22" ry="26" fill="#46909c" stroke="#2c221e" strokeWidth="1.2" />
                <rect x="20" y="10" width="24" height="10" rx="2" fill="#5fb3bf" />
              </g>
              <text x="32" y="86" textAnchor="middle" fill="#2c221e" fontSize="10.5" fontWeight="700">
                Faience Pot
              </text>
            </g>
            <g transform="translate(132, 54)">
              <text x="0" y="18" fill="#2c221e" fontSize="11" fontWeight="700">
                Silica + Colour + Gum (Fired)
              </text>
              <text x="0" y="42" fill="#3d4f5c" fontSize="11">
                ✓ Concentrated in Mohenjodaro &amp; Harappa
              </text>
              <text x="0" y="64" fill="#943d27" fontSize="11">
                ✕ Very rare in small sites like Kalibangan
              </text>
            </g>
          </g>
        </g>
      </svg>
    </SceneStageFrame>
  );
}
