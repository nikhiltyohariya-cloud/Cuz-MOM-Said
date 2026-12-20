import type { Hotspot } from "../../types/history";
import { SceneStageFrame } from "../SceneStageFrame";

interface SceneProps {
  sceneKey:
    | "geo-hd-growth"
    | "geo-hd-pillars"
    | "geo-hd-index"
    | "geo-hd-approaches"
    | "geo-railways"
    | "geo-canals"
    | "geo-waterways"
    | "geo-cyberspace";
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  onSelectHotspot: (hs: Hotspot) => void;
}

export function SceneGeography({
  sceneKey,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const hl = activeHotspotId ?? syncedHotspotId;

  if (sceneKey === "geo-hd-growth") {
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Growth versus Development and Mahbub-ul-Haq and Amartya Sen">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Growth vs Development (UNDP 1990 Paradigm)
          </text>

          <g opacity={hl && hl !== "hs-geo3-growth" ? 0.55 : 1}>
            <rect x="75" y="105" width="380" height="340" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="265" y="145" textAnchor="middle" fill="#3d4f5c" fontSize="16" fontWeight="700">Growth</text>
            <rect x="135" y="185" width="90" height="145" rx="6" fill="#2e6f40" opacity="0.7" />
            <rect x="295" y="235" width="90" height="95" rx="6" fill="#b55239" opacity="0.7" />
            <text x="180" y="265" textAnchor="middle" fill="#faf6ed" fontSize="16" fontWeight="700">+ve</text>
            <text x="340" y="288" textAnchor="middle" fill="#faf6ed" fontSize="16" fontWeight="700">-ve</text>
            <text x="265" y="375" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              Quantitative &amp; Value-Neutral
            </text>
          </g>

          <g opacity={hl && hl !== "hs-geo3-haq-sen" ? 0.55 : 1}>
            <rect x="545" y="105" width="380" height="340" rx="12" fill="#e6efe8" stroke="#2e6f40" strokeWidth="2" />
            <text x="735" y="145" textAnchor="middle" fill="#2e6f40" fontSize="16" fontWeight="700">Human Development (Always +ve)</text>
            <rect x="580" y="185" width="310" height="72" rx="8" fill="#faf6ed" stroke="#c29b48" />
            <text x="735" y="216" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">Dr. Mahbub-ul-Haq (1990)</text>
            <text x="735" y="238" textAnchor="middle" fill="#5a4a42" fontSize="12">"Enlarging People's Choices"</text>
            <rect x="580" y="280" width="310" height="72" rx="8" fill="#faf6ed" stroke="#b55239" />
            <text x="735" y="311" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">Prof. Amartya Sen</text>
            <text x="735" y="333" textAnchor="middle" fill="#5a4a42" fontSize="12">"Increase in Human Freedom"</text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "geo-hd-pillars") {
    const pillars = [
      { x: 145, title: "Equity", sub: "Equal Access", hs: "hs-geo3-eq-sus", color: "#b55239" },
      { x: 380, title: "Sustainability", sub: "Future Generations", hs: "hs-geo3-eq-sus", color: "#2e6f40" },
      { x: 615, title: "Productivity", sub: "Health & Skills", hs: "hs-geo3-prod-emp", color: "#3d4f5c" },
      { x: 850, title: "Empowerment", sub: "Power to Choose", hs: "hs-geo3-prod-emp", color: "#c29b48" },
    ];
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Four Pillars of Human Development">
          {/* Roof Pediment */}
          <polygon points="500,52 90,132 910,132" fill="#e9dfc9" stroke="#2c221e" strokeWidth="2.5" />
          <text x="500" y="108" textAnchor="middle" fill="#2c221e" fontSize="17" fontWeight="700">
            HUMAN DEVELOPMENT (E-S-P-E)
          </text>

          {pillars.map((p) => (
            <g key={p.title} opacity={hl && hl !== p.hs ? 0.5 : 1}>
              <rect x={p.x - 65} y="150" width="130" height="275" rx="6" fill="#faf6ed" stroke={p.color} strokeWidth="2.5" />
              <line x1={p.x - 32} y1="168" x2={p.x - 32} y2="405" stroke={p.color} strokeOpacity="0.25" strokeWidth="2" />
              <line x1={p.x} y1="168" x2={p.x} y2="405" stroke={p.color} strokeOpacity="0.25" strokeWidth="2" />
              <line x1={p.x + 32} y1="168" x2={p.x + 32} y2="405" stroke={p.color} strokeOpacity="0.25" strokeWidth="2" />
              <text x={p.x} y="275" textAnchor="middle" fill={p.color} fontSize="15" fontWeight="700">{p.title}</text>
              <text x={p.x} y="298" textAnchor="middle" fill="#5a4a42" fontSize="11.5">{p.sub}</text>
            </g>
          ))}
          <rect x="80" y="432" width="840" height="30" rx="4" fill="#2c221e" />
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "geo-hd-index" || sceneKey === "geo-hd-approaches") {
    const isIdx = sceneKey === "geo-hd-index";
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label={isIdx ? "HDI three equal weights and HPI" : "Four Approaches to Human Development"}>
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            {isIdx ? "Measuring HDI (0–1 Scale) vs Human Poverty Index" : "4 Approaches (I-W-B-C) & Country Rankings"}
          </text>
          <g opacity={hl && hl !== (isIdx ? "hs-geo3-dimensions" : "hs-geo3-four-app") ? 0.55 : 1}>
            <rect x="75" y="100" width="430" height="350" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="290" y="140" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              {isIdx ? "Three Dimensions (1/3 Weight Each)" : "4 Approaches (I-W-B-C)"}
            </text>
            <rect x="110" y="175" width="360" height="52" rx="6" fill="#ebe2cf" />
            <text x="290" y="206" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              {isIdx ? "1/3 Health: Life Expectancy at Birth" : "1. Income Approach (Oldest)"}
            </text>
            <rect x="110" y="242" width="360" height="52" rx="6" fill="#ebe2cf" />
            <text x="290" y="273" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              {isIdx ? "1/3 Education: Literacy + Enrolment" : "2. Welfare Approach (Govt Spending)"}
            </text>
            <rect x="110" y="309" width="360" height="52" rx="6" fill="#ebe2cf" />
            <text x="290" y="340" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              {isIdx ? "1/3 Resources: Purchasing Power (USD)" : "3. Basic Needs (ILO 6) → 4. Capability (Sen)"}
            </text>
          </g>

          <g opacity={hl && hl !== (isIdx ? "hs-geo3-hpi" : "hs-geo3-tiers") ? 0.55 : 1}>
            <rect x="540" y="100" width="385" height="350" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="732" y="140" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              {isIdx ? "HPI Shortfall & Bhutan GNH" : "4 International HDI Tiers"}
            </text>
            <text x="732" y="205" textAnchor="middle" fill="#2c221e" fontSize="13">
              {isIdx ? "• HDI = Attainment | HPI = Shortfall" : "• Very High: > 0.800 (Norway, Switzerland)"}
            </text>
            <text x="732" y="245" textAnchor="middle" fill="#2c221e" fontSize="13">
              {isIdx ? "• Survival <40, Illiteracy, Unsafe Water" : "• High: 0.701–0.799 · Medium: 0.550–0.700"}
            </text>
            <text x="732" y="285" textAnchor="middle" fill="#2e6f40" fontSize="13" fontWeight="700">
              {isIdx ? "• Bhutan: Gross National Happiness (GNH)" : "• Low: < 0.549 (Social Instability / Conflict)"}
            </text>
            <text x="732" y="345" textAnchor="middle" fill="#5a4a42" fontSize="12">
              {isIdx ? "Score Scale: 0.000 to 1.000" : "Small states (Sri Lanka) beat larger economies!"}
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "geo-canals") {
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Panama 6-Lock Canal versus Suez Sea-Level Canal">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Maritime Engineering: Panama (6 Locks) vs Suez (Sea-Level)
          </text>

          {/* Panama Stepped Lock Cross-Section */}
          <g opacity={hl && hl !== "hs-geo7-panama" ? 0.55 : 1}>
            <rect x="65" y="95" width="415" height="360" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="272" y="135" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Panama Canal (72 km · 6 Locks)
            </text>
            <path d="M95 340 L165 340 L165 280 L225 280 L225 235 L320 235 L320 280 L380 280 L380 340 L450 340" fill="none" stroke="#0284c7" strokeWidth="6" />
            <text x="272" y="215" textAnchor="middle" fill="#b55239" fontSize="12" fontWeight="700">Gatun Lake (+26 m)</text>
            <text x="125" y="370" textAnchor="middle" fill="#2c221e" fontSize="11.5" fontWeight="600">Colon (Atlantic)</text>
            <text x="415" y="370" textAnchor="middle" fill="#2c221e" fontSize="11.5" fontWeight="600">Panama (Pacific)</text>
            <text x="272" y="418" textAnchor="middle" fill="#2e6f40" fontSize="12.5" fontWeight="700">Saves 13,000 km (NY ↔ SF)</text>
          </g>

          {/* Suez Sea Level */}
          <g opacity={hl && hl !== "hs-geo7-suez" ? 0.55 : 1}>
            <rect x="520" y="95" width="415" height="360" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="727" y="135" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              Suez Canal (1869 · 160 km · NO Locks)
            </text>
            <rect x="560" y="265" width="335" height="34" rx="4" fill="#d8edf7" stroke="#0284c7" strokeWidth="2" />
            <line x1="570" y1="282" x2="885" y2="282" stroke="#0284c7" strokeWidth="3" strokeDasharray="10 6" className="anim-route-flow" />
            <text x="595" y="330" textAnchor="middle" fill="#2c221e" fontSize="11.5" fontWeight="600">Port Said (Med.)</text>
            <text x="860" y="330" textAnchor="middle" fill="#2c221e" fontSize="11.5" fontWeight="600">Port Suez (Red)</text>
            <text x="727" y="418" textAnchor="middle" fill="#943d27" fontSize="12.5" fontWeight="700">Direct Europe ↔ India Shortcut</text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  return (
    <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
      <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Global transport and communication corridors">
        <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
          {sceneKey === "geo-railways"
            ? "Trans-Continental Railways: Canadian & Trans-Siberian"
            : sceneKey === "geo-waterways"
              ? "Inland Waterways: Great Lakes–St. Lawrence & Rhine"
              : "Satellite Communication (INSAT) & Global Cyberspace"}
        </text>

        <rect x="70" y="95" width="860" height="355" rx="14" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
        {/* Animated route connecting left hub and right hub */}
        <path
          d={sceneKey === "geo-cyberspace" ? "M 270 300 Q 500 115 730 300" : "M 220 275 Q 500 215 780 275"}
          fill="none"
          stroke="#b55239"
          strokeWidth="4"
          strokeDasharray="10 6"
          className="anim-route-flow"
        />
        {sceneKey === "geo-cyberspace" && (
          <circle cx="500" cy="185" r="28" fill="#c29b48" stroke="#2c221e" strokeWidth="2" className="anim-float-gentle" />
        )}
        <circle cx="250" cy="275" r="90" fill="#ebe2cf" stroke="#3d4f5c" strokeWidth="2" />
        <text x="250" y="268" textAnchor="middle" fill="#2c221e" fontSize="14" fontWeight="700">
          {sceneKey === "geo-railways" ? "Trans-Canadian" : sceneKey === "geo-waterways" ? "Great Lakes" : "Aryabhatta 1975"}
        </text>
        <text x="250" y="292" textAnchor="middle" fill="#5a4a42" fontSize="11.5">
          {sceneKey === "geo-railways" ? "Halifax ↔ Vancouver (7,050 km)" : sceneKey === "geo-waterways" ? "Duluth & Buffalo Ports" : "Bhaskar · INSAT · IRS"}
        </text>

        <circle cx="750" cy="275" r="90" fill="#f9e7e0" stroke="#b55239" strokeWidth="2" />
        <text x="750" y="268" textAnchor="middle" fill="#943d27" fontSize="14" fontWeight="700">
          {sceneKey === "geo-railways" ? "Trans-Siberian" : sceneKey === "geo-waterways" ? "Rhine Waterway" : "Cyberspace"}
        </text>
        <text x="750" y="292" textAnchor="middle" fill="#5a4a42" fontSize="11.5">
          {sceneKey === "geo-railways" ? "St. Petersburg ↔ Vladivostok (9,332 km)" : sceneKey === "geo-waterways" ? "Basel ↔ Rotterdam (700 km)" : "Global Village · E-Commerce"}
        </text>
      </svg>
    </SceneStageFrame>
  );
}
