import type { Topic } from "../../types/history";
import { buildTopicsFromSpecs } from "./chapterFactory";

export const HISTORY_REMAINING_TOPICS: Record<string, Topic[]> = {
  "ch-2": buildTopicsFromSpecs([
    {
      id: "ch2-t1-mahajanapadas",
      number: 1,
      title: "Prinsep, 16 Mahajanapadas & Magadha",
      subtitle: "Brahmi decipherment (1838) and rise of the premier early state",
      timeframe: "c. 6th–4th Century BCE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch2-prinsep",
          label: "James Prinsep & Piyadassi (1838)",
          dateOrPeriod: "1838 CE",
          keywords: ["Brahmi", "Kharosthi", "Piyadassi (Asoka)", "Mint Officer"],
          primarySource: "Ashokan pillar and rock edicts deciphered by James Prinsep",
          examSummary:
            "In the 1830s, East India Company mint officer James Prinsep deciphered Brahmi and Kharosthi scripts, identifying 'Piyadassi' (pleasant to behold) with Emperor Asoka.",
          hinglishHook: "1838 mein James Prinsep ne Brahmi-Kharosthi crack kiya -> Piyadassi hi Ashoka nikla!",
          narrationTag: "Prinsep's Breakthrough",
          hinglishNarration:
            "1830s mein James Prinsep ne Brahmi aur Kharosthi scripts decipher ki — aur pata chala ki inscriptions ka 'Piyadassi' koi aur nahi, Emperor Asoka the!",
        },
        {
          id: "hs-ch2-mahajanapadas",
          label: "Sixteen Mahajanapadas & Oligarchies",
          dateOrPeriod: "c. 6th Century BCE",
          keywords: ["16 States", "Ganas / Sanghas", "Dharmasutras", "Iron Plough"],
          primarySource: "Early Buddhist Anguttara Nikaya & Jaina texts",
          examSummary:
            "The 6th century BCE marks a major turning point: early states, iron-tipped plough agriculture, coinage, and 16 mahajanapadas (most ruled by kings, while ganas/sanghas like Vajji were oligarchies).",
          hinglishHook: "6th BCE = Iron + Coins + 16 Mahajanapadas + Ganas/Sanghas (Vajji)!",
          narrationTag: "16 Mahajanapadas",
          hinglishNarration:
            "Sixth century BCE turning point tha — iron plough, silver punch-marked coins aur 16 Mahajanapadas ubhre. Vajji jaise Ganas mein power rajas share karte the!",
        },
        {
          id: "hs-ch2-magadha",
          label: "Why Magadha Became Most Powerful",
          dateOrPeriod: "6th–4th Century BCE",
          keywords: ["Fertile Soil", "Iron Mines (Jharkhand)", "Elephants", "Ganga Navigation", "Rajagaha → Pataliputra"],
          primarySource: "Accounts of Bimbisara, Ajatasattu & Mahapadma Nanda",
          examSummary:
            "Magadha dominated due to productive agriculture, accessible iron mines in Jharkhand, forest elephants for the army, cheap river transport along the Ganga, ambitious rulers, and fortified capitals (Rajagaha and Pataliputra).",
          hinglishHook: "Magadha TOPPER trick: F-I-E-R-C (Fertile soil, Iron, Elephants, Rivers, Capital Pataliputra)!",
          narrationTag: "Rise of Magadha",
          hinglishNarration:
            "Magadha sabse powerful kyun bana? Fertile Ganga soil, Jharkhand ke iron mines, army ke elephants, cheap river transport aur Pataliputra jaisi strategic capital!",
        },
      ],
      keyTerms: [
        { term: "Piyadassi", definition: "Title meaning 'pleasant to behold', referring to Mauryan Emperor Asoka." },
        { term: "Ganas / Sanghas", definition: "Oligarchies where power was shared by multiple rajas (e.g., Vajji)." },
      ],
      importantDates: [
        { date: "c. 6th Century BCE", event: "Rise of 16 Mahajanapadas and punch-marked coinage" },
        { date: "1838 CE", event: "James Prinsep deciphers Brahmi script" },
      ],
      primarySources: ["Ashokan Inscriptions", "Buddhist & Jaina Canonical Texts"],
      hinglishRecallHook: "Prinsep (1838) -> 16 Mahajanapadas -> Magadha wins via Iron, Elephants, Ganga & Capitals!",
      fiveMarkQuestion: "Explain the factors responsible for the rise of Magadha as the most powerful Mahajanapada.",
      fiveMarkIntro: "Between the 6th and 4th centuries BCE, Magadha (modern Bihar) outpaced all other Mahajanapadas to establish territorial supremacy.",
      fiveMarkPoints: [
        "Productive Agriculture: Fertile alluvial soil in the Ganga plain yielded reliable agrarian surplus.",
        "Iron Mines: Rich iron deposits in present-day Jharkhand supplied superior tools and weapons.",
        "Military Elephants: Dense regional forests provided war elephants crucial for royal armies.",
        "Riverine Communications: The Ganga and its tributaries enabled cheap transport and trade.",
        "Ambitious Rulers & Capitals: Leaders like Bimbisara and Ajatasattu combined with strategic capitals Rajagaha and Pataliputra.",
      ],
      fiveMarkConclusion: "Ecological advantages combined with dynamic statecraft turned Magadha into the core of the Mauryan Empire.",
    },
    {
      id: "ch2-t2-mauryan-dhamma",
      number: 2,
      title: "The Mauryan Empire & Ashoka's Dhamma",
      subtitle: "Five political centres, Arthashastra, Megasthenes & Dhamma Mahamattas",
      timeframe: "c. 321–185 BCE",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch2-sources",
          label: "Sources: Indica & Arthashastra",
          dateOrPeriod: "c. 321 BCE",
          keywords: ["Chandragupta Maurya", "Megasthenes (Indica)", "Kautilya (Arthashastra)", "5 Political Centres"],
          primarySource: "Fragments of Megasthenes' Indica & Kautilya's Arthashastra",
          examSummary:
            "Founded by Chandragupta Maurya (c. 321 BCE), the empire is reconstructed via Megasthenes' Indica (listing 6 military subcommittees), Kautilya's Arthashastra, and Ashokan rock/pillar inscriptions.",
          hinglishHook: "Maurya 5 Centres: Pataliputra + Taxila, Ujjayini, Tosali, Suvarnagiri (P-TUTS)!",
          narrationTag: "Mauryan Administration",
          hinglishNarration:
            "Chandragupta Maurya ne 321 BCE mein empire banaya. Pataliputra capital tha aur chaar provincial centres the — Taxila, Ujjayini, Tosali aur Suvarnagiri (gold mines ke liye)!",
        },
        {
          id: "hs-ch2-military",
          label: "Provinces & Army Subcommittees",
          dateOrPeriod: "c. 3rd Century BCE",
          keywords: ["Taxila & Ujjayini (Trade)", "Suvarnagiri (Gold)", "6 Subcommittees", "Uniformity Debate"],
          primarySource: "Megasthenes' account of Mauryan military committee",
          examSummary:
            "Megasthenes describes a 30-member committee with six subcommittees (navy, transport/provisions, foot-soldiers, horses, chariots, elephants). Control was strongest around Pataliputra and provincial hubs rather than uniform everywhere.",
          hinglishHook: "Army mein 6 subcommittees! Par control poore India mein ek jaisa nahi — core zones mein strongest tha!",
          narrationTag: "Military & Control",
          hinglishNarration:
            "Megasthenes batate hain ki army chalane ke liye 6 subcommittees thi — navy se lekar elephants aur transport tak! Historians maante hain control centres ke paas sabse tight tha.",
        },
        {
          id: "hs-ch2-dhamma",
          label: "Ashoka's Dhamma & Mahamattas",
          dateOrPeriod: "c. 268–232 BCE",
          keywords: ["Respect Elders", "Generosity to Brahmanas/Sramanas", "Non-Violence", "Dhamma Mahamattas"],
          primarySource: "Major Rock Edicts & Pillar Edicts of Asoka",
          examSummary:
            "After conquering Kalinga, Ashoka propagated Dhamma—simple ethical principles (respecting elders, treating slaves kindly, religious tolerance) enforced by special officers called Dhamma Mahamattas.",
          hinglishHook: "Dhamma koi new religion nahi, universal ethics tha — spread karne ke liye Dhamma Mahamattas appoint hue!",
          narrationTag: "Ashoka's Dhamma",
          hinglishNarration:
            "Ashoka ne apna message rocks aur pillars par khudwaya! Unka Dhamma simple ethical rules the — elders ki respect, tolerance aur kind treatment, jise Dhamma Mahamattas spread karte the.",
        },
      ],
      keyTerms: [
        { term: "Dhamma Mahamatta", definition: "Special officers appointed by Ashoka to spread the message of Dhamma." },
        { term: "Suvarnagiri", definition: "'Golden Mountain' in Karnataka, Mauryan provincial centre tapping gold mines." },
      ],
      importantDates: [
        { date: "c. 321 BCE", event: "Chandragupta Maurya founds the Mauryan Empire" },
        { date: "c. 268–232 BCE", event: "Reign of Emperor Asoka and engraving of edicts" },
      ],
      primarySources: ["Megasthenes' Indica", "Kautilya's Arthashastra", "Ashokan Edicts"],
      hinglishRecallHook: "Maurya 5 Centres = P-TUTS (Pataliputra, Taxila, Ujjayini, Tosali, Suvarnagiri) + Dhamma Mahamattas!",
      fiveMarkQuestion: "Explain the main features of Mauryan administration and the sources used to reconstruct it.",
      fiveMarkIntro: "Extending from Afghanistan to Andhra and Odisha, the Mauryan Empire (c. 321–185 BCE) developed a multi-tiered administrative network.",
      fiveMarkPoints: [
        "Diverse Historical Sources: Archaeological Ashokan edicts, Megasthenes' Indica, Kautilya's Arthashastra, and Buddhist/Puranic texts.",
        "Five Major Political Centres: Capital Pataliputra plus provincial hubs Taxila, Ujjayini, Tosali, and Suvarnagiri.",
        "Core vs Frontier Control: Administration was tightest near capitals and along long-distance trade routes rather than uniform across forests.",
        "Military Organisation: Six subcommittees documented by Megasthenes coordinated navy, transport, infantry, cavalry, chariots, and elephants.",
        "Dhamma Mahamattas: Special officers appointed by Asoka to foster moral cohesion and social harmony.",
      ],
      fiveMarkConclusion: "Though short-lived (~150 years), Mauryan governance set an enduring benchmark for early Indian statecraft.",
    },
    {
      id: "ch2-t3-kingship-economy",
      number: 3,
      title: "Divine Kingship, Guilds & Land Grants",
      subtitle: "Kushanas, Samudragupta Prayaga Prashasti, Shrenis & Prabhavati Gupta",
      timeframe: "c. 200 BCE–600 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch2-divine",
          label: "Divine Kings & Prayaga Prashasti",
          dateOrPeriod: "1st–4th Century CE",
          keywords: ["Kushanas (Devaputra)", "Colossal Statues (Mat)", "Harishena", "Samudragupta"],
          primarySource: "Prayaga Prashasti (Allahabad Pillar Inscription) composed in Sanskrit by Harishena",
          examSummary:
            "Kushanas projected godlike authority as 'Devaputra' (Son of God) with colossal statues at Mat near Mathura. Later, Samudragupta's court poet Harishena composed the Sanskrit Prayaga Prashasti praising him as equal to the gods.",
          hinglishHook: "Kushanas = 'Devaputra' title + Mathura statues; Samudragupta = Harishena ki Prayaga Prashasti!",
          narrationTag: "Notions of Kingship",
          hinglishNarration:
            "Kings apna status badhane ke liye khud ko gods se jodte the! Kushana rulers ne 'Devaputra' title liya aur Mat mein huge statues lagwaye; Harishena ne Samudragupta par Prayaga Prashasti likhi!",
        },
        {
          id: "hs-ch2-agrahara",
          label: "Gahapati, Vellalar & Prabhavati Gupta",
          dateOrPeriod: "c. 4th–5th Century CE",
          keywords: ["Gahapati (Head of Household)", "Vellalar & Adimai", "Prabhavati Gupta", "Agrahara"],
          primarySource: "Copper plate land grant inscription of Vakataka Queen Prabhavati Gupta",
          examSummary:
            "Rural society spanned large Tamil landowners (vellalar), ploughmen (uzhavar), slaves (adimai), and northern gahapatis. Although Dharmashastras barred women from property, Vakataka Queen Prabhavati Gupta made an independent agrahara land grant.",
          hinglishHook: "Prabhavati Gupta exception: Dharmashastras ke against jaakar independent land grant (Agrahara) kiya!",
          narrationTag: "Land Grants & Society",
          hinglishNarration:
            "Dharmashastras ke hisaab se women ko independent land right nahi tha, par Chandragupta II ki beti Prabhavati Gupta ne queen hote hue copper plate land grant (Agrahara) kiya!",
        },
        {
          id: "hs-ch2-guilds-coins",
          label: "Shrenis (Guilds) & Roman Gold Trade",
          dateOrPeriod: "c. 1st Century BCE–6th CE",
          keywords: ["Shrenis (Craft Guilds)", "Masattuvan / Setthis", "Kushana & Gupta Gold Coins", "Yaudheyas"],
          primarySource: "Kushana, Gupta gold coins & Roman hoards in South India",
          examSummary:
            "Urban craft producers and merchants organized into Shrenis (guilds) regulating raw materials and sales. Indo-Greeks issued the first coins bearing rulers' names, Kushanas minted India's earliest gold coins, and Gupta gold coins highlight brisk long-distance trade.",
          hinglishHook: "Indo-Greeks = 1st portrait coins; Kushanas = 1st Gold coins; Guptas = Purest Gold; Shrenis = Guilds!",
          narrationTag: "Trade & Coinage",
          hinglishNarration:
            "Towns mein merchants Shrenis (guilds) banate the! Indo-Greeks ne pehli baar ruler ke name wale coins nikale, Kushanas ne first gold coins, aur South India mein Roman coins mile hain!",
        },
      ],
      keyTerms: [
        { term: "Prashasti", definition: "Eulogy composed in praise of kings by court poets (e.g., Harishena's Prayaga Prashasti)." },
        { term: "Agrahara", definition: "Land granted to a Brahmana, usually exempted from land revenue and taxes." },
      ],
      importantDates: [
        { date: "c. 1st Century CE", event: "Kushanas issue first gold coins in India" },
        { date: "c. 4th Century CE", event: "Harishena composes Prayaga Prashasti; Prabhavati Gupta's land grant" },
      ],
      primarySources: ["Prayaga Prashasti", "Prabhavati Gupta Copper Plate", "Periplus of the Erythraean Sea"],
      hinglishRecallHook: "Kushana = Devaputra + Gold; Samudragupta = Prayaga Prashasti; Prabhavati = Agrahara exception!",
      fiveMarkQuestion: "What do land grants and coinage reveal about socio-economic changes between c. 200 BCE and 600 CE?",
      fiveMarkIntro: "Inscriptions and numismatic evidence illuminate changing rural hierarchies, royal authority, and trans-regional trade.",
      fiveMarkPoints: [
        "Land Grants & Agrarian Expansion: Copper plates record agrahara grants to religious institutions/Brahmanas to expand cultivation.",
        "Gender Exception: Prabhavati Gupta's grant shows elite royal women could bypass Dharmashastra restrictions on property.",
        "Numismatic Milestones: Punch-marked silver/copper coins evolved into Indo-Greek portrait coins and Kushana/Gupta gold coins.",
        "Roman & Maritime Trade: Hoards of Roman coins in South India confirm spice and textile exports across the Arabian Sea.",
        "Debate on Decline: Reduced Gupta coin circulation after the 6th century CE sparks debate over trade slump vs rise of new exchange networks.",
      ],
      fiveMarkConclusion: "Together, coins and copper-plate charters uncover both elite power projection and vibrant artisanal commerce.",
    },
  ]),

  "ch-3": buildTopicsFromSpecs([
    {
      id: "ch3-t1-critical-edition",
      number: 1,
      title: "Critical Edition of the Mahabharata & Kinship",
      subtitle: "V.S. Sukthankar's 47-year project (1919) & patriliny vs gotra norms",
      timeframe: "1919–1966 CE & c. 500 BCE–500 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch3-sukthankar",
          label: "V.S. Sukthankar's Critical Edition (1919)",
          dateOrPeriod: "1919–1966 (47 Years)",
          keywords: ["V.S. Sukthankar", "Sanskrit Manuscripts", "13,000 Pages", "Regional Variations"],
          primarySource: "Bhandarkar Oriental Research Institute Critical Edition of Mahabharata",
          examSummary:
            "Initiated in 1919 under Sanskritist V.S. Sukthankar, scholars compared Sanskrit manuscripts from Kashmir to Kerala over 47 years, selecting common verses and recording massive regional variations in footnotes across 13,000+ pages.",
          hinglishHook: "1919 mein V.S. Sukthankar + Team -> 47 saal -> 13,000 pages! Common verses + Footnotes mein regional differences!",
          narrationTag: "Critical Edition (1919)",
          hinglishNarration:
            "1919 mein V.S. Sukthankar ne Mahabharata ka Critical Edition start kiya — poore India se Sanskrit manuscripts compare karke 47 saal mein 13,000 pages publish hue!",
        },
        {
          id: "hs-ch3-kinship",
          label: "Patriliny & Eight Marriage Forms",
          dateOrPeriod: "c. 500 BCE Onwards",
          keywords: ["Patriliny", "Exogamy", "Kanyadana", "Polygyny & Polyandry (Draupadi)"],
          primarySource: "Manusmriti & Dharmasutras marriage classifications",
          examSummary:
            "Elite families largely traced descent through sons (patriliny), reinforced in Mahabharata's succession struggle. Daughters were married outside the kin group (exogamy) via kanyadana, though Draupadi's polyandry shows social norms weren't always followed.",
          hinglishHook: "Patriliny = Beta heir banega; Exogamy = Gotra ke bahar shaadi; Manusmriti mein 8 marriage types (1-4 Good, 5-8 Condemned)!",
          narrationTag: "Kinship & Marriage",
          hinglishNarration:
            "Mahabharata mein Kauravas aur Pandavas ki fight patriliny par thi! Dharmasutras mein exogamy aur kanyadana promote hua, par Draupadi ki polyandry exception dikhati hai.",
        },
        {
          id: "hs-ch3-gotra",
          label: "Satavahana Gotra Rule Exceptions",
          dateOrPeriod: "c. 2nd BCE–2nd CE",
          keywords: ["Gotra (Vedic Seer)", "Satavahana Queens", "Endogamy", "Metronymics (Gotami-puta)"],
          primarySource: "Satavahana royal inscriptions (Gotami-puta Siri-Satakani)",
          examSummary:
            "Brahmanical rules expected wives to adopt their husband's gotra and prohibited same-gotra marriage. Yet Satavahana queens retained their father's gotras (e.g., Gotami, Vasithi) and rulers used metronymics—though succession stayed patrilineal.",
          hinglishHook: "Satavahanas = Double twist! Queens ne father ka Gotra rakha aur Kings ne mother ka naam (Gotami-puta) use kiya!",
          narrationTag: "Gotra & Satavahanas",
          hinglishNarration:
            "Brahmanical rule ke opposite, Satavahana queens ne shaadi ke baad bhi apne father ka Gotra retain kiya, aur kings metronymics jaise Gotami-puta use karte the!",
        },
      ],
      keyTerms: [
        { term: "Patriliny / Matriliny", definition: "Tracing descent from father to son vs tracing descent through the mother." },
        { term: "Endogamy & Exogamy", definition: "Marriage within a unit (kin/caste) vs marriage outside the unit (gotra exogamy)." },
      ],
      importantDates: [
        { date: "1919–1966 CE", event: "Preparation of the Critical Edition of the Mahabharata by V.S. Sukthankar" },
      ],
      primarySources: ["Critical Edition (BORI)", "Manusmriti", "Satavahana Inscriptions"],
      hinglishRecallHook: "Sukthankar (1919, 47 yrs) + Patriliny + Satavahana Queens kept Gotra + Endogamy!",
      fiveMarkQuestion: "What did V.S. Sukthankar's Critical Edition reveal, and how did Satavahana practices challenge Brahmanical gotra rules?",
      fiveMarkIntro: "Comparing normative Sanskrit texts with regional manuscripts and inscriptions shows both shared traditions and sharp social deviations.",
      fiveMarkPoints: [
        "Method of Critical Edition: Beginning 1919, scholars spent 47 years collating manuscripts across India into 13,000 pages.",
        "Unity & Variation: Common Sanskrit verses spanned the subcontinent, while over half the pages documented regional textual variations.",
        "Gotra Rules in Dharmashastras: Women had to give up their father's gotra on marriage and could not marry within the same gotra.",
        "Satavahana Queen Names: Inscriptions show queens retained father's gotras (Gotama, Vasistha) rather than adopting husband's.",
        "Endogamy & Metronymics: Several Satavahana marriages were endogamous within kin groups, and rulers bore mother-derived names.",
      ],
      fiveMarkConclusion: "Thus, Brahmanical prescriptions were never universally enforced across every region or dynasty.",
    },
    {
      id: "ch3-t2-varna-jati",
      number: 2,
      title: "Varna, Jati, Non-Kshatriya Kings & Chandalas",
      subtitle: "Ideal social order vs real mobility, Nishadas & Untouchability",
      timeframe: "c. 600 BCE–600 CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch3-varna",
          label: "Four Varnas & Non-Kshatriya Kings",
          dateOrPeriod: "Purusha Sukta → Mauryas/Shakas",
          keywords: ["Four Varnas", "Mauryas (Low Origin?)", "Shungas & Kanvas (Brahmanas)", "Shakas (Mlechchhas)"],
          primarySource: "Rigveda Purusha Sukta, Manusmriti & Junagarh Inscription (Rudradaman)",
          examSummary:
            "Dharmashastras assigned kingship strictly to Kshatriyas, yet real dynasties defied this: Shungas/Kanvas were Brahmanas, Satavahanas claimed Brahmana status, and Shaka ruler Rudradaman (called 'mlechchha') rebuilt Lake Sudarshana and patronized Sanskrit.",
          hinglishHook: "Rule tha sirf Kshatriya king banega — par reality mein Mauryas, Brahmana Shungas, aur Shaka Rudradaman (Mlechchha) sab rule kiye!",
          narrationTag: "Varna vs Kingship",
          hinglishNarration:
            "Dharmashastras kehte the sirf Kshatriya king ban sakte hain, par Shungas Brahmana the, aur Shaka king Rudradaman ko 'mlechchha' bolne ke baad bhi unhone Sanskrit inscription likhwaya!",
        },
        {
          id: "hs-ch3-jati",
          label: "Jatis & Mandasor Silk Weavers",
          dateOrPeriod: "5th Century CE",
          keywords: ["Unlimited Jatis", "Guilds (Shreni)", "Mandasor Inscription", "Lata to Dashapura"],
          primarySource: "Mandasor Stone Inscription of Silk Weavers (c. 5th Century CE)",
          examSummary:
            "Unlike the fixed four Varnas, Jatis had no fixed limit—new occupational groups or tribes (like Nishadas) were classified as jatis. The Mandasor inscription records silk weavers migrating from Lata (Gujarat) to Dashapura and adopting varied trades.",
          hinglishHook: "Varna = Fixed 4; Jati = Unlimited! Mandasor (MP) ke silk weavers Lata se aaye aur alag professions liye!",
          narrationTag: "Jatis & Social Mobility",
          hinglishNarration:
            "Varna sirf chaar the, par Jatis unlimited thi! Mandasor inscription dikhata hai ki Gujarat ke silk weavers guild bana kar MP aaye aur alag-alag kaam bhi apnaye!",
        },
        {
          id: "hs-ch3-chandalas",
          label: "Beyond the Four Varnas: Chandalas",
          dateOrPeriod: "Manusmriti & 5th/7th CE Accounts",
          keywords: ["Untouchables", "Clappers (Fa Xian)", "Corpse Handling", "Matanga Jataka"],
          primarySource: "Manusmriti rules & Chinese pilgrims Fa Xian / Xuan Zang",
          examSummary:
            "People performing 'polluting' tasks like handling corpses were placed outside the varna order as untouchables (Chandalas). Manusmriti forced them outside villages, while Fa Xian noted they struck wood clappers to warn others—though Matanga Jataka reveals resistance.",
          hinglishHook: "Chandalas = Outside 4 Varnas; Fa Xian ne bataya woh street pe clapper bajate the; Matanga Jataka shows Bodhisatta perspective!",
          narrationTag: "Untouchability & Critique",
          hinglishNarration:
            "Chandalas ko chaar varnas ke bahar 'untouchable' rakha gaya. Chinese pilgrim Fa Xian ne likha ki unhe streets mein chalne se pehle clapper bajana padta tha!",
        },
      ],
      keyTerms: [
        { term: "Mlechchhas", definition: "Term used by Brahmanas for outsiders/foreigners like Shakas who did not follow Sanskrit norms." },
        { term: "Jati", definition: "Birth-based social category with no fixed numerical limit, absorbing new guilds and forest groups." },
      ],
      importantDates: [
        { date: "c. 2nd Century CE", event: "Shaka ruler Rudradaman repairs Sudarshana Lake" },
        { date: "c. 5th Century CE", event: "Mandasor inscription & Fa Xian's visit to India" },
      ],
      primarySources: ["Manusmriti", "Mandasor Inscription", "Accounts of Fa Xian & Xuan Zang"],
      hinglishRecallHook: "Varna (4) vs Jati (Unlimited) | Rudradaman (Mlechchha) | Mandasor Silk Weavers | Fa Xian on Chandalas!",
      fiveMarkQuestion: "Explain how historical evidence shows that social norms of Varna were not always strictly followed in practice.",
      fiveMarkIntro: "Although Dharmashastras prescribed rigid birth-based varna duties, epigraphic and literary evidence reveals considerable flexibility.",
      fiveMarkPoints: [
        "Non-Kshatriya Dynasties: Shungas and Kanvas were Brahmanas, while Satavahana Gautamiputra proclaimed himself an ekabrahmana.",
        "Integration of Outsiders: Shakas were branded mlechchhas, yet Rudradaman mastered Sanskrit traditions and renovated Lake Sudarshana.",
        "Growth of Jatis: New occupational guilds and forest dwellers like Nishadas were absorbed as numerous jatis beyond four varnas.",
        "Occupational Flexibility: The Mandasor inscription proves silk weavers migrated and pursued varied professions while retaining guild solidarity.",
        "Alternative Critiques: Buddhist texts like Sutta Pitaka rejected birth superiority and explained kingship via social contract (Mahasammata).",
      ],
      fiveMarkConclusion: "Normative texts reflected Brahmanical ideals rather than uniform lived reality across ancient India.",
    },
    {
      id: "ch3-t3-text-dynamic",
      number: 3,
      title: "Historians, Mahabharata Layers & Dynamic Text",
      subtitle: "Language, narrative vs didactic sections, Hastinapura excavation & Draupadi debate",
      timeframe: "c. 500 BCE–400 CE & 1951–52",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch3-sections",
          label: "Narrative vs Didactic Sections",
          dateOrPeriod: "c. 500 BCE–400 CE",
          keywords: ["Narrative (Stories)", "Didactic (Instructions)", "Bhagavad Gita", "Sutas → Brahmanas"],
          primarySource: "Content analysis of Mahabharata (original ~10,000 → ~100,000 verses)",
          examSummary:
            "Historians divide the Mahabharata into Narrative (stories, originally recited orally by Sutas/charioteer-bards) and Didactic (prescriptive social norms added later by Brahmanas, including the Bhagavad Gita), expanding it to 100,000 verses under Vyasa.",
          hinglishHook: "2 Sections: Narrative = Stories (Sutas); Didactic = Social teachings/Gita (Brahmanas) -> 10,000 se 1,00,000 verses!",
          narrationTag: "Narrative & Didactic",
          hinglishNarration:
            "Mahabharata ke do parts hain: Narrative yaani stories jo Sutas sunate the, aur Didactic yaani moral teachings (jaise Gita) jo baad mein Brahmanas ne likh kar add ki!",
        },
        {
          id: "hs-ch3-hastinapura",
          label: "B.B. Lal's Hastinapura Excavation",
          dateOrPeriod: "1951–52 CE",
          keywords: ["B.B. Lal", "Hastinapura (Meerut, UP)", "5 Occupational Levels", "Mud-Brick Houses"],
          primarySource: "ASI Excavation Report of Hastinapura by B.B. Lal (1951–52)",
          examSummary:
            "Archaeologist B.B. Lal excavated Hastinapura (Meerut, UP) in 1951–52 and identified five occupation phases: Level II (c. 12th–7th BCE) showed mud and mud-brick walls, while Level III (c. 6th–3rd BCE) featured soakage jars and brick drains—contrasting poetic epic palaces.",
          hinglishHook: "1951–52 mein B.B. Lal ne Hastinapura (Meerut) excavate kiya — 5 levels mile, par palaces simple mud-brick ke the!",
          narrationTag: "Hastinapura Archaeology",
          hinglishNarration:
            "1951–52 mein B.B. Lal ne Hastinapura excavate kiya — epic mein grand palaces likhe hain, par archaeology mein simple mud-brick houses aur soakage jars mile!",
        },
        {
          id: "hs-ch3-draupadi",
          label: "Why Polyandry? Historian Explanations",
          dateOrPeriod: "Dynamic Polyandry Debate",
          keywords: ["Polyandry", "Kunti's Command", "Himalayan Tradition", "Shortage of Women"],
          primarySource: "Adi Parvan episodes & Mahasweta Devi's 'Kunti O Nishadi'",
          examSummary:
            "Why did Draupadi marry five Pandavas? Historians offer multiple explanations: polyandry existed among ruling elites once, persisted in Himalayan regions, or responded to a wartime shortage of women—showing the epic's living, evolving nature.",
          hinglishHook: "Dynamic Text = Dead nahi, living book! Polyandry ke 3 clues: Old elite custom, Himalayan practice, ya shortage of women!",
          narrationTag: "Dynamic Text & Polyandry",
          hinglishNarration:
            "Mahabharata ek Dynamic Text hai — Draupadi ki polyandry par historians kehte hain ki shayad purani custom thi ya Himalayan region mein practice hota tha!",
        },
      ],
      keyTerms: [
        { term: "Didactic", definition: "Textual sections meant specifically for moral or social instruction rather than storytelling." },
        { term: "Dynamic Text", definition: "A literary work that continuously absorbs new regional stories, rewrites, and interpretations over centuries." },
      ],
      importantDates: [
        { date: "c. 500 BCE–400 CE", event: "Expansion of Mahabharata from ~10,000 to ~100,000 verses" },
        { date: "1951–52 CE", event: "B.B. Lal excavates Hastinapura in Meerut district, UP" },
      ],
      primarySources: ["Mahabharata", "B.B. Lal Excavation Report", "Mahasweta Devi's Kunti O Nishadi"],
      hinglishRecallHook: "Narrative (Sutas) + Didactic (Brahmanas) + B.B. Lal Hastinapura (1951–52) = Dynamic Mahabharata!",
      fiveMarkQuestion: "Why is the Mahabharata considered a 'dynamic text'? Discuss the elements historians examine when analysing it.",
      fiveMarkIntro: "The Mahabharata evolved over nearly a millennium, absorbing diverse stories, philosophical dialogues, and regional retellings.",
      fiveMarkPoints: [
        "Language & Dating: Composed in accessible Sanskrit across stages from c. 500 BCE to 400 CE (growing to 100,000 verses).",
        "Narrative vs Didactic Content: Combines heroic stories recited by Sutas with prescriptive Brahmana teachings like the Bhagavad Gita.",
        "Multiple Authors & Retellings: Attributed to sage Vyasa yet shaped by oral bards, Brahmanas, and modern writers like Mahasweta Devi.",
        "Archaeological Cross-Check: B.B. Lal's 1951–52 Hastinapura excavation tests epic descriptions against material mud-brick remains.",
        "Debating Social Norms: Episodes like Draupadi's polyandry spark multiple historical and anthropological interpretations.",
      ],
      fiveMarkConclusion: "Its capacity to continually inspire translations, drama, and sculpture keeps the Mahabharata genuinely dynamic.",
    },
  ]),

  "ch-5": buildTopicsFromSpecs([
    {
      id: "ch5-t1-albiruni",
      number: 1,
      title: "Al-Biruni & Kitab-ul-Hind",
      subtitle: "Khwarizm scholar, three barriers & comparison of Indian caste system",
      timeframe: "11th Century CE (1017 CE)",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch5-albiruni-life",
          label: "Khwarizm to Ghazni & Kitab-ul-Hind",
          dateOrPeriod: "1017 CE (11th Century)",
          keywords: ["Al-Biruni", "Khwarizm (Uzbekistan)", "Sultan Mahmud", "Arabic (80 Chapters)"],
          primarySource: "Al-Biruni's Kitab-ul-Hind written in Arabic (80 chapters)",
          examSummary:
            "Born in 973 CE in Khwarizm, Al-Biruni was brought as a hostage to Ghazni by Sultan Mahmud in 1017 CE. Studying Sanskrit texts with Brahmanas in Punjab, he wrote Kitab-ul-Hind in lucid Arabic across 80 geometric/analytical chapters.",
          hinglishHook: "Al-Biruni = Khwarizm (973) -> Ghazni (1017) -> Kitab-ul-Hind in Arabic (80 chapters: Question -> Sanskrit -> Comparison)!",
          narrationTag: "Al-Biruni's Background",
          hinglishNarration:
            "11th century mein Uzbekistan ke scholar Al-Biruni ko Mahmud Ghazni 1017 mein Ghazni le aaya. Unhone Sanskrit seekhi aur Arabic mein 80 chapters ki famous book Kitab-ul-Hind likhi!",
        },
        {
          id: "hs-ch5-barriers",
          label: "Three Barriers to Understanding India",
          dateOrPeriod: "Methodological Challenges",
          keywords: ["1. Language (Sanskrit)", "2. Religious Beliefs", "3. Self-Absorption / Insularity"],
          primarySource: "Chapter 1 of Kitab-ul-Hind on obstacles to translation",
          examSummary:
            "Al-Biruni noted three hurdles: (1) Sanskrit's vast vocabulary and grammar unlike Arabic/Persian; (2) sharp differences in religious practices; and (3) insularity/self-absorption of the local population.",
          hinglishHook: "3 Barriers Trick = L-R-I: Language (Sanskrit tough), Religion differences, Insularity (locals didn't share easily)!",
          narrationTag: "Three Barriers",
          hinglishNarration:
            "Al-Biruni ne teen barriers bataye jo unhe India samajhne mein aaye: pehla Sanskrit language ki difficulty, doosra religious differences, aur teesra locals ki insularity!",
        },
        {
          id: "hs-ch5-caste",
          label: "Caste View & Rejection of Pollution",
          dateOrPeriod: "Social Structure Analysis",
          keywords: ["4 Varnas + Antyaja", "Persian Parallels", "Disapproved Pollution Concept"],
          primarySource: "Al-Biruni's comparison with four ancient Persian social classes",
          examSummary:
            "Comparing Indian varnas with four ancient Persian classes (knights/princes, monks, astronomers, peasants), Al-Biruni proved social divisions weren't unique to India—though he firmly rejected the notion of ritual pollution as contrary to nature.",
          hinglishHook: "Al-Biruni ne Varna ko Persia ke 4 classes se compare kiya, par 'Pollution' concept ko clearly reject kar diya!",
          narrationTag: "Al-Biruni on Caste",
          hinglishNarration:
            "Caste system par Al-Biruni ne Persia ke chaar social classes ka example diya, par unhone untouchability aur pollution ke idea ko bilkul illogical bataya!",
        },
      ],
      keyTerms: [
        { term: "Kitab-ul-Hind", definition: "Al-Biruni's 80-chapter Arabic treatise on Indian religion, philosophy, festivals, astronomy, and laws." },
        { term: "Antyaja", definition: "Term noted by Al-Biruni for groups outside the four varnas (literally 'born outside the system')." },
      ],
      importantDates: [
        { date: "973 / 1017 CE", event: "Al-Biruni born in Khwarizm; brought to Ghazni by Mahmud" },
      ],
      primarySources: ["Kitab-ul-Hind (Arabic)", "Patanjali's Grammar translated by Al-Biruni"],
      hinglishRecallHook: "Al-Biruni (11th CE, Khwarizm) -> Kitab-ul-Hind (80 ch) -> 3 Barriers (L-R-I) -> Rejected Pollution!",
      fiveMarkQuestion: "Examine Al-Biruni's account of the caste system and the barriers he faced in understanding Indian society.",
      fiveMarkIntro: "In the 11th century, scholar Al-Biruni composed Kitab-ul-Hind after studying Sanskrit Brahmanical texts intensively.",
      fiveMarkPoints: [
        "Three Barriers: Difficulty of Sanskrit translation, wide differences in religious beliefs, and local insularity.",
        "Reliance on Normative Texts: Depended heavily on Vedas, Puranas, Bhagavad Gita, and Manusmriti rather than everyday observation.",
        "Persian Parallel: Showed four-fold social categories existed in ancient Persia too, proving hierarchy wasn't uniquely Indian.",
        "Antyaja Labour Role: Noted that groups outside the four varnas still formed vital economic networks within towns.",
        "Critique of Pollution: Rejected ritual impurity as unnatural, arguing everything impure naturally strives to regain purity.",
      ],
      fiveMarkConclusion: "Though book-centric, Al-Biruni offered a remarkably comparative and analytical lens on medieval India.",
    },
    {
      id: "ch5-t2-ibn-battuta",
      number: 2,
      title: "Ibn Battuta & The Rihla",
      subtitle: "Moroccan globe-trotter, Delhi Qazi, coconut/paan, cities & dawa/uluq",
      timeframe: "14th Century CE (1333–1347)",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch5-rihla",
          label: "Tangier to Muhammad bin Tughlaq's Court",
          dateOrPeriod: "1333–1347 CE",
          keywords: ["Tangier (Morocco)", "Rihla (Arabic)", "Qazi of Delhi", "Ibn Juzayy"],
          primarySource: "Ibn Battuta's Rihla dictated to Ibn Juzayy on returning to Morocco",
          examSummary:
            "Arriving in Sind in 1333 CE from Tangier, Morocco, Ibn Battuta impressed Sultan Muhammad bin Tughlaq and served as Qazi (judge) of Delhi, later sent as envoy to China (1342). Returning home, he recorded vivid observations in the Rihla.",
          hinglishHook: "Ibn Battuta = 14th CE Morocco -> 1333 Delhi -> Qazi under Muhammad bin Tughlaq -> Rihla book!",
          narrationTag: "The Rihla Journey",
          hinglishNarration:
            "14th century mein Morocco se aaye globetrotter Ibn Battuta 1333 mein Delhi pahunche! Sultan Muhammad bin Tughlaq ne unhe Qazi banaya, aur unki travel book 'Rihla' super famous hai.",
        },
        {
          id: "hs-ch5-coconut-cities",
          label: "Coconut, Paan, Delhi & Daulatabad",
          dateOrPeriod: "c. 1330s CE",
          keywords: ["Coconut (Human Head)", "Paan (Betel)", "Delhi (28 Gates)", "Daulatabad Markets"],
          primarySource: "Rihla descriptions of Indian bazaar music & unfamiliar crops",
          examSummary:
            "Writing for readers unfamiliar with India, Ibn Battuta compared the coconut to a human head and detailed paan (betel leaf). He praised Delhi as vast with 28 gates (Budaun gate largest) and Daulatabad's Tarababad market for singers.",
          hinglishHook: "Coconut = 'Human head' analogy! Delhi had 28 gates, aur Daulatabad mein Tarababad music market!",
          narrationTag: "Cities & Unfamiliar Wonders",
          hinglishNarration:
            "Ibn Battuta ne unfamiliar cheezon ko funny style mein samjhaya — coconut ko human head se compare kiya, paan bataya, aur Delhi ke 28 gates aur bustling bazaars ki tareef ki!",
        },
        {
          id: "hs-ch5-postal",
          label: "Efficient Postal System (Uluq & Dawa)",
          dateOrPeriod: "Communication Network",
          keywords: ["Uluq (Horse Post - 4 miles)", "Dawa (Foot Post - 3/mile)", "5 Days Sind to Delhi"],
          primarySource: "Rihla account of Sultanate courier relays",
          examSummary:
            "Ibn Battuta marveled at India's state postal relays: Uluq (royal horses stationed every 4 miles) and Dawa (three foot-runners per mile ringing brass bells). Dawa was faster—bringing Khurasan fruits and spy news from Sind to Delhi in just 5 days!",
          hinglishHook: "2 Postal Systems: Uluq = Horse (4 miles); Dawa = Foot runners (3 per mile + bells — EVEN FASTER, 5 days Sind-Delhi)!",
          narrationTag: "Uluq & Dawa Postal System",
          hinglishNarration:
            "Ibn Battuta sabse zyada India ke postal system se amazed the! Uluq horse post tha aur Dawa foot-runners post — par Dawa itna fast tha ki 5 din mein Sind se Delhi news aa jaati thi!",
        },
      ],
      keyTerms: [
        { term: "Rihla", definition: "Arabic travelogue of Ibn Battuta documenting 14th-century Afro-Eurasian societies." },
        { term: "Uluq & Dawa", definition: "Sultanate horse-relay post (every 4 miles) and faster foot-runner post (3 stations per mile)." },
      ],
      importantDates: [
        { date: "1333 CE", event: "Ibn Battuta reaches Sind and enters Muhammad bin Tughlaq's court" },
        { date: "1342 CE", event: "Dispatched as Tughlaq's imperial envoy to China" },
      ],
      primarySources: ["Ibn Battuta's Rihla (translated/recorded by Ibn Juzayy)"],
      hinglishRecallHook: "Ibn Battuta (14th CE) -> Tughlaq's Qazi -> Delhi 28 Gates + Coconut/Paan + Uluq (Horse) vs Dawa (Foot)!",
      fiveMarkQuestion: "How did Ibn Battuta describe Indian cities and the efficiency of the postal communication system?",
      fiveMarkIntro: "Unlike bookish scholars, 14th-century Moroccan traveller Ibn Battuta recorded vivid eyewitness observations of Indian urban life in the Rihla.",
      fiveMarkPoints: [
        "Bustling Cities: Described Delhi as India's largest city with 28 gates and Daulatabad (with its Tarababad bazaar) as equally grand.",
        "Thriving Bazaars: Markets were centres of both commerce and cultural life with mosques, temples, and music performances.",
        "Productive Agriculture: Noted two annual crop harvests supported by fertile soil and long-distance spice/cotton trade.",
        "Uluq (Horse Post): Royal horses stationed every four miles along imperial highways.",
        "Dawa (Foot Post): Three pavilions per mile where bell-ringing runners relayed fresh Khurasan fruit and state dispatches from Sind to Delhi in five days.",
      ],
      fiveMarkConclusion: "Ibn Battuta's Rihla reveals a deeply interconnected, urbanized, and logistically advanced 14th-century subcontinent.",
    },
    {
      id: "ch5-t3-bernier",
      number: 3,
      title: "François Bernier, Crown Ownership & Sati",
      subtitle: "French physician's East-West bias, Oriental Despotism & Women/Slaves",
      timeframe: "17th Century CE (1656–1668)",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch5-crown",
          label: "Bernier's 'Crown Ownership of Land' Myth",
          dateOrPeriod: "1656–1668 CE",
          keywords: ["François Bernier", "Dara Shukoh's Physician", "No Private Property", "No Middle State"],
          primarySource: "Bernier's 'Travels in the Mughal Empire' dedicated to King Louis XIV",
          examSummary:
            "French doctor François Bernier stayed 12 years (1656–68) in Mughal India and wrongly claimed the emperor owned all land. Arguing absence of private property ruined agriculture and erased any middle class ('no middle state in India'), he actually wrote to warn France's King Louis XIV.",
          hinglishHook: "Bernier (17th CE) ne King Louis XIV ko warn karne ke liye 'Crown Ownership' aur 'No Middle Class' ka flawed myth likha!",
          narrationTag: "Crown Ownership & Bias",
          hinglishNarration:
            "17th century ke French physician François Bernier ne Europe se compare karke India ko inferior dikhaya — unhone kaha Mughal emperor saari land own karta hai aur yahan middle class nahi hai!",
        },
        {
          id: "hs-ch5-oriental",
          label: "Oriental Despotism & Abul Fazl's Refutation",
          dateOrPeriod: "Historiographical Critique",
          keywords: ["Montesquieu", "Asiatic Mode (Marx)", "Imperial Karkhanas", "Abul Fazl (Tax on Crops)"],
          primarySource: "Ain-i Akbari & European treatises by Montesquieu / Karl Marx",
          examSummary:
            "Bernier's biased account fueled Montesquieu's 'Oriental Despotism' and Marx's stagnant 'Asiatic Mode of Production'. Yet Mughal records like Ain-i Akbari prove land revenue was tax on crops (not rent), and merchants, karkhanas, and Mahajans thrived.",
          hinglishHook: "Bernier -> Montesquieu (Oriental Despotism) -> Marx (Asiatic Mode) — par Abul Fazl ke Ain-i Akbari ne prove kiya yeh tax tha, crown ownership nahi!",
          narrationTag: "Eurocentric Critique",
          hinglishNarration:
            "Bernier ke ideas se Montesquieu aur Karl Marx ne 'Oriental Despotism' banaya, par Mughal records prove karte hain ki peasants ke paas ownership rights the aur cities mein rich merchants the!",
        },
        {
          id: "hs-ch5-women",
          label: "Women, Slaves & Sati Observations",
          dateOrPeriod: "14th–17th Century Society",
          keywords: ["12-Year-Old Sati (Lahore)", "Ibn Battuta's Slaves (Spies)", "Women Labourers"],
          primarySource: "Bernier's Lahore sati eyewitness account & Battuta's slave markets",
          examSummary:
            "Bernier used the tragic burning of a 12-year-old widow in Lahore to contrast East and West, though he noted some widows resisted. Meanwhile, Ibn Battuta recorded female slaves employed as spies and entertainers, alongside women working freely in agrarian/craft fields.",
          hinglishHook: "Battuta ne female slaves (spies/musicians) aur Bernier ne Lahore ki 12-year-old Sati par likha — par women farming & trade mein bhi active thi!",
          narrationTag: "Women & Slaves",
          hinglishNarration:
            "Travellers ne women par bhi likha — Bernier ne Lahore mein ek child widow ki Sati dekhi, toh Ibn Battuta ne bataya ki skilled female slaves Sultan ke liye spies aur musicians ka kaam karti thi!",
        },
      ],
      keyTerms: [
        { term: "Crown Ownership of Land", definition: "Bernier's flawed assertion that the Mughal emperor held exclusive ownership over all agricultural land." },
        { term: "Oriental Despotism", definition: "European political theory inspired by Bernier claiming Asian rulers exercised absolute arbitrary power over subjects." },
      ],
      importantDates: [
        { date: "1656–1668 CE", event: "François Bernier spends 12 years in Mughal India" },
      ],
      primarySources: ["François Bernier — Travels in the Mughal Empire", "Abul Fazl — Ain-i Akbari"],
      hinglishRecallHook: "3 Travellers = Al-Biruni (11th, Uzbekistan, Kitab-ul-Hind) -> Battuta (14th, Morocco, Rihla) -> Bernier (17th, France, Louis XIV)!",
      fiveMarkQuestion: "Critically examine François Bernier's view of Mughal land ownership and how Mughal documents challenge it.",
      fiveMarkIntro: "French physician François Bernier portrayed 17th-century Mughal India through a stark binary contrasting a prosperous Europe with a 'degenerating' East.",
      fiveMarkPoints: [
        "Crown Ownership Claim: Bernier claimed the Mughal emperor owned all land and distributed temporary assignments to nobles.",
        "Alleged Consequences: He blamed lack of private property for peasant exploitation, ruined irrigation, and 'no middle state' between king and poor.",
        "Impact on European Thought: His writings directly shaped Montesquieu's Oriental Despotism and Karl Marx's Asiatic Mode of Production.",
        "Mughal Archival Counter-Evidence: Abul Fazl's Ain-i Akbari confirms land revenue was 'remuneration of sovereignty' (tax on produce), not royal rent.",
        "Vibrant Urban & Rural Reality: Prosperous urban merchants (mahajans), imperial karkhanas, and diverse rural proprietors existed widely.",
      ],
      fiveMarkConclusion: "Bernier's account tells us as much about 17th-century French political debates as about Mughal India.",
    },
  ]),

  "ch-6": buildTopicsFromSpecs([
    {
      id: "ch6-t1-south-india",
      number: 1,
      title: "Alvars, Nayanars & Virashaiva Tradition",
      subtitle: "Tamil devotional hymns, Andal, Karaikkal Ammaiyar & Basavanna",
      timeframe: "c. 6th–12th Century CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch6-alvars",
          label: "Alvars, Nayanars & Nalayira Divyaprabandham",
          dateOrPeriod: "c. 6th Century CE",
          keywords: ["Alvars (Vishnu)", "Nayanars (Shiva)", "Tamil Veda", "Andal & Karaikkal Ammaiyar"],
          primarySource: "Nalayira Divyaprabandham & Tevaram hymns; Chola bronze images",
          examSummary:
            "Tamil poet-saints—Alvars (Vishnu) and Nayanars (Shiva)—composed vernacular hymns opposing caste rigidity and Buddhist/Jaina dominance. The Nalayira Divyaprabandham was hailed as the 'Tamil Veda', featuring women saints Andal and Karaikkal Ammaiyar.",
          hinglishHook: "Alvars = Vishnu, Nayanars = Shiva; Andal (Vishnu bhakt) aur Karaikkal Ammaiyar (Shiva bhakt); Nalayira = Tamil Veda!",
          narrationTag: "Tamil Bhakti Poets",
          hinglishNarration:
            "Sixth century Tamil Nadu mein Alvars (Vishnu bhakts) aur Nayanars (Shiva bhakts) ne local Tamil mein bhakti spread ki — Andal aur Karaikkal Ammaiyar jaise brave women saints bhi ismein the!",
        },
        {
          id: "hs-ch6-cholas",
          label: "Chola Patronage & Temple Architecture",
          dateOrPeriod: "c. 9th–13th Century CE",
          keywords: ["Chola Rulers", "Chidambaram & Thanjavur", "Bronze Sculptures", "Appar/Sundarar"],
          primarySource: "Chola inscriptions and Gangaikondacholapuram temple records",
          examSummary:
            "Powerful Chola kings patronized both Brahmanical rituals and Tamil bhakti saints, building monumental temples at Chidambaram, Thanjavur, and Gangaikondacholapuram, casting metal images of Appar, Sambandar, and Sundarar, and canonizing Tevaram hymns.",
          hinglishHook: "Cholas ne Alvars-Nayanars ko support kiya -> Thanjavur temples + metal idols + Tevaram recitation!",
          narrationTag: "State Patronage",
          hinglishNarration:
            "Chola emperors ne peasants aur masses ka support paane ke liye Nayanars aur Alvars ko royal patronage diya — Thanjavur ke temples aur iconic bronze sculptures iska proof hain!",
        },
        {
          id: "hs-ch6-virashaiva",
          label: "Basavanna & The Virashaiva Movement",
          dateOrPeriod: "12th Century Karnataka",
          keywords: ["Basavanna", "Lingayats", "Ishtalinga", "Vachanas", "Anti-Caste & Rebirth Questioned"],
          primarySource: "Kannada Vachanas composed by Lingayat men and women",
          examSummary:
            "Led by Basavanna (1106–68) in Karnataka, Virashaivas ('heroes of Shiva') or Lingayats ('wearers of the linga') rejected caste hierarchy, Brahmana dominance, rebirth, and post-puberty marriage, encouraging widow remarriage and burial over cremation.",
          hinglishHook: "Basavanna (12th CE Karnataka) -> Virashaivas / Lingayats -> Kannada Vachanas -> Widow remarriage YES, Caste & Cremation NO!",
          narrationTag: "Virashaiva Revolt",
          hinglishNarration:
            "12th century Karnataka mein Basavanna ne Virashaiva movement start kiya — yeh Log Shiva ka small linga pehante the, Kannada Vachanas gaate the, aur caste aur rebirth dono ko reject karte the!",
        },
      ],
      keyTerms: [
        { term: "Saguna vs Nirguna Bhakti", definition: "Worship of deities with attributes/forms (Shiva, Vishnu) vs worship of a formless God." },
        { term: "Vachanas", definition: "Spontaneous Kannada devotional sayings composed by Basavanna and Virashaiva saints." },
      ],
      importantDates: [
        { date: "c. 6th–9th CE", event: "Rise of Tamil Alvar and Nayanar movements" },
        { date: "12th Century CE", event: "Basavanna initiates the Virashaiva tradition in Karnataka" },
      ],
      primarySources: ["Nalayira Divyaprabandham", "Tevaram", "Kannada Vachanas"],
      hinglishRecallHook: "South Bhakti = Alvars (Vishnu, Andal) + Nayanars (Shiva, Karaikkal) + Chola Bronzes + Basavanna Lingayats!",
      fiveMarkQuestion: "Explain the social philosophy and contributions of the Alvars, Nayanars, and Virashaivas.",
      fiveMarkIntro: "Between the 6th and 12th centuries CE, devotional movements in South India reshaped religion using regional languages and inclusive ethics.",
      fiveMarkPoints: [
        "Vernacular Tamil Bhakti: Alvars (Vishnu) and Nayanars (Shiva) sang in Tamil, democratizing worship beyond Sanskrit orthodoxy.",
        "Rejection of Caste Rigidity: Poet-saints hailed from diverse backgrounds from Brahmanas to artisans and 'untouchables'.",
        "Women Devotees: Andal's mystical devotion to Vishnu and Karaikkal Ammaiyar's ascetic path challenged patriarchal social norms.",
        "Virashaiva Movement (Karnataka): Basavanna's Lingayats challenged Brahmana ritual pollution and questioned the doctrine of rebirth.",
        "Progressive Practices: Virashaivas endorsed burial of the dead, post-puberty marriage, and widow remarriage.",
      ],
      fiveMarkConclusion: "These movements laid enduring foundations for egalitarian vernacular devotion across India.",
    },
    {
      id: "ch6-t2-sufism",
      number: 2,
      title: "Islamic Traditions & The Chishti Sufis",
      subtitle: "Khanqahs, Silsilas, Shaikh Nizamuddin Auliya, Amir Khusrau & Qawwali",
      timeframe: "c. 12th–16th Century CE",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch6-khanqah",
          label: "Khanqahs, Silsilas & Ziyarat",
          dateOrPeriod: "12th Century Onwards",
          keywords: ["Khanqah (Hospice)", "Pir & Murid", "Silsila (Chain)", "Dargah & Urs"],
          primarySource: "Kashf-ul-Mahjub & Malfuzat conversations of Sufi masters",
          examSummary:
            "Sufis criticized dogmatic ulama, teaching intense devotion to God via a master (shaikh/pir) at a khanqah (hospice). Silsilas (chains linking to Prophet Muhammad) grew, with tomb-shrines (dargahs) attracting ziyarat pilgrimages especially on the urs (death/union).",
          hinglishHook: "Pir (Teacher) + Murid (Disciple) at Khanqah; Silsila = Spiritual chain; Urs = Death anniversary (Union with God)!",
          narrationTag: "Sufi Khanqahs",
          hinglishNarration:
            "Sufi saints Khanqah yaani hospice mein rehte the jahan Pir apne Murids ko guide karte the. Shaikh ke jaane ke baad unki Dargah par Ziyarat aur Urs celebrated hota hai!",
        },
        {
          id: "hs-ch6-chishti",
          label: "Gharib Nawaz & Nizamuddin Auliya",
          dateOrPeriod: "13th–14th Century CE",
          keywords: ["Khwaja Muinuddin (Ajmer)", "Shaikh Nizamuddin Auliya (Ghiyaspur)", "Open Langar (Futuh)", "Yoga & Breathing"],
          primarySource: "Malfuzat (Fawaid-ul-Fuad) & Siyar-ul-Auliya",
          examSummary:
            "Chishtis thrived by adopting local Hindavi/Punjabi idioms and yogic breathing exercises. Shaikh Nizamuddin Auliya's Ghiyaspur khanqah ran an open kitchen (langar) on unsolicited charity (futuh), welcoming kings, poets, and commoners alike.",
          hinglishHook: "Chishti stars: Muinuddin Chishti (Ajmer) + Nizamuddin Auliya (Delhi Ghiyaspur) — Open Langar on Futuh charity, Yogis se dialogue!",
          narrationTag: "Chishti Adaptability",
          hinglishNarration:
            "Chishti silsila India mein sabse popular hua! Khwaja Muinuddin Ajmer mein aur Nizamuddin Auliya Delhi mein open Langar chalate the aur local languages aur yogic practices ko respect dete the.",
        },
        {
          id: "hs-ch6-sama-khusrau",
          label: "Sama, Amir Khusrau & State Relations",
          dateOrPeriod: "14th–16th Century CE",
          keywords: ["Amir Khusrau (Qaul / Qawwali)", "Baba Farid (Guru Granth Sahib)", "Sultan-Sufi Tension", "Akbar at Ajmer (14 times)"],
          primarySource: "Amir Khusrau's Hindavi verses & Akbarnama accounts",
          examSummary:
            "Chishtis celebrated divine ecstasy through Sama (musical assemblies), with Amir Khusrau introducing the Qaul (origin of Qawwali) and Baba Farid's verses entering the Guru Granth Sahib. Chishtis avoided court politics while accepting voluntary gifts—yet Akbar visited Ajmer 14 times!",
          hinglishHook: "Amir Khusrau -> Qaul/Qawwali! Baba Farid -> Guru Granth Sahib! Akbar ne Ajmer Dargah 14 baar visit kiya!",
          narrationTag: "Sama, Poetry & Sultans",
          hinglishNarration:
            "Nizamuddin Auliya ke favourite disciple Amir Khusrau ne Qaul/Qawwali start ki! Aur Chishtis politics se door rehkar bhi rulers se spiritual respect paate the — Akbar khud 14 baar Ajmer gaya!",
        },
      ],
      keyTerms: [
        { term: "Khanqah & Futuh", definition: "Sufi hospice acting as a social hub, sustained by unsolicited charity (futuh) rather than royal salaries." },
        { term: "Ziyarat & Urs", definition: "Pilgrimage to a Sufi saint's tomb (dargah), culminating during Urs ('marriage'—soul's union with God)." },
      ],
      importantDates: [
        { date: "c. 1235 CE", event: "Death of Khwaja Muinuddin Chishti of Ajmer (Gharib Nawaz)" },
        { date: "1325 CE", event: "Death of Shaikh Nizamuddin Auliya in Delhi" },
      ],
      primarySources: ["Fawaid-ul-Fuad (Malfuzat)", "Maktubat", "Tazkiras"],
      hinglishRecallHook: "Chishti = Ajmer (Muinuddin) + Delhi (Nizamuddin) + Langar (Futuh) + Khusrau (Qawwali) + Akbar 14 visits!",
      fiveMarkQuestion: "Explain why the Chishti silsila became the most influential Sufi order in medieval India.",
      fiveMarkIntro: "Among Sufi orders arriving in the subcontinent from the 12th century, the Chishtis gained unmatched popularity through local cultural integration.",
      fiveMarkPoints: [
        "Open Khanqah Hospitality: Centres like Nizamuddin Auliya's Ghiyaspur khanqah ran continuous langars open to people of all faiths.",
        "Adaptation to Local Tradition: Incorporated Hindavi/Punjabi poetry, yogic breathing, and everyday metaphors (charkha, grinding grain).",
        "Musical Ecstasy (Sama): Embraced devotional music and Qawwali pioneered by Amir Khusrau to invoke spiritual union.",
        "Austerity & Autonomy: Maintained respectful distance from royal coercion while distributing unsolicited gifts (futuh) immediately.",
        "Venerated Dargahs: Shrines like Ajmer Sharif attracted emperors like Akbar (14 pilgrimages) and ordinary devotees alike.",
      ],
      fiveMarkConclusion: "Cultural empathy, humility, and shared musical devotion anchored the Chishtis deeply in Indian society.",
    },
    {
      id: "ch6-t3-nirguna-bhakti",
      number: 3,
      title: "Kabir, Guru Nanak & Mirabai",
      subtitle: "Nirguna synthesis, Adi Granth Sahib & Krishna devotion",
      timeframe: "c. 15th–16th Century CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch6-kabir",
          label: "Kabir: Nirguna Weaver-Poet",
          dateOrPeriod: "c. 14th–15th Century CE",
          keywords: ["Kabir Bijak (Varanasi)", "Kabir Granthavali", "Adi Granth", "Ulatbansi"],
          primarySource: "Bijak, Kabir Granthavali & Adi Granth Sahib compilations",
          examSummary:
            "A weaver from Banaras, Kabir synthesized Vedantic (Alakh, Nirakar), Islamic (Allah, Hazrat), and Yogic (Shabda) terms to attack both Hindu and Muslim external ritualism and caste pride, using upside-down paradoxes ('ulatbansi').",
          hinglishHook: "Kabir ke 3 sources = Bijak + Granthavali + Adi Granth; Formless God + Ulatbansi (upside-down poems)!",
          narrationTag: "Kabir's Synthesis",
          hinglishNarration:
            "Banaras ke weaver Kabir ne Nirguna bhakti sikhayi — unhone Hindu aur Muslim dono ke blind rituals par attack kiya aur 'ulatbansi' poems se reality samjhayi!",
        },
        {
          id: "hs-ch6-nanak",
          label: "Baba Guru Nanak & Adi Granth",
          dateOrPeriod: "1469–1539 CE",
          keywords: ["Nankana Sahib", "Shabad & Sangat", "Guru Arjan (1604)", "Guru Gobind Singh (Khalsa)"],
          primarySource: "Adi Granth Sahib compiled by Guru Arjan Dev (1604)",
          examSummary:
            "Born in Nankana Sahib (1469), Guru Nanak preached Nirguna bhakti ('Rab' has no gender or form), rejecting scriptures, idols, and caste through congregational hymns (shabad) and community (sangat). Guru Arjan compiled the Adi Granth (1604), later expanded by Guru Tegh Bahadur's hymns.",
          hinglishHook: "Guru Nanak (1469) -> Shabad + Sangat; Guru Arjan (1604) compiled Adi Granth (Baba Farid + Kabir + Ravidas included)!",
          narrationTag: "Guru Nanak & Sikhism",
          hinglishNarration:
            "Baba Guru Nanak ne Nirguna bhakti aur Shabad-Sangat start kiya. 1604 mein Guru Arjan Dev ne Adi Granth compile kiya jismein Kabir, Baba Farid aur Ravidas ke hymns bhi shaamil kiye!",
        },
        {
          id: "hs-ch6-mirabai",
          label: "Mirabai: Princess Defying Rajput Patriarchy",
          dateOrPeriod: "c. 15th–16th Century CE",
          keywords: ["Merta Princess", "Saguna Krishna (Giridhara)", "Guru Raidas", "Bhajans"],
          primarySource: "Rajasthani and Gujarati oral bhajans of Mirabai",
          examSummary:
            "Unlike Nirguna Kabir and Nanak, Rajput princess Mirabai worshipped Saguna Krishna as her lover/husband, defying her Mewar in-laws, adopting an untouchable leatherworker Raidas as her preceptor, and inspiring oppressed communities through timeless bhajans.",
          hinglishHook: "Mirabai = Saguna contrast! Mewar palace chhod kar wandering bhakt bani — aur untouchable saint Raidas ko Guru mana!",
          narrationTag: "Mirabai's Defiance",
          hinglishNarration:
            "Nirguna saints ke opposite, Mirabai ne Saguna Krishna ki bhakti ki — unhone Rajput palace ke strict norms break kiye aur untouchable saint Raidas ko apna Guru accept kiya!",
        },
      ],
      keyTerms: [
        { term: "Ulatbansi", definition: "'Upside-down sayings' used by Kabir where everyday meanings are inverted to hint at ultimate truth." },
        { term: "Adi Granth Sahib", definition: "Sacred compilation of Sikh Gurus' shabads along with hymns of Kabir, Baba Farid, and Ravidas." },
      ],
      importantDates: [
        { date: "1469–1539 CE", event: "Life of Baba Guru Nanak" },
        { date: "1604 CE", event: "Guru Arjan Dev compiles the Adi Granth Sahib" },
      ],
      primarySources: ["Kabir Bijak", "Adi Granth Sahib", "Bhajans of Mirabai"],
      hinglishRecallHook: "Kabir (Nirguna/Ulatbansi) + Guru Nanak (Shabad/Adi Granth 1604) + Mirabai (Saguna/Raidas)!",
      fiveMarkQuestion: "Compare the teachings of Kabir and Baba Guru Nanak, explaining why their verses remain influential today.",
      fiveMarkIntro: "During the 15th–16th centuries, Kabir and Guru Nanak championed Nirguna bhakti—imagining an all-pervading, formless Divine beyond sectarian boundaries.",
      fiveMarkPoints: [
        "Nirguna Vision: Both rejected idol worship, ritual sacrifices, fasts, and external ostentation of both Hindus and Muslims.",
        "Inclusive Vocabulary: Kabir fused Vedantic, Yogic, and Islamic names for God; Nanak spoke of 'Rab' accessible through repeating the divine Name.",
        "Social Equality: Both denounced caste discrimination and celebrated dignity of ordinary artisans and householders.",
        "Congregational & Textual Legacy: Guru Nanak founded sangat and Guru Arjan included Kabir, Farid, and Ravidas in the Adi Granth (1604).",
        "Living Vernacular Tradition: Their simple, rhythmic couplets and shabads continue to be sung across diverse communities today.",
      ],
      fiveMarkConclusion: "By placing inner sincerity above institutional dogma, Kabir and Nanak forged enduring pathways of social harmony.",
    },
  ]),

  "ch-7": buildTopicsFromSpecs([
    {
      id: "ch7-t1-hampi-water",
      number: 1,
      title: "Hampi Discovery, Waterworks & Fortifications",
      subtitle: "Colin Mackenzie (1800), Vijayanagara founders, 7 fortification lines & canals",
      timeframe: "1336–1565 CE & 1800 CE",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch7-mackenzie",
          label: "Colin Mackenzie & Empire Founding (1336)",
          dateOrPeriod: "1336 CE & 1800 CE",
          keywords: ["Harihara & Bukka (1336)", "Colin Mackenzie (1800)", "Gajapati / Ashvapati / Narapati", "Kudirai Chettis"],
          primarySource: "Colin Mackenzie's 1800 survey map & Virupaksha temple records",
          examSummary:
            "Founded in 1336 by Harihara and Bukka (Sangama dynasty), Vijayanagara ('City of Victory') was rediscovered in 1800 by East India Company engineer Colin Mackenzie. Its kings ('Narapati') prized Arabian horses imported via kudirai chettis.",
          hinglishHook: "1336 mein Harihara-Bukka ne basaya, 1800 mein Colin Mackenzie ne first survey map banaya!",
          narrationTag: "Hampi Rediscovery",
          hinglishNarration:
            "Vijayanagara ka matlab hai 'City of Victory', jise 1336 mein Harihara aur Bukka ne establish kiya. 1800 mein Colin Mackenzie ne Hampi ruins ka pehla survey map taiyaar kiya!",
        },
        {
          id: "hs-ch7-water",
          label: "Tungabhadra, Kamalapuram Tank & Hiriya Canal",
          dateOrPeriod: "14th–16th Century Engineering",
          keywords: ["Tungabhadra River", "Kamalapuram Tank", "Hiriya Canal", "Arid Zone Storage"],
          primarySource: "15th-century Kamalapuram reservoir & Hiriya canal ruins",
          examSummary:
            "Located in an arid granite basin beside the Tungabhadra River, engineers built embankments, the 15th-century Kamalapuram tank (irrigating fields and supplying the Royal Centre), and the Hiriya canal built by Sangama kings.",
          hinglishHook: "Arid rock basin mein smart water tech: Kamalapuram Tank + Hiriya Canal from Tungabhadra!",
          narrationTag: "Hydraulic Engineering",
          hinglishNarration:
            "Hampi ek rocky arid zone mein tha, phir bhi Tungabhadra river ke paani ko Kamalapuram tank aur Hiriya canal ke through cities aur farms tak pahunchaya gaya!",
        },
        {
          id: "hs-ch7-forts",
          label: "Abdur Razzaq's 7 Lines of Fortification",
          dateOrPeriod: "15th Century CE",
          keywords: ["7 Fortification Lines", "Wedge-Shaped Stones (No Mortar)", "Agricultural Lands Enclosed"],
          primarySource: "Account of Persian ambassador Abdur Razzaq (15th century)",
          examSummary:
            "Persian envoy Abdur Razzaq marveled at seven concentric fortification walls built with wedge-shaped interlocking stones (no mortar!). Crucially, the walls enclosed agricultural fields and gardens so the city could survive long sieges.",
          hinglishHook: "Abdur Razzaq amazed: 7 Walls without mortar + Kheti ke fields bhi fort ke andar (starvation siege se bachne ke liye)!",
          narrationTag: "Seven Fortification Rings",
          hinglishNarration:
            "Persian ambassador Abdur Razzaq ne dekha ki 7 fortification rings mein bina mortar ke wedge-shaped stones fit the — aur sabse smart: farms aur gardens bhi fort ke andar protected the!",
        },
      ],
      keyTerms: [
        { term: "Kudirai Chettis", definition: "Horse merchants trading warhorses from Arabia and Central Asia to Vijayanagara kings." },
        { term: "Hiriya Canal", definition: "Major irrigation canal built by Sangama kings drawing water from a dam across the Tungabhadra." },
      ],
      importantDates: [
        { date: "1336 CE", event: "Harihara and Bukka found the Vijayanagara Empire" },
        { date: "1800 CE", event: "Colin Mackenzie surveys Hampi and prepares the first map" },
      ],
      primarySources: ["Account of Abdur Razzaq", "Survey Maps of Colin Mackenzie"],
      hinglishRecallHook: "1336 Harihara-Bukka -> 1800 Colin Mackenzie -> Kamalapuram + Hiriya Canal -> 7 Walls enclosing Fields!",
      fiveMarkQuestion: "Describe the striking features of Vijayanagara's water resources and fortification system.",
      fiveMarkIntro: "Built in a semi-arid granite basin near the Tungabhadra River, Vijayanagara combined monumental defence with ingenious hydraulic engineering.",
      fiveMarkPoints: [
        "Tungabhadra Basin: Natural granite hills formed a basin feeding streams harnessed via dams and embankments.",
        "Kamalapuram & Hiriya Canal: 15th-century Kamalapuram tank irrigated nearby fields and fed the Royal Centre via channels, alongside Sangama's Hiriya canal.",
        "Seven Lines of Fortification: Documented by Abdur Razzaq, encircling the city, agricultural belt, and forest hinterland.",
        "Mortarless Masonry: Outer walls used slightly tapered wedge-shaped stone blocks locked firmly without cement or mortar.",
        "Siege Resilience: Enclosing agricultural fields inside outer walls prevented enemy armies from starving defenders into surrender.",
      ],
      fiveMarkConclusion: "These civic and military designs sustained one of South Asia's grandest medieval capitals.",
    },
    {
      id: "ch7-t2-krishnadeva-nayakas",
      number: 2,
      title: "Krishnadeva Raya, Nayakas & Royal Centre",
      subtitle: "Amuktamalyada, Mahanavami Dibba, Lotus Mahal & 1565 Talikota",
      timeframe: "1509–1565 CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch7-kdr",
          label: "Krishnadeva Raya & Talikota (1565)",
          dateOrPeriod: "1509–1529 & 1565 CE",
          keywords: ["Tuluva Dynasty", "Nagalapuram", "Amuktamalyada (Telugu)", "Rama Raya / Talikota (1565)"],
          primarySource: "Krishnadeva Raya's Telugu statecraft work Amuktamalyada",
          examSummary:
            "Greatest Tuluva ruler Krishnadeva Raya (1509–29) expanded territories, founded Nagalapuram, and authored Amuktamalyada. After his death, chief minister Rama Raya's risky diplomacy united Deccan Sultans—who crushed Vijayanagara at Talikota (Rakshasi-Tangadi) in 1565.",
          hinglishHook: "Krishnadeva Raya (1509–29, Tuluva) = Golden Era + Amuktamalyada; 1565 Talikota War = Deccan Sultans crushed Vijayanagara!",
          narrationTag: "Apogee & 1565 Decline",
          hinglishNarration:
            "Tuluva dynasty ke Krishnadeva Raya (1509–29) ne empire ko peak par pahunchaya. Par baad mein Rama Raya ki politics se Deccan Sultans unite ho gaye aur 1565 Talikota battle mein city destroy ho gayi!",
        },
        {
          id: "hs-ch7-nayakas",
          label: "Amara-Nayaka Military System",
          dateOrPeriod: "Administrative Spine",
          keywords: ["Nayakas", "Amara-Nayakas (Iqta-inspired)", "Tribute & Troops", "Post-1565 Rebel Kingdoms"],
          primarySource: "Portuguese accounts of Fernao Nuniz and Domingo Paes",
          examSummary:
            "Inspired by the Delhi Sultanate's Iqta system, Amara-Nayakas were military commanders granted territories ('amara') to collect revenue, maintain elephants/horses/troops, and send annual tribute—though many rebelled and carved independent states later.",
          hinglishHook: "Amara-Nayakas = Sultanate ke Iqta jaisa military-revenue system — troops maintain karo + yearly gift bhejo!",
          narrationTag: "Amara-Nayaka System",
          hinglishNarration:
            "Vijayanagara ki military strength Amara-Nayakas se aati thi — jaise Delhi Sultanate ka Iqta system! Yeh commanders land revenue collect karke king ke liye elephants aur troops ready rakhte the.",
        },
        {
          id: "hs-ch7-royal",
          label: "Mahanavami Dibba, Lotus Mahal & Hazara Rama",
          dateOrPeriod: "Royal Centre Architecture",
          keywords: ["Mahanavami Dibba (11,000 sq ft)", "Lotus Mahal (Mackenzie)", "Hazara Rama Temple", "60 Temples"],
          primarySource: "Royal Centre ruins surveyed by Domingo Paes & UNESCO maps",
          examSummary:
            "The Royal Centre contained 60+ temples and ~30 palace complexes. Key structures include the massive Mahanavami Dibba platform (ritual Dussehra parades), the Indo-Islamic Lotus Mahal (possibly a council chamber), and the carved Hazara Rama Temple.",
          hinglishHook: "Royal Centre = Mahanavami Dibba (festival platform) + Lotus Mahal (council chamber) + Hazara Rama Temple (Ramayana panels)!",
          narrationTag: "The Royal Centre",
          hinglishNarration:
            "Royal Centre mein 60 temples aur grand pavilions the! Mahanavami Dibba par Navaratri parades hoti thi, Lotus Mahal shayad king ka council hall tha, aur Hazara Rama Temple mein Ramayana scenes sculpted hain!",
        },
      ],
      keyTerms: [
        { term: "Amara-Nayaka System", definition: "Political-military innovation assigning revenue territories to Nayaka commanders in return for troops and tribute." },
        { term: "Mahanavami Dibba", definition: "11,000 sq.ft carved stone platform supporting a wooden structure for annual nine-day Dussehra rituals." },
      ],
      importantDates: [
        { date: "1509–1529 CE", event: "Reign of Krishnadeva Raya of the Tuluva dynasty" },
        { date: "1565 CE", event: "Battle of Talikota (Rakshasi-Tangadi) sacks Vijayanagara" },
      ],
      primarySources: ["Amuktamalyada", "Accounts of Domingo Paes & Fernao Nuniz"],
      hinglishRecallHook: "KDR (1509-29, Tuluva) -> Amara-Nayakas (Iqta) -> Mahanavami Dibba & Lotus Mahal -> 1565 Talikota!",
      fiveMarkQuestion: "Analyse the features of the Amara-Nayaka system and the architectural highlights of the Royal Centre.",
      fiveMarkIntro: "Vijayanagara's administrative reach and ceremonial grandeur are vividly reflected in its Amara-Nayaka system and Royal Centre monuments.",
      fiveMarkPoints: [
        "Amara-Nayaka Roots: Likely derived from the Delhi Sultanate iqta model, granting military commanders ('amara') land revenue rights.",
        "Military & Fiscal Obligations: Nayakas retained revenue for personal expenses and maintained stipulated contingents of horses and elephants.",
        "Royal Accountability: Sent annual tribute to the king, appeared personally with gifts, and could be transferred to curb rebellion.",
        "Mahanavami Dibba: A massive 40-ft high platform witnessing royal inspections, sacrifices, and tributary parades.",
        "Lotus Mahal & Hazara Rama Temple: Council pavilion with Indo-Islamic arches and a royal shrine carved with Ramayana reliefs.",
      ],
      fiveMarkConclusion: "Though Nayaka autonomy later weakened the centre, the system underpinned Vijayanagara's regional power for two centuries.",
    },
    {
      id: "ch7-t3-sacred-centre",
      number: 3,
      title: "Sacred Centre: Virupaksha & Vitthala Temples",
      subtitle: "Pampadevi lore, Raya Gopurams, Kalyana Mandapas & Chariot Street",
      timeframe: "c. 15th–16th Century CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch7-sacred",
          label: "Sacred Centre & 'Sri Virupaksha' Signature",
          dateOrPeriod: "Divine Legitimacy",
          keywords: ["Pampadevi & Virupaksha", "Sugriva / Vali Myth", "Shri Virupaksha Seal", "Hindu Suratrana"],
          primarySource: "Kannada royal orders signed 'Shri Virupaksha'",
          examSummary:
            "Rulers claimed to rule on behalf of Lord Virupaksha (linked with local mother-goddess Pampadevi), signing all royal orders in Kannada as 'Shri Virupaksha' and adopting the title 'Hindu Suratrana' (Hindu Sultan).",
          hinglishHook: "Kings khud ko Virupaksha ka deputy maante the — har royal order par 'Shri Virupaksha' sign hota tha + 'Hindu Suratrana' title!",
          narrationTag: "Sacred Legitimacy",
          hinglishNarration:
            "Vijayanagara kings ne apni authority Pampadevi aur Lord Virupaksha se jodi — saare royal orders 'Shri Virupaksha' sign ke saath jaari hote the!",
        },
        {
          id: "hs-ch7-gopuram",
          label: "Raya Gopurams & Mandapas",
          dateOrPeriod: "Temple Architecture",
          keywords: ["Raya Gopurams", "Kalyana Mandapas", "Musical Pillars", "Krishnadeva Raya's Hall"],
          primarySource: "Eastern Gopuram and pillared hall added by Krishnadeva Raya",
          examSummary:
            "Vijayanagara architecture introduced towering Raya Gopurams (gateways dwarfing central shrines to signal royal reach) and intricately carved pillared pavilions (Kalyana Mandapas for divine marriages).",
          hinglishHook: "Raya Gopuram = Giant entrance towers jo door se king ki power dikhate the + Kalyana Mandapas!",
          narrationTag: "Raya Gopurams & Mandapas",
          hinglishNarration:
            "Vijayanagara temples ka trademark tha giant Raya Gopuram — itne oonche gateways ki door se dikh jaayein — aur Kalyana Mandapas jahan divine weddings celebrate hoti thi!",
        },
        {
          id: "hs-ch7-vitthala",
          label: "Vitthala Temple & Stone Chariot Streets",
          dateOrPeriod: "16th Century CE",
          keywords: ["Vitthala (Maharashtra Vishnu)", "Stone Chariot", "Chariot Streets (Bazaars)", "1986 UNESCO"],
          primarySource: "Vitthala Temple stone chariot & Hampi UNESCO site (1986)",
          examSummary:
            "The Vitthala Temple imported Maharashtra's Vitthala cult into Karnataka, famous for its stone chariot shrine and broad stone-paved Chariot Streets lined with pavilions where merchants traded. Hampi became a UNESCO World Heritage Site in 1986.",
          hinglishHook: "Vitthala Temple = Maharashtra ka Vishnu cult in Hampi + Iconic Stone Chariot + 1986 UNESCO World Heritage Site!",
          narrationTag: "Vitthala & UNESCO Legacy",
          hinglishNarration:
            "Vitthala Temple mein Maharashtra ka Vitthala cult laya gaya — yahan ka iconic Stone Chariot aur broad chariot bazaar streets dekhkar 1986 mein Hampi UNESCO site bana!",
        },
      ],
      keyTerms: [
        { term: "Raya Gopuram", definition: "Monumental temple gateway towers constructed by Vijayanagara kings symbolizing imperial majesty." },
        { term: "Hindu Suratrana", definition: "Sanskritization of the Arabic title 'Sultan', used by Vijayanagara rulers meaning 'Hindu Sultan'." },
      ],
      importantDates: [
        { date: "1976 / 1986 CE", event: "Hampi recognized as site of national importance (1976) & UNESCO World Heritage Site (1986)" },
      ],
      primarySources: ["Virupaksha & Vitthala Temple Complexes", "UNESCO Hampi Dossier"],
      hinglishRecallHook: "Sign = 'Shri Virupaksha' | Style = Raya Gopuram + Mandapa | Vitthala = Stone Chariot | 1986 UNESCO!",
      fiveMarkQuestion: "Explain the architectural innovations and political significance of the Virupaksha and Vitthala temples in Vijayanagara.",
      fiveMarkIntro: "Temple construction in Vijayanagara's Sacred Centre served simultaneously as religious devotion, cultural integration, and royal propaganda.",
      fiveMarkPoints: [
        "Divine Proxy Rule: Kings signed orders as 'Shri Virupaksha' and took the title 'Hindu Suratrana' to fuse sacred and royal authority.",
        "Towering Raya Gopurams: Massive gateways overshadowed inner sanctums, advertising the emperor's technological and financial power from afar.",
        "Kalyana Mandapas: Elaborately sculpted pillared halls hosted seasonal swings, music, dance, and divine wedding ceremonies.",
        "Cultural Synthesis in Vitthala Temple: Adopted Maharashtra's Vitthala tradition, graced with a sculpted stone chariot and musical pillars.",
        "Urban Bazaar Hubs: Paved Chariot Streets flanked by pillared pavilions merged pilgrimage with thriving trade.",
      ],
      fiveMarkConclusion: "These architectural marvels preserved Vijayanagara's cultural legacy even after its political fall in 1565.",
    },
  ]),

  "ch-8": buildTopicsFromSpecs([
    {
      id: "ch8-t1-peasants",
      number: 1,
      title: "Mughal Peasants, Irrigation & Jins-i Kamil",
      subtitle: "Ain-i Akbari, Khud-Kashta vs Pahi-Kashta & New World Crops",
      timeframe: "c. 16th–17th Century CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch8-peasants",
          label: "Khud-Kashta vs Pahi-Kashta",
          dateOrPeriod: "16th–17th Century",
          keywords: ["Raiyat / Muzarian", "Khud-Kashta (Resident)", "Pahi-Kashta (Non-Resident)", "Plough & Bullocks"],
          primarySource: "Ain-i Akbari & Mughal revenue documents from Rajasthan/Gujarat",
          examSummary:
            "Indo-Persian chronicles called peasants 'raiyat' or 'muzarian'. Residents cultivating land in their own village were Khud-Kashta, whereas Pahi-Kashta were non-resident cultivators working elsewhere on contract—either out of choice (better terms) or famine distress.",
          hinglishHook: "Khud-Kashta = Apne village ke resident peasants; Pahi-Kashta = Doosre village mein contractual cultivators!",
          narrationTag: "Peasant Categories",
          hinglishNarration:
            "Mughal records do tarah ke peasants batate hain: Khud-Kashta jo apne hi village ki zameen par kheti karte the, aur Pahi-Kashta jo better conditions ya famine ke kaaran doosre village mein contract par jaate the!",
        },
        {
          id: "hs-ch8-crops",
          label: "Jins-i Kamil & New World Crops",
          dateOrPeriod: "Agrarian Abundance",
          keywords: ["Kharif & Rabi", "Jins-i Kamil (Cash Crops)", "Maize, Tomato, Potato, Chilli", "Shahnahar"],
          primarySource: "Ain-i Akbari crop lists (39–43 varieties per province)",
          examSummary:
            "Supported by Persian wheels and canals (Shahnahar in Punjab), peasants grew two crops (Kharif & Rabi) and prioritized Jins-i Kamil ('perfect crops' like cotton and sugarcane bringing cash tax). Maize (from Africa/Spain) plus tomato, potato, and chilli arrived from the New World.",
          hinglishHook: "Jins-i Kamil = Cotton & Sugarcane (high revenue)! 17th CE mein Maize, Tomato, Potato, Chilli & Tobacco bahar se aaye!",
          narrationTag: "Crops & Irrigation",
          hinglishNarration:
            "Mughal state 'Jins-i Kamil' yaani cotton aur sugarcane jaise cash crops ko promote karta tha! Isi time America aur Europe se maize, tomato, potato aur chillies India aaye!",
        },
        {
          id: "hs-ch8-panchayat",
          label: "Village Panchayats, Headman & Jajmani",
          dateOrPeriod: "Village Self-Governance",
          keywords: ["Muqaddam / Mandal", "Panchayat Funds", "Jati Panchayats", "Jajmani (Artisans)"],
          primarySource: "Eastern India & Rajasthan Panchayat petitions",
          examSummary:
            "Village panchayats—elders led by a Muqaddam/Mandal—pooled funds for floods, canals, and fines, enforced caste boundaries, and resolved disputes. Artisans (potters, ironsmiths, carpenters) served cultivators via harvest shares or miras/watan (Jajmani ties).",
          hinglishHook: "Village Head = Muqaddam / Mandal; Artisan barter = Miras/Watan/Jajmani; Jati Panchayat = Caste rules + Compensation!",
          narrationTag: "Village Community",
          hinglishNarration:
            "Village ko Muqaddam aur Panchayat elders chalate the — common fund se canals aur feasts hoti thi! Artisans aur peasants Jajmani ya Miras system se services exchange karte the.",
        },
      ],
      keyTerms: [
        { term: "Khud-Kashta / Pahi-Kashta", definition: "Resident peasants cultivating their own village land vs non-resident contractual cultivators." },
        { term: "Jins-i Kamil", definition: "'Perfect crops' (cotton, sugarcane, oilseeds) encouraged by the Mughal state for higher cash revenue." },
      ],
      importantDates: [
        { date: "17th Century CE", event: "Introduction of maize, tomato, potato, chillies, and tobacco into India" },
      ],
      primarySources: ["Abul Fazl's Ain-i Akbari", "Rajasthan Rajasthani Archival Petitions"],
      hinglishRecallHook: "Khud vs Pahi | Jins-i Kamil (Cotton/Sugarcane) + New World Crops | Muqaddam + Panchayat + Jajmani!",
      fiveMarkQuestion: "Explain the role of village panchayats and the headman (muqaddam) in 16th–17th century Mughal villages.",
      fiveMarkIntro: "Despite caste and wealth inequalities, the Mughal village community functioned as a cohesive, self-regulating administrative unit.",
      fiveMarkPoints: [
        "Representative Assembly of Elders: Panchayats represented diverse propertied castes, though marginal menial labourers were rarely included.",
        "Role of Muqaddam / Mandal: Chosen by consensus (ratified by zamindars), he kept village accounts assisted by the patwari.",
        "Common Village Fund: Financed entertainment of visiting revenue officials, disaster relief, bunds, and canal repairs.",
        "Custodian of Morality & Caste: Enforced caste boundaries and resolved marriage disputes alongside separate Jati Panchayats.",
        "Mediation vs Punishment: Preferred compromise, though could impose fines or expel offenders from the village.",
      ],
      fiveMarkConclusion: "Panchayats shielded peasants against excesses while binding rural castes through shared institutions.",
    },
    {
      id: "ch8-t2-women-forests-zamindars",
      number: 2,
      title: "Women, Forest Dwellers & Zamindars",
      subtitle: "Gendered agrarian roles, Jangli tribes, Milkiyat & Land Revenue",
      timeframe: "c. 16th–17th Century CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch8-women",
          label: "Women in Agrarian Production & Rights",
          dateOrPeriod: "16th–17th Century Rural India",
          keywords: ["Sowing & Threshing", "Spinning & Pottery", "Bride Price", "Inherited Zamindaris (Bengal)"],
          primarySource: "Rajasthan Panchayat petitions & Bengal landed inheritance records",
          examSummary:
            "Men ploughed while women sowed, weeded, threshed, spun yarn, and made pottery—showing zero strict private-public divide. High mortality fostered bride-price and widow remarriage among peasants, and elite women like Rajshahi zamindars inherited estates.",
          hinglishHook: "Women = Field work + Craft + Inherited Zamindari rights (Bengal Rajshahi); Men ploughed, women sowed/spun!",
          narrationTag: "Women in Agriculture",
          hinglishNarration:
            "Mughal villages mein women ghar aur khet dono sambhalti thi — men plough karte the aur women sowing, weeding, spinning karti thi! Even Bengal mein elite women zamindari inherit karti thi!",
        },
        {
          id: "hs-ch8-forest",
          label: "Beyond the Fields: Forest Tribes ('Jangli')",
          dateOrPeriod: "Mughal Frontier",
          keywords: ["Jangli (Forest Livelihood)", "Elephants as Peshkash", "Ahoms (Paiks)", "Lohanis & Honey/Gum"],
          primarySource: "Baburnama & Mughal accounts of Ahom / Paharia / Gond tribes",
          examSummary:
            "Forest dwellers were called 'Jangli'—meaning livelihood via hunting/gathering/shifting cultivation rather than savagery. The Mughal state penetrated forests to hunt and collect elephants as tribute (peshkash), while Ahom kings mobilized 'paiks' for military service.",
          hinglishHook: "'Jangli' gali nahi, livelihood term tha! Mughal army ko elephants 'peshkash' mein chahiye hote the; Ahoms had 'Paiks'!",
          narrationTag: "Forests & Tribes",
          hinglishNarration:
            "Forest mein rehne walon ko 'Jangli' kaha jaata tha — matlab jo hunting aur gathering par survive karein! State unse honey, lac aur sabse important: army ke liye elephants tribute mein leti thi.",
        },
        {
          id: "hs-ch8-zamindars",
          label: "Zamindars: Milkiyat, Qilachas & Revenue",
          dateOrPeriod: "Rural Power Hierarchy",
          keywords: ["Milkiyat (Personal Land)", "Tax Collection", "Qilachas (Fortresses)", "Sanad (Imperial Decree)"],
          primarySource: "Ain-i Akbari troop statistics & Mughal Sanads",
          examSummary:
            "Zamindars held Milkiyat (personal property cultivated by hired labour), collected taxes for the state, commanded fortresses (qilachas) and private cavalry/artillery, and often colonized forests—acting both as paternalistic patrons and potential rebels.",
          hinglishHook: "Zamindars ke 2 powers: Milkiyat (private land) + Revenue collection + Qilachas (forts & private army)!",
          narrationTag: "Zamindar Power",
          hinglishNarration:
            "Zamindars sirf tax collectors nahi the — unki apni Milkiyat land thi, chhote forts (qilachas) aur private soldiers the! Woh peasants ko loans dete the aur kabhi-kabhi rebel bhi kar dete the.",
        },
      ],
      keyTerms: [
        { term: "Milkiyat", definition: "Extensive personal land held by Zamindars for private use, which could be freely sold or mortgaged." },
        { term: "Peshkash", definition: "Tribute (often war elephants) collected by the Mughal state from forest chieftains." },
      ],
      importantDates: [
        { date: "16th–17th Century", event: "Expansion of zamindari land markets and Ahom paik military system" },
      ],
      primarySources: ["Ain-i Akbari", "Rajasthani Village Petitions", "Assam Buranjis"],
      hinglishRecallHook: "Women = Field + Zamindari; Forests = Jangli + Elephants (Peshkash) + Ahom Paiks; Zamindar = Milkiyat + Qilacha!",
      fiveMarkQuestion: "Assess the status and economic role of women and zamindars in Mughal agrarian society.",
      fiveMarkIntro: "Mughal rural society functioned through overlapping networks of female agrarian labour, artisanal guilds, and dominant landed zamindars.",
      fiveMarkPoints: [
        "Gendered Labour Division: Men ploughed and tilled, while women sowed, weeded, threshed, winnowed, and handled spinning and pottery.",
        "Property & Petitions: Women could petition village panchayats against male infidelity and inherit or sell property in elite families.",
        "Zamindar Authority: Upper-caste and state-sanctioned zamindars derived wealth from private Milkiyat holdings and state tax collection.",
        "Armed Retainers: Commanded qilachas (fortresses), cavalry, and artillery, enabling them to resist state pressure or lead peasant revolts.",
        "Colonisation & Credit: Sponsored temple building, haat markets, and lent cash/ploughs to expand cultivation.",
      ],
      fiveMarkConclusion: "Together, female household labour and zamindari patronage sustained Mughal agrarian output.",
    },
    {
      id: "ch8-t3-aini-akbari",
      number: 3,
      title: "Land Revenue System & Abul Fazl's Ain-i Akbari",
      subtitle: "Jama vs Hasil, 4-fold classification, Silver Bullion & 5 Books of the Ain",
      timeframe: "1598 CE (42nd Regnal Year)",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch8-revenue",
          label: "Jama vs Hasil & Akbar's Land Types",
          dateOrPeriod: "Diwan's Fiscal Apparatus",
          keywords: ["Jama (Assessed)", "Hasil (Collected)", "Polaj & Parauti", "Chachar & Banjar", "Silver Rupee"],
          primarySource: "Revenue schedules of Raja Todar Mal in Ain-i Akbari",
          examSummary:
            "Controlled by the Diwan, assessment (Jama) and actual collection (Hasil) spanned cash and kind. Akbar classified land into Polaj (annually cultivated), Parauti (left fallow temporarily), Chachar (fallow 3–4 yrs), and Banjar (5+ yrs). American silver inflows stabilized the Mughal silver rupya!",
          hinglishHook: "Land 4 Types (P-P-C-B): Polaj (Daily), Parauti (Short rest), Chachar (3-4 yr), Banjar (5+ yr); Jama = Assessed, Hasil = Collected!",
          narrationTag: "Revenue & Silver Flow",
          hinglishNarration:
            "Mughal Diwan land revenue Jama (estimate) aur Hasil (actual collection) track karta tha! Akbar ne zameen ko Polaj, Parauti, Chachar aur Banjar mein divide kiya, aur America ke silver se Rupya coin strong hua!",
        },
        {
          id: "hs-ch8-five-books",
          label: "Abul Fazl's Five Books of Ain-i Akbari",
          dateOrPeriod: "Completed 1598 CE",
          keywords: ["1. Manzil-Abadi", "2. Sipah-Abadi", "3. Mulk-Abadi", "4 & 5. Culture & Sayings"],
          primarySource: "Akbarnama Vol. III — Ain-i Akbari (1598, revised 5 times)",
          examSummary:
            "Completed in 1598 after five revisions, Ain-i Akbari has five books (daftars): Manzil-Abadi (imperial household), Sipah-Abadi (military/nobles), Mulk-Abadi (fiscal revenues & 12 subas), and Books 4–5 (laws, culture, and Akbar's auspicious sayings).",
          hinglishHook: "Ain-i Akbari (1598) = 5 Books: Manzil (Palace), Sipah (Army), Mulk (Revenue/Subas), 4-5 (Culture & Akbar's Quotes)!",
          narrationTag: "Five Books of the Ain",
          hinglishNarration:
            "Abul Fazl ki Ain-i Akbari Akbarnama ka third volume hai, jo 1598 mein complete hui! Ismein 5 books hain — Manzil-Abadi palace ke liye, Sipah-Abadi army ke liye, aur Mulk-Abadi revenue stats ke liye!",
        },
        {
          id: "hs-ch8-limits",
          label: "Strengths & Limitations of Ain-i Akbari",
          dateOrPeriod: "Historiographical Value",
          keywords: ["Top-Down View", "Arithmetic Errors", "Missing Assam/Bengal Details", "Wage Skew"],
          primarySource: "Modern critiques by Blochmann, Jarrett & Irfan Habib",
          examSummary:
            "While extraordinary for numeric data, the Ain reflects an Agra-centric top-down view: minor totaling errors exist, caste/tax profiles for Bengal and Odisha are sparse, and price/wage records mainly come from Agra rather than every suba.",
          hinglishHook: "Ain limitations: Agra-centric top-down lens, chhoti math mistakes, aur Bengal/Odisha ka caste data missing!",
          narrationTag: "Evaluating the Ain",
          hinglishNarration:
            "Ain-i Akbari amazing statistical gazetteer hai, par iski kuch limitations bhi hain — yeh emperor ke top-down perspective se likhi gayi thi aur ismein Bengal-Odisha ka full data missing hai!",
        },
      ],
      keyTerms: [
        { term: "Jama & Hasil", definition: "Jama was the assessed revenue estimate, whereas Hasil was the amount actually collected." },
        { term: "Ain-i Akbari", definition: "Third volume of Abul Fazl's Akbarnama (1598), compiling detailed administrative and fiscal statistics." },
      ],
      importantDates: [
        { date: "1598 CE", event: "Abul Fazl completes the Ain-i Akbari in the 42nd regnal year of Akbar" },
      ],
      primarySources: ["Abul Fazl — Ain-i Akbari (1598)", "Giovanni Careri's 1690 Travel Account"],
      hinglishRecallHook: "P-P-C-B Lands | Jama vs Hasil | Silver Rupya | Ain (1598) = Manzil, Sipah, Mulk + Culture!",
      fiveMarkQuestion: "Describe the structure of Abul Fazl's Ain-i Akbari and evaluate its strengths and limitations as a historical source.",
      fiveMarkIntro: "Completed in 1598 after five revisions, Abul Fazl's Ain-i Akbari is an unmatched Mughal administrative compendium.",
      fiveMarkPoints: [
        "Five-Part Structure: Covers Manzil-Abadi (household), Sipah-Abadi (army/officials), Mulk-Abadi (fiscal/provincial revenues), plus cultural/philosophical texts.",
        "Rich Quantitative Tables: Details crops, yields, soil types (Polaj to Banjar), prices, and troop statistics across 12 subas.",
        "Top-Down Bias: Written as an imperial project to glorify Akbar's harmony, offering limited voice to ordinary peasants.",
        "Regional Gaps: Data is rich around Agra and northern heartlands, while Bengal and Odisha lack full caste/fiscal profiles.",
        "Minor Arithmetical Slips: Historians have spotted occasional summation discrepancies and missing suba wage variations.",
      ],
      fiveMarkConclusion: "Cross-checking the Ain with regional vernacular records makes it indispensable for Mughal history.",
    },
  ]),

  "ch-9": buildTopicsFromSpecs([
    {
      id: "ch9-t1-permanent-settlement",
      number: 1,
      title: "Bengal & Permanent Settlement (1793)",
      subtitle: "Burdwan auction, why zamindars defaulted, Jotedars & Fifth Report",
      timeframe: "1793–1813 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch9-1793",
          label: "Permanent Settlement & Sunset Law (1793)",
          dateOrPeriod: "1793 CE (Cornwallis)",
          keywords: ["Charles Cornwallis", "Fixed Revenue", "Burdwan Auction (1797)", "Sunset Law"],
          primarySource: "Burdwan 1797 auction records & Permanent Settlement Regulations",
          examSummary:
            "Introduced in Bengal in 1793 by Lord Cornwallis, the Permanent Settlement fixed revenue forever with Zamindars—hoping to nurture loyal improving landlords. Yet >75% of zamindaris changed hands because high initial demand, low 1790s prices, and the harsh Sunset Law triggered defaults (like Burdwan 1797).",
          hinglishHook: "1793 Cornwallis = Permanent Settlement + Sunset Law (shaam tak tax nahi diya toh estate auction, jaise Burdwan 1797)!",
          narrationTag: "1793 Permanent Settlement",
          hinglishNarration:
            "1793 mein Charles Cornwallis ne Bengal mein Permanent Settlement lagaya! Par revenue demand itni high thi aur Sunset Law itna strict ki Burdwan jaise bade zamindars bhi auction mein aane lage!",
        },
        {
          id: "hs-ch9-jotedars",
          label: "Rise of the Jotedars & Zamindar Tactics",
          dateOrPeriod: "Late 18th–Early 19th CE",
          keywords: ["Jotedars (Haoladars/Gantidars)", "Adhiyars (Sharecroppers)", "Fictitious Sales (Benami)", "Lathiyals"],
          primarySource: "Francis Buchanan's Dinajpur survey describing powerful Jotedars",
          examSummary:
            "While urban absentee zamindars weakened, rich peasants called Jotedars controlled thousands of acres, local trade, and credit—deliberately delaying rent to force auctions! Zamindars fought back via benami sales (mothers/wives buying estates) and musclemen (lathiyals).",
          hinglishHook: "Villages mein real boss = Jotedars! Zamindars ne bachne ke liye Women ke naam pe Benami sales + Lathiyals use kiye!",
          narrationTag: "Jotedars vs Zamindars",
          hinglishNarration:
            "Villages mein rich peasants yaani Jotedars real power ban gaye — woh deliberately tax delay karte taaki zamindar ki estate saste mein auction ho! Zamindars ne women ke naam benami bids lagakar estates bachayi.",
        },
        {
          id: "hs-ch9-fifth",
          label: "The Fifth Report (1813)",
          dateOrPeriod: "1813 CE (British Parliament)",
          keywords: ["1,002 Pages", "800 Pages Petitions", "Critique of EIC Monopoly", "Exaggeration Bias"],
          primarySource: "Fifth Report of Select Committee to British Parliament (1813)",
          examSummary:
            "Submitted to British Parliament in 1813 (1,002 pages, ~800 pages of petitions/reports), the Fifth Report scrutinized East India Company misrule before ending its India trade monopoly—and slightly exaggerated zamindar collapse.",
          hinglishHook: "1813 Fifth Report = 1,002 pages British Parliament report questioning EIC monopoly!",
          narrationTag: "The Fifth Report (1813)",
          hinglishNarration:
            "1813 mein British Parliament mein 1,002 pages ki Fifth Report submit hui — ismein Company ke India trade monopoly par debate hui aur zamindars ke collapse ko thoda exaggerate bhi kiya gaya!",
        },
      ],
      keyTerms: [
        { term: "Sunset Law", definition: "Rule requiring zamindars to pay revenue before sunset on the fixed date, failing which estates were auctioned." },
        { term: "Jotedars", definition: "Wealthy North Bengal peasants controlling vast land, local credit, and trade, often rivaling zamindars." },
      ],
      importantDates: [
        { date: "1793 CE", event: "Permanent Settlement introduced in Bengal by Cornwallis" },
        { date: "1797 / 1813 CE", event: "Burdwan Auction (1797); Fifth Report presented to Parliament (1813)" },
      ],
      primarySources: ["Fifth Report (1813)", "Francis Buchanan's Dinajpur Survey"],
      hinglishRecallHook: "1793 Cornwallis -> Sunset Law -> 1797 Burdwan -> Jotedars vs Benami -> 1813 Fifth Report!",
      fiveMarkQuestion: "Why did zamindars default regularly under the Permanent Settlement, and how did they resist losing their estates?",
      fiveMarkIntro: "Introduced in 1793, the Permanent Settlement aimed to stabilize Company revenue, yet sparked widespread defaults across Bengal.",
      fiveMarkPoints: [
        "Exorbitant Initial Demand: Revenue was fixed extraordinarily high to insure the Company against future price rises.",
        "1790s Price Depression: Falling agricultural prices squeezed peasants' capacity to pay fixed rents.",
        "Inflexible Sunset Law: Punctual payment regardless of harvest failure led to instant auctions (e.g., Burdwan 1797).",
        "Sabotage by Jotedars: Rich village Jotedars deliberately withheld rent and mobilized sharecroppers (adhiyars) against zamindars.",
        "Zamindar Resistance Strategies: Fictitious (benami) purchases by female relatives (protected from takeover), inflating bids, and using lathiyals.",
      ],
      fiveMarkConclusion: "Through clever legal loopholes and rural power, many zamindars survived the early wave of auctions.",
    },
    {
      id: "ch9-t2-paharias-santhals",
      number: 2,
      title: "Rajmahal Hills: Paharias & Santhal Hul (1855)",
      subtitle: "Hoe vs Plough, Augustus Cleveland, Damin-i-Koh & Sidhu-Kanhu",
      timeframe: "c. 1770–1856 CE",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch9-paharias",
          label: "Paharias: The Hoe vs Colonial Plough",
          dateOrPeriod: "1770s–1810s CE",
          keywords: ["Rajmahal Hills", "Shifting Cultivation (Hoe)", "Augustus Cleveland", "Buchanan Suspicion"],
          primarySource: "Francis Buchanan's 1810–11 Rajmahal journal & Cleveland's allowance policy",
          examSummary:
            "Paharias lived in Rajmahal Hills practising shifting cultivation with the hoe, collecting mahua and silk cocoons, and raiding plains during scarcity. After brutal pacification failed, Augustus Cleveland offered chiefs annual allowances, yet Paharias distrusted surveyors like Buchanan.",
          hinglishHook: "Paharias = 'Hoe' (Jhum cultivation); British wanted 'Plough' (Fixed tax)! Cleveland tried cash allowances!",
          narrationTag: "Paharias & The Hoe",
          hinglishNarration:
            "Rajmahal Hills ke Paharias 'Hoe' se shifting cultivation karte the aur forest products par jeete the! British unhe settle karke 'Plough' tax lagana chahte the, par Paharias unse hostile the.",
        },
        {
          id: "hs-ch9-damin",
          label: "Santhals & Damin-i-Koh (1832)",
          dateOrPeriod: "1832–1851 CE",
          keywords: ["Settled Ploughmen", "Damin-i-Koh (1832)", "40 → 1,473 Villages", "Dikus (Outsiders)"],
          primarySource: "1832 Demarcation map of Damin-i-Koh foothills",
          examSummary:
            "Unlike Paharias, Santhals eagerly cleared forests with the plough. In 1832, the British demarcated Damin-i-Koh for Santhals—growing from 40 villages in 1838 to 1,473 by 1851! Soon heavy state taxes, moneylender ('diku') debt, and zamindar encroachment trapped them.",
          hinglishHook: "1832 mein British ne Santhals ko 'Damin-i-Koh' diya! Villages 40 se 1,473 ho gaye — par phir Dikus (moneylenders) & heavy tax ne loot liya!",
          narrationTag: "Damin-i-Koh Expansion",
          hinglishNarration:
            "1832 mein British ne Rajmahal foothills mein Damin-i-Koh banakar Santhals ko settle kiya — woh brilliant plough cultivators the! Par high tax aur Diku moneylenders ne unhe debt mein daal diya.",
        },
        {
          id: "hs-ch9-hul",
          label: "Santhal Rebellion (1855–56) & Santhal Pargana",
          dateOrPeriod: "1855–1856 CE",
          keywords: ["Sidhu & Kanhu", "Santhal Hul (1855)", "Santhal Pargana Carved", "Illustrated London News"],
          primarySource: "1855–56 Rebel testimony & creation of Santhal Pargana",
          examSummary:
            "Declaring divine revelation, brothers Sidhu and Kanhu led the massive 1855–56 Santhal Hul against moneylenders, zamindars, and British courts. After crushing it brutally, the British carved out Santhal Pargana (5,500 sq. miles) with special protective laws.",
          hinglishHook: "1855–56 Santhal Hul by Sidhu & Kanhu -> British forced to create protected 'Santhal Pargana'!",
          narrationTag: "Santhal Hul (1855–56)",
          hinglishNarration:
            "1855 mein Sidhu aur Kanhu ke leadership mein Santhals ne Dikus aur Raj ke against massive Hul (rebellion) kar diya! Crush hone ke baad bhi British ko special Santhal Pargana banana pada.",
        },
      ],
      keyTerms: [
        { term: "Damin-i-Koh", definition: "Land demarcated by the British in 1832 at the Rajmahal foothills exclusively for Santhal settled plough agriculture." },
        { term: "Hoe vs Plough", definition: "Symbolized the clash between Paharia shifting forest cultivation and settled colonial taxation." },
      ],
      importantDates: [
        { date: "1832 CE", event: "Damin-i-Koh demarcated for Santhal settlement" },
        { date: "1855–1856 CE", event: "Santhal Rebellion (Hul) led by Sidhu and Kanhu" },
      ],
      primarySources: ["Buchanan's Journal", "Illustrated London News (1856)"],
      hinglishRecallHook: "Paharia (Hoe) -> 1832 Damin-i-Koh (Santhal Plough) -> 1855 Sidhu-Kanhu Hul -> Santhal Pargana!",
      fiveMarkQuestion: "Explain the contrast between the Paharias and the Santhals, and the causes of the Santhal Rebellion of 1855–56.",
      fiveMarkIntro: "Colonial efforts to transform the Rajmahal Hills into taxed plough farmland pitted tribal lifeways against commercial exploitation.",
      fiveMarkPoints: [
        "Hoe vs Plough Divide: Paharias relied on shifting hoe cultivation and forest produce, resisting British surveys; Santhals cleared land using the plough.",
        "Creation of Damin-i-Koh (1832): Santhals settled rapidly into the foothills, growing from 40 to 1,473 villages by 1851.",
        "Heavy Colonial Taxation: State taxes steadily eroded Santhal harvests, forcing borrowing.",
        "Exploitation by Dikus: Moneylenders charged exorbitant interest and seized Santhal fields, backed by colonial courts and zamindars.",
        "The Santhal Hul (1855–56): Led by Sidhu and Kanhu, forcing the Raj (post-suppression) to carve out a protected Santhal Pargana.",
      ],
      fiveMarkConclusion: "The Santhal uprising forced colonial authorities to concede special protective boundaries even after military victory.",
    },
    {
      id: "ch9-t3-deccan-riots",
      number: 3,
      title: "Deccan Riots (1875) & Limitation Law",
      subtitle: "Ryotwari system, American Civil War cotton boom-bust & Debt Bonds",
      timeframe: "1859–1878 CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch9-ryotwari",
          label: "Ryotwari System & 1859 Limitation Law",
          dateOrPeriod: "1820s & 1859 CE",
          keywords: ["Bombay Deccan Ryotwari", "Direct Peasant Tax", "1859 Limitation Law (3 Years)", "Forged New Bonds"],
          primarySource: "Bombay Revenue Survey & 1859 Limitation Law records",
          examSummary:
            "In Bombay Deccan, the Ryotwari system fixed tax directly with peasants ('ryots') revised every 30 years. To protect ryots from perpetual debt, the 1859 Limitation Law capped loan bonds at 3 years—but sahukars bypassed it by forcing peasants to sign new compound bonds every 3 years!",
          hinglishHook: "1859 Limitation Law (3-year cap) ulta pad gaya! Sahukars har 3 saal interest add karke naya debt bond sign karwate the!",
          narrationTag: "Ryotwari & Limitation Law",
          hinglishNarration:
            "Bombay Deccan mein Ryotwari system direct peasants par tax lagata tha. 1859 mein British ne 3-year Limitation Law laya, par sahukars ne har 3 saal naye compound bonds banwa kar peasants ko aur phansa diya!",
        },
        {
          id: "hs-ch9-cotton",
          label: "American Civil War Cotton Boom & Bust",
          dateOrPeriod: "1861–1865 & Post-1865",
          keywords: ["1861 US Civil War", "Lancashire Mills (>90% Indian Cotton)", "1865 Crash", "Credit Dried Up"],
          primarySource: "Manchester Cotton Supply Association & Deccan export data",
          examSummary:
            "When the US Civil War (1861) cut American cotton exports, Manchester turned desperately to Bombay Deccan—providing easy credit and supplying 90%+ of Britain's cotton by 1862! After 1865, US exports resumed, prices crashed, revenue demand soared, and sahukars refused fresh loans.",
          hinglishHook: "1861 US Civil War -> Deccan Cotton Boom + Easy Loan; 1865 War Ends -> Crash + Revenue Hike + Sahukar refuses credit!",
          narrationTag: "Cotton Boom & Crash",
          hinglishNarration:
            "1861 mein American Civil War se Britain ko India se cotton chahiye tha — credit barish ki tarah mila! Par 1865 mein war end hote hi prices crash ho gayi aur sahukars ne loans band kar diye.",
        },
        {
          id: "hs-ch9-supa-commission",
          label: "1875 Supa Revolt & Deccan Riots Commission",
          dateOrPeriod: "12 May 1875 & 1878 Report",
          keywords: ["Supa (Poona, 12 May 1875)", "Burned Bahi-Khatas", "30 Villages", "Deccan Riots Report (1878)"],
          primarySource: "Deccan Riots Commission Report presented to British Parliament (1878)",
          examSummary:
            "Starting at Supa (Poona) on 12 May 1875, peasants across 30+ villages attacked sahukars, specifically seizing and burning debt bonds (bahi-khatas) rather than harming lives. The 1878 Deccan Riots Commission concluded moneylenders—not high colonial tax—caused the anger!",
          hinglishHook: "12 May 1875 Supa (Poona) -> Peasants ne Bahi-Khatas (loan books) jalayi! 1878 Commission ne blame sirf Sahukars par daala!",
          narrationTag: "Supa 1875 & 1878 Report",
          hinglishNarration:
            "12 May 1875 ko Poona ke Supa village se revolt start hua — peasants ne sahukars ke ghar se bahi-khatas nikaal kar jala di! Par 1878 Commission ne government tax ko clean chit de di.",
        },
      ],
      keyTerms: [
        { term: "Ryotwari System", definition: "Colonial revenue settlement in Bombay Deccan assessing taxes directly with individual cultivators (ryots)." },
        { term: "Limitation Law (1859)", definition: "Law limiting loan bond validity to three years, manipulated by moneylenders through compound renewals." },
      ],
      importantDates: [
        { date: "1859 / 1861–65 CE", event: "Limitation Law (1859); American Civil War cotton boom (1861–65)" },
        { date: "12 May 1875 / 1878", event: "Deccan Riots begin at Supa; Commission reports to Parliament (1878)" },
      ],
      primarySources: ["Deccan Riots Commission Report (1878)", "Manchester Cotton Supply Records"],
      hinglishRecallHook: "1859 Law (New Bonds) -> 1861-65 Cotton Boom/Crash -> 12 May 1875 Supa Burned Bahi-Khatas -> 1878 Report!",
      fiveMarkQuestion: "Trace how the American Civil War and manipulation of credit led to the Deccan Riots of 1875.",
      fiveMarkIntro: "The Deccan peasant uprising of May 1875 grew out of global market shocks intersecting with rigid Ryotwari taxation and exploitative rural credit.",
      fiveMarkPoints: [
        "Cotton Boom (1861–64): The US Civil War cut American supplies, making Bombay Deccan the primary supplier (>90%) to Lancashire mills with abundant credit.",
        "Post-1865 Bust: Peace in America crashed cotton prices and exports, leaving Deccan ryots stripped of cash.",
        "Soaring Revenue Demand: Exactly when prices fell, the colonial state raised Ryotwari revenue assessments by 50–100%.",
        "Manipulation of 1859 Limitation Law: Sahukars refused new loans and renewed old debts every three years with compounded interest.",
        "Targeted Uprising (Supa, May 1875): Ryots across 30+ villages burned bahi-khatas and legal deeds, triggering the 1878 Commission.",
      ],
      fiveMarkConclusion: "While exposing moneylender abuse, the 1878 Commission conveniently deflected blame away from British tax policy.",
    },
  ]),

  "ch-10": buildTopicsFromSpecs([
    {
      id: "ch10-t1-revolt-causes",
      number: 1,
      title: "1857 Mutiny Pattern, Rumours & Leaders",
      subtitle: "Meerut to Delhi (10–11 May), Enfield Cartridges, Bahadur Shah & Rani Lakshmibai",
      timeframe: "May–June 1857",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch10-pattern",
          label: "Meerut (10 May) → Delhi (11 May) Pattern",
          dateOrPeriod: "10–11 May 1857",
          keywords: ["Meerut Sepoys", "Bell of Arms", "Bahadur Shah Zafar", "Uniform Signal Pattern"],
          primarySource: "Telegraphs & eyewitness logs of Delhi uprising (11 May 1857)",
          examSummary:
            "Starting on 10 May 1857 in Meerut, sepoys seized the 'bell of arms', freed prisoners, burned records, and marched overnight to Delhi on 11 May—seeking legitimacy from aged Mughal Emperor Bahadur Shah Zafar. Town after town followed an identical evening-signal sequence.",
          hinglishHook: "10 May Meerut -> 11 May Delhi Red Fort! Sepoys ne Mughal Emperor Bahadur Shah Zafar ko leader banaya!",
          narrationTag: "Pattern of the Uprising",
          hinglishNarration:
            "10 May 1857 ko Meerut se revolt start hua — sepoys ne weapons capture kiye aur 11 May ko Delhi pahunch kar Emperor Bahadur Shah Zafar ko revolt ka national symbol bana diya!",
        },
        {
          id: "hs-ch10-leaders",
          label: "Regional Leaders & Shah Mal / Gonoo",
          dateOrPeriod: "1857–1858 CE",
          keywords: ["Nana Sahib (Kanpur)", "Rani Lakshmibai (Jhansi)", "Kunwar Singh (Arrah)", "Shah Mal & Gonoo"],
          primarySource: "Rebel correspondence across Kanpur, Jhansi, Bihar & Baraut",
          examSummary:
            "Beyond royalty—Nana Sahib (Kanpur), Rani Lakshmibai (Jhansi), Begum Hazrat Mahal (Lucknow), Kunwar Singh (Bihar)—grassroots leaders emerged too: Shah Mal mobilized 84 villages of Baraut (UP), while tribal leader Gonoo rallied Kol tribals of Singhbhum.",
          hinglishHook: "Royals (Nana, Lakshmibai, Kunwar, Hazrat Mahal) + Grassroots Heroes: Shah Mal (Baraut UP) & Gonoo (Kol tribals)!",
          narrationTag: "Diverse Rebel Leadership",
          hinglishNarration:
            "Revolt mein sirf kings nahi the — Kanpur mein Nana Sahib, Jhansi mein Lakshmibai ke saath Baraut UP ke farmer Shah Mal aur Singhbhum ke tribal leader Gonoo ne bhi lead kiya!",
        },
        {
          id: "hs-ch10-rumours",
          label: "Enfield Cartridges, Bone Dust & Chapatis",
          dateOrPeriod: "Pre-May 1857",
          keywords: ["Enfield Rifle (Cow/Pig Fat)", "Bone Dust in Atta", "31 May Prophecy", "Chapati Circulation"],
          primarySource: "Sita Ram Pande's memoirs & colonial chapati reports",
          examSummary:
            "Why did people believe rumours of greased Enfield cartridges, bone dust mixed in flour, and the 23 June 1857 centenary of Plassey (1757)? Because British reforms—abolishing Sati (1829), Christian missionaries, and Doctrine of Lapse—made annexation and forced conversion feel real!",
          hinglishHook: "Rumours (Cow/Pig fat, Atta bone dust, Chapatis) isliye click hue kyunki 1829 Sati ban + Plassey centenary + Doctrine of Lapse se fear pehle se tha!",
          narrationTag: "Rumours & Prophecies",
          hinglishNarration:
            "Enfield cartridges mein cow-pig fat, atta mein bone dust aur villages mein chapatis batne ke rumours itni tezi se isliye faile kyunki log pehle se British annexations aur missionary reforms se dare hue the!",
        },
      ],
      keyTerms: [
        { term: "Bell of Arms", definition: "Storeroom inside military cantonments where weapons and ammunition were kept." },
        { term: "Firangi", definition: "Term of Persian origin (from 'Frank') used derisively for Europeans/British during 1857." },
      ],
      importantDates: [
        { date: "10–11 May 1857", event: "Sepoys mutiny in Meerut and declare Bahadur Shah Zafar Emperor in Delhi" },
        { date: "23 June 1857", event: "Prophecy marking 100 years since the Battle of Plassey (1757)" },
      ],
      primarySources: ["Memoirs of Subedar Sita Ram", "Delhi Rebel Court Martial Records"],
      hinglishRecallHook: "10 May Meerut -> 11 May Delhi -> Leaders (Nana/Jhansi/Shah Mal/Gonoo) -> Rumours + 1757 Plassey Fear!",
      fiveMarkQuestion: "Why did people believe the rumours and prophecies circulating in North India in 1857?",
      fiveMarkIntro: "Rumours of greased cartridges, bone dust in flour, and mysterious chapatis acted as catalysts because they resonated with genuine colonial anxieties.",
      fiveMarkPoints: [
        "Enfield Cartridges & Flour Rumours: Sepoys feared cow/pig fat cartridges and bone-dusted atta aimed to destroy both Hindu and Muslim faiths.",
        "1757 Plassey Centenary Prophecy: A widespread prophecy predicted British rule would end on 23 June 1857, exactly 100 years after Plassey.",
        "Social & Religious Reforms: Laws banning Sati (1829) and promoting widow remarriage (1856) were seen as attacks on sacred customs.",
        "Political Annexations: Dalhousie's Doctrine of Lapse annexed Jhansi, Satara, and Nagpur while missionaries expanded schools.",
        "Alien Revenue & Law: Arbitrary British courts and revenue settlements dispossessed taluqdars and peasants alike.",
      ],
      fiveMarkConclusion: "Rumours crystallized deep political, religious, and economic grievances into collective revolt.",
    },
    {
      id: "ch10-t2-awadh",
      number: 2,
      title: "Awadh in Revolt: 'Nursery of the Bengal Army'",
      subtitle: "1851 Cherry Speech, 1856 Annexation, Taluqdars & Sepoy-Peasant Bond",
      timeframe: "1801–1857 CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch10-annexation",
          label: "1851 'Cherry' Speech & 1856 Annexation",
          dateOrPeriod: "1801 / 1851 / 1856 CE",
          keywords: ["Subsidiary Alliance (1801)", "Dalhousie 'Cherry' (1851)", "Wajid Ali Shah (1856)", "'The Life Was Gone Out'"],
          primarySource: "Dalhousie's 1851 remark & lament 'Angrez Bahadur ain, mulk lai linho'",
          examSummary:
            "Bound by Wellesley's 1801 Subsidiary Alliance, Awadh was described by Lord Dalhousie in 1851 as 'a cherry that will drop into our mouth one day'. In 1856, Wajid Ali Shah was dethroned and exiled to Calcutta on grounds of misgovernance, causing massive grief across Lucknow.",
          hinglishHook: "1801 Subsidiary Alliance -> 1851 Dalhousie 'Cherry' -> 1856 Nawab Wajid Ali Shah exiled ('Life went out of the body')!",
          narrationTag: "Annexation of Awadh",
          hinglishNarration:
            "1851 mein Dalhousie ne Awadh ke liye kaha 'a cherry that will drop into our mouth'! 1856 mein Wajid Ali Shah ko Calcutta bhej diya gaya — poora Lucknow roya ki 'body se jaan nikal gayi'!",
        },
        {
          id: "hs-ch10-taluqdars",
          label: "Summary Settlement (1856) & Taluqdars",
          dateOrPeriod: "1856 CE",
          keywords: ["Summary Settlement (1856)", "Taluqdars Disarmed (67% → 38%)", "Over-Assessment (30–70%)", "Paternal Ties Broken"],
          primarySource: "1856 Summary Settlement records in Awadh",
          examSummary:
            "Assuming taluqdars were mere interlopers, the British 1856 Summary Settlement disarmed them and slashed their villages from 67% to 38%. Yet revenue demands actually jumped 30–70% without paternalistic relief during bad harvests—uniting taluqdars and peasants in revolt!",
          hinglishHook: "1856 Summary Settlement ne Taluqdars ke forts tode (67% se 38%), par tax 30-70% badha kar peasants ko bhi gussa dila diya!",
          narrationTag: "Summary Settlement Backfire",
          hinglishNarration:
            "British ne 1856 Summary Settlement se taluqdars ko hata diya yeh sochkar ki peasants khush honge — par tax 30 se 70 percent badh gaya aur peasants-taluqdars saath milkar ladne lage!",
        },
        {
          id: "hs-ch10-nursery",
          label: "Awadh: Nursery of the Bengal Army",
          dateOrPeriod: "Sepoy–Peasant Unity",
          keywords: ["Nursery of Bengal Army", "1820s vs 1840s Officers", "Racial Abuse", "Petitions in Uniform"],
          primarySource: "British military dispatches & sepoy petitions from Awadh",
          examSummary:
            "Vast numbers of Bengal Army sepoys hailed from Awadh villages ('nursery of the Bengal Army'). Unlike the friendly 1820s officers, 1840s British officers turned racially superior and abusive; when sepoys rebelled over greased cartridges and Awadh's grief, entire villages stood behind them.",
          hinglishHook: "Bengal Army ke zyadatar sepoys Awadh se the! 1840s ke racist officers + ghar ke gaon mein high tax = Sepoy & Peasant ek ho gaye!",
          narrationTag: "Sepoy-Peasant Bond",
          hinglishNarration:
            "Awadh ko 'Nursery of the Bengal Army' kehte the kyunki har doosre ghar se ek sepoy tha! Isliye jab sepoys ne mutiny ki, toh poore Awadh ke villages aur taluqdars ne unka saath diya!",
        },
      ],
      keyTerms: [
        { term: "Subsidiary Alliance (1798)", definition: "Wellesley's system forcing Indian rulers to disband troops, host British contingents, and keep a Resident." },
        { term: "Summary Settlement (1856)", definition: "First British revenue settlement in Awadh removing taluqdars and raising peasant tax demand steeply." },
      ],
      importantDates: [
        { date: "1801 / 1856 CE", event: "Subsidiary Alliance in Awadh (1801); Annexation & Summary Settlement (1856)" },
      ],
      primarySources: ["Lord Dalhousie's Minutes", "Hanwant Singh's Dialogue with British Officer"],
      hinglishRecallHook: "1801 Alliance -> 1851 Cherry -> 1856 Annexation + Summary Settlement -> Nursery of Bengal Army fights together!",
      fiveMarkQuestion: "Why was the revolt of 1857 particularly widespread and intense in Awadh?",
      fiveMarkIntro: "Nowhere was the uprising as deeply rooted in all strata of society as in Awadh, annexed just one year prior in 1856.",
      fiveMarkPoints: [
        "Emotional Shock of 1856 Annexation: Exiling popular Nawab Wajid Ali Shah alienated nobles, musicians, artisans, and ordinary citizens alike.",
        "Loss of Taluqdar Power: The Summary Settlement (1856) disarmed taluqdars, destroyed their forts, and slashed estates from 67% to 38%.",
        "Heavy Revenue Over-Assessment: State taxes jumped by 30% to 70% while removing flexible loan/remission relief previously given by taluqdars.",
        "'Nursery of the Bengal Army': Vast numbers of Bengal Army sepoys came from Awadh villages, sharing families' agrarian pain.",
        "Deteriorating Officer Relations: 1840s racial arrogance replaced 1820s camaraderie, fusing sepoy mutiny with a people's war.",
      ],
      fiveMarkConclusion: "In Awadh, grievances of prince, taluqdar, peasant, and sepoy merged into unified popular resistance.",
    },
    {
      id: "ch10-t3-vision-images",
      number: 3,
      title: "Rebel Vision, Repression & Visual Representations",
      subtitle: "Azamgarh Proclamation, Martial Law & Punch Cartoons vs Jhansi Heroine",
      timeframe: "1857–1859 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch10-azamgarh",
          label: "Azamgarh Proclamation & Unity Vision",
          dateOrPeriod: "25 August 1857",
          keywords: ["Ishtahars (Proclamations)", "Azamgarh (25 Aug 1857)", "Hindu-Muslim Unity", "Badshahi Rule"],
          primarySource: "Azamgarh Proclamation of 25 August 1857 & Delhi Urdu Akhbar",
          examSummary:
            "Rebel Urdu/Hindi/Persian ishtahars—most famously the Azamgarh Proclamation (25 Aug 1857)—appealed jointly to Hindus and Muslims, targeting zamindars, merchants, public servants, artisans, and pandits/maulvis by promising restoration of pre-British Badshahi rule and fair trade.",
          hinglishHook: "25 Aug 1857 Azamgarh Proclamation = Hindu-Muslim unity manifesto promising support to 5 sections (Zamindar, Merchant, Govt servant, Artisan, Pandit/Maulvi)!",
          narrationTag: "Vision of Rebel Unity",
          hinglishNarration:
            "Rebels ka apna vision tha! 25 August 1857 ke Azamgarh Proclamation mein Hindus aur Muslims ko ek saath Badshahi rule wapas laane ke liye appeal ki gayi aur har section ko fair rights ka promise diya!",
        },
        {
          id: "hs-ch10-repression",
          label: "Martial Law & Recapturing Delhi",
          dateOrPeriod: "May–Sept 1857 & 1858",
          keywords: ["Martial Law (May–June 1857)", "Death Penalty for Rebels", "Delhi Recaptured (Sept 1857)", "Divide & Conquer"],
          primarySource: "1857 Martial Law Acts & British punitive dispatches",
          examSummary:
            "Passing Martial Law acts in May–June 1857, Britain suspended ordinary trials—empowering officers and even ordinary Britons to execute suspected Indians—sent fresh troops via two-pronged assault to recapture Delhi (Sept 1857), and promised loyal taluqdars their estates back.",
          hinglishHook: "May-June 1857 Martial Law -> Instant hangings + Sept 1857 Delhi recaptured + Taluqdars ko estate wapas ka lalach!",
          narrationTag: "Colonial Repression",
          hinglishNarration:
            "British ne May–June 1857 mein Martial Law lagakar bina trial death penalty di! September 1857 mein Delhi recapture kiya aur loyal taluqdars ko estates return karke unity tod di.",
        },
        {
          id: "hs-ch10-images",
          label: "Relief of Lucknow vs Nationalist Iconography",
          dateOrPeriod: "1857–1859 Art & 20th CE",
          keywords: ["Thomas Jones Barker (Relief of Lucknow)", "Joseph Noel Paton (In Memoriam)", "Miss Wheeler", "Subhadra Kumari Chauhan"],
          primarySource: "1859 Paintings, Punch Cartoons & 'Khoob Ladi Mardani' poetry",
          examSummary:
            "British paintings celebrated saviours (Barker's Relief of Lucknow), depicted helpless British women (Paton's In Memoriam), showed 'Miss Wheeler' fighting alone, or demanded vengeance (Punch's 'Justice'). Conversely, 20th-century Indian nationalism celebrated Rani Lakshmibai via Subhadra Kumari Chauhan's verses.",
          hinglishHook: "British Art = Relief of Lucknow (Heroes), In Memoriam (Victims), Punch ('Justice' vengeance); Indian Art = Jhansi ki Rani!",
          narrationTag: "Visual Propaganda & Memory",
          hinglishNarration:
            "Images ne public opinion shape kiya! British paintings jaise 'Relief of Lucknow' aur 'In Memoriam' ne British heroism aur vengeance dikhaya, jabki Indians ne Rani Lakshmibai ko freedom icon banaya!",
        },
      ],
      keyTerms: [
        { term: "Azamgarh Proclamation", definition: "Major rebel manifesto (25 Aug 1857) outlining grievances and promising unity across five social classes." },
        { term: "In Memoriam (1859)", definition: "Painting by Joseph Noel Paton depicting helpless Englishwomen awaiting rescue or death, evoking imperial fury." },
      ],
      importantDates: [
        { date: "25 Aug / Sept 1857", event: "Azamgarh Proclamation issued; British forces recapture Delhi (Sept 1857)" },
        { date: "1859 CE", event: "Barker's 'Relief of Lucknow' and Paton's 'In Memoriam' exhibited" },
      ],
      primarySources: ["Azamgarh Proclamation", "Barker's 'Relief of Lucknow'", "Punch Cartoons"],
      hinglishRecallHook: "25 Aug Azamgarh Proclamation -> Martial Law & Sept Delhi Fall -> Barker / Paton / Punch vs Jhansi ki Rani!",
      fiveMarkQuestion: "Explain what the visual representations produced by the British tell us about how they viewed the Revolt of 1857.",
      fiveMarkIntro: "British oil paintings, pencil drawings, and Punch cartoons served as powerful emotional propaganda framing 1857 for the British public.",
      fiveMarkPoints: [
        "Celebrating British Saviours: Thomas Jones Barker's 'Relief of Lucknow' (1859) glorified Campbell, Outram, and Havelock rescuing the city.",
        "Helpless Victims: Joseph Noel Paton's 'In Memoriam' portrayed huddled British women and children to stir outrage against 'barbaric' mutineers.",
        "Defending Honour & Christianity: Sketches of 'Miss Wheeler' defending herself symbolized Christian courage.",
        "Calls for Vengeance: Punch cartoons like 'Justice' and 'The British Lion's Vengeance' demanded merciless retribution, while Canning's 'Clemency' was mocked.",
        "Nationalist Counter-Memory: Later Indian literature and art recast Rani Lakshmibai in armour as an undaunted freedom fighter.",
      ],
      fiveMarkConclusion: "Art did not merely record 1857—it actively shaped colonial justification and later anti-colonial pride.",
    },
  ]),

  "ch-11": buildTopicsFromSpecs([
    {
      id: "ch11-t1-gandhi-ncm",
      number: 1,
      title: "Gandhi's Mass Politics & Non-Cooperation",
      subtitle: "1915 Return, BHU (1916), Champaran–Kheda–Ahmedabad, Rowlatt & NCM (1920–22)",
      timeframe: "1915–1922 CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch11-bhu",
          label: "1916 BHU Speech & Early Satyagrahas",
          dateOrPeriod: "1915–1918 CE",
          keywords: ["1915 Return (South Africa)", "Gokhale Advice", "1916 BHU (Elite Critique)", "Champaran, Ahmedabad, Kheda"],
          primarySource: "Gandhi's February 1916 Banaras Hindu University inaugural speech",
          examSummary:
            "Returning in Jan 1915 on Gokhale's advice to tour India, Gandhi shocked princes at BHU (Feb 1916) by charging nationalism lacked peasants and workers. He proved Satyagraha locally at Champaran (1917 indigo), Ahmedabad (1918 textile mill), and Kheda (1918 tax remission).",
          hinglishHook: "1915 Return -> 1916 BHU (Peasants missing!) -> C-A-K (1917 Champaran, 1918 Ahmedabad, 1918 Kheda)!",
          narrationTag: "Early Satyagrahas",
          hinglishNarration:
            "1915 mein South Africa se lautkar Gandhiji ne 1916 BHU mein elite leaders ko challenge kiya! Phir 1917 Champaran, 1918 Ahmedabad aur Kheda mein peasants-workers ke saath Satyagraha jeeta.",
        },
        {
          id: "hs-ch11-rowlatt-khilafat",
          label: "Rowlatt Satyagraha, Jallianwala & Khilafat",
          dateOrPeriod: "1919 CE",
          keywords: ["Rowlatt Act (1919)", "Jallianwala Bagh (13 April 1919)", "Khilafat (Ali Brothers)", "Hindu-Muslim Unity"],
          primarySource: "1919 Rowlatt protests & Khilafat Movement manifesto",
          examSummary:
            "Opposing the repressive 1919 Rowlatt Act (detention without trial) and horrified by General Dyer's Jallianwala Bagh massacre (13 April 1919), Gandhi allied with Muhammad and Shaukat Ali's Khilafat Movement to unite Hindus and Muslims against colonial rule.",
          hinglishHook: "1919 Rowlatt Act (No Dalil/Vakil) -> 13 April Jallianwala Bagh -> Khilafat Alliance (Ali Brothers)!",
          narrationTag: "1919 & Khilafat Alliance",
          hinglishNarration:
            "1919 ke Rowlatt Act aur 13 April Jallianwala Bagh massacre ke baad, Gandhiji ne Ali Brothers ke Khilafat Movement se haath milaya taaki Hindu-Muslim milkar Swaraj ki fight lad sakein!",
        },
        {
          id: "hs-ch11-ncm",
          label: "Non-Cooperation & Chauri Chaura (1922)",
          dateOrPeriod: "1920–1922 CE",
          keywords: ["Boycott Schools/Courts/Cloth", "Charkha & Khadi", "Chauri Chaura (Feb 1922)", "Louis Fischer Quote"],
          primarySource: "Young India articles & 1922 Ahmedabad trial judge Broomfield",
          examSummary:
            "NCM (1920–22) emptied government schools, courts, and burned foreign cloth while spreading Khadi, charkha, and provincial Congress committees in mother tongues. Gandhi abruptly halted NCM after peasants burned a police station at Chauri Chaura (Feb 1922), earning respect even from Judge Broomfield.",
          hinglishHook: "NCM (1920–22) = Boycott + Charkha/Khadi + Linguistic Congress; Feb 1922 Chauri Chaura violence par Gandhi stopped it!",
          narrationTag: "NCM & Chauri Chaura",
          hinglishNarration:
            "Non-Cooperation mein schools, courts aur foreign cloth boycott hue aur Charkha national symbol bana! Par February 1922 mein Chauri Chaura police station burning ke baad Gandhiji ne movement call off kar diya.",
        },
      ],
      keyTerms: [
        { term: "Khilafat Movement", definition: "Movement led by Muhammad Ali & Shaukat Ali (1919–20) defending the Ottoman Caliph's spiritual authority." },
        { term: "Chauri Chaura (1922)", definition: "UP town where a peasant mob torched a police station, prompting Gandhi to suspend NCM." },
      ],
      importantDates: [
        { date: "1915 / 1916 / 1917–18", event: "Gandhi returns (1915); BHU speech (1916); Champaran, Ahmedabad, Kheda" },
        { date: "1919 / Feb 1922", event: "Rowlatt Act & Jallianwala Bagh; Chauri Chaura suspends Non-Cooperation" },
      ],
      primarySources: ["Gandhi's BHU Speech (1916)", "Young India", "Judge Broomfield's Trial Remarks (1922)"],
      hinglishRecallHook: "1916 BHU -> CAK (1917-18) -> 1919 Rowlatt/Jallianwala + Khilafat -> 1920-22 NCM & Chauri Chaura!",
      fiveMarkQuestion: "How did Mahatma Gandhi transform Indian nationalism into a mass movement between 1915 and 1922?",
      fiveMarkIntro: "Before 1915, Indian nationalism was largely an urban elite affair; Gandhi's arrival anchored it in rural masses and everyday symbols.",
      fiveMarkPoints: [
        "1916 BHU Critique: Publicly challenged aristocrats to represent peasants and workers who formed India's backbone.",
        "Local Satyagrahas (1917–18): Won tangible justice for indigo peasants (Champaran), textile workers (Ahmedabad), and tax-hit farmers (Kheda).",
        "Everyday Symbols & Dress: Wore simple dhoti, spoke vernaculars, and popularized spinning on the charkha to dissolve caste/class barriers.",
        "Linguistic Congress & Khilafat Unity: Reorganized Congress along provincial languages and united Hindus/Muslims via Khilafat during NCM.",
        "Strict Non-Violence: Unflinching adherence to ahimsa at Chauri Chaura (1922) elevated moral legitimacy nationwide.",
      ],
      fiveMarkConclusion: "By blending moral discipline with grassroots mobilization, Gandhi made Swaraj a household aspiration.",
    },
    {
      id: "ch11-t2-dandi-salt",
      number: 2,
      title: "Salt Satyagraha (1930) & Round Table Talks",
      subtitle: "Lahore Purna Swaraj, 24-Day Dandi March, Gandhi-Irwin & Poona Pact",
      timeframe: "1928–1932 CE",
      sceneKey: "hist-route",
      nodes: [
        {
          id: "hs-ch11-lahore",
          label: "Simon Boycott & Purna Swaraj (1929)",
          dateOrPeriod: "1928–26 Jan 1930",
          keywords: ["Simon Commission (1928)", "Bardoli (1928)", "Lahore Session (Dec 1929)", "26 Jan 1930 Independence Day"],
          primarySource: "Lahore Congress Resolution (Dec 1929) under Jawaharlal Nehru",
          examSummary:
            "After boycotting the all-white Simon Commission (1928) and winning Bardoli Satyagraha, Congress passed the 'Purna Swaraj' (Complete Independence) resolution at Lahore (Dec 1929) under Jawaharlal Nehru, observing 26 January 1930 as Independence Day.",
          hinglishHook: "1928 Simon Go Back + Bardoli -> Dec 1929 Lahore Session (J. Nehru) -> Purna Swaraj & 26 Jan 1930 Flag!",
          narrationTag: "Purna Swaraj (1929)",
          hinglishNarration:
            "1928 mein all-white Simon Commission ka boycott hua! Phir December 1929 Lahore Congress mein Jawaharlal Nehru ke leadership mein 'Purna Swaraj' pass hua aur 26 January 1930 Independence Day manaya gaya!",
        },
        {
          id: "hs-ch11-dandi",
          label: "Dandi Salt March (12 March – 6 April 1930)",
          dateOrPeriod: "24 Days · 240 Miles",
          keywords: ["Salt Monopoly", "Sabarmati to Dandi", "Kamaladevi Chattopadhyay", "Time Magazine"],
          primarySource: "TIME Magazine report & Kamaladevi's appeal on women's participation",
          examSummary:
            "Selecting salt—taxed 14x and essential to rich and poor alike—Gandhi marched 240 miles from Sabarmati Ashram (12 March) to coastal Dandi (6 April 1930). Persuaded by Kamaladevi Chattopadhyay, women joined en masse, inspiring 60,000+ arrests and global press coverage in TIME.",
          hinglishHook: "Salt March (12 Mar–6 Apr 1930): 24 days, 240 miles Sabarmati to Dandi; Kamaladevi brought women out; TIME Magazine covered it!",
          narrationTag: "The Dandi March",
          hinglishNarration:
            "Salt tax ameer-gareeb sabko hit karta tha! 12 March 1930 ko Gandhiji 78 volunteers ke saath Sabarmati se chale aur 6 April ko Dandi mein salt banakar law toda — Kamaladevi ke kehne par thousands of women bhi aage aayin!",
        },
        {
          id: "hs-ch11-rtc",
          label: "Gandhi-Irwin Pact & 2nd Round Table",
          dateOrPeriod: "1931–1932 CE",
          keywords: ["Gandhi-Irwin Pact (Mar 1931)", "2nd RTC (London)", "Ambedkar vs Gandhi", "Poona Pact (1932)"],
          primarySource: "Proceedings of the Second Round Table Conference (London, 1931)",
          examSummary:
            "The March 1931 Gandhi-Irwin Pact suspended Civil Disobedience for coastal salt-making and prisoner release—criticized for not halting Bhagat Singh's hanging. At the 2nd RTC (London), Congress's claim to represent all Indians was challenged by Muslim League, Princes, and Dr. B.R. Ambedkar.",
          hinglishHook: "Mar 1931 Gandhi-Irwin Pact -> London 2nd RTC (Deadlock with Muslim League, Princes, Ambedkar) -> Civil Disobedience resumed!",
          narrationTag: "Round Table Talks",
          hinglishNarration:
            "March 1931 Gandhi-Irwin Pact ke baad Gandhiji London Second Round Table Conference mein gaye — par Muslim League, Princely States aur Ambedkar ji ke challenges ke kaaran talks fail ho gayin!",
        },
      ],
      keyTerms: [
        { term: "Purna Swaraj", definition: "Complete Independence resolution passed at the December 1929 Lahore Congress session." },
        { term: "Salt Satyagraha", definition: "1930 Civil Disobedience campaign attacking the British state monopoly over salt manufacture and taxation." },
      ],
      importantDates: [
        { date: "Dec 1929 / 26 Jan 1930", event: "Lahore Purna Swaraj resolution; First Independence Day observed" },
        { date: "12 Mar – 6 Apr 1930", event: "24-day Dandi Salt March; March 1931 Gandhi-Irwin Pact" },
      ],
      primarySources: ["TIME Magazine (1930)", "Kamaladevi Chattopadhyay Account", "2nd RTC Transcripts"],
      hinglishRecallHook: "1929 Lahore (Purna Swaraj) -> 12 Mar-6 Apr 1930 Dandi (Salt + Women + TIME) -> 1931 Gandhi-Irwin & 2nd RTC!",
      fiveMarkQuestion: "Why was the Salt Satyagraha of 1930 a turning point in India's freedom struggle?",
      fiveMarkIntro: "Gandhi's Salt March (March–April 1930) turned an everyday kitchen staple into an unstoppable symbol of mass defiance against British rule.",
      fiveMarkPoints: [
        "Universal Mobilisation: British salt monopoly and 1,400% tax burdened every household regardless of caste, religion, or class.",
        "Masterstroke of Political Theatre: The 24-day, 240-mile march from Sabarmati to Dandi gave villages along the route time to rally.",
        "Massive Women's Participation: Urged by socialist Kamaladevi Chattopadhyay, women picketed liquor/cloth shops and broke salt laws.",
        "International Spotlight: Initially mocked, the march forced American magazine TIME to name Gandhi 'Man of the Year'.",
        "Forced Negotiation on Equal Terms: Prompted the Gandhi-Irwin Pact (1931), compelling Britain to negotiate with Congress as equals.",
      ],
      fiveMarkConclusion: "The Salt Satyagraha permanently broke the myth of British moral invincibility.",
    },
    {
      id: "ch11-t3-quit-india-sources",
      number: 3,
      title: "Quit India (1942), Last Heroic Days & Sources",
      subtitle: "Cripps failure, Aug 1942 underground revolt, 1946–48 Peace Mission & Historical Sources",
      timeframe: "1942–1948 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch11-quitindia",
          label: "Quit India ('Do or Die', Aug 1942)",
          dateOrPeriod: "August 1942 CE",
          keywords: ["Cripps Mission Failed (1942)", "8 Aug Quit India", "Jayaprakash Narayan", "Satara / Medinipur"],
          primarySource: "Quit India Resolution & underground socialist broadcasts",
          examSummary:
            "Following Cripps Mission's collapse in Spring 1942, Gandhi launched the Quit India Movement in August 1942 ('Do or Die'). With top leaders jailed immediately, young socialists like Jayaprakash Narayan led underground resistance and parallel governments ('prati sarkars') emerged in Satara and Medinipur.",
          hinglishHook: "1942 Cripps Fail -> Aug 1942 Quit India -> Top leaders jailed -> JP Narayan underground + Satara/Medinipur Parallel Govts!",
          narrationTag: "Quit India (1942)",
          hinglishNarration:
            "1942 mein Cripps Mission fail hone par August 1942 mein 'Quit India' launch hua! Top leaders jail mein the, toh Jayaprakash Narayan ne underground resistance chalaya aur Satara-Medinipur mein independent governments bani!",
        },
        {
          id: "hs-ch11-lastdays",
          label: "Last Heroic Days (1946–1948)",
          dateOrPeriod: "1946–30 Jan 1948",
          keywords: ["Direct Action Day (16 Aug 1946)", "Noakhali & Calcutta Peace", "One-Man Army (Mountbatten)", "30 Jan 1948 Assassination"],
          primarySource: "D.G. Tendulkar's biography & Mountbatten's tribute ('One-Man Boundary Force')",
          examSummary:
            "Absent from 15 August 1947 Independence celebrations, Gandhi walked barefoot through riot-torn Noakhali, Bihar, Calcutta, and Delhi risking his life for communal peace—hailed by Mountbatten as a 'one-man boundary force'—before Nathuram Godse assassinated him on 30 January 1948.",
          hinglishHook: "15 Aug 1947 ko Gandhi Calcutta mein fasting par the — Noakhali-Delhi mein peace mission ('One-Man Boundary Force') -> 30 Jan 1948 Martyrdom!",
          narrationTag: "The Last Heroic Days",
          hinglishNarration:
            "15 August 1947 ko jab desh celebrate kar raha tha, Gandhiji Calcutta mein communal riots rokne ke liye fast par the! Noakhali aur Delhi mein unka peace mission unke last heroic days the before 30 Jan 1948.",
        },
        {
          id: "hs-ch11-sources",
          label: "How We Know Gandhi: Public vs Private",
          dateOrPeriod: "Historical Methodology",
          keywords: ["Harijan / Young India", "Bunch of Old Letters", "Fortnightly Police Reports", "Oral & Newspapers"],
          primarySource: "Fortnightly Home Dept Reports, Harijan & 'A Bunch of Old Letters'",
          examSummary:
            "Historians cross-verify Gandhi through public speeches/journals (Young India, Harijan) vs private letters (Nehru's 'A Bunch of Old Letters'), alongside secret British Fortnightly Police Reports (showing colonial fear behind 'Salt March flop' claims) and vernacular newspapers.",
          hinglishHook: "4 Sources: Speeches/Journals (Public) + Letters (Private) + Police Fortnightly Reports (Colonial fear) + Newspapers!",
          narrationTag: "Reconstructing History",
          hinglishNarration:
            "Gandhiji ko samajhne ke liye historians public journals (Harijan), private letters ('A Bunch of Old Letters'), aur secret British Police Fortnightly Reports sabko compare karte hain!",
        },
      ],
      keyTerms: [
        { term: "Prati Sarkar", definition: "Independent parallel governments set up by rebels in Satara (Maharashtra) and Medinipur (Bengal) in 1942." },
        { term: "Fortnightly Reports", definition: "Secret reports compiled every two weeks by the colonial Home Department tracking nationalist activity." },
      ],
      importantDates: [
        { date: "Aug 1942 / 15 Aug 1947", event: "Quit India Movement launched; Independence & Partition" },
        { date: "30 January 1948", event: "Mahatma Gandhi assassinated at Birla House, Delhi" },
      ],
      primarySources: ["Harijan", "A Bunch of Old Letters (Nehru)", "Home Dept Fortnightly Reports"],
      hinglishRecallHook: "Aug 1942 Quit India (Satara/JP) -> 1947 Noakhali/Calcutta Peace -> 30 Jan 1948 -> 4 Sources (Speech/Letters/Police/Press)!",
      fiveMarkQuestion: "Explain the different kinds of sources from which historians reconstruct the political career of Mahatma Gandhi.",
      fiveMarkIntro: "Understanding Mahatma Gandhi requires cross-examining public, private, official, and journalistic records—each carrying distinct voices and biases.",
      fiveMarkPoints: [
        "Public Writings & Speeches: Gandhi's own journals (Young India, Harijan) and speeches reveal his public arguments for mass mobilisation.",
        "Private Letters: Collections like Nehru's 'A Bunch of Old Letters' uncover candid private anxieties and ideological disagreements.",
        "Autobiographies & Biographies: Retrospective self-portraits shaped by what leaders wished posterity to remember.",
        "Official Police Records: Secret Fortnightly Reports by the Home Department expose colonial fears even when downplaying movements publicly.",
        "Newspapers (English & Vernacular): Provide daily visual and popular reactions from towns and villages.",
      ],
      fiveMarkConclusion: "Balancing official suspicion against personal correspondence allows a nuanced portrait of India's freedom movement.",
    },
  ]),

  "ch-12": buildTopicsFromSpecs([
    {
      id: "ch12-t1-assembly-objectives",
      number: 1,
      title: "Constituent Assembly & Objectives Resolution",
      subtitle: "Six key figures, Somnath Lahiri's warning & Nehru's 13 Dec 1946 Resolution",
      timeframe: "1946–1949 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch12-six-figures",
          label: "The Assembly & Six Architects",
          dateOrPeriod: "Dec 1946 – Nov 1949",
          keywords: ["Nehru, Patel, Rajendra Prasad", "Dr. B.R. Ambedkar (Law)", "K.M. Munshi & A.K. Aiyar", "B.N. Rau & S.N. Mukherjee"],
          primarySource: "Constituent Assembly Debates (CAD) — 11 sessions, 165 days",
          examSummary:
            "Formed in late 1946 amid Partition turmoil and Muslim League boycott, the Assembly was steered by 6 key members: Nehru, Vallabhbhai Patel, Rajendra Prasad (President), Drafting Chair Dr. B.R. Ambedkar, K.M. Munshi, and Alladi Krishnaswamy Aiyar—ably backed by B.N. Rau and S.N. Mukherjee.",
          hinglishHook: "6 Key Stars: N-P-P (Nehru, Patel, Prasad) + Trio A-M-A (Ambedkar, Munshi, Aiyar) + Officers B.N. Rau & S.N. Mukherjee!",
          narrationTag: "Six Key Figures",
          hinglishNarration:
            "1946 mein Partition ke tension ke beech Constituent Assembly baithi! Six key figures ne ise lead kiya: Nehru, Patel, President Rajendra Prasad, aur Drafting Trio Ambedkar, Munshi aur Alladi Krishnaswamy Aiyar!",
        },
        {
          id: "hs-ch12-objectives",
          label: "Nehru's Objectives Resolution (13 Dec 1946)",
          dateOrPeriod: "13 December 1946",
          keywords: ["Independent Sovereign Republic", "Justice, Equality, Freedom", "Minorities Safeguards", "US/French Echoes"],
          primarySource: "Jawaharlal Nehru's speech moving Objectives Resolution (13 Dec 1946)",
          examSummary:
            "On 13 December 1946, Jawaharlal Nehru introduced the historic Objectives Resolution defining India as an 'Independent Sovereign Republic' guaranteeing social, economic, and political justice, equality, freedom, and safeguards for minorities and depressed classes.",
          hinglishHook: "13 Dec 1946 = Nehru's Objectives Resolution -> Aaj ka Preamble isi par based hai (Independent Sovereign Republic + Justice & Safeguards)!",
          narrationTag: "Objectives Resolution",
          hinglishNarration:
            "13 December 1946 ko Jawaharlal Nehru ne Objectives Resolution pesh kiya — jisne India ko 'Independent Sovereign Republic' declare karke justice, equality aur minorities protection ki guarantee di!",
        },
        {
          id: "hs-ch12-lahiri",
          label: "Somnath Lahiri & 'British Hand' Debate",
          dateOrPeriod: "Winter 1946–47",
          keywords: ["Somnath Lahiri (Communist)", "British Shadow", "Nehru's Reply (Will of People)", "Public Feedback"],
          primarySource: "CAD Exchange between Somnath Lahiri and Jawaharlal Nehru",
          examSummary:
            "Communist member Somnath Lahiri warned the Assembly operated under the shadow of British troops and Interim Govt restrictions. Nehru conceded the British role in its birth, yet argued its true legitimacy flowed from the Indian people's decades-long freedom struggle.",
          hinglishHook: "Somnath Lahiri bole 'Assembly British hand ke neeche hai'; Nehru ne reply diya 'Humari real power British se nahi, Indian people ke will se hai!'",
          narrationTag: "Will of the People",
          hinglishNarration:
            "Communist leader Somnath Lahiri ne warn kiya ki Assembly par British shadow hai — par Nehru ne firmly kaha ki Assembly ka real source British nahi, Indian janata ka freedom movement hai!",
        },
      ],
      keyTerms: [
        { term: "Objectives Resolution", definition: "Historic motion by Nehru (13 Dec 1946) setting constitutional ideals of sovereignty, justice, and safeguards." },
        { term: "Drafting Committee", definition: "Body chaired by Dr. B.R. Ambedkar (with Munshi and Aiyar) crafting the final constitutional clauses." },
      ],
      importantDates: [
        { date: "9 / 13 Dec 1946", event: "First sitting of Constituent Assembly; Nehru moves Objectives Resolution" },
        { date: "26 Nov 1949 / 26 Jan 1950", event: "Constitution signed/adopted (1949) and enforced as Republic (1950)" },
      ],
      primarySources: ["Constituent Assembly Debates (CAD)", "Nehru's Objectives Resolution"],
      hinglishRecallHook: "6 Figures (N-P-P + A-M-A) | 13 Dec 1946 Objectives Resolution | Somnath Lahiri vs Nehru's Will of People!",
      fiveMarkQuestion: "Explain the significance of the Objectives Resolution moved by Jawaharlal Nehru in December 1946.",
      fiveMarkIntro: "Moved on 13 December 1946, Nehru's Objectives Resolution laid the philosophical bedrock of the Indian Constitution.",
      fiveMarkPoints: [
        "Sovereign Republic: Proclaimed India an 'Independent Sovereign Republic' free from external imperial control.",
        "Fundamental Guarantees: Assured all citizens justice (social, economic, political), equality of status/opportunity, and fundamental freedoms.",
        "Safeguards for Vulnerable Groups: Promised protective measures for minorities, backward/tribal areas, and depressed classes.",
        "Democratic Legitimacy: Linked the Assembly not to British Cabinet Mission grants, but to the people's freedom struggle (answering Somnath Lahiri).",
        "Global & Creative Synthesis: Inspired by American/French revolutions and the 1917 Soviet ideals without blindly copying any model.",
      ],
      fiveMarkConclusion: "Its ideals live on directly inside the Preamble of the Indian Constitution.",
    },
    {
      id: "ch12-t2-electorates-rights",
      number: 2,
      title: "Separate Electorates, Minorities & Untouchability",
      subtitle: "B. Pocker Bahadur vs Patel/Pant, N.G. Ranga & Dakshayani Velayudhan",
      timeframe: "1947–1948 CE",
      sceneKey: "hist-timeline",
      nodes: [
        {
          id: "hs-ch12-electorates",
          label: "Debate on Separate Electorates",
          dateOrPeriod: "27 August 1947",
          keywords: ["B. Pocker Bahadur (Madras)", "R.V. Dhulekar", "Govind Ballabh Pant", "Sardar Patel ('Poison')"],
          primarySource: "CAD Debates on Separate Electorates (Aug 1947)",
          examSummary:
            "On 27 Aug 1947, B. Pocker Bahadur pleaded for continuing separate electorates so minorities had authentic voices. Sardar Patel condemned them as 'poison' that caused Partition, Govind Ballabh Pant called them suicidal for minorities, and Begum Aizaas Rasul agreed they were self-destructive.",
          hinglishHook: "Pocker Bahadur = Separate Electorate YES; Patel = 'Poison!'; G.B. Pant = 'Suicidal for minorities!'; Begum Aizaas Rasul agreed NO!",
          narrationTag: "Separate Electorates Debate",
          hinglishNarration:
            "27 August 1947 ko B. Pocker Bahadur ne separate electorates ki maang ki — par Sardar Patel ne kaha yeh poison tha jisne Partition karwaya, aur G.B. Pant aur Begum Aizaas Rasul ne kaha yeh minorities ko isolate kar dega!",
        },
        {
          id: "hs-ch12-ranga",
          label: "N.G. Ranga & Jaipal Singh on 'Real Minorities'",
          dateOrPeriod: "Economic & Tribal Justice",
          keywords: ["N.G. Ranga (Poor Masses)", "Jaipal Singh (Adivasis)", "Protection & Reservations", "Historical Wrongs"],
          primarySource: "Speeches of N.G. Ranga and Adivasi leader Jaipal Singh in CAD",
          examSummary:
            "Socialist N.G. Ranga urged treating India's impoverished rural masses—not only religious groups—as the real minorities needing legal ladders. Adivasi leader Jaipal Singh rejected mere pity, demanding legislature reservations and land protections to undo 6,000 years of neglect.",
          hinglishHook: "N.G. Ranga = 'Real minority = Poor masses!'; Jaipal Singh = 'Adivasis ko 6,000 saal se push kiya — we want seat reservations!'",
          narrationTag: "Defining Minorities",
          hinglishNarration:
            "N.G. Ranga ne kaha real minority toh India ke poor peasants aur workers hain! Aur Adivasi leader Jaipal Singh ne proudly Adivasi identity defend karke seats reservation maanga.",
        },
        {
          id: "hs-ch12-depressed",
          label: "Abolition of Untouchability & Nagappa / Velayudhan",
          dateOrPeriod: "Depressed Castes Rights",
          keywords: ["J. Nagappa (Suffering)", "K.J. Khanderkar", "Dakshayani Velayudhan (Moral Safeguard)", "Article 17 Abolition"],
          primarySource: "CAD Debates on Depressed Castes & Untouchability",
          examSummary:
            "J. Nagappa pointed out Depressed Castes formed 20–25% of the population and suffered systemic marginalisation rather than numerical insignificance. Dakshayani Velayudhan demanded moral removal of social disabilities alongside Ambedkar's historic constitutional abolition of untouchability.",
          hinglishHook: "Nagappa = 'Hum 20–25% hain, minor nahi, par oppressed the!'; Velayudhan = 'Moral safeguard chahiye'; Constitution = Untouchability Abolished!",
          narrationTag: "Depressed Castes & Abolition",
          hinglishNarration:
            "J. Nagappa ne kaha Depressed Castes minority nahi balki 20–25% population the jo systematically excluded the — aur Constitution ne finally Untouchability ko legally abolish aur temples ko sabke liye open kar diya!",
        },
      ],
      keyTerms: [
        { term: "Separate Electorates", definition: "Colonial system where minorities voted exclusively for their own community's candidates, rejected by the Assembly." },
        { term: "Article 17", definition: "Constitutional provision abolishing untouchability in every form and making it a punishable offence." },
      ],
      importantDates: [
        { date: "27 August 1947", event: "Intense Constituent Assembly debate rejecting separate electorates" },
      ],
      primarySources: ["Constituent Assembly Debates — Patel, Pant, Pocker Bahadur, Jaipal Singh, Nagappa"],
      hinglishRecallHook: "Electorates = Pocker (Yes) vs Patel/Pant/Aizaas (No!) | Ranga (Poor) | Jaipal (Adivasi) | Nagappa & Article 17!",
      fiveMarkQuestion: "Why did the majority of members in the Constituent Assembly oppose the demand for separate electorates?",
      fiveMarkIntro: "On 27 August 1947, B. Pocker Bahadur's plea for separate electorates triggered fierce opposition across nationalist and minority leaders alike.",
      fiveMarkPoints: [
        "Partition Trauma (Patel): Sardar Patel warned separate electorates acted as a 'poison' turning one community against another and causing bloodshed.",
        "Political Isolation (G.B. Pant): Argued that segregating minorities permanently cut them off from national majority politics and made them ineffective.",
        "No Unified Nation-State: Leaders felt citizens must feel direct loyalty to the State rather than divided community enclaves.",
        "Minority Opposition Too: Muslim leader Begum Aizaas Rasul agreed separate electorates were self-destructive for minorities themselves.",
        "Alternative Protections: Instead, the Assembly adopted fundamental rights, temple entry, and targeted legislative reservations for SCs and STs.",
      ],
      fiveMarkConclusion: "Rejecting separate electorates sought equal common citizenship paired with affirmative social justice.",
    },
    {
      id: "ch12-t3-federalism-language",
      number: 3,
      title: "Strong Centre vs States & Language Debate",
      subtitle: "Three Lists, K. Santhanam's warning & Hindustani vs Hindi ('Dhirendra/Dhulekar/Durgabai')",
      timeframe: "1947–1949 CE",
      sceneKey: "hist-archive",
      nodes: [
        {
          id: "hs-ch12-centre",
          label: "Strong Centre vs States' Fiscal Autonomy",
          dateOrPeriod: "Federal Distribution",
          keywords: ["Union / State / Concurrent Lists", "Article 356", "K. Santhanam (Tax Warning)", "Ambedkar ('Strong & United Centre')"],
          primarySource: "CAD Debates on Federalism: Santhanam, Ambedkar & Balakrishna Sharma",
          examSummary:
            "With Partition fresh, Nehru, Ambedkar, and Gopalaswami Ayyangar argued for a strong Centre (via Union/Concurrent Lists and Article 356) to curb chaos and plan economically. Yet Madras's K. Santhanam warned starving states of taxes would actually weaken the Centre by making provinces rebel!",
          hinglishHook: "3 Lists (Union/State/Concurrent) + Art 356 -> Strong Centre! Par K. Santhanam warned: States ko funds nahi doge toh woh rebel karenge!",
          narrationTag: "Federalism Debate",
          hinglishNarration:
            "Partition ke baad Ambedkar aur Nehru ne Strong Centre support kiya (Union, State, Concurrent lists aur Article 356) — par K. Santhanam ne warn kiya ki saara tax Centre rakhega toh States weak aur angry ho jaayengi!",
        },
        {
          id: "hs-ch12-hindustani",
          label: "Gandhi's Hindustani vs Dhulekar's Hindi",
          dateOrPeriod: "1946–1949 Language Clash",
          keywords: ["Hindustani (Hindi + Urdu)", "R.V. Dhulekar (Aggressive Hindi)", "G. Durgabai (South Fear)", "T.A. Ramalingam Chettiar"],
          primarySource: "CAD Language Debates (1947–1949) & Gandhi's Harijan Sevak plea",
          examSummary:
            "Gandhi favoured inclusive Hindustani (blending Hindi and Urdu), whereas R.V. Dhulekar insisted on Hindi as national language—prompting G. Durgabai of Madras and T.A. Ramalingam Chettiar to warn that aggressively imposing Hindi alienated South India and endangered national unity.",
          hinglishHook: "Gandhi = Hindustani (Hindi+Urdu blend); R.V. Dhulekar = Hindi push -> G. Durgabai warned South India feels forced!",
          narrationTag: "Language Controversy",
          hinglishNarration:
            "Gandhiji inclusive Hindustani (Hindi plus Urdu) chahte the! Par jab R.V. Dhulekar ne aggressively Hindi push kiya toh G. Durgabai ne warn kiya ki South India par thopne se unity toot sakti hai!",
        },
        {
          id: "hs-ch12-compromise",
          label: "Official Language Formula Compromise",
          dateOrPeriod: "14 Sept 1949 Compromise",
          keywords: ["Official (Not National) Language", "Hindi in Devanagari", "15-Year English Window", "No Aggressive Imposition"],
          primarySource: "Language Committee Compromise adopted in Constitution (Part XVII)",
          examSummary:
            "Resolving the impasse, the Language Committee declared Hindi in Devanagari the 'official language' (not 'national language'), allowed English to continue for 15 years for official purposes, and let each province pick a regional language—preserving unity through accommodation.",
          hinglishHook: "Smart Compromise: Hindi = 'Official' (NOT National) Language + English stays 15 years + Provinces choose regional languages!",
          narrationTag: "The Compromise Formula",
          hinglishNarration:
            "Finally brilliant compromise hua: Hindi in Devanagari ko 'National' nahi balki 'Official Language' declare kiya gaya, aur 15 saal ke liye English continue rakh kar South India ka trust jeeta gaya!",
        },
      ],
      keyTerms: [
        { term: "Three Lists (Union/State/Concurrent)", definition: "Constitutional division of legislative powers giving the Centre overriding authority on Concurrent and residual matters." },
        { term: "Hindustani", definition: "Blend of Hindi and Urdu rich in diverse regional vocabulary advocated by Mahatma Gandhi as a unifying link." },
      ],
      importantDates: [
        { date: "Sep 1949 / 26 Jan 1950", event: "Language Committee compromise adopted; Constitution comes into force" },
      ],
      primarySources: ["Constituent Assembly Debates on Federalism & Language (Part XVII)"],
      hinglishRecallHook: "3 Lists + Santhanam Fiscal Warning | Gandhi Hindustani vs Dhulekar/Durgabai | Official Hindi + 15-Yr English!",
      fiveMarkQuestion: "How did the Constituent Assembly resolve the conflict between proponents of Hindi and fears of non-Hindi regions?",
      fiveMarkIntro: "The question of India's common language stirred intense emotional clashes between northern Hindi advocates and southern/non-Hindi representatives.",
      fiveMarkPoints: [
        "Gandhi's Inclusive Hindustani: Advocated a natural blend of Hindi and Urdu avoiding Sanskritized or Persianized extremes.",
        "R.V. Dhulekar's Militant Demand: Insisted Hindi alone be adopted as national language, triggering sharp protests.",
        "Southern Concerns: G. Durgabai (Madras) and T.A. Ramalingam Chettiar warned against imposing Hindi aggressively on South India.",
        "Official vs National Distinction: The Language Committee designated Hindi (Devanagari script) as the 'official' rather than 'national' language.",
        "Gradual 15-Year Transition: Retained English for official purposes for 15 years and empowered states to select regional official languages.",
      ],
      fiveMarkConclusion: "Rather than coercion, consensus and phased bilingual accommodation preserved national integration.",
    },
  ]),
};
