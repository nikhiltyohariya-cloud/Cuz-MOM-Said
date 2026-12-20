import type { Hotspot } from "../../types/history";
import { SceneStageFrame } from "../SceneStageFrame";

interface SceneProps {
  sceneKey:
    | "pol-bipolarity"
    | "pol-gorbachev"
    | "pol-shock-therapy"
    | "pol-unipolarity"
    | "pol-india-post-soviet"
    | "pol-nation-challenges"
    | "pol-partition"
    | "pol-princely-states"
    | "pol-states-reorg";
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  onSelectHotspot: (hs: Hotspot) => void;
}

export function ScenePolSci({
  sceneKey,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  onSelectHotspot,
}: SceneProps) {
  const hl = activeHotspotId ?? syncedHotspotId;

  if (sceneKey === "pol-bipolarity") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Bipolar Cold War system and 1989 fall of the Berlin Wall">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            The Soviet System &amp; Fall of the Berlin Wall (1989)
          </text>

          {/* Left: USSR System */}
          <g opacity={hl && hl !== "hs-ps-ussr-core" ? 0.55 : 1}>
            <rect x="64" y="100" width="290" height="350" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="209" y="138" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              USSR (Second World)
            </text>
            <rect x="92" y="164" width="234" height="50" rx="6" fill="#e6efe8" stroke="#2e6f40" />
            <text x="209" y="194" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              Subsidised Health &amp; Zero Joblessness
            </text>
            <rect x="92" y="232" width="234" height="50" rx="6" fill="#f9e7e0" stroke="#b55239" />
            <text x="209" y="262" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              1-Party CPSU · No Freedom of Speech
            </text>
            <text x="209" y="340" textAnchor="middle" fill="#5a4a42" fontSize="12">
              15 Republics led by Russia
            </text>
          </g>

          {/* Center: Berlin Wall Cracked */}
          <g opacity={hl && hl !== "hs-ps-berlin-wall" ? 0.55 : 1}>
            <rect x="445" y="110" width="110" height="320" rx="6" fill="#d8cfc0" stroke="#2c221e" strokeWidth="2" />
            <path d="M445 210 L492 238 L468 275 L555 315" fill="none" stroke="#b55239" strokeWidth="4" />
            <text x="500" y="180" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">BERLIN</text>
            <text x="500" y="200" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="700">WALL</text>
            <text x="500" y="365" textAnchor="middle" fill="#b55239" fontSize="12" fontWeight="700">9 Nov 1989</text>
            <text x="500" y="388" textAnchor="middle" fill="#5a4a42" fontSize="11">Built 1961 · 150 km</text>
          </g>

          {/* Right: Economic Burden */}
          <g opacity={hl && hl !== "hs-ps-stagnation" ? 0.55 : 1}>
            <rect x="646" y="100" width="290" height="350" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="791" y="138" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Stagnation Drivers
            </text>
            <line x1="695" y1="310" x2="885" y2="205" stroke="#b55239" strokeWidth="4" />
            <text x="791" y="190" textAnchor="middle" fill="#b55239" fontSize="13" fontWeight="700">
              Military &amp; Arms Race ↑
            </text>
            <text x="791" y="350" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              1979 Afghanistan War Drain
            </text>
            <text x="791" y="376" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Consumer Goods &amp; Food Imports ↓
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pol-gorbachev") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Gorbachev reforms Glasnost and Perestroika leading to 1991 CIS">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Gorbachev's Twin Reforms (1985) → 1991 Disintegration
          </text>

          <g opacity={hl && hl !== "hs-ps-reforms" ? 0.55 : 1}>
            <rect x="70" y="110" width="380" height="330" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <circle cx="195" cy="245" r="68" fill="#ebe2cf" stroke="#3d4f5c" strokeWidth="2.5" className="anim-seal-sway" />
            <text x="195" y="242" textAnchor="middle" fill="#2c221e" fontSize="14" fontWeight="700">Perestroika</text>
            <text x="195" y="262" textAnchor="middle" fill="#5a4a42" fontSize="11">(Restructuring)</text>
            <circle cx="335" cy="245" r="68" fill="#f9e7e0" stroke="#b55239" strokeWidth="2.5" className="anim-seal-sway" />
            <text x="335" y="242" textAnchor="middle" fill="#b55239" fontSize="14" fontWeight="700">Glasnost</text>
            <text x="335" y="262" textAnchor="middle" fill="#5a4a42" fontSize="11">(Openness)</text>
            <text x="260" y="380" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="600">
              Reforms unleashed nationalist aspirations across 15 republics
            </text>
          </g>

          <line x1="455" y1="275" x2="545" y2="275" stroke="#c29b48" strokeWidth="3.5" strokeDasharray="8 5" className="anim-route-flow" />

          <g opacity={hl && hl !== "hs-ps-coup-yeltsin" ? 0.55 : 1}>
            <rect x="550" y="110" width="380" height="330" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="740" y="155" textAnchor="middle" fill="#b55239" fontSize="16" fontWeight="700">
              Dec 1991: End of USSR
            </text>
            <rect x="595" y="190" width="290" height="48" rx="8" fill="#f5efe2" stroke="#2c221e" />
            <text x="740" y="219" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="600">
              Aug 1991 Hardliner Coup Defeated by Yeltsin
            </text>
            <rect x="595" y="260" width="290" height="48" rx="8" fill="#e6efe8" stroke="#2e6f40" />
            <text x="740" y="289" textAnchor="middle" fill="#2e6f40" fontSize="12.5" fontWeight="700">
              Russia · Ukraine · Belarus form CIS
            </text>
            <text x="740" y="365" textAnchor="middle" fill="#5a4a42" fontSize="12">
              Russia inherits USSR's UNSC Permanent Seat
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pol-shock-therapy") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Shock Therapy privatisation and economic collapse flowchart">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Shock Therapy (World Bank &amp; IMF Model) · 1990s
          </text>

          <g opacity={hl && hl !== "hs-ps-shock-model" ? 0.55 : 1}>
            <rect x="70" y="105" width="380" height="340" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="260" y="145" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Mandated Overnight Transition
            </text>
            <text x="260" y="205" textAnchor="middle" fill="#2c221e" fontSize="13">1. Total Privatisation of State Assets</text>
            <text x="260" y="245" textAnchor="middle" fill="#2c221e" fontSize="13">2. Breakup of Collective Farms</text>
            <text x="260" y="285" textAnchor="middle" fill="#2c221e" fontSize="13">3. Free Trade &amp; FDI Openness</text>
            <text x="260" y="325" textAnchor="middle" fill="#2c221e" fontSize="13">4. Currency Convertibility</text>
          </g>

          <line x1="455" y1="275" x2="545" y2="275" stroke="#b55239" strokeWidth="3.5" strokeDasharray="8 5" className="anim-route-flow" />

          <g opacity={hl && hl !== "hs-ps-garage-sale" ? 0.55 : 1}>
            <rect x="550" y="105" width="380" height="340" rx="12" fill="#f9e7e0" stroke="#b55239" strokeWidth="2" />
            <text x="740" y="145" textAnchor="middle" fill="#943d27" fontSize="15" fontWeight="700">
              "Largest Garage Sale in History"
            </text>
            <polyline points="605,195 680,225 750,285 870,320" fill="none" stroke="#b55239" strokeWidth="4" />
            <text x="740" y="355" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="700">
              90% Industries Sold Cheap · Ruble Crash
            </text>
            <text x="740" y="382" textAnchor="middle" fill="#5a4a42" fontSize="11.5">
              Oligarchs &amp; Mafia Surge · Welfare Destroyed
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pol-unipolarity" || sceneKey === "pol-india-post-soviet") {
    const isIndia = sceneKey === "pol-india-post-soviet";
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label={isIndia ? "India and Russia multipolar strategic partnership" : "Post-1991 Unipolar World and 15 Republics"}>
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            {isIndia ? "India & Post-Communist States · Multipolar Vision" : "Consequences: Unipolar Order & 15 New States"}
          </text>

          <g opacity={hl && hl !== (isIndia ? "hs-ps-india-multipolar" : "hs-ps-us-sole") ? 0.55 : 1}>
            <circle cx="300" cy="275" r="128" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2.5" />
            <text x="300" y="262" textAnchor="middle" fill="#3d4f5c" fontSize="16" fontWeight="700">
              {isIndia ? "India + Russia" : "US Sole Superpower"}
            </text>
            <text x="300" y="288" textAnchor="middle" fill="#5a4a42" fontSize="12">
              {isIndia ? "80+ Pacts (2001) · Multipolarity" : "Capitalism & Liberal Democracy"}
            </text>
          </g>

          <line x1="430" y1="275" x2="555" y2="275" stroke="#c29b48" strokeWidth="3" strokeDasharray="7 5" className="anim-route-flow" />

          <g opacity={hl && hl !== (isIndia ? "hs-ps-india-defence" : "hs-ps-new-players") ? 0.55 : 1}>
            <rect x="560" y="120" width="365" height="310" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="742" y="162" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              {isIndia ? "4 Pillars of Mutual Gain" : "15 New Republics Diverge"}
            </text>
            <text x="742" y="218" textAnchor="middle" fill="#2c221e" fontSize="13">
              {isIndia ? "• 2nd Largest Russian Arms Market" : "• Baltics join EU & NATO (2004)"}
            </text>
            <text x="742" y="256" textAnchor="middle" fill="#2c221e" fontSize="13">
              {isIndia ? "• Diplomatic Backing on Kashmir" : "• Central Asia Balances Russia, US, China"}
            </text>
            <text x="742" y="294" textAnchor="middle" fill="#2c221e" fontSize="13">
              {isIndia ? "• ISRO Cryogenic Rocket Tech" : "• Flashpoints: Chechnya & Tajikistan"}
            </text>
            <text x="742" y="332" textAnchor="middle" fill="#2c221e" fontSize="13">
              {isIndia ? "• Kazakhstan & Turkmenistan Energy" : "• Cold War Ideological Clash Ends"}
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pol-nation-challenges") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Three Challenges of Independent India in August 1947">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            14–15 August 1947: Tryst with Destiny &amp; Three Challenges
          </text>

          <g opacity={hl && hl !== "hs-ps8-tryst" ? 0.55 : 1}>
            <rect x="70" y="105" width="320" height="335" rx="12" fill="#faf6ed" stroke="#c29b48" strokeWidth="2.5" />
            <text x="230" y="150" textAnchor="middle" fill="#8b6b23" fontSize="15" fontWeight="700">
              "Tryst with Destiny"
            </text>
            <text x="230" y="182" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
              PM Jawaharlal Nehru
            </text>
            <rect x="105" y="220" width="250" height="58" rx="8" fill="#e6efe8" stroke="#2e6f40" />
            <text x="230" y="253" textAnchor="middle" fill="#2e6f40" fontSize="12.5" fontWeight="700">Goal 1: Democratic Govt</text>
            <rect x="105" y="300" width="250" height="58" rx="8" fill="#f5efe2" stroke="#3d4f5c" />
            <text x="230" y="333" textAnchor="middle" fill="#3d4f5c" fontSize="12.5" fontWeight="700">Goal 2: Welfare of All</text>
          </g>

          <g opacity={hl && hl !== "hs-ps8-pillars" ? 0.55 : 1}>
            <rect x="440" y="105" width="490" height="335" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="685" y="145" textAnchor="middle" fill="#b55239" fontSize="16" fontWeight="700">
              The 3 Historic Challenges (U-D-E)
            </text>
            <rect x="470" y="178" width="430" height="62" rx="8" fill="#ebe2cf" />
            <text x="685" y="214" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">
              1. Shape a United Nation (Accommodate Diversity)
            </text>
            <rect x="470" y="260" width="430" height="62" rx="8" fill="#ebe2cf" />
            <text x="685" y="296" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">
              2. Establish Democracy (Universal Adult Franchise)
            </text>
            <rect x="470" y="342" width="430" height="62" rx="8" fill="#ebe2cf" />
            <text x="685" y="378" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="700">
              3. Egalitarian Development (Uplift Poor &amp; Weak)
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pol-partition") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="1947 Partition split across West and East Pakistan and displacement">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Partition of 1947: Two Wings &amp; Mass Displacement
          </text>

          <g opacity={hl && hl !== "hs-ps8-twonation" ? 0.55 : 1}>
            <rect x="70" y="100" width="410" height="350" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="275" y="138" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              Four Structural Difficulties
            </text>
            <rect x="105" y="170" width="120" height="72" rx="8" fill="#f9e7e0" stroke="#b55239" />
            <text x="165" y="210" textAnchor="middle" fill="#943d27" fontSize="12" fontWeight="700">West Wing</text>
            <rect x="325" y="170" width="120" height="72" rx="8" fill="#f9e7e0" stroke="#b55239" />
            <text x="385" y="210" textAnchor="middle" fill="#943d27" fontSize="12" fontWeight="700">East Wing</text>
            <line x1="225" y1="206" x2="325" y2="206" stroke="#2c221e" strokeDasharray="5 5" />
            <text x="275" y="285" textAnchor="middle" fill="#2c221e" fontSize="12">• Khan Abdul Ghaffar Khan opposed</text>
            <text x="275" y="315" textAnchor="middle" fill="#2c221e" fontSize="12">• Punjab &amp; Bengal district-level split</text>
            <text x="275" y="345" textAnchor="middle" fill="#2c221e" fontSize="12">• Stranded minorities on both sides</text>
          </g>

          <g opacity={hl && hl !== "hs-ps8-displacement" ? 0.55 : 1}>
            <rect x="520" y="100" width="410" height="350" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="725" y="138" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Human Tragedy &amp; Secular Commitment
            </text>
            <text x="725" y="210" textAnchor="middle" fill="#b55239" fontSize="34" fontWeight="700">80 Lakh</text>
            <text x="725" y="236" textAnchor="middle" fill="#5a4a42" fontSize="12.5">Refugees Displaced Across Borders</text>
            <text x="725" y="286" textAnchor="middle" fill="#2c221e" fontSize="22" fontWeight="700">5–10 Lakh Killed</text>
            <rect x="565" y="330" width="320" height="60" rx="8" fill="#e6efe8" stroke="#2e6f40" />
            <text x="725" y="365" textAnchor="middle" fill="#2e6f40" fontSize="13" fontWeight="700">
              India Reaffirms Secular Citizenship
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "pol-princely-states") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Integration of 565 Princely States by Sardar Patel">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Integration of 565 Princely States (1947–1949)
          </text>

          <g opacity={hl && hl !== "hs-ps8-patel" ? 0.55 : 1}>
            <circle cx="280" cy="275" r="120" fill="#e6efe8" stroke="#2e6f40" strokeWidth="2.5" />
            <text x="280" y="255" textAnchor="middle" fill="#2e6f40" fontSize="28" fontWeight="700">565 States</text>
            <text x="280" y="285" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">Sardar Patel</text>
            <text x="280" y="308" textAnchor="middle" fill="#5a4a42" fontSize="11.5">Instrument of Accession</text>
          </g>

          <line x1="402" y1="275" x2="510" y2="275" stroke="#c29b48" strokeWidth="3" strokeDasharray="8 5" className="anim-route-flow" />

          <g opacity={hl && hl !== "hs-ps8-hyderabad-manipur" ? 0.55 : 1}>
            <rect x="515" y="105" width="415" height="340" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="722" y="145" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              Four Difficult Integrations
            </text>
            <rect x="545" y="170" width="355" height="50" rx="6" fill="#ebe2cf" />
            <text x="722" y="200" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="600">Junagadh: Resolved via Plebiscite</text>
            <rect x="545" y="234" width="355" height="50" rx="6" fill="#f9e7e0" />
            <text x="722" y="264" textAnchor="middle" fill="#943d27" fontSize="12.5" fontWeight="600">Hyderabad: Razakars vs Action (Sept 1948)</text>
            <rect x="545" y="298" width="355" height="50" rx="6" fill="#ebe2cf" />
            <text x="722" y="328" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="600">Manipur: 1st Universal Franchise (June 1948)</text>
            <rect x="545" y="362" width="355" height="50" rx="6" fill="#ebe2cf" />
            <text x="722" y="392" textAnchor="middle" fill="#2c221e" fontSize="12.5" fontWeight="600">Kashmir: Accession (Oct 1947)</text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  return (
    <SceneStageFrame
      hotspots={hotspots}
      activeHotspotId={activeHotspotId}
      syncedHotspotId={syncedHotspotId}
      onSelectHotspot={onSelectHotspot}
    >
      <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="States Reorganisation Commission 1953 to 1956 linguistic states">
        <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
          States Reorganisation on Linguistic Lines (1952–1966)
        </text>

        <g opacity={hl && hl !== "hs-ps8-sriramulu" ? 0.55 : 1}>
          <rect x="70" y="110" width="360" height="330" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
          <text x="250" y="152" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
            Dec 1952: Andhra Pradesh
          </text>
          <text x="250" y="210" textAnchor="middle" fill="#2c221e" fontSize="13.5" fontWeight="600">
            Vishalandhra Movement
          </text>
          <text x="250" y="248" textAnchor="middle" fill="#5a4a42" fontSize="12.5">
            Potti Sriramulu's 56-Day Fast
          </text>
          <rect x="115" y="295" width="270" height="58" rx="8" fill="#f9e7e0" stroke="#b55239" />
          <text x="250" y="329" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">
            First Linguistic State Formed
          </text>
        </g>

        <line x1="435" y1="275" x2="555" y2="275" stroke="#c29b48" strokeWidth="3.5" strokeDasharray="8 5" className="anim-route-flow" />

        <g opacity={hl && hl !== "hs-ps8-src1956" ? 0.55 : 1}>
          <rect x="560" y="110" width="370" height="330" rx="12" fill="#faf6ed" stroke="#2e6f40" strokeWidth="2" />
          <text x="745" y="152" textAnchor="middle" fill="#2e6f40" fontSize="15" fontWeight="700">
            1956 Reorganisation Act
          </text>
          <text x="745" y="220" textAnchor="middle" fill="#2c221e" fontSize="26" fontWeight="700">
            14 States · 6 UTs
          </text>
          <text x="745" y="275" textAnchor="middle" fill="#5a4a42" fontSize="12.5">
            1960: Maharashtra &amp; Gujarat
          </text>
          <text x="745" y="305" textAnchor="middle" fill="#5a4a42" fontSize="12.5">
            1966: Punjab, Haryana &amp; Himachal
          </text>
          <text x="745" y="365" textAnchor="middle" fill="#2e6f40" fontSize="12.5" fontWeight="700">
            Strengthened Democratic Unity!
          </text>
        </g>
      </svg>
    </SceneStageFrame>
  );
}
