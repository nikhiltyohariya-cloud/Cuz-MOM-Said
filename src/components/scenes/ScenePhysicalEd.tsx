import { useState } from "react";
import type { Hotspot } from "../../types/history";
import { computeKnockoutMetrics } from "../../utils/audioPackUtils";
import { SceneStageFrame } from "../SceneStageFrame";

interface SceneProps {
  sceneKey:
    | "pe-committees"
    | "pe-knockout"
    | "pe-league"
    | "pe-intramural"
    | "pe-yoga-obesity"
    | "pe-yoga-diabetes"
    | "pe-yoga-asthma"
    | "pe-yoga-hypertension";
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  onSelectHotspot: (hs: Hotspot) => void;
}

export function ScenePhysicalEd({
  sceneKey,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const [teamCount, setTeamCount] = useState<8 | 11 | 13>(11);
  const hl = activeHotspotId ?? syncedHotspotId;

  if (sceneKey === "pe-committees") {
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Sports management POSDC functions and tournament committees flowchart">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Sports Event Management: POSDC &amp; Committees
          </text>
          <g opacity={hl && hl !== "hs-pe1-posdc" ? 0.55 : 1}>
            <rect x="70" y="105" width="380" height="335" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="260" y="145" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">5 Management Functions</text>
            {["Planning", "Organising", "Staffing", "Directing", "Controlling"].map((fn, i) => (
              <g key={fn}>
                <rect x="120" y={168 + i * 50} width="280" height="38" rx="6" fill="#ebe2cf" />
                <text x="260" y={192 + i * 50} textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">
                  {i + 1}. {fn}
                </text>
              </g>
            ))}
          </g>
          <g opacity={hl && hl !== "hs-pe1-committees" ? 0.55 : 1}>
            <rect x="520" y="105" width="410" height="335" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="725" y="145" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">3 Tournament Phases</text>
            <rect x="555" y="175" width="340" height="70" rx="8" fill="#e6efe8" stroke="#2e6f40" />
            <text x="725" y="205" textAnchor="middle" fill="#2e6f40" fontSize="13" fontWeight="700">Pre-Tournament</text>
            <text x="725" y="226" textAnchor="middle" fill="#2c221e" fontSize="11.5">Publicity · Finance · Ground &amp; Lodging</text>
            <rect x="555" y="260" width="340" height="70" rx="8" fill="#f9e7e0" stroke="#b55239" />
            <text x="725" y="290" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">During-Tournament</text>
            <text x="725" y="311" textAnchor="middle" fill="#2c221e" fontSize="11.5">Technical Committee · First Aid · Scorers</text>
            <rect x="555" y="345" width="340" height="70" rx="8" fill="#ebe2cf" stroke="#3d4f5c" />
            <text x="725" y="375" textAnchor="middle" fill="#3d4f5c" fontSize="13" fontWeight="700">Post-Tournament</text>
            <text x="725" y="396" textAnchor="middle" fill="#2c221e" fontSize="11.5">Prize Ceremony · Media · Final Audit</text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pe-knockout") {
    const m = computeKnockoutMetrics(teamCount);
    const toolbar = (
      <div className="flex items-center gap-2 text-xs">
        <span className="font-semibold text-[#5a4a42]">Fixture Teams (N):</span>
        {([8, 11, 13] as const).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setTeamCount(n)}
            className={`rounded px-2.5 py-1 font-mono-archival font-semibold transition-colors ${
              teamCount === n
                ? "bg-[#b55239] text-[#faf6ed]"
                : "border border-[#2c221e]/20 bg-[#f5efe2] text-[#2c221e] hover:border-[#b55239]"
            }`}
          >
            {n} Teams
          </button>
        ))}
      </div>
    );

    return (
      <SceneStageFrame
        toolbar={toolbar}
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Knock-out tournament fixture bracket and bye calculation">
          <text x="500" y="38" textAnchor="middle" fill="#2c221e" fontSize="17" fontWeight="700">
            Knock-Out Fixture Formulas (N = {m.teams} Teams)
          </text>

          {/* Left: Formula Box */}
          <g opacity={hl && hl !== "hs-pe1-formulas" ? 0.55 : 1}>
            <rect x="62" y="88" width="375" height="365" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="250" y="126" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">Live Fixture Metrics</text>
            <text x="250" y="176" textAnchor="middle" fill="#2c221e" fontSize="14" fontWeight="700">
              Total Matches (N − 1) = {m.totalMatches}
            </text>
            <text x="250" y="216" textAnchor="middle" fill="#2c221e" fontSize="14" fontWeight="700">
              Total Byes ({m.nextPowerOfTwo} − {m.teams}) = {m.numByes}
            </text>
            <text x="250" y="256" textAnchor="middle" fill="#3d4f5c" fontSize="13.5" fontWeight="600">
              Rounds = {m.numRounds} · Upper: {m.upperHalfTeams} | Lower: {m.lowerHalfTeams}
            </text>
            <rect x="92" y="295" width="315" height="122" rx="8" fill="#ebe2cf" />
            <text x="250" y="325" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="700">4-Step Bye Sequence Rule:</text>
            <text x="250" y="350" textAnchor="middle" fill="#5a4a42" fontSize="11.5">1st: Bottom Lower · 2nd: Top Upper</text>
            <text x="250" y="372" textAnchor="middle" fill="#5a4a42" fontSize="11.5">3rd: Top Lower · 4th: Bottom Upper</text>
            <text x="250" y="398" textAnchor="middle" fill="#b55239" fontSize="11.5" fontWeight="600">Upper/Lower Half Divider</text>
          </g>

          {/* Right: Visual Bracket Tree */}
          <g opacity={hl && hl !== "hs-pe1-bye-order" ? 0.55 : 1}>
            <rect x="470" y="88" width="465" height="365" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="702" y="124" textAnchor="middle" fill="#3d4f5c" fontSize="14.5" fontWeight="700">
              Bracket Progression (QF → SF → Final)
            </text>
            {/* Bracket slots */}
            {[155, 200, 255, 300, 355, 400].map((y, idx) => (
              <g key={y}>
                <rect x="498" y={y - 12} width="96" height="24" rx="4" fill={idx === 0 || idx === 5 ? "#f9e7e0" : "#ebe2cf"} stroke="#3d4f5c" />
                <text x="546" y={y + 4} textAnchor="middle" fill="#2c221e" fontSize="11" fontWeight="600">
                  Team {idx + 1} {m.numByes > 0 && (idx === 0 || idx === 5) ? "(BYE)" : ""}
                </text>
              </g>
            ))}
            <polyline points="594,155 660,155 660,200 594,200" fill="none" stroke="#2c221e" strokeWidth="2" />
            <polyline points="594,255 660,255 660,300 594,300" fill="none" stroke="#2c221e" strokeWidth="2" />
            <polyline points="594,355 660,355 660,400 594,400" fill="none" stroke="#2c221e" strokeWidth="2" />
            <polyline points="660,178 750,178 750,278 660,278" fill="none" stroke="#b55239" strokeWidth="2.5" />
            <line x1="750" y1="228" x2="825" y2="228" stroke="#b55239" strokeWidth="3" />
            <rect x="825" y="206" width="90" height="44" rx="6" fill="#c29b48" />
            <text x="870" y="233" textAnchor="middle" fill="#faf6ed" fontSize="12" fontWeight="700">CHAMPION</text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pe-league" || sceneKey === "pe-intramural") {
    const isLeague = sceneKey === "pe-league";
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label={isLeague ? "League Cyclic and Staircase fixtures" : "Intramural vs Extramural competitions"}>
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            {isLeague ? "League (Round-Robin): Cyclic Rotation & Staircase Method" : "Intramural (Inside Walls) vs Extramural (Inter-School)"}
          </text>
          <rect x="75" y="100" width="405" height="350" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
          <text x="277" y="142" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
            {isLeague ? "Cyclic Rotation (N(N−1)/2)" : "Intramural ('Intra Murus')"}
          </text>
          {isLeague ? (
            <>
              <circle cx="277" cy="275" r="88" fill="none" stroke="#c29b48" strokeWidth="3" strokeDasharray="10 6" className="anim-route-flow" />
              <text x="277" y="268" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">Even: Fix Team 1</text>
              <text x="277" y="292" textAnchor="middle" fill="#b55239" fontSize="13.5" fontWeight="700">Odd: Fix BYE</text>
              <text x="277" y="400" textAnchor="middle" fill="#5a4a42" fontSize="12">Rotate all other teams clockwise!</text>
            </>
          ) : (
            <>
              <rect x="135" y="185" width="285" height="190" rx="10" fill="#e6efe8" stroke="#2e6f40" strokeWidth="2.5" />
              <text x="277" y="255" textAnchor="middle" fill="#2e6f40" fontSize="15" fontWeight="700">Inside Campus Walls</text>
              <text x="277" y="285" textAnchor="middle" fill="#2c221e" fontSize="12.5">Inter-House · Mass Participation</text>
              <text x="277" y="315" textAnchor="middle" fill="#5a4a42" fontSize="12">Recreation, Fitness &amp; Leadership</text>
            </>
          )}

          <rect x="520" y="100" width="405" height="350" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
          <text x="722" y="142" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
            {isLeague ? "Staircase & Point Systems" : "Extramural & Specific Runs"}
          </text>
          {isLeague ? (
            <>
              <text x="722" y="205" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">Staircase: 1–2, 1–3, 1–4 / 2–3, 2–4</text>
              <text x="722" y="255" textAnchor="middle" fill="#2c221e" fontSize="13">Win = 2 pts · Draw = 1 pt · Loss = 0</text>
              <text x="722" y="305" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">British Tie-Breaker: (Pts Earned / Max Pts) × 100</text>
              <text x="722" y="345" textAnchor="middle" fill="#5a4a42" fontSize="12">American Tie-Breaker: Games Won %</text>
            </>
          ) : (
            <>
              <text x="722" y="210" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">CBSE Clusters · Zonal · SGFI Nationals</text>
              <text x="722" y="255" textAnchor="middle" fill="#5a4a42" fontSize="12.5">Raises technical playing standard</text>
              <rect x="565" y="295" width="315" height="90" rx="8" fill="#f9e7e0" />
              <text x="722" y="330" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">Specific Sports Programmes</text>
              <text x="722" y="355" textAnchor="middle" fill="#2c221e" fontSize="12">Health Run · Run for Fun · Run for Unity</text>
            </>
          )}
        </svg>
      </SceneStageFrame>
    );
  }

  // Yoga Posture Cards for Lifestyle Diseases
  const yogaConfigs = {
    "pe-yoga-obesity": {
      title: "Yoga for Obesity (BMI ≥ 30): Vajrasana & Ardha Matsyendrasana",
      leftTitle: "Vajrasana & Spinal Twist",
      benefit: "Stimulates digestion (safe right after meals) & trims waist",
      caution: "Avoid in acute knee injury, piles, hernia, or pregnancy",
      postureLabel: "Erect Spine · Kneeling Diamond Pose",
    },
    "pe-yoga-diabetes": {
      title: "Yoga for Diabetes: Bhujangasana & Paschimottanasana",
      leftTitle: "Cobra Pose (Bhujangasana)",
      benefit: "Compresses & massages pancreas → boosts insulin beta cells",
      caution: "Avoid in hernia, recent abdominal surgery, or slip disc",
      postureLabel: "Inhale Chest Lift · Navel Grounded",
    },
    "pe-yoga-asthma": {
      title: "Yoga for Asthma: Gomukhasana, Matsyasana & Anulom-Vilom",
      leftTitle: "Chest-Opening Matsyasana",
      benefit: "Expands thoracic ribcage & improves bronchial vital capacity",
      caution: "Avoid Matsyasana in high BP, migraine, or cervical pain",
      postureLabel: "Expanded Chest · Deep Nasal Flow",
    },
    "pe-yoga-hypertension": {
      title: "Yoga for Hypertension (>140/90): Tadasana & Shavasana",
      leftTitle: "Restorative Shavasana",
      benefit: "Activates parasympathetic calm, lowers heart rate & BP",
      caution: "NO Headstands/Inversions & NO forceful breath retention",
      postureLabel: "Supine Calm · Slow Diaphragm Breath",
    },
  }[sceneKey];

  return (
    <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
      <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label={yogaConfigs.title}>
        <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="17" fontWeight="700">
          {yogaConfigs.title}
        </text>

        {/* Left: Vector Posture Card */}
        <g opacity={hl && hl.includes("contra") ? 0.55 : 1}>
          <rect x="75" y="95" width="415" height="355" rx="12" fill="#e6efe8" stroke="#2e6f40" strokeWidth="2" />
          <text x="282" y="135" textAnchor="middle" fill="#2e6f40" fontSize="15" fontWeight="700">
            {yogaConfigs.leftTitle}
          </text>
          {/* Mat */}
          <rect x="135" y="325" width="295" height="14" rx="5" fill="#c29b48" />
          {/* Stylized Asana Silhouette */}
          {sceneKey === "pe-yoga-obesity" && (
            <g stroke="#2c221e" strokeWidth="7" strokeLinecap="round" fill="none">
              <circle cx="282" cy="188" r="18" fill="#2c221e" />
              <line x1="282" y1="208" x2="282" y2="278" />
              <polyline points="282,278 242,315 298,322" />
              <line x1="282" y1="226" x2="255" y2="275" />
            </g>
          )}
          {sceneKey === "pe-yoga-diabetes" && (
            <g stroke="#2c221e" strokeWidth="7" strokeLinecap="round" fill="none">
              <circle cx="215" cy="212" r="17" fill="#2c221e" />
              <path d="M218 228 Q232 308 310 318 L390 318" />
              <line x1="225" y1="252" x2="215" y2="322" />
            </g>
          )}
          {sceneKey === "pe-yoga-asthma" && (
            <g stroke="#2c221e" strokeWidth="7" strokeLinecap="round" fill="none">
              <circle cx="205" cy="296" r="17" fill="#2c221e" />
              <path d="M216 294 Q275 235 330 316 L392 316" />
              <circle cx="275" cy="272" r="22" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
            </g>
          )}
          {sceneKey === "pe-yoga-hypertension" && (
            <g stroke="#2c221e" strokeWidth="7" strokeLinecap="round" fill="none">
              <circle cx="172" cy="306" r="16" fill="#2c221e" />
              <line x1="188" y1="312" x2="388" y2="312" />
              <line x1="220" y1="312" x2="262" y2="324" />
            </g>
          )}
          <text x="282" y="372" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">
            {yogaConfigs.postureLabel}
          </text>
          <text x="282" y="400" textAnchor="middle" fill="#2e6f40" fontSize="11.5" fontWeight="600">
            {yogaConfigs.benefit}
          </text>
        </g>

        {/* Right: Contraindications & Exam Protocol */}
        <g opacity={hl && !hl.includes("contra") && !hl.includes("pranayama") ? 0.65 : 1}>
          <rect x="520" y="95" width="405" height="355" rx="12" fill="#f9e7e0" stroke="#b55239" strokeWidth="2" />
          <text x="722" y="138" textAnchor="middle" fill="#943d27" fontSize="15.5" fontWeight="700">
            Safety Contraindications &amp; Protocol
          </text>
          <rect x="555" y="178" width="335" height="96" rx="8" fill="#faf6ed" stroke="#b55239" />
          <text x="722" y="212" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">AVOID IF:</text>
          <text x="722" y="242" textAnchor="middle" fill="#2c221e" fontSize="12">{yogaConfigs.caution}</text>

          <rect x="555" y="300" width="335" height="106" rx="8" fill="#faf6ed" stroke="#3d4f5c" />
          <text x="722" y="335" textAnchor="middle" fill="#3d4f5c" fontSize="13" fontWeight="700">CBSE 5-Mark Answer Format</text>
          <text x="722" y="362" textAnchor="middle" fill="#2c221e" fontSize="12">1. Definition &amp; Diagnostic Threshold</text>
          <text x="722" y="384" textAnchor="middle" fill="#2c221e" fontSize="12">2. Procedure + 3. Benefits + 4. Contraindications</text>
        </g>
      </svg>
    </SceneStageFrame>
  );
}
