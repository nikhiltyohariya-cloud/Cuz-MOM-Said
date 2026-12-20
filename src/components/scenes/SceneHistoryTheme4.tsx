import type { Hotspot } from "../../types/history";
import { SceneStageFrame } from "../SceneStageFrame";

interface SceneProps {
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  onSelectHotspot: (hs: Hotspot) => void;
}

export function SceneHistoryTheme4({
  sceneKey,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  onSelectHotspot,
}: SceneProps & { sceneKey: "history-vedic" | "history-buddhism" | "history-stupa" | "history-amaravati" }) {
  const hl = activeHotspotId ?? syncedHotspotId;

  if (sceneKey === "history-vedic") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Vedic sacrifices, Upanishads, and Kutagarashala debate diagram">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Vedic Sacrifices, Upanishads &amp; Kutagarashala Debates (c. 600 BCE)
          </text>

          {/* Left: Vedic Altar */}
          <g opacity={hl && hl !== "hs-rigveda-yajna" ? 0.55 : 1}>
            <rect x="65" y="105" width="270" height="340" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="200" y="138" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              Vedic Yajnas
            </text>
            {/* Stepped Brick Fire Altar */}
            <rect x="130" y="295" width="140" height="28" rx="3" fill="#b55239" opacity="0.85" />
            <rect x="150" y="268" width="100" height="27" rx="3" fill="#943d27" />
            <path d="M200 182 C226 214, 224 252, 200 268 C176 252, 174 214, 200 182 Z" fill="#e08b36" className="anim-kiln-glow" />
            <path d="M200 208 C214 226, 212 252, 200 264 C188 252, 186 226, 200 208 Z" fill="#f6d167" />
            <text x="200" y="362" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              Rigveda · Agni, Indra, Soma
            </text>
            <text x="200" y="384" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Rajasuya &amp; Ashvamedha
            </text>
          </g>

          {/* Center: Upanishadic Inquiry */}
          <g opacity={hl && hl !== "hs-upanishad-inquiry" ? 0.55 : 1}>
            <rect x="368" y="105" width="264" height="340" rx="12" fill="#faf6ed" stroke="#c29b48" strokeWidth="2" />
            <text x="500" y="138" textAnchor="middle" fill="#8b6b23" fontSize="15" fontWeight="700">
              Upanishadic Quest
            </text>
            <circle cx="500" cy="240" r="64" fill="#f5efe2" stroke="#c29b48" strokeWidth="2.5" strokeDasharray="8 5" className="anim-route-flow" />
            <text x="500" y="235" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
              64 Sects
            </text>
            <text x="500" y="258" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Atman · Karma · Rebirth
            </text>
            <text x="500" y="362" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              Meaning of Life &amp; Reality
            </text>
            <text x="500" y="384" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Vedic Authority Questioned
            </text>
          </g>

          {/* Right: Kutagarashala Debate Hut */}
          <g opacity={hl && hl !== "hs-kutagarashala" ? 0.55 : 1}>
            <rect x="665" y="105" width="270" height="340" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="800" y="138" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Kutagarashala
            </text>
            {/* Pointed-roof hut */}
            <polygon points="800,175 725,245 875,245" fill="#e9dfc9" stroke="#3d4f5c" strokeWidth="2" />
            <rect x="740" y="245" width="120" height="75" fill="#f5efe2" stroke="#3d4f5c" strokeWidth="2" />
            <circle cx="775" cy="285" r="11" fill="#b55239" />
            <circle cx="825" cy="285" r="11" fill="#3d4f5c" />
            <line x1="788" y1="285" x2="812" y2="285" stroke="#c29b48" strokeWidth="2.5" strokeDasharray="3 3" />
            <text x="800" y="362" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              Pointed-Roof Debate Hut
            </text>
            <text x="800" y="384" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Mahavira · Gautama Buddha
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "history-buddhism") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Jainism Ahimsa, Buddha Middle Path, and Tipitaka Sangha">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            Jaina &amp; Buddhist Traditions · The Sangha &amp; Tipitaka
          </text>

          {/* Jainism */}
          <g opacity={hl && hl !== "hs-jain-ahimsa" ? 0.55 : 1}>
            <rect x="65" y="95" width="270" height="360" rx="12" fill="#faf6ed" stroke="#c29b48" strokeWidth="2" />
            <text x="200" y="132" textAnchor="middle" fill="#8b6b23" fontSize="15" fontWeight="700">
              Jainism (24th: Mahavira)
            </text>
            <circle cx="200" cy="230" r="56" fill="#f5efe2" stroke="#c29b48" strokeWidth="2.5" />
            <text x="200" y="226" textAnchor="middle" fill="#2c221e" fontSize="15" fontWeight="700">
              AHIMSA
            </text>
            <text x="200" y="246" textAnchor="middle" fill="#5a4a42" fontSize="10.5">
              All Elements Have Life
            </text>
            <text x="200" y="330" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              5 Monastic Vows
            </text>
            <text x="200" y="352" textAnchor="middle" fill="#5a4a42" fontSize="11">
              No Killing · No Stealing · Truth
            </text>
            <text x="200" y="372" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Celibacy · Non-Possession
            </text>
          </g>

          {/* Buddha Middle Path */}
          <g opacity={hl && hl !== "hs-buddha-path" ? 0.55 : 1}>
            <rect x="365" y="95" width="270" height="360" rx="12" fill="#faf6ed" stroke="#b55239" strokeWidth="2" />
            <text x="500" y="132" textAnchor="middle" fill="#b55239" fontSize="15" fontWeight="700">
              Buddha's Middle Path
            </text>
            {/* Dharmachakra */}
            <g transform="translate(500, 232)" className="anim-seal-sway">
              <circle r="54" fill="#f9e7e0" stroke="#b55239" strokeWidth="3" />
              <circle r="10" fill="#b55239" />
              {[0, 45, 90, 135].map((deg) => (
                <line key={deg} x1="-54" y1="0" x2="54" y2="0" stroke="#b55239" strokeWidth="2" transform={`rotate(${deg})`} />
              ))}
            </g>
            <text x="500" y="330" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">
              Anicca (Transient) · Anatta
            </text>
            <text x="500" y="352" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Dukkha → Nibbana (Ego Extinguished)
            </text>
          </g>

          {/* Sangha & Tipitaka */}
          <g opacity={hl && hl !== "hs-sangha-therigatha" ? 0.55 : 1}>
            <rect x="665" y="95" width="270" height="360" rx="12" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="2" />
            <text x="800" y="132" textAnchor="middle" fill="#3d4f5c" fontSize="15" fontWeight="700">
              Sangha &amp; Tipitaka
            </text>
            {/* Three Baskets */}
            <rect x="705" y="170" width="190" height="44" rx="6" fill="#ebe2cf" stroke="#3d4f5c" />
            <text x="800" y="197" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="700">Vinaya Pitaka (Rules)</text>
            <rect x="705" y="226" width="190" height="44" rx="6" fill="#ebe2cf" stroke="#3d4f5c" />
            <text x="800" y="253" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="700">Sutta Pitaka (Teachings)</text>
            <rect x="705" y="282" width="190" height="44" rx="6" fill="#ebe2cf" stroke="#3d4f5c" />
            <text x="800" y="309" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="700">Abhidhamma (Philosophy)</text>
            <text x="800" y="366" textAnchor="middle" fill="#2c221e" fontSize="11.5" fontWeight="600">
              1st Bhikkhuni: Mahapajapati Gotami
            </text>
            <text x="800" y="388" textAnchor="middle" fill="#5a4a42" fontSize="11">
              Therigatha (Verses of Nuns)
            </text>
          </g>
        </svg>
      </SceneStageFrame>
    );
  }

  if (sceneKey === "history-stupa") {
    return (
      <SceneStageFrame
        hotspots={hotspots}
        activeHotspotId={activeHotspotId}
        syncedHotspotId={syncedHotspotId}
        onSelectHotspot={onSelectHotspot}
      >
        <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Sanchi Stupa architectural cutaway and aniconic symbols">
          <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
            The Great Stupa at Sanchi · Structural Cutaway
          </text>

          {/* Stupa Silhouette */}
          <g opacity={hl && hl !== "hs-stupa-anda" ? 0.65 : 1}>
            {/* Chhatri */}
            <ellipse cx="500" cy="112" rx="34" ry="7" fill="#c29b48" stroke="#2c221e" strokeWidth="1.5" />
            <ellipse cx="500" cy="126" rx="28" ry="6" fill="#c29b48" stroke="#2c221e" strokeWidth="1.5" />
            <line x1="500" y1="106" x2="500" y2="178" stroke="#2c221e" strokeWidth="4" />
            {/* Harmika */}
            <rect x="462" y="168" width="76" height="32" fill="#e9dfc9" stroke="#2c221e" strokeWidth="2" />
            {/* Anda Dome */}
            <path d="M 300 390 A 200 190 0 0 1 700 390 Z" fill="#dfd2b8" stroke="#2c221e" strokeWidth="2.5" />
            {/* Inner Relic Chamber Cutaway */}
            <rect x="478" y="335" width="44" height="36" rx="4" fill="#b55239" stroke="#faf6ed" strokeWidth="2" />
            <text x="500" y="290" textAnchor="middle" fill="#2c221e" fontSize="16" fontWeight="700">
              ANDA (Mound)
            </text>
            <text x="500" y="357" textAnchor="middle" fill="#faf6ed" fontSize="10" fontWeight="700">
              RELICS
            </text>
          </g>

          {/* Labels */}
          <text x="560" y="118" fill="#8b6b23" fontSize="12" fontWeight="700">← Chhatri (Umbrella)</text>
          <text x="556" y="148" fill="#2c221e" fontSize="12" fontWeight="700">← Yashti (Mast)</text>
          <text x="550" y="188" fill="#3d4f5c" fontSize="12" fontWeight="700">← Harmika (Gods' Abode)</text>

          {/* Vedika & Torana */}
          <g opacity={hl && hl !== "hs-stupa-vedika-torana" ? 0.55 : 1}>
            <rect x="220" y="390" width="560" height="36" fill="#ebe2cf" stroke="#3d4f5c" strokeWidth="2" />
            {/* Left Torana */}
            <rect x="172" y="242" width="12" height="184" fill="#b55239" />
            <rect x="236" y="242" width="12" height="184" fill="#b55239" />
            <rect x="155" y="255" width="110" height="10" rx="3" fill="#c29b48" stroke="#2c221e" />
            <rect x="160" y="278" width="100" height="10" rx="3" fill="#c29b48" stroke="#2c221e" />
            <text x="210" y="454" textAnchor="middle" fill="#b55239" fontSize="12.5" fontWeight="700">
              Torana (Ivory Carvers of Vidisha)
            </text>
          </g>

          {/* Right: Aniconic Symbols */}
          <g opacity={hl && hl !== "hs-stupa-aniconic" ? 0.55 : 1}>
            <rect x="748" y="170" width="212" height="205" rx="10" fill="#faf6ed" stroke="#3d4f5c" strokeWidth="1.8" />
            <text x="854" y="198" textAnchor="middle" fill="#3d4f5c" fontSize="13" fontWeight="700">
              Early Aniconic Symbols
            </text>
            <text x="854" y="232" textAnchor="middle" fill="#2c221e" fontSize="12">• Empty Seat = Meditation</text>
            <text x="854" y="262" textAnchor="middle" fill="#2c221e" fontSize="12">• Wheel = Sarnath Sermon</text>
            <text x="854" y="292" textAnchor="middle" fill="#2c221e" fontSize="12">• Stupa = Mahaparinibbana</text>
            <text x="854" y="322" textAnchor="middle" fill="#b55239" fontSize="11.5" fontWeight="600">• Shalabhanjika (Folk Motif)</text>
          </g>

          <line x1="120" y1="426" x2="880" y2="426" stroke="#2c221e" strokeWidth="2.5" />
          <text x="500" y="455" textAnchor="middle" fill="#5a4a42" fontSize="12" fontWeight="600">
            Pradakshinapatha (Circumambulatory Path) enclosed by Stone Vedika
          </text>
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
      <svg viewBox="0 0 1000 540" className="h-full w-full select-none" role="img" aria-label="Amaravati dispersal versus Sanchi preservation comparison">
        <text x="500" y="42" textAnchor="middle" fill="#2c221e" fontSize="18" fontWeight="700">
          Why Amaravati Perished While Sanchi Survived (1796–1914)
        </text>

        {/* Left: Amaravati */}
        <g opacity={hl && hl !== "hs-amaravati-loot" ? 0.55 : 1}>
          <rect x="70" y="95" width="390" height="365" rx="12" fill="#f9e7e0" stroke="#b55239" strokeWidth="2" />
          <text x="265" y="135" textAnchor="middle" fill="#943d27" fontSize="16" fontWeight="700">
            Amaravati (Guntur, AP) — Dismantled
          </text>
          <rect x="115" y="168" width="120" height="44" rx="6" fill="#faf6ed" stroke="#b55239" />
          <text x="175" y="195" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">1796 Discovery</text>
          <line x1="235" y1="190" x2="310" y2="190" stroke="#b55239" strokeWidth="2.5" strokeDasharray="6 4" className="anim-route-flow" />
          <rect x="310" y="168" width="120" height="44" rx="6" fill="#faf6ed" stroke="#b55239" />
          <text x="370" y="195" textAnchor="middle" fill="#2c221e" fontSize="12" fontWeight="600">Madras / London</text>

          <text x="265" y="275" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
            • Found before ASI preservation rules existed
          </text>
          <text x="265" y="305" textAnchor="middle" fill="#2c221e" fontSize="13">
            • Slabs carried away by Walter Elliot &amp; others
          </text>
          <text x="265" y="335" textAnchor="middle" fill="#943d27" fontSize="13" fontWeight="700">
            Result: Mahachaitya reduced to ruins
          </text>
        </g>

        {/* Right: Sanchi */}
        <g opacity={hl && hl !== "hs-sanchi-bhopal" ? 0.55 : 1}>
          <rect x="540" y="95" width="390" height="365" rx="12" fill="#e6efe8" stroke="#2e6f40" strokeWidth="2" />
          <text x="735" y="135" textAnchor="middle" fill="#2e6f40" fontSize="16" fontWeight="700">
            Sanchi (Bhopal, MP) — Saved In Situ
          </text>
          <path d="M 655 245 A 80 70 0 0 1 815 245 Z" fill="#c29b48" stroke="#2c221e" strokeWidth="2" />
          <text x="735" y="275" textAnchor="middle" fill="#2c221e" fontSize="13" fontWeight="600">
            • Shahjehan &amp; Sultan Jehan Begum funded upkeep
          </text>
          <text x="735" y="305" textAnchor="middle" fill="#2c221e" fontSize="13">
            • French &amp; British given plaster-cast copies
          </text>
          <text x="735" y="335" textAnchor="middle" fill="#2e6f40" fontSize="13" fontWeight="700">
            Result: Originals preserved in situ!
          </text>
        </g>
      </svg>
    </SceneStageFrame>
  );
}
