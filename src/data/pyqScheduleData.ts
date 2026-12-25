import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type DailyPyqPdfRecord,
  type DailyPyqScoreLog,
  type DailyPyqTargetMode,
} from "../types/command";
import { addDaysIso, formatShortWeekdayDate } from "../utils/commandDates";

export const PYQ_START_DATE_ISO = "2026-12-25";
export const PYQ_TOTAL_DAYS = 30; // Dec 25, 2026 -> Jan 23, 2027 (covers Phase 1, PB-2 Window, Phase 3)

export type PyqPhaseId = "phase1" | "phase2" | "phase3";

export interface PyqPhaseMeta {
  id: PyqPhaseId;
  label: string;
  shortLabel: string;
  dateRangeLabel: string;
  timingNote: string;
}

export const PYQ_PHASES: PyqPhaseMeta[] = [
  {
    id: "phase1",
    label: "Phase 1: Year-End PYQ Sprint",
    shortLabel: "Phase 1 · Dec 25–Jan 4",
    dateRangeLabel: "Dec 25, 2026 – Jan 4, 2027",
    timingNote: "Full-day 5-subject rotation (08:30 AM – 06:45 PM) aligned to 10:30 AM CBSE exam clock",
  },
  {
    id: "phase2",
    label: "Phase 2: Pre-Board 2 Window",
    shortLabel: "Phase 2 PB-2 · Jan 5–13",
    dateRangeLabel: "Jan 5 – Jan 13, 2027",
    timingNote: "Post-exam afternoon & evening PYQ timings (02:30 PM – 08:45 PM) around morning PB-2 papers",
  },
  {
    id: "phase3",
    label: "Phase 3: Final Board Drills",
    shortLabel: "Phase 3 · Jan 14–23",
    dateRangeLabel: "Jan 14 – Jan 23, 2027",
    timingNote: "Morning-anchored 5-subject full-paper & speed drills (08:30 AM – 06:45 PM)",
  },
];

// Exact 18 archive History PYQ paper filenames preserved in sequence across sprint days
export const HISTORY_ARCHIVE_FILENAMES: string[] = [
  "2385-1_61-1-1_History.pdf",
  "2386-1_61-2-1_History.pdf",
  "61-3-1_History.pdf",
  "61-4-1_History.pdf",
  "61-5-1_History.pdf",
  "61-1-1 (History).pdf",
  "61-2-1 (History).pdf",
  "61-4-1_HISTORY.pdf",
  "61-5-1_HISTORY.pdf",
  "61-6-1_HISTORY.pdf",
  "61-7-1_HISTORY.pdf",
  "61-1-1_History.pdf",
  "61-2-1_History.pdf",
  "61-3-1_History.pdf",
  "61-1-1 History.pdf",
  "61-2-1 History.pdf",
  "61-3-1 History.pdf",
  "61-4-1 History.pdf",
];

export interface DailySlotTimingTemplate {
  slotOrder: number;
  subjectId: BoardsSubjectId;
  timeWindow: string;
  startMinutesFromMidnight: number;
  endMinutesFromMidnight: number;
  durationMinutes: number;
  focusRole: string;
}

// Non-PB2 days: balanced 5-subject schedule starting 8:30 AM (History and Pol Sci separated by 6+ hours)
const STANDARD_DAY_TIMINGS: DailySlotTimingTemplate[] = [
  {
    slotOrder: 1,
    subjectId: "pe",
    timeWindow: "08:30 AM – 09:30 AM",
    startMinutesFromMidnight: 510,
    endMinutesFromMidnight: 570,
    durationMinutes: 60,
    focusRole: "Morning Warm-Up Set",
  },
  {
    slotOrder: 2,
    subjectId: "history",
    timeWindow: "10:00 AM – 11:15 AM",
    startMinutesFromMidnight: 600,
    endMinutesFromMidnight: 675,
    durationMinutes: 75,
    focusRole: "Peak Board Window",
  },
  {
    slotOrder: 3,
    subjectId: "geography",
    timeWindow: "12:00 PM – 01:00 PM",
    startMinutesFromMidnight: 720,
    endMinutesFromMidnight: 780,
    durationMinutes: 60,
    focusRole: "Midday Map & Data Set",
  },
  {
    slotOrder: 4,
    subjectId: "english",
    timeWindow: "03:30 PM – 04:30 PM",
    startMinutesFromMidnight: 930,
    endMinutesFromMidnight: 990,
    durationMinutes: 60,
    focusRole: "Afternoon Language Set",
  },
  {
    slotOrder: 5,
    subjectId: "polsci",
    timeWindow: "05:30 PM – 06:45 PM",
    startMinutesFromMidnight: 1050,
    endMinutesFromMidnight: 1125,
    durationMinutes: 75,
    focusRole: "Evening Humanities Set",
  },
];

// Phase 2 (Jan 5–13 Pre-Board 2 Window): shifted to afternoon/evening so 10:30 AM exam window stays clear
const EXAM_WINDOW_DAY_TIMINGS: DailySlotTimingTemplate[] = [
  {
    slotOrder: 1,
    subjectId: "pe",
    timeWindow: "02:30 PM – 03:20 PM",
    startMinutesFromMidnight: 870,
    endMinutesFromMidnight: 920,
    durationMinutes: 50,
    focusRole: "Post-Exam Quick Set",
  },
  {
    slotOrder: 2,
    subjectId: "geography",
    timeWindow: "03:35 PM – 04:30 PM",
    startMinutesFromMidnight: 935,
    endMinutesFromMidnight: 990,
    durationMinutes: 55,
    focusRole: "Afternoon Recall Set",
  },
  {
    slotOrder: 3,
    subjectId: "history",
    timeWindow: "04:45 PM – 05:45 PM",
    startMinutesFromMidnight: 1005,
    endMinutesFromMidnight: 1065,
    durationMinutes: 60,
    focusRole: "Evening Core Set",
  },
  {
    slotOrder: 4,
    subjectId: "english",
    timeWindow: "06:30 PM – 07:20 PM",
    startMinutesFromMidnight: 1110,
    endMinutesFromMidnight: 1160,
    durationMinutes: 50,
    focusRole: "Light Passage & Prose",
  },
  {
    slotOrder: 5,
    subjectId: "polsci",
    timeWindow: "07:45 PM – 08:45 PM",
    startMinutesFromMidnight: 1185,
    endMinutesFromMidnight: 1245,
    durationMinutes: 60,
    focusRole: "Night Wrap-Up Set",
  },
];

export interface DailyPyqSlot {
  slotKey: string; // `${date}::${subjectId}`
  dayNumber: number;
  date: string; // YYYY-MM-DD
  weekdayDate: string;
  phaseId: PyqPhaseId;
  slotOrder: number;
  subjectId: BoardsSubjectId;
  subjectCode: string;
  subjectName: string;
  shortName: string;
  accentHex: string;
  timeWindow: string;
  startMinutesFromMidnight: number;
  endMinutesFromMidnight: number;
  durationMinutes: number;
  focusRole: string;
  setLabel: string;
  paperCode: string;
  expectedFilename: string;
  defaultTargetMode: DailyPyqTargetMode;
  defaultMaxMarks: number;
}

export interface DailyPyqDayGroup {
  dayNumber: number;
  date: string;
  weekdayDate: string;
  phaseId: PyqPhaseId;
  phaseLabel: string;
  preBoard2ExamSubject?: BoardsSubjectId;
  slots: DailyPyqSlot[];
}

export interface BuiltinPyqSamplePrompt {
  subjectId: BoardsSubjectId;
  section: string;
  marks: number;
  question: string;
  markingKey: string[];
}

export const BUILTIN_PYQ_BANK: Record<BoardsSubjectId, BuiltinPyqSamplePrompt[]> = {
  history: [
    {
      subjectId: "history",
      section: "3 Marks · Theme I (Bricks, Beads & Bones)",
      marks: 3,
      question:
        "Explain how archaeologists reconstruct Harappan dietary practices and social differences using material remains.",
      markingKey: [
        "Archaeo-botanists study charred grains (wheat, barley, lentil, sesame, millets in Gujarat); rice finds were rare.",
        "Archaeo-zoologists identify bones of cattle, sheep, goat, pig alongside wild boar, deer, and gharial.",
        "Burials (simple pits vs brick-lined graves) and rare vs utilitarian artefacts (faience pots, hoards) trace hierarchy.",
      ],
    },
    {
      subjectId: "history",
      section: "8 Marks · Theme II & III (Kings, Farmers & Towns)",
      marks: 8,
      question:
        "Analyse the main sources used to reconstruct Mauryan administration and explain Ashoka's concept of Dhamma.",
      markingKey: [
        "Sources: Indica by Megasthenes (six-committee military board), Kautilya's Arthashastra, Buddhist/Jaina texts, and Ashokan pillar/rock edicts.",
        "Five major political centres: Pataliputra (capital) plus provincial centres Taxila, Ujjayini, Tosali, and Suvarnagiri.",
        "Dhamma principles: respect toward elders, generosity toward Brahmanas and ascetics, kindness to slaves/servants, and tolerance for all sects enforced by Dhamma Mahamattas.",
      ],
    },
    {
      subjectId: "history",
      section: "4 Marks · Theme III (Rebels & Framing the Constitution)",
      marks: 4,
      question:
        "Why did the 1857 revolt acquire deep popular participation in Awadh? Contrast this with the Constitutional debates on strong federalism.",
      markingKey: [
        "Awadh annexation (1856) displaced Nawab Wajid Ali Shah; Summary Settlement stripped taluqdars of land and hurt Bengal Army sepoys ('nursery of the Bengal Army').",
        "Constituent Assembly consensus: Nehru, Ambedkar & Gopalaswami Ayyangar argued a strong Centre was essential to curb communal division and plan economic recovery.",
      ],
    },
  ],
  polsci: [
    {
      subjectId: "polsci",
      section: "4 Marks · Contemporary World Politics Ch. 1",
      marks: 4,
      question:
        "Examine the consequences of Shock Therapy in post-Soviet republics after 1991.",
      markingKey: [
        "90% of state industries in Russia were privatised cheaply ('largest garage sale in history').",
        "Value of the Ruble fell dramatically; hyperinflation wiped out public savings and collective farms broke down.",
        "Democratic institutions weakened as authoritarian presidencies emerged across Central Asia and mafia/oligarchs controlled wealth.",
      ],
    },
    {
      subjectId: "polsci",
      section: "6 Marks · Politics in India Since Independence",
      marks: 6,
      question:
        "Describe the three challenges faced by independent India in 1947 and evaluate Sardar Patel's integration of Princely States.",
      markingKey: [
        "Three challenges: shaping a united diverse nation, establishing parliamentary democracy, and ensuring inclusive economic development.",
        "Instrument of Accession convinced almost all 565 princely states before Aug 15, 1947.",
        "Tricky integrations: Junagadh (plebiscite), Hyderabad (Operation Polo, Sept 1948), Manipur (Sept 1949 merger agreement), and Kashmir.",
      ],
    },
    {
      subjectId: "polsci",
      section: "4 Marks · Regional Aspirations & Recent Politics",
      marks: 4,
      question:
        "Identify the four areas of consensus that emerged among major Indian political parties after 1989 despite coalition rivalries.",
      markingKey: [
        "Agreement on New Economic Policies (1991 liberalization reforms).",
        "Acceptance of political and social claims of backward castes (Mandal Commission reservation).",
        "Acceptance of regional parties' crucial role in national governance.",
        "Focus on pragmatic coalition governance rather than strict ideological conformity.",
      ],
    },
  ],
  geography: [
    {
      subjectId: "geography",
      section: "3 Marks · Fundamentals of Human Geography",
      marks: 3,
      question:
        "Distinguish between Environmental Determinism, Possibilism, and Griffith Taylor's Neo-Determinism.",
      markingKey: [
        "Environmental Determinism (naturalisation of humans): physical nature strictly dictates human societies at low tech levels.",
        "Possibilism (humanisation of nature): humans reshape environments and create possibilities via culture and technology.",
        "Neo-Determinism ('Stop and Go'): middle path using traffic light analogy—nature allows growth within ecological limits.",
      ],
    },
    {
      subjectId: "geography",
      section: "5 Marks · Transport & Water Resources",
      marks: 5,
      question:
        "Compare the Rhine Inland Waterway with the North Atlantic 'Big Trunk Route' and evaluate rainwater harvesting models in India.",
      markingKey: [
        "Rhine: navigable 700 km from Rotterdam to Basel, intersects industrial Ruhr coalfield, world's busiest waterway.",
        "Big Trunk Route: links NE USA and NW Europe, carrying one-fourth of global foreign maritime trade.",
        "Watershed & harvesting: Ralegan Siddhi (Maharashtra), Arvary Pani Sansad (Alwar), Neeru-Meeru (AP), and Kunds/Tankas in Rajasthan.",
      ],
    },
    {
      subjectId: "geography",
      section: "3 Marks · India: People & Economy",
      marks: 3,
      question:
        "Account for the four phases of India's population growth between 1901 and 2021.",
      markingKey: [
        "Phase I (1901–1921): Stagnant/negative growth due to epidemics, famines, and high birth/death rates.",
        "Phase II (1921–1951): Steady growth as sanitation and mortality declined while birth rates stayed high.",
        "Phase III (1951–1981): Population explosion driven by rapid fall in death rate post-Independence.",
        "Phase IV (1981–present): Downward growth trend supported by rising female age at marriage and education.",
      ],
    },
  ],
  english: [
    {
      subjectId: "english",
      section: "5 Marks · Kaleidoscope Short Stories & Poetry",
      marks: 5,
      question:
        "Contrast how Gabriel García Márquez's 'I Sell My Dreams' uses magical realism versus John Donne's use of metaphysical conceit in 'A Lecture Upon the Shadow'.",
      markingKey: [
        "Márquez anchors Frau Frieda's eerie prophetic dreams (snake ring, Havana car crash, Vienna household) inside matter-of-fact journalistic prose.",
        "Donne compares growing love to the sun climbing toward noon: morning shadows shrink until pure midday transparency; afternoon shadows lengthen again when deceit enters.",
        "Both texts demand close reading of symbolism (gold snake ring vs shifting shadows).",
      ],
    },
    {
      subjectId: "english",
      section: "5 Marks · Non-Fiction (Freedom / Argumentative Indian)",
      marks: 5,
      question:
        "Explain George Bernard Shaw's argument in 'Freedom' that true liberty requires structured leisure rather than the absence of laws.",
      markingKey: [
        "Master-servant paradox: even masters are enslaved by fashion, respectable appearances, and property duties.",
        "Natural necessities (eating, sleeping) already consume a huge share of daily life.",
        "Traffic laws protect freedom by preventing chaos; real freedom exists when fair work leaves uninterrupted leisure.",
      ],
    },
    {
      subjectId: "english",
      section: "3 Marks · Drama & Applied Grammar",
      marks: 3,
      question:
        "Compare the mirror motif in Tagore's 'Chandalika' with the television screen in Girish Karnad's 'Broken Images', and convert: 'She said to me, \"Did you solve today's paper?\"'",
      markingKey: [
        "In Chandalika, the magic mirror exposes Prakriti's self-consuming desire and breaks her mother's spell; in Broken Images, the TV image interrogates Manjula Nayak's split identity.",
        "Indirect speech: 'She asked me whether/if I had solved that day's paper.'",
      ],
    },
  ],
  pe: [
    {
      subjectId: "pe",
      section: "5 Marks · Unit I & III (Tournaments & Yoga)",
      marks: 5,
      question:
        "Draw the bye calculation formula for a 19-team Knock-Out tournament and list two preventive asanas with contraindications for Hypertension.",
      markingKey: [
        "Total matches = N - 1 = 18; Next power of 2 = 32; Total Byes = 32 - 19 = 13 (Upper Half: 6 byes, Lower Half: 7 byes; Teams: UH = 10, LH = 9).",
        "Hypertension asanas (BP > 140/90): Tadasana and Shavasana calm sympathetic arousal and lower vascular resistance.",
        "Contraindications: avoid vigorous inversions, heavy breath-holding (Kumbhaka), and standing on toes during severe vertigo.",
      ],
    },
    {
      subjectId: "pe",
      section: "4 Marks · Unit VI & VII (Test, Measurement & Injuries)",
      marks: 4,
      question:
        "Write the Harvard Step Test Fitness Index formula and explain the PRICE protocol for acute soft-tissue sprains.",
      markingKey: [
        "Fitness Index (Long Form) = (100 × Test Duration in seconds) ÷ (2 × sum of 3 recovery heartbeats at 1–1.5, 2–2.5, 3–3.5 mins).",
        "PRICE: Protect, Rest, Ice (15–20 mins wrapped), Compression (elastic crepe bandage), Elevation (above heart level).",
      ],
    },
    {
      subjectId: "pe",
      section: "4 Marks · Unit VIII & X (Biomechanics & Training)",
      marks: 4,
      question:
        "Distinguish Class I, II, and III levers in sports actions and compare Fartlek with Interval Training.",
      markingKey: [
        "Levers: Class I (Fulcrum middle — neck flexion / heading), Class II (Load middle — calf raise / sprint push-off), Class III (Effort middle — biceps curl / cricket bat swing; fastest speed).",
        "Fartlek ('Speed Play', Gösta Holmér): unstructured terrain pace variation building both aerobic & anaerobic endurance.",
        "Interval Training (Woldemar Gerschler): alternating high-intensity bursts with incomplete recovery periods.",
      ],
    },
  ],
};

export function getDefaultMaxMarks(subjectId: BoardsSubjectId): number {
  return subjectId === "geography" || subjectId === "pe" ? 70 : 80;
}

export function getPhaseForDate(dateIso: string): PyqPhaseId {
  if (dateIso <= "2027-01-04") return "phase1";
  if (dateIso <= "2027-01-13") return "phase2";
  return "phase3";
}

export function getDailyTimingSlotsForDate(dateIso: string): DailySlotTimingTemplate[] {
  return getPhaseForDate(dateIso) === "phase2" ? EXAM_WINDOW_DAY_TIMINGS : STANDARD_DAY_TIMINGS;
}

function defaultSetCodeForSubject(subjectId: BoardsSubjectId, setNum: number): string {
  switch (subjectId) {
    case "history":
      return `61-${setNum}-1 (027)`;
    case "polsci":
      return `59-${setNum}-1 (028)`;
    case "geography":
      return `64-${setNum}-1 (029)`;
    case "english":
      return `1-${setNum}-1 (001)`;
    case "pe":
      return `75-${setNum}-1 (048)`;
  }
}

export function buildDailyPyqSchedule(
  startIso: string = PYQ_START_DATE_ISO,
  totalDays: number = PYQ_TOTAL_DAYS
): DailyPyqDayGroup[] {
  const days: DailyPyqDayGroup[] = [];
  const pb2ByDate = new Map<string, BoardsSubjectId>(
    SUBJECT_CONFIGS.map((s) => [s.preBoard2Date, s.id])
  );

  let nonExamSprintIndex = 0;

  for (let i = 0; i < totalDays; i += 1) {
    const date = addDaysIso(startIso, i);
    const dayNumber = i + 1;
    const phaseId = getPhaseForDate(date);
    const phaseMeta = PYQ_PHASES.find((p) => p.id === phaseId) ?? PYQ_PHASES[0];
    const timings = getDailyTimingSlotsForDate(date);
    const preBoard2ExamSubject = pb2ByDate.get(date);

    // Track 18 primary History archive series on non-PB2 days, and structured Set names on all other days
    let historyFilename = `History_027_PYQ_Set_${dayNumber}.pdf`;
    if (phaseId !== "phase2" && nonExamSprintIndex < HISTORY_ARCHIVE_FILENAMES.length) {
      historyFilename = HISTORY_ARCHIVE_FILENAMES[nonExamSprintIndex];
      nonExamSprintIndex += 1;
    }

    const slots: DailyPyqSlot[] = timings.map((tpl) => {
      const cfg = SUBJECT_MAP[tpl.subjectId];
      const setCodeNum = ((dayNumber - 1) % 7) + 1;
      const expectedFilename =
        tpl.subjectId === "history"
          ? historyFilename
          : `${cfg.shortName.replace(/\s+/g, "_")}_${cfg.code}_PYQ_Set_${dayNumber}.pdf`;

      return {
        slotKey: `${date}::${tpl.subjectId}`,
        dayNumber,
        date,
        weekdayDate: formatShortWeekdayDate(date),
        phaseId,
        slotOrder: tpl.slotOrder,
        subjectId: tpl.subjectId,
        subjectCode: cfg.code,
        subjectName: cfg.name,
        shortName: cfg.shortName,
        accentHex: cfg.accentHex,
        timeWindow: tpl.timeWindow,
        startMinutesFromMidnight: tpl.startMinutesFromMidnight,
        endMinutesFromMidnight: tpl.endMinutesFromMidnight,
        durationMinutes: tpl.durationMinutes,
        focusRole: tpl.focusRole,
        setLabel: `Day ${dayNumber} · Set 1 (${cfg.shortName})`,
        paperCode: defaultSetCodeForSubject(tpl.subjectId, setCodeNum),
        expectedFilename,
        defaultTargetMode: "2-pyq-drill",
        defaultMaxMarks: getDefaultMaxMarks(tpl.subjectId),
      };
    });

    days.push({
      dayNumber,
      date,
      weekdayDate: formatShortWeekdayDate(date),
      phaseId,
      phaseLabel: phaseMeta.label,
      preBoard2ExamSubject,
      slots,
    });
  }

  return days;
}

export function matchPdfFilenameToSlots(
  rawFilename: string,
  days: DailyPyqDayGroup[],
  alreadyAttachedKeys: Set<string>
): DailyPyqSlot | null {
  const clean = rawFilename.trim().toLowerCase();
  const allSlots = days.flatMap((d) => d.slots);

  // 1. Exact expected filename match
  const exact = allSlots.find((s) => s.expectedFilename.toLowerCase() === clean);
  if (exact) return exact;

  // 2. Normalized filename match (strip punctuation/spaces)
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const normClean = normalize(rawFilename);
  const normMatch = allSlots.find((s) => normalize(s.expectedFilename) === normClean);
  if (normMatch) return normMatch;

  // 3. Match by subject code or keyword + optional day/set number, preferring unattached slot
  let matchedSubject: BoardsSubjectId | null = null;
  if (/(history|027|61[-_ ]?[1-7])/.test(clean)) matchedSubject = "history";
  else if (/(polsci|political|028|59[-_ ]?[1-7])/.test(clean)) matchedSubject = "polsci";
  else if (/(geo|geography|029|64[-_ ]?[1-7])/.test(clean)) matchedSubject = "geography";
  else if (/(eng|english|001)/.test(clean)) matchedSubject = "english";
  else if (/(pe|physical|048|75[-_ ]?[1-7])/.test(clean)) matchedSubject = "pe";

  if (!matchedSubject) return null;

  const dayMatch = clean.match(/day[-_ ]?(\d{1,2})|set[-_ ]?(\d{1,2})/);
  const targetDay = dayMatch ? Number(dayMatch[1] ?? dayMatch[2]) : null;
  if (targetDay) {
    const byDay = allSlots.find(
      (s) => s.subjectId === matchedSubject && s.dayNumber === targetDay
    );
    if (byDay) return byDay;
  }

  return (
    allSlots.find((s) => s.subjectId === matchedSubject && !alreadyAttachedKeys.has(s.slotKey)) ??
    allSlots.find((s) => s.subjectId === matchedSubject) ??
    null
  );
}

export interface PyqAnalyticsSummary {
  totalSlots: number;
  solvedCount: number;
  overallAveragePercent: number | null;
  highestScoreLog: DailyPyqScoreLog | null;
  targetGapPercent: number | null;
  subjectBreakdown: Array<{
    subjectId: BoardsSubjectId;
    shortName: string;
    code: string;
    accentHex: string;
    solvedCount: number;
    averagePercent: number | null;
  }>;
  trendLogs: DailyPyqScoreLog[];
}

export function computePyqAnalytics(
  logs: DailyPyqScoreLog[],
  totalSlots: number,
  targetPercent: number,
  subjectFilter: BoardsSubjectId | "all" = "all"
): PyqAnalyticsSummary {
  const sorted = [...logs].sort((a, b) => a.loggedAt.localeCompare(b.loggedAt));
  const filtered =
    subjectFilter === "all" ? sorted : sorted.filter((l) => l.subjectId === subjectFilter);

  const avg =
    filtered.length > 0
      ? Math.round(
          (filtered.reduce((sum, l) => sum + l.percentage, 0) / filtered.length) * 10
        ) / 10
      : null;

  const highestScoreLog =
    filtered.length > 0
      ? filtered.reduce((best, cur) => (cur.percentage > best.percentage ? cur : best))
      : null;

  const targetGapPercent =
    avg !== null ? Math.round((avg - targetPercent) * 10) / 10 : null;

  const subjectBreakdown = SUBJECT_CONFIGS.map((cfg) => {
    const subLogs = sorted.filter((l) => l.subjectId === cfg.id);
    const subAvg =
      subLogs.length > 0
        ? Math.round(
            (subLogs.reduce((s, l) => s + l.percentage, 0) / subLogs.length) * 10
          ) / 10
        : null;
    return {
      subjectId: cfg.id,
      shortName: cfg.shortName,
      code: cfg.code,
      accentHex: cfg.accentHex,
      solvedCount: subLogs.length,
      averagePercent: subAvg,
    };
  });

  return {
    totalSlots,
    solvedCount: filtered.length,
    overallAveragePercent: avg,
    highestScoreLog,
    targetGapPercent,
    subjectBreakdown,
    trendLogs: filtered,
  };
}

export function findAttachedPdfForSlot(
  slot: DailyPyqSlot,
  pdfs: DailyPyqPdfRecord[]
): DailyPyqPdfRecord | undefined {
  return pdfs.find((p) => p.slotKey === slot.slotKey);
}
