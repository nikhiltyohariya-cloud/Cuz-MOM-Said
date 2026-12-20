import React from "react";
import type { PictureVisualId } from "../../data/boardLab/pictureQuestionsData";

export const IndiaBoardMapSvg: React.FC<{ showHistoricalNw?: boolean }> = ({
  showHistoricalNw = true,
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-full w-full select-none"
    >
      <defs>
        <pattern id="indiaGrid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path
            d="M 10 0 L 0 0 0 10"
            fill="none"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="0.35"
            vectorEffect="non-scaling-stroke"
          />
        </pattern>
      </defs>

      <rect x="0" y="0" width="100" height="100" fill="#0B0E16" />
      <rect x="0" y="0" width="100" height="100" fill="url(#indiaGrid)" />

      {/* Bay of Bengal & Arabian Sea labels */}
      <text x="14" y="72" fill="rgba(56,189,248,0.28)" fontSize="2.7" fontFamily="monospace">
        ARABIAN SEA
      </text>
      <text x="64" y="72" fill="rgba(56,189,248,0.28)" fontSize="2.7" fontFamily="monospace">
        BAY OF BENGAL
      </text>
      <text x="34" y="96" fill="rgba(56,189,248,0.24)" fontSize="2.5" fontFamily="monospace">
        INDIAN OCEAN
      </text>

      {/* Tropic of Cancer reference line */}
      <line
        x1="6"
        y1="46.5"
        x2="94"
        y2="46.5"
        stroke="rgba(212,175,55,0.2)"
        strokeWidth="0.8"
        strokeDasharray="1.8 1.6"
        vectorEffect="non-scaling-stroke"
      />
      <text x="64" y="45" fill="rgba(212,175,55,0.45)" fontSize="2.1" fontFamily="monospace">
        23.5°N Tropic of Cancer
      </text>

      {/* Historical Indus-Oxus basin extension (Harappan & Mauryan NW corridor) */}
      {showHistoricalNw && (
        <path
          d="M 30 18 L 21 9 L 15 11 L 17 22 L 13 39 L 12 43 L 22 44 L 26 39 L 25 35 L 28 29 L 30 24 Z"
          fill="#131926"
          stroke="rgba(212,175,55,0.38)"
          strokeWidth="1"
          strokeDasharray="2 1.5"
          vectorEffect="non-scaling-stroke"
        />
      )}

      {/* Mainland India outline calibrated to boardMapsData (0..100) */}
      <path
        d="M 33 11
           L 39 9 L 44 12 L 45 18 L 41 22 L 45 27
           L 50 30 L 57 32 L 64 33 L 68 33 L 71 31
           L 77 29 L 83 28 L 88 30 L 89 35 L 85 38
           L 82 43 L 79 44 L 76 38 L 72 38 L 69 44
           L 69 49 L 65 53 L 61 59 L 56 64 L 51 71
           L 49 78 L 47 85 L 44 89 L 42 91 L 39 87
           L 37 80 L 34 72 L 32 64 L 30 57 L 30 51
           L 27 49 L 25 51 L 20 50 L 19 46 L 23 44
           L 26 40 L 25 35 L 28 30 L 30 24 L 30 17 Z"
        fill="#161B26"
        stroke="rgba(244,245,247,0.52)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />

      {/* Sri Lanka & Andaman-Nicobar Island Chain */}
      <path
        d="M 48 89 C 51 89, 52 93, 50 96 C 48 96, 47 93, 48 89 Z"
        fill="#161B26"
        stroke="rgba(244,245,247,0.38)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 76 69 L 76.8 73 M 77.2 76 L 78 81 M 78.6 84 L 79.4 87"
        stroke="rgba(244,245,247,0.45)"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Major River Systems (Indus, Ganga-Yamuna, Narmada, Mahanadi, Godavari, Krishna, Kaveri) */}
      <g
        fill="none"
        stroke="rgba(56,189,248,0.28)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      >
        {/* Indus */}
        <path d="M 35 16 Q 27 24, 21 35 Q 19 40, 17 43" />
        {/* Ganga & Yamuna */}
        <path d="M 42 26 Q 49 34, 58 38 Q 64 42, 68 48" />
        <path d="M 38 29 Q 44 36, 49 38" />
        {/* Brahmaputra */}
        <path d="M 86 31 Q 78 34, 71 36 L 68 44" />
        {/* Narmada */}
        <path d="M 48 48 Q 38 49, 29 51" />
        {/* Mahanadi */}
        <path d="M 55 49 Q 60 52, 64 54" />
        {/* Godavari & Krishna */}
        <path d="M 33 58 Q 44 60, 56 64" />
        <path d="M 34 65 Q 43 68, 52 70" />
        {/* Kaveri */}
        <path d="M 38 78 Q 43 81, 48 82" />
      </g>
    </svg>
  );
};

export const WorldBoardMapSvg: React.FC = () => {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-full w-full select-none"
    >
      <defs>
        <pattern id="worldGrid" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
          <path
            d="M 12.5 0 L 0 0 0 12.5"
            fill="none"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="0.35"
            vectorEffect="non-scaling-stroke"
          />
        </pattern>
      </defs>

      <rect x="0" y="0" width="100" height="100" fill="#0B0E16" />
      <rect x="0" y="0" width="100" height="100" fill="url(#worldGrid)" />

      {/* Equator & Tropics */}
      <line
        x1="0"
        y1="54"
        x2="100"
        y2="54"
        stroke="rgba(56,189,248,0.22)"
        strokeWidth="0.9"
        strokeDasharray="2 1.5"
        vectorEffect="non-scaling-stroke"
      />
      <text x="2" y="52.5" fill="rgba(56,189,248,0.45)" fontSize="2.3" fontFamily="monospace">
        0° EQUATOR
      </text>

      {/* Continents calibrated to boardMapsData (0..100) */}
      <g
        fill="#161B26"
        stroke="rgba(244,245,247,0.44)"
        strokeWidth="1.15"
        vectorEffect="non-scaling-stroke"
      >
        {/* North America */}
        <path d="M 9 18 L 22 14 L 34 19 L 33 29 L 31 35 L 25 43 L 26 50 L 23 51 L 19 42 L 15 35 L 13 28 L 9 23 Z" />
        {/* South America */}
        <path d="M 26 52 L 35 55 L 41 64 L 37 77 L 31 87 L 28 84 L 28 70 L 26 59 Z" />
        {/* Greenland */}
        <path d="M 35 8 L 43 8 L 41 16 L 36 16 Z" />
        {/* Europe */}
        <path d="M 45 20 L 53 16 L 59 19 L 58 29 L 53 34 L 46 34 L 45 28 Z" />
        {/* Africa */}
        <path d="M 45 38 L 57 38 L 62 47 L 58 63 L 55 76 L 50 75 L 49 62 L 43 51 L 43 42 Z" />
        {/* Asia */}
        <path d="M 58 17 L 78 15 L 91 22 L 88 33 L 84 42 L 77 45 L 73 53 L 69 47 L 64 47 L 59 40 L 58 29 Z" />
        {/* SE Asia / Indonesia */}
        <path d="M 76 52 L 82 54 L 84 57 L 77 56 Z" />
        {/* Australia */}
        <path d="M 78 67 L 89 65 L 93 74 L 89 82 L 81 80 L 78 74 Z" />
      </g>

      {/* Stylized Trans-Continental Railways */}
      <g
        fill="none"
        stroke="rgba(212,175,55,0.45)"
        strokeWidth="1.2"
        strokeDasharray="2 1.2"
        vectorEffect="non-scaling-stroke"
      >
        {/* Trans-Canadian Railway */}
        <path d="M 15 28 Q 23 31, 31 31" />
        {/* Trans-Siberian Railway */}
        <path d="M 56 21 Q 71 26, 86 32" />
        {/* Australian Trans-Continental */}
        <path d="M 80 74 Q 86 76, 91 75" />
      </g>

      {/* Ocean Labels */}
      <text x="36" y="47" fill="rgba(56,189,248,0.26)" fontSize="2.5" fontFamily="monospace">
        ATLANTIC
      </text>
      <text x="64" y="61" fill="rgba(56,189,248,0.26)" fontSize="2.5" fontFamily="monospace">
        INDIAN OCEAN
      </text>
      <text x="4" y="65" fill="rgba(56,189,248,0.26)" fontSize="2.5" fontFamily="monospace">
        PACIFIC
      </text>
    </svg>
  );
};

export const PicturePlateSvg: React.FC<{ visualId: PictureVisualId }> = ({ visualId }) => {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0E16]">
      <svg viewBox="0 0 600 340" className="h-auto w-full select-none" role="img" aria-label={visualId}>
        <rect x="0" y="0" width="600" height="340" fill="#0B0E16" />
        <g opacity="0.08" stroke="#F4F5F7" strokeWidth="0.6">
          {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="340" />
          ))}
          {[60, 120, 180, 240, 300].map((y) => (
            <line key={y} x1="0" y1={y} x2="600" y2={y} />
          ))}
        </g>

        {visualId === "hist-priest-king" && (
          <g>
            {/* Left: Bearded Priest-King Bust */}
            <g transform="translate(80, 35)">
              <rect x="0" y="0" width="190" height="270" rx="14" fill="#131724" stroke="#D4AF37" strokeOpacity="0.35" />
              {/* Bust Torso & Trefoil Robe */}
              <path d="M 45 245 Q 45 160, 95 155 Q 145 160, 145 245 Z" fill="#1D2333" stroke="#D4AF37" strokeWidth="2" />
              <path d="M 46 188 Q 95 228, 144 176" fill="none" stroke="#D4AF37" strokeWidth="2" />
              {/* Trefoil Motifs */}
              {[
                [76, 208],
                [108, 224],
                [122, 198],
              ].map(([cx, cy], idx) => (
                <g key={idx} transform={`translate(${cx},${cy})`} fill="none" stroke="#F472B6" strokeWidth="1.5">
                  <circle cx="0" cy="-4" r="4" />
                  <circle cx="-4" cy="3" r="4" />
                  <circle cx="4" cy="3" r="4" />
                </g>
              ))}
              {/* Head, Fillet Diadem & Beard */}
              <ellipse cx="95" cy="96" rx="33" ry="42" fill="#23293B" stroke="#F4F5F7" strokeWidth="1.8" />
              <rect x="61" y="72" width="68" height="10" rx="4" fill="#D4AF37" />
              <circle cx="95" cy="77" r="6" fill="#0B0E16" stroke="#D4AF37" strokeWidth="1.6" />
              <path d="M 74 97 Q 81 94, 88 97 M 102 97 Q 109 94, 116 97" stroke="#F4F5F7" strokeWidth="1.8" fill="none" />
              <path d="M 65 110 Q 95 152, 125 110" fill="#191D2A" stroke="#9BA1B0" strokeWidth="1.5" />
              <text x="95" y="259" textAnchor="middle" fill="#D4AF37" fontSize="11" fontFamily="monospace">
                STEATITE BUST (17.5 cm)
              </text>
            </g>

            {/* Right: Harappan Steatite Unicorn Seal */}
            <g transform="translate(320, 50)">
              <rect x="0" y="0" width="210" height="240" rx="14" fill="#131724" stroke="#38BDF8" strokeOpacity="0.35" />
              <rect x="38" y="32" width="134" height="134" rx="8" fill="#1E2434" stroke="#D4AF37" strokeWidth="2" />
              {/* Undeciphered Pictographic Script Row */}
              <g stroke="#D4AF37" strokeWidth="2" fill="none">
                <path d="M 54 55 L 62 46 L 70 55 M 62 46 L 62 63" />
                <ellipse cx="86" cy="54" rx="7" ry="5" />
                <path d="M 103 46 L 103 63 M 108 46 L 108 63" />
                <path d="M 122 47 C 132 47, 132 62, 122 62 L 136 62" />
                <circle cx="151" cy="54" r="6" />
              </g>
              {/* Stylized Unicorn & Stand */}
              <path
                d="M 78 135 L 78 112 L 118 110 L 128 90 L 144 74 M 126 98 L 136 104 M 84 114 L 84 143 M 114 112 L 114 143"
                fill="none"
                stroke="#F4F5F7"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path d="M 140 124 L 140 144 M 133 122 Q 140 116, 147 122 Z" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
              <text x="105" y="196" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">
                UNDECIPHERED HARAPPAN SEAL
              </text>
              <text x="105" y="216" textAnchor="middle" fill="#9BA1B0" fontSize="10">
                Mohenjodaro Citadel Sector
              </text>
            </g>
          </g>
        )}

        {visualId === "hist-sanchi-torana" && (
          <g>
            {/* Torana Gateway & Anda Stupa Dome */}
            <rect x="65" y="275" width="470" height="22" rx="4" fill="#1C2232" stroke="#9BA1B0" />
            {/* Hemispherical Anda */}
            <path d="M 165 275 A 135 135 0 0 1 435 275 Z" fill="#171C2A" stroke="#D4AF37" strokeWidth="2.5" />
            {/* Harmika Square Railing */}
            <rect x="272" y="114" width="56" height="26" fill="#1E2435" stroke="#38BDF8" strokeWidth="2" />
            <line x1="286" y1="114" x2="286" y2="140" stroke="#38BDF8" />
            <line x1="300" y1="114" x2="300" y2="140" stroke="#38BDF8" />
            <line x1="314" y1="114" x2="314" y2="140" stroke="#38BDF8" />
            {/* Yashti & Triple Chhatri */}
            <line x1="300" y1="60" x2="300" y2="114" stroke="#D4AF37" strokeWidth="2.5" />
            <path d="M 272 68 Q 300 56, 328 68" fill="none" stroke="#D4AF37" strokeWidth="2.5" />
            <path d="M 280 80 Q 300 70, 320 80" fill="none" stroke="#D4AF37" strokeWidth="2" />
            <path d="M 286 92 Q 300 84, 314 92" fill="none" stroke="#D4AF37" strokeWidth="1.8" />
            {/* Foreground Torana Architraves */}
            <line x1="122" y1="130" x2="122" y2="275" stroke="#F472B6" strokeWidth="4" />
            <line x1="176" y1="130" x2="176" y2="275" stroke="#F472B6" strokeWidth="4" />
            {[140, 162, 184].map((y) => (
              <rect key={y} x="106" y={y} width="86" height="9" rx="3" fill="#252C40" stroke="#F472B6" strokeWidth="1.5" />
            ))}
            {/* Labels */}
            <g fontSize="11" fontFamily="monospace" fill="#F4F5F7">
              <text x="345" y="75" fill="#D4AF37">CHHATRI &amp; YASHTI</text>
              <text x="345" y="128" fill="#38BDF8">HARMIKA (Abode of Gods)</text>
              <text x="300" y="218" textAnchor="middle" fill="#D4AF37">ANDA (Hemispherical Dome)</text>
              <text x="58" y="118" fill="#F472B6">TORANA GATE</text>
              <text x="300" y="318" textAnchor="middle" fill="#9BA1B0">VEDIKA &amp; PRADAKSHINA PATHA (SANCHI)</text>
            </g>
          </g>
        )}

        {visualId === "hist-sarnath-lion" && (
          <g>
            {/* Inverted Bell Lotus Base */}
            <path d="M 230 280 Q 250 232, 300 232 Q 350 232, 370 280 Z" fill="#1C2232" stroke="#D4AF37" strokeWidth="2" />
            {/* Circular Abacus Drum */}
            <rect x="220" y="185" width="160" height="47" rx="6" fill="#23293C" stroke="#D4AF37" strokeWidth="2" />
            {/* Dharma Chakra in Center of Abacus */}
            <circle cx="300" cy="208" r="16" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
            <circle cx="300" cy="208" r="3" fill="#38BDF8" />
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <line
                key={deg}
                x1="300"
                y1="192"
                x2="300"
                y2="224"
                stroke="#38BDF8"
                strokeWidth="1"
                transform={`rotate(${deg} 300 208)`}
              />
            ))}
            {/* Silhouetted Lions (Back-to-Back Crown) */}
            <path
              d="M 238 185 L 236 115 Q 245 78, 272 78 L 288 94 L 312 94 L 328 78 Q 355 78, 364 115 L 362 185 Z"
              fill="#D4AF37"
              fillOpacity="0.18"
              stroke="#D4AF37"
              strokeWidth="2.5"
            />
            <path d="M 278 185 L 282 105 Q 300 60, 318 105 L 322 185" fill="#1A202E" stroke="#D4AF37" strokeWidth="2" />
            {/* Labels */}
            <text x="200" y="206" textAnchor="end" fill="#F4F5F7" fontSize="11" fontFamily="monospace">
              BULL · HORSE
            </text>
            <text x="400" y="206" fill="#F4F5F7" fontSize="11" fontFamily="monospace">
              ELEPHANT · LION
            </text>
            <text x="300" y="314" textAnchor="middle" fill="#D4AF37" fontSize="12" fontFamily="monospace">
              CHUNAR SANDSTONE CAPITAL · SARNATH
            </text>
          </g>
        )}

        {visualId === "hist-hampi-lotus" && (
          <g>
            {/* Base Plinth */}
            <rect x="90" y="258" width="420" height="22" fill="#1A202E" stroke="#9BA1B0" />
            {/* Lower Pavilion with Cusped Sultanate Arches */}
            <rect x="125" y="182" width="350" height="76" fill="#151A28" stroke="#D4AF37" strokeWidth="2" />
            {[155, 225, 295, 365].map((x) => (
              <path
                key={x}
                d={`M ${x} 258 L ${x} 214 Q ${x + 15} 194, ${x + 30} 190 Q ${x + 45} 194, ${x + 60} 214 L ${x + 60} 258 Z`}
                fill="#0B0E16"
                stroke="#38BDF8"
                strokeWidth="2"
              />
            ))}
            {/* Upper Storey & Nine Stepped Pyramidal Shikharas */}
            <rect x="165" y="122" width="270" height="60" fill="#1C2233" stroke="#D4AF37" strokeWidth="1.8" />
            {[190, 265, 340].map((x) => (
              <g key={x}>
                <polygon points={`${x},122 ${x + 35},76 ${x + 70},122`} fill="#242B40" stroke="#D4AF37" strokeWidth="1.8" />
                <line x1={x + 10} y1="108" x2={x + 60} y2="108" stroke="#D4AF37" strokeWidth="1" />
                <line x1={x + 18} y1="95" x2={x + 52} y2="95" stroke="#D4AF37" strokeWidth="1" />
              </g>
            ))}
            <text x="300" y="314" textAnchor="middle" fill="#D4AF37" fontSize="12" fontFamily="monospace">
              LOTUS MAHAL · INDO-ISLAMIC FUSION (ROYAL CENTRE, HAMPI)
            </text>
          </g>
        )}

        {visualId === "hist-dandi-march" && (
          <g>
            {/* Route Line Sabarmati -> Dandi */}
            <path d="M 65 245 Q 155 190, 250 225 T 355 240" fill="none" stroke="#D4AF37" strokeWidth="3" strokeDasharray="6 4" />
            <circle cx="65" cy="245" r="9" fill="#38BDF8" />
            <text x="65" y="270" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">SABARMATI (12 MAR)</text>
            <circle cx="355" cy="240" r="9" fill="#10B981" />
            <text x="355" y="266" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace">DANDI COAST (6 APR 1930)</text>
            <text x="210" y="182" textAnchor="middle" fill="#F4F5F7" fontSize="12" fontFamily="monospace">240 MILES · 24 DAYS</text>
            {/* Right: Charkha Emblem */}
            <g transform="translate(475, 145)">
              <circle cx="0" cy="0" r="64" fill="#141926" stroke="#D4AF37" strokeWidth="2.5" />
              {[0, 45, 90, 135].map((deg) => (
                <line
                  key={deg}
                  x1="-58"
                  y1="0"
                  x2="58"
                  y2="0"
                  stroke="#D4AF37"
                  strokeWidth="1.6"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="10" fill="#D4AF37" />
              <text x="0" y="92" textAnchor="middle" fill="#D4AF37" fontSize="11" fontFamily="monospace">
                SWADESHI CHARKHA
              </text>
            </g>
          </g>
        )}

        {visualId === "hist-constituent-assembly" && (
          <g>
            {/* Semicircular Assembly Chamber Floor */}
            <path d="M 105 260 A 195 160 0 0 1 495 260" fill="none" stroke="#D4AF37" strokeWidth="3" />
            <path d="M 145 260 A 155 125 0 0 1 455 260" fill="none" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 185 260 A 115 90 0 0 1 415 260" fill="none" stroke="#10B981" strokeWidth="2" />
            {/* Podium */}
            <rect x="235" y="238" width="130" height="36" rx="6" fill="#1C2233" stroke="#D4AF37" strokeWidth="2" />
            <text x="300" y="260" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontFamily="monospace">
              DR. RAJENDRA PRASAD (CHAIR)
            </text>
            {/* Timeline Key Cards */}
            <g fontSize="11" fontFamily="monospace">
              <rect x="75" y="34" width="136" height="44" rx="6" fill="#151B28" stroke="#D4AF37" />
              <text x="143" y="53" textAnchor="middle" fill="#D4AF37">13 DEC 1946</text>
              <text x="143" y="69" textAnchor="middle" fill="#F4F5F7">Objectives Resolution</text>

              <rect x="232" y="34" width="136" height="44" rx="6" fill="#151B28" stroke="#38BDF8" />
              <text x="300" y="53" textAnchor="middle" fill="#38BDF8">29 AUG 1947</text>
              <text x="300" y="69" textAnchor="middle" fill="#F4F5F7">Drafting Committee</text>

              <rect x="389" y="34" width="136" height="44" rx="6" fill="#151B28" stroke="#10B981" />
              <text x="457" y="53" textAnchor="middle" fill="#10B981">26 NOV 1949</text>
              <text x="457" y="69" textAnchor="middle" fill="#F4F5F7">Constitution Adopted</text>
            </g>
          </g>
        )}

        {visualId === "pol-berlin-wall" && (
          <g>
            {/* Left Side East Berlin / Right Side West Berlin */}
            <rect x="45" y="55" width="210" height="215" rx="8" fill="#161923" stroke="#818CF8" strokeOpacity="0.4" />
            <rect x="345" y="55" width="210" height="215" rx="8" fill="#131B26" stroke="#10B981" strokeOpacity="0.4" />
            <text x="150" y="88" textAnchor="middle" fill="#818CF8" fontSize="13" fontFamily="monospace">WARSAW BLOC (EAST)</text>
            <text x="450" y="88" textAnchor="middle" fill="#10B981" fontSize="13" fontFamily="monospace">WESTERN BLOC (WEST)</text>
            {/* Breached Concrete Wall */}
            <rect x="268" y="62" width="64" height="58" fill="#2B3040" stroke="#9BA1B0" />
            <rect x="268" y="206" width="64" height="64" fill="#2B3040" stroke="#9BA1B0" />
            <polygon points="262,120 338,120 318,206 282,206" fill="#D4AF37" fillOpacity="0.16" stroke="#D4AF37" strokeDasharray="4 3" />
            <text x="300" y="168" textAnchor="middle" fill="#D4AF37" fontSize="14" fontWeight="bold" fontFamily="monospace">
              9 NOV 1989
            </text>
            <text x="300" y="304" textAnchor="middle" fill="#F4F5F7" fontSize="12" fontFamily="monospace">
              1961–1989 · END OF COLD WAR BIPOLARITY
            </text>
          </g>
        )}

        {visualId === "pol-asean-emblem" && (
          <g>
            {/* Outer Blue & Red Disc */}
            <circle cx="300" cy="155" r="102" fill="#1E3A8A" stroke="#F4F5F7" strokeWidth="5" />
            <circle cx="300" cy="155" r="80" fill="#B91C1C" stroke="#F4F5F7" strokeWidth="3" />
            {/* 10 Gold Paddy Stalks */}
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M ${296 + i * 3} 214 Q ${298 + i * 6} 155, ${295 + i * 8} 102`}
                fill="none"
                stroke="#FACC15"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            ))}
            <rect x="275" y="172" width="50" height="7" rx="3" fill="#FACC15" />
            <text x="300" y="298" textAnchor="middle" fill="#D4AF37" fontSize="12" fontFamily="monospace">
              10 STALKS OF PADDY · BANGKOK DECLARATION (1967)
            </text>
          </g>
        )}

        {visualId === "pol-un-veto-cartoon" && (
          <g>
            {/* Balance Beam */}
            <polygon points="300,250 282,285 318,285" fill="#D4AF37" />
            <line x1="115" y1="215" x2="485" y2="120" stroke="#F4F5F7" strokeWidth="4" />
            {/* Heavy Left Pan: 5 P5 Veto Weights */}
            <rect x="75" y="218" width="125" height="44" rx="6" fill="#7F1D1D" stroke="#F87171" strokeWidth="2" />
            <text x="137" y="244" textAnchor="middle" fill="#FCA5A5" fontSize="12" fontFamily="monospace">
              P5 VETO POWER (5)
            </text>
            {/* Light Right Pan: 188 General Assembly States */}
            <rect x="415" y="124" width="125" height="44" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <text x="477" y="150" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="monospace">
              UNGA VOTES (193)
            </text>
            <text x="300" y="315" textAnchor="middle" fill="#D4AF37" fontSize="12" fontFamily="monospace">
              ASYMMETRIC VETO ARCHITECTURE · UNSC REFORM DEBATE
            </text>
          </g>
        )}

        {visualId === "pol-states-reorg" && (
          <g>
            <rect x="55" y="45" width="225" height="225" rx="12" fill="#141926" stroke="#818CF8" strokeOpacity="0.4" />
            <text x="167" y="82" textAnchor="middle" fill="#818CF8" fontSize="12" fontFamily="monospace">1947–1952 CHALLENGE</text>
            <text x="167" y="114" textAnchor="middle" fill="#F4F5F7" fontSize="14" fontWeight="bold">565 Princely States</text>
            <text x="167" y="142" textAnchor="middle" fill="#9BA1B0" fontSize="12">Hyderabad · Junagadh</text>
            <text x="167" y="164" textAnchor="middle" fill="#9BA1B0" fontSize="12">Manipur · Kashmir</text>
            <text x="167" y="206" textAnchor="middle" fill="#D4AF37" fontSize="12" fontFamily="monospace">Dec 1952: Andhra Created</text>

            <path d="M 290 158 L 320 158" stroke="#D4AF37" strokeWidth="3" />
            <polygon points="320,152 332,158 320,164" fill="#D4AF37" />

            <rect x="335" y="45" width="215" height="225" rx="12" fill="#131E24" stroke="#10B981" strokeOpacity="0.45" />
            <text x="442" y="82" textAnchor="middle" fill="#10B981" fontSize="12" fontFamily="monospace">STATES REORG ACT 1956</text>
            <text x="442" y="132" textAnchor="middle" fill="#F4F5F7" fontSize="22" fontWeight="bold">14 States</text>
            <text x="442" y="166" textAnchor="middle" fill="#38BDF8" fontSize="18" fontWeight="bold">6 Union Territories</text>
            <text x="442" y="212" textAnchor="middle" fill="#9BA1B0" fontSize="11">Fazl Ali Commission (1953)</text>
          </g>
        )}

        {visualId === "pol-emergency-censorship" && (
          <g>
            {/* Newspaper Broadsheet with Blank Censored Editorial */}
            <rect x="135" y="34" width="330" height="252" rx="8" fill="#181D2B" stroke="#F4F5F7" strokeWidth="2" />
            <line x1="155" y1="68" x2="445" y2="68" stroke="#D4AF37" strokeWidth="3" />
            <text x="300" y="58" textAnchor="middle" fill="#F4F5F7" fontSize="15" fontWeight="bold" fontFamily="serif">
              THE DAILY CHRONICLE · JUNE 1975
            </text>
            {/* Blanked Editorial Box */}
            <rect x="160" y="88" width="150" height="170" fill="#0B0E16" stroke="#F87171" strokeDasharray="5 4" strokeWidth="2" />
            <text x="235" y="166" textAnchor="middle" fill="#F87171" fontSize="12" fontFamily="monospace">[ CENSORED ]</text>
            <text x="235" y="186" textAnchor="middle" fill="#9BA1B0" fontSize="10">Blank Protest Space</text>
            {/* Right Column: Article 352 Padlock */}
            <rect x="330" y="88" width="110" height="170" fill="#1E2436" />
            <rect x="362" y="152" width="46" height="38" rx="4" fill="#D4AF37" />
            <path d="M 372 152 V 136 A 13 13 0 0 1 398 136 V 152" fill="none" stroke="#D4AF37" strokeWidth="4" />
            <text x="385" y="216" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontFamily="monospace">ART. 352</text>
            <text x="300" y="314" textAnchor="middle" fill="#9BA1B0" fontSize="11" fontFamily="monospace">
              PRESS PRE-CENSORSHIP · 1975–77 EMERGENCY
            </text>
          </g>
        )}

        {visualId === "pol-globalization-cartoon" && (
          <g>
            {/* Venn / Merge of Global Flow + Local Heritage */}
            <circle cx="235" cy="155" r="90" fill="#38BDF8" fillOpacity="0.14" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="365" cy="155" r="90" fill="#D4AF37" fillOpacity="0.14" stroke="#D4AF37" strokeWidth="2" />
            <text x="195" y="138" textAnchor="middle" fill="#38BDF8" fontSize="13" fontWeight="bold">GLOBAL FLOWS</text>
            <text x="195" y="158" textAnchor="middle" fill="#9BA1B0" fontSize="11">Denim · Burgers · English</text>
            <text x="405" y="138" textAnchor="middle" fill="#D4AF37" fontSize="13" fontWeight="bold">LOCAL ROOTS</text>
            <text x="405" y="158" textAnchor="middle" fill="#9BA1B0" fontSize="11">Khadi Kurta · Spices</text>
            <text x="300" y="152" textAnchor="middle" fill="#10B981" fontSize="13" fontWeight="bold">HYBRID</text>
            <text x="300" y="170" textAnchor="middle" fill="#F4F5F7" fontSize="11">Kurta-Jeans</text>
            <text x="300" y="186" textAnchor="middle" fill="#F4F5F7" fontSize="11">Paneer Burger</text>
            <text x="300" y="294" textAnchor="middle" fill="#10B981" fontSize="12" fontFamily="monospace">
              CULTURAL HETEROGENISATION (NCERT WORLD POLITICS)
            </text>
          </g>
        )}

        {visualId === "geo-age-pyramids" && (
          <g>
            {/* Pyramid A: Expanding (Nigeria Triangle) */}
            <g transform="translate(50, 50)">
              <polygon points="75,20 15,210 135,210" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="75" y1="20" x2="75" y2="210" stroke="#F4F5F7" strokeOpacity="0.3" />
              <text x="75" y="238" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="monospace">A · EXPANDING</text>
            </g>
            {/* Pyramid B: Constant (Australia Bell) */}
            <g transform="translate(225, 50)">
              <path d="M 75 20 Q 112 75, 114 210 L 36 210 Q 38 75, 75 20 Z" fill="#10B981" fillOpacity="0.22" stroke="#10B981" strokeWidth="2.5" />
              <line x1="75" y1="20" x2="75" y2="210" stroke="#F4F5F7" strokeOpacity="0.3" />
              <text x="75" y="238" textAnchor="middle" fill="#10B981" fontSize="12" fontFamily="monospace">B · CONSTANT</text>
            </g>
            {/* Pyramid C: Declining (Japan Urn) */}
            <g transform="translate(400, 50)">
              <path d="M 55 210 L 42 125 Q 42 52, 75 25 Q 108 52, 108 125 L 95 210 Z" fill="#F472B6" fillOpacity="0.22" stroke="#F472B6" strokeWidth="2.5" />
              <line x1="75" y1="25" x2="75" y2="210" stroke="#F4F5F7" strokeOpacity="0.3" />
              <text x="75" y="238" textAnchor="middle" fill="#F472B6" fontSize="12" fontFamily="monospace">C · DECLINING</text>
            </g>
            <text x="300" y="316" textAnchor="middle" fill="#9BA1B0" fontSize="11" fontFamily="monospace">
              AGE-SEX POPULATION PYRAMID TYPOLOGIES (NCERT GEOGRAPHY)
            </text>
          </g>
        )}

        {visualId === "geo-demographic-transition" && (
          <g>
            <line x1="70" y1="45" x2="70" y2="265" stroke="#9BA1B0" strokeWidth="2" />
            <line x1="70" y1="265" x2="545" y2="265" stroke="#9BA1B0" strokeWidth="2" />
            <line x1="225" y1="45" x2="225" y2="265" stroke="#F4F5F7" strokeOpacity="0.2" strokeDasharray="4 4" />
            <line x1="395" y1="45" x2="395" y2="265" stroke="#F4F5F7" strokeOpacity="0.2" strokeDasharray="4 4" />
            {/* CBR Curve */}
            <path d="M 80 82 Q 220 82, 310 118 T 530 218" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
            {/* CDR Curve */}
            <path d="M 80 96 Q 210 100, 290 198 T 530 222" fill="none" stroke="#F472B6" strokeWidth="3.5" />
            <text x="148" y="290" textAnchor="middle" fill="#9BA1B0" fontSize="11" fontFamily="monospace">STAGE I (High Fluc.)</text>
            <text x="310" y="290" textAnchor="middle" fill="#D4AF37" fontSize="11" fontFamily="monospace">STAGE II (Rapid Gap)</text>
            <text x="470" y="290" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace">STAGE III (Stable Low)</text>
            <text x="310" y="156" textAnchor="middle" fill="#D4AF37" fontSize="11" fontFamily="monospace">NATURAL SURGE</text>
            <text x="480" y="64" fill="#38BDF8" fontSize="11" fontFamily="monospace">— Birth Rate (CBR)</text>
            <text x="480" y="82" fill="#F472B6" fontSize="11" fontFamily="monospace">— Death Rate (CDR)</text>
          </g>
        )}

        {visualId === "geo-settlement-patterns" && (
          <g>
            {/* 4 Quad Boxes */}
            <rect x="40" y="34" width="245" height="125" rx="8" fill="#141926" stroke="#38BDF8" strokeOpacity="0.4" />
            <line x1="65" y1="96" x2="260" y2="96" stroke="#38BDF8" strokeWidth="3" />
            {[80, 110, 140, 170, 200, 230].map((x) => (
              <g key={x}>
                <rect x={x} y="70" width="14" height="14" fill="#D4AF37" />
                <rect x={x + 5} y="108" width="14" height="14" fill="#D4AF37" />
              </g>
            ))}
            <text x="162" y="148" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">LINEAR (River / Highway)</text>

            <rect x="315" y="34" width="245" height="125" rx="8" fill="#141926" stroke="#10B981" strokeOpacity="0.4" />
            <rect x="370" y="55" width="135" height="65" fill="none" stroke="#9BA1B0" strokeDasharray="3 3" />
            {[382, 412, 442, 472].map((x) => (
              <g key={x}>
                <rect x={x} y="62" width="12" height="12" fill="#10B981" />
                <rect x={x} y="98" width="12" height="12" fill="#10B981" />
              </g>
            ))}
            <text x="437" y="148" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace">RECTANGULAR (Plains Grid)</text>

            <rect x="40" y="180" width="245" height="125" rx="8" fill="#141926" stroke="#D4AF37" strokeOpacity="0.4" />
            <circle cx="162" cy="232" r="22" fill="#38BDF8" fillOpacity="0.28" stroke="#38BDF8" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <rect
                key={a}
                x={156 + Math.cos((a * Math.PI) / 180) * 34}
                y={226 + Math.sin((a * Math.PI) / 180) * 34}
                width="10"
                height="10"
                fill="#D4AF37"
              />
            ))}
            <text x="162" y="294" textAnchor="middle" fill="#D4AF37" fontSize="11" fontFamily="monospace">CIRCULAR (Lake / Oasis)</text>

            <rect x="315" y="180" width="245" height="125" rx="8" fill="#141926" stroke="#F472B6" strokeOpacity="0.4" />
            <line x1="365" y1="234" x2="510" y2="234" stroke="#9BA1B0" strokeWidth="2" />
            <line x1="437" y1="194" x2="437" y2="274" stroke="#9BA1B0" strokeWidth="2" />
            <line x1="388" y1="200" x2="486" y2="268" stroke="#9BA1B0" strokeWidth="2" />
            <circle cx="437" cy="234" r="10" fill="#F472B6" />
            <text x="437" y="294" textAnchor="middle" fill="#F472B6" fontSize="11" fontFamily="monospace">STAR-LIKE (Radial Junction)</text>
          </g>
        )}

        {visualId === "geo-rainwater-harvesting" && (
          <g>
            {/* House & Catchment Roof */}
            <polygon points="80,120 220,65 360,120" fill="#1E2538" stroke="#D4AF37" strokeWidth="2.5" />
            <rect x="105" y="120" width="230" height="125" fill="#141926" stroke="#9BA1B0" />
            {/* Gutter + First Flush Diverter Pipe */}
            <path d="M 360 120 L 385 120 L 385 215 L 430 215" fill="none" stroke="#38BDF8" strokeWidth="4" />
            <line x1="385" y1="175" x2="385" y2="250" stroke="#F59E0B" strokeWidth="3" />
            <text x="342" y="264" fill="#F59E0B" fontSize="10" fontFamily="monospace">FIRST-FLUSH PIPE</text>
            {/* Percolation Recharge Pit */}
            <rect x="430" y="185" width="95" height="90" rx="6" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
            <rect x="440" y="220" width="75" height="22" fill="#38BDF8" fillOpacity="0.3" />
            <rect x="440" y="246" width="75" height="20" fill="#10B981" fillOpacity="0.25" />
            <text x="477" y="206" textAnchor="middle" fill="#10B981" fontSize="10" fontFamily="monospace">RECHARGE PIT</text>
            <text x="220" y="176" textAnchor="middle" fill="#D4AF37" fontSize="12" fontFamily="monospace">ROOF CATCHMENT</text>
            <text x="300" y="314" textAnchor="middle" fill="#9BA1B0" fontSize="11" fontFamily="monospace">
              ROOFTOP RAINWATER HARVESTING &amp; GROUNDWATER RECHARGE
            </text>
          </g>
        )}

        {visualId === "pe-knockout-bracket" && (
          <g fontSize="11" fontFamily="monospace">
            <text x="65" y="42" fill="#38BDF8">UPPER HALF (6 TEAMS)</text>
            <text x="65" y="198" fill="#10B981">LOWER HALF (5 TEAMS)</text>
            {/* Team 1..11 rows */}
            {[1, 2, 3, 4, 5, 6].map((n, i) => (
              <text key={n} x="65" y={65 + i * 21} fill={n === 1 || n === 6 ? "#D4AF37" : "#F4F5F7"}>
                Team {n} {n === 1 ? "(Bye 2)" : n === 6 ? "(Bye 4)" : ""}
              </text>
            ))}
            <line x1="60" y1="176" x2="260" y2="176" stroke="#9BA1B0" strokeDasharray="4 4" />
            {[7, 8, 9, 10, 11].map((n, i) => (
              <text key={n} x="65" y={218 + i * 21} fill={n === 7 || n === 10 || n === 11 ? "#D4AF37" : "#F4F5F7"}>
                Team {n} {n === 7 ? "(Bye 3)" : n === 10 ? "(Bye 5)" : n === 11 ? "(Bye 1)" : ""}
              </text>
            ))}
            {/* Bracket Summary Box */}
            <rect x="295" y="65" width="245" height="205" rx="10" fill="#141926" stroke="#D4AF37" strokeOpacity="0.45" />
            <text x="417" y="96" textAnchor="middle" fill="#D4AF37" fontSize="13">N = 11 KNOCKOUT FORMULA</text>
            <text x="320" y="130" fill="#F4F5F7">Total Matches = N - 1 = 10</text>
            <text x="320" y="158" fill="#F4F5F7">Total Byes = 16 - 11 = 5</text>
            <text x="320" y="186" fill="#38BDF8">Upper Half = (N+1)/2 = 6</text>
            <text x="320" y="214" fill="#10B981">Lower Half = (N-1)/2 = 5</text>
            <text x="320" y="242" fill="#D4AF37">Rounds = 4 (since 2^4 = 16)</text>
          </g>
        )}

        {visualId === "pe-postural-deformities" && (
          <g>
            {/* 1. Kyphosis */}
            <g transform="translate(55, 50)">
              <rect x="0" y="0" width="110" height="220" rx="8" fill="#141926" stroke="#38BDF8" strokeOpacity="0.4" />
              <circle cx="62" cy="45" r="11" fill="#D4AF37" />
              <path d="M 55 56 Q 32 95, 52 135 L 52 195" fill="none" stroke="#38BDF8" strokeWidth="4" />
              <text x="55" y="212" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="monospace">KYPHOSIS</text>
            </g>
            {/* 2. Lordosis */}
            <g transform="translate(185, 50)">
              <rect x="0" y="0" width="110" height="220" rx="8" fill="#141926" stroke="#10B981" strokeOpacity="0.4" />
              <circle cx="52" cy="45" r="11" fill="#D4AF37" />
              <path d="M 52 56 L 46 95 Q 72 125, 50 155 L 50 195" fill="none" stroke="#10B981" strokeWidth="4" />
              <text x="55" y="212" textAnchor="middle" fill="#10B981" fontSize="10" fontFamily="monospace">LORDOSIS</text>
            </g>
            {/* 3. Scoliosis */}
            <g transform="translate(315, 50)">
              <rect x="0" y="0" width="110" height="220" rx="8" fill="#141926" stroke="#F472B6" strokeOpacity="0.4" />
              <circle cx="55" cy="45" r="11" fill="#D4AF37" />
              <path d="M 55 56 Q 38 88, 55 112 Q 72 138, 55 162 L 55 195" fill="none" stroke="#F472B6" strokeWidth="4" />
              <text x="55" y="212" textAnchor="middle" fill="#F472B6" fontSize="10" fontFamily="monospace">SCOLIOSIS</text>
            </g>
            {/* 4. Knock-Knees */}
            <g transform="translate(445, 50)">
              <rect x="0" y="0" width="110" height="220" rx="8" fill="#141926" stroke="#D4AF37" strokeOpacity="0.4" />
              <path d="M 38 75 L 52 132 L 36 192 M 72 75 L 58 132 L 74 192" fill="none" stroke="#D4AF37" strokeWidth="4" />
              <text x="55" y="212" textAnchor="middle" fill="#D4AF37" fontSize="10" fontFamily="monospace">KNOCK-KNEES</text>
            </g>
            <text x="300" y="308" textAnchor="middle" fill="#9BA1B0" fontSize="11" fontFamily="monospace">
              POSTURAL DEFORMITIES &amp; CORRECTIVE ASANAS (UNIT 2)
            </text>
          </g>
        )}

        {visualId === "pe-lever-classes" && (
          <g fontSize="11" fontFamily="monospace">
            {[
              { y: 45, label: "CLASS 1 (E - F - L)", p1: "E", p2: "F", p3: "L", col: "#38BDF8" },
              { y: 135, label: "CLASS 2 (F - L - E)", p1: "F", p2: "L", p3: "E", col: "#10B981" },
              { y: 225, label: "CLASS 3 (F - E - L)", p1: "F", p2: "E", p3: "L", col: "#D4AF37" },
            ].map((row) => (
              <g key={row.label} transform={`translate(75, ${row.y})`}>
                <rect x="0" y="0" width="450" height="68" rx="8" fill="#141926" stroke={row.col} strokeOpacity="0.4" />
                <text x="16" y="24" fill={row.col}>{row.label}</text>
                <line x1="215" y1="36" x2="415" y2="36" stroke="#F4F5F7" strokeWidth="3" />
                {[225, 315, 405].map((cx, i) => {
                  const tag = [row.p1, row.p2, row.p3][i];
                  return (
                    <g key={i}>
                      <circle cx={cx} cy="36" r="13" fill="#0B0E16" stroke={tag === "F" ? "#D4AF37" : row.col} strokeWidth="2" />
                      <text x={cx} y="40" textAnchor="middle" fill="#F4F5F7">{tag}</text>
                    </g>
                  );
                })}
              </g>
            ))}
            <text x="300" y="318" textAnchor="middle" fill="#9BA1B0">
              MNEMONIC &quot;FLE 1-2-3&quot;: CENTRE ELEMENT DETERMINES LEVER CLASS
            </text>
          </g>
        )}

        {visualId === "pe-corrective-asanas" && (
          <g>
            {/* Left: Bhujangasana */}
            <rect x="50" y="45" width="235" height="220" rx="10" fill="#141926" stroke="#38BDF8" strokeOpacity="0.4" />
            <line x1="75" y1="218" x2="260" y2="218" stroke="#9BA1B0" strokeWidth="2" />
            <path d="M 85 214 L 155 214 Q 188 188, 198 135 M 192 162 L 195 214" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="204" cy="120" r="12" fill="#D4AF37" />
            <text x="167" y="246" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="monospace">BHUJANGASANA (COBRA)</text>

            {/* Right: Dhanurasana */}
            <rect x="315" y="45" width="235" height="220" rx="10" fill="#141926" stroke="#10B981" strokeOpacity="0.4" />
            <line x1="340" y1="218" x2="525" y2="218" stroke="#9BA1B0" strokeWidth="2" />
            <path d="M 380 135 Q 432 248, 492 135 M 380 135 L 492 135" fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
            <circle cx="495" cy="118" r="12" fill="#D4AF37" />
            <text x="432" y="246" textAnchor="middle" fill="#10B981" fontSize="12" fontFamily="monospace">DHANURASANA (BOW)</text>

            <text x="300" y="305" textAnchor="middle" fill="#D4AF37" fontSize="11" fontFamily="monospace">
              CORRECTIVE BACKWARD EXTENSIONS · ASTHMA, DIABETES &amp; KYPHOSIS
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
