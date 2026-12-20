import { useEffect, useState } from "react";
import { getDeclinePhaseFromProgress } from "../../utils/chapterUtils";
import { SceneStageFrame, useVideoStage } from "../SceneStageFrame";
import type { SceneProps } from "./SceneGroupEarly";

const BEAD_STEPS = [
  { step: 1, title: "Yellowish Nodule", detail: "Raw stone collected from Bharuch / Gujarat sources" },
  { step: 2, title: "Kiln Firing", detail: "Heated at multiple stages to turn deep carnelian red" },
  { step: 3, title: "Chipping & Flaking", detail: "Roughly chipped then finely flaked into cylindrical/barrel shape" },
  { step: 4, title: "Grinding & Polishing", detail: "Smoothed on abrasive stones until glossy" },
  { step: 5, title: "Micro-Drilling", detail: "Perforated with specialized stone drills (Chanhudaro, Lothal, Dholavira)" },
];

export function SceneCraft({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [activeStep, setActiveStep] = useState(2);
  const { stageMode } = useVideoStage();
  const highlight = activeHotspotId ?? syncedHotspotId;
  const currentStepInfo = BEAD_STEPS[activeStep - 1];

  useEffect(() => {
    if (stageMode !== "video") return;
    if (syncedHotspotId === "hs-chanhudaro") setActiveStep(5);
    else if (syncedHotspotId === "hs-carnelian") setActiveStep(2);
    else if (syncedHotspotId === "hs-waste") setActiveStep(3);
    else if (syncedHotspotId === "hs-shell") setActiveStep(4);
  }, [stageMode, syncedHotspotId]);

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-[#2c221e]/15 bg-[#f5efe2] p-0.5">
          {BEAD_STEPS.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStep(s.step)}
              className={`whitespace-nowrap rounded px-2 py-1 text-xs font-medium font-mono-archival transition-colors ${
                activeStep === s.step
                  ? "bg-[#b55239] text-[#faf6ed]"
                  : "text-[#5a4a42] hover:text-[#2c221e]"
              }`}
            >
              {s.step}. {s.title.split(" ")[0]}
            </button>
          ))}
        </div>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label="Chanhudaro Craft Workshop Diorama and 5-Step Carnelian Bead Pipeline"
      >
        {/* Top Banner Box */}
        <rect
          x="48"
          y="64"
          width="904"
          height="240"
          rx="10"
          fill="#faf6ed"
          stroke={highlight === "hs-carnelian" ? "#b55239" : "#2c221e"}
          strokeOpacity={highlight === "hs-carnelian" ? 1 : 0.22}
          strokeWidth={highlight === "hs-carnelian" ? 2.5 : 1}
        />
        <text x="70" y="96" fill="#2c221e" fontSize="14" fontWeight="700">
          Chanhudaro Workshop: 5-Stage Carnelian Bead Pipeline
        </text>
        <text x="70" y="116" fill="#b55239" fontSize="12" fontWeight="600">
          Active Stage {currentStepInfo.step}: {currentStepInfo.title} — {currentStepInfo.detail}
        </text>

        {/* Pipeline Arrows */}
        {[220, 395, 570, 745].map((ax) => (
          <path
            key={ax}
            d={`M${ax} 188 L${ax + 38} 188`}
            stroke="#c29b48"
            strokeWidth="3"
            strokeDasharray="6 4"
            className="anim-route-flow"
          />
        ))}

        {/* Stage 1: Raw Yellow Nodule */}
        <g transform="translate(80, 144)" opacity={activeStep === 1 ? 1 : 0.65}>
          <rect
            width="132"
            height="92"
            rx="8"
            fill={activeStep === 1 ? "#efe6d3" : "#faf6ed"}
            stroke={activeStep === 1 ? "#b55239" : "#2c221e"}
            strokeOpacity={activeStep === 1 ? 1 : 0.2}
          />
          <polygon points="44,32 76,26 94,48 76,68 42,64 34,46" fill="#d9b24c" />
          <text x="66" y="84" textAnchor="middle" fill="#2c221e" fontSize="10.5" fontWeight="700">
            1. Yellow Nodule
          </text>
        </g>

        {/* Stage 2: Kiln Firing */}
        <g transform="translate(256, 144)" opacity={activeStep === 2 ? 1 : 0.65}>
          <rect
            width="132"
            height="92"
            rx="8"
            fill={activeStep === 2 ? "#f9e7e0" : "#faf6ed"}
            stroke={activeStep === 2 ? "#b55239" : "#2c221e"}
            strokeOpacity={activeStep === 2 ? 1 : 0.2}
          />
          <path d="M40 66 Q66 18 92 66 Z" fill="#b55239" className="anim-kiln-glow" />
          <polygon points="54,48 78,44 82,62 50,62" fill="#943d27" />
          <text x="66" y="84" textAnchor="middle" fill="#2c221e" fontSize="10.5" fontWeight="700">
            2. Fired (Red)
          </text>
        </g>

        {/* Stage 3: Chipping & Flaking */}
        <g transform="translate(432, 144)" opacity={activeStep === 3 ? 1 : 0.65}>
          <rect
            width="132"
            height="92"
            rx="8"
            fill={activeStep === 3 ? "#efe6d3" : "#faf6ed"}
            stroke={activeStep === 3 ? "#b55239" : "#2c221e"}
            strokeOpacity={activeStep === 3 ? 1 : 0.2}
          />
          <rect x="46" y="36" width="40" height="22" rx="4" fill="#b55239" />
          <polygon points="34,54 40,48 42,58" fill="#5a4a42" />
          <polygon points="90,56 98,50 96,62" fill="#5a4a42" />
          <text x="66" y="84" textAnchor="middle" fill="#2c221e" fontSize="10.5" fontWeight="700">
            3. Chip &amp; Flake
          </text>
        </g>

        {/* Stage 4: Grinding & Polishing */}
        <g transform="translate(608, 144)" opacity={activeStep === 4 ? 1 : 0.65}>
          <rect
            width="132"
            height="92"
            rx="8"
            fill={activeStep === 4 ? "#efe6d3" : "#faf6ed"}
            stroke={activeStep === 4 ? "#b55239" : "#2c221e"}
            strokeOpacity={activeStep === 4 ? 1 : 0.2}
          />
          <rect x="28" y="54" width="76" height="14" rx="2" fill="#8b7d70" />
          <ellipse cx="66" cy="44" rx="22" ry="10" fill="#b55239" />
          <ellipse cx="59" cy="41" rx="6" ry="2.5" fill="#faf6ed" opacity="0.55" />
          <text x="66" y="84" textAnchor="middle" fill="#2c221e" fontSize="10.5" fontWeight="700">
            4. Grind &amp; Polish
          </text>
        </g>

        {/* Stage 5: Specialized Drilling */}
        <g transform="translate(784, 144)" opacity={activeStep === 5 ? 1 : 0.65}>
          <rect
            width="132"
            height="92"
            rx="8"
            fill={activeStep === 5 ? "#e4ebee" : "#faf6ed"}
            stroke={activeStep === 5 ? "#3d4f5c" : "#2c221e"}
            strokeOpacity={activeStep === 5 ? 1 : 0.2}
          />
          <ellipse cx="66" cy="52" rx="20" ry="10" fill="#b55239" />
          <line x1="66" y1="18" x2="66" y2="52" stroke="#3d4f5c" strokeWidth="4" />
          <circle cx="66" cy="52" r="3.5" fill="#faf6ed" />
          <text x="66" y="84" textAnchor="middle" fill="#2c221e" fontSize="10.5" fontWeight="700">
            5. Micro-Drills
          </text>
        </g>

        {/* Bottom Left: Chanhudaro Size & Steatite */}
        <g
          transform="translate(48, 326)"
          opacity={highlight && highlight !== "hs-chanhudaro" ? 0.68 : 1}
        >
          <rect
            width="285"
            height="164"
            rx="10"
            fill="#ebe2cf"
            stroke={highlight === "hs-chanhudaro" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-chanhudaro" ? 1 : 0.22}
          />
          <text x="18" y="30" fill="#2c221e" fontSize="13" fontWeight="700">
            Chanhudaro (&lt; 7 Hectares)
          </text>
          <text x="18" y="50" fill="#5a4a42" fontSize="11">
            vs. Mohenjodaro (125 Hectares)
          </text>
          <rect x="20" y="70" width="90" height="44" fill="#3d4f5c" opacity="0.2" />
          <rect x="20" y="70" width="16" height="12" fill="#b55239" />
          <text x="122" y="86" fill="#2c221e" fontSize="10.5" fontWeight="600">
            100% Craft Focused
          </text>
          <text x="122" y="106" fill="#5a4a42" fontSize="10">
            Steatite paste → Micro-beads
          </text>
        </g>

        {/* Bottom Middle: Waste & Rejects Lens */}
        <g
          transform="translate(356, 326)"
          opacity={highlight && highlight !== "hs-waste" ? 0.68 : 1}
        >
          <rect
            width="288"
            height="164"
            rx="10"
            fill="#faf6ed"
            stroke={highlight === "hs-waste" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-waste" ? 1 : 0.22}
          />
          <text x="18" y="30" fill="#2c221e" fontSize="13" fontWeight="700">
            Archaeological Clue: Waste Debris
          </text>
          <polygon points="34,96 52,78 64,98" fill="#8b7d70" />
          <polygon points="78,108 98,92 108,112" fill="#b55239" />
          <polygon points="124,88 142,76 150,96" fill="#c29b48" />
          <text x="18" y="140" fill="#5a4a42" fontSize="11">
            Broken flakes &amp; unfinished rejects = Workshop!
          </text>
        </g>

        {/* Bottom Right: Coastal Shell Centres */}
        <g
          transform="translate(667, 326)"
          opacity={highlight && highlight !== "hs-shell" ? 0.68 : 1}
        >
          <rect
            width="285"
            height="164"
            rx="10"
            fill="#e6ecf0"
            stroke={highlight === "hs-shell" ? "#b55239" : "#3d4f5c"}
            strokeWidth={highlight === "hs-shell" ? 2 : 1}
          />
          <text x="18" y="30" fill="#2c221e" fontSize="13" fontWeight="700">
            Nageshwar &amp; Balakot (Coast)
          </text>
          <circle cx="72" cy="92" r="24" fill="none" stroke="#faf6ed" strokeWidth="8" />
          <circle cx="72" cy="92" r="24" fill="none" stroke="#3d4f5c" strokeWidth="1.5" />
          <text x="116" y="88" fill="#2c221e" fontSize="11" fontWeight="700">
            Shell Bangles,
          </text>
          <text x="116" y="106" fill="#2c221e" fontSize="11" fontWeight="700">
            Ladles &amp; Inlay
          </text>
        </g>
      </svg>
    </SceneStageFrame>
  );
}

export function SceneProcurement({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const highlight = activeHotspotId ?? syncedHotspotId;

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
        aria-label="Subcontinental and Arabian Sea Trade Map: Shortughai, Khetri, South India, Oman Magan, Dilmun, and Meluhha"
      >
        {/* Arabian Sea & Persian Gulf Backdrop */}
        <path
          d="M0 240 Q180 230 280 285 T540 315 Q630 345 640 540 L0 540 Z"
          fill="#d6e2e8"
        />
        {/* Arabian Peninsula / Oman / Mesopotamia Landmass */}
        <path
          d="M0 60 L300 60 Q280 220 210 340 L120 400 L0 390 Z"
          fill="#e7dcc4"
          stroke="#2c221e"
          strokeOpacity="0.2"
        />
        {/* Indian Subcontinent & Afghanistan Landmass */}
        <path
          d="M360 40 L1000 40 L1000 540 L760 540 Q680 410 600 320 Q530 270 430 240 L330 160 Z"
          fill="#efe6d3"
          stroke="#2c221e"
          strokeOpacity="0.22"
        />

        {/* Indus River Curve */}
        <path
          d="M520 82 Q480 155 465 215 T445 270"
          fill="none"
          stroke="#5c8ea3"
          strokeWidth="4.5"
          opacity="0.7"
        />
        <text x="486" y="162" fill="#3d4f5c" fontSize="10.5" fontWeight="700">
          Indus River
        </text>
        <text x="295" y="425" fill="#3d4f5c" fontSize="13" fontWeight="600" letterSpacing="2">
          ARABIAN SEA MARITIME CORRIDOR
        </text>

        {/* Animated Trade Supply Routes */}
        {/* Shortughai -> Harappa */}
        <path
          d="M350 96 Q430 130 495 190"
          fill="none"
          stroke="#3d4f5c"
          strokeWidth="3"
          strokeDasharray="8 6"
          className="anim-route-flow"
          opacity={highlight && highlight !== "hs-shortughai" ? 0.3 : 1}
        />
        {/* Khetri -> Harappa/Mohenjodaro */}
        <path
          d="M675 235 Q585 215 495 205"
          fill="none"
          stroke="#b55239"
          strokeWidth="3"
          strokeDasharray="8 6"
          className="anim-route-flow"
          opacity={highlight && highlight !== "hs-khetri" ? 0.3 : 1}
        />
        {/* South India Gold -> Indus */}
        <path
          d="M785 450 Q690 365 565 265"
          fill="none"
          stroke="#c29b48"
          strokeWidth="3"
          strokeDasharray="8 6"
          className="anim-route-flow"
          opacity={highlight && highlight !== "hs-khetri" ? 0.3 : 1}
        />
        {/* Lothal / Coast -> Oman (Magan) -> Dilmun -> Mesopotamia */}
        <path
          d="M525 280 Q365 340 205 365 Q165 305 160 198"
          fill="none"
          stroke="#b55239"
          strokeWidth="3.5"
          strokeDasharray="9 6"
          className="anim-route-flow"
          opacity={highlight && !["hs-oman", "hs-mesopotamia"].includes(highlight) ? 0.35 : 1}
        />

        {/* Map Nodes */}
        <g transform="translate(348, 95)">
          <circle r="7" fill="#3d4f5c" />
          <text x="14" y="4" fill="#2c221e" fontSize="11.5" fontWeight="700">
            Shortughai (Lapis Lazuli)
          </text>
        </g>
        <g transform="translate(675, 236)">
          <circle r="7" fill="#b55239" />
          <text x="12" y="4" fill="#2c221e" fontSize="11.5" fontWeight="700">
            Khetri (Rajasthan Copper)
          </text>
          <text x="12" y="19" fill="#5a4a42" fontSize="10">
            Ganeshwar-Jodhpura Culture
          </text>
        </g>
        <g transform="translate(525, 280)">
          <circle r="6" fill="#c29b48" />
          <text x="12" y="4" fill="#2c221e" fontSize="11" fontWeight="700">
            Lothal / Nageshwar / Balakot
          </text>
          <text x="12" y="18" fill="#5a4a42" fontSize="10">
            Carnelian &amp; Coastal Shell
          </text>
        </g>
        <g transform="translate(785, 450)">
          <circle r="7" fill="#c29b48" />
          <text x="-112" y="24" fill="#2c221e" fontSize="11" fontWeight="700">
            South India (Gold)
          </text>
        </g>
        <g transform="translate(205, 366)">
          <circle r="7" fill="#b55239" />
          <text x="-140" y="22" fill="#2c221e" fontSize="11.5" fontWeight="700">
            Oman / Magan
          </text>
          <text x="-140" y="36" fill="#5a4a42" fontSize="10">
            Nickel Copper + Black-Clay Jar
          </text>
        </g>
        <g transform="translate(174, 280)">
          <circle r="6" fill="#3d4f5c" />
          <text x="12" y="4" fill="#2c221e" fontSize="11" fontWeight="700">
            Dilmun (Bahrain)
          </text>
        </g>
        <g transform="translate(158, 194)">
          <circle r="8" fill="#2c221e" />
          <text x="-118" y="-12" fill="#2c221e" fontSize="12" fontWeight="700">
            Mesopotamia (Cuneiform Texts)
          </text>
          <text x="-118" y="4" fill="#943d27" fontSize="10.5" fontWeight="600">
            Calls Harappa &quot;Meluhha&quot; · Haja-bird
          </text>
        </g>
      </svg>
    </SceneStageFrame>
  );
}

const CHERT_WEIGHTS = [1, 2, 4, 8, 16] as const;

export function SceneSeals({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [selectedWeights, setSelectedWeights] = useState<number[]>([1, 4, 8]);
  const [targetBeadUnits, setTargetBeadUnits] = useState<number>(13);
  const highlight = activeHotspotId ?? syncedHotspotId;

  const totalWeight = selectedWeights.reduce((sum, w) => sum + w, 0);
  const diff = targetBeadUnits - totalWeight;
  const tiltDeg = Math.max(-14, Math.min(14, diff * 1.6));
  const isBalanced = totalWeight === targetBeadUnits;

  const toggleWeight = (w: number) => {
    setSelectedWeights((prev) =>
      prev.includes(w) ? prev.filter((item) => item !== w) : [...prev, w]
    );
  };

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-[#2c221e]/15 bg-[#f5efe2] px-2 py-1">
          <span className="px-1 text-[11px] font-semibold text-[#5a4a42]">Chert Cubes:</span>
          {CHERT_WEIGHTS.map((w) => {
            const active = selectedWeights.includes(w);
            return (
              <button
                key={w}
                type="button"
                onClick={() => toggleWeight(w)}
                aria-pressed={active}
                className={`min-w-7 rounded px-2 py-0.5 text-xs font-semibold font-mono-archival transition-colors ${
                  active
                    ? "bg-[#3d4f5c] text-[#faf6ed]"
                    : "bg-[#ebe2cf] text-[#2c221e] hover:bg-[#dfd2b8]"
                }`}
              >
                {w}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setTargetBeadUnits((t) => (t === 13 ? 21 : 13))}
            className="ml-1 rounded border border-[#b55239]/35 px-2 py-0.5 text-[11px] font-semibold text-[#b55239] hover:bg-[#b55239]/10"
          >
            Beads: {targetBeadUnits}u
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label="Harappan Unicorn Seal with Right to Left Script and Interactive Binary Chert Weight Balance Scale"
      >
        {/* LEFT PANEL: STEATITE UNICORN SEAL & SCRIPT */}
        <g opacity={highlight && !["hs-sealing", "hs-script"].includes(highlight) ? 0.68 : 1}>
          <rect x="46" y="64" width="420" height="422" rx="10" fill="#faf6ed" stroke="#2c221e" strokeOpacity="0.22" />
          <text x="68" y="96" fill="#2c221e" fontSize="14" fontWeight="700">
            Steatite Seal &amp; Undeciphered Script
          </text>

          {/* Seal Frame */}
          <g transform="translate(136, 118)">
            <g className="anim-seal-sway">
              <rect width="236" height="218" rx="12" fill="#e6dcc6" stroke="#8b7d70" strokeWidth="3" />
              <rect x="12" y="12" width="212" height="194" rx="6" fill="#d7cbb2" stroke="#5a4a42" strokeOpacity="0.35" />

              {/* Right-to-Left Harappan Script Glyphs (wide right, cramped left) */}
              <g fill="#2c221e" fontWeight="700" fontSize="18">
                <text x="32" y="42">Ψ</text>
                <text x="50" y="42">◊</text>
                <text x="72" y="42">|||</text>
                <text x="110" y="42">⊓</text>
                <text x="155" y="42">☥</text>
                <text x="196" y="42">⊕</text>
              </g>
              <path d="M204 52 L34 52" stroke="#b55239" strokeWidth="1.5" />
              <polygon points="34,52 42,48 42,56" fill="#b55239" />
              <text x="118" y="68" textAnchor="middle" fill="#b55239" fontSize="9.5" fontWeight="700">
                RIGHT → LEFT (375–400 Signs)
              </text>

              {/* Stylized Unicorn Motif */}
              <g transform="translate(52, 84)" fill="#5a4a42">
                <path d="M24 72 L24 44 Q32 24 62 28 L96 28 Q112 24 114 44 L114 72 L104 72 L104 48 L44 48 L44 72 Z" />
                <path d="M106 30 L124 8 L132 10 L114 34 Z" />
                <path d="M126 56 L138 56 L138 72 L126 72 Z" fill="#b55239" />
              </g>
            </g>
          </g>

          {/* Clay Sealing Box */}
          <g transform="translate(70, 360)">
            <rect width="372" height="106" rx="6" fill="#ebe2cf" stroke="#2c221e" strokeOpacity="0.18" />
            <text x="18" y="28" fill="#2c221e" fontSize="12.5" fontWeight="700">
              Clay Sealing = Tamper-Proof Security
            </text>
            <text x="18" y="50" fill="#5a4a42" fontSize="11">
              • Wet clay pressed on knotted bag rope with seal
            </text>
            <text x="18" y="70" fill="#5a4a42" fontSize="11">
              • Intact impression = Zero tampering + Sender identity
            </text>
            <text x="18" y="90" fill="#943d27" fontSize="11" fontWeight="600">
              • Longest inscription ~26 signs (Dholavira signboard)
            </text>
          </g>
        </g>

        {/* RIGHT PANEL: INTERACTIVE CHERT WEIGHT SCALE & AUTHORITY */}
        <g opacity={highlight && !["hs-weights", "hs-authority"].includes(highlight) ? 0.68 : 1}>
          <rect x="496" y="64" width="458" height="422" rx="10" fill="#faf6ed" stroke="#2c221e" strokeOpacity="0.22" />
          <text x="520" y="96" fill="#2c221e" fontSize="14" fontWeight="700">
            Interactive Binary Chert Scale ({totalWeight}u vs {targetBeadUnits}u)
          </text>

          {/* Scale Stand */}
          <line x1="725" y1="318" x2="725" y2="152" stroke="#5a4a42" strokeWidth="6" strokeLinecap="round" />
          <rect x="665" y="318" width="120" height="12" rx="4" fill="#5a4a42" />

          {/* Tilting Scale Beam */}
          <g transform={`translate(725, 162) rotate(${tiltDeg})`}>
            <line x1="-135" y1="0" x2="135" y2="0" stroke="#c29b48" strokeWidth="6" strokeLinecap="round" />
            {/* Left Pan: Selected Chert Cubes */}
            <line x1="-130" y1="0" x2="-155" y2="75" stroke="#5a4a42" strokeWidth="1.5" />
            <line x1="-130" y1="0" x2="-105" y2="75" stroke="#5a4a42" strokeWidth="1.5" />
            <path d="M-170 75 Q-130 98 -90 75 Z" fill="#c29b48" />
            {selectedWeights.slice(0, 4).map((w, idx) => (
              <g key={w} transform={`translate(${-162 + idx * 20}, 56)`}>
                <rect width="16" height="16" fill="#3d4f5c" stroke="#faf6ed" strokeWidth="1" />
                <text x="8" y="12" textAnchor="middle" fill="#faf6ed" fontSize="8.5" fontWeight="700">
                  {w}
                </text>
              </g>
            ))}

            {/* Right Pan: Carnelian Beads */}
            <line x1="130" y1="0" x2="105" y2="75" stroke="#5a4a42" strokeWidth="1.5" />
            <line x1="130" y1="0" x2="155" y2="75" stroke="#5a4a42" strokeWidth="1.5" />
            <path d="M90 75 Q130 98 170 75 Z" fill="#c29b48" />
            <circle cx="118" cy="68" r="6" fill="#b55239" />
            <circle cx="132" cy="66" r="6" fill="#b55239" />
            <circle cx="144" cy="68" r="6" fill="#b55239" />
          </g>

          <text
            x="725"
            y="302"
            textAnchor="middle"
            fill={isBalanced ? "#2e6f40" : "#b55239"}
            fontSize="12"
            fontWeight="700"
          >
            {isBalanced
              ? "✓ BALANCED! Binary Chert Cubes Match Target"
              : diff > 0
                ? `Add +${diff}u more chert weight to balance`
                : `Overweight by ${Math.abs(diff)}u — remove a cube`}
          </text>

          {/* Authority & Priest-King Box */}
          <g transform="translate(520, 354)">
            <rect width="410" height="112" rx="6" fill="#ebe2cf" stroke="#2c221e" strokeOpacity="0.18" />
            <text x="16" y="26" fill="#2c221e" fontSize="12.5" fontWeight="700">
              Ancient Authority: 3 Views (&quot;Priest-King&quot; Statue)
            </text>
            <text x="16" y="48" fill="#5a4a42" fontSize="11">
              1. No rulers (equal status) · 2. Several regional rulers
            </text>
            <text x="16" y="68" fill="#3d4f5c" fontSize="11" fontWeight="700">
              3. Single State (Most plausible: 1:2:4 bricks &amp; weights uniformity)
            </text>
            <text x="16" y="90" fill="#5a4a42" fontSize="10.5">
              &quot;Priest-King&quot; stone bust (Mohenjodaro) ≠ proven political title.
            </text>
          </g>
        </g>
      </svg>
    </SceneStageFrame>
  );
}

export function SceneDecline({
  hotspots,
  syncedHotspotId,
  activeHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [sliderValue, setSliderValue] = useState(50);
  const { stageMode } = useVideoStage();
  const phase = getDeclinePhaseFromProgress(sliderValue);
  const highlight = activeHotspotId ?? syncedHotspotId;

  useEffect(() => {
    if (stageMode !== "video") return;
    if (syncedHotspotId === "hs-1900bce") setSliderValue(48);
    else if (syncedHotspotId === "hs-reasons") setSliderValue(74);
    else if (syncedHotspotId === "hs-cunningham") setSliderValue(86);
    else if (syncedHotspotId === "hs-marshall") setSliderValue(96);
  }, [stageMode, syncedHotspotId]);

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
      toolbar={
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="decline-slider" className="text-xs font-semibold text-[#2c221e]">
              Timeline:
            </label>
            <span className="font-mono-archival text-xs font-semibold text-[#b55239]">
              {phase.yearLabel}
            </span>
            <span className="hidden md:inline text-xs text-[#5a4a42]">· {phase.phaseName}</span>
          </div>

          <input
            id="decline-slider"
            type="range"
            min={0}
            max={100}
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            aria-label="Decline timeline slider from 2600 BCE to 1924 CE"
            className="h-1.5 w-44 sm:w-64 cursor-pointer accent-[#b55239]"
          />
        </div>
      }
    >
      <svg
        viewBox="0 0 1000 540"
        className="h-full w-full select-none"
        role="img"
        aria-label="End of the Harappan Civilisation 1900 BCE Decline and ASI Rediscovery Timeline"
      >
        {/* Dynamic Landscape Backdrop */}
        <rect x="46" y="76" width="908" height="260" rx="10" fill="#efe6d3" stroke="#2c221e" strokeOpacity="0.2" />

        {/* Dynamic River Course (shrinks/shifts as slider rises) */}
        <path
          d={`M60 190 Q320 ${190 + (1 - phase.riverFlow) * 35} 580 185 T940 200`}
          fill="none"
          stroke="#5c8ea3"
          strokeWidth={4 + phase.riverFlow * 16}
          opacity={0.35 + phase.riverFlow * 0.5}
        />

        {/* Forest Trees (thin out with deforestation) */}
        {[120, 175, 230, 290].map((tx, idx) => (
          <g
            key={tx}
            transform={`translate(${tx}, 126)`}
            opacity={idx / 4 < phase.forestCover ? 0.95 : 0.16}
          >
            <rect x="8" y="24" width="6" height="16" fill="#5a4a42" />
            <circle cx="11" cy="18" r="14" fill="#5f7a58" />
          </g>
        ))}

        {/* Urban Brick Structures vs Late Harappan Huts */}
        <g transform="translate(380, 134)">
          <rect
            width="180"
            height="104"
            rx="4"
            fill="#b55239"
            opacity={0.2 + phase.urbanDensity * 0.65}
          />
          <text x="90" y="50" textAnchor="middle" fill="#faf6ed" fontSize="12" fontWeight="700">
            {phase.urbanDensity > 0.4 ? "Urban Grid Structures" : "Late Harappan Rural Huts"}
          </text>
          <text x="90" y="70" textAnchor="middle" fill="#faf6ed" fontSize="10.5">
            {phase.sealsActive ? "Seals · Weights · Script Active" : "Seals & Weights Vanished"}
          </text>
        </g>

        {/* Eastward / Southward Migration Arrows after 1900 BCE */}
        {sliderValue >= 30 && sliderValue < 88 && (
          <g>
            <path
              d="M570 185 Q720 155 860 175"
              fill="none"
              stroke="#b55239"
              strokeWidth="3.5"
              strokeDasharray="8 5"
              className="anim-route-flow"
            />
            <path
              d="M570 215 Q710 250 850 265"
              fill="none"
              stroke="#b55239"
              strokeWidth="3.5"
              strokeDasharray="8 5"
              className="anim-route-flow"
            />
            <text x="720" y="148" fill="#943d27" fontSize="11.5" fontWeight="700">
              Migration → Haryana &amp; W. UP
            </text>
            <text x="720" y="286" fill="#943d27" fontSize="11.5" fontWeight="700">
              Migration → Gujarat Settlements
            </text>
          </g>
        )}

        {/* Phase Caption Bar */}
        <rect x="70" y="276" width="860" height="44" rx="6" fill="#faf6ed" stroke="#2c221e" strokeOpacity="0.18" />
        <text x="500" y="303" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
          {phase.caption}
        </text>

        {/* Bottom Archaeological Discovery Cards */}
        <g
          transform="translate(46, 356)"
          opacity={highlight && highlight !== "hs-cunningham" ? 0.7 : 1}
        >
          <rect
            width="438"
            height="132"
            rx="8"
            fill="#faf6ed"
            stroke={highlight === "hs-cunningham" ? "#b55239" : "#2c221e"}
            strokeOpacity={highlight === "hs-cunningham" ? 1 : 0.22}
          />
          <text x="18" y="30" fill="#2c221e" fontSize="13" fontWeight="700">
            Alexander Cunningham (1st ASI DG, 1875)
          </text>
          <text x="18" y="54" fill="#5a4a42" fontSize="11">
            • Relied on Chinese Buddhist pilgrim accounts (4th–7th c. CE)
          </text>
          <text x="18" y="76" fill="#5a4a42" fontSize="11">
            • Believed Indian history began in Ganga Valley (6th c. BCE)
          </text>
          <text x="18" y="98" fill="#943d27" fontSize="11" fontWeight="600">
            • Missed Harappa&apos;s true antiquity when shown a seal!
          </text>
        </g>

        <g
          transform="translate(516, 356)"
          opacity={highlight && highlight !== "hs-marshall" ? 0.7 : 1}
        >
          <rect
            width="438"
            height="132"
            rx="8"
            fill="#e6ecf0"
            stroke={highlight === "hs-marshall" ? "#b55239" : "#3d4f5c"}
          />
          <text x="18" y="30" fill="#2c221e" fontSize="13" fontWeight="700">
            Marshall (1924) &amp; R.E.M. Wheeler (1944)
          </text>
          <text x="18" y="54" fill="#2c221e" fontSize="11">
            • Daya Ram Sahni (Harappa) &amp; R.D. Banerji (Mohenjodaro)
          </text>
          <text x="18" y="76" fill="#2c221e" fontSize="11">
            • 1924: John Marshall announces civilisation (3,000 yrs older)
          </text>
          <text x="18" y="98" fill="#3d4f5c" fontSize="11" fontWeight="700">
            • 1944: Wheeler introduces Stratigraphy (excavation by layers)
          </text>
        </g>
      </svg>
    </SceneStageFrame>
  );
}
