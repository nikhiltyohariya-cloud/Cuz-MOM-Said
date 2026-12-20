import type { Hotspot } from "../../types/history";
import { SceneStageFrame } from "../SceneStageFrame";

interface SceneProps {
  sceneKey:
    | "eng-marquez-crash"
    | "eng-marquez-web"
    | "eng-marquez-arc"
    | "eng-marquez-motifs"
    | "eng-donne-morning"
    | "eng-donne-noon"
    | "eng-donne-afternoon"
    | "eng-donne-conceit";
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  onSelectHotspot: (hs: Hotspot) => void;
}

export function SceneEnglish({
  sceneKey,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const hl = activeHotspotId ?? syncedHotspotId;

  if (sceneKey === "eng-marquez-crash") {
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Havana tidal wave crash, emerald serpent ring, and Vienna dream selling">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            "I Sell My Dreams" — Havana Mystery &amp; Vienna Origins
          </text>

          <g opacity={hl && hl !== "hs-eng1-riviera" ? 0.55 : 1}>
            <rect x="70" y="100" width="380" height="345" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="260" y="138" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Hotel Riviera, Havana (Opening)
            </text>
            {/* Gold Serpent Ring */}
            <g transform="translate(260, 240)" className="anim-seal-sway">
              <circle r="54" fill="none" stroke="#c29b48" strokeWidth="14" />
              <circle cx="-18" cy="-42" r="6" fill="#2e6f40" />
              <circle cx="18" cy="-42" r="6" fill="#2e6f40" />
            </g>
            <text x="260" y="340" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              Gold Serpent Ring with Emerald Eyes
            </text>
            <text x="260" y="366" textAnchor="middle" fill="#5a4a42" fontSize="11.5">
              Tidal wave reveals Frau Frieda's identity
            </text>
          </g>

          <line x1="455" y1="272" x2="545" y2="272" stroke="#c29b48" strokeWidth="3" strokeDasharray="8 5" className="anim-route-flow" />

          <g opacity={hl && hl !== "hs-eng1-vienna" ? 0.55 : 1}>
            <rect x="550" y="100" width="380" height="345" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="740" y="138" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              Vienna Household (Flashback)
            </text>
            <rect x="595" y="175" width="290" height="58" rx="8" fill="#ebe2cf" />
            <text x="740" y="209" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              Origin: Quindío, Colombia
            </text>
            <rect x="595" y="252" width="290" height="58" rx="8" fill="#f9e7e0" stroke="#b55239" />
            <text x="740" y="286" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">
              Hired Solely to Interpret Morning Dreams
            </text>
            <text x="740" y="360" textAnchor="middle" fill="#5a4a42" fontSize="12">
              Warns Narrator: "Leave Vienna for 5 Years"
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "eng-marquez-web") {
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Character relationship web of Frau Frieda, Narrator, and Pablo Neruda">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Character Relationship Web: Vienna → Barcelona → Havana
          </text>

          {/* Connections */}
          <line x1="290" y1="240" x2="500" y2="240" stroke="#c29b48" strokeWidth="3" strokeDasharray="8 5" className="anim-route-flow" />
          <line x1="500" y1="240" x2="730" y2="240" stroke="#b55239" strokeWidth="3" strokeDasharray="8 5" className="anim-route-flow" />
          <line x1="290" y1="240" x2="500" y2="395" stroke="#3d4f5c" strokeWidth="2" />
          <line x1="500" y1="240" x2="500" y2="395" stroke="#3d4f5c" strokeWidth="2" />

          {/* Nodes */}
          <g opacity={hl && hl !== "hs-eng1-web-fraufrieda" ? 0.55 : 1}>
            <circle cx="260" cy="240" r="82" fill="#f9e7e0" stroke="#b55239" strokeWidth="2.5" />
            <text x="260" y="232" textAnchor="middle" fill="#943d27" fontSize="16" fontWeight="700">Frau Frieda</text>
            <text x="260" y="255" textAnchor="middle" fill="#5a4a42" fontSize="11.5">Dream Oracle &amp; Heiress</text>

            <circle cx="500" cy="240" r="68" fill="#ebe2cf" stroke="#3d4f5c" strokeWidth="2" />
            <text x="500" y="234" textAnchor="middle" fill="#2c221e" fontSize="14.5" fontWeight="700">Narrator</text>
            <text x="500" y="255" textAnchor="middle" fill="#5a4a42" fontSize="11">Skeptical Witness</text>
          </g>

          <g opacity={hl && hl !== "hs-eng1-web-neruda" ? 0.55 : 1}>
            <circle cx="745" cy="240" r="82" fill="#e6efe8" stroke="#2e6f40" strokeWidth="2.5" />
            <text x="745" y="230" textAnchor="middle" fill="#2e6f40" fontSize="15.5" fontWeight="700">Pablo Neruda</text>
            <text x="745" y="252" textAnchor="middle" fill="#2c221e" fontSize="11">"Only poetry is clairvoyant"</text>
            <text x="745" y="270" textAnchor="middle" fill="#5a4a42" fontSize="10.5">Mutual Siesta Dream Paradox</text>
          </g>

          <rect x="330" y="375" width="340" height="58" rx="8" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="1.8" />
          <text x="500" y="400" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">Viennese Family &amp; Portuguese Ambassador</text>
          <text x="500" y="420" textAnchor="middle" fill="#5a4a42" fontSize="11">Inherited wealth (Vienna) · Enigma persists (Havana)</text>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "eng-marquez-arc" || sceneKey === "eng-marquez-motifs") {
    const isArc = sceneKey === "eng-marquez-arc";
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label={isArc ? "Non-linear circular plot arc" : "Literary motifs and themes"}>
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            {isArc ? "Narrative Plot Arc: In Medias Res → Flashback → Circular Epilogue" : "Core Themes, Symbols & Key Exam Quotations"}
          </text>
          <rect x="75" y="100" width="850" height="350" rx="14" fill="#faf6ed" stroke="#c29b48" strokeWidth="2" />
          {isArc ? (
            <>
              <polyline points="140,340 360,210 620,175 845,320" fill="none" stroke="#b55239" strokeWidth="4" strokeDasharray="10 6" className="anim-route-flow" />
              <circle cx="140" cy="340" r="14" fill="#b55239" />
              <text x="165" y="380" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="700">1. Havana Crash</text>
              <circle cx="360" cy="210" r="14" fill="#3d4f5c" />
              <text x="360" y="185" textAnchor="middle" fill="#3d4f5c" fontSize="12.5" fontWeight="700">2. Vienna Flashback</text>
              <circle cx="620" cy="175" r="14" fill="#2e6f40" />
              <text x="620" y="148" textAnchor="middle" fill="#2e6f40" fontSize="12.5" fontWeight="700">3. Barcelona (Neruda Climax)</text>
              <circle cx="845" cy="320" r="14" fill="#c29b48" />
              <text x="820" y="368" textAnchor="middle" fill="#8b6b23" fontSize="12.5" fontWeight="700">4. Havana Epilogue Irony</text>
            </>
          ) : (
            <>
              <rect x="115" y="150" width="350" height="250" rx="10" fill="#ebe2cf" />
              <text x="290" y="195" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">Exile &amp; Survival</text>
              <text x="290" y="240" textAnchor="middle" fill="#2c221e" fontSize="13">• Latin American displacement in Europe</text>
              <text x="290" y="275" textAnchor="middle" fill="#2c221e" fontSize="13">• Dreams turned into economic survival</text>
              <text x="290" y="310" textAnchor="middle" fill="#2c221e" fontSize="13">• Belief vs Rational Skepticism</text>

              <rect x="535" y="150" width="350" height="250" rx="10" fill="#e6efe8" />
              <text x="710" y="195" textAnchor="middle" fill="#2e6f40" fontSize="15" fontWeight="700">Symbols &amp; Quotes</text>
              <text x="710" y="240" textAnchor="middle" fill="#2c221e" fontSize="13">• Serpent Gold Ring = Circular Mystery</text>
              <text x="710" y="275" textAnchor="middle" fill="#2c221e" fontSize="13">• "Only poetry is clairvoyant" (Neruda)</text>
              <text x="710" y="310" textAnchor="middle" fill="#2c221e" fontSize="13">• Magical Realism Blend</text>
            </>
          )}
        </svg>
      </SceneStageFrame>
    );
  }

  // John Donne: A Lecture Upon the Shadow (Morning, Noon, Afternoon, Conceit)
  const sunX = sceneKey === "eng-donne-morning" ? 210 : sceneKey === "eng-donne-noon" ? 500 : 790;
  const sunY = sceneKey === "eng-donne-noon" ? 132 : 215;

  if (sceneKey === "eng-donne-conceit") {
    return (
      <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Poetic devices breakdown for A Lecture Upon the Shadow">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            John Donne: Poetic Devices &amp; Metaphysical Blueprint
          </text>
          <g opacity={hl && hl !== "hs-eng6-devices" ? 0.55 : 1}>
            <rect x="75" y="105" width="405" height="335" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="277" y="145" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">Core Poetic Devices</text>
            <text x="277" y="200" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">1. Extended Conceit: Sun &amp; Shadow Optics</text>
            <text x="277" y="245" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">2. Paradox: "First minute, after noon, is night"</text>
            <text x="277" y="290" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">3. Antithesis: Morning vs Afternoon Shadows</text>
            <text x="277" y="335" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">4. Dramatic Opening: "Stand still..."</text>
          </g>
          <g opacity={hl && hl !== "hs-eng6-tone" ? 0.55 : 1}>
            <rect x="520" y="105" width="405" height="335" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="722" y="145" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">Metaphysical Wit &amp; Structure</text>
            <text x="722" y="210" textAnchor="middle" fill="#2c221e" fontSize="13">• Didactic Classroom Metaphor ("Lecture")</text>
            <text x="722" y="255" textAnchor="middle" fill="#2c221e" fontSize="13">• Logical Syllogism ("Except... we shall")</text>
            <text x="722" y="300" textAnchor="middle" fill="#2c221e" fontSize="13">• Anti-Petrarchan Psychological Realism</text>
            <text x="722" y="345" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">• Epigrammatic Closed Couplet</text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  return (
    <SceneStageFrame hotspots={hotspots} activeHotspotId={activeHotspotId} syncedHotspotId={syncedHotspotId} onSelectHotspot={onSelectHotspot}>
      <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Solar arc and shadow geometry for A Lecture Upon the Shadow">
        <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
          {sceneKey === "eng-donne-morning"
            ? "Stanza 1 (Morning): Long Shadows Ahead — Disguises"
            : sceneKey === "eng-donne-noon"
              ? "Noon Zenith: Sun Overhead — Zero Shadows ('Brave Clearness')"
              : "Stanza 2 (Afternoon): Westward Sun — Shadows Blind Each Other"}
        </text>

        {/* Sun Arc */}
        <path d="M 160 360 A 340 245 0 0 1 840 360" fill="none" stroke="#c29b48" strokeWidth="2.5" strokeDasharray="8 6" />
        {/* Sun Disc */}
        <circle cx={sunX} cy={sunY} r="32" fill="#e6b042" stroke="#b55239" strokeWidth="2.5" className="anim-float-gentle" />
        <text x={sunX} y={sunY + 5} textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="700">SUN</text>

        {/* Ground Horizon */}
        <line x1="110" y1="362" x2="890" y2="362" stroke="#2c221e" strokeWidth="3" />

        {/* Two Figures at Center */}
        <circle cx="485" cy="300" r="14" fill="#3d4f5c" />
        <line x1="485" y1="314" x2="485" y2="362" stroke="#3d4f5c" strokeWidth="6" />
        <circle cx="515" cy="300" r="14" fill="#b55239" />
        <line x1="515" y1="314" x2="515" y2="362" stroke="#b55239" strokeWidth="6" />

        {/* Dynamic Cast Shadow */}
        {sceneKey === "eng-donne-morning" && (
          <rect x="520" y="362" width="220" height="12" rx="4" fill="#2c221e" opacity="0.55" />
        )}
        {sceneKey === "eng-donne-afternoon" && (
          <rect x="260" y="362" width="220" height="12" rx="4" fill="#2c221e" opacity="0.55" />
        )}
        {sceneKey === "eng-donne-noon" && (
          <ellipse cx="500" cy="364" rx="22" ry="5" fill="#2e6f40" opacity="0.6" />
        )}

        <text x="500" y="425" textAnchor="middle" fill="#2c221e" fontSize="14" fontWeight="700">
          {sceneKey === "eng-donne-morning"
            ? "Long shadows ahead = Hiding young love from others' eyes"
            : sceneKey === "eng-donne-noon"
              ? "Treading upon shadows = Total honesty ('First minute, after noon, is night')"
              : "Long shadows behind = Mutual deception & rapid decline into night"}
        </text>
      </svg>
    </SceneStageFrame>
  );
}
