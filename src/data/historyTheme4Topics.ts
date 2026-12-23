import type { Topic } from "../types/history";

export const HISTORY_THEME_4_TOPICS: Topic[] = [
  {
    id: "t4-vedic-debates",
    number: 1,
    title: "Sacrifices, Upanishads & Debates",
    subtitle: "Mid-First Millennium BCE — Kutagarashala intellectual ferment",
    timeframe: "c. 600–500 BCE",
    sceneKey: "history-vedic",
    hotspots: [
      {
        id: "hs-rigveda-yajna",
        label: "Vedic Sacrifices (Yajnas)",
        x: 24,
        y: 44,
        dateOrPeriod: "c. 1500–1000 BCE & Later Vedic",
        keywords: ["Rigveda", "Rajasuya", "Ashvamedha", "Agni & Soma"],
        primarySource: "Rigvedic hymns & Later Vedic sacrificial texts",
        examSummary:
          "Early Vedic Rigveda hymns praised Agni, Indra, and Soma during collective sacrifices for cattle, sons, and health. Later (c. 1000–500 BCE), elaborate royal yajnas like Rajasuya and Ashvamedha were performed by chiefs and kings assisted by Brahmana priests.",
        hinglishHook: "Pehle collective prayers (Rigveda), phir grand kingly Rajasuya & Ashvamedha yajnas!",
      },
      {
        id: "hs-upanishad-inquiry",
        label: "Upanishadic Quest for Truth",
        x: 52,
        y: 35,
        dateOrPeriod: "c. 6th Century BCE",
        keywords: ["Upanishads", "Atman & Brahman", "Rebirth", "Karma"],
        primarySource: "Chhandogya & Brihadaranyaka Upanishads",
        examSummary:
          "Thinkers questioned the meaning of life, rebirth, and the nature of ultimate reality (Brahman). Buddhist texts mention 64 sects or schools of thought debating fate vs human agency.",
        hinglishHook: "Yajna ke baad sawal utha: life aur rebirth ka real truth kya hai? 64 sects bane!",
      },
      {
        id: "hs-kutagarashala",
        label: "Kutagarashala Debates",
        x: 78,
        y: 46,
        dateOrPeriod: "c. 6th Century BCE",
        keywords: ["Kutagarashala", "Mahavira & Buddha", "Shramanas", "Travelling Mendicants"],
        primarySource: "Buddhist Sutta Pitaka & Jaina canonical dialogues",
        examSummary:
          "Philosophers travelled across towns and debated in pointed-roofed huts called kutagarashalas or groves. If a teacher convinced a rival, the rival's followers switched allegiance; Mahavira and Buddha challenged the authority of the Vedas.",
        hinglishHook: "Kutagarashala = ancient debate club! Jo argument jeet gaya, followers uske!",
      },
    ],
    narrationCues: [
      {
        id: "cue-h4-1",
        hotspotId: "hs-rigveda-yajna",
        highlightTag: "Vedic Ritual Tradition",
        hinglishText:
          "Mid-first millennium BCE world history ka turning point tha! India mein pehle Rigveda ke simple yajnas the, par baad mein kings ne Rajasuya aur Ashvamedha jaise grand sacrifices start kiye.",
      },
      {
        id: "cue-h4-2",
        hotspotId: "hs-upanishad-inquiry",
        highlightTag: "64 Schools of Thought",
        hinglishText:
          "Upanishads mein thinkers ne poochna shuru kiya — rebirth kyun hoti hai aur ultimate reality kya hai? Buddhist texts batate hain ki tab 64 different schools of thought debate kar rahe the!",
      },
      {
        id: "cue-h4-3",
        hotspotId: "hs-kutagarashala",
        highlightTag: "Kutagarashala Debates",
        hinglishText:
          "Yeh debates kutagarashalas yaani pointed-roofed huts mein hoti thi! Mahavira aur Gautama Buddha ne Vedas ki authority question ki aur individual effort par focus kiya.",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Kutagarashala", definition: "Literally 'a hut with a pointed roof' or a grove where travelling mendicants held philosophical debates." },
        { term: "Rajasuya & Ashvamedha", definition: "Elaborate royal Vedic sacrifices conducted by chiefs/kings with Brahmana priests." },
      ],
      importantDates: [
        { date: "c. 1500–1000 BCE", event: "Compilation of the Rigveda" },
        { date: "c. 6th Century BCE", event: "Rise of Upanishads, Mahavira, and Gautama Buddha" },
      ],
      primarySources: ["Rigveda", "Sutta Pitaka (64 sects)", "Chhandogya Upanishad"],
      hinglishRecallHook: "64 Sects + Kutagarashala (pointed roof) = Intellectual fermentation of 6th BCE!",
      fiveMarkBlueprint: {
        question: "Why is the mid-first millennium BCE regarded as a turning point in world religious history?",
        intro: "The mid-first millennium BCE (c. 6th century BCE) saw unprecedented philosophical questioning across the world, including India.",
        points: [
          "Emergence of thinkers like Zarathustra, Kong Zi, Socrates, Plato, Mahavira, and Gautama Buddha.",
          "Shift from elaborate Vedic sacrifices (Rajasuya, Ashvamedha) toward questioning the meaning of life and rebirth.",
          "Proliferation of 64 schools of thought recorded in Buddhist texts.",
          "Public philosophical debates in kutagarashalas where truth was tested through dialogue.",
          "Critique of Vedic authority and caste rigidity by Shramana traditions (Buddhism & Jainism).",
        ],
        conclusion: "These debates reshaped Indian society, ethics, and state patronage for centuries.",
      },
    },
  },
  {
    id: "t4-buddhism-jainism",
    number: 2,
    title: "Buddhism & Jainism Core Teachings",
    subtitle: "Ahimsa, Four Noble Truths, Anicca & the Sangha",
    timeframe: "c. 6th–3rd Century BCE",
    sceneKey: "history-buddhism",
    hotspots: [
      {
        id: "hs-jain-ahimsa",
        label: "Jaina Worldview & Ahimsa",
        x: 25,
        y: 44,
        dateOrPeriod: "24 Tirthankaras (Mahavira: 24th)",
        keywords: ["24 Tirthankaras", "Ahimsa", "Karma Cycle", "Asceticism"],
        primarySource: "Uttaradhyayana Sutta & Jaina Agamas (Prakrit)",
        examSummary:
          "Vardhamana Mahavira was the 24th Tirthankara. Jainism teaches that the entire world—even stones, rocks, and water—has life (animism), making strict ahimsa (non-injury) central to freeing the soul from karma through asceticism.",
        hinglishHook: "Jainism: Stones & water mein bhi life hai — strict Ahimsa + 5 Vows se moksha!",
      },
      {
        id: "hs-buddha-path",
        label: "Buddha's Middle Path & Anicca",
        x: 52,
        y: 44,
        dateOrPeriod: "Siddhartha Gautama (Bodh Gaya)",
        keywords: ["Anicca (Transient)", "Anatta (Soulless)", "Dukkha", "Nibbana"],
        primarySource: "Sutta Pitaka (Buddhavachana) & Vinaya Pitaka",
        examSummary:
          "After leaving his palace at Kapilavastu, Siddhartha attained enlightenment at Bodh Gaya. He taught that the world is transient (anicca) and soulless (anatta), sorrow (dukkha) is intrinsic, and the Middle Path leads to Nibbana (extinguishing the ego).",
        hinglishHook: "Buddha = Anicca (sab temporary) + Anatta + Middle Path (no extremes) -> Nibbana!",
      },
      {
        id: "hs-sangha-therigatha",
        label: "The Sangha, Bhikkhunis & Tipitaka",
        x: 78,
        y: 44,
        dateOrPeriod: "1st Century BCE (Pali Compilation)",
        keywords: ["Sangha", "Mahapajapati Gotami", "Therigatha", "Tipitaka"],
        primarySource: "Vinaya Pitaka (rules), Sutta Pitaka (teachings), Abhidhamma Pitaka",
        examSummary:
          "Buddha founded the Sangha (monastic order). Initially only men joined; later Ananda persuaded Buddha to admit women—his foster mother Mahapajapati Gotami became the first bhikkhuni. The Therigatha preserves verses composed by liberated nuns (theris).",
        hinglishHook: "3 Baskets (Tipitaka): Vinaya = Rules, Sutta = Teachings, Abhidhamma = Philosophy; First Bhikkhuni = Mahapajapati Gotami!",
      },
    ],
    narrationCues: [
      {
        id: "cue-h4-4",
        hotspotId: "hs-jain-ahimsa",
        highlightTag: "Jaina Philosophy",
        hinglishText:
          "Jainism mein 24 Tirthankaras hue aur Vardhamana Mahavira 24th the. Unka core principle tha ki rocks, water, plants sab mein life hai — isliye extreme Ahimsa aur asceticism zaroori hai!",
      },
      {
        id: "cue-h4-5",
        hotspotId: "hs-buddha-path",
        highlightTag: "Buddha's Middle Path",
        hinglishText:
          "Siddhartha Gautama ko Bodh Gaya mein enlightenment mila. Buddha ne kaha duniya Anicca yaani transient hai aur Anatta yaani soulless hai — moderation aur Middle Path se Nibbana milta hai.",
      },
      {
        id: "cue-h4-6",
        hotspotId: "hs-sangha-therigatha",
        highlightTag: "Sangha & Tipitaka",
        hinglishText:
          "Sangha mein discipline Vinaya Pitaka se chalta tha. Ananda ke kehne par women ko bhi entry mili — Mahapajapati Gotami first bhikkhuni bani, aur unke poems Therigatha mein mile hain!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Tipitaka", definition: "Three baskets of Buddhist scripture: Vinaya Pitaka (monastic rules), Sutta Pitaka (teachings), Abhidhamma Pitaka (philosophy)." },
        { term: "Therigatha", definition: "Unique Buddhist text in Sutta Pitaka containing verses composed by bhikkhunis (nuns)." },
        { term: "Nibbana", definition: "Extinguishing of ego and desire, ending the cycle of rebirth and suffering." },
      ],
      importantDates: [
        { date: "c. 1st Century BCE", event: "Tipitaka written down in Pali in Sri Lanka" },
      ],
      primarySources: ["Tipitaka (Pali)", "Therigatha", "Ashokavadana"],
      hinglishRecallHook: "Vinaya=Rules, Sutta=Stories/Teachings, Abhidhamma=Philosophy; Therigatha = Nuns' songs.",
      fiveMarkBlueprint: {
        question: "Explain the structural organization and core teachings of Buddhism and the Sangha.",
        intro: "Buddhism emerged in the 6th century BCE offering an accessible ethical path beyond Vedic ritualism.",
        points: [
          "The world is transient (anicca), soulless (anatta), and marked by intrinsic sorrow (dukkha).",
          "Moderation via the Middle Path between severe penance and self-indulgence leads to Nibbana.",
          "Buddha emphasized individual effort ('Be lamps unto yourselves') over birth-based caste hierarchy.",
          "The Sangha operated democratically via consensus or voting on rules codified in the Vinaya Pitaka.",
          "Women gained admission through Mahapajapati Gotami, with spiritual songs preserved in the Therigatha.",
        ],
        conclusion: "Its egalitarian ethos and local-language teachings enabled Buddhism to spread rapidly across Asia.",
      },
    },
  },
  {
    id: "t4-sanchi-stupa",
    number: 3,
    title: "The Sanchi Stupa Cutaway & Symbols",
    subtitle: "Anatomy of a Mahastupa, Toranas & Hinayana-Mahayana shift",
    timeframe: "c. 3rd Century BCE–2nd Century CE",
    sceneKey: "history-stupa",
    hotspots: [
      {
        id: "hs-stupa-anda",
        label: "Anda, Harmika, Yashti & Chhatri",
        x: 50,
        y: 35,
        dateOrPeriod: "Ashokan Core → Shunga Stone Casing",
        keywords: ["Anda (Mound)", "Harmika (Sacred Balcony)", "Yashti (Mast)", "Chhatri (Umbrella)"],
        primarySource: "Great Stupa at Sanchi (Bhopal, Madhya Pradesh)",
        examSummary:
          "Stupas originated as simple semi-circular funerary mounds called Anda holding bodily relics of the Buddha. Above the Anda sits the Harmika (square balcony symbolizing the abode of the gods), from which rises a central mast (Yashti) topped by a Chhatri (umbrella).",
        hinglishHook: "Bottom-to-Top trick: A-H-Y-C -> Anda -> Harmika -> Yashti -> Chhatri!",
      },
      {
        id: "hs-stupa-vedika-torana",
        label: "Vedika Railings & 4 Carved Toranas",
        x: 22,
        y: 58,
        dateOrPeriod: "c. 2nd–1st Century BCE",
        keywords: ["Vedika (Railing)", "Pradakshinapatha", "Toranas (4 Gateways)", "Jataka Stories"],
        primarySource: "Votive inscriptions by ivory carvers of Vidisha on Sanchi gateways",
        examSummary:
          "A stone railing (Vedika) separates the sacred space from the secular world, enclosing a circumambulatory path (Pradakshinapatha). Four intricately carved stone gateways (Toranas) at cardinal directions depict Jataka tales—financed by kings, guilds (ivory workers of Vidisha), and ordinary devotees.",
        hinglishHook: "Ivory carvers of Vidisha ne ek Torana sponsor kiya — Votive inscriptions sabka naam batati hain!",
      },
      {
        id: "hs-stupa-aniconic",
        label: "Aniconic Symbols vs Mahayana Images",
        x: 79,
        y: 52,
        dateOrPeriod: "Early vs 1st Century CE Transition",
        keywords: ["Empty Seat (Meditation)", "Wheel (Sarnath)", "Shalabhanjika", "Hinayana vs Mahayana"],
        primarySource: "Relief sculptures on Sanchi Northern & Eastern Toranas",
        examSummary:
          "Early Sanchi art never carved Buddha in human form—using symbols instead: Empty Seat (meditation), Stupa (Mahaparinibbana), Wheel (first sermon at Sarnath), and auspicious folk motifs like Shalabhanjika & Gajalakshmi. Later, Mahayana introduced Bodhisattvas and Buddha statues, calling older tradition Hinayana ('lesser vehicle').",
        hinglishHook: "Early art mein Buddha dikhte nahi, symbols dikhte hain: Seat, Wheel, Stupa, Tree!",
      },
    ],
    narrationCues: [
      {
        id: "cue-h4-7",
        hotspotId: "hs-stupa-anda",
        highlightTag: "Stupa Anatomy",
        hinglishText:
          "Sanchi Stupa ka architecture top-to-bottom yaad kar lo! Semi-circular mound ko Anda kehte hain, upar gods ka balcony Harmika, beech mein Yashti mast aur sabse upar Chhatri umbrella!",
      },
      {
        id: "cue-h4-8",
        hotspotId: "hs-stupa-vedika-torana",
        highlightTag: "Vedika & Toranas",
        hinglishText:
          "Sacred area ko world se separate karti hai Vedika railing. Iske chaar carved gateways ko Toranas kehte hain — aur ek Torana toh Vidisha ke ivory carvers ne donate kiya tha!",
      },
      {
        id: "cue-h4-9",
        hotspotId: "hs-stupa-aniconic",
        highlightTag: "Symbols & Mahayana",
        hinglishText:
          "Early sculptures mein Buddha ka human face nahi hota tha — Empty Seat meditation dikhati thi, Wheel Sarnath sermon, aur Shalabhanjika folk traditions ki mixing proof karti hai!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Anda / Harmika / Yashti", definition: "Semi-circular dome / sacred square balcony / central mast crowned with umbrella (chhatri)." },
        { term: "Shalabhanjika", definition: "A woman swinging from a tree causing it to flower—a pre-Buddhist folk motif incorporated at Sanchi." },
        { term: "Bodhisattva", definition: "Compassionate beings in Mahayana Buddhism who delayed their own Nibbana to help others." },
      ],
      importantDates: [
        { date: "c. 3rd Century BCE", event: "Ashoka distributes Buddha's relics and raises early brick stupas" },
        { date: "c. 1st Century CE", event: "Emergence of Mahayana Buddhism and anthropomorphic Buddha images" },
      ],
      primarySources: ["Sanchi Votive Inscriptions", "Vessantara Jataka Reliefs"],
      hinglishRecallHook: "A-H-Y-C = Anda, Harmika, Yashti, Chhatri; Buddha symbols = Empty Seat, Stupa, Wheel.",
      fiveMarkBlueprint: {
        question: "Describe the structural features of the Sanchi Stupa and how it was financed and interpreted.",
        intro: "The Great Stupa at Sanchi is one of the best-preserved early Buddhist monuments illustrating composite architecture and devotion.",
        points: [
          "Core structure consists of the hemispherical Anda topped by the Harmika, Yashti, and Chhatri.",
          "Surrounded by a stone Vedika railing with a circumambulatory Pradakshinapatha and four ornate Toranas.",
          "Constructed through collective patronage—Satavahana kings, guilds (ivory workers of Vidisha), bhikkhus, and lay donors recorded in votive inscriptions.",
          "Early sculptures depicted Buddha symbolically: Empty Seat (meditation), Stupa (Mahaparinibbana), Wheel (first sermon).",
          "Folk motifs such as Shalabhanjika and Gajalakshmi demonstrate cultural integration at Sanchi.",
        ],
        conclusion: "Sanchi reflects both royal support and broad popular participation across early Indian society.",
      },
    },
  },
  {
    id: "t4-amaravati-fate",
    number: 4,
    title: "Fate of Amaravati vs Preservation of Sanchi",
    subtitle: "Why Sanchi survived in situ while Amaravati was dismantled",
    timeframe: "1796–1914 CE",
    sceneKey: "history-amaravati",
    hotspots: [
      {
        id: "hs-amaravati-loot",
        label: "Amaravati Dispersal (1796–1850s)",
        x: 26,
        y: 48,
        dateOrPeriod: "1796–1850s CE",
        keywords: ["Guntur (Andhra)", "Colin Mackenzie", "Walter Elliot", "British Museum"],
        primarySource: "Colin Mackenzie drawings (1816) & Elliot Marbles",
        examSummary:
          "Discovered in 1796 by a local raja building a temple, Amaravati was pillaged before archaeologists understood its importance. Sculptures were shipped to Calcutta, Madras, and London by Walter Elliot and others, leaving the Mahachaitya ruined.",
        hinglishHook: "Amaravati pehle mil gaya (1796), par tab ASI nahi tha — slabs London aur Madras bhej diye gaye!",
      },
      {
        id: "hs-sanchi-bhopal",
        label: "Begums of Bhopal Save Sanchi",
        x: 74,
        y: 46,
        dateOrPeriod: "1818–1914 CE",
        keywords: ["Shahjehan Begum", "Sultan Jehan Begum", "John Marshall", "Plaster Casts"],
        primarySource: "John Marshall's volumes dedicated to Sultan Jehan Begum",
        examSummary:
          "Discovered in 1818, Sanchi survived intact partly because European powers accepted plaster-cast replicas instead of the original Toranas. Shahjehan Begum and Sultan Jehan Begum of Bhopal funded a museum, guesthouse, and John Marshall's conservation publications.",
        hinglishHook: "Sanchi Bachao Heroes: Shahjehan Begum & Sultan Jehan Begum ne plaster casts dekar originals bacha liye!",
      },
    ],
    narrationCues: [
      {
        id: "cue-h4-10",
        hotspotId: "hs-amaravati-loot",
        highlightTag: "Tragedy of Amaravati",
        hinglishText:
          "Sanchi aur Amaravati dono grand stupas the, par Amaravati kyun ruin hua? Kyunki 1796 mein discovery ke baad colonial officers aur local rajas uske slabs ukhaad kar Madras, Calcutta aur London le gaye!",
      },
      {
        id: "cue-h4-11",
        hotspotId: "hs-sanchi-bhopal",
        highlightTag: "Preservation at Sanchi",
        hinglishText:
          "Sanchi 1818 mein mila jab conservation awareness badh chuki thi! Bhopal ki Shahjehan Begum aur Sultan Jehan Begum ne French/British collectors ko plaster casts diye, museum banwaya aur originals safe rakhe!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "H.H. Cole's Principle", definition: "Archaeologist H.H. Cole argued in the 1880s that museums should hold plaster casts while originals remain in situ." },
        { term: "Begums of Bhopal", definition: "Shahjehan Begum and Sultan Jehan Begum financed preservation, museum upkeep, and John Marshall's volumes at Sanchi." },
      ],
      importantDates: [
        { date: "1796 CE", event: "Amaravati mound stumbled upon by local raja" },
        { date: "1818 CE", event: "Sanchi Stupa documented while still largely intact" },
      ],
      primarySources: ["Shahjehan Begum & Sultan Jehan Begum patronage records", "H.H. Cole's preservation memoranda"],
      hinglishRecallHook: "Amaravati = Early discovery (1796) + No in-situ policy = Scattered slabs; Sanchi = 1818 + Bhopal Begums + Plaster casts = Saved!",
      fiveMarkBlueprint: {
        question: "Why did the Sanchi Stupa survive while the Amaravati Stupa did not?",
        intro: "Although both Sanchi and Amaravati were magnificent Buddhist monuments, their modern histories diverged sharply.",
        points: [
          "Timing of Discovery: Amaravati was found in 1796 before heritage conservation norms existed, whereas Sanchi was found in 1818 with three gateways still standing.",
          "Colonial Removal: Officials like Walter Elliot carried Amaravati slabs away to Madras, Calcutta, and London.",
          "Shift in Policy: By the late 19th century, H.H. Cole championed preserving originals in situ.",
          "Plaster-Cast Diplomacy: French and British museums accepted plaster-cast copies of Sanchi's eastern gateway instead of removing the stone original.",
          "Wise Patronage: Shahjehan Begum and Sultan Jehan Begum of Bhopal funded restoration, a museum, and John Marshall's conservation work.",
        ],
        conclusion: "Sanchi's survival underscores how local royal patronage and changing archaeological ethics preserved Indian heritage.",
      },
    },
  },
  {
    id: "t5-puranic-temples",
    number: 5,
    title: "Puranic Hinduism & Early Temple Architecture",
    subtitle: "Vaishnavism, Shaivism, Garbhagriha, Shikhara & Kailashnatha Ellora",
    timeframe: "c. 4th–8th Century CE",
    sceneKey: "hist-archive",
    hotspots: [
      {
        id: "hs-h4-puranic",
        label: "Vaishnavism (10 Avatars) & Shaivism",
        x: 20,
        y: 31,
        dateOrPeriod: "Bhakti & Puranas",
        keywords: ["10 Avatars (Dashavatara)", "Linga Emblem", "Puranas (Simple Sanskrit)", "Vasudeva-Krishna"],
        primarySource: "Puranic compilations accessible to women and Shudras",
        examSummary:
          "Alongside Mahayana Buddhism, Puranic Hinduism evolved around devotion (bhakti) to Vishnu (worshipped in ten avatars including Varaha) and Shiva (symbolised by the linga and human sculptures). Puranas were written in simple Sanskrit verse to be heard by women and Shudras.",
        hinglishHook: "Vishnu = 10 Avatars (Varaha); Shiva = Linga; Puranas = Simple Sanskrit taaki women aur Shudras bhi sun sakein!",
      },
      {
        id: "hs-h4-temples",
        label: "Garbhagriha, Shikhara & Caves",
        x: 50,
        y: 31,
        dateOrPeriod: "c. 4th–6th Century CE",
        keywords: ["Garbhagriha (Sanctum)", "Shikhara (Tower)", "Deogarh Temple", "Barabar Caves (Ashoka)"],
        primarySource: "Early Gupta stone temples at Deogarh (UP) & Barabar rock-cut caves (Bihar)",
        examSummary:
          "Early temples began as a small square room called the garbhagriha (housing the central deity) with a single doorway. Gradually, a tall tower—the shikhara—rose over the shrine, alongside assembly halls (mandapas), ornate pillars, and rock-cut caves starting from Ashoka's Barabar caves for Ajivikas.",
        hinglishHook: "Garbhagriha = Central square room -> upar Shikhara tower + Mandapa halls; Barabar Caves = Ashoka for Ajivikas!",
      },
      {
        id: "hs-h4-ellora",
        label: "Kailashnatha Temple at Ellora",
        x: 80,
        y: 31,
        dateOrPeriod: "c. 8th Century CE",
        keywords: ["Single Rock Monolith", "Rashtrakuta Patronage", "Maharashtra", "Colonial Art Misreadings"],
        primarySource: "Kailashnatha Temple inscription: 'Oh how did I make it!'",
        examSummary:
          "Culminating the rock-cut tradition, the 8th-century Kailashnatha Temple at Ellora (dedicated to Shiva) was carved top-down from a single cliff. Historians also note how 19th-century European scholars misread multi-armed Hindu/Buddhist sculptures until they linked them to Puranic texts.",
        hinglishHook: "Ellora ka Kailashnatha = Ek single giant pahad ko upar se kaat kar banaya monolith temple!",
      },
    ],
    narrationCues: [
      {
        id: "cue-h4-12",
        hotspotId: "hs-h4-puranic",
        highlightTag: "Puranic Hinduism",
        hinglishText:
          "Issi daur mein Puranic Hinduism grow hua — Vishnu ke das Avatars aur Shiva ke Linga symbol par bhakti focus hui, aur Puranas simple Sanskrit mein likhe gaye!",
      },
      {
        id: "cue-h4-13",
        hotspotId: "hs-h4-temples",
        highlightTag: "Garbhagriha & Shikhara",
        hinglishText:
          "Early temples ek simple square room 'Garbhagriha' se shuru hue, phir unke upar tall Shikhara tower, pillars aur Mandapa halls jude — aur Ashoka ne Ajivikas ke liye Barabar caves banwayin!",
      },
      {
        id: "cue-h4-14",
        hotspotId: "hs-h4-ellora",
        highlightTag: "Ellora Monolith",
        hinglishText:
          "Rock-cut engineering ka peak tha 8th century ka Kailashnatha Temple Ellora mein — poora temple ek single rock mountain ko top-down carve karke banaya gaya!",
      },
    ],
    examNotes: {
      keyTerms: [
        { term: "Garbhagriha & Shikhara", definition: "Square inner sanctum housing the deity and the tall superstructure tower built above it." },
        { term: "Barabar Caves", definition: "Rock-cut caves in Bihar hollowed out by Ashoka in the 3rd century BCE for Ajivika ascetics." },
      ],
      importantDates: [
        { date: "c. 8th Century CE", event: "Carving of monolithic Kailashnatha Temple at Ellora" },
      ],
      primarySources: ["Deogarh Vishnu Temple sculptures", "Kailashnatha Temple, Ellora"],
      hinglishRecallHook: "Vishnu 10 Avatars + Garbhagriha/Shikhara + Barabar (Ashoka) + Kailashnatha (Ellora single rock)!",
      fiveMarkBlueprint: {
        question: "Trace the growth of Puranic Hinduism and the architectural evolution of early Indian temples.",
        intro: "Between the 4th and 8th centuries CE, devotional traditions transformed both religious texts and sacred stone architecture.",
        points: [
          "Vaishnavism & Dashavatara: Worship of Vishnu's ten avatars strengthened personal bhakti and assimilated regional deities.",
          "Shaivism & Puranas: Shiva was revered through the linga and iconography, with Puranas composed in accessible Sanskrit.",
          "Temple Core (Garbhagriha): Early shrines were simple square chambers housing the main image.",
          "Shikhara & Mandapa: Taller spires (shikhara), walls, and assembly halls evolved by the 5th–6th centuries CE (e.g., Deogarh).",
          "Rock-Cut Climax: Starting from Ashoka's Barabar caves for Ajivikas, rock-cut art peaked in the monolithic Kailashnatha Temple at Ellora.",
        ],
        conclusion: "Early temple architecture visually united sculptural storytelling with evolving Puranic devotion.",
      },
    },
  },
];
