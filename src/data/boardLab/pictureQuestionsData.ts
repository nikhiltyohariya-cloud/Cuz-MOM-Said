import type { BoardsSubjectId } from "../../types/command";

export type PictureVisualId =
  | "hist-priest-king"
  | "hist-sanchi-torana"
  | "hist-sarnath-lion"
  | "hist-hampi-lotus"
  | "hist-dandi-march"
  | "hist-constituent-assembly"
  | "pol-berlin-wall"
  | "pol-asean-emblem"
  | "pol-un-veto-cartoon"
  | "pol-states-reorg"
  | "pol-emergency-censorship"
  | "pol-globalization-cartoon"
  | "geo-age-pyramids"
  | "geo-demographic-transition"
  | "geo-settlement-patterns"
  | "geo-rainwater-harvesting"
  | "pe-knockout-bracket"
  | "pe-postural-deformities"
  | "pe-lever-classes"
  | "pe-corrective-asanas";

export interface PictureSubQuestion {
  prompt: string;
  answer: string;
}

export interface PictureQuestionItem {
  id: string;
  subjectId: BoardsSubjectId;
  chapterRef: string;
  title: string;
  visualId: PictureVisualId;
  caption: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  boardTip: string;
  subQuestions: PictureSubQuestion[];
}

export const PICTURE_QUESTIONS: PictureQuestionItem[] = [
  {
    id: "pic-hist-1",
    subjectId: "history",
    chapterRef: "History Theme 1 · Bricks, Beads & Bones",
    title: "The Steatite 'Priest-King' & Unicorn Seal",
    visualId: "hist-priest-king",
    caption: "Carved steatite torso (17.5 cm) wearing a trefoil-patterned cloak and diadem, discovered in Mohenjodaro.",
    question:
      "Archaeologists labelled this Mohenjodaro sculpture the 'Priest-King' primarily because:",
    options: [
      "They drew parallels with Mesopotamian 'priest-kings' known to hold ritual-political authority",
      "An adjoining Harappan inscription explicitly named him as ruler of the Lower Town",
      "He holds the royal sceptre described in early Rigvedic hymns",
      "Copper coins bearing his portrait were found across Lothal and Dholavira",
    ],
    correctIndex: 0,
    explanation:
      "Because the Harappan script remains undeciphered, early archaeologists familiar with Mesopotamian 'priest-kings' applied that label to this bearded steatite figure, though historians caution there is no proof he held political kingship.",
    boardTip: "Mention steatite material, trefoil shawl, fillet/diadem, and contrast with three rival theories on Harappan governance.",
    subQuestions: [
      {
        prompt: "Name the soft stone used to sculpt both this bust and typical Harappan seals.",
        answer: "Steatite (soapstone), often coated and fired white.",
      },
      {
        prompt: "In which sector of Harappan cities were monumental structures like the Great Bath located?",
        answer: "The Citadel (smaller, higher mud-brick platform on the western side).",
      },
    ],
  },
  {
    id: "pic-hist-2",
    subjectId: "history",
    chapterRef: "History Theme 4 · Thinkers, Beliefs & Buildings",
    title: "Anatomy of the Great Stupa at Sanchi",
    visualId: "hist-sanchi-torana",
    caption: "Architectural elevation showing the anda dome, harmika balcony, yashti mast, chhatri parasols, and carved torana.",
    question:
      "In Buddhist stupa symbolism illustrated above, what does the square railing 'Harmika' atop the hemispherical Anda represent?",
    options: [
      "The sacred abode of the gods crowning the cosmic dome",
      "The royal treasury vault storing Mauryan punch-marked coins",
      "A defensive watchtower guarding the monastic Sangha",
      "The residential dormitory reserved for senior bhikkhunis",
    ],
    correctIndex: 0,
    explanation:
      "Atop the hemispherical mound (anda) rests the square balcony-like harmika representing the abode of the gods, from which rises the yashti mast topped by a triple chhatri umbrella.",
    boardTip: "Label all five core elements cleanly in 8-mark questions: Anda, Harmika, Yashti, Chhatri, Vedika/Torana.",
    subQuestions: [
      {
        prompt: "Which two rulers of Bhopal financed the preservation and plaster casts of Sanchi?",
        answer: "Shahjehan Begum and her successor Sultan Jehan Begum.",
      },
      {
        prompt: "What popular folk motif of a woman swinging from a tree appears on the Sanchi torana bracket?",
        answer: "Shalabhanjika—auspicious symbol enriching early Buddhist art from pre-Buddhist traditions.",
      },
    ],
  },
  {
    id: "pic-hist-3",
    subjectId: "history",
    chapterRef: "History Theme 2 · Kings, Farmers & Towns",
    title: "Ashokan Lion Capital at Sarnath",
    visualId: "hist-sarnath-lion",
    caption: "Polished Chunar sandstone capital showing four Asiatic lions above an abacus bearing a 24-spoke Dharma Chakra and four animals.",
    question:
      "Which four animals are sculpted alternating with four wheels along the circular abacus beneath the Sarnath lions?",
    options: [
      "Bull, Horse, Elephant, and Lion",
      "Tiger, Peacock, Deer, and Elephant",
      "Rhinoceros, Camel, Bull, and Peacock",
      "Lion, Leopard, Stag, and Cobra",
    ],
    correctIndex: 0,
    explanation:
      "The circular abacus carries a bull, a galloping horse, an elephant, and a lion—separated by four Dharma Chakras—resting above an inverted bell-shaped lotus.",
    boardTip: "Remember the Chunar sandstone mirror-polish and distinguish Dhammamahamattas (officers appointed to spread Dhamma).",
    subQuestions: [
      {
        prompt: "Which event in Siddhartha Gautama's life took place at Sarnath (Deer Park)?",
        answer: "His first sermon—turning the Wheel of Dhamma (Dhammachakkappavattana).",
      },
      {
        prompt: "Who deciphered Ashoka's Brahmi inscriptions in 1838?",
        answer: "James Prinsep, an officer in the East India Company mint.",
      },
    ],
  },
  {
    id: "pic-hist-4",
    subjectId: "history",
    chapterRef: "History Theme 7 · An Imperial Capital: Vijayanagara",
    title: "Lotus Mahal in the Royal Centre, Hampi",
    visualId: "hist-hampi-lotus",
    caption: "Two-storeyed pavilion in Hampi's Royal Centre combining stepped pyramidal roofs with foliated cusped arches.",
    question:
      "What architectural synthesis is most clearly demonstrated by the Lotus Mahal shown in the Royal Centre?",
    options: [
      "Indo-Islamic fusion blending Sultanate cusped arches with South Indian stepped temple tiers",
      "Pure Doric-Corinthian colonial neoclassicism imported from Bombay",
      "Rock-cut monolithic Chola cave excavation without mortar",
      "Harappan corbelled brick drains adapted into rainwater cisterns",
    ],
    correctIndex: 0,
    explanation:
      "Named by 19th-century British travellers, the Lotus Mahal combines multi-tiered Chola-style superstructures with pointed/cusped Indo-Islamic arches, likely serving as a council chamber.",
    boardTip: "Contrast the Sacred Centre (Virupaksha, Vitthala gopurams) with the Royal Centre (Mahanavami Dibba, Lotus Mahal).",
    subQuestions: [
      {
        prompt: "Which British engineer-surveyor prepared the first detailed survey map of Hampi in 1800?",
        answer: "Colonel Colin Mackenzie (first Surveyor General of India).",
      },
      {
        prompt: "In which decisive 1565 battle did the Deccan Sultanates defeat Vijayanagara's Rama Raya?",
        answer: "Battle of Rakshasi-Tangadi (Talikota).",
      },
    ],
  },
  {
    id: "pic-hist-5",
    subjectId: "history",
    chapterRef: "History Theme 11 · Mahatma Gandhi & the Nationalist Movement",
    title: "Dandi Salt March & Swadeshi Iconography (1930)",
    visualId: "hist-dandi-march",
    caption: "24-day march of 240 miles from Sabarmati Ashram (12 March) to Dandi coast (6 April 1930) alongside the spinning charkha.",
    question:
      "Why did Mahatma Gandhi strategically choose the state salt monopoly as the spark for Civil Disobedience in 1930?",
    options: [
      "Salt was an indispensable household necessity across caste and religion, making the tax universally resented",
      "British salt factories employed exclusively European indentured labour",
      "Salt revenue alone funded 90% of British naval shipbuilding in Calcutta",
      "Indian coastal salt pans had been declared independent princely states",
    ],
    correctIndex: 0,
    explanation:
      "Because every rich and poor Indian household consumed salt yet was barred from making it even for domestic use, targeting the salt tax unified rural and urban populations immediately.",
    boardTip: "Cite three key sources used to reconstruct Gandhi's movements: public speeches, private letters (Harijan), and fortnightly police reports.",
    subQuestions: [
      {
        prompt: "On what exact date did Gandhi pick up natural salt at Dandi to break the Salt Law?",
        answer: "6 April 1930.",
      },
      {
        prompt: "Which socialist woman activist persuaded Gandhi not to restrict the march to men alone?",
        answer: "Kamaladevi Chattopadhyay.",
      },
    ],
  },
  {
    id: "pic-hist-6",
    subjectId: "history",
    chapterRef: "History Theme 12 · Framing the Constitution",
    title: "The Constituent Assembly & Three Reading Stages",
    visualId: "hist-constituent-assembly",
    caption: "Chamber floor layout highlighting Objectives Resolution (Dec 1946), Drafting Committee under Dr. B.R. Ambedkar, and key constitutional debates.",
    question:
      "Who moved the landmark 'Objectives Resolution' on 13 December 1946 outlining India as an 'Independent Sovereign Republic'?",
    options: [
      "Jawaharlal Nehru",
      "Dr. Rajendra Prasad",
      "Sardar Vallabhbhai Patel",
      "Alladi Krishnaswami Aiyar",
    ],
    correctIndex: 0,
    explanation:
      "Jawaharlal Nehru introduced the Objectives Resolution on 13 December 1946, proclaiming fundamental ideals of justice, equality, freedom, and safeguards for minorities and backward classes.",
    boardTip: "Remember the 6 key voices: Nehru, Patel, Rajendra Prasad (President), Ambedkar (Drafting Chair), K.M. Munshi, and Alladi Krishnaswami Aiyar.",
    subQuestions: [
      {
        prompt: "How many days did the Constituent Assembly sit in total across 11 sessions?",
        answer: "165 days (spread over nearly 3 years: Dec 1946 – Nov 1949).",
      },
      {
        prompt: "Which civil servant served as Constitutional Advisor preparing initial background notes?",
        answer: "Sir B.N. Rau (alongside Chief Draughtsman S.N. Mukherjee).",
      },
    ],
  },
  {
    id: "pic-pol-1",
    subjectId: "polsci",
    chapterRef: "Pol Sci Book 1 · The End of Bipolarity",
    title: "Fall of the Berlin Wall (9 November 1989)",
    visualId: "pol-berlin-wall",
    caption: "150-km Cold War barrier erected in 1961 dividing East and West Berlin, breached by citizens on 9 November 1989.",
    question:
      "In Contemporary World Politics, the dismantling of the Berlin Wall symbolized which structural shift?",
    options: [
      "The collapse of the Second World bloc and end of Cold War bipolarity",
      "The founding of the European Atomic Energy Community in 1957",
      "India's accession to the Non-Aligned Movement at Belgrade",
      "The creation of the North American Free Trade Agreement",
    ],
    correctIndex: 0,
    explanation:
      "Built in 1961 at the height of the Cold War, the Berlin Wall stood for 28 years; its breach in Nov 1989 preceded German unification (1990) and the disintegration of the USSR (Dec 1991).",
    boardTip: "Link 1989 Berlin Wall collapse directly to Gorbachev's Perestroika, Glasnost, and the 1991 CIS formation.",
    subQuestions: [
      {
        prompt: "In which year was the Berlin Wall originally constructed?",
        answer: "1961.",
      },
      {
        prompt: "Which three former Soviet republics first declared the USSR disbanded in Dec 1991?",
        answer: "Russia, Ukraine, and Belarus (forming the Commonwealth of Independent States).",
      },
    ],
  },
  {
    id: "pic-pol-2",
    subjectId: "polsci",
    chapterRef: "Pol Sci Book 1 · Contemporary Centres of Power",
    title: "The ASEAN Emblem: Ten Stalks of Paddy",
    visualId: "pol-asean-emblem",
    caption: "Gold stalks of paddy bound inside a red-white-blue disc symbolizing friendship and solidarity across Southeast Asia.",
    question:
      "What do the ten stalks of paddy (rice) in the official ASEAN emblem signify?",
    options: [
      "The ten Southeast Asian member countries bound together in friendship and solidarity",
      "The ten founding European coal-and-steel trade ministers of 1951",
      "Ten permanent veto powers inside the UN Security Council",
      "The ten Five-Year Plans of post-war Japanese reconstruction",
    ],
    correctIndex: 0,
    explanation:
      "Founded in 1967 by 5 nations (Indonesia, Malaysia, Philippines, Singapore, Thailand via Bangkok Declaration), ASEAN expanded to 10 members, represented by 10 bound paddy stalks.",
    boardTip: "Name ASEAN's 3 Pillars: Security Community, Economic Community, and Socio-Cultural Community (ASEAN Vision 2020).",
    subQuestions: [
      {
        prompt: "What informal, non-confrontational cooperative style is known as the 'ASEAN Way'?",
        answer: "Informal consensus-building respecting national sovereignty without supranational coercion.",
      },
      {
        prompt: "Name the security forum created in 1994 to coordinate ASEAN foreign & security policy.",
        answer: "ASEAN Regional Forum (ARF).",
      },
    ],
  },
  {
    id: "pic-pol-3",
    subjectId: "polsci",
    chapterRef: "Pol Sci Book 1 · International Organisations",
    title: "UN Emblem & Security Council Veto Balance",
    visualId: "pol-un-veto-cartoon",
    caption: "Visual cartoon contrasting the 193-member General Assembly olive-wreath ideal with the five P5 veto levers inside UNSC.",
    question:
      "Why does the editorial visual highlight the imbalance between the General Assembly and the UNSC Permanent Five (P5)?",
    options: [
      "A single negative vote (veto) by any one P5 member blocks substantive resolutions regardless of majority support",
      "P5 nations pay zero assessed dues to the UN peacekeeping budget",
      "The General Assembly automatically elects new permanent veto holders every two years",
      "Only the International Court of Justice can authorize IMF structural loans",
    ],
    correctIndex: 0,
    explanation:
      "After WWII, the victorious five powers (US, Russia/USSR, UK, France, China) received permanent seats with veto power, prompting global demands (including India's G4 bid) for democratic reform.",
    boardTip: "State India's 4 pillars for permanent UNSC membership: population (1/6th humanity), largest democracy, sustained peacekeeping, growing economy.",
    subQuestions: [
      {
        prompt: "How many non-permanent members serve two-year terms in the UN Security Council?",
        answer: "10 non-permanent members (making 15 total UNSC seats).",
      },
      {
        prompt: "Which UN body suspended operations on 1 Nov 1994 after Palau attained independence?",
        answer: "The Trusteeship Council.",
      },
    ],
  },
  {
    id: "pic-pol-4",
    subjectId: "polsci",
    chapterRef: "Pol Sci Book 2 · Challenges of Nation Building",
    title: "States Reorganisation Map (1956) & Princely Integration",
    visualId: "pol-states-reorg",
    caption: "Outline showing 14 Linguistic States & 6 UTs created in 1956 alongside major princely integrations (Hyderabad, Junagadh, Manipur, Kashmir).",
    question:
      "Which mass fast and 1952 sacrifice directly led Nehru's government to create Andhra State, paving the way for the States Reorganisation Commission (1953)?",
    options: [
      "Potti Sriramulu's 56-day fast unto death for a Telugu-speaking Vishalandhra state",
      "Master Tara Singh's 1966 campaign for Punjabi Suba",
      "B.P. Mandal's commission report on backward-class reservations",
      "Sardar Patel's Instrument of Accession signing in Junagadh",
    ],
    correctIndex: 0,
    explanation:
      "Following Potti Sriramulu's death after a 56-day fast in December 1952, Andhra State was carved out of Madras Province, prompting the 1953 SRC and the 1956 Act creating 14 States and 6 UTs.",
    boardTip: "Explain why linguistic reorganization strengthened—not weakened—Indian federalism by accommodating regional identities democratically.",
    subQuestions: [
      {
        prompt: "How many princely states existed on the eve of Independence in 1947?",
        answer: "565 princely states.",
      },
      {
        prompt: "Which three members formed the 1953 States Reorganisation Commission?",
        answer: "Justice Fazl Ali (Chair), K.M. Panikkar, and H.N. Kunzru.",
      },
    ],
  },
  {
    id: "pic-pol-5",
    subjectId: "polsci",
    chapterRef: "Pol Sci Book 2 · The Crisis of Democratic Order",
    title: "Editorial Cartoon: 1975 Emergency & Press Censorship",
    visualId: "pol-emergency-censorship",
    caption: "Cartoon metaphor depicting padlocked printing presses, blank editorial columns (Indian Express / Statesman protests), and Article 352.",
    question:
      "How did newspapers like The Indian Express and The Statesman protest mandatory pre-censorship during the 1975–77 Emergency?",
    options: [
      "By leaving editorial spaces visibly blank where censored articles were supposed to print",
      "By relocating their printing presses to Kathmandu and Dhaka",
      "By switching exclusively to Sanskrit handbills distributed at railway stations",
      "By petitioning the UN Security Council under Chapter VII",
    ],
    correctIndex: 0,
    explanation:
      "Publications protested prior restraint by leaving blank spaces in place of censored columns, while magazines like Seminar and Mainstream chose to shut down rather than submit.",
    boardTip: "Always cite the post-Emergency 44th Amendment safeguards: 'armed rebellion' replaced 'internal disturbance' and written Cabinet advice became mandatory.",
    subQuestions: [
      {
        prompt: "Which Inquiry Commission examined excesses committed during the 1975–77 Emergency?",
        answer: "The Shah Commission (headed by former CJI Justice J.C. Shah, May 1977).",
      },
      {
        prompt: "Name the two student movements of 1974 that preceded the Emergency.",
        answer: "Gujarat Navnirman Movement (Jan 1974) and Bihar JP Movement (Mar 1974).",
      },
    ],
  },
  {
    id: "pic-pol-6",
    subjectId: "polsci",
    chapterRef: "Pol Sci Book 1 · Globalisation",
    title: "Cultural Consequences: McDonaldization vs 'Masala Mix'",
    visualId: "pol-globalization-cartoon",
    caption: "Political cartoon showing Western fast-food/denim symbols converging with Indian khadi & spiced variants.",
    question:
      "When a global burger chain launches spiced paneer-tikka menus or blue jeans pair with traditional Indian kurtas, political scientists classify this as:",
    options: [
      "Cultural heterogenisation—global flows blending with local traditions to produce distinct hybrids",
      "Complete economic autarky blocking foreign capital inflows",
      "Pure ideological bipolarity between NATO and Warsaw Pact",
      "Neo-Malthusian agricultural collapse across semi-arid zones",
    ],
    correctIndex: 0,
    explanation:
      "NCERT distinguishes Cultural Homogenisation (uniform Western 'McDonaldization' erasing local diversity) from Cultural Heterogenisation (different cultures exchanging and generating unique hybrids like masala burgers or kurta-jeans).",
    boardTip: "Always balance all three dimensions of Globalisation in CBSE answers: Political, Economic, and Cultural.",
    subQuestions: [
      {
        prompt: "In which year did India initiate major economic liberalisation reforms opening to global flows?",
        answer: "1991 (New Economic Policy removing licensing and lowering tariffs).",
      },
      {
        prompt: "Name the anti-globalisation grassroots coalition forum formed in Porto Alegre (2001).",
        answer: "World Social Forum (WSF).",
      },
    ],
  },
  {
    id: "pic-geo-1",
    subjectId: "geography",
    chapterRef: "Geography Book 1 · Population Composition",
    title: "Three Shapes of Age-Sex Population Pyramids",
    visualId: "geo-age-pyramids",
    caption: "Side-by-side silhouettes: (A) Broad-base Triangle (Nigeria), (B) Bell-shaped (Australia), (C) Narrow-base Urn (Japan).",
    question:
      "Which demographic profile matches Pyramid B (symmetrical bell shape tapering gently at the top)?",
    options: [
      "Constant population with nearly equal birth and death rates (e.g., Australia)",
      "Explosive youth growth with high fertility and high infant mortality (e.g., Nigeria)",
      "Negative population growth with severe ageing crisis (e.g., Japan)",
      "Sudden war-induced working-age male deficit",
    ],
    correctIndex: 0,
    explanation:
      "Pyramid A (triangular wide base) represents Expanding Populations; Pyramid B (bell-shaped) indicates Constant Populations where birth and death rates balance; Pyramid C (narrow base, bulging middle/top) denotes Declining Populations.",
    boardTip: "Draw all three neat silhouettes in Geography 3-mark or 5-mark answers—NCERT awards full diagram credit.",
    subQuestions: [
      {
        prompt: "Why does Pyramid C pose an acute dependency burden for Japan?",
        answer: "Low birth rates shrink future workers while longer life expectancy expands the elderly dependent cohort.",
      },
      {
        prompt: "Which age bracket defines the economically productive 'working population'?",
        answer: "15 to 59 years.",
      },
    ],
  },
  {
    id: "pic-geo-2",
    subjectId: "geography",
    chapterRef: "Geography Book 1 · The World Population",
    title: "The Three-Stage Demographic Transition Curve",
    visualId: "geo-demographic-transition",
    caption: "Graph plotting Crude Birth Rate (CBR) and Crude Death Rate (CDR) across Stages I, II, and III.",
    question:
      "During Stage II of the Demographic Transition Model shown in the curve, why does natural population increase surge rapidly?",
    options: [
      "Death rates fall sharply via sanitation and medicine while birth rates remain stubbornly high for a generation",
      "Both birth rates and death rates surge symmetrically above 45 per thousand",
      "Out-migration doubles female literacy inside agrarian regions immediately",
      "Fertility plunges below replacement before any medical infrastructure exists",
    ],
    correctIndex: 0,
    explanation:
      "In Stage II (Expanding Stage), improved public health, vaccines, and food supply cut CDR drastically while cultural preferences keep CBR high initially—creating a wide gap (natural population explosion) before CBR declines in late Stage II.",
    boardTip: "Label Stage I (High Fluctuating — Rainforest tribes), Stage II (Expanding — Peru/Sri Lanka/Kenya), Stage III (Low Fluctuating — Canada/Japan/USA).",
    subQuestions: [
      {
        prompt: "What happens to the net population growth gap by Stage III?",
        answer: "Both CBR and CDR stabilize at low levels, resulting in slow, zero, or slightly negative growth.",
      },
      {
        prompt: "Distinguish Birth Rate from Natural Growth Rate.",
        answer: "Natural Growth = Births − Deaths (excluding migration); Actual Growth adds Net Migration.",
      },
    ],
  },
  {
    id: "pic-geo-3",
    subjectId: "geography",
    chapterRef: "Geography Book 1 / Book 2 · Human Settlements",
    title: "Morphological Patterns of Rural Settlements",
    visualId: "geo-settlement-patterns",
    caption: "Plan-view geometric layouts: Linear (along road/river), Rectangular (fertile plains), Circular (tank/oases), and Star-like (radial junction).",
    question:
      "Along narrow Himalayan river valleys, coastal levees, or railway lines where terrain restricts lateral spread, which rural pattern develops?",
    options: [
      "Linear Pattern",
      "Circular Pattern",
      "Double Village Pattern",
      "Cross-shaped Pattern",
    ],
    correctIndex: 0,
    explanation:
      "Houses align in ribbons parallel to roads, railway tracks, rivers, canals, or valley ridges—forming Linear settlements.",
    boardTip: "Pair each shape with its geographic site: Rectangular = wide intermontane/fertile plains; Circular = lakes/tanks; Star = converging roads.",
    subQuestions: [
      {
        prompt: "Where are T-shaped and Y-shaped rural settlements most commonly observed?",
        answer: "At tri-junctions (T) or two converging roads meeting a third route (Y).",
      },
      {
        prompt: "What distinguishes a 'Hamleted' rural settlement in India's Ganga plains?",
        answer: "Fragmentation of a large village into physically separated social units locally called panna, para, palli, nagla, or dhani.",
      },
    ],
  },
  {
    id: "pic-geo-4",
    subjectId: "geography",
    chapterRef: "Geography Book 2 · Water Resources",
    title: "Rooftop Rainwater Harvesting & Aquifer Recharge",
    visualId: "geo-rainwater-harvesting",
    caption: "Cross-section diagram: Catchment roof -> PVC gutter + first-flush filter -> Storage tanka -> Percolation recharge pit.",
    question:
      "Why does traditional Rajasthani and Tamil Nadu rainwater harvesting design include a 'first-flush' diverter before water enters the recharge pit?",
    options: [
      "To divert initial roof dust, bird droppings, and soot before clean monsoon runoff reaches the tanka or aquifer",
      "To evaporate dissolved calcium bicarbonate into crystalline rock salt",
      "To pump saline groundwater upward into rooftop storage cisterns",
      "To accelerate surface runoff directly into downstream stormwater sewers",
    ],
    correctIndex: 0,
    explanation:
      "The first few minutes of rain wash accumulated roof debris and pollutants; a first-flush pipe discards that turbid initial flow so pure water enters storage or recharges the water table.",
    boardTip: "Cite Neeru-Meeru (Andhra Pradesh), Arvary Pani Sansad (Alwar, Rajasthan — johads), and Tamil Nadu's mandatory rooftop harvesting law.",
    subQuestions: [
      {
        prompt: "Name the traditional underground storage tanks used in arid Bikaner/Barmer households.",
        answer: "Kund or Tanka.",
      },
      {
        prompt: "Which centrally sponsored scheme promotes watershed development and participatory irrigation in India?",
        answer: "Haryali (plus Watershed Development component of PMKSY).",
      },
    ],
  },
  {
    id: "pic-pe-1",
    subjectId: "pe",
    chapterRef: "PE Unit 1 · Management of Sporting Events",
    title: "11-Team Knockout Fixture & Bye Allocation",
    visualId: "pe-knockout-bracket",
    caption: "Four-round bracket tree for N = 11 teams showing Upper Half (6), Lower Half (5), and 5 Byes distributed bottom-up.",
    question:
      "For a knockout tournament with N = 11 teams, how many Byes are awarded and in which order is the 1st Bye always placed?",
    options: [
      "5 Byes (16 − 11), with the 1st Bye placed at the bottommost team of the Lower Half",
      "3 Byes (14 − 11), with the 1st Bye placed at Team 1 of the Upper Half",
      "5 Byes, all grouped sequentially inside the Upper Half",
      "2 Byes, awarded solely to the defending champion and host team",
    ],
    correctIndex: 0,
    explanation:
      "Next power of 2 >= 11 is 16, giving 16 − 11 = 5 Byes. CBSE standard rotational allocation places: 1st Bye -> Bottom of Lower Half (Team 11), 2nd -> Top of Upper Half (Team 1), 3rd -> Top of Lower Half (Team 7), 4th -> Bottom of Upper Half (Team 6), 5th -> Next-to-bottom of Lower Half (Team 10).",
    boardTip: "Formula check: Upper Half = (N+1)/2 = 6; Lower Half = (N−1)/2 = 5; Total Matches = N−1 = 10; Rounds = 4 (2^4 = 16).",
    subQuestions: [
      {
        prompt: "How many matches are played in total in an 11-team knockout tournament?",
        answer: "N − 1 = 10 matches.",
      },
      {
        prompt: "How many Byes go to the Upper Half when total Byes NB = 5 (odd)?",
        answer: "(NB − 1) / 2 = 2 Byes in Upper Half, and (NB + 1) / 2 = 3 Byes in Lower Half.",
      },
    ],
  },
  {
    id: "pic-pe-2",
    subjectId: "pe",
    chapterRef: "PE Unit 2 · Children & Women in Sports",
    title: "Postural Deformities: Spine & Lower Limb Profiles",
    visualId: "pe-postural-deformities",
    caption: "Silhouette diagrams comparing (1) Thoracic rounding (Kyphosis), (2) Lumbar hollowing (Lordosis), (3) Lateral S/C-curve (Scoliosis), (4) Knock-Knees.",
    question:
      "A student shows an inward lumbar curvature with an excessively protruding abdomen. Which postural deformity and corrective asana match this diagram?",
    options: [
      "Lordosis — corrected by Halasana, Paschimottanasana, and abdominal crunches",
      "Kyphosis — corrected by Chakrasana and Dhanurasana",
      "Bow Legs (Genu Varum) — corrected by Ardhmatseyendrasana",
      "Flat Foot — corrected by jumping on tiptoes alone",
    ],
    correctIndex: 0,
    explanation:
      "Lordosis (swayback) is exaggerated anterior/inward lumbar curve; forward-bending stretches like Paschimottanasana & Halasana strengthen weak abdominals and lengthen tight hip flexors. Conversely, Kyphosis (round back) uses backward bends like Chakrasana & Dhanurasana.",
    boardTip: "Pair neatly: Kyphosis = 'K' hunchback -> bend BACK; Lordosis = 'L' lumbar hollow -> bend FORWARD; Scoliosis = Lateral 'S/C' curve -> Trikonasana.",
    subQuestions: [
      {
        prompt: "Name the technical medical term for Knock-Knees.",
        answer: "Genu Valgum (knees touch while standing with feet apart; corrected via Padmasana & horse riding).",
      },
      {
        prompt: "Which quick footprint inspection detects Flat Foot?",
        answer: "Wet-foot imprint test showing the complete sole impression with no medial arch gap.",
      },
    ],
  },
  {
    id: "pic-pe-3",
    subjectId: "pe",
    chapterRef: "PE Unit 8 · Biomechanics & Sports",
    title: "Three Classes of Levers in Human Movement",
    visualId: "pe-lever-classes",
    caption: "Mechanical diagrams: Class 1 (Effort - Fulcrum - Load), Class 2 (Fulcrum - Load - Effort), Class 3 (Fulcrum - Effort - Load).",
    question:
      "During a standing calf raise (rising onto tiptoes) or push-up, the ball of the foot acts as the fulcrum, body weight acts through the ankle/arch, and the calf muscle pulls the heel upward. Which class of lever is active?",
    options: [
      "Class 2 Lever (Load positioned between Fulcrum and Effort — provides mechanical advantage for force)",
      "Class 1 Lever (Fulcrum centred like heading a football)",
      "Class 3 Lever (Effort centred like a bicep curl or cricket bat swing)",
      "Non-axial rotational pulley",
    ],
    correctIndex: 0,
    explanation:
      "In a Class 2 Lever, the Load sits between Fulcrum and Effort (FLE -> F-L-E), granting an Effort Arm longer than Load Arm—ideal for lifting heavy body mass on tiptoes or sprints.",
    boardTip: "Mnemonic 'FLE 1-2-3': middle component tells the class! 1 = Fulcrum middle (See-saw / neck nod), 2 = Load middle (Calf raise / wheelbarrow), 3 = Effort middle (Bicep curl / rowing).",
    subQuestions: [
      {
        prompt: "Which lever class dominates most human limb movements favouring speed and range of motion?",
        answer: "Class 3 Lever (e.g., biceps flexion at the elbow joint, football kick).",
      },
      {
        prompt: "Define Mechanical Advantage in lever biomechanics.",
        answer: "Mechanical Advantage = Effort Arm ÷ Resistance (Load) Arm.",
      },
    ],
  },
  {
    id: "pic-pe-4",
    subjectId: "pe",
    chapterRef: "PE Unit 3 · Yoga as Preventive Measure",
    title: "Corrective Yoga Stick Figures: Bhujangasana & Dhanurasana",
    visualId: "pe-corrective-asanas",
    caption: "Step-by-step posture geometry: Prone Cobra thoracic lift (Bhujangasana) and Bow posture extension (Dhanurasana).",
    question:
      "Both Bhujangasana (Cobra) and Dhanurasana (Bow) are prime preventive and corrective asanas recommended by NCERT for:",
    options: [
      "Asthma, Obesity, Diabetes, and thoracic Kyphosis",
      "Severe lumbar Lordosis and acute abdominal hernia",
      "Recent spinal-disc prolapse and acute hypertension",
      "Fractured clavicle immobilization",
    ],
    correctIndex: 0,
    explanation:
      "Backward-extension chest openers expand lung tidal capacity (Asthma), stimulate pancreatic/abdominal circulation (Diabetes & Obesity), and counter round-shouldered Kyphosis—while being contraindicated in hernia or severe back injury.",
    boardTip: "In 5-mark PE Yoga answers, always include 4 distinct subheads: Procedure, Benefits, Two Contraindications, and Stick Figure.",
    subQuestions: [
      {
        prompt: "Which seated spinal twist is widely prescribed for Diabetes and Back Pain?",
        answer: "Ardha Matsyendrasana (Half Lord of the Fishes pose) or Vakrasana.",
      },
      {
        prompt: "Name the standing side-bend posture used for Obesity and Scoliosis symmetry.",
        answer: "Trikonasana (Triangle pose) / Katichakrasana.",
      },
    ],
  },
];
