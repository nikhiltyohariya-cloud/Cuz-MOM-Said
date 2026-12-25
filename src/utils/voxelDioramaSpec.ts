import type { Chapter, Hotspot, NarrationCue, SubjectId, Topic } from "../types/history";

export type CameraShotKind = "establishing" | "closeup" | "topdown" | "rampart";

export interface VoxelThemePalette {
  skyHex: string;
  fogHex: string;
  sandBaseHex: string;
  stonePrimaryHex: string;
  stoneDarkHex: string;
  stoneHighlightHex: string;
  settlementHex: string;
  waterHex: string;
  foliageHex: string;
  accentAmberHex: string;
  flagHex: string;
  sunLightHex: string;
  hemiSkyHex: string;
  hemiGroundHex: string;
}

export type ArchitecturalArchetype =
  | "citadel"
  | "capitol"
  | "basin"
  | "courtyard"
  | "arena";

export type ChapterDioramaVariant =
  // History (12)
  | "harappa-citadel"
  | "ashokan-pillar"
  | "epic-courtyard"
  | "sanchi-stupa"
  | "caravanserai-route"
  | "bhakti-dargah"
  | "vijayanagara-gopuram"
  | "mughal-agrarian"
  | "colonial-estate"
  | "rebellion-bastion"
  | "dandi-ashram"
  | "constituent-hall"
  // Pol Sci (15)
  | "bipolar-wall"
  | "multipolar-hubs"
  | "south-asia-bridge"
  | "un-plaza"
  | "security-shield"
  | "eco-commons"
  | "global-network"
  | "nation-integration"
  | "one-party-parliament"
  | "planned-dam-steel"
  | "diplomacy-summit"
  | "coalition-columns"
  | "emergency-court"
  | "regional-valleys"
  | "coalition-mosaic"
  // Geography (17)
  | "nature-human-bridge"
  | "population-skyline"
  | "four-pillars-hdi"
  | "primary-fields"
  | "industrial-foundry"
  | "tech-quaternary"
  | "canal-railway-hub"
  | "container-port"
  | "india-density-map"
  | "settlement-patterns"
  | "agri-terraces"
  | "hydro-dam-watershed"
  | "mineral-energy-park"
  | "desert-canal-oasis"
  | "golden-quad-transit"
  | "harbor-lighthouse"
  | "eco-remediation"
  // English Elective (17)
  | "malecon-storm"
  | "dublin-harbor"
  | "brownsville-hall"
  | "colebrook-cottage"
  | "temple-height-gate"
  | "sundial-cloister"
  | "milton-celestial-arch"
  | "blake-dual-meadow"
  | "xanadu-pleasure-dome"
  | "coole-swan-lake"
  | "nalukettu-ancestral"
  | "speakers-plaza"
  | "woolf-interior-cutaway"
  | "cinema-soundstage"
  | "living-book-monument"
  | "sabha-debate-court"
  | "dual-theatre-stage"
  // Physical Education (10)
  | "olympic-stadium"
  | "gymnastics-hall"
  | "yoga-mandapa"
  | "inclusive-arena"
  | "nutrition-pyramid"
  | "fitness-testing-track"
  | "rehab-sports-clinic"
  | "biomechanics-lab"
  | "arena-focus-ring"
  | "altitude-training-camp";

export interface ChapterDioramaConfig {
  chapterId: string;
  variant: ChapterDioramaVariant;
  sceneTag: string;
  archetype: ArchitecturalArchetype;
  palette: VoxelThemePalette;
}

export interface VoxelHotspotNode3D {
  hotspot: Hotspot;
  index: number;
  worldX: number;
  worldY: number;
  worldZ: number;
  towerHeight: number;
  badgeTitlePrimary: string;
  badgeTitleAccent: string;
}

export interface KineticHeadlineParts {
  topLine: string;
  bottomLine: string;
  badgeText: string;
}

export interface KaraokeWordToken {
  word: string;
  isHighlighted: boolean;
  isAccentKeyword: boolean;
}

export interface CameraTargetPose {
  shotKind: CameraShotKind;
  position: [number, number, number];
  lookAt: [number, number, number];
}

export const SUBJECT_VOXEL_PALETTES: Record<SubjectId, VoxelThemePalette> = {
  history: {
    skyHex: "#D8AE76",
    fogHex: "#C99A5B",
    sandBaseHex: "#C4955C",
    stonePrimaryHex: "#B57845",
    stoneDarkHex: "#87532B",
    stoneHighlightHex: "#F4C266",
    settlementHex: "#3C6E9C",
    waterHex: "#2F89B0",
    foliageHex: "#4F7538",
    accentAmberHex: "#FF9B26",
    flagHex: "#E86A17",
    sunLightHex: "#FFE3B3",
    hemiSkyHex: "#FFE0B2",
    hemiGroundHex: "#6D4623",
  },
  polsci: {
    skyHex: "#B99D7E",
    fogHex: "#A88D71",
    sandBaseHex: "#9A836D",
    stonePrimaryHex: "#C9AC82",
    stoneDarkHex: "#515F73",
    stoneHighlightHex: "#F0B94A",
    settlementHex: "#2E4F78",
    waterHex: "#2B7A9E",
    foliageHex: "#456B43",
    accentAmberHex: "#FF9E2C",
    flagHex: "#D94E28",
    sunLightHex: "#FFF0D1",
    hemiSkyHex: "#CFE0F5",
    hemiGroundHex: "#4A3F35",
  },
  geography: {
    skyHex: "#C5B084",
    fogHex: "#B8A276",
    sandBaseHex: "#B29763",
    stonePrimaryHex: "#9B7B50",
    stoneDarkHex: "#5F6C4B",
    stoneHighlightHex: "#F2B649",
    settlementHex: "#3E6B89",
    waterHex: "#1E8CB5",
    foliageHex: "#3E7A42",
    accentAmberHex: "#FFB02E",
    flagHex: "#10B981",
    sunLightHex: "#FFEBB8",
    hemiSkyHex: "#D6ECF7",
    hemiGroundHex: "#4D5435",
  },
  english: {
    skyHex: "#CEA77C",
    fogHex: "#BE956B",
    sandBaseHex: "#B88C62",
    stonePrimaryHex: "#C38D5D",
    stoneDarkHex: "#7A4C36",
    stoneHighlightHex: "#F7C568",
    settlementHex: "#445D8A",
    waterHex: "#2983A8",
    foliageHex: "#58783D",
    accentAmberHex: "#FF9F38",
    flagHex: "#E87A30",
    sunLightHex: "#FFE6C2",
    hemiSkyHex: "#FBE5C8",
    hemiGroundHex: "#5C3D28",
  },
  pe: {
    skyHex: "#CBA677",
    fogHex: "#BC9567",
    sandBaseHex: "#B68F5E",
    stonePrimaryHex: "#BC7446",
    stoneDarkHex: "#6D412A",
    stoneHighlightHex: "#F7BF4F",
    settlementHex: "#34699A",
    waterHex: "#2587AD",
    foliageHex: "#45823F",
    accentAmberHex: "#FF9924",
    flagHex: "#EF6C1E",
    sunLightHex: "#FFE7B8",
    hemiSkyHex: "#DCEEFF",
    hemiGroundHex: "#594127",
  },
};

function makePalette(
  baseSubject: SubjectId,
  overrides: Partial<VoxelThemePalette> = {}
): VoxelThemePalette {
  return {
    ...SUBJECT_VOXEL_PALETTES[baseSubject],
    ...overrides,
  };
}

export const CHAPTER_DIORAMA_PRESETS: Record<string, Omit<ChapterDioramaConfig, "chapterId">> = {
  // ── HISTORY (12) ───────────────────────────────────────────────────────────────
  "ch-1": {
    variant: "harappa-citadel",
    sceneTag: "MOHENJODARO CITADEL",
    archetype: "citadel",
    palette: makePalette("history", { stonePrimaryHex: "#B86E42", waterHex: "#268BA8" }),
  },
  "ch-2": {
    variant: "ashokan-pillar",
    sceneTag: "PATALIPUTRA & LION PILLAR",
    archetype: "citadel",
    palette: makePalette("history", {
      skyHex: "#D5A76E",
      stonePrimaryHex: "#C78D56",
      stoneHighlightHex: "#F7CA5E",
    }),
  },
  "ch-3": {
    variant: "epic-courtyard",
    sceneTag: "HASTINAPURA PALACE COURT",
    archetype: "courtyard",
    palette: makePalette("history", {
      skyHex: "#D29B6B",
      stoneDarkHex: "#7B3A29",
      flagHex: "#D94625",
    }),
  },
  "ch-4": {
    variant: "sanchi-stupa",
    sceneTag: "SANCHI MAHASTUPA GROVE",
    archetype: "citadel",
    palette: makePalette("history", {
      skyHex: "#DBB882",
      stonePrimaryHex: "#D4AE7A",
      stoneDarkHex: "#8B5E34",
      foliageHex: "#4F7D3E",
    }),
  },
  "ch-5": {
    variant: "caravanserai-route",
    sceneTag: "SILK ROAD CARAVANSERAI",
    archetype: "courtyard",
    palette: makePalette("history", {
      skyHex: "#E0AE6D",
      fogHex: "#CF9B59",
      sandBaseHex: "#CCA062",
      settlementHex: "#3C7A96",
    }),
  },
  "ch-6": {
    variant: "bhakti-dargah",
    sceneTag: "DARGAH & BHAKTI MANDAPA",
    archetype: "courtyard",
    palette: makePalette("history", {
      skyHex: "#D4B38A",
      stonePrimaryHex: "#EADBC6",
      stoneDarkHex: "#7A5942",
      waterHex: "#338FB5",
    }),
  },
  "ch-7": {
    variant: "vijayanagara-gopuram",
    sceneTag: "HAMPI & VITTALA CHARIOT",
    archetype: "citadel",
    palette: makePalette("history", {
      skyHex: "#D9A46B",
      stonePrimaryHex: "#BA7B4A",
      stoneDarkHex: "#6E4B33",
      waterHex: "#2B88A6",
    }),
  },
  "ch-8": {
    variant: "mughal-agrarian",
    sceneTag: "MUGHAL AGRARIAN HAVELI",
    archetype: "basin",
    palette: makePalette("history", {
      foliageHex: "#458238",
      stonePrimaryHex: "#B86646",
      waterHex: "#2587AE",
    }),
  },
  "ch-9": {
    variant: "colonial-estate",
    sceneTag: "RAJ ESTATE & SANTHAL HILLS",
    archetype: "courtyard",
    palette: makePalette("history", {
      skyHex: "#C7AF8B",
      fogHex: "#B49B78",
      stonePrimaryHex: "#CBB89D",
      stoneDarkHex: "#4F5A48",
      foliageHex: "#3D6C3E",
    }),
  },
  "ch-10": {
    variant: "rebellion-bastion",
    sceneTag: "1857 AWADH BASTION",
    archetype: "citadel",
    palette: makePalette("history", {
      skyHex: "#C99262",
      fogHex: "#B87E4E",
      stonePrimaryHex: "#9F4634",
      stoneDarkHex: "#5C2A21",
      flagHex: "#E84B23",
    }),
  },
  "ch-11": {
    variant: "dandi-ashram",
    sceneTag: "SABARMATI & DANDI COAST",
    archetype: "courtyard",
    palette: makePalette("history", {
      skyHex: "#E3C9A3",
      fogHex: "#D4B992",
      stonePrimaryHex: "#F0EAD8",
      stoneDarkHex: "#9D7D5B",
      waterHex: "#2A93BA",
    }),
  },
  "ch-12": {
    variant: "constituent-hall",
    sceneTag: "CONSTITUENT ASSEMBLY HALL",
    archetype: "capitol",
    palette: makePalette("history", {
      skyHex: "#D7B482",
      stonePrimaryHex: "#CFA072",
      stoneDarkHex: "#874330",
      stoneHighlightHex: "#F5C85C",
    }),
  },

  // ── POLITICAL SCIENCE (15) ─────────────────────────────────────────────────────
  "ps-1": {
    variant: "bipolar-wall",
    sceneTag: "BERLIN WALL & BIPOLAR BLOCS",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#AD9A86",
      fogHex: "#9C8875",
      stoneDarkHex: "#3F4A59",
      flagHex: "#DC3B2A",
    }),
  },
  "ps-2": {
    variant: "multipolar-hubs",
    sceneTag: "EU STARS & ASEAN CORRIDOR",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#B2A58E",
      settlementHex: "#285894",
      stoneHighlightHex: "#F7C343",
    }),
  },
  "ps-3": {
    variant: "south-asia-bridge",
    sceneTag: "SOUTH ASIA RIVER BRIDGE",
    archetype: "basin",
    palette: makePalette("polsci", {
      skyHex: "#C5A882",
      foliageHex: "#427746",
      waterHex: "#238AB0",
    }),
  },
  "ps-4": {
    variant: "un-plaza",
    sceneTag: "UN SECRETARIAT PLAZA",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#A8B7C4",
      fogHex: "#96A8B8",
      stonePrimaryHex: "#C6D3DF",
      stoneDarkHex: "#34597D",
      flagHex: "#3898D4",
    }),
  },
  "ps-5": {
    variant: "security-shield",
    sceneTag: "SECURITY RADAR BASTION",
    archetype: "citadel",
    palette: makePalette("polsci", {
      skyHex: "#A39585",
      stonePrimaryHex: "#6F7885",
      stoneDarkHex: "#36404D",
      accentAmberHex: "#38BDF8",
    }),
  },
  "ps-6": {
    variant: "eco-commons",
    sceneTag: "GREEN FOREST & ICE COMMONS",
    archetype: "basin",
    palette: makePalette("polsci", {
      skyHex: "#B6C5B4",
      fogHex: "#A2B5A2",
      foliageHex: "#367A44",
      waterHex: "#2E9BC4",
      stoneHighlightHex: "#E8F4FA",
    }),
  },
  "ps-7": {
    variant: "global-network",
    sceneTag: "GLOBAL PORT & DATA RING",
    archetype: "basin",
    palette: makePalette("polsci", {
      skyHex: "#B2A591",
      settlementHex: "#2B6A99",
      stoneHighlightHex: "#FFAC33",
    }),
  },
  "ps-8": {
    variant: "nation-integration",
    sceneTag: "565 PRINCELY INTEGRATION",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#CCA67A",
      stonePrimaryHex: "#C99265",
      stoneDarkHex: "#7E3E2E",
      flagHex: "#F27922",
    }),
  },
  "ps-9": {
    variant: "one-party-parliament",
    sceneTag: "SANSAD BHAVAN BALLOT COURT",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#C9AD88",
      stonePrimaryHex: "#D1A97C",
      stoneDarkHex: "#7B4532",
    }),
  },
  "ps-10": {
    variant: "planned-dam-steel",
    sceneTag: "FIVE-YEAR STEEL & HYDRO DAM",
    archetype: "basin",
    palette: makePalette("polsci", {
      skyHex: "#B8A98E",
      stoneDarkHex: "#4D5966",
      waterHex: "#1E88B5",
      foliageHex: "#4C803F",
    }),
  },
  "ps-11": {
    variant: "diplomacy-summit",
    sceneTag: "NAM & PANCHSHEEL SUMMIT",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#C4AA89",
      stonePrimaryHex: "#D9C3A3",
      settlementHex: "#31608A",
    }),
  },
  "ps-12": {
    variant: "coalition-columns",
    sceneTag: "PARLIAMENTARY COALITION",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#C2A17E",
      stoneDarkHex: "#495C78",
    }),
  },
  "ps-13": {
    variant: "emergency-court",
    sceneTag: "SUPREME COURT & FREE PRESS",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#B7997C",
      stonePrimaryHex: "#DFD2BE",
      stoneDarkHex: "#4C3B34",
      flagHex: "#D9432B",
    }),
  },
  "ps-14": {
    variant: "regional-valleys",
    sceneTag: "FEDERAL VALLEYS & BRIDGES",
    archetype: "basin",
    palette: makePalette("polsci", {
      skyHex: "#BEAE8F",
      foliageHex: "#3A7542",
      waterHex: "#268AB5",
    }),
  },
  "ps-15": {
    variant: "coalition-mosaic",
    sceneTag: "MULTI-PARTY MANDATE PLAZA",
    archetype: "capitol",
    palette: makePalette("polsci", {
      skyHex: "#C4A884",
      settlementHex: "#376D9E",
    }),
  },

  // ── GEOGRAPHY (17) ─────────────────────────────────────────────────────────────
  "geo-1": {
    variant: "nature-human-bridge",
    sceneTag: "NATURE-HUMAN BIOME BRIDGE",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#C8B88C",
      foliageHex: "#3E8041",
    }),
  },
  "geo-2": {
    variant: "population-skyline",
    sceneTag: "WORLD DENSITY SKYLINE",
    archetype: "citadel",
    palette: makePalette("geography", {
      skyHex: "#C2B088",
      settlementHex: "#2E6A94",
      stoneHighlightHex: "#FFB03B",
    }),
  },
  "geo-3": {
    variant: "four-pillars-hdi",
    sceneTag: "4 PILLARS OF HUMAN DEV",
    archetype: "capitol",
    palette: makePalette("geography", {
      skyHex: "#CEB584",
      stonePrimaryHex: "#B59364",
      stoneHighlightHex: "#FFC145",
    }),
  },
  "geo-4": {
    variant: "primary-fields",
    sceneTag: "FARMING, MINING & TIMBER",
    archetype: "basin",
    palette: makePalette("geography", {
      foliageHex: "#43873E",
      sandBaseHex: "#9F915A",
    }),
  },
  "geo-5": {
    variant: "industrial-foundry",
    sceneTag: "RUHR STEEL & ASSEMBLY PLANT",
    archetype: "arena",
    palette: makePalette("geography", {
      skyHex: "#B3A28A",
      stonePrimaryHex: "#7A7B82",
      stoneDarkHex: "#45484F",
      stoneHighlightHex: "#FF8C2E",
    }),
  },
  "geo-6": {
    variant: "tech-quaternary",
    sceneTag: "QUATERNARY TECH TOWERS",
    archetype: "capitol",
    palette: makePalette("geography", {
      skyHex: "#B7BDAA",
      settlementHex: "#26688F",
      stoneHighlightHex: "#38BDF8",
    }),
  },
  "geo-7": {
    variant: "canal-railway-hub",
    sceneTag: "SUEZ CANAL & RAIL TRESTLE",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#D1B584",
      waterHex: "#1889B8",
    }),
  },
  "geo-8": {
    variant: "container-port",
    sceneTag: "GLOBAL GANTRY FREIGHT PORT",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#B8B69C",
      waterHex: "#1E7BA3",
      stoneDarkHex: "#485769",
      flagHex: "#E85D2A",
    }),
  },
  "geo-9": {
    variant: "india-density-map",
    sceneTag: "INDO-GANGETIC PLAIN CITIES",
    archetype: "basin",
    palette: makePalette("geography", {
      foliageHex: "#4D8242",
      waterHex: "#288FB5",
    }),
  },
  "geo-10": {
    variant: "settlement-patterns",
    sceneTag: "RADIAL & CLUSTERED HABITAT",
    archetype: "courtyard",
    palette: makePalette("geography", {
      skyHex: "#CCB082",
      settlementHex: "#3D7094",
    }),
  },
  "geo-11": {
    variant: "agri-terraces",
    sceneTag: "KHARIF-RABI STEP FIELDS",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#CED69E",
      fogHex: "#BAC68B",
      foliageHex: "#3B8C45",
      stonePrimaryHex: "#B4954C",
    }),
  },
  "geo-12": {
    variant: "hydro-dam-watershed",
    sceneTag: "BHAKRA GRAVITY DAM & JOHAD",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#B8C7B6",
      waterHex: "#1A8EC2",
      stonePrimaryHex: "#A6A9A4",
    }),
  },
  "geo-13": {
    variant: "mineral-energy-park",
    sceneTag: "OPEN-CAST MINE & WIND PARK",
    archetype: "citadel",
    palette: makePalette("geography", {
      skyHex: "#C7A678",
      stonePrimaryHex: "#8D5F42",
      stoneDarkHex: "#4D4A48",
      stoneHighlightHex: "#38BDF8",
    }),
  },
  "geo-14": {
    variant: "desert-canal-oasis",
    sceneTag: "INDIRA GANDHI DESERT CANAL",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#DEC184",
      sandBaseHex: "#D1AF6F",
      waterHex: "#1994BF",
      foliageHex: "#3F9144",
    }),
  },
  "geo-15": {
    variant: "golden-quad-transit",
    sceneTag: "GOLDEN QUAD EXPRESSWAY",
    archetype: "arena",
    palette: makePalette("geography", {
      skyHex: "#C7B28A",
      stoneDarkHex: "#3D4654",
      stoneHighlightHex: "#F5B841",
    }),
  },
  "geo-16": {
    variant: "harbor-lighthouse",
    sceneTag: "MUMBAI PORT & LIGHTHOUSE",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#C4B494",
      waterHex: "#1B7CA8",
      flagHex: "#E85D2A",
    }),
  },
  "geo-17": {
    variant: "eco-remediation",
    sceneTag: "WATERSHED RESTORATION",
    archetype: "basin",
    palette: makePalette("geography", {
      skyHex: "#BCC0A8",
      foliageHex: "#478548",
      waterHex: "#24869E",
    }),
  },

  // ── ENGLISH ELECTIVE (17) ──────────────────────────────────────────────────────
  "eng-1": {
    variant: "malecon-storm",
    sceneTag: "HAVANA MALECÓN & CRASH",
    archetype: "basin",
    palette: makePalette("english", {
      skyHex: "#C99F78",
      waterHex: "#207D9E",
      stoneHighlightHex: "#FF9B3D",
    }),
  },
  "eng-2": {
    variant: "dublin-harbor",
    sceneTag: "DUBLIN QUAY & STEAMSHIP",
    archetype: "basin",
    palette: makePalette("english", {
      skyHex: "#AEA496",
      fogHex: "#9B9183",
      stonePrimaryHex: "#8C6450",
      waterHex: "#2B6B8A",
    }),
  },
  "eng-3": {
    variant: "brownsville-hall",
    sceneTag: "BROWNSVILLE RECEPTION HALL",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#BDA795",
      stonePrimaryHex: "#A8876D",
      stoneHighlightHex: "#FFD378",
    }),
  },
  "eng-4": {
    variant: "colebrook-cottage",
    sceneTag: "SEA-WALL COTTAGE & SAIL",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#B8B09E",
      waterHex: "#2C7B99",
      foliageHex: "#4E7843",
    }),
  },
  "eng-5": {
    variant: "temple-height-gate",
    sceneTag: "TEMPLE GATE & 110CM RULER",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#D1AA7D",
      stoneDarkHex: "#7A342B",
      flagHex: "#E04A2A",
    }),
  },
  "eng-6": {
    variant: "sundial-cloister",
    sceneTag: "SUNDIAL NOON CLOISTER",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#E2BE7E",
      fogHex: "#D4AD6B",
      stonePrimaryHex: "#D9B37C",
      stoneHighlightHex: "#FFE066",
    }),
  },
  "eng-7": {
    variant: "milton-celestial-arch",
    sceneTag: "MILTONIC GOLDEN ARCHWAY",
    archetype: "capitol",
    palette: makePalette("english", {
      skyHex: "#D8BA88",
      stoneHighlightHex: "#FFD76E",
      stonePrimaryHex: "#C9A574",
    }),
  },
  "eng-8": {
    variant: "blake-dual-meadow",
    sceneTag: "INNOCENCE & EXPERIENCE GATE",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#D4BC8B",
      foliageHex: "#488542",
      stoneDarkHex: "#4E3A36",
    }),
  },
  "eng-9": {
    variant: "xanadu-pleasure-dome",
    sceneTag: "XANADU DOME & ALPH FALLS",
    archetype: "citadel",
    palette: makePalette("english", {
      skyHex: "#CBA582",
      waterHex: "#2398C4",
      stoneHighlightHex: "#F5C458",
      foliageHex: "#3C7D46",
    }),
  },
  "eng-10": {
    variant: "coole-swan-lake",
    sceneTag: "AUTUMN COOLE SWAN LAKE",
    archetype: "basin",
    palette: makePalette("english", {
      skyHex: "#D4B07A",
      foliageHex: "#B5782C", // Autumn amber trees!
      waterHex: "#2A83A6",
    }),
  },
  "eng-11": {
    variant: "nalukettu-ancestral",
    sceneTag: "MALABAR NALUKETTU & CLOCK",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#CEA67C",
      stonePrimaryHex: "#B86E46",
      foliageHex: "#3E7A3B",
    }),
  },
  "eng-12": {
    variant: "speakers-plaza",
    sceneTag: "SPEAKER PLAZA & CLOCKTOWER",
    archetype: "capitol",
    palette: makePalette("english", {
      skyHex: "#C4A884",
      stoneDarkHex: "#4E5566",
    }),
  },
  "eng-13": {
    variant: "woolf-interior-cutaway",
    sceneTag: "MANTELPIECE & MIRROR STUDY",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#C7A88D",
      stonePrimaryHex: "#B38A6E",
      stoneDarkHex: "#5C3D2E",
    }),
  },
  "eng-14": {
    variant: "cinema-soundstage",
    sceneTag: "35MM SOUNDSTAGE & PROJECTOR",
    archetype: "arena",
    palette: makePalette("english", {
      skyHex: "#A8998B",
      stoneDarkHex: "#2E3440",
      stoneHighlightHex: "#FFBA42",
    }),
  },
  "eng-15": {
    variant: "living-book-monument",
    sceneTag: "MONUMENTAL OPEN CODEX",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#D6B786",
      stonePrimaryHex: "#EDE2CA",
      stoneDarkHex: "#7A4C32",
    }),
  },
  "eng-16": {
    variant: "sabha-debate-court",
    sceneTag: "IMPERIAL DEBATE PAVILION",
    archetype: "capitol",
    palette: makePalette("english", {
      skyHex: "#D4A874",
      stonePrimaryHex: "#BD764B",
    }),
  },
  "eng-17": {
    variant: "dual-theatre-stage",
    sceneTag: "WELL COURTYARD & STAGE",
    archetype: "courtyard",
    palette: makePalette("english", {
      skyHex: "#C99F78",
      waterHex: "#2B88AD",
      stoneHighlightHex: "#F7C55C",
    }),
  },

  // ── PHYSICAL EDUCATION (10) ────────────────────────────────────────────────────
  "pe-1": {
    variant: "olympic-stadium",
    sceneTag: "CHAMPIONSHIP ARENA & PODIUM",
    archetype: "arena",
    palette: makePalette("pe"),
  },
  "pe-2": {
    variant: "gymnastics-hall",
    sceneTag: "GYMNASTICS VAULT & BEAM",
    archetype: "arena",
    palette: makePalette("pe", {
      skyHex: "#C7AA82",
      stonePrimaryHex: "#C28A5B",
    }),
  },
  "pe-3": {
    variant: "yoga-mandapa",
    sceneTag: "LOTUS YOGA ASHRAM MANDAPA",
    archetype: "courtyard",
    palette: makePalette("pe", {
      skyHex: "#DEC18A",
      stonePrimaryHex: "#E3CFB0",
      waterHex: "#2B94B8",
      foliageHex: "#448742",
    }),
  },
  "pe-4": {
    variant: "inclusive-arena",
    sceneTag: "PARALYMPIC RAMPED ARENA",
    archetype: "arena",
    palette: makePalette("pe", {
      settlementHex: "#2E749E",
      flagHex: "#25A6D4",
    }),
  },
  "pe-5": {
    variant: "nutrition-pyramid",
    sceneTag: "FIVE-TIER NUTRITION PYRAMID",
    archetype: "citadel",
    palette: makePalette("pe", {
      skyHex: "#D4B67E",
      foliageHex: "#438E40",
      stoneHighlightHex: "#FFD147",
    }),
  },
  "pe-6": {
    variant: "fitness-testing-track",
    sceneTag: "SAI FITNESS TEST TRACK",
    archetype: "arena",
    palette: makePalette("pe", {
      stonePrimaryHex: "#C46241",
    }),
  },
  "pe-7": {
    variant: "rehab-sports-clinic",
    sceneTag: "SPORTS PHYSIOLOGY CLINIC",
    archetype: "courtyard",
    palette: makePalette("pe", {
      skyHex: "#C4B496",
      stonePrimaryHex: "#E6ECEF",
      waterHex: "#299AC2",
      flagHex: "#E0483A",
    }),
  },
  "pe-8": {
    variant: "biomechanics-lab",
    sceneTag: "PROJECTILE & FORCE TRACK",
    archetype: "arena",
    palette: makePalette("pe", {
      stoneDarkHex: "#425066",
      stoneHighlightHex: "#38BDF8",
    }),
  },
  "pe-9": {
    variant: "arena-focus-ring",
    sceneTag: "MIND-FOCUS AMPHITHEATRE",
    archetype: "arena",
    palette: makePalette("pe", {
      skyHex: "#C29C74",
      stoneHighlightHex: "#FFAC38",
    }),
  },
  "pe-10": {
    variant: "altitude-training-camp",
    sceneTag: "HIGH-ALTITUDE CIRCUIT CAMP",
    archetype: "citadel",
    palette: makePalette("pe", {
      skyHex: "#BDC4B8",
      fogHex: "#ACB5A8",
      stonePrimaryHex: "#8C7D6B",
      foliageHex: "#386F3E",
    }),
  },
};

export function getChapterDioramaConfig(chapter: Chapter): ChapterDioramaConfig {
  const preset = CHAPTER_DIORAMA_PRESETS[chapter.id];
  if (preset) {
    return {
      chapterId: chapter.id,
      ...preset,
    };
  }
  const fallbackArchetype = getArchetypeForSubject(chapter.subjectId);
  return {
    chapterId: chapter.id,
    variant: "harappa-citadel",
    sceneTag: `CH ${chapter.chapterNumber} DIORAMA`,
    archetype: fallbackArchetype,
    palette: SUBJECT_VOXEL_PALETTES[chapter.subjectId],
  };
}

export function getArchetypeForSubject(subjectId: SubjectId): ArchitecturalArchetype {
  switch (subjectId) {
    case "history":
      return "citadel";
    case "polsci":
      return "capitol";
    case "geography":
      return "basin";
    case "english":
      return "courtyard";
    case "pe":
      return "arena";
  }
}

/**
 * Deterministic terrain elevation height at any (x, z) inside the central diorama mesa.
 * Shared identically between procedural voxel building placement and 3D hotspot anchors
 * so nothing ever floats above terrain or sinks inside blocks.
 */
export function dioramaTerrainHeightAt(
  x: number,
  z: number,
  archetype: ArchitecturalArchetype
): number {
  const r = Math.hypot(x * 0.85, z * 1.05);
  if (archetype === "basin") {
    if (Math.abs(z) < 2.2 && Math.abs(x) < 11) return 0.35;
    if (r < 6.5) return 2.2;
    if (r < 10.2) return 1.3;
    return 0.5;
  }
  if (archetype === "arena") {
    if (r < 4.5) return 0.9;
    if (r < 7.8) return 2.1;
    if (r < 10.4) return 1.4;
    return 0.5;
  }
  if (archetype === "courtyard") {
    if (r < 5.0) return 2.7;
    if (r < 8.4) return 1.8;
    if (r < 10.8) return 1.1;
    return 0.5;
  }
  // Citadel / Capitol stepped plateau
  if (r < 4.6) return 3.6;
  if (r < 7.4) return 2.4;
  if (r < 10.2) return 1.3;
  return 0.5;
}

/**
 * Maps a chapter hotspot (2D percentage 0..100) cleanly into 3D coordinates seated flush
 * atop the central diorama mesa so pins never overlap or fall outside camera framing.
 */
export function mapHotspotsToVoxelNodes(
  hotspots: Hotspot[],
  archetype: ArchitecturalArchetype
): VoxelHotspotNode3D[] {
  return hotspots.map((hs, idx) => {
    const nx = Math.max(12, Math.min(88, hs.x));
    const ny = Math.max(14, Math.min(86, hs.y));
    const worldX = ((nx - 50) / 50) * 7.8;
    const worldZ = ((ny - 50) / 50) * 5.8;
    const baseHeight = dioramaTerrainHeightAt(worldX, worldZ, archetype);
    const towerHeight = idx === 0 ? 1.5 : 1.1 + (idx % 3) * 0.35;

    const cleanWords = hs.label
      .replace(/[()]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const splitAt = Math.max(1, Math.ceil(cleanWords.length / 2));
    const badgeTitlePrimary = cleanWords.slice(0, splitAt).join(" ").toUpperCase();
    const badgeTitleAccent = cleanWords.slice(splitAt).join(" ").toUpperCase();

    return {
      hotspot: hs,
      index: idx,
      worldX: Number(worldX.toFixed(2)),
      worldY: Number((baseHeight + towerHeight).toFixed(2)),
      worldZ: Number(worldZ.toFixed(2)),
      towerHeight,
      badgeTitlePrimary,
      badgeTitleAccent: badgeTitleAccent || hs.dateOrPeriod.toUpperCase(),
    };
  });
}

/**
 * Converts active cue / hotspot metadata into a bold 2-line Mehrangarh-style display headline
 * (Line 1 White, Line 2 Amber).
 */
export function buildKineticHeadline(
  topic: Topic | null,
  cue: NarrationCue | null,
  hotspot: Hotspot | null,
  chapterNumber: number,
  totalTopics: number
): KineticHeadlineParts {
  const badgeText = topic
    ? `CH ${chapterNumber} · ${topic.number}/${totalTopics}`
    : `CH ${chapterNumber}`;

  const rawPhrase =
    cue?.highlightTag?.trim() ||
    hotspot?.label?.trim() ||
    topic?.title?.trim() ||
    "NCERT CORE CONCEPT";

  const words = rawPhrase
    .replace(/[:–—]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6);

  if (words.length <= 1) {
    const subWords = (hotspot?.dateOrPeriod || topic?.timeframe || "KEY CONCEPT")
      .trim()
      .split(/\s+/)
      .slice(0, 3);
    return {
      badgeText,
      topLine: (words[0] || "CHAPTER").toUpperCase(),
      bottomLine: subWords.join(" ").toUpperCase(),
    };
  }

  const mid = Math.ceil(words.length / 2);
  return {
    badgeText,
    topLine: words.slice(0, mid).join(" ").toUpperCase(),
    bottomLine: words.slice(mid).join(" ").toUpperCase(),
  };
}

/**
 * Highlights words in real time across the Hinglish narration cue.
 */
export function buildKaraokeWordTokens(
  hinglishText: string,
  progressRatio: number,
  hotspotKeywords: string[] = []
): KaraokeWordToken[] {
  const words = hinglishText.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const clamped = Math.max(0, Math.min(1, progressRatio));
  const activeIdx = Math.min(words.length - 1, Math.floor(clamped * words.length));
  const keywordSet = new Set(
    hotspotKeywords
      .flatMap((k) => k.toLowerCase().split(/\W+/))
      .filter((w) => w.length >= 4)
  );

  return words.map((word, idx) => {
    const bare = word.toLowerCase().replace(/[^a-z0-9]/g, "");
    const isAccentKeyword = bare.length >= 4 && keywordSet.has(bare);
    const isHighlighted = idx === activeIdx || (isAccentKeyword && idx <= activeIdx + 1);
    return {
      word,
      isHighlighted,
      isAccentKeyword,
    };
  });
}

const SHOT_SEQUENCE: CameraShotKind[] = ["establishing", "closeup", "topdown", "rampart"];

/**
 * Computes dramatic camera choreography coordinates per narration cue & active 3D node.
 */
export function computeDioramaCameraPose(
  cueIndex: number,
  activeNode: VoxelHotspotNode3D | null,
  autoZoom: boolean
): CameraTargetPose {
  if (!autoZoom || !activeNode) {
    return {
      shotKind: "establishing",
      position: [14.5, 12.2, 16.5],
      lookAt: [0, 3.6, 0],
    };
  }

  const shotKind = SHOT_SEQUENCE[Math.abs(cueIndex) % SHOT_SEQUENCE.length];
  const tx = activeNode.worldX;
  const ty = activeNode.worldY;
  const tz = activeNode.worldZ;

  switch (shotKind) {
    case "establishing":
      return {
        shotKind,
        position: [14.0 + tx * 0.25, 11.8, 15.5 + tz * 0.2],
        lookAt: [tx * 0.35, 3.6, tz * 0.35],
      };
    case "closeup":
      return {
        shotKind,
        position: [tx + 6.8, ty + 5.2, tz + 7.8],
        lookAt: [tx, ty + 0.9, tz],
      };
    case "topdown":
      return {
        shotKind,
        position: [tx * 0.55 + 2.0, 17.0, tz * 0.55 + 6.6],
        lookAt: [tx * 0.5, 2.8, tz * 0.5],
      };
    case "rampart":
      return {
        shotKind,
        position: [tx - 8.2, ty + 3.8, tz + 9.0],
        lookAt: [tx, ty + 1.1, tz],
      };
  }
}
