import type { Chapter, Topic } from "../types/history";
import { HISTORY_THEME_4_TOPICS } from "./historyTheme4Topics";
import { HISTORY_REMAINING_TOPICS } from "./chapters/historyRemainingChapters";
import { POL_SCI_CHAPTERS } from "./polSciSyllabus";
import { GEOGRAPHY_CHAPTERS } from "./geographySyllabus";
import { ENGLISH_ELECTIVE_CHAPTERS } from "./englishSyllabus";
import { PHYSICAL_ED_CHAPTERS } from "./physicalEdSyllabus";

export const THEME_1_TOPICS: Topic[] = [
  {
    id: "t1-subsistence",
    number: 1,
    title: "Subsistence Strategies",
    subtitle: "Dietary practices, archaeo-botany, and agrarian technologies",
    timeframe: "c. 2600–1900 BCE",
    sceneKey: "subsistence",
    hotspots: [
      {
        id: "hs-grains",
        label: "Charred Grains & Millets",
        x: 21,
        y: 13,
        dateOrPeriod: "Mature Harappan (c. 2600–1900 BCE)",
        keywords: ["Archaeo-botanists", "Wheat & Barley", "Millets in Gujarat", "Rice (Rare)"],
        primarySource: "Charred grains and seeds recovered from Harappan residential floors",
        examSummary:
          "Archaeo-botanists reconstructed Harappan diet from charred grains: wheat, barley, lentil, chickpea, and sesame were widely cultivated. Millets are concentrated in Gujarat sites, whereas rice finds are relatively rare.",
        hinglishHook: "Yaad rakhna: Gujarat = Millets, baaki jagah Wheat-Barley; Rice bahut rare tha!",
      },
      {
        id: "hs-animals",
        label: "Domesticated & Wild Fauna",
        x: 78,
        y: 13,
        dateOrPeriod: "Mature Harappan",
        keywords: ["Archaeo-zoologists", "Cattle, Sheep, Goat", "Boar, Deer, Gharial"],
        primarySource: "Animal bone assemblages studied by zoo-archaeologists",
        examSummary:
          "Animal bones reveal domesticated cattle, sheep, goat, buffalo, and pig. Bones of wild species like boar, deer, and gharial also occur, alongside fish and fowl—though archaeologists debate whether Harappans hunted wild animals themselves or traded with hunting communities.",
        hinglishHook: "Gharial aur deer ke bones mile — ya toh khud shikaar karte the ya hunters se trade!",
      },
      {
        id: "hs-plough",
        label: "Kalibangan Ploughed Field",
        x: 27,
        y: 48,
        dateOrPeriod: "Early Harappan Level at Kalibangan",
        keywords: ["Kalibangan (Rajasthan)", "Two Right-Angled Furrows", "Terracotta Plough (Cholistan & Banawali)"],
        primarySource: "Excavated ploughed field at Kalibangan; terracotta plough models at Cholistan & Banawali",
        examSummary:
          "Representations on seals and terracotta sculpture indicate bull-drawn ploughing. Terracotta models of the plough were found in Cholistan and Banawali (Haryana). At Kalibangan (Rajasthan), two sets of furrows at right angles suggest two different crops were grown together.",
        hinglishHook: "Kalibangan = 90° double furrows (ek saath 2 crops); Cholistan & Banawali = terracotta plough!",
      },
      {
        id: "hs-canals",
        label: "Shortughai Canals & Dholavira",
        x: 73,
        y: 48,
        dateOrPeriod: "c. 2600–1900 BCE",
        keywords: ["Shortughai (Afghanistan)", "Irrigation Canals", "Dholavira Water Reservoirs", "Saddle Querns"],
        primarySource: "Canal traces at Shortughai; stepped stone water reservoirs at Dholavira (Gujarat)",
        examSummary:
          "Because most Harappan sites lay in semi-arid regions, irrigation was essential. Traces of canals exist at Shortughai (Afghanistan), though not in Punjab or Sind (where silting may have erased them). Water reservoirs at Dholavira (Gujarat) stored water for agriculture, and saddle querns processed grain.",
        hinglishHook: "Shortughai mein canals, Dholavira mein giant stone tanks — semi-arid farming ka smart jugaad!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t1-1",
        hotspotId: "hs-grains",
        highlightTag: "Archaeo-botany & Diet",
        hinglishText:
          "Chalo Harappan diet decode karte hain! Archaeo-botanists ko charred grains mile hain — wheat, barley, lentil, chickpea aur sesame common the. Gujarat mein millets zyada mile, par rice kaafi rare tha!",
      },
      {
        id: "cue-t1-2",
        hotspotId: "hs-animals",
        highlightTag: "Archaeo-zoology",
        hinglishText:
          "Ab protein source dekho! Zoo-archaeologists ne cattle, sheep, goat, buffalo aur pig ke domesticated bones identify kiye. Saath hi wild boar, deer, gharial aur fish ke bones bhi mile hain.",
      },
      {
        id: "cue-t1-3",
        hotspotId: "hs-plough",
        highlightTag: "Ploughing Tech",
        hinglishText:
          "Farming technology super smart thi yaar! Cholistan aur Banawali se terracotta plough models mile, aur Kalibangan mein 90 degrees par criss-cross furrows mile — matlab ek saath do crops ugaate the!",
      },
      {
        id: "cue-t1-4",
        hotspotId: "hs-canals",
        highlightTag: "Irrigation Systems",
        hinglishText:
          "Kyunki zyadaatar sites semi-arid zone mein thi, irrigation zaroori tha. Shortughai Afghanistan mein canals ke traces mile, aur Dholavira Gujarat mein water store karne ke liye huge stone reservoirs banaye gaye!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Archaeo-botanists", definition: "Specialists who study ancient plant remains (charred grains and seeds)." },
        { term: "Archaeo-zoologists", definition: "Specialists who study animal bone remains to reconstruct domestication and diet." },
        { term: "Saddle Querns", definition: "Hard gritty rock grinding stones (made of igneous rock/sandstone) used to grind cereals." },
      ],
      importantDates: [
        { date: "c. 2600–1900 BCE", event: "Mature Harappan Culture flourishing phase across Indus basin" },
      ],
      primarySources: [
        "Terracotta plough models — Cholistan & Banawali (Haryana)",
        "Ploughed field with right-angled furrows — Kalibangan (Rajasthan)",
        "Canal traces — Shortughai (Afghanistan); Water reservoirs — Dholavira (Gujarat)",
      ],
      hinglishRecallHook: "CBK-SD Trick: Cholistan & Banawali (Plough), Kalibangan (Double Furrows), Shortughai (Canals), Dholavira (Reservoirs).",
      fiveMarkBlueprint: {
        question: "Explain the agricultural technologies and subsistence strategies of the Harappan people.",
        intro: "Mature Harappan culture shared subsistence elements with Early Harappan societies, combining diverse plant cultivation, animal husbandry, and region-specific irrigation.",
        points: [
          "Grains & Plants (Archaeo-botany): Wheat, barley, lentil, chickpea, and sesame were widespread; millets were prominent in Gujarat, while rice remained relatively rare.",
          "Animal Husbandry (Archaeo-zoology): Domesticated cattle, sheep, goat, buffalo, and pig bones alongside wild species like boar, deer, gharial, fish, and fowl.",
          "Ploughing Evidence: Bull depictions and terracotta plough models from Cholistan and Banawali (Haryana) prove ox-drawn cultivation.",
          "Multi-cropping at Kalibangan: Two sets of furrows intersecting at right angles in an Early Harappan field show two crops grown simultaneously.",
          "Irrigation & Storage: Canal traces at Shortughai (Afghanistan), probable well irrigation, and stepped water reservoirs at Dholavira (Gujarat) for semi-arid agriculture.",
        ],
        conclusion: "Thus, Harappans adapted sophisticated farming and water-conservation methods tailored to varied ecological zones.",
      },
    },
  },
  {
    id: "t2-mohenjodaro",
    number: 2,
    title: "Mohenjodaro: A Planned Urban Centre",
    subtitle: "Citadel vs. Lower Town, 90° grid drainage, and domestic privacy",
    timeframe: "c. 2600–1900 BCE",
    sceneKey: "mohenjodaro",
    hotspots: [
      {
        id: "hs-citadel",
        label: "The Citadel & Great Bath",
        x: 20,
        y: 14,
        dateOrPeriod: "Mature Harappan Urban Phase",
        keywords: ["Smaller & Higher", "Mud-brick Platforms", "Great Bath (Gypsum Mortar)", "Warehouse"],
        primarySource: "Western mound of Mohenjodaro; Great Bath rectangular tank with north/south steps",
        examSummary:
          "The Citadel was smaller but elevated on mud-brick platforms and walled off from the Lower Town. It housed special public structures: the Warehouse (brick lower portion, decayed wooden superstructure) and the Great Bath—watertight using bricks on edge and gypsum mortar, likely used for ritual bathing.",
        hinglishHook: "Citadel = Chhota par Ooncha VIP public zone (Warehouse + Gypsum-sealed Great Bath)!",
      },
      {
        id: "hs-lowertown",
        label: "Lower Town & 1:2:4 Bricks",
        x: 82,
        y: 24,
        dateOrPeriod: "Standardized Brick Ratio",
        keywords: ["Larger & Lower", "1:2:4 Brick Ratio", "Foundation Platforms", "Labour Mobilisation"],
        primarySource: "Standardized sun-dried and baked bricks across Harappan settlements",
        examSummary:
          "The Lower Town was much larger, walled, and built atop massive mud-brick foundation platforms. All Harappan settlements used standardized bricks where length was 4x height and breadth was 2x height (1:2:4 ratio), proving centralized planning and large-scale labour mobilisation.",
        hinglishHook: "Har brick ka ratio 1:2:4 — Jammu se Gujarat tak same blueprint, zero jugaad!",
      },
      {
        id: "hs-drainage",
        label: "90° Grid & Covered Drains",
        x: 52,
        y: 64,
        dateOrPeriod: "Planned Street-First Layout",
        keywords: ["Grid Pattern (90°)", "Streets & Drains First", "Loose Bricks for Cleaning", "Sumps / Cesspits"],
        primarySource: "Covered street drains and house drain outlets excavated across Mohenjodaro",
        examSummary:
          "Streets and drains were laid out first before houses were built along them in an approximate Grid Pattern intersecting at right angles. Every house had at least one wall along a street so domestic waste water flowed into street drains covered with removable loose bricks or limestone slabs.",
        hinglishHook: "Pehle road aur drain bana, phir ghar! Loose brick hatao aur drain clean — aaj ke smart cities fail!",
      },
      {
        id: "hs-domestic",
        label: "Courtyard & Privacy Design",
        x: 66,
        y: 24,
        dateOrPeriod: "Domestic Architecture",
        keywords: ["Central Courtyard", "No Ground-Level Windows", "Brick Bathroom", "Approx. 700 Wells"],
        primarySource: "Lower Town residential blocks (e.g., House VIII in HR area) and ~700 wells",
        examSummary:
          "Houses centred on a courtyard used for cooking and weaving in hot dry weather. Concern for privacy is evident: exterior ground-level walls had no windows, and the main entrance gave no direct view of the interior. Many houses had private brick-paved bathrooms and wells (~700 wells in Mohenjodaro).",
        hinglishHook: "Ground floor pe zero windows + indirect entrance = full family privacy + 700 wells!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t2-1",
        hotspotId: "hs-citadel",
        highlightTag: "Citadel & Great Bath",
        hinglishText:
          "Dekho yaar, Mohenjodaro do parts mein divided tha! Western side par tha Citadel — chhota par mud-brick platform par ooncha. Yahin Great Bath tha, jo gypsum mortar se watertight banaya gaya tha special ritual bath ke liye!",
      },
      {
        id: "cue-t2-2",
        hotspotId: "hs-lowertown",
        highlightTag: "Lower Town & 1:2:4 Bricks",
        hinglishText:
          "Eastern side par tha Lower Town — area mein bada aur residential. Sabhi buildings platforms par bani thi, aur har brick ka standard ratio 1 is to 2 is to 4 tha!",
      },
      {
        id: "cue-t2-3",
        hotspotId: "hs-drainage",
        highlightTag: "90° Grid Drainage",
        hinglishText:
          "Mohenjodaro ka drainage system aaj ke smart cities ko bhi takkar deta tha! Yahan streets exactly 90 degrees par intersect karti thi — ise Grid Pattern kehte hain. Har ghar ki drain street drain se connect hoti thi, aur upar loose bricks hoti thi cleaning ke liye!",
      },
      {
        id: "cue-t2-4",
        hotspotId: "hs-domestic",
        highlightTag: "Privacy & Wells",
        hinglishText:
          "Gharon ki planning dekho: beech mein courtyard, chaaron taraf rooms, aur ground wall par koi window nahi — full privacy! Har ghar mein brick bathroom aur Mohenjodaro mein lagbhag 700 wells the!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Grid Pattern", definition: "Town layout where roads and streets intersect at right angles (90°), dividing the city into blocks." },
        { term: "Citadel", definition: "Elevated, smaller western fortified sector hosting special public buildings like the Great Bath and Warehouse." },
        { term: "Standardized Bricks (1:2:4)", definition: "Baked/sun-dried bricks with Thickness : Breadth : Length ratio of 1:2:4 across all sites." },
      ],
      importantDates: [
        { date: "c. 2600 BCE", event: "Emergence of planned urban centres at Mohenjodaro and Harappa" },
      ],
      primarySources: [
        "Great Bath (11.88m × 7.01m × 2.43m) sealed with gypsum mortar",
        "Covered street drains with sumps and ~700 brick-lined wells at Mohenjodaro",
      ],
      hinglishRecallHook: "2-Parts + 90°-Grid + 1:2:4 Bricks + 700 Wells + Gypsum Great Bath = Full 8-Mark Urban Answer!",
      fiveMarkBlueprint: {
        question: "Describe the distinctive features of domestic architecture and drainage system of Mohenjodaro.",
        intro: "Mohenjodaro is the best-known Harappan urban centre, divided into an elevated Citadel and a larger Lower Town laid out with remarkable town planning.",
        points: [
          "Streets-First Grid Pattern: Roads and streets were laid out first in an approximate 90° grid before houses were constructed along them.",
          "Efficient Covered Drainage: Every house had at least one street-facing wall to connect domestic drains to main brick-lined channels covered with removable loose bricks/slabs for cleaning.",
          "Courtyard-Centric Homes: Residential houses featured a central courtyard (for cooking and weaving) surrounded by rooms on all sides.",
          "Strict Concern for Privacy: Ground-level exterior walls lacked windows, and main entrances did not offer a direct view of the courtyard.",
          "Water Supply & Sanitation: Each house had a brick-paved bathroom connected to street drains, and many had private wells (~700 wells in Mohenjodaro).",
        ],
        conclusion: "Such uniformity, standardized 1:2:4 bricks, and civic hygiene point to sophisticated urban planning and municipal coordination.",
      },
    },
  },
  {
    id: "t3-social",
    number: 3,
    title: "Tracking Social Differences",
    subtitle: "Burials, hoards, and utilitarian vs. luxurious artefacts",
    timeframe: "c. 2600–1900 BCE",
    sceneKey: "social",
    hotspots: [
      {
        id: "hs-burials",
        label: "Pit & Brick-Lined Burials",
        x: 26,
        y: 13,
        dateOrPeriod: "Harappan Cemeteries (e.g., Cemetery R-37)",
        keywords: ["Pit Burials", "Brick-lined Pits", "Pottery & Ornaments", "Copper Mirrors"],
        primarySource: "Mid-1980s Harappa burial: 3 shell rings, jasper bead & micro-beads near male skull",
        examSummary:
          "Unlike Egypt's massive royal pyramids, Harappans buried the dead in pits—occasionally lined with hollowed-out brick spaces. Some graves contained pottery, jewellery (in both male and female graves), and copper mirrors, suggesting belief in afterlife, though Harappans generally did NOT bury precious wealth with the dead.",
        hinglishHook: "Egypt mein Pyramids the, par Harappa mein simple pits + thodi pottery/ornaments — gold bury nahi karte the!",
      },
      {
        id: "hs-utilitarian",
        label: "Utilitarian Artefacts",
        x: 68,
        y: 22,
        dateOrPeriod: "Everyday Objects",
        keywords: ["Ordinary Materials", "Querns & Pottery", "Needles & Flesh-Rubbers", "Distributed Everywhere"],
        primarySource: "Everyday stone and clay artefacts distributed across all settlement sizes",
        examSummary:
          "Utilitarian artefacts include objects of daily use made easily out of ordinary materials such as stone or clay—querns, pottery, needles, and flesh-rubbers (body scrubbers). These are found uniformly distributed throughout both large and small settlements.",
        hinglishHook: "Utilitarian = Daily use sasta saman (quern, needle, flesh-rubber) jo har ghar mein milta hai!",
      },
      {
        id: "hs-luxuries",
        label: "Luxurious Artefacts (Faience)",
        x: 72,
        y: 56,
        dateOrPeriod: "Rare & Complex Tech",
        keywords: ["Faience Pots", "Non-local Materials", "Complex Technology", "Mohenjodaro & Harappa Only"],
        primarySource: "Miniature faience pots (ground sand/silica + colour + gum, fired); rare spindle whorls",
        examSummary:
          "Archaeologists classify objects as luxuries if they are rare, made from costly non-local materials, or require complicated technologies—such as miniature pots of faience (silica mixed with colour and gum, then fired). They are concentrated in big cities like Mohenjodaro and Harappa and rare in small sites like Kalibangan.",
        hinglishHook: "Faience ke chhote pots = costly + tough tech! Sirf big cities (Mohenjodaro/Harappa) mein mile, Kalibangan mein nahi!",
      },
      {
        id: "hs-hoards",
        label: "Hidden Jewellery Hoards",
        x: 26,
        y: 62,
        dateOrPeriod: "Stored Wealth",
        keywords: ["Hoards", "Containers / Pots", "Gold & Precious Jewellery", "Not in Circulation"],
        primarySource: "Precious gold and ornament hoards recovered inside earthen/metal pots",
        examSummary:
          "Objects of daily use are spread widely, whereas gold jewellery and precious objects were carefully stored inside containers like pots—called hoards—when not in circulation, often hidden by people in the hope of retrieving them later.",
        hinglishHook: "Hoards = Ghar ke matke mein chhupa ke rakha gold/jewellery jo wapas nikaalne ke liye rakha gaya!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t3-1",
        hotspotId: "hs-burials",
        highlightTag: "Studying Burials",
        hinglishText:
          "Social inequality samajhne ke liye archaeologists sabse pehle burials check karte hain! Egypt ke pyramids ke opposite, Harappa mein dead ko pits mein rakha jaata tha. Kuch pits brick-lined the, aur kuch graves mein pottery aur copper mirrors mile — par precious gold bury nahi karte the.",
      },
      {
        id: "cue-t3-2",
        hotspotId: "hs-utilitarian",
        highlightTag: "Utilitarian Objects",
        hinglishText:
          "Doosra tareeka hai artefacts ko divide karna! Utilitarian objects matlab roz ke kaam ki cheezein jaise querns, pottery, needles aur flesh-rubbers — yeh stone ya clay se bante the aur har settlement mein har jagah milte hain.",
      },
      {
        id: "cue-t3-3",
        hotspotId: "hs-luxuries",
        highlightTag: "Luxuries & Faience",
        hinglishText:
          "Luxuries woh hoti thi jo rare ho ya tough technology se bane — jaise Faience ke chhote pots, jo silica aur gum ko fire karke bante the! Yeh sirf bade cities Mohenjodaro aur Harappa mein zyada mile, chhote Kalibangan mein bahut kam.",
      },
      {
        id: "cue-t3-4",
        hotspotId: "hs-hoards",
        highlightTag: "Hoards in Pots",
        hinglishText:
          "Aur jab gold ki baat aaye, toh Harappans use matke ya pots mein chhupa kar rakhte the — inhe Hoards kehte hain, jo shayad logon ne emergency ke liye store kiya aur kabhi wapas nahi le paaye!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Faience", definition: "An artificial glazed material made of ground sand/silica mixed with colour and a gum, then fired; considered a luxury." },
        { term: "Utilitarian Artefacts", definition: "Everyday objects made easily from ordinary materials like clay or stone (e.g., querns, needles, flesh-rubbers)." },
        { term: "Hoards", definition: "Precious objects such as jewellery or metalware kept carefully inside containers like pots." },
      ],
      importantDates: [
        { date: "Mid-1980s CE", event: "Harappa burial excavation revealing 3 shell rings, jasper bead & micro-beads near a male skull" },
      ],
      primarySources: [
        "Cemetery burials at Harappa (shell rings, jasper bead, copper mirrors)",
        "Faience pots concentrated at Mohenjodaro & Harappa vs. absence at Kalibangan",
      ],
      hinglishRecallHook: "2 Strategies = Burials + Artefacts (Utilitarian vs Luxury). Luxury matlab Faience in Big Cities!",
      fiveMarkBlueprint: {
        question: "How do archaeologists track social and economic differences among the Harappans?",
        intro: "Archaeologists use two primary strategies—studying burial practices and classifying everyday versus luxury artefacts—to infer social hierarchy in Harappan society.",
        points: [
          "Pit & Brick-Lined Burials: Most burials were simple pits, though some had brick-lined hollow spaces, possibly indicating variation in status.",
          "Grave Goods & Restraint: Pottery, copper mirrors, and ornaments (e.g., shell rings and jasper beads found near a male skull at Harappa) appear in graves, but precious wealth was rarely buried.",
          "Utilitarian Artefacts: Everyday objects of clay and stone—querns, pottery, needles, flesh-rubbers—are spread uniformly across all settlements.",
          "Luxurious Artefacts: Rare or technologically complex items like miniature faience pots and gold jewellery are concentrated in large cities (Mohenjodaro, Harappa) and scarce in smaller towns (Kalibangan).",
          "Hoards: Valuable jewellery and metal objects were stored safely inside ceramic pots rather than discarded or buried with the dead.",
        ],
        conclusion: "Together, burial variations and uneven distribution of luxury goods suggest clear socio-economic differentiation without extreme royal ostentation.",
      },
    },
  },
  {
    id: "t4-craft",
    number: 4,
    title: "Finding Out About Craft Production",
    subtitle: "Chanhudaro workshop, carnelian bead-making, and waste indicators",
    timeframe: "c. 2600–1900 BCE",
    sceneKey: "craft",
    hotspots: [
      {
        id: "hs-chanhudaro",
        label: "Chanhudaro Craft Hub (<7 ha)",
        x: 19,
        y: 62,
        dateOrPeriod: "Tiny Specialized Settlement",
        keywords: ["Chanhudaro (< 7 ha)", "Mohenjodaro (125 ha)", "Beads, Shell, Seals, Weights"],
        primarySource: "Chanhudaro excavations revealing dense craft workshops",
        examSummary:
          "Compared to Mohenjodaro (125 hectares), Chanhudaro was a tiny settlement (< 7 hectares) almost exclusively devoted to craft production—including bead-making, shell-cutting, metal-working, seal-making, and weight-making.",
        hinglishHook: "Chanhudaro sirf 7 hectares ka tha par poora ka poora Craft Factory hub tha!",
      },
      {
        id: "hs-carnelian",
        label: "5-Step Carnelian Bead Process",
        x: 24,
        y: 13,
        dateOrPeriod: "Pyrotechnology & Micro-Drilling",
        keywords: ["Yellow Nodule → Firing (Red)", "Chipping & Flaking", "Grinding & Polishing", "Drills (Chanhudaro, Lothal, Dholavira)"],
        primarySource: "Specialized stone drills and half-finished carnelian beads at Chanhudaro, Lothal & Dholavira",
        examSummary:
          "Making red carnelian beads required transforming yellowish raw nodules through firing at multiple stages, chipping into rough shapes, fine flaking, grinding, polishing, and finally drilling with specialized drills (found at Chanhudaro, Lothal, and Dholavira). By contrast, soft steatite paste could easily be moulded into micro-beads.",
        hinglishHook: "Yellow stone ko fire karke Red Carnelian banao → Chip → Flake → Polish → Drill! (CLD = Chanhudaro, Lothal, Dholavira drills)",
      },
      {
        id: "hs-shell",
        label: "Nageshwar & Balakot Shell Centres",
        x: 80,
        y: 62,
        dateOrPeriod: "Coastal Craft Centres",
        keywords: ["Nageshwar & Balakot", "Near Coast", "Shell Bangles, Ladles, Inlay"],
        primarySource: "Shell-working debris at coastal Nageshwar (Gujarat) and Balakot (Pakistan coast)",
        examSummary:
          "Nageshwar and Balakot, both situated near the coast, were specialized centres for making shell objects—including bangles, ladles, and inlay—which were then transported to other settlements.",
        hinglishHook: "Samundar ke paas Nageshwar & Balakot = Shell bangles & ladles ke coastal factories!",
      },
      {
        id: "hs-waste",
        label: "Identifying Centres via Waste",
        x: 50,
        y: 62,
        dateOrPeriod: "Archaeological Methodology",
        keywords: ["Raw Nodules", "Tools & Unfinished Objects", "Rejects & Waste Material"],
        primarySource: "Debris, stone flakes, and broken unfinished beads at workshop sites",
        examSummary:
          "To identify craft production centres, archaeologists look for raw materials (stone nodules, whole shells, copper ore), tools, unfinished objects, rejects, and waste material. Waste is one of the best indicators of craft work—because broken flakes and discards were left right where artisans worked.",
        hinglishHook: "Kachra hi sabse bada clue hai! Waste material & rejects batate hain ki factory yahin thi!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t4-1",
        hotspotId: "hs-chanhudaro",
        highlightTag: "Chanhudaro Craft City",
        hinglishText:
          "Chanhudaro size mein sirf 7 hectares se bhi kam tha — Mohenjodaro ke 125 hectares ke comparison mein tiny! Par yeh poora town bead-making, shell-cutting, seals aur weights banane ka specialized craft hub tha.",
      },
      {
        id: "cue-t4-2",
        hotspotId: "hs-carnelian",
        highlightTag: "Carnelian Bead Pipeline",
        hinglishText:
          "Carnelian bead banana ek art tha! Yellowish raw stone ko fire karke red banate the, phir rough chipping, fine flaking, grinding-polishing, aur last mein specialized drill se hole! Yeh drills Chanhudaro, Lothal aur Dholavira mein mile hain.",
      },
      {
        id: "cue-t4-3",
        hotspotId: "hs-shell",
        highlightTag: "Coastal Shell Workshops",
        hinglishText:
          "Coast ke paas Nageshwar aur Balakot mein shell bangles, ladles aur inlay bante the, jahan se woh baaki Harappan cities mein export hote the.",
      },
      {
        id: "cue-t4-4",
        hotspotId: "hs-waste",
        highlightTag: "Waste as Evidence",
        hinglishText:
          "Archaeologists kaise pakadte hain ki workshop kahan thi? Raw nodules, tools, unfinished pieces aur sabse important — waste material aur rejects dekh kar! Jahan sabse zyada stone flakes aur kachra mila, wahin workshop thi!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Carnelian", definition: "A reddish semi-precious stone obtained by firing yellowish raw nodules at various stages of bead production." },
        { term: "Steatite", definition: "A very soft stone easily carved or made into paste and moulded into tiny micro-beads." },
        { term: "Rejects & Waste", definition: "Broken flakes, failed cores, and discards—the strongest archaeological indicator of a craft production site." },
      ],
      importantDates: [
        { date: "c. 2600–1900 BCE", event: "Peak craft specialization at Chanhudaro, Lothal, Nageshwar, and Balakot" },
      ],
      primarySources: [
        "Specialized bead drills excavated at Chanhudaro, Lothal, and Dholavira",
        "Shell-cutting waste at Nageshwar and Balakot; bead workshops at Chanhudaro",
      ],
      hinglishRecallHook: "CLD = Drills (Chanhudaro, Lothal, Dholavira); NB = Shell (Nageshwar, Balakot); Waste = Top Clue!",
      fiveMarkBlueprint: {
        question: "How do archaeologists identify centres of craft production in the Harappan Civilisation? Explain bead-making techniques.",
        intro: "Chanhudaro, Lothal, Nageshwar, and Balakot showcase remarkable Harappan craft specialization in beads, shell, metal, seals, and weights.",
        points: [
          "Indicators of Craft Centres: Archaeologists look for raw materials (stone nodules, whole shells, copper ore), tools, unfinished objects, rejects, and especially waste material left behind.",
          "Chanhudaro Specialization: Despite being under 7 hectares, Chanhudaro was almost exclusively devoted to bead-making, shell-cutting, metal-working, seal-making, and weight-making.",
          "Steatite Micro-beads: Soft steatite could be powdered into paste and moulded into multiple shapes, speeding up mass production.",
          "Carnelian Bead Process: Yellowish raw stone was fired to turn red, chipped into rough shapes, finely flaked, ground, polished, and perforated using specialized drills (found at Chanhudaro, Lothal, Dholavira).",
          "Coastal Shell Centres: Nageshwar and Balakot near the sea specialized in shell bangles, ladles, and inlay supplied to inland towns.",
        ],
        conclusion: "Standardized techniques and waste-evidence mapping allow historians to reconstruct complex Harappan supply chains and artisan hubs.",
      },
    },
  },
  {
    id: "t5-procurement",
    number: 5,
    title: "Strategies for Procuring Materials",
    subtitle: "Subcontinental expeditions & Oman/Dilmun/Meluhha maritime trade",
    timeframe: "c. 3rd Millennium BCE",
    sceneKey: "procurement",
    hotspots: [
      {
        id: "hs-shortughai",
        label: "Shortughai (Lapis Lazuli)",
        x: 34,
        y: 18,
        dateOrPeriod: "Far-off Afghanistan Colony",
        keywords: ["Shortughai (Afghanistan)", "Lapis Lazuli (Blue Stone)", "Settlement Near Source"],
        primarySource: "Harappan settlement established near lapis lazuli mines in Badakhshan, Afghanistan",
        examSummary:
          "Harappans established settlements directly near key raw materials—most famously Shortughai in far-off Afghanistan, close to the finest source of lapis lazuli, a highly valued blue stone.",
        hinglishHook: "Blue Lapis Lazuli ke liye seedha Afghanistan mein Shortughai colony bana di!",
      },
      {
        id: "hs-khetri",
        label: "Khetri (Copper) & South India (Gold)",
        x: 68,
        y: 44,
        dateOrPeriod: "Expeditions to Local Cultures",
        keywords: ["Khetri (Rajasthan Copper)", "Ganeshwar-Jodhpura Culture", "South India (Gold)", "Lothal (Carnelian)"],
        primarySource: "Ganeshwar-Jodhpura distinctive non-Harappan pottery & copper hoards in Khetri",
        examSummary:
          "Harappans sent expeditions to the Khetri region of Rajasthan for copper and to South India for gold. In Khetri, the Ganeshwar-Jodhpura culture had distinctive non-Harappan pottery and unusual copper wealth—suggesting local communities supplied copper to Harappans. Lothal lay close to Bharuch carnelian.",
        hinglishHook: "Khetri = Copper (Ganeshwar-Jodhpura locals), South India = Gold, Lothal = Carnelian!",
      },
      {
        id: "hs-oman",
        label: "Oman / Magan & Black-Clay Jar",
        x: 20,
        y: 68,
        dateOrPeriod: "3rd Millennium BCE Maritime Link",
        keywords: ["Magan (Oman)", "Nickel Traces in Copper", "Black-Clay Coated Harappan Jar"],
        primarySource: "Harappan jar coated with thick black clay at Omani sites; chemical nickel traces",
        examSummary:
          "Recent archaeological finds indicate Harappan copper also came from Oman (Magan in Mesopotamian texts). Both Omani copper and Harappan artefacts share traces of nickel, proving common origin. A distinctive Harappan jar coated with thick black clay (to prevent liquid percolation) was found in Oman.",
        hinglishHook: "Oman (Magan) aur Harappa ke copper mein same Nickel trace + Black-clay coated Harappan jar mila!",
      },
      {
        id: "hs-mesopotamia",
        label: "Dilmun & Meluhha (Mesopotamia)",
        x: 16,
        y: 36,
        dateOrPeriod: "Mesopotamian Cuneiform Texts",
        keywords: ["Dilmun (Bahrain)", "Meluhha (Harappan Region)", "Land of Seafarers", "Haja-Bird (Peacock)"],
        primarySource: "Mesopotamian cuneiform tablets mentioning Dilmun, Magan, Meluhha & haja-bird",
        examSummary:
          "Mesopotamian texts from the 3rd millennium BCE refer to copper from Magan and trade with Dilmun (Bahrain) and Meluhha (likely the Harappan region). They list Meluhha's carnelian, lapis lazuli, copper, gold, and wood, call it a 'land of seafarers', and mention the 'haja-bird' (peacock).",
        hinglishHook: "Mesopotamia wale humein 'Meluhha' kehte the — Land of Seafarers aur Haja-bird matlab Peacock!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t5-1",
        hotspotId: "hs-shortughai",
        highlightTag: "Colonies Near Sources",
        hinglishText:
          "Raw material laane ki teen smart strategies thi! Pehli: source ke paas hi colony bana do — jaise Afghanistan mein Shortughai, blue Lapis Lazuli ke liye; aur Gujarat mein Nageshwar-Balakot shell aur Lothal carnelian ke liye!",
      },
      {
        id: "cue-t5-2",
        hotspotId: "hs-khetri",
        highlightTag: "Khetri & South India",
        hinglishText:
          "Doosri strategy: expeditions bhejo! Rajasthan ke Khetri se copper aata tha — jahan Ganeshwar-Jodhpura culture ke log rehte the — aur South India se Gold mangwaya jaata tha.",
      },
      {
        id: "cue-t5-3",
        hotspotId: "hs-oman",
        highlightTag: "Oman (Magan) Connection",
        hinglishText:
          "Teesri strategy: international sea trade! Oman, jise Mesopotamian texts mein Magan kehte hain, wahan se copper aata tha — proof hai dono mein common Nickel traces aur Oman mein mila Harappan black-clay coated jar!",
      },
      {
        id: "cue-t5-4",
        hotspotId: "hs-mesopotamia",
        highlightTag: "Dilmun & Meluhha Texts",
        hinglishText:
          "Mesopotamian cuneiform tablets mein Dilmun (Bahrain), Magan (Oman) aur Meluhha ka zikr hai! Meluhha shayad Harappa hi tha — jahan ke seafarers carnelian, gold aur Haja-bird yaani peacock trade karte the!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Meluhha", definition: "Term in Mesopotamian texts likely referring to the Harappan region, described as a 'land of seafarers'." },
        { term: "Magan & Dilmun", definition: "Mesopotamian names for Oman (source of nickel-trace copper) and Bahrain island (maritime entrepôt)." },
        { term: "Ganeshwar-Jodhpura Culture", definition: "Non-Harappan culture in Khetri (Rajasthan) known for distinctive pottery and rich copper objects." },
      ],
      importantDates: [
        { date: "3rd Millennium BCE", event: "Mesopotamian cuneiform records documenting trade with Dilmun, Magan, and Meluhha" },
      ],
      primarySources: [
        "Black-clay coated Harappan jar found at Omani sites; nickel chemical analysis",
        "Mesopotamian texts praising Meluhha's carnelian, lapis lazuli, copper, gold & haja-bird (peacock)",
      ],
      hinglishRecallHook: "3 Strategies = Settlements (Shortughai/Nageshwar) + Expeditions (Khetri/South India) + Sea Trade (Magan-Dilmun-Meluhha).",
      fiveMarkBlueprint: {
        question: "Explain the strategies adopted by Harappans to procure raw materials for craft production, including distant contacts.",
        intro: "Harappan craft centres relied on diverse local and subcontinental materials obtained through settlements near sources, expeditions, and overseas maritime networks.",
        points: [
          "Establishing Settlements Near Sources: Nageshwar and Balakot for shell; Shortughai (Afghanistan) for lapis lazuli; Lothal near Bharuch carnelian and Rajasthan steatite/metal.",
          "Sending Expeditions: Expeditions to the Khetri region of Rajasthan (linking with the copper-rich Ganeshwar-Jodhpura culture) and to South India for gold.",
          "Evidence from Oman (Magan): Shared nickel traces in Omani copper and Harappan artefacts, plus a thick black-clay coated Harappan jar found in Oman.",
          "Mesopotamian Texts (3rd Millennium BCE): Mention contact with Dilmun (Bahrain), Magan (Oman), and Meluhha (Harappan region), praising its carnelian, lapis lazuli, copper, gold, and wood.",
          "Cultural & Maritime Seals: Harappan weights, dice, beads, humped-bull cylinder seals, and descriptions of Meluhha as a 'land of seafarers' with the haja-bird (peacock).",
        ],
        conclusion: "Thus, Harappans operated an integrated land-and-sea procurement network stretching from Afghanistan and South India to Oman and Mesopotamia.",
      },
    },
  },
  {
    id: "t6-seals",
    number: 6,
    title: "Seals, Script, Weights & Authority",
    subtitle: "Unicorn steatite seals, right-to-left script, binary chert weights & Priest-King",
    timeframe: "c. 2600–1900 BCE",
    sceneKey: "seals",
    hotspots: [
      {
        id: "hs-sealing",
        label: "Seals & Clay Sealings",
        x: 24,
        y: 67,
        dateOrPeriod: "Long-Distance Security",
        keywords: ["Steatite Seals", "Clay Sealing", "Tamper-Proof Bag", "Sender Identity"],
        primarySource: "Steatite unicorn seals and clay sealings with cord impressions",
        examSummary:
          "Seals and sealings facilitated long-distance communication. A bag of goods was tied with rope, wet clay affixed to the knot, and a seal pressed onto it. If the sealing arrived intact, the bag had not been tampered with; it also conveyed the sender's identity.",
        hinglishHook: "Clay Sealing = Ancient Amazon tamper-proof tape + Sender ID stamp!",
      },
      {
        id: "hs-script",
        label: "Enigmatic Script (Right → Left)",
        x: 24,
        y: 13,
        dateOrPeriod: "Undeciphered (375–400 Signs)",
        keywords: ["Undeciphered", "375–400 Signs", "Right to Left", "Dholavira Signboard"],
        primarySource: "Short inscriptions (~26 signs max) on seals, jar rims, copper tools & Dholavira signboard",
        examSummary:
          "The Harappan script remains undeciphered. Because it has 375–400 signs (not alphabetical), it was likely logosyllabic. Most inscriptions are short (longest ~26 signs). It was written from right to left—evidenced by wider spacing on the right and cramped letters on the left.",
        hinglishHook: "375–400 signs, abhi tak undeciphered! Right se Left likhte the (right mein gap, left mein cramped)!",
      },
      {
        id: "hs-weights",
        label: "Binary & Decimal Chert Weights",
        x: 72,
        y: 12,
        dateOrPeriod: "Standardized Exchange",
        keywords: ["Cubical Chert Weights", "Unmarked", "Binary Lower (1,2,4,8,16...)", "Decimal Higher"],
        primarySource: "Cubical chert weights and metal scale-pans across Harappan cities",
        examSummary:
          "Exchanges were regulated by a precise system of unmarked cubical weights made of chert stone. Lower denominations followed a binary system (1, 2, 4, 8, 16, 32 up to 12,800) used for weighing jewellery and beads, while higher denominations followed the decimal system.",
        hinglishHook: "Chert ke bina markings wale cubes: chhote Binary (1,2,4,8,16...), bade Decimal!",
      },
      {
        id: "hs-authority",
        label: "Ancient Authority & Priest-King",
        x: 72,
        y: 66,
        dateOrPeriod: "3 Archaeological Views",
        keywords: ["Priest-King Statue", "No Rulers View", "Multiple Rulers View", "Single State (Most Plausible)"],
        primarySource: "Stone 'Priest-King' statue from Mohenjodaro; extraordinary uniformity of artefacts",
        examSummary:
          "Who organized 1:2:4 bricks and settlements? Archaeologists propose three views: (1) No rulers—equal status for all; (2) Separate rulers for Mohenjodaro, Harappa, etc.; (3) A Single State—considered most plausible given uniformity in pottery, seals, weights, and planned towns. The Mohenjodaro 'Priest-King' statue cannot be proven to hold political power.",
        hinglishHook: "3 Theories on King: No Ruler vs Many Rulers vs Single State (Most Plausible due to uniformity)!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t6-1",
        hotspotId: "hs-sealing",
        highlightTag: "Tamper-Proof Sealings",
        hinglishText:
          "Long-distance trade mein trust kaise rakhte the? Samaan ke bag par rope baandh ke geeli clay lagate, aur us par steatite seal dabate the! Agar sealing intact pahunchi, matlab zero tampering aur sender ki identity confirmed!",
      },
      {
        id: "cue-t6-2",
        hotspotId: "hs-script",
        highlightTag: "Right-to-Left Script",
        hinglishText:
          "Harappan script aaj bhi undeciphered mystery hai! Ismein 375 se 400 signs hain, aur yeh Right to Left likhi jaati thi — proof hai ki seals mein right side space wide hai aur left side letters cramped hain!",
      },
      {
        id: "cue-t6-3",
        hotspotId: "hs-weights",
        highlightTag: "Binary Chert Scale",
        hinglishText:
          "Side mein interactive Chert Weight scale try karo! Harappans chert stone ke unmarked cubical weights use karte the — lower denominations binary the (1, 2, 4, 8, 16) beads weigh karne ke liye, aur higher decimal!",
      },
      {
        id: "cue-t6-4",
        hotspotId: "hs-authority",
        highlightTag: "Who Ruled Harappa?",
        hinglishText:
          "Itni uniformity bina ruler ke kaise? Teen theories hain: koi ruler nahi tha, alag-alag cities ke alag rulers the, ya ek Single State — aur NCERT kehta hai Single State sabse plausible lagta hai! Priest-King statue sirf ek nickname hai.",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Sealing", definition: "Wet clay stamped with a seal over a knotted rope on a bag to ensure tamper-proof transit and sender identity." },
        { term: "Chert", definition: "Hard, fine-grained stone used to craft unmarked cubical Harappan weights." },
        { term: "Priest-King", definition: "A stone statue found at Mohenjodaro named by archaeologists drawing parallels with Mesopotamia." },
      ],
      importantDates: [
        { date: "375–400 Signs", event: "Total estimated symbols in the undeciphered right-to-left Harappan script" },
      ],
      primarySources: [
        "Steatite unicorn seals & Dholavira ancient signboard",
        "Cubical chert weights & copper/bronze scale-pans; 'Priest-King' sculpture from Mohenjodaro",
      ],
      hinglishRecallHook: "Seals = Security; Script = 375-400 R→L; Chert = Binary/Decimal; State = Single State most plausible.",
      fiveMarkBlueprint: {
        question: "Discuss the Harappan script, weights system, and archaeological debates regarding ancient authority.",
        intro: "Material uniformity across the Harappan Civilisation highlights standardized communication, measurement, and complex administrative decision-making.",
        points: [
          "Seals & Sealings: Steatite seals pressed onto wet clay secured trade bags against tampering and identified senders.",
          "Enigmatic Script: Containing 375–400 signs (not alphabetical), written right to left (shown by wider right spacing and cramped left ends), and still undeciphered.",
          "Precise Chert Weights: Unmarked cubical chert weights followed binary ratios (1, 2, 4, 8, 16...) in lower denominations for beads/jewellery and decimal in higher ones.",
          "Debate on Authority (Three Views): Some suggest an egalitarian society with no rulers; others suggest multiple regional rulers for Mohenjodaro, Harappa, etc.",
          "Single State Consensus: Most archaeologists find a single state most plausible due to standardized 1:2:4 bricks, uniform weights, and strategic settlements; the 'Priest-King' label remains tentative.",
        ],
        conclusion: "While political titles remain unknown due to the undeciphered script, Harappan civic order clearly relied on strong institutional coordination.",
      },
    },
  },
  {
    id: "t7-decline",
    number: 7,
    title: "The End & Discovery of Harappa",
    subtitle: "1900 BCE decline, Late Harappan shift, and ASI milestones (1924)",
    timeframe: "c. 1900–1800 BCE & 1924 CE",
    sceneKey: "decline",
    hotspots: [
      {
        id: "hs-lateharappan",
        label: "1900 BCE Transformation",
        x: 24,
        y: 22,
        dateOrPeriod: "c. 1900–1800 BCE",
        keywords: ["Cholistan Abandoned", "Gujarat/Haryana/W. UP", "Weights/Seals Vanished", "Late Harappan (Rural)"],
        primarySource: "Disappearance of seals, weights, writing, and long-distance trade after 1900 BCE",
        examSummary:
          "By c. 1800 BCE, most Mature Harappan sites in Cholistan were abandoned while population expanded into new settlements in Gujarat, Haryana, and western UP. In surviving sites, distinctive artefacts—weights, seals, writing, long-distance trade—vanished, house quality fell, and life turned rural ('Late Harappan' / successor cultures).",
        hinglishHook: "1900 BCE ke baad seals-weights-script gayab; log Cholistan chhod ke Gujarat, Haryana, W. UP shift ho gaye!",
      },
      {
        id: "hs-causes",
        label: "Causes & End of Unifying State",
        x: 56,
        y: 22,
        dateOrPeriod: "Environmental & Political Shifts",
        keywords: ["Climate Change", "Deforestation", "Excessive Floods", "Shifting/Drying Rivers", "End of Harappan State"],
        primarySource: "Regional ecological data and uniform collapse of administrative artefacts",
        examSummary:
          "Proposed causes include climatic change, deforestation, excessive floods, shifting/drying up of rivers, and overuse of landscape. Because these explain local collapses rather than the entire zone, historians note that the unifying element—the Harappan state—had come to an end. (George Dales refuted Wheeler's Aryan invasion theory).",
        hinglishHook: "Floods/Deforestation local the, par main breakdown tha 'Unifying Harappan State' ka end!",
      },
      {
        id: "hs-cunningham",
        label: "Cunningham's Confusion (1875)",
        x: 26,
        y: 66,
        dateOrPeriod: "Mid-19th Century",
        keywords: ["Alexander Cunningham", "First DG of ASI", "Chinese Pilgrim Texts", "Missed Harappa's Antiquity"],
        primarySource: "Harappan seal handed to Cunningham; his report in 1875",
        examSummary:
          "Alexander Cunningham, first Director-General of the ASI, relied on Chinese Buddhist pilgrim accounts (4th–7th century CE) and assumed Indian history began with Ganga Valley cities (6th century BCE). Thus, when shown a Harappan seal, he couldn't place it and missed its true antiquity.",
        hinglishHook: "Cunningham sirf Ganga Valley (600 BCE) ke frame mein soch rahe the — isliye Harappan seal samajh nahi paaye!",
      },
      {
        id: "hs-marshall",
        label: "Marshall (1924) & Wheeler (1944)",
        x: 74,
        y: 66,
        dateOrPeriod: "1924 CE & 1944 CE",
        keywords: ["Daya Ram Sahni & R.D. Banerji", "John Marshall (1924)", "3,000 Years Older", "R.E.M. Wheeler (Stratigraphy)"],
        primarySource: "John Marshall's 1924 announcement; R.E.M. Wheeler's stratigraphic excavation method (1944)",
        examSummary:
          "Following finds by Daya Ram Sahni (Harappa) and Rakhal Das Banerji (Mohenjodaro), ASI DG John Marshall announced the discovery of a new civilisation in 1924—leaving India '3,000 years older'. Later, R.E.M. Wheeler (1944) corrected Marshall's horizontal digging mistake by introducing military-precision stratigraphy (digging by layers).",
        hinglishHook: "Sahni + Banerji ne dhunda → Marshall ne 1924 mein announce kiya → Wheeler ne 1944 mein Stratigraphy layi!",
      },
    ],
    narrationCues: [
      {
        id: "cue-t7-1",
        hotspotId: "hs-lateharappan",
        highlightTag: "1900 BCE Decline Slider",
        hinglishText:
          "Neeche 1900 BCE Timeline Slider khiskao aur dekho transformation! 1800 BCE tak Cholistan ke sites khali ho gaye aur log Gujarat, Haryana, Western UP shift hue. Seals, weights, writing aur big structures gayab ho gaye — ise Late Harappan rural phase kehte hain.",
      },
      {
        id: "cue-t7-2",
        hotspotId: "hs-causes",
        highlightTag: "Causes & State Collapse",
        hinglishText:
          "Aakhir hua kya? Climate change, deforestation, floods, aur rivers ka sookhna ya shift hona — yeh sab causes propose hue hain. Par sabse bada point: unifying Harappan state khatam ho gaya! (Aur Dales ne Aryan invasion theory ko reject kiya.)",
      },
      {
        id: "cue-t7-3",
        hotspotId: "hs-cunningham",
        highlightTag: "Cunningham's Mistake",
        hinglishText:
          "Ab discovery ki story suno! ASI ke pehle DG Alexander Cunningham ko Harappan seal mili, par woh Chinese pilgrims ke 6th century BCE timeline mein atke the — isliye woh Harappa ki asli age samajh hi nahi paaye.",
      },
      {
        id: "cue-t7-4",
        hotspotId: "hs-marshall",
        highlightTag: "1924 Announcement & Stratigraphy",
        hinglishText:
          "Phir 1920s mein Daya Ram Sahni aur R.D. Banerji ki discoveries ke baad, John Marshall ne 1924 mein duniya ko bataya ki India ki civilisation 3,000 saal aur purani hai! Baad mein 1944 mein R.E.M. Wheeler ne layer-by-layer Stratigraphy introduce ki!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Late Harappan / Successor Cultures", definition: "Post-1900 BCE phase marked by disappearance of seals, weights, writing, and urban planning; shift to rural lifestyle." },
        { term: "Stratigraphy", definition: "Archaeological method introduced by R.E.M. Wheeler (1944) of excavating along mound layers rather than uniform horizontal lines." },
        { term: "Cunningham's Confusion", definition: "Failure to recognize Harappan seals' antiquity due to relying solely on 6th BCE–7th CE textual frameworks." },
      ],
      importantDates: [
        { date: "c. 1900 BCE", event: "Beginning of Mature Harappan decline & disappearance of unifying artefacts" },
        { date: "1924 CE", event: "John Marshall announces discovery of the Indus Valley Civilisation to the world" },
        { date: "1944 CE", event: "R.E.M. Wheeler becomes ASI DG and introduces stratigraphy" },
      ],
      primarySources: [
        "S.N. Roy's quote: 'Marshall left India three thousand years older than he had found her'",
        "George Dales (1960s) refuting Mortimer Wheeler's Rigvedic 'Aryan Invasion' claim at Mohenjodaro",
      ],
      hinglishRecallHook: "1900 BCE = Rural Shift; Causes = Flood/River/Deforestation + End of State; Discovery = Cunningham missed → Sahni/Banerji → Marshall (1924) → Wheeler (Stratigraphy).",
      fiveMarkBlueprint: {
        question: "What factors led to the decline of the Harappan Civilisation after 1900 BCE, and how did Late Harappan culture differ?",
        intro: "Around 1900 BCE, the Mature Harappan urban network underwent a profound transformation into localized rural 'Late Harappan' cultures.",
        points: [
          "Demographic Shift: By c. 1800 BCE, most sites in Cholistan were abandoned while new rural settlements expanded into Gujarat, Haryana, and western Uttar Pradesh.",
          "Loss of Urban Uniformity: Distinctive Harappan markers—weights, seals, writing, special beads, and long-distance trade—disappeared.",
          "Deterioration in Craft & Architecture: Fewer raw materials were used, house construction quality declined, and no large public structures were built.",
          "Proposed Ecological Causes: Climatic change, deforestation, excessive floods, shifting or drying up of rivers, and overuse of the landscape.",
          "Collapse of Unifying State: Ecological causes alone only explain local abandonments; the abrupt loss of standardized artefacts points to the end of the unifying Harappan state (invasion theories by Wheeler were later refuted by George Dales).",
        ],
        conclusion: "Rather than an overnight catastrophe, the Harappan end was a gradual de-urbanisation marked by the collapse of central authority.",
      },
    },
  },
];

export const INITIAL_SYLLABUS: Chapter[] = [
  // PART I
  {
    id: "ch-1",
    subjectId: "history",
    bookPart: "I",
    bookLabel: "Themes in Indian History · Part I",
    chapterNumber: 1,
    title: "Bricks, Beads and Bones",
    period: "c. 2600–1900 BCE",
    overview: "The Harappan Civilisation — urban planning, subsistence, crafts, trade, script, and decline.",
    isLoaded: true,
    topics: THEME_1_TOPICS,
  },
  {
    id: "ch-2",
    subjectId: "history",
    bookPart: "I",
    bookLabel: "Themes in Indian History · Part I",
    chapterNumber: 2,
    title: "Kings, Farmers and Towns",
    period: "c. 600 BCE–600 CE",
    overview: "Early states and economies — Mahajanapadas, Mauryan Empire, Ashokan Dhamma, and urban centres.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-2"],
  },
  {
    id: "ch-3",
    subjectId: "history",
    bookPart: "I",
    bookLabel: "Themes in Indian History · Part I",
    chapterNumber: 3,
    title: "Kinship, Caste and Class",
    period: "c. 600 BCE–600 CE",
    overview: "Early societies — Critical edition of the Mahabharata, varna, jati, and social mobility.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-3"],
  },
  {
    id: "ch-4",
    subjectId: "history",
    bookPart: "I",
    bookLabel: "Themes in Indian History · Part I",
    chapterNumber: 4,
    title: "Thinkers, Beliefs and Buildings",
    period: "c. 600 BCE–600 CE",
    overview: "Cultural developments — Sanchi Stupa, Buddhism, Jainism, Vedic sacrifices, and Amaravati vs Sanchi.",
    isLoaded: true,
    topics: HISTORY_THEME_4_TOPICS,
  },
  // PART II
  {
    id: "ch-5",
    subjectId: "history",
    bookPart: "II",
    bookLabel: "Themes in Indian History · Part II",
    chapterNumber: 5,
    title: "Through the Eyes of Travellers",
    period: "c. 10th–17th Century",
    overview: "Perceptions of Indian society through Al-Biruni, Ibn Battuta, and François Bernier.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-5"],
  },
  {
    id: "ch-6",
    subjectId: "history",
    bookPart: "II",
    bookLabel: "Themes in Indian History · Part II",
    chapterNumber: 6,
    title: "Bhakti-Sufi Traditions",
    period: "c. 8th–18th Century",
    overview: "Changes in religious beliefs and devotional texts — Alvars, Nayanars, Virashaivas, Kabir, Nanak, and Chishti Sufis.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-6"],
  },
  {
    id: "ch-7",
    subjectId: "history",
    bookPart: "II",
    bookLabel: "Themes in Indian History · Part II",
    chapterNumber: 7,
    title: "An Imperial Capital: Vijayanagara",
    period: "c. 14th–16th Century",
    overview: "Hampi architecture, Nayakas, waterworks, Virupaksha and Vitthala temples, and Colin Mackenzie.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-7"],
  },
  {
    id: "ch-8",
    subjectId: "history",
    bookPart: "II",
    bookLabel: "Themes in Indian History · Part II",
    chapterNumber: 8,
    title: "Peasants, Zamindars and the State",
    period: "c. 16th–17th Century",
    overview: "Agrarian society and the Mughal Empire — Ain-i Akbari, panchayats, forest tribes, and revenue.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-8"],
  },
  // PART III
  {
    id: "ch-9",
    subjectId: "history",
    bookPart: "III",
    bookLabel: "Themes in Indian History · Part III",
    chapterNumber: 9,
    title: "Colonialism and the Countryside",
    period: "c. 18th–19th Century",
    overview: "Exploring official archives — Permanent Settlement, Paharias & Santhals, and the Deccan Riots.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-9"],
  },
  {
    id: "ch-10",
    subjectId: "history",
    bookPart: "III",
    bookLabel: "Themes in Indian History · Part III",
    chapterNumber: 10,
    title: "Rebels and the Raj",
    period: "1857",
    overview: "The Revolt of 1857 — Awadh annexation, rumours, rebel proclamations, and British representations.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-10"],
  },
  {
    id: "ch-11",
    subjectId: "history",
    bookPart: "III",
    bookLabel: "Themes in Indian History · Part III",
    chapterNumber: 11,
    title: "Mahatma Gandhi and the Nationalist Movement",
    period: "1915–1948",
    overview: "Non-Cooperation, Salt Satyagraha (Dandi March), Quit India, and the last heroic days.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-11"],
  },
  {
    id: "ch-12",
    subjectId: "history",
    bookPart: "III",
    bookLabel: "Themes in Indian History · Part III",
    chapterNumber: 12,
    title: "Framing the Constitution",
    period: "1946–1950",
    overview: "Constituent Assembly debates — Objectives Resolution, separate electorates, federalism, and language.",
    isLoaded: true,
    topics: HISTORY_REMAINING_TOPICS["ch-12"],
  },
];

export const ALL_SYLLABUS_CHAPTERS: Chapter[] = [
  ...INITIAL_SYLLABUS,
  ...POL_SCI_CHAPTERS,
  ...GEOGRAPHY_CHAPTERS,
  ...ENGLISH_ELECTIVE_CHAPTERS,
  ...PHYSICAL_ED_CHAPTERS,
];

export const SAMPLE_CHAPTER_JSON_TEMPLATE = {
  chapterId: "ch-2",
  title: "Kings, Farmers and Towns",
  period: "c. 600 BCE–600 CE",
  overview: "Magadha, Ashokan inscriptions, and early urban economies.",
  topics: [
    {
      id: "ch2-t1",
      number: 1,
      title: "Prinsep and Piyadassi",
      subtitle: "Decipherment of Brahmi & Kharosthi scripts (1830s)",
      timeframe: "c. 1830s CE / 3rd Century BCE",
      hotspots: [
        {
          id: "ch2-hs1",
          label: "James Prinsep (1838)",
          x: 30,
          y: 42,
          dateOrPeriod: "1838 CE",
          keywords: ["James Prinsep", "Brahmi", "Kharosthi", "Piyadassi"],
          primarySource: "East India Company mint officer deciphering Ashokan edicts",
          examSummary:
            "In the 1830s, James Prinsep deciphered Brahmi and Kharosthi scripts used in earliest inscriptions and coins, identifying 'Piyadassi' (pleasant to behold) with King Asoka.",
          hinglishHook: "1838 mein James Prinsep ne Brahmi-Kharosthi crack kiya = Piyadassi hi Ashoka hai!",
        },
        {
          id: "ch2-hs2",
          label: "Sixteen Mahajanapadas",
          x: 70,
          y: 48,
          dateOrPeriod: "c. 6th Century BCE",
          keywords: ["Magadha", "Buddhist & Jaina Texts", "Ganas / Sanghas", "Dharmasutras"],
          primarySource: "Early Buddhist and Jaina canonical lists of 16 Mahajanapadas",
          examSummary:
            "The 6th century BCE saw the rise of sixteen mahajanapadas (Vajji, Magadha, Koshala, Kuru, Panchala, Gandhara, Avanti), most ruled by kings while ganas/sanghas were oligarchies.",
          hinglishHook: "6th BCE = Major turning point: Iron plough + 16 Mahajanapadas + Magadha topper!",
        },
      ],
      narrationCues: [
        {
          id: "ch2-cue1",
          hotspotId: "ch2-hs1",
          highlightTag: "Decipherment Breakthrough",
          hinglishText:
            "1830s mein East India Company ke officer James Prinsep ne Brahmi aur Kharosthi scripts decipher ki — aur pata chala ki inscriptions ka 'Piyadassi' koi aur nahi, Emperor Asoka the!",
        },
        {
          id: "ch2-cue2",
          hotspotId: "ch2-hs2",
          highlightTag: "Rise of Mahajanapadas",
          hinglishText:
            "Sixth century BCE Indian history ka huge turning point tha: iron use badha, coins aaye, aur 16 Mahajanapadas ubhre — jinmein Magadha sabse powerful bana!",
        },
      ],
      examNotes: {
        keyTerms: [
          { term: "Piyadassi", definition: "Meaning 'pleasant to behold', title used by Ashoka in inscriptions." },
          { term: "Ganas / Sanghas", definition: "Oligarchies where power was shared by a number of rajas (e.g., Vajji)." },
        ],
        importantDates: [
          { date: "c. 6th Century BCE", event: "Rise of sixteen Mahajanapadas and punch-marked coins" },
          { date: "1838 CE", event: "James Prinsep deciphers Brahmi script" },
        ],
        primarySources: ["Ashokan Pillar & Rock Edicts", "Buddhist Anguttara Nikaya"],
        hinglishRecallHook: "Prinsep (1838) → Brahmi/Kharosthi → Piyadassi = Asoka; 6th BCE = 16 Mahajanapadas.",
        fiveMarkBlueprint: {
          question: "Why was the sixth century BCE regarded as a major turning point in early Indian history?",
          intro: "Historians view the 6th century BCE as a transformative era across political, economic, and intellectual spheres.",
          points: [
            "Emergence of early states, cities, and the sixteen Mahajanapadas.",
            "Growing use of iron tools and agricultural surplus in the Ganga valley.",
            "Development of coinage (silver and copper punch-marked coins).",
            "Rise of diverse philosophical systems including Buddhism and Jainism.",
            "Composition of Dharmasutras laying down norms for rulers and social groups.",
          ],
          conclusion: "These developments laid the foundation for India's first major territorial empire in Magadha.",
        },
      },
    },
  ],
};
