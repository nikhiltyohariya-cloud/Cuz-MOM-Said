import type { Topic } from "../../types/history";
import { buildTopicsFromSpecs } from "./chapterFactory";

export const POL_SCI_REMAINING_TOPICS: Record<string, Topic[]> = {
  "ps-2": buildTopicsFromSpecs([
    {
      id: "ps2-t1-eu",
      number: 1,
      title: "European Union: Marshall Plan to Maastricht",
      subtitle: "From OEEC (1948) to Euro, 12 Stars Flag & Supranational Limits",
      timeframe: "1948–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps2-eu-origins",
          label: "Marshall Plan, OEEC (1948) & Maastricht (1992)",
          dateOrPeriod: "1948–1992",
          keywords: ["Marshall Plan", "OEEC (1948)", "EEC (1957)", "Maastricht Treaty (1992)"],
          primarySource: "Treaty of Maastricht (1992) & 12-star EU flag",
          examSummary:
            "Post-WWII US Marshall Plan aid spurred Europe's integration: OEEC (1948) → Council of Europe (1949) → EEC (1957) → European Union via the 1992 Maastricht Treaty, symbolized by a 12-star circle of perfection and unity.",
          hinglishHook: "EU Ladder: 1948 OEEC -> 1957 EEC -> 1992 Maastricht Treaty = EU! 12 gold stars = Unity & Perfection!",
          narrationTag: "Evolution of the EU",
          hinglishNarration:
            "WWII ke baad US Marshall Plan se Europe unite hua — 1948 OEEC, 1957 EEC aur 1992 Maastricht Treaty se European Union bana! Iske 12 gold stars unity dikhate hain.",
        },
        {
          id: "hs-ps2-eu-power",
          label: "Economic, Diplomatic & Military Clout",
          dateOrPeriod: "Global Pillar",
          keywords: ["World's Largest Trade Share", "Euro Currency", "France UNSC Seat", "2nd Largest Military"],
          primarySource: "EU Common Foreign Policy & WTO Trade Negotiations",
          examSummary:
            "The EU wields massive economic leverage via the Euro, holds huge WTO trade influence, commands the world's second-largest combined military spending, and includes France as a permanent UNSC nuclear member.",
          hinglishHook: "EU = Euro power + France UNSC seat + 2nd largest military spend — par Britain (Brexit 2020) bahar nikal gaya!",
          narrationTag: "EU as Power Centre",
          hinglishNarration:
            "EU duniya ka huge trade bloc hai! France ke paas UNSC veto aur nukes hain, aur EU ki combined military duniya ki second largest hai — though UK ne Brexit kar liya.",
        },
        {
          id: "hs-ps2-eu-limits",
          label: "Sovereignty Limits & Euro-Skepticism",
          dateOrPeriod: "Internal Constraints",
          keywords: ["Iraq Invasion Split (2003)", "Denmark & Sweden Rejected Euro", "Brexit (2016/2020)"],
          primarySource: "2003 Iraq War diplomatic split & Margaret Thatcher's UK opt-out",
          examSummary:
            "Member states retain independent foreign policies—seen when Britain backed the 2003 US Iraq invasion while France and Germany opposed it—and Euro-skeptics in Denmark, Sweden, and the UK (Brexit) resisted supranationalism.",
          hinglishHook: "EU Weakness: 2003 Iraq war par UK vs France-Germany split + Denmark/Sweden ne Euro reject kiya + Brexit!",
          narrationTag: "Limits of the EU",
          hinglishNarration:
            "EU ki apni limits hain — 2003 Iraq war par Britain US ke saath gaya par France-Germany against the! Denmark aur Sweden ne Euro adopt nahi kiya.",
        },
      ],
      keyTerms: [
        { term: "Maastricht Treaty (1992)", definition: "Founding treaty establishing the European Union with common currency and foreign/security pillars." },
        { term: "Schengen Agreement", definition: "Pact abolishing border passport controls across participating European countries." },
      ],
      importantDates: [
        { date: "1948 / 1957 / 1992", event: "OEEC formed (1948); EEC (1957); Maastricht establishes EU (1992)" },
      ],
      primarySources: ["Treaty of Maastricht (1992)", "EU Charter"],
      hinglishRecallHook: "1948 OEEC -> 1957 EEC -> 1992 Maastricht -> Euro + France UNSC vs Iraq Split/Brexit!",
      fiveMarkQuestion: "What makes the European Union a highly influential regional organisation, and what are its limitations?",
      fiveMarkIntro: "Born from post-WWII reconciliation, the European Union evolved from an economic union into a quasi-political superpower.",
      fiveMarkPoints: [
        "Institutional Evolution: Progressed from Marshall Plan/OEEC (1948) and EEC (1957) to the 1992 Maastricht Treaty.",
        "Economic Clout: Massive single market and Euro currency rivaling the US Dollar in global trade and WTO talks.",
        "Diplomatic Influence: France holds a permanent UN Security Council seat and nuclear capability.",
        "Military Weight: Combined EU armed forces rank second globally in defence expenditure.",
        "Limitations: Foreign policy splits (e.g., 2003 Iraq war), Euro-skeptic opt-outs (Denmark, Sweden), and Britain's Brexit exit.",
      ],
      fiveMarkConclusion: "The EU proves regional integration works best economically, even as national sovereignty persists.",
    },
    {
      id: "ps2-t2-asean",
      number: 2,
      title: "ASEAN & The 'ASEAN Way'",
      subtitle: "1967 Bangkok Declaration, Three Pillars & India's Look/Act East Policy",
      timeframe: "1967–Present",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps2-asean-1967",
          label: "Bangkok Declaration (1967) & ASEAN Way",
          dateOrPeriod: "8 August 1967",
          keywords: ["5 Founders (I-M-P-S-T)", "Bangkok Declaration", "ASEAN Way (Informal)", "10 Members"],
          primarySource: "1967 Bangkok Declaration & 10-stalk paddy emblem",
          examSummary:
            "Founded in 1967 by Indonesia, Malaysia, Philippines, Singapore, and Thailand (later expanding to 10), ASEAN rejects EU-style supranationalism in favour of the 'ASEAN Way'—informal, non-confrontationist consensus respecting national sovereignty.",
          hinglishHook: "1967 Bangkok (5 Founders: I-M-P-S-T) -> 10 Paddy Stalks -> 'ASEAN Way' = Informal, Non-Confrontationist, Sovereign!",
          narrationTag: "ASEAN & ASEAN Way",
          hinglishNarration:
            "1967 Bangkok Declaration se 5 countries ne ASEAN banaya jo ab 10 members hai! EU ke opposite, 'ASEAN Way' informal dialogue aur zero interference par chalta hai.",
        },
        {
          id: "hs-ps2-asean-pillars",
          label: "Three ASEAN Pillars (2003) & ARF",
          dateOrPeriod: "2003 & 1994",
          keywords: ["Security Community", "Economic Community", "Socio-Cultural Community", "ARF (1994)"],
          primarySource: "2003 Bali Concord II & ASEAN Regional Forum (1994)",
          examSummary:
            "In 2003 ASEAN established three pillars: Security Community, Economic Community (common market/FTAs), and Socio-Cultural Community—complemented by the 1994 ASEAN Regional Forum (ARF) coordinating Asia-Pacific security.",
          hinglishHook: "2003 ke 3 Pillars = S-E-S (Security, Economic, Socio-Cultural) + 1994 ARF for security!",
          narrationTag: "Three ASEAN Pillars",
          hinglishNarration:
            "2003 mein ASEAN ne teen pillars banaye: Security Community, Economic Community aur Socio-Cultural Community — aur 1994 mein ARF forum security dialogue ke liye start hua.",
        },
        {
          id: "hs-ps2-asean-india",
          label: "India's Look East / Act East & FTA",
          dateOrPeriod: "Post-1991 Diplomacy",
          keywords: ["Look East → Act East", "2009/2010 India–ASEAN FTA", "Singapore/Malaysia/Thailand", "Vision 2020"],
          primarySource: "India–ASEAN Free Trade Agreement (2010)",
          examSummary:
            "Initially neglecting ASEAN during the Cold War, India launched 'Look East' (1991) and 'Act East' (2014), signing FTAs with Singapore, Thailand, and ASEAN overall (goods FTA effective 2010).",
          hinglishHook: "India = Look East (1991) -> Act East (2014) + ASEAN FTA (2010)!",
          narrationTag: "India–ASEAN Ties",
          hinglishNarration:
            "1991 ke baad India ne 'Look East' aur ab 'Act East' policy ke through ASEAN ke saath strong trade aur Free Trade Agreement (2010) sign kiya hai!",
        },
      ],
      keyTerms: [
        { term: "ASEAN Way", definition: "Informal, non-confrontationist, and cooperative diplomatic interaction respecting state sovereignty." },
        { term: "ARF (1994)", definition: "ASEAN Regional Forum coordinating security and foreign policy across Asia-Pacific powers." },
      ],
      importantDates: [
        { date: "1967 / 1994 / 2003", event: "Bangkok Declaration (1967); ARF created (1994); Three ASEAN Pillars adopted (2003)" },
      ],
      primarySources: ["Bangkok Declaration (1967)", "ASEAN Vision 2020"],
      hinglishRecallHook: "1967 IMPST -> ASEAN Way -> 2003 3 Pillars (S-E-S) + 1994 ARF -> India Act East!",
      fiveMarkQuestion: "What is meant by the 'ASEAN Way', and describe the three pillars of the ASEAN Community.",
      fiveMarkIntro: "Established by five Southeast Asian nations in 1967, ASEAN grew into Asia's premier regional forum without sacrificing state sovereignty.",
      fiveMarkPoints: [
        "ASEAN Way: Emphasizes informal, cooperative, non-confrontationist consensus rather than EU-style supranational courts.",
        "ASEAN Security Community: Pledges peaceful dispute resolution and established ARF (1994) to manage regional security.",
        "ASEAN Economic Community: Builds a shared production base, single market, and FTAs with India, China, and the US.",
        "Socio-Cultural Community: Fosters regional identity, disaster relief, and educational exchanges.",
        "India's Act East Link: Signed a historic FTA in goods with ASEAN (2010) alongside bilateral pacts with Singapore and Thailand.",
      ],
      fiveMarkConclusion: "Through steady consensus, ASEAN became a neutral diplomatic bridge across the Indo-Pacific.",
    },
    {
      id: "ps2-t3-china-india",
      number: 3,
      title: "Rise of China, Japan & South Korea",
      subtitle: "Four Modernisations, Open Door (1978), SEZs & India–China Relations",
      timeframe: "1972–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps2-china-reforms",
          label: "Zhou Enlai (1973) & Deng's Open Door (1978)",
          dateOrPeriod: "1972–1992 CE",
          keywords: ["Four Modernisations", "Deng Xiaoping (1978)", "Open Door Policy", "SEZs & WTO (2001)"],
          primarySource: "1978 Deng Xiaoping Economic Reforms & 2001 WTO Accession",
          examSummary:
            "Ending Soviet-model stagnation, China normalized US ties (1972), announced 'Four Modernisations' (1973), and launched Deng Xiaoping's 'Open Door' policy (1978)—privatising agriculture (1982), industry (1998), and creating coastal SEZs rather than Soviet 'Shock Therapy'.",
          hinglishHook: "China = NO Shock Therapy! 1973 Four Modernisations + 1978 Deng Open Door -> 1982 Farms -> 1998 Industry -> 2001 WTO!",
          narrationTag: "China's Phased Rise",
          hinglishNarration:
            "Russia jaisi Shock Therapy ke opposite, China ne step-by-step Open Door policy (1978 Deng Xiaoping) apnayi — pehle agriculture, phir SEZs aur 2001 WTO entry se manufacturing powerhouse bana!",
        },
        {
          id: "hs-ps2-china-india",
          label: "India–China Relations: 1962 Clash to BRICS",
          dateOrPeriod: "1950s–Present",
          keywords: ["Hindi-Chini Bhai-Bhai", "1962 Border War", "Rajiv Gandhi (1988)", "Border vs Trade"],
          primarySource: "1954 Panchsheel & 1988 Rajiv Gandhi Beijing Visit",
          examSummary:
            "Early 'Hindi-Chini Bhai-Bhai' goodwill fractured over Tibet (1950/1959) and the 1962 border war. Ties thawed after Rajiv Gandhi's 1988 visit, expanding bilateral trade and WTO/climate alignment—though border tensions, CPEC, and trade deficits remain sharp.",
          hinglishHook: "1954 Panchsheel -> 1962 War -> 1988 Rajiv Gandhi thaw -> Trade boom vs Border/CPEC disputes!",
          narrationTag: "India–China Ties",
          hinglishNarration:
            "1962 border war ke baad freeze hue ties 1988 mein Rajiv Gandhi ki visit se improve hue! Aaj trade huge hai, par LAC border disputes aur CPEC major friction points hain.",
        },
        {
          id: "hs-ps2-japan-korea",
          label: "Japan & South Korea ('Miracle on Han River')",
          dateOrPeriod: "Post-WWII Asian Powers",
          keywords: ["Japan (G7, Art. 9 Pacifism)", "South Korea (Chaebols)", "OECD / Electronics", "Soft Power"],
          primarySource: "OECD economic milestones & Article 9 of Japan's Constitution",
          examSummary:
            "Resource-scarce Japan became the third-largest economy and sole Asian G7 member despite post-1945 Article 9 pacifism. South Korea transformed from war ruin ('Miracle on the Han River') via Chaebols (Samsung, LG, Hyundai) into a global tech and cultural powerhouse.",
          hinglishHook: "Japan = Only Asian G7 + Tech giant; South Korea = 'Miracle on Han River' (Chaebols: Samsung, Hyundai)!",
          narrationTag: "Japan & South Korea",
          hinglishNarration:
            "Asian powers mein Japan akela G7 member hai jo world-leading tech economy bana, aur South Korea 'Miracle on the Han River' ban kar Samsung aur Hyundai jaise global giants laya!",
        },
      ],
      keyTerms: [
        { term: "Open Door Policy (1978)", definition: "Deng Xiaoping's policy inviting foreign capital and technology into Special Economic Zones to modernize China." },
        { term: "Four Modernisations", definition: "1973 initiative by Premier Zhou Enlai targeting Agriculture, Industry, Science & Technology, and Military." },
      ],
      importantDates: [
        { date: "1973 / 1978 / 2001", event: "Four Modernisations (1973); Open Door (1978); China joins WTO (2001)" },
      ],
      primarySources: ["Deng Xiaoping's Reform Speeches", "OECD Economic Indicators"],
      hinglishRecallHook: "China = Stepwise Open Door (1978) vs Shock Therapy | India-China = 1962 vs 1988 | Japan G7 + Korea Han Miracle!",
      fiveMarkQuestion: "Explain how China transformed its economy after 1978 without following Soviet-style 'Shock Therapy'.",
      fiveMarkIntro: "Unlike Russia's sudden privatization collapse, China adopted a gradual, state-guided path to market prosperity.",
      fiveMarkPoints: [
        "1972–73 Diplomatic & Modernization Prep: Ended isolation with the US (1972) and announced Four Modernisations (1973).",
        "1978 Open Door Policy: Deng Xiaoping opened coastal Special Economic Zones (SEZs) to foreign investment and technology.",
        "Phased Privatisation: De-collectivised agriculture in 1982 (boosting rural incomes) long before privatising industry in 1998.",
        "Eliminating Trade Barriers Within SEZs: Allowed foreign firms access to cheap labour while protecting domestic state sectors.",
        "Global Integration (2001): Joined the WTO, becoming a leading destination for FDI despite rising inequality and environmental stress.",
      ],
      fiveMarkConclusion: "China's pragmatic gradualism turned it into a decisive challenger to US economic unipolarity.",
    },
  ]),

  "ps-3": buildTopicsFromSpecs([
    {
      id: "ps3-t1-pak-bangladesh",
      number: 1,
      title: "Pakistan Military Cycles & Birth of Bangladesh",
      subtitle: "Ayub–Yahya–Zia–Musharraf cycles vs 1971 Mujibur Rahman & Mukti Bahini",
      timeframe: "1947–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps3-pakistan",
          label: "Why Democracy Remained Unstable in Pakistan",
          dateOrPeriod: "1958–Present",
          keywords: ["Military-Clergy-Landlord Trio", "Kashmir Conflict Excuse", "Zulfikar Bhutto / Nawaz / Musharraf", "Lack of Intl Pressure"],
          primarySource: "Constitutional swings across 1958, 1977, and 1999 coups",
          examSummary:
            "Pakistan oscillated between military coups (Ayub Khan, Yahya Khan, Zia-ul-Haq, Pervez Musharraf) and fragile civilian rule due to entrenched military-clergy-landlord dominance, Kashmir tensions used by generals, and Western Cold War/War-on-Terror backing.",
          hinglishHook: "Pakistan instability 3 reasons: Military-Clergy-Landlord nexus + Kashmir bogey + US/Western backing during Cold War!",
          narrationTag: "Pakistan's Military Cycles",
          hinglishNarration:
            "Pakistan mein democracy stable kyun nahi rahi? Military, clergy aur landed aristocracy ke dominance, Kashmir border narrative aur US jaise Western countries ke Cold War support ki wajah se!",
        },
        {
          id: "hs-ps3-bangladesh",
          label: "1971 Liberation of Bangladesh (Six-Point Plan)",
          dateOrPeriod: "1970–Dec 1971",
          keywords: ["Sheikh Mujibur Rahman", "Awami League (1970 Sweep)", "Operation Searchlight", "1971 India–Pak War"],
          primarySource: "Awami League 1970 Election Mandate & 16 Dec 1971 Instrument of Surrender",
          examSummary:
            "West Pakistan imposed Urdu and denied East Pakistan fair representation. When Sheikh Mujibur Rahman's Awami League swept the 1970 elections, West Pakistan arrested him and unleashed army terror—triggering a 80-lakh refugee crisis, India-backed Mukti Bahini resistance, and Bangladesh's birth in Dec 1971.",
          hinglishHook: "1970 Mujib Awami League won ALL East Pak seats -> West Pak denied power -> Mukti Bahini + India -> 16 Dec 1971 Bangladesh born!",
          narrationTag: "Birth of Bangladesh",
          hinglishNarration:
            "1970 election mein Sheikh Mujibur Rahman ki Awami League ne East Pakistan mein sweep kiya, par West Pakistan ne power dene se mana karke army crackdown kiya — result hua 1971 war aur Bangladesh ki independence!",
        },
        {
          id: "hs-ps3-bangla-post75",
          label: "Post-1975 Bangladesh & Multi-Party Return",
          dateOrPeriod: "1975–1991 & Present",
          keywords: ["1975 Mujib Assassination", "Ziaur Rahman & Ershad", "1991 Parliamentary Democracy", "India Water/Transit Ties"],
          primarySource: "1991 Bangladeshi Constitutional Restoration & Ganga Water Treaty (1996)",
          examSummary:
            "After Mujib's 1975 assassination, military rulers Ziaur Rahman and H.M. Ershad dominated until pro-democracy protests restored parliamentary democracy in 1991. India–Bangladesh ties balance Ganga/Teesta water disputes with thriving connectivity and trade.",
          hinglishHook: "1975 Mujib killed -> Zia & Ershad military rule -> 1991 Student protests restored Multi-Party Democracy!",
          narrationTag: "Bangladesh Democracy",
          hinglishNarration:
            "1975 mein Mujib ki assassination ke baad Bangladesh mein military rule aaya, par 1991 ke mass movement ke baad multi-party parliamentary democracy wapas establish hui!",
        },
      ],
      keyTerms: [
        { term: "Mukti Bahini", definition: "Bangladeshi guerrilla liberation force backed by India during the 1971 independence war." },
        { term: "Six-Point Movement", definition: "Sheikh Mujibur Rahman's autonomy charter protesting West Pakistani political and linguistic domination." },
      ],
      importantDates: [
        { date: "1970 / Dec 1971", event: "Awami League election sweep (1970); Liberation of Bangladesh (16 Dec 1971)" },
        { date: "1991 CE", event: "Restoration of representative multi-party democracy in Bangladesh" },
      ],
      primarySources: ["1971 Surrender Accord", "1996 Ganga Water Sharing Treaty"],
      hinglishRecallHook: "Pak (M-C-L nexus) | 1970 Mujib Sweep -> Dec 1971 Mukti Bahini & Bangladesh | 1991 Democracy Restored!",
      fiveMarkQuestion: "Analyse the major factors that led to the creation of Bangladesh in 1971 and explain why democracy faced setbacks in Pakistan.",
      fiveMarkIntro: "South Asia's post-1947 politics showcases divergent struggles for representative rule across Pakistan and former East Pakistan.",
      fiveMarkPoints: [
        "Cultural & Economic Neglect in East Bengal: Resentment over West Pakistani imposition of Urdu and unequal political/economic representation.",
        "1970 Electoral Denial: West Pakistani elites refused to convene the assembly after Sheikh Mujibur Rahman's Awami League won a clear majority.",
        "1971 Crackdown & Indian Intervention: Pakistani military atrocities pushed ~80 lakh refugees into India, culminating in the Dec 1971 surrender.",
        "Pakistan's Military-Clergy-Landlord Dominance: Structural elite capture repeatedly overthrew elected governments (1958, 1977, 1999).",
        "External Support & Security State: Western strategic backing during the Cold War and Kashmir tensions strengthened the army over parliament.",
      ],
      fiveMarkConclusion: "While Bangladesh restored parliamentary elections in 1991, civilian supremacy in Pakistan remained contested.",
    },
    {
      id: "ps3-t2-nepal-srilanka",
      number: 2,
      title: "Nepal Monarchy to Republic & Sri Lanka Ethnic Conflict",
      subtitle: "2006 Jana Andolan II & Sinhala–Tamil LTTE War",
      timeframe: "1948–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps3-nepal",
          label: "Nepal: Monarchy, Maoists & 2008 Republic",
          dateOrPeriod: "1990–2008 CE",
          keywords: ["1990 Multi-Party", "2002 Gyanendra Dismissed Parliament", "SPA + Maoists (2006)", "2008 Abolished Monarchy"],
          primarySource: "2006 Seven Party Alliance (SPA)–Maoist Peace Accord & 2015 Constitution",
          examSummary:
            "After King Birendra accepted democracy (1990), Maoist insurgency and King Gyanendra's 2002 coup sparked a historic 2006 Seven Party Alliance (SPA)–Maoist movement forcing Gyanendra to restore parliament and abolish monarchy in 2008.",
          hinglishHook: "Nepal Path: 1990 Democracy -> 2002 King Coup -> 2006 SPA+Maoist protests -> 2008 Monarchy Abolished (Republic)!",
          narrationTag: "Nepal's Democratic Republic",
          hinglishNarration:
            "Nepal mein 2002 mein King Gyanendra ne democracy suspend ki, par 2006 mein Seven Party Alliance aur Maoists ke joint movement ne unhe jhuka diya aur 2008 mein Nepal Republic ban gaya!",
        },
        {
          id: "hs-ps3-srilanka",
          label: "Sri Lanka: Sinhala Majoritarianism & LTTE",
          dateOrPeriod: "1948–2009 CE",
          keywords: ["1956 Sinhala Only", "LTTE (Tamil Eelam)", "1987 IPKF Accord", "2009 End of Civil War"],
          primarySource: "1987 India–Sri Lanka Peace Accord & post-2009 economic indicators",
          examSummary:
            "Independent since 1948, Sri Lanka enjoyed high HDI yet suffered civil war after Sinhala-majoritarian policies neglected Tamils, birthing the militant LTTE fighting for Tamil Eelam. India sent IPKF (1987–89) before Sri Lanka militarily defeated LTTE in 2009.",
          hinglishHook: "Sri Lanka Paradox: High HDI + Democracy, par Sinhala bias -> LTTE Tamil Eelam war -> 1987 IPKF -> 2009 War Ended!",
          narrationTag: "Sri Lanka Ethnic Conflict",
          hinglishNarration:
            "Sri Lanka ne high human development ke bawajood Sinhala majoritarianism ki wajah se Tamil Tigers (LTTE) ke saath lamba civil war jhela — 1987 mein India ne IPKF bheja aur 2009 mein LTTE defeat hua.",
        },
        {
          id: "hs-ps3-maldives-bhutan",
          label: "Maldives Democracy & Bhutan Constitutional Monarchy",
          dateOrPeriod: "Regional Transitions",
          keywords: ["Maldives 1968 Republic", "Operation Cactus (1988)", "2005 Multi-Party", "Bhutan 2008 Monarchy"],
          primarySource: "2008 Bhutanese Constitution & 2005 Maldives Reforms",
          examSummary:
            "Maldives shifted from Sultanate to Republic (1968), foiled a 1988 mercenary coup with India's Operation Cactus, and adopted multi-party politics (2005). Bhutan peacefully transitioned into a constitutional monarchy in 2008.",
          hinglishHook: "Maldives = 1988 Operation Cactus + 2005 Multi-Party; Bhutan = 2008 Constitutional Monarchy!",
          narrationTag: "Maldives & Bhutan",
          hinglishNarration:
            "Maldives mein 1988 mein India ne Operation Cactus se coup roka aur 2005 mein multi-party system aaya; wahin Bhutan peacefully 2008 mein constitutional monarchy bana!",
        },
      ],
      keyTerms: [
        { term: "Seven Party Alliance (SPA)", definition: "Coalition of Nepalese democratic parties joining Maoists and civil society in 2006 to end royal absolutism." },
        { term: "IPKF (1987–89)", definition: "Indian Peace Keeping Force deployed under the 1987 Indo–Sri Lankan Accord." },
      ],
      importantDates: [
        { date: "2006 / 2008 CE", event: "Nepal pro-democracy uprising (2006); Monarchy abolished (2008)" },
        { date: "1987 / 2009 CE", event: "Indo-Sri Lanka Accord (1987); LTTE militarily defeated (May 2009)" },
      ],
      primarySources: ["2006 Nepal Comprehensive Peace Accord", "1987 Indo-Sri Lanka Accord"],
      hinglishRecallHook: "Nepal (2006 SPA+Maoist -> 2008 Republic) | Sri Lanka (Sinhala bias -> LTTE -> 1987 IPKF -> 2009 End)!",
      fiveMarkQuestion: "Explain the causes and consequences of the ethnic conflict in Sri Lanka.",
      fiveMarkIntro: "Despite maintaining continuous elections and high human development since 1948, Sri Lanka witnessed a devastating 26-year ethnic conflict.",
      fiveMarkPoints: [
        "Sinhala Majoritarianism: Post-1948 policies favoured the Sinhala majority in language, education, and jobs while sidelining Indian and Sri Lankan Tamils.",
        "Rise of Tamil Nationalism & LTTE: Neglect radicalized Tamil youth into forming the LTTE (1976 onwards), demanding a separate state 'Tamil Eelam'.",
        "India's Diplomatic & Military Role: India pressured Colombo for Tamil rights and signed the 1987 Accord deploying IPKF (withdrawn 1989).",
        "Humanitarian & Economic Toll: Triggered displacement, assassination of leaders (Rajiv Gandhi, 1991), and military escalation until LTTE's 2009 defeat.",
        "Resilient Growth: Remarkably, Sri Lanka still led South Asia in literacy, population control, and economic liberalization.",
      ],
      fiveMarkConclusion: "Lasting peace in Sri Lanka continues to hinge on genuine political devolution to Tamil minorities.",
    },
    {
      id: "ps3-t3-india-saarc",
      number: 3,
      title: "India–Pakistan, SAARC & SAFTA Cooperation",
      subtitle: "Indus Waters (1960), Tashkent/Shimla/Lahore & Why SAARC Stalled",
      timeframe: "1947–Present",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps3-indpak",
          label: "India–Pakistan Disputes & Treaties",
          dateOrPeriod: "1960–1999 CE",
          keywords: ["Kashmir & Sir Creek", "Indus Waters Treaty (1960)", "Shimla (1972) & Lahore (1999)", "1998 Nuclear Tests"],
          primarySource: "1960 Indus Waters Treaty & 1972 Shimla Agreement",
          examSummary:
            "Conflicts over Kashmir (1947–48, 1965, 1999 Kargil), Siachen, Sir Creek, and cross-border terrorism have strained India–Pakistan ties, yet treaties like the World Bank–brokered Indus Waters Treaty (1960), Tashkent (1966), and Shimla (1972) preserved structured dialogue.",
          hinglishHook: "Ind-Pak Treaties = 1960 Indus Waters (World Bank) -> 1966 Tashkent -> 1972 Shimla -> 1999 Lahore Bus/Kargil!",
          narrationTag: "India–Pakistan Relations",
          hinglishNarration:
            "Kashmir, Siachen aur terrorism ke tensions ke beech bhi 1960 ki Indus Waters Treaty aur 1972 ka Shimla Agreement bilateral dialogue ka base rahe hain.",
        },
        {
          id: "hs-ps3-saarc",
          label: "SAARC (1985) & SAFTA (2004/2006)",
          dateOrPeriod: "1985 & 2004–2006",
          keywords: ["SAARC (Dhaka 1985)", "8 Members (Kathmandu HQ)", "SAFTA Free Trade (2004/06)", "20% Tariff Cut"],
          primarySource: "1985 SAARC Charter & 2004 Islamabad SAFTA Agreement",
          examSummary:
            "Formed in Dhaka (1985, Kathmandu HQ, 8 members incl. Afghanistan), SAARC signed SAFTA (2004, effective Jan 2006) aiming to cut regional tariffs by 20%. However, India–Pakistan hostility and smaller neighbours' fears of Indian market dominance stalled deep integration.",
          hinglishHook: "SAARC = 1985 Dhaka (Kathmandu HQ); SAFTA signed 2004, effective 2006 — stalled due to Ind-Pak conflict & 'Big Brother' fear!",
          narrationTag: "SAARC & SAFTA Limits",
          hinglishNarration:
            "1985 mein regional cooperation ke liye SAARC bana aur 2006 mein SAFTA trade pact start hua — par India-Pakistan tension aur neighbours ke market fear ne SAARC ko slow kar diya!",
        },
        {
          id: "hs-ps3-neighbours",
          label: "India's Ties: Nepal, Bhutan & External Actors",
          dateOrPeriod: "Regional Diplomacy",
          keywords: ["Nepal Visa-Free Border", "Bhutan Hydro Cooperation", "US & China Influence", "BIMSTEC Shift"],
          primarySource: "1950 India–Nepal Treaty & Bilateral Hydropower Pacts",
          examSummary:
            "India maintains visa-free travel and trade with Nepal, close hydro-security partnership with Bhutan, and connectivity pacts with Bangladesh, while balancing rising Chinese infrastructure influence and US engagement across South Asia.",
          hinglishHook: "Nepal = Visa-free travel + Trade disputes; Bhutan = Cleanest Hydro ally; China & US shape South Asia!",
          narrationTag: "Neighbourhood Dynamics",
          hinglishNarration:
            "Nepal ke saath visa-free border aur Bhutan ke saath hydro partnership strong hai, jabki China aur US jaise external powers bhi South Asia mein active role play karte hain.",
        },
      ],
      keyTerms: [
        { term: "SAARC (1985)", definition: "South Asian Association for Regional Cooperation linking eight countries (HQ: Kathmandu)." },
        { term: "SAFTA", definition: "South Asian Free Trade Agreement signed in 2004 (effective 2006) to lower cross-border tariffs." },
      ],
      importantDates: [
        { date: "1960 / 1972", event: "Indus Waters Treaty (1960); Shimla Agreement (1972)" },
        { date: "1985 / 2004–2006", event: "SAARC founded (1985); SAFTA signed (2004) and enforced (Jan 2006)" },
      ],
      primarySources: ["SAARC Charter (1985)", "SAFTA Treaty (2004)"],
      hinglishRecallHook: "Ind-Pak (1960 Indus, 1972 Shimla) + SAARC (1985) + SAFTA (2004/06) + Nepal/Bhutan/China dynamics!",
      fiveMarkQuestion: "Why has SAARC achieved limited success compared to ASEAN, and what challenges mark India's relations with its neighbours?",
      fiveMarkIntro: "Launched in 1985 to promote peace and prosperity across South Asia, SAARC has struggled to realize economic integration.",
      fiveMarkPoints: [
        "India–Pakistan Hostility: Political disputes over Kashmir, terrorism, and wars repeatedly paralyze SAARC summits.",
        "Asymmetry & Fear of Dominance: Smaller neighbours worry SAFTA allows Indian goods to flood their domestic markets.",
        "Consensus Bottlenecks: Requiring unanimous agreement blocks connectivity projects across borders.",
        "Bilateral Friction Points: River water sharing (Bangladesh), border/Maoist sensitivities (Nepal), and ethnic issues (Sri Lanka).",
        "External Interference: Growing Chinese strategic investments and US presence complicate regional trust.",
      ],
      fiveMarkConclusion: "Overcoming mutual suspicion and reviving sub-regional forums remain vital for South Asian prosperity.",
    },
  ]),

  "ps-4": buildTopicsFromSpecs([
    {
      id: "ps4-t1-un-structure",
      number: 1,
      title: "United Nations Evolution & Principal Organs",
      subtitle: "San Francisco (1945), General Assembly, Security Council Veto & Agencies",
      timeframe: "1945–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps4-founding",
          label: "League Failure to UN Charter (1945)",
          dateOrPeriod: "24 October 1945",
          keywords: ["Atlantic Charter (1941)", "Yalta (Feb 1945)", "51 Founders (India 30 Oct)", "Prevent War & Aid"],
          primarySource: "UN Charter signed in San Francisco (June 1945, enforced 24 Oct)",
          examSummary:
            "Replacing the failed League of Nations, 51 founding states (including India on 30 Oct 1945) signed the UN Charter to prevent global war, safeguard human rights, and promote social-economic progress. Dag Hammarskjöld noted the UN was built 'not to take humanity to heaven, but to save it from hell'.",
          hinglishHook: "24 Oct 1945 UN Day (51 Founders, India joined 30 Oct)! Hammarskjold quote: 'Save humanity from hell!'",
          narrationTag: "Founding of the UN",
          hinglishNarration:
            "League of Nations ke fail hone ke baad 24 October 1945 ko 51 founding nations ne UN banaya — India 30 October 1945 ko join hua! UN war rokne aur human development badhane ka global forum hai.",
        },
        {
          id: "hs-ps4-organs",
          label: "General Assembly vs Security Council (Veto)",
          dateOrPeriod: "UN Architecture",
          keywords: ["General Assembly (193, 1 Vote)", "UNSC (5 Perm + 10 Non-Perm)", "P5 Veto Power", "ICJ & ECOSOC"],
          primarySource: "UN Charter Chapters IV–XV (GA, UNSC, ECOSOC, ICJ, Secretariat)",
          examSummary:
            "The General Assembly gives all 193 members one equal vote for recommendations, while the 15-member UNSC holds binding military/sanction powers—dominated by 5 permanent veto-wielding members (US, Russia, UK, France, China) plus 10 two-year elected non-permanent members.",
          hinglishHook: "GA = 193 Equal Votes (Recommendations); UNSC = 5 P5 Veto (US, Russia, UK, France, China) + 10 Non-Perm (Binding)!",
          narrationTag: "Principal UN Organs",
          hinglishNarration:
            "General Assembly mein saare 193 nations ko ek vote milta hai, par real binding power 15-member Security Council ke paas hai jahan P5 countries ke paas Veto power hai!",
        },
        {
          id: "hs-ps4-agencies",
          label: "Specialised Agencies: WHO, UNESCO, UNICEF, IMF",
          dateOrPeriod: "Global Governance Network",
          keywords: ["WHO & UNICEF", "UNESCO & UNDP", "IMF & World Bank", "WTO (1995)"],
          primarySource: "UN System & Bretton Woods Agencies",
          examSummary:
            "Beyond peacekeeping, specialized agencies tackle global challenges: WHO (health), UNICEF (children), UNESCO (education/heritage), UNDP (development), IMF/World Bank (finance), and WTO (1995 successor to GATT managing trade rules).",
          hinglishHook: "UN Family = WHO (Health), UNICEF (Kids), UNESCO (Culture), IMF/WB (Finance), WTO (1995 Trade)!",
          narrationTag: "UN Specialised Agencies",
          hinglishNarration:
            "UN sirf war nahi rokta — WHO health, UNICEF children, UNESCO heritage aur IMF, World Bank, WTO global finance aur trade rules manage karte hain!",
        },
      ],
      keyTerms: [
        { term: "Veto Power", definition: "Negative vote by any of the 5 permanent UNSC members (P5) that automatically blocks a substantive resolution." },
        { term: "WTO (1995)", definition: "World Trade Organisation, successor to GATT setting global trade rules (164+ members)." },
      ],
      importantDates: [
        { date: "24 / 30 Oct 1945", event: "UN formally established (24 Oct); India joins UN (30 Oct 1945)" },
        { date: "1995", event: "WTO succeeds GATT as global trade body" },
      ],
      primarySources: ["Charter of the United Nations (1945)"],
      hinglishRecallHook: "24 Oct 1945 (51 Nations) | GA (193) vs UNSC (5 P5 Veto + 10) | WHO/UNICEF/UNESCO/IMF/WTO!",
      fiveMarkQuestion: "Describe the principal organs of the United Nations and explain the significance of the Security Council's Veto Power.",
      fiveMarkIntro: "Established on 24 October 1945, the United Nations coordinates international peace, law, and humanitarian cooperation.",
      fiveMarkPoints: [
        "General Assembly: Deliberative body of 193 member states where each country holds one equal vote (two-thirds majority on key matters).",
        "Security Council (UNSC): Primary organ maintaining international peace with binding resolutions; comprises 5 permanent and 10 elected non-permanent members.",
        "The Veto Mechanism: Any single negative vote by the P5 (US, Russia, UK, France, China) blocks decisions—reflecting 1945 power realities.",
        "ECOSOC & Secretariat: Economic and Social Council (54 rotating states) coordinates welfare, while the Secretary-General (currently António Guterres) administers operations.",
        "International Court of Justice (ICJ): 15-judge court at The Hague adjudicating legal disputes between states.",
      ],
      fiveMarkConclusion: "Balancing sovereign equality in the Assembly with P5 veto pragmatism kept major powers inside the UN.",
    },
    {
      id: "ps4-t2-un-reforms-india",
      number: 2,
      title: "UNSC Reforms & India's Claim for Permanent Seat",
      subtitle: "1992 GA Resolution, Kofi Annan 1997 Inquiry & India's Criteria Match",
      timeframe: "1992–Present",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps4-reforms-1992",
          label: "1992 GA Resolution & Proposed Criteria",
          dateOrPeriod: "1992 & 1997 Onwards",
          keywords: ["1992 Three Complaints", "1997 Kofi Annan Inquiry", "Economic & Military Power", "Population & Democracy"],
          primarySource: "1992 UN General Assembly Resolution & 1997 Reform Proposals",
          examSummary:
            "A 1992 GA resolution charged that the UNSC no longer reflects 21st-century realities, over-represents the West, and lacks equitable geography. Proposed criteria for new permanent members include major economic/military power, big UN budget share, large population, democracy/human rights respect, and cultural diversity.",
          hinglishHook: "1992 GA complaints: Outdated 1945 power + Western bias + No Asia/Africa representation! Criteria = Econ/Military/Pop/Democracy!",
          narrationTag: "Need for UNSC Reform",
          hinglishNarration:
            "1992 ke General Assembly resolution ne kaha ki UNSC abhi bhi 1945 ki reality dikhata hai! New permanent seat ke liye major economy, military, huge population aur democracy jaise criteria suggest kiye gaye.",
        },
        {
          id: "hs-ps4-india-claim",
          label: "Why India Deserves a Permanent UNSC Seat",
          dateOrPeriod: "India's Case",
          keywords: ["1/5th World Population", "World's Largest Democracy", "Top Peacekeeping Contributor", "Growing Economy & Budget"],
          primarySource: "India's G4 Coalition (Brazil, Germany, India, Japan) Case",
          examSummary:
            "India fulfills every proposed criterion: world's most populous country (~1/5th humanity), largest stable democracy, fast-growing major economy, reliable financial contributor, and one of the top contributors to UN Peacekeeping operations—though rivals cite Indo-Pak tensions and nuclear NPT reluctance.",
          hinglishHook: "India = #1 Population + Largest Democracy + Top UN Peacekeeper + Fast Economy — bas P5 veto/NPT & Pak objections hurdle hain!",
          narrationTag: "India's Permanent Seat Bid",
          hinglishNarration:
            "India har criteria par fit baithta hai — sabse badi population, largest democracy, rising economy aur UN Peacekeeping ka top troop contributor! Bas P5 consensus aur rival objections hurdle hain.",
        },
        {
          id: "hs-ps4-2005-steps",
          label: "2005 UN 60th Anniversary Steps",
          dateOrPeriod: "September 2005",
          keywords: ["Peacebuilding Commission", "Responsibility to Protect (R2P)", "Human Rights Council (2006)", "MDGs/SDGs"],
          primarySource: "2005 UN World Summit Outcome Document",
          examSummary:
            "Marking 60 years in 2005, leaders created the Peacebuilding Commission, endorsed the 'Responsibility to Protect' against mass atrocities, established the Human Rights Council (2006), condemned terrorism, and pushed MDGs/SDGs—yet failed to expand the UNSC.",
          hinglishHook: "2005 Summit reforms: Peacebuilding Commission + Human Rights Council (2006) + R2P + Anti-Terror — par UNSC expansion abhi bhi pending!",
          narrationTag: "2005 Institutional Upgrades",
          hinglishNarration:
            "2005 mein UN ke 60 saal poore hone par Peacebuilding Commission, Human Rights Council aur 'Responsibility to Protect' banaye gaye, par P5 ne UNSC seats abhi tak expand nahi kin.",
        },
      ],
      keyTerms: [
        { term: "UN Peacekeeping", definition: "Multinational blue-helmet missions deployed with host consent to stabilize ceasefires; India is a leading contributor." },
        { term: "G4 Nations", definition: "India, Brazil, Germany, and Japan—coalition supporting one another's bids for permanent UNSC seats." },
      ],
      importantDates: [
        { date: "1992 / 1997 / 2005", event: "GA reform resolution (1992); Kofi Annan inquiry (1997); 60th Anniversary Summit (2005)" },
      ],
      primarySources: ["1992 UNGA Resolution", "2005 UN World Summit Outcome"],
      hinglishRecallHook: "1992 Complaints -> Criteria -> India's Case (Pop, Democracy, Peacekeeping, Economy) + 2005 Peacebuilding/HRC!",
      fiveMarkQuestion: "Examine India's case for a permanent seat in the UN Security Council and the hurdles it faces.",
      fiveMarkIntro: "India strongly advocates reforming the 1945 UNSC structure to reflect contemporary Asian, African, and Latin American realities.",
      fiveMarkPoints: [
        "Demographic Weight: Represents nearly one-fifth of humanity as the world's most populous nation.",
        "Democratic Credentials: Stands as the world's largest functioning democracy respecting diversity and human rights.",
        "UN Peacekeeping Leadership: Consistently among the highest contributors of troops and police to UN missions worldwide.",
        "Economic & Fiscal Rise: Rapidly growing major economy making regular financial contributions to the UN budget.",
        "Hurdles & Objections: Reluctance of P5 to dilute veto power, India–Pakistan tensions, nuclear status outside NPT, and competing G4/African bids.",
      ],
      fiveMarkConclusion: "Reforming the UNSC to include India would restore the Council's democratic legitimacy and global representation.",
    },
    {
      id: "ps4-t3-un-unipolar",
      number: 3,
      title: "The UN in a Unipolar World & Global Agencies",
      subtitle: "Can the UN balance US dominance, and why is it still indispensable?",
      timeframe: "1991–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps4-us-dominance",
          label: "US Influence Inside the UN",
          dateOrPeriod: "Post-1991 Unipolar Era",
          keywords: ["Largest Financial Donor", "UN HQ in New York", "US Veto Shield", "2003 Iraq Bypass"],
          primarySource: "UN Budget Contributions & 2003 Iraq War Crisis",
          examSummary:
            "With the USSR gone, the UN cannot forcibly restrain the US: the US is the top UN donor, hosts UN HQ on US soil (visa control), wields veto power, and bypassed UNSC refusal during the 2003 Iraq invasion.",
          hinglishHook: "UN vs USA: Top donor + New York HQ + Veto + US military power — so UN cannot directly stop US (e.g., 2003 Iraq War)!",
          narrationTag: "US Influence in the UN",
          hinglishNarration:
            "Cold War ke baad US unipolar power tha — UN ka largest financial donor hone, New York mein HQ hone aur Veto power ke kaaran UN US ko akela nahi rok sakta!",
        },
        {
          id: "hs-ps4-indispensable",
          label: "Why the UN Still Matters for 193 States",
          dateOrPeriod: "Collective Bargaining Space",
          keywords: ["Talk Shop Better Than War", "193-Nation Dialogue", "Climate & Pandemics", "Aid & Peacekeeping"],
          primarySource: "Shashi Tharoor / Churchill adage ('Jaw-jaw is better than war-war')",
          examSummary:
            "Even if imperfect, the UN remains indispensable: it gives 193 countries a rare platform to criticize, negotiate, and constrain even superpowers, while coordinating global climate accords, pandemic vaccines, refugees, and development aid no single nation can manage.",
          hinglishHook: "Still needed! 'Jaw-jaw better than war-war' — 193 countries ko dialogue table + climate/pandemic/refugee aid deta hai!",
          narrationTag: "Why the UN Is Vital",
          hinglishNarration:
            "Phir bhi UN zaroori hai! Jahan 193 desh milkar US ko bhi debate kar sakein, aur climate change, pandemics aur poverty jaise global challenges milkar solve kar sakein!",
        },
        {
          id: "hs-ps4-hr-ngo",
          label: "Amnesty, Human Rights Watch & IAEA",
          dateOrPeriod: "Transnational Watchdogs",
          keywords: ["IAEA (Nuclear Inspections)", "Amnesty International", "Human Rights Watch", "IMF Weighted Votes"],
          primarySource: "IAEA Statute & Amnesty / HRW Reports",
          examSummary:
            "Unlike the General Assembly's one-country-one-vote, the IMF allocates votes by financial quotas (G7 holds ~41%, US ~16.5% veto). Meanwhile, IAEA inspects peaceful nuclear energy, and NGOs like Amnesty International and Human Rights Watch monitor human rights globally.",
          hinglishHook: "IMF = Weighted Money Votes (US ~16.5% veto); IAEA = Nuclear Watchdog; Amnesty & HRW = Human Rights NGOs!",
          narrationTag: "IMF, IAEA & Human Rights NGOs",
          hinglishNarration:
            "UN ke bahar IMF mein rich countries ke paas weighted voting power hai, IAEA nuclear safety check karta hai, aur Amnesty International aur Human Rights Watch global abuses expose karte hain!",
        },
      ],
      keyTerms: [
        { term: "IAEA", definition: "International Atomic Energy Agency (est. 1957) promoting peaceful nuclear energy and preventing military diversion." },
        { term: "IMF Voting Quotas", definition: "Weighted voting in the International Monetary Fund where top economies like the US hold effective veto power." },
      ],
      importantDates: [
        { date: "1957 / 2003", event: "IAEA established (1957); US bypasses UNSC over Iraq (2003)" },
      ],
      primarySources: ["IMF Quota Schedules", "Amnesty International Charters"],
      hinglishRecallHook: "UN can't stop US alone (Donor/HQ/Veto) YET essential ('Jaw-jaw > War-war') + IMF Quotas + IAEA/Amnesty/HRW!",
      fiveMarkQuestion: "Can the United Nations serve as an effective balance against US power? Evaluate why the UN remains indispensable.",
      fiveMarkIntro: "Since 1991, debate has centred on whether the UN can constrain unilateral superpower actions or merely legitimize them.",
      fiveMarkPoints: [
        "Limitations Against US Power: The US is the largest financial contributor, hosts UN Headquarters in New York, and possesses UNSC veto power.",
        "2003 Iraq Precedent: When the UNSC refused authorisation, the US and allies bypassed the Council without facing UN sanctions.",
        "Essential Forum for Debate: The UN brings 193 nations together—allowing smaller states to jointly critique and shape superpower diplomacy.",
        "Global Problem-Solving: Tackles transnational issues like climate change, pandemics, nuclear proliferation (IAEA), and refugee relief.",
        "Legitimacy & Peacekeeping: Blue-helmet missions and specialized agencies reduce armed conflict where unilateral force fails.",
      ],
      fiveMarkConclusion: "Without the UN, an interdependent world would face far worse diplomatic anarchy.",
    },
  ]),

  "ps-5": buildTopicsFromSpecs([
    {
      id: "ps5-t1-traditional-security",
      number: 1,
      title: "Traditional Security: Deterrence & Disarmament",
      subtitle: "External military threats, Balance of Power, Alliances & Arms Control",
      timeframe: "Cold War–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps5-core",
          label: "Traditional Notion: External & Internal Threats",
          dateOrPeriod: "State-Centric Security",
          keywords: ["Freedom From Threats", "Sovereignty & Territory", "4 Military Choices", "Deterrence vs Defence"],
          primarySource: "Realist Security Doctrine & Post-Colonial Internal Conflict Studies",
          examSummary:
            "Traditional security centres on the state protecting sovereignty, territory, and citizens against external military attack—using deterrence (preventing war), defence (limiting/ending war), balance of power, and alliances—plus internal security for newly decolonized nations facing separatism.",
          hinglishHook: "Traditional Security = State borders & army! 4 External tools: Deterrence, Defence, Balance of Power, Alliances!",
          narrationTag: "Traditional Security",
          hinglishNarration:
            "Traditional security ka focus country ke borders aur sovereignty ko military attack se bachana hai — deterrence, defence, balance of power aur alliances iske chaar main tools hain!",
        },
        {
          id: "hs-ps5-coop",
          label: "Cooperative Security: Disarmament & Arms Control",
          dateOrPeriod: "1968–1997 Treaties",
          keywords: ["BWC (1972) & CWC (1992)", "ABM (1972) & START", "NPT (1968)", "CBMs (Confidence Building)"],
          primarySource: "1968 NPT, 1972 BWC, 1992 CWC & Confidence Building Measures",
          examSummary:
            "Traditional cooperative security accepts just-cause wars (self-defence/genocide) and curbs escalation via Disarmament (banning whole weapon classes: 1972 BWC, 1992 CWC), Arms Control (ABM, SALT, START, 1968 NPT), and Confidence Building Measures (sharing military info).",
          hinglishHook: "3 Cooperative Tools: Disarmament (BWC 1972, CWC 1992) + Arms Control (NPT 1968, START) + CBMs (Military transparency)!",
          narrationTag: "Disarmament & CBMs",
          hinglishNarration:
            "War limit karne ke liye traditional cooperative steps hain: Disarmament (1972 Biological aur 1992 Chemical Weapons bans), Arms Control (NPT/START) aur Confidence Building Measures!",
        },
        {
          id: "hs-ps5-new-states",
          label: "Why Newly Independent States Faced Internal Threats",
          dateOrPeriod: "Post-1945 Decolonisation",
          keywords: ["Colonial Borders", "Separatist Movements", "Neighbourhood Wars", "External vs Internal"],
          primarySource: "Asia–Africa Post-Colonial Security Surveys",
          examSummary:
            "Unlike Europe after WWII, newly independent Asian and African states faced both hostile neighbours (creating artificial borders) and fierce internal separatist civil wars—which accounted for ~95% of armed conflicts since 1945!",
          hinglishHook: "New Asian/African states = Double trouble! Neighbour border disputes + Internal separatist civil wars (95% conflicts post-1945)!",
          narrationTag: "Post-Colonial Insecurity",
          hinglishNarration:
            "Europe ke opposite, newly independent Asia aur Africa ke countries ko external neighbours ke saath-saath internal separatist civil wars ka bhi bada खतरा jhelna pada!",
        },
      ],
      keyTerms: [
        { term: "Deterrence vs Defence", definition: "Deterrence seeks to prevent attack by raising unbearable costs; Defence actively fights back to deny or end war." },
        { term: "Confidence Building Measures (CBMs)", definition: "Regular exchange of military plans and troop movement data between rivals to prevent accidental war." },
      ],
      importantDates: [
        { date: "1968 / 1972 / 1992", event: "NPT (1968); Biological Weapons & ABM Treaties (1972); Chemical Weapons Convention (1992)" },
      ],
      primarySources: ["NPT (1968)", "BWC (1972)", "CWC (1992)"],
      hinglishRecallHook: "Traditional = 4 Tools (Deter, Defend, Balance, Alliance) + Disarmament (BWC/CWC) + Arms Control (NPT) + CBMs!",
      fiveMarkQuestion: "Distinguish between Traditional External and Internal Security, and explain the instruments of Traditional Cooperative Security.",
      fiveMarkIntro: "Traditional security views military violence as the primary threat to a state's core values of sovereignty and territorial integrity.",
      fiveMarkPoints: [
        "External Security Components: Deterrence, defence, maintaining a favourable balance of power, and building formal military alliances.",
        "Internal Security Priority: Newly independent Asian and African nations faced internal separatist insurgencies alongside hostile neighbours.",
        "Disarmament Treaties: Eliminating entire categories of mass-destruction weapons (1972 Biological Weapons and 1992 Chemical Weapons Conventions).",
        "Arms Control Regimes: Regulating acquisition/deployment via ABM (1972), SALT II, START, and NPT (1968).",
        "Confidence Building Measures (CBMs): Sharing military exercises and troop locations between rivals to prevent miscalculation.",
      ],
      fiveMarkConclusion: "Even within realist power politics, transparency and treaties remain essential to avert catastrophic wars.",
    },
    {
      id: "ps5-t2-nontraditional",
      number: 2,
      title: "Non-Traditional Security: Human & Global Threats",
      subtitle: "Human Security, Terrorism, Migration, Epidemics & Poverty",
      timeframe: "1990s–Present",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps5-human",
          label: "Human Security & Global Security Shift",
          dateOrPeriod: "1990s Conceptual Shift",
          keywords: ["Protect People (Not Just States)", "Freedom From Want & Fear", "Global Climate & Pandemics"],
          primarySource: "1994 UNDP Human Development Report on Human Security",
          examSummary:
            "Non-traditional security broadens the referent from the 'state' to 'individuals/all humanity': Human Security protects people from hunger, disease, and state tyranny ('freedom from fear and want'), while Global Security tackles climate warming, ozone depletion, and pandemics.",
          hinglishHook: "Traditional = Protect State; Non-Traditional = Human Security (People: Freedom from Fear & Want) + Global Security (Climate/Pandemics)!",
          narrationTag: "Human & Global Security",
          hinglishNarration:
            "Non-traditional security kehti hai sirf borders nahi, insaan ko bhookh, disease aur oppression se bachana bhi security hai — yaani 'Freedom from Fear & Want'!",
        },
        {
          id: "hs-ps5-new-threats",
          label: "Terrorism, Human Rights & Global Poverty",
          dateOrPeriod: "Transnational Threats",
          keywords: ["Political Terrorism (9/11)", "3 Sets of Human Rights", "Global North–South Poverty Gap"],
          primarySource: "UN Human Rights Covenants & Post-9/11 Counter-Terrorism Studies",
          examSummary:
            "New threats include terrorism (deliberately targeting civilians to coerce governments), violations of political/economic/indigenous human rights, and extreme poverty pushing high population growth in the Global South.",
          hinglishHook: "New Threats: Terrorism (Civilians targeted), 3 Human Rights sets, aur Global South poverty!",
          narrationTag: "New Security Threats",
          hinglishNarration:
            "Aaj ke new non-traditional threats mein terrorism, human rights violations aur rising global poverty shamil hain jo bina military war ke millions of lives ko khatam kar rahe hain!",
        },
        {
          id: "hs-ps5-migration-health",
          label: "Migrants vs Refugees & Health Epidemics",
          dateOrPeriod: "Transboundary Crises",
          keywords: ["Migrants (Voluntary) vs Refugees (Forced)", "IDPs (Kashmiri Pandits)", "HIV/AIDS, Bird Flu, COVID"],
          primarySource: "UNHCR Refugee Convention & WHO Pandemic Responses",
          examSummary:
            "While migrants leave voluntarily for jobs, refugees flee war/persecution and states normally accept them (unlike Internally Displaced Persons/IDPs within national borders). Epidemics like HIV-AIDS, Ebola, and COVID-19 prove diseases cross borders instantly, demanding global cooperation.",
          hinglishHook: "Migrant (Job/Choice) vs Refugee (War/Fleeing border) vs IDP (Inside same country) + Epidemics need global cooperation!",
          narrationTag: "Migration & Epidemics",
          hinglishNarration:
            "Migrants better life ke liye voluntary jaate hain, par Refugees war/persecution se bhaag kar border cross karte hain — aur COVID ya Bird Flu jaisi epidemics bina visa border paar karti hain!",
        },
      ],
      keyTerms: [
        { term: "Human Security", definition: "Protection of people from violent and non-violent threats—disease, hunger, natural disasters, and political repression." },
        { term: "IDPs vs Refugees", definition: "Refugees cross international borders fleeing danger; Internally Displaced Persons (IDPs) flee within their own nation." },
      ],
      importantDates: [
        { date: "1994 / 2001", event: "UNDP defines Human Security (1994); 9/11 highlights global terrorism (2001)" },
      ],
      primarySources: ["UNDP 1994 Report", "UNHCR Conventions"],
      hinglishRecallHook: "Human Security (Fear & Want) | Global Threats: Terror + HR + Poverty + Refugees vs IDPs + Epidemics!",
      fiveMarkQuestion: "Explain the non-traditional concept of security and identify four major new threats facing humanity.",
      fiveMarkIntro: "Since the 1990s, security studies expanded beyond armies and borders to protect human lives and planetary survival.",
      fiveMarkPoints: [
        "Human Security Focus: Shifts protection from the state alone to individuals—combining 'freedom from fear' (violence) and 'freedom from want' (hunger/disease).",
        "Global Terrorism: Political violence deliberately targeting civilians (exemplified by 9/11) to coerce states.",
        "Global Poverty & Inequality: Steep demographic growth in impoverished regions breeds instability and forced displacement.",
        "Migration & Refugees: Armed conflict and persecution generate millions of refugees and Internally Displaced Persons (IDPs).",
        "Health Epidemics: Diseases like HIV-AIDS, SARS, bird flu, and COVID-19 spread rapidly across borders, proving unilateral defence fails.",
      ],
      fiveMarkConclusion: "Because these threats ignore borders, global cooperative action—not military force—is essential.",
    },
    {
      id: "ps5-t3-india-strategy",
      number: 3,
      title: "India's Four-Pronged Security Strategy",
      subtitle: "Military deterrence, International norms, Internal unity & Economic upliftment",
      timeframe: "1947–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps5-ind-mil",
          label: "1. Military Strength & Nuclear Deterrence",
          dateOrPeriod: "1974 & 1998 Tests",
          keywords: ["1962 / 1965 / 1971 / 1999 Wars", "1974 Pokhran I", "1998 Pokhran II", "No First Use"],
          primarySource: "India's 1998 Nuclear Doctrine Statements",
          examSummary:
            "Pillar 1 strengthens conventional military capability to deter armed wars with Pakistan and China, culminating in India's 1974 and 1998 nuclear tests justified by regional nuclear threats alongside a 'No First Use' commitment.",
          hinglishHook: "Strategy 1: Strong Military + 1974 & 1998 Pokhran Nuclear Deterrence (with No First Use)!",
          narrationTag: "Pillar 1: Military Defence",
          hinglishNarration:
            "India ki security strategy ka pehla pillar hai strong military capability — 1962 se Kargil tak ke anubhav aur 1974-1998 ke Pokhran nuclear tests isi ka hissa hain.",
        },
        {
          id: "hs-ps5-ind-intl",
          label: "2. International Norms & 3. Internal Democracy",
          dateOrPeriod: "UN, NAM & Constitutional Integration",
          keywords: ["NAM & Asian Solidarity", "Kyoto Protocol (1997)", "UN Peacekeeping", "Democratic Accommodation"],
          primarySource: "India's Kyoto Accession (2002) & Northeast/Punjab Accords",
          examSummary:
            "Pillar 2 champions international laws, disarmament, NAM, UN Peacekeeping, and the Kyoto Protocol. Pillar 3 addresses internal separatism (Nagaland, Mizoram, Punjab, Kashmir) through democratic elections, federalism, and constitutional accommodations rather than perpetual military suppression.",
          hinglishHook: "Strategy 2 = International Norms (UN, Kyoto, NIEO); Strategy 3 = Internal Unity via Democracy & Power-sharing!",
          narrationTag: "Pillars 2 & 3: Norms & Democracy",
          hinglishNarration:
            "Doosra pillar hai international institutions aur climate treaties (Kyoto Protocol) ko strong karna; aur teesra pillar hai Nagaland, Mizoram aur Punjab jaise internal challenges ko democracy se solve karna!",
        },
        {
          id: "hs-ps5-ind-econ",
          label: "4. Economic Development & Poverty Eradication",
          dateOrPeriod: "Human Security Goal",
          keywords: ["Poverty Reduction", "Education & Health", "Human Security Link", "Equitable Growth"],
          primarySource: "Constitutional Directive Principles & Development Reports",
          examSummary:
            "Pillar 4 treats economic development and reducing stark poverty and inequality as vital security safeguards—since democratic legitimacy and social stability depend directly on citizens' livelihoods and well-being.",
          hinglishHook: "Strategy 4: Economic Growth & Poverty Elimination — kyunki democracy aur human security tabhi safe rahegi!",
          narrationTag: "Pillar 4: Economic Security",
          hinglishNarration:
            "Chautha pillar sabse fundamental hai — poverty aur inequality kam karke economic development karna, taaki har citizen ko real human security aur dignity mile!",
        },
      ],
      keyTerms: [
        { term: "Credible Minimum Deterrence", definition: "India's nuclear doctrine emphasizing defensive restraint, No First Use, and regional deterrence." },
      ],
      importantDates: [
        { date: "1974 / 1998", event: "India conducts Pokhran I (1974) and Pokhran II (1998) nuclear tests" },
      ],
      primarySources: ["Indian Nuclear Doctrine", "Kyoto Protocol Accession Records"],
      hinglishRecallHook: "India's 4 Security Pillars = M-I-D-E: Military (1974/98), International Norms, Democratic Unity, Economic Upliftment!",
      fiveMarkQuestion: "Explain the four broad components of India's security strategy.",
      fiveMarkIntro: "Facing simultaneous external borders and internal socio-economic challenges, India forged a balanced four-pillar security strategy.",
      fiveMarkPoints: [
        "Strengthening Military Capabilities: Modernized armed forces after conflicts with neighbours and conducted nuclear tests (1974, 1998) for deterrence.",
        "Strengthening International Norms: Backed Asian solidarity, NAM, universal non-discriminatory disarmament, UN peacekeeping, and the Kyoto Protocol.",
        "Democratic Accommodation Internally: Preserved national unity against insurgencies (Nagaland, Mizoram, Punjab, Kashmir) via democratic elections and dialogue.",
        "Economic Development & Human Security: Focused on poverty eradication and reducing inequality to reinforce domestic stability.",
        "Integrated Approach: Blended realist deterrence with multilateralism and democratic inclusion.",
      ],
      fiveMarkConclusion: "India's framework recognizes that true national security rests equally on defence readiness and citizen welfare.",
    },
  ]),

  "ps-6": buildTopicsFromSpecs([
    {
      id: "ps6-t1-global-commons",
      number: 1,
      title: "Global Commons, Earth Summit & CBDR",
      subtitle: "Rio 1992 Agenda 21, Outer Space/Antarctica & North–South Equity",
      timeframe: "1959–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps6-rio",
          label: "1992 Rio Earth Summit & Sustainable Growth",
          dateOrPeriod: "June 1992 (Rio de Janeiro)",
          keywords: ["Limits to Growth (1972)", "Brundtland (1987)", "Rio 1992 (170 States)", "Agenda 21"],
          primarySource: "1992 Rio Declaration & Agenda 21 Framework",
          examSummary:
            "Sparked by 'Limits to Growth' (1972) and the Brundtland Report ('Our Common Future', 1987), the 1992 Rio Earth Summit united 170 states, revealing a stark divide: the rich North prioritized ozone/warming, while the developing South insisted on poverty eradication alongside Agenda 21.",
          hinglishHook: "1972 Limits to Growth -> 1987 Brundtland -> 1992 Rio Earth Summit (170 States) -> Agenda 21 + North vs South priorities!",
          narrationTag: "Rio Earth Summit (1992)",
          hinglishNarration:
            "1992 mein Brazil ke Rio Earth Summit ne environment ko world politics ke centre mein la diya! Par yahan Global North aur South ke beech alag priorities clear dikhin.",
        },
        {
          id: "hs-ps6-commons",
          label: "The Global Commons (Res Communis)",
          dateOrPeriod: "Four Shared Domains",
          keywords: ["Atmosphere", "Antarctica (1959 Treaty)", "Ocean Floor", "Outer Space (1967 Treaty)"],
          primarySource: "1959 Antarctic Treaty, 1967 Outer Space Treaty & 1987 Montreal Protocol",
          examSummary:
            "Global Commons lie outside any sovereign state's jurisdiction: Earth's atmosphere, Antarctica, ocean floor, and outer space—governed by treaties (1959 Antarctic, 1987 Montreal ozone pact) yet threatened by North–South technological inequality.",
          hinglishHook: "4 Global Commons (Kisi country ki property nahi): Atmosphere, Antarctica (1959), Ocean Floor, Outer Space (1967)!",
          narrationTag: "Protection of Global Commons",
          hinglishNarration:
            "Global Commons woh areas hain jo kisi ek desh ke nahi — Atmosphere, Antarctica, Ocean Floor aur Outer Space! Inke liye 1959 Antarctic Treaty aur 1987 Montreal Protocol jaise treaties bani hain.",
        },
        {
          id: "hs-ps6-cbdr",
          label: "Common but Differentiated Responsibilities (CBDR)",
          dateOrPeriod: "Kyoto Protocol (1997)",
          keywords: ["Historical Emissions", "Kyoto Protocol (1997)", "India/China Exempted", "India Joined 2002"],
          primarySource: "UNFCCC (1992) & Kyoto Protocol (1997)",
          examSummary:
            "Because developed nations caused most historical greenhouse emissions while developing nations still need industrialization to fight poverty, CBDR mandates everyone protect Earth yet puts binding emission cuts on developed states—exempting India and China under the 1997 Kyoto Protocol (India ratified Aug 2002).",
          hinglishHook: "CBDR = 'Saath bachaayein, par zimmedari alag!' Developed countries ne zyada pollute kiya, isliye 1997 Kyoto Protocol ne India-China ko binding cuts se exempt rakha!",
          narrationTag: "CBDR & Kyoto Protocol",
          hinglishNarration:
            "Global South ne historic justice maanga! 'Common but Differentiated Responsibilities' (CBDR) kehta hai ki rich countries ne centuries tak pollute kiya, isliye 1997 Kyoto Protocol ne India aur China ko exemption diya.",
        },
      ],
      keyTerms: [
        { term: "Global Commons", definition: "Planetary domains beyond sovereign jurisdiction (Atmosphere, Antarctica, Ocean Floor, Outer Space)." },
        { term: "CBDR", definition: "Common but Differentiated Responsibilities—principle recognizing developed nations bear greater responsibility for climate action." },
      ],
      importantDates: [
        { date: "1987 / 1992 / 1997", event: "Brundtland & Montreal (1987); Rio Earth Summit (1992); Kyoto Protocol (1997)" },
      ],
      primarySources: ["Agenda 21 (1992)", "UNFCCC & Kyoto Protocol (1997)"],
      hinglishRecallHook: "Rio 1992 (Agenda 21) + 4 Global Commons (A-A-O-O) + CBDR & Kyoto 1997 (India 2002)!",
      fiveMarkQuestion: "What is meant by 'Common but Differentiated Responsibilities' (CBDR), and how was it incorporated in the 1992 Rio Summit and 1997 Kyoto Protocol?",
      fiveMarkIntro: "Climate negotiations hinge on balancing shared ecological urgency with historic equity between industrialized and developing nations.",
      fiveMarkPoints: [
        "Definition of CBDR: All states share the common obligation to protect Earth, yet responsibilities differ based on past pollution and economic capacity.",
        "Global North Responsibility: Developed nations caused the bulk of cumulative historical greenhouse gas emissions through early industrialization.",
        "Global South Priorities: Developing countries still face acute poverty and much lower per-capita emissions, requiring room for basic development.",
        "1992 Rio & UNFCCC Recognition: Formally acknowledged historic emissions and pledged technology/financial transfers from North to South.",
        "1997 Kyoto Protocol Enforcement: Imposed legally binding emission-cut targets solely on industrialized states while exempting India and China.",
      ],
      fiveMarkConclusion: "CBDR remains the cornerstone of environmental justice in international climate diplomacy.",
    },
    {
      id: "ps6-t2-india-stand",
      number: 2,
      title: "India's Environmental Stand & Sacred Groves",
      subtitle: "Paris 2015, Auto Fuel Policy, Energy Act 2001 & Chipko/Narmada Movements",
      timeframe: "1970s–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps6-india-stance",
          label: "India's Climate Initiatives & Paris Agreement",
          dateOrPeriod: "2001–2016 CE",
          keywords: ["Low Per-Capita Emissions", "Auto Fuel Policy", "Energy Conservation Act (2001)", "Paris Agreement (2016)"],
          primarySource: "India's 2016 Paris Agreement Ratification & National Biodiesel Policy",
          examSummary:
            "India ratified Kyoto (2002) and Paris (2 Oct 2016) while highlighting its tiny per-capita emissions (~1/10th developed averages). Domestically, India enforces cleaner Auto Fuel Policy, the 2001 Energy Conservation Act, 2003 Electricity Act renewables push, and the International Solar Alliance.",
          hinglishHook: "India = Tiny per-capita emission + 2001 Energy Act + 2002 Kyoto + 2 Oct 2016 Paris + Clean Fuel & Solar push!",
          narrationTag: "India's Climate Action",
          hinglishNarration:
            "India ka per-capita emission global average se bahut kam hai! Phir bhi India ne 2001 Energy Conservation Act, clean Auto Fuel Policy aur 2 Oct 2016 ko Paris Agreement ratify karke leadership dikhayi.",
        },
        {
          id: "hs-ps6-sacred",
          label: "Common Property & Sacred Groves",
          dateOrPeriod: "Indigenous Stewardship",
          keywords: ["Common Property Resources", "Sacred Groves (Devarai / Kavu)", "Community Management"],
          primarySource: "South Indian & Western Ghats Sacred Grove Studies",
          examSummary:
            "Common property resources belong to a local community balancing rights and duties. Sacred Groves—forest patches protected traditionally in deities' names (e.g., Devarai, Kavu, Orans)—preserve biodiversity alongside community forest care.",
          hinglishHook: "Sacred Groves = Mandir/Deity ke naam par local communities dwara protected traditional forest patches!",
          narrationTag: "Sacred Groves",
          hinglishNarration:
            "Common property resources community ki shared responsibility hote hain — India ke Sacred Groves (jaise Devarai ya Kavu) biodiversity bachane ka best traditional example hain!",
        },
        {
          id: "hs-ps6-movements",
          label: "Environmental Movements & Indigenous Peoples",
          dateOrPeriod: "Forests, Dams & Mining",
          keywords: ["Chipko Movement", "Narmada Bachao Andolan", "Anti-Mining (Western Mining)", "UN Indigenous Forum"],
          primarySource: "Narmada Bachao protests & 1975 World Council of Indigenous Peoples",
          examSummary:
            "Southern environmental movements fight commercial logging, mega-dams (Narmada Bachao Andolan), and toxic mining (Philippines/Odisha) to defend livelihoods—linking closely with ~30 crore Indigenous Peoples seeking ancestral land rights ('jal, jangal, jameen').",
          hinglishHook: "South Movements = Livelihood & Land! Forest (Chipko), Mega-Dams (Narmada), Mining & Indigenous Rights!",
          narrationTag: "Grassroots Movements",
          hinglishNarration:
            "Global South mein Chipko aur Narmada Bachao jaise movements directly forest, rivers aur adivasi communities ki zameen aur livelihood bachane ki fight ladte hain!",
        },
      ],
      keyTerms: [
        { term: "Sacred Groves", definition: "Parcels of forest traditionally preserved by rural/tribal communities in honour of local deities." },
        { term: "Indigenous Peoples", definition: "Original descendants inhabiting lands before colonial arrival (~2 crore Adivasis in India)." },
      ],
      importantDates: [
        { date: "Aug 2002 / Oct 2016", event: "India signs/ratifies Kyoto Protocol (2002) and Paris Climate Agreement (2 Oct 2016)" },
      ],
      primarySources: ["Paris Agreement (2015/16)", "World Council of Indigenous Peoples (1975)"],
      hinglishRecallHook: "India (2001 Energy Act, 2016 Paris) | Sacred Groves (Community) | Movements (Forest, Dams, Mining, Indigenous)!",
      fiveMarkQuestion: "Outline India's official position on global environmental debates and explain the nature of environmental movements in the Global South.",
      fiveMarkIntro: "India champions historic equity in climate negotiations while supporting domestic clean energy transition.",
      fiveMarkPoints: [
        "Equity & CBDR Stance: India stresses that developed nations bear prime responsibility for historic emissions and should fund green tech transfer.",
        "Low Per-Capita Footprint: Points out India's per-capita emissions remain vastly below industrialized averages as development continues.",
        "Domestic Clean Steps: Enacted the Energy Conservation Act (2001), cleaner Auto Fuel Policy, renewable incentives, and ratified Paris (2016).",
        "Livelihood-Centred Movements: Unlike northern wilderness conservation, Global South movements (Chipko, Narmada Bachao) defend people's homes and water.",
        "Anti-Mining & Indigenous Struggles: Communities globally resist destructive mining and mega-dams threatening ancestral forests.",
      ],
      fiveMarkConclusion: "True sustainability pairs international climate justice with grassroots community rights.",
    },
    {
      id: "ps6-t3-resource-geopolitics",
      number: 3,
      title: "Resource Geopolitics: Oil, Water Wars & Minerals",
      subtitle: "West Asia petroleum reserves, water conflicts & strategic minerals",
      timeframe: "20th–21st Century",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps6-oil",
          label: "Petroleum Geopolitics & Gulf Dominance",
          dateOrPeriod: "20th–21st Century",
          keywords: ["West Asia (64% Known Oil)", "Saudi Arabia & Iraq", "Cold War Supply Security", "2003 Iraq Invasion"],
          primarySource: "Global Petroleum Reserve Charts & Gulf Conflict Studies",
          examSummary:
            "Industrial prosperity depends on steady oil: West Asia holds ~64% of global reserves (led by Saudi Arabia and Iraq). Controlling sea-lanes, deploying overseas troops, and installing friendly regimes drove Cold War coups and later Gulf wars.",
          hinglishHook: "Resource Geopolitics = 'Who gets what, when, where, how?' West Asia has ~64% oil (Saudi #1, Iraq #2) -> Drives global wars!",
          narrationTag: "Oil Geopolitics",
          hinglishNarration:
            "Global geopolitics oil ke around ghoomti hai! West Asia ke paas duniya ka 64% oil hai — isliye superpowers wahan pipelines, sea routes aur regimes par control rakhne ki fight ladti hain.",
        },
        {
          id: "hs-ps6-water",
          label: "Freshwater Scarcity & 'Water Wars'",
          dateOrPeriod: "Transboundary Rivers",
          keywords: ["Water Wars", "Jordan–Yarmuk (Israel/Jordan/Syria)", "Euphrates (Turkey–Syria–Iraq)", "Upstream vs Downstream"],
          primarySource: "Transboundary River Basin Dispute Analyses",
          examSummary:
            "Rising freshwater scarcity threatens armed 'water wars' between upstream and downstream nations—seen over the Jordan and Yarmuk rivers (Israel, Jordan, Syria) and dams along the Euphrates (Turkey, Syria, Iraq).",
          hinglishHook: "Future 'Water Wars': Jordan-Yarmuk (Middle East) & Euphrates (Turkey-Syria-Iraq) — Upstream dams vs Downstream survival!",
          narrationTag: "Water Conflicts",
          hinglishNarration:
            "Clean water ki kami se experts 'Water Wars' ki warning dete hain — Middle East mein Jordan aur Euphrates rivers par upstream-downstream countries mein tension rehti hai!",
        },
        {
          id: "hs-ps6-timber",
          label: "Timber, Sea Lanes & Strategic Minerals",
          dateOrPeriod: "Colonial to Modern Resource Control",
          keywords: ["Western Naval Timber", "Critical Minerals", "Pipeline Corridors", "Resource Security"],
          primarySource: "Maritime History & Resource Security Compendium",
          examSummary:
            "From colonial powers seizing Indian/Southeast Asian teakwood for European navies to modern competition over rare earths, uranium, and gas pipelines, resource security shapes alliances and trade corridors.",
          hinglishHook: "Naval timber se lekar aaj ke rare-earth minerals aur pipelines tak — resource security global power define karti hai!",
          narrationTag: "Strategic Resources",
          hinglishNarration:
            "Colonial times mein warships ke liye timber se lekar aaj ke lithium, rare-earth minerals aur gas pipelines tak, resources hamesha superpower politics drive karte hain.",
        },
      ],
      keyTerms: [
        { term: "Resource Geopolitics", definition: "Competition among states over 'who gets what, when, where, and how' regarding oil, water, timber, and minerals." },
        { term: "Water Wars", definition: "Potential violent conflicts between co-riparian states over shared freshwater scarcity and upstream dams." },
      ],
      importantDates: [
        { date: "1991 / 2003", event: "Gulf War and 2003 Iraq invasion highlighting West Asian oil geopolitics" },
      ],
      primarySources: ["Global Oil Reserve Assessments", "Middle East River Basin Treaties"],
      hinglishRecallHook: "Resource Geopolitics = 64% Gulf Oil (Saudi/Iraq) + Water Wars (Jordan/Euphrates) + Strategic Minerals!",
      fiveMarkQuestion: "Why are oil and freshwater central to modern resource geopolitics? Illustrate with examples.",
      fiveMarkIntro: "Resource geopolitics shapes wars, alliances, and diplomacy by deciding who controls critical raw materials.",
      fiveMarkPoints: [
        "Naval & Colonial Precedent: European empires historically secured foreign timber and minerals to expand naval fleets.",
        "West Asian Oil Dominance: Holding ~64% of global reserves (with Saudi Arabia and Iraq at the core), petroleum fuels modern military and economic power.",
        "Supply Chain Interventions: Major powers protect sea-lanes, install friendly governments, and compete for pipeline routes.",
        "Freshwater Scarcity: Unequal regional water distribution turns shared rivers into geopolitical flashpoints.",
        "'Water Wars' Flashpoints: Bitter upstream–downstream disputes erupt over the Jordan/Yarmuk (Israel, Syria, Jordan) and Euphrates (Turkey, Syria, Iraq).",
      ],
      fiveMarkConclusion: "Equitable resource treaties and clean energy diversification are vital to prevent future resource wars.",
    },
  ]),

  "ps-7": buildTopicsFromSpecs([
    {
      id: "ps7-t1-causes-concept",
      number: 1,
      title: "Concept & Causes of Globalisation",
      subtitle: "4-Dimensional Flows, Technology, Telegraph to Internet & Containerisation",
      timeframe: "1990s–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps7-flows",
          label: "Multi-Dimensional Flows (Not Just Economic)",
          dateOrPeriod: "Core Concept",
          keywords: ["Ideas Flow", "Capital Flow", "Commodities Flow", "People Flow"],
          primarySource: "NCERT Contemporary World Politics Ch. 7",
          examSummary:
            "Globalisation is fundamentally about 'flows' creating worldwide interconnectedness across four spheres—ideas, capital, commodities, and people—operating unevenly across political, economic, and cultural dimensions.",
          hinglishHook: "Globalisation = 4 Flows Trick (I-C-C-P): Ideas, Capital, Commodities, People moving worldwide!",
          narrationTag: "Concept of Globalisation",
          hinglishNarration:
            "Globalisation sirf economy nahi, ek multi-dimensional concept hai! Ismein char major flows aate hain — Ideas, Capital, Commodities aur People across borders.",
        },
        {
          id: "hs-ps7-tech",
          label: "Role of Technology & Instant Interconnectivity",
          dateOrPeriod: "Key Driver",
          keywords: ["Telegraph & Telephone", "Microchip & Internet", "Container Shipping", "Bird Flu / Tsunami Echo"],
          primarySource: "Global Communications & Transport History",
          examSummary:
            "Technology isn't the sole cause, yet breakthroughs from the telegraph and printing to microchips, internet, and container ships crushed distance—ensuring events like economic crashes or pandemics reverberate worldwide instantly.",
          hinglishHook: "Technology = Turbo booster! Telegraph -> Microchip -> Internet -> 2004 Tsunami/COVID instant global impact!",
          narrationTag: "Drivers of Globalisation",
          hinglishNarration:
            "Technology globalisation ka biggest catalyst hai! Telegraph aur printing se lekar aaj ke internet aur microchips tak, duniya ke ek kone ka event seconds mein poore globe ko impact karta hai.",
        },
        {
          id: "hs-ps7-historical",
          label: "Is Globalisation Totally New?",
          dateOrPeriod: "Historical Perspective",
          keywords: ["Silk Route Echoes", "Colonial Raw Exports", "Scale & Speed Today", "Uneven Impact"],
          primarySource: "Comparative World Trade Histories",
          examSummary:
            "Trade and migration existed for centuries (Silk Route, colonial empires), yet contemporary globalisation stands out for its unprecedented sheer scale, real-time digital speed, and uneven winners/losers.",
          hinglishHook: "Not totally new, par aaj ki Globalisation ki Scale aur Speed unprecedented hai — par impact UNEVEN hai!",
          narrationTag: "Scale, Speed & Unevenness",
          hinglishNarration:
            "Trade aur migration centuries se ho raha hai, par modern globalisation apni speed, digital connectivity aur scale mein unique hai — halanki iska fayda sabko barabar nahi milta!",
        },
      ],
      keyTerms: [
        { term: "Globalisation", definition: "Worldwide interconnectedness driven by cross-border flows of ideas, capital, commodities, and people." },
        { term: "Worldwide Interconnectedness", definition: "Ongoing condition where local policies, markets, and crises immediately echo globally." },
      ],
      importantDates: [
        { date: "1991 CE", event: "India launches New Economic Policy (LPG reforms) embracing globalisation" },
      ],
      primarySources: ["UNDP Globalisation Studies"],
      hinglishRecallHook: "4 Flows = I-C-C-P (Ideas, Capital, Commodities, People) | Tech Catalyst (Telegraph -> Microchip -> Internet)!",
      fiveMarkQuestion: "Explain the concept of globalisation and analyse the role of technology as its prime driver.",
      fiveMarkIntro: "Globalisation denotes rising worldwide interconnectedness across political, economic, and cultural domains.",
      fiveMarkPoints: [
        "Four Core Flows: Continuous movement of ideas, capital, commodities, and people seeking better livelihoods across borders.",
        "Multi-Dimensional Impact: Simultaneously reshapes state sovereignty, global markets, and everyday culture.",
        "Historical Roots vs Modern Scale: Cross-border trade is ancient, yet present integration is unmatched in speed and density.",
        "Technological Revolution: Inventions from the telegraph and telephone to microchips, satellites, and the internet abolished geographical distance.",
        "Shared Consciousness: Global disasters, pandemics, or financial crises now compel transnational awareness.",
      ],
      fiveMarkConclusion: "Technology accelerated the vehicle of globalisation, while state policies decided how far borders opened.",
    },
    {
      id: "ps7-t2-consequences",
      number: 2,
      title: "Political, Economic & Cultural Consequences",
      subtitle: "Welfare State vs Minimalist State, Safety Nets & McDonaldisation vs Heterogenisation",
      timeframe: "1990s–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps7-political",
          label: "Political: Erosion vs Enhanced State Capacity",
          dateOrPeriod: "Three State Debates",
          keywords: ["Minimalist State", "MNC Influence", "Primacy of State Preserved", "Digital Surveillance Power"],
          primarySource: "Comparative State Autonomy Studies",
          examSummary:
            "Does globalisation weaken the state? Critics note welfare states shrink into 'minimalist states' guided by MNCs; supporters argue territorial sovereignty stays intact and biometric/digital technology actually boosts state reach and governance!",
          hinglishHook: "Political 3 Views: (1) Minimalist State (Welfare drops); (2) Sovereign State still supreme; (3) Tech makes State STRONGER!",
          narrationTag: "Political Consequences",
          hinglishNarration:
            "Kya globalisation se State weak hoti hai? Welfare state thodi shrink zaroor hui hai ('Minimalist State'), par sovereignty intact hai aur digital tech se state ki power aur badhi bhi hai!",
        },
        {
          id: "hs-ps7-economic",
          label: "Economic: Trade Openness vs Social Safety Nets",
          dateOrPeriod: "IMF/WTO Market Impact",
          keywords: ["MNC Capital & Jobs", "Visa Restrictions (Asymmetry)", "Loss of State Welfare", "Social Safety Nets"],
          primarySource: "IMF/WTO Trade & Inequality Reports",
          examSummary:
            "Lowering tariffs and inviting MNCs creates jobs and consumer choice, yet rich states restrict labour visas while pushing capital mobility—leading critics to demand 'social safety nets' to protect small farmers and workers from market shocks.",
          hinglishHook: "Economic Flaw: Capital/Goods freely move, par rich countries ne VISA tight kar diye! Vulnerable poor need 'Social Safety Nets'!",
          narrationTag: "Economic Consequences",
          hinglishNarration:
            "Economic globalisation se new jobs aur MNCs aaye, par rich countries ne goods aur capital ke liye borders khole aur logon ke liye visa barriers rakhe! Poor ko bachane ke liye 'Social Safety Nets' zaroori hain.",
        },
        {
          id: "hs-ps7-cultural",
          label: "Cultural: Homogenisation vs Heterogenisation",
          dateOrPeriod: "Blue Jeans & Masala Burgers",
          keywords: ["McDonaldisation", "Soft Power (US Culture)", "Cultural Heterogenisation", "Khadi-Kurta + Jeans Fusion"],
          primarySource: "Cultural Globalisation Case Studies",
          examSummary:
            "Critics fear Western 'cultural homogenisation' (McDonaldisation, Hollywood, blue jeans) erases local traditions. Yet 'cultural heterogenisation' shows cultures also blend—creating Masala Dosa burgers and wearing blue jeans paired with khadi kurtas!",
          hinglishHook: "Cultural Debate: Homogenisation (McDonaldisation/Westernisation) vs Heterogenisation (Blue Jeans + Khadi Kurta fusion)!",
          narrationTag: "Cultural Consequences",
          hinglishNarration:
            "Log darte hain ki Hollywood aur burgers se 'Cultural Homogenisation' hoga, par ulta 'Cultural Heterogenisation' bhi dikhta hai — jaise Blue Jeans ke upar Khadi Kurta aur Masala Burgers!",
        },
      ],
      keyTerms: [
        { term: "Social Safety Nets", definition: "Welfare subsidies and protections shielding poor workers from sharp losses caused by open market competition." },
        { term: "Cultural Homogenisation / Heterogenisation", definition: "Uniform Westernisation ('McDonaldisation') vs creative local blending that enriches cultural diversity." },
      ],
      importantDates: [
        { date: "1991–Present", event: "Expansion of MNCs, digital trade, and global cultural hybridity" },
      ],
      primarySources: ["Globalisation & Culture Essays"],
      hinglishRecallHook: "Political (Minimalist vs Strong Tech) | Economic (Capital free, Visa tight + Safety Nets) | Cultural (Homo vs Hetero)!",
      fiveMarkQuestion: "Critically examine the political, economic, and cultural consequences of globalisation.",
      fiveMarkIntro: "Globalisation produces complex, contradictory effects across state power, market equity, and cultural identity.",
      fiveMarkPoints: [
        "Political — Minimalist vs Capable State: Welfare state functions shrink under MNC pressure, yet digital/biometric tools boost state monitoring and law enforcement.",
        "Economic — Growth vs Asymmetry: Free capital and trade spur consumer choice and outsourcing, while strict visa barriers block free labour movement.",
        "Need for Safety Nets: Critics warn deregulation harms local artisans and farmers unless cushioned by state welfare nets.",
        "Cultural Homogenisation: Fear that US soft power (fast food, blue jeans, media) flattens diverse heritage into uniform 'McDonaldisation'.",
        "Cultural Heterogenisation: Cultures simultaneously absorb external forms creatively (e.g., masala burgers, jeans with khadi kurtas), generating greater variety.",
      ],
      fiveMarkConclusion: "Globalisation is neither purely good nor purely destructive—its outcomes depend on domestic policy and cultural confidence.",
    },
    {
      id: "ps7-t3-india-resistance",
      number: 3,
      title: "India's 1991 Reforms & Global Resistance",
      subtitle: "Protectionism to LPG, World Social Forum (WSF) & Right vs Left Critics",
      timeframe: "1991–Present",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps7-india-1991",
          label: "India: Protectionism to 1991 LPG Reforms",
          dateOrPeriod: "Pre-1991 → 1991 CE",
          keywords: ["Pre-1991 Self-Reliance", "1991 Financial Crisis", "Tariff Cuts & FDI", "IT & Service Boom"],
          primarySource: "1991 Union Budget & New Economic Policy",
          examSummary:
            "After relying on post-independence state protectionism (leading to sluggish growth and sluggish public sectors), India's 1991 Balance of Payments crisis prompted deregulation of tariffs, trade, and FDI—propelling IT, telecom, and consumer growth.",
          hinglishHook: "Pre-1991 = Protectionism (Slow growth); 1991 Crisis -> Deregulation (Tariffs cut + FDI) -> IT & Service growth!",
          narrationTag: "India's 1991 Shift",
          hinglishNarration:
            "1991 se pehle India ne protectionism apnaya par public services slow reh gayin. 1991 crisis ke baad India ne trade aur foreign investment khola, par real test abhi bhi equal benefits pahunchana hai!",
        },
        {
          id: "hs-ps7-wsf",
          label: "World Social Forum (WSF) & Seattle (1999)",
          dateOrPeriod: "1999–2004 Protests",
          keywords: ["1999 WTO Seattle Protest", "World Social Forum (WSF)", "2001 Porto Alegre", "2004 Mumbai / 2007 Nairobi"],
          primarySource: "WSF Charter of Principles ('Another World Is Possible')",
          examSummary:
            "Global resistance united in 1999 Seattle WTO protests against unfair trade rules and formed the World Social Forum (WSF)—first held in Porto Alegre (2001), 4th in Mumbai (2004), and 7th in Nairobi (2007)—bringing together activists, unions, feminists, and environmentalists.",
          hinglishHook: "Resistance Hub = World Social Forum (WSF)! 2001 Porto Alegre -> 2004 Mumbai -> 2007 Nairobi ('Another World is Possible')!",
          narrationTag: "Global Resistance & WSF",
          hinglishNarration:
            "1999 WTO Seattle protests ke baad World Social Forum (WSF) bana — 2001 Porto Alegre aur 2004 Mumbai mein human rights activists, farmers aur youth ne neoliberal globalisation ke against voice uthayi!",
        },
        {
          id: "hs-ps7-indian-critics",
          label: "Indian Resistance: Left vs Right Critics",
          dateOrPeriod: "Domestic Debates",
          keywords: ["Left Critics (Farmers/Patents)", "Trade Unions (BKS/Swadeshi)", "Right Critics (Cultural Erosion)", "Valentine's / TV Resistance"],
          primarySource: "Indian Trade Union & Swadeshi Jagran Manch Manifestos",
          examSummary:
            "In India, Left parties and the Indian Social Forum oppose neoliberal cuts hurting peasants and MNC neem/turmeric patenting, whereas the political Right protests cultural erosion—foreign TV channels, Valentine's Day, and Western dress.",
          hinglishHook: "India mein double protest: Left = Economic inequality & Patents; Right = Cultural loss (TV channels, Valentine's, dress)!",
          narrationTag: "Left vs Right Resistance",
          hinglishNarration:
            "India mein Left aur Right dono ne globalisation ko critique kiya — Left ne farmers aur MNC patents par attack kiya, toh Right ne Western TV aur cultural loss ka virodh kiya!",
        },
      ],
      keyTerms: [
        { term: "World Social Forum (WSF)", definition: "Global coalition opposing neoliberal globalisation (first met Porto Alegre 2001; Mumbai 2004)." },
        { term: "Neoliberal Globalisation", definition: "Market-led globalisation prioritizing deregulation and privatisation over state welfare." },
      ],
      importantDates: [
        { date: "1991 / 1999", event: "India's economic deregulation (1991); Anti-WTO Seattle protests (1999)" },
        { date: "2001 / 2004", event: "First WSF in Porto Alegre (2001); 4th WSF hosted in Mumbai (2004)" },
      ],
      primarySources: ["1991 Indian Economic Policy", "WSF Mumbai 2004 Declarations"],
      hinglishRecallHook: "1991 Deregulation -> 1999 Seattle -> WSF (2001 Porto Alegre, 2004 Mumbai) -> India Left (Econ) vs Right (Culture)!",
      fiveMarkQuestion: "Explain how globalisation has been resisted globally and within India by different ideological groups.",
      fiveMarkIntro: "Rather than passive acceptance, market-driven globalisation has provoked organized counter-movements across both global and Indian arenas.",
      fiveMarkPoints: [
        "1999 WTO Seattle Protests: Highlighted global public anger over unfair trade practices biased toward rich nations.",
        "World Social Forum (WSF): Broad coalition of human rights, environmental, labour, and youth activists (Porto Alegre 2001, Mumbai 2004).",
        "Indian Left Opposition: Trade unions and peasant wings oppose privatisation, loss of state welfare, and MNC patenting of neem/turmeric.",
        "Indian Right Opposition: Cultural groups resist perceived Westernisation via foreign television, consumer lifestyles, and Valentine's Day.",
        "Core Critique: Critics oppose not global exchange itself, but 'neoliberal' globalisation widening inequality.",
      ],
      fiveMarkConclusion: "Global resistance campaigns push for fairer trade rules, environmental safeguards, and cultural autonomy.",
    },
  ]),

  "ps-9": buildTopicsFromSpecs([
    {
      id: "ps9-t1-ec-1952",
      number: 1,
      title: "Setting Up ECI & First Three General Elections",
      subtitle: "Sukumar Sen (1950), Universal Adult Franchise Gamble & Congress Sweep",
      timeframe: "1950–1962 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps9-eci",
          label: "Sukumar Sen & 'The Biggest Gamble in History'",
          dateOrPeriod: "Jan 1950 – Feb 1952",
          keywords: ["Sukumar Sen (1st CEC)", "17 Crore Voters", "85% Illiterate", "Separate Ballot Boxes"],
          primarySource: "ECI First General Election Report (1951–52)",
          examSummary:
            "Formed in January 1950 under first Chief Election Commissioner Sukumar Sen, ECI tackled 17 crore voters (mostly illiterate) across 3,200 MLAs and 489 Lok Sabha seats—using separate symbol boxes per candidate! Critics called Universal Adult Franchise 'the biggest gamble in history', yet >50% voted cleanly.",
          hinglishHook: "1950 ECI (Sukumar Sen) -> 17 Crore voters, 85% illiterate -> Symbols on separate boxes -> 'Biggest Gamble' turned HUGE SUCCESS!",
          narrationTag: "India's First Election (1951–52)",
          hinglishNarration:
            "1950 mein Sukumar Sen India ke pehle Chief Election Commissioner bane! Duniya ne kaha illiterate India mein Universal Adult Franchise 'biggest gamble' hai, par 1951–52 elections massive success rahe!",
        },
        {
          id: "hs-ps9-congress-sweep",
          label: "Congress Dominance (1952, 1957, 1962) & FPTP",
          dateOrPeriod: "1952–1962 CE",
          keywords: ["364 / 489 Seats (1952)", "45% Votes → 74% Seats", "FPTP Distortion", "1957 Kerala Communist Win"],
          primarySource: "Lok Sabha Election Tallies (1952, 1957, 1962)",
          examSummary:
            "Congress won 364/489 (1952), 371/494 (1957), and 361/494 (1962)—never exceeding ~48% vote share yet capturing ~74% seats because India's First-Past-The-Post (FPTP) system rewarded fragmented opposition! Exception: CPI formed Kerala's government in 1957 (dismissed in 1959 under Art. 356).",
          hinglishHook: "Congress got ~45% votes par ~74% seats due to FPTP + Divided Opposition! Exception: 1957 Kerala CPI (E.M.S. Namboodiripad)!",
          narrationTag: "Three Elections & Kerala 1957",
          hinglishNarration:
            "1952, 1957 aur 1962 mein Congress ko lagbhag 45% votes par 74% seats milin — FPTP system aur divided opposition ki wajah se! Par 1957 mein Kerala mein duniya ki pehli democratically elected Communist govt bani.",
        },
        {
          id: "hs-ps9-vs-authoritarian",
          label: "Why Indian Dominance Differed From China/Mexico",
          dateOrPeriod: "Democratic One-Party Dominance",
          keywords: ["Free & Fair Multi-Party", "China/Cuba (Constitutional Ban)", "Mexico PRI (Rigged)", "South Africa ANC Parallel"],
          primarySource: "Comparative One-Party Dominance Studies",
          examSummary:
            "Unlike China or Cuba (constitutionally one-party) or Mexico's PRI (electoral fraud), India's Congress dominance happened strictly inside free, competitive, multi-party elections—similar to South Africa's post-apartheid ANC.",
          hinglishHook: "China = Constitutional 1-Party, Mexico PRI = Fraud; India Congress = Free & Fair Democratic Mandate!",
          narrationTag: "Democratic Dominance",
          hinglishNarration:
            "China ya Mexico ki tarah nahi, India mein Congress ki dominance bilkul free aur fair multi-party elections mein janata ke vote se aayi thi!",
        },
      ],
      keyTerms: [
        { term: "Sukumar Sen", definition: "India's first Chief Election Commissioner (1950) who orchestrated the 1951–52 general elections." },
        { term: "FPTP Advantage", definition: "First-Past-The-Post plurality rule turning ~45% national votes into ~74% parliamentary seats when opposition is split." },
      ],
      importantDates: [
        { date: "Jan 1950 / 1951–52", event: "Election Commission set up (1950); First General Elections held (Oct 1951–Feb 1952)" },
        { date: "1957 / 1959", event: "CPI forms government in Kerala (1957); dismissed via Article 356 (1959)" },
      ],
      primarySources: ["ECI First General Election Report (1952)"],
      hinglishRecallHook: "1950 Sukumar Sen -> 1951-52 Gamble Won -> FPTP (45% vote = 74% seats) + 1957 Kerala CPI vs Free Multi-Party!",
      fiveMarkQuestion: "Explain why the Congress dominated India's first three general elections and how its dominance differed from one-party states like China or Mexico.",
      fiveMarkIntro: "Following India's historic 1951–52 elections under Sukumar Sen, the Indian National Congress dominated national and state politics until 1967.",
      fiveMarkPoints: [
        "Legacy of the Freedom Struggle: Inherited mass prestige and an extensive grassroots organizational network down to villages.",
        "Charismatic Leadership: Jawaharlal Nehru led nationwide campaigning uniting diverse classes and regions.",
        "FPTP Electoral Multiplier: Winning 45–48% of votes translated into ~74% of Lok Sabha seats because opposition votes split across parties.",
        "Coalitional Umbrella: Absorbed varied ideological currents internally, leaving limited space outside.",
        "Contrast with China/Mexico: Unlike China's legal one-party monopoly or Mexico's PRI electoral rigging, Congress competed in genuinely free, fair multi-party polls.",
      ],
      fiveMarkConclusion: "This democratic dominance nurtured institutional stability while letting opposition parties mature peacefully.",
    },
    {
      id: "ps9-t2-coalition-factions",
      number: 2,
      title: "Congress as a Social & Ideological Coalition",
      subtitle: "Umbrella 'Rainbow' Party, Factional Tolerance & Opposition Respect",
      timeframe: "1952–1967 CE",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps9-rainbow",
          label: "Social & Ideological Umbrella ('Rainbow')",
          dateOrPeriod: "1885 → 1950s",
          keywords: ["Peasants & Industrialists", "Upper & Lower Castes", "Socialists & Conservatives", "1948 Socialist Exit"],
          primarySource: "Rajni Kothari's 'Congress System' Thesis",
          examSummary:
            "Starting as an English-educated urban elite club in 1885, Congress expanded into a 'rainbow-like' social coalition (farmers, workers, business, upper/lower castes) and an ideological coalition spanning extremists, pacifists, and socialists—until 1948 rules barred dual membership.",
          hinglishHook: "Congress = 'Social & Ideological Coalition' (Rich-Poor, Caste-Class, Left-Right sab ek umbrella ke neeche)!",
          narrationTag: "Coalition Character",
          hinglishNarration:
            "Congress sirf ek ideology ki party nahi thi — woh farmers, industrialists, socialists aur conservatives sabka 'rainbow coalition' thi! 1948 mein dual membership band hone par hi Socialists bahar gaye.",
        },
        {
          id: "hs-ps9-factions",
          label: "Tolerance of Internal Factions",
          dateOrPeriod: "Built-In Opposition",
          keywords: ["Factions (Pressure Groups)", "Compromise & Balance", "Internal Balancing", "No Split Outburst"],
          primarySource: "Political Analysis of Congress State Units",
          examSummary:
            "Rather than suppressing dissent, Congress accommodated distinct ideological factions inside the party—acting simultaneously as ruling party and internal opposition! Unhappy groups stayed and negotiated compromises instead of immediately defecting.",
          hinglishHook: "Factions weakness nahi, strength the! Dissident groups party chhodne ke bajay andar hi bargain kar lete the!",
          narrationTag: "Tolerance of Factions",
          hinglishNarration:
            "Congress ke andar alag-alag factions hona uski strength thi — dissident groups bahar jaane ke bajay party ke andar hi compromise karte the, isliye party khud 'ruling aur opposition' dono ka role nibhati thi!",
        },
        {
          id: "hs-ps9-opp-respect",
          label: "Respect for Opposition & Rajni Kothari",
          dateOrPeriod: "1950s Political Culture",
          keywords: ["Nehru–Opposition Cordiality", "Ambedkar & S.P. Mukherjee in Cabinet", "Rajni Kothari ('Congress System')"],
          primarySource: "First Interim/Union Cabinet Composition (1947–51)",
          examSummary:
            "Even with massive majorities, Nehru treated opposition leaders (like Rammanohar Lohia, A.K. Gopalan) with respect and included non-Congress stalwarts Dr. B.R. Ambedkar and Shyama Prasad Mukherjee in the first cabinet—a consensus scholars call the 'Congress System'.",
          hinglishHook: "Nehru's Cabinet had Ambedkar & S.P. Mukherjee! Rajni Kothari called this multi-party consensus 'The Congress System'!",
          narrationTag: "The Congress System",
          hinglishNarration:
            "Nehru ne apne first cabinet mein non-Congress leaders Ambedkar ji aur Shyama Prasad Mukherjee ko jagah di aur opposition ko respect diya — political scientist Rajni Kothari ne ise 'Congress System' kaha!",
        },
      ],
      keyTerms: [
        { term: "Congress System", definition: "Political scientist Rajni Kothari's term for Congress acting as a broad centrist consensus balancing internal factions and external opposition." },
        { term: "Factions", definition: "Organized groups within the Congress representing regional or ideological views, functioning like internal pressure groups." },
      ],
      importantDates: [
        { date: "1948 CE", event: "Congress amends constitution banning dual party membership, prompting Socialist Party formation" },
      ],
      primarySources: ["Rajni Kothari — Politics in India"],
      hinglishRecallHook: "Rainbow Coalition (Social + Ideological) + Internal Factions + Nehru Respect -> Rajni Kothari's 'Congress System'!",
      fiveMarkQuestion: "Explain how the Congress functioned as both an ideological and social coalition during the 1950s.",
      fiveMarkIntro: "Rather than an ordinary ideological party, early post-independence Congress operated as a grand umbrella absorbing India's vast diversity.",
      fiveMarkPoints: [
        "Social Diversity: Combined peasants and landlords, urban professionals and workers, upper castes and backward/dalit groups.",
        "Ideological Rainbow: Encompassed conservative, socialist, secular, and traditional currents inside one platform until 1948 rule changes.",
        "Accommodation & Compromise: Internal consensus-building avoided polarizing extremes and occupied the political middle.",
        "Functional Role of Factions: Regional and ideological factions acted like built-in opposition balancing power smoothly.",
        "Healthy Democratic Ethos: Leaders like Nehru included non-Congress icons (Ambedkar, S.P. Mukherjee) in government and respected critics.",
      ],
      fiveMarkConclusion: "By institutionalizing internal tolerance, Congress anchored early Indian parliamentary democracy.",
    },
    {
      id: "ps9-t3-opposition-parties",
      number: 3,
      title: "Emergence of Opposition Parties",
      subtitle: "Socialist Party, CPI (1920s/1964), Bharatiya Jana Sangh & Swatantra Party",
      timeframe: "1948–1967 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps9-socialist-cpi",
          label: "Socialist Party & CPI / CPI(M)",
          dateOrPeriod: "1948 & 1925–1964",
          keywords: ["Narendra Dev & Lohia", "JP Narayan", "CPI (A.K. Gopalan / EMS)", "1964 CPI / CPI(M) Split"],
          primarySource: "1948 Socialist Manifesto & 1964 CPI Split Documents",
          examSummary:
            "Formed in 1948 under Acharya Narendra Dev, Jayaprakash Narayan, and Rammanohar Lohia, the Socialists sought democratic socialism (later fracturing into PSP/SSP). Meanwhile, the Communist Party (CPI, active since 1920s) won 16 seats in 1952 as main opposition before splitting in 1964 into CPI (pro-Soviet) and CPI(M).",
          hinglishHook: "1948 Socialist (Narendra Dev, JP, Lohia) vs CPI (1952 Main Opposition, 16 seats -> 1964 split into CPI & CPI-M)!",
          narrationTag: "Socialists & Communists",
          hinglishNarration:
            "Opposition mein 1948 mein Narendra Dev aur Lohia ne Socialist Party banayi, aur 1952 mein CPI 16 seats ke saath main opposition bani — baad mein 1964 mein CPI aur CPI(M) mein split ho gayi.",
        },
        {
          id: "hs-ps9-bjs",
          label: "Bharatiya Jana Sangh (1951)",
          dateOrPeriod: "1951 CE",
          keywords: ["Shyama Prasad Mukherjee", "One Country, One Culture", "Akhand Bharat", "Hindi & Nuclear Policy"],
          primarySource: "1951 Bharatiya Jana Sangh Founding Charter",
          examSummary:
            "Founded in 1951 by Shyama Prasad Mukherjee (with Deendayal Upadhyaya's Integral Humanism), the Bharatiya Jana Sangh emphasized 'one country, one culture, one nation', Akhand Bharat reunification, replacing English with Hindi, and developing nuclear weapons.",
          hinglishHook: "1951 BJS (S.P. Mukherjee, Deendayal Upadhyaya) = 'One Country, One Culture', Hindi, Nuclear India -> Modern BJP's root!",
          narrationTag: "Bharatiya Jana Sangh",
          hinglishNarration:
            "1951 mein Shyama Prasad Mukherjee ne Bharatiya Jana Sangh banaya — 'One Country, One Culture, One Nation', Hindi promotion aur India ko nuclear power banane par focus kiya!",
        },
        {
          id: "hs-ps9-swatantra",
          label: "Swatantra Party (1959) & Opposition Role",
          dateOrPeriod: "1959 CE",
          keywords: ["C. Rajagopalachari", "Free Market Economy", "Anti-Licence-Raj", "US Alignment"],
          primarySource: "1959 Swatantra Party Founding Statement (Nagpur Resolution reaction)",
          examSummary:
            "Founded in August 1959 by C. Rajagopalachari (with K.M. Munshi, N.G. Ranga, Minoo Masani) opposing Congress's Nagpur cooperative-farming resolution, Swatantra Party championed minimal state control, private enterprise, and Western alignment—vital for keeping democracy principled.",
          hinglishHook: "1959 Swatantra Party (C. Rajagopalachari) = Free Market, No Licence Raj, Anti-Nationalisation!",
          narrationTag: "Swatantra Party (1959)",
          hinglishNarration:
            "August 1959 mein C. Rajagopalachari ne Swatantra Party banayi — unhone Nehru ke state-controlled socialism ke against free private enterprise aur minimal government rule ka stand liya!",
        },
      ],
      keyTerms: [
        { term: "Democratic Socialism", definition: "Socialist Party ideology rejecting both capitalism and authoritarian Soviet communism." },
        { term: "Integral Humanism", definition: "Philosophy formulated by Deendayal Upadhyaya guiding the Bharatiya Jana Sangh." },
      ],
      importantDates: [
        { date: "1948 / 1951 / 1959 / 1964", event: "Socialists (1948); BJS (1951); Swatantra (1959); CPI splits into CPI & CPI(M) (1964)" },
      ],
      primarySources: ["1951 BJS Manifesto", "1959 Swatantra Party Principles"],
      hinglishRecallHook: "4 Opposition Pillars: Socialist (1948, Dev/Lohia) | CPI (1952/1964) | BJS (1951, Mukherjee) | Swatantra (1959, Rajaji)!",
      fiveMarkQuestion: "Evaluate the role played by opposition parties during the era of one-party dominance (1952–1967).",
      fiveMarkIntro: "Although small in parliamentary seats during the 1950s, India's early opposition parties prevented democratic stagnation.",
      fiveMarkPoints: [
        "Ideological Alternatives: Parties like Socialist Party, CPI, BJS (1951), and Swatantra Party (1959) kept diverse policy debates alive.",
        "Constitutional Vigilance: Offered principled criticism preventing Congress majorities from turning authoritarian.",
        "Nurturing Democratic Leaders: Groomed future national statesmen including Shyama Prasad Mukherjee, Lohia, and C. Rajagopalachari.",
        "Check on Factions: Threatened Congress factions with electoral alternatives if internal voices were suppressed.",
        "Laying Future Alternation: Kept multi-party traditions thriving until non-Congress coalitions swept several states in 1967.",
      ],
      fiveMarkConclusion: "Early opposition parties served as the indispensable conscience of India's young parliamentary democracy.",
    },
  ]),

  "ps-10": buildTopicsFromSpecs([
    {
      id: "ps10-t1-planning-fyr",
      number: 1,
      title: "Planning Commission, Bombay Plan & First Two Plans",
      subtitle: "Left vs Right debates, P.C. Mahalanobis & K.N. Raj",
      timeframe: "1944–1961 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps10-bombay",
          label: "Bombay Plan (1944) & Planning Commission (1950)",
          dateOrPeriod: "1944 & March 1950",
          keywords: ["1944 Bombay Plan", "Industrialists Supported State", "March 1950 Resolution", "NITI Aayog (2015)"],
          primarySource: "1944 Bombay Plan & March 1950 Cabinet Resolution establishing Planning Commission",
          examSummary:
            "Surprisingly, leading Indian industrialists drafted the 1944 'Bombay Plan' urging state-led industrial investment! Established in March 1950 with the PM as Chairperson (later replaced by NITI Aayog on 1 Jan 2015), the Planning Commission crafted Five-Year Plans.",
          hinglishHook: "1944 Bombay Plan (Big Industrialists wanted State planning!) -> Mar 1950 Planning Commission -> 1 Jan 2015 NITI Aayog!",
          narrationTag: "Origins of Planning",
          hinglishNarration:
            "1944 mein khud big industrialists ne Bombay Plan banakar state-planned economy maangi! March 1950 mein Planning Commission bana, jise 2015 mein NITI Aayog ne replace kiya.",
        },
        {
          id: "hs-ps10-fyp1",
          label: "First Five-Year Plan (1951–56): Agriculture First",
          dateOrPeriod: "1951–1956 CE",
          keywords: ["K.N. Raj ('Hasten Slowly')", "Agrarian Sector", "Bhakra Nangal Dam", "Land Reforms Focus"],
          primarySource: "First Five-Year Plan Document drafted by K.N. Raj",
          examSummary:
            "Drafted by young economist K.N. Raj advising India to 'hasten slowly', the First Plan (1951–56) prioritized agriculture, irrigation (mega dams like Bhakra Nangal), and raising national savings while tackling Partition's agrarian disruption.",
          hinglishHook: "1st Plan (1951–56) = K.N. Raj ('Hasten Slowly') + Agriculture + Dams (Bhakra Nangal)!",
          narrationTag: "First Five-Year Plan",
          hinglishNarration:
            "First Five-Year Plan (1951–56) young economist K.N. Raj ne draft kiya — focus agriculture aur Bhakra Nangal jaise giant irrigation dams par tha, taaki slow and steady growth ho!",
        },
        {
          id: "hs-ps10-fyp2",
          label: "Second Plan (1956–61): Mahalanobis Heavy Industry",
          dateOrPeriod: "1956–1961 CE",
          keywords: ["P.C. Mahalanobis", "Heavy Industry (Steel/Power)", "Avadi Resolution (1955)", "Foreign Exchange Crunch"],
          primarySource: "Second Five-Year Plan & 1955 Congress Avadi Resolution",
          examSummary:
            "Inspired by the 1955 Avadi 'Socialist Pattern of Society' resolution and crafted by statistician P.C. Mahalanobis, the Second Plan pushed rapid heavy industrialization (steel plants, railways, tariffs on imports)—sparking forex shortages and rural-neglect debates.",
          hinglishHook: "2nd Plan (1956–61) = P.C. Mahalanobis + Heavy Industry (Steel/Railways) + 1955 Avadi Socialist Goal!",
          narrationTag: "Mahalanobis Second Plan",
          hinglishNarration:
            "Second Plan (1956–61) statistician P.C. Mahalanobis ne banaya — focus heavy industries, steel plants aur public sector par tha, par technology import se foreign exchange shortage aayi!",
        },
      ],
      keyTerms: [
        { term: "Bombay Plan (1944)", definition: "Proposal by top Indian industrialists calling on the state to take major initiatives in industrial and economic investment." },
        { term: "Kerala Model", definition: "Decentralised grassroots development model prioritizing universal education, healthcare, and land reforms over blind industrial growth." },
      ],
      importantDates: [
        { date: "1944 / 1950", event: "Bombay Plan drafted (1944); Planning Commission formed (March 1950)" },
        { date: "1951–56 / 1956–61", event: "First Five-Year Plan (K.N. Raj); Second Five-Year Plan (Mahalanobis)" },
      ],
      primarySources: ["Bombay Plan (1944)", "First & Second Five-Year Plans"],
      hinglishRecallHook: "1944 Bombay Plan -> 1950 Commission -> 1st Plan (K.N. Raj = Agri/Dams) -> 2nd Plan (Mahalanobis = Heavy Industry)!",
      fiveMarkQuestion: "Compare the focus and strategies of India's First and Second Five-Year Plans.",
      fiveMarkIntro: "Modeled loosely on Soviet five-year planning, India's first two plans sought rapid recovery while balancing agriculture and industrialization.",
      fiveMarkPoints: [
        "First Plan Architect & Pace: Drafted by K.N. Raj (1951–56), advocating 'hastening slowly' to avoid endangering democracy.",
        "First Plan Focus (Agriculture): Prioritized dams (Bhakra Nangal), irrigation, and land reform to rescue food production after Partition.",
        "Second Plan Architect & Pace: Designed by P.C. Mahalanobis (1956–61) seeking rapid structural transformation.",
        "Second Plan Focus (Heavy Industry): Built public-sector steel, machinery, and power plants backed by import tariffs following the 1955 Avadi resolution.",
        "Debate & Trade-Offs: Rapid industrialization caused foreign exchange strains and drew criticism from Gandhians (J.C. Kumarappa) and Chaudhary Charan Singh for urban bias.",
      ],
      fiveMarkConclusion: "Together, both plans laid India's industrial and infrastructural base while sparking lasting agri-industry debates.",
    },
    {
      id: "ps10-t2-agri-vs-industry",
      number: 2,
      title: "Agriculture vs Industry & Mixed Economy Critics",
      subtitle: "J.C. Kumarappa, Charan Singh, Land Reforms & Public-Private Tensions",
      timeframe: "1950s–1960s CE",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps10-agri-critics",
          label: "Gandhian & Agrarian Critiques",
          dateOrPeriod: "1950s Debate",
          keywords: ["J.C. Kumarappa (Rural Economy)", "Chaudhary Charan Singh", "Urban Bias Critique", "Public vs Private"],
          primarySource: "Writings of J.C. Kumarappa & Chaudhary Charan Singh",
          examSummary:
            "Gandhian economist J.C. Kumarappa proposed an alternative rural-industrial blueprint, while Chaudhary Charan Singh warned planning unfairly enriched urban industrialists at peasants' expense. Simultaneously, private business resented the 'Licence-Permit Raj' while the Left accused the state of sparing rich landlords.",
          hinglishHook: "3 Critics: J.C. Kumarappa (Rural), Charan Singh (Peasants neglected), Private Biz vs Left (Mixed Economy tension)!",
          narrationTag: "Key Planning Debates",
          hinglishNarration:
            "Planning par sharp debates huin! Gandhian J.C. Kumarappa aur Chaudhary Charan Singh ne kaha cities aur industry ko favour karke farmers ko neglect kiya ja raha hai!",
        },
        {
          id: "hs-ps10-land-reforms",
          label: "Land Reforms: Zamindari Abolition & Limits",
          dateOrPeriod: "1950s Agrarian Policy",
          keywords: ["Zamindari Abolished", "Consolidation of Holdings", "Land Ceilings Evaded", "Tenant Protection Weak"],
          primarySource: "First–Third Plan Land Reform Reviews",
          examSummary:
            "Early land reforms successfully abolished Zamindari (freeing land from absentee landlords) and consolidated fragmented holdings—yet land ceiling laws and sharecropper rights largely failed because wealthy landowners held strong political sway in state assemblies.",
          hinglishHook: "Land Reform Scorecard: Zamindari Abolition = PASS; Consolidation = PASS; Land Ceilings & Tenant Rights = FAIL (rich landlord lobby)!",
          narrationTag: "Land Reforms Scorecard",
          hinglishNarration:
            "Land reforms ne Zamindari khatam ki aur chhote plots consolidate kiye, par land ceiling laws fail ho gaye kyunki state legislatures mein powerful landowners ke paas influence tha!",
        },
        {
          id: "hs-ps10-bihar-famine",
          label: "1960s Food Crisis & US PL-480 Dependence",
          dateOrPeriod: "1965–1967 Crisis",
          keywords: ["1962 & 1965 Wars", "Monsoon Failure", "Bihar Famine (1966–67)", "US PL-480 Wheat"],
          primarySource: "1966–67 Food Scarcity & Bihar Famine Reports",
          examSummary:
            "Two consecutive monsoon failures (1965–66) plus the 1962 and 1965 wars triggered acute food shortages and near-famine in Bihar, forcing humiliating reliance on US PL-480 food aid ('ship-to-mouth')—making food self-sufficiency urgent.",
          hinglishHook: "1965–67 Drought + Wars -> Bihar Famine -> Humiliating US PL-480 wheat aid -> Green Revolution ki zaroorat!",
          narrationTag: "1966–67 Food Crisis",
          hinglishNarration:
            "1965–67 mein monsoon fail hone aur Bihar famine se India ko America se PL-480 wheat import karna pada — isi humiliation ne Green Revolution ko birth diya!",
        },
      ],
      keyTerms: [
        { term: "Mixed Economy", definition: "Economic model combining state-owned key/heavy industries with regulated private agriculture, trade, and consumer enterprise." },
        { term: "PL-480 Aid", definition: "US food-aid program on which India depended heavily during mid-1960s droughts before the Green Revolution." },
      ],
      importantDates: [
        { date: "1965–1967", event: "Severe droughts, Bihar food crisis, and 'Plan Holiday' (1966–69)" },
      ],
      primarySources: ["Planning Commission Review Reports", "Bihar Famine Chronicles"],
      hinglishRecallHook: "Kumarappa/Charan Singh Critics | Zamindari Gone, Ceilings Failed | 1966 Bihar Crisis & US PL-480!",
      fiveMarkQuestion: "Assess the achievements and limitations of land reforms in post-independence India.",
      fiveMarkIntro: "Land reforms were intended to boost agricultural productivity while dismantling feudal rural exploitation.",
      fiveMarkPoints: [
        "Abolition of Zamindari: Successfully ended the legal layer of absentee revenue intermediaries and curbed political clout of old landlords.",
        "Consolidation of Holdings: Grouped scattered tiny agricultural plots into viable farms, aiding future irrigation.",
        "Failure of Land Ceilings: Wealthy landlords transferred surplus land on paper to relatives, evading upper-limit redistribution.",
        "Weak Tenant Security: Sharecroppers and oral tenants rarely gained legal protection and faced frequent evictions.",
        "Political Bottleneck: Since land fell under state control, entrenched agrarian elites blocked strict enforcement—prompting mid-1960s stagnation.",
      ],
      fiveMarkConclusion: "Incomplete land reforms forced policymakers toward technological fixes like the Green Revolution.",
    },
    {
      id: "ps10-t3-green-white",
      number: 3,
      title: "Green Revolution, White Revolution & NITI Aayog",
      subtitle: "M.S. Swaminathan HYV Seeds, Verghese Kurien's Amul & Post-1969 Shift",
      timeframe: "1967–2015 CE",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps10-green",
          label: "Green Revolution: Positive & Negative Impact",
          dateOrPeriod: "Late 1960s–1970s",
          keywords: ["HYV Seeds + Irrigation", "M.S. Swaminathan", "Punjab/Haryana/W. UP", "Rich–Poor Polarization"],
          primarySource: "Agricultural Production Metrics (Wheat Surge)",
          examSummary:
            "Instead of pouring scarce money into failing reforms, government supplied High Yielding Variety (HYV) seeds, fertilizers, and assured price support to already irrigated regions (Punjab, Haryana, West UP). Wheat output soared ending US food aid—though it widened rich-peasant vs small-tenant and regional inequality.",
          hinglishHook: "Green Revolution (M.S. Swaminathan) = HYV Wheat boom in Punjab/Haryana/W.UP; Pros = Food self-sufficient; Cons = Rich-Poor & Regional gap!",
          narrationTag: "The Green Revolution",
          hinglishNarration:
            "Green Revolution mein government ne irrigated areas jaise Punjab, Haryana aur Western UP ko HYV seeds aur subsidies di! Wheat production boom hua aur India food-independent bana — par regional inequality badh gayi.",
        },
        {
          id: "hs-ps10-white",
          label: "White Revolution: Verghese Kurien & Amul",
          dateOrPeriod: "1970 Operation Flood",
          keywords: ["Verghese Kurien ('Milkman')", "Anand Cooperative (Amul)", "Operation Flood (1970)", "Women's Income"],
          primarySource: "National Dairy Development Board (NDDB) Operation Flood Records",
          examSummary:
            "Beginning in Anand, Gujarat, Verghese Kurien's Amul cooperative linked millions of small milk producers directly to urban markets, launching 'Operation Flood' (1970)—eradicating middlemen, empowering rural women, and turning India into a global dairy leader.",
          hinglishHook: "White Revolution = Verghese Kurien + Anand (Amul) + 1970 Operation Flood -> Cooperatives + Women empowerment!",
          narrationTag: "White Revolution (Amul)",
          hinglishNarration:
            "Gujarat ke Anand se 'Milkman of India' Verghese Kurien ne Amul cooperative aur 1970 ka Operation Flood start kiya — middlemen hataye aur crores of small farmers aur women ko stable income di!",
        },
        {
          id: "hs-ps10-niti",
          label: "State-Led Shift (1969) to NITI Aayog (2015)",
          dateOrPeriod: "1969–2015 CE",
          keywords: ["14 Banks Nationalised (1969)", "Plan Holiday (1966–69)", "1980s Growth Slowdown", "NITI Aayog (1 Jan 2015)"],
          primarySource: "1969 Bank Nationalisation & 2015 NITI Aayog Cabinet Resolution",
          examSummary:
            "After the 1966–69 'Plan Holiday', Indira Gandhi deepened state control by nationalising 14 banks (1969), before post-1980s inefficiencies shifted India toward liberalization and replaced the centralized Planning Commission with NITI Aayog (2015) as a cooperative-federal think tank.",
          hinglishHook: "1966–69 Plan Holiday -> 1969 14 Banks Nationalised -> 1991 Market Turn -> 1 Jan 2015 NITI Aayog!",
          narrationTag: "Planning to NITI Aayog",
          hinglishNarration:
            "1969 mein 14 banks nationalise hone ke baad state control peak par gaya, par baad ke decades mein efficiency gaps ke baad 1 January 2015 ko Planning Commission ki jagah NITI Aayog bana.",
        },
      ],
      keyTerms: [
        { term: "Operation Flood (1970)", definition: "World's largest dairy development program led by Verghese Kurien linking rural milk cooperatives nationwide." },
        { term: "NITI Aayog", definition: "National Institution for Transforming India established on 1 Jan 2015 replacing the Planning Commission." },
      ],
      importantDates: [
        { date: "1969 / 1970", event: "14 major banks nationalised (1969); Operation Flood launched (1970)" },
        { date: "1 Jan 2015", event: "NITI Aayog replaces the Planning Commission" },
      ],
      primarySources: ["NDDB Operation Flood Reports", "NITI Aayog Charter (2015)"],
      hinglishRecallHook: "Green Rev (HYV/Punjab) + White Rev (Kurien/Amul 1970) + 1969 Banks -> 2015 NITI Aayog!",
      fiveMarkQuestion: "Explain the economic and social consequences of the Green Revolution in India.",
      fiveMarkIntro: "Launched in the late 1960s to overcome food shortages, the Green Revolution paired HYV seeds, chemical fertilizers, and assured irrigation.",
      fiveMarkPoints: [
        "Food Self-Sufficiency: Dramatic surge in wheat and grain yields eliminated reliance on US PL-480 imports.",
        "Rise of Middle Peasantry: Empowered market-oriented landowning farmers politically in northern states.",
        "Income & Class Polarization: Mainly benefited large farmers who could afford expensive inputs, widening gaps with landless labourers.",
        "Regional Disparities: Concentrated prosperity in Punjab, Haryana, and Western UP while eastern/rainfed belts lagged.",
        "Ecological Stress: Excessive tubewell pumping and chemical overuse later caused groundwater depletion and soil fatigue.",
      ],
      fiveMarkConclusion: "The Green Revolution secured national food survival while underscoring the need for sustainable, regionally balanced farming.",
    },
  ]),

  "ps-11": buildTopicsFromSpecs([
    {
      id: "ps11-t1-nehru-nam",
      number: 1,
      title: "Nehru's Foreign Policy, NAM & Afro-Asian Unity",
      subtitle: "Art. 51, Three Objectives, Bandung (1955) & Belgrade (1961)",
      timeframe: "1947–1964 CE",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps11-objectives",
          label: "Article 51 & Nehru's Three Objectives",
          dateOrPeriod: "1947–1964 CE",
          keywords: ["Article 51 (Peace)", "Preserve Sovereignty", "Protect Territorial Integrity", "Rapid Economic Growth"],
          primarySource: "Constituent Assembly Speeches of Jawaharlal Nehru (Foreign Affairs)",
          examSummary:
            "Guided by Directive Principle Article 51 (international peace & arbitration), PM-and-Foreign-Minister Nehru set three core goals: preserve hard-earned sovereignty, protect territorial integrity, and achieve rapid economic growth via non-alignment.",
          hinglishHook: "Nehru's 3 Goals (S-T-E): Sovereignty preserve, Territory protect, Economic growth fast + Article 51 peace!",
          narrationTag: "Nehru's Foreign Vision",
          hinglishNarration:
            "Article 51 ke guidance mein PM Nehru ne India ki foreign policy ke teen main goals rakhe: Sovereignty bachana, Territory protect karna aur fast economic growth — bina kisi military bloc mein shamil hue!",
        },
        {
          id: "hs-ps11-nam",
          label: "Non-Aligned Movement: Bandung (1955) → Belgrade (1961)",
          dateOrPeriod: "1955–1961 CE",
          keywords: ["1947 Asian Relations", "1955 Bandung (Afro-Asian)", "1961 Belgrade (1st NAM)", "5 NAM Founders"],
          primarySource: "1955 Bandung Communiqué & 1961 Belgrade Summit Charter",
          examSummary:
            "India championed decolonisation (Indonesia, anti-apartheid South Africa), convened the 1947 Asian Relations Conference and 1955 Bandung Conference, and co-founded NAM at Belgrade (Sept 1961) alongside Tito (Yugoslavia), Nasser (Egypt), Sukarno (Indonesia), and Nkrumah (Ghana).",
          hinglishHook: "NAM 5 Founders (N-T-N-S-N): Nehru, Tito, Nasser, Sukarno, Nkrumah! 1955 Bandung -> 1961 Belgrade First NAM!",
          narrationTag: "Bandung & NAM",
          hinglishNarration:
            "1955 ke Bandung Conference ke baad September 1961 mein Belgrade mein pehla NAM Summit hua — Nehru, Tito, Nasser, Sukarno aur Nkrumah ne milkar dono Cold War blocs se door rehne ka independent rasta chuna!",
        },
        {
          id: "hs-ps11-tilt-test",
          label: "1956 Suez vs Hungary Double-Standard Test",
          dateOrPeriod: "1956 Diplomatic Balance",
          keywords: ["1956 Suez Crisis (Criticized UK/France)", "1956 Hungary (Cautious on USSR)", "Aid From Both Blocs"],
          primarySource: "1956 UN Debates on Suez and Hungary",
          examSummary:
            "Critics noted India forcefully condemned Britain's 1956 Suez attack yet spoke cautiously on the USSR's 1956 Hungary crackdown. Still, non-alignment let India successfully draw steel, aid, and backing from both Washington and Moscow (plus veto shield on Kashmir).",
          hinglishHook: "1956 Test: Suez par UK ko openly scold kiya, par Hungary par USSR ko gently! Par NAM se dono sides se aid mili!",
          narrationTag: "Balancing Both Blocs",
          hinglishNarration:
            "1956 mein jab Britain ne Suez par attack kiya toh India ne sharply oppose kiya, par USSR ke Hungary intervention par soft raha — phir bhi NAM se India ko US aur USSR dono se development aid mili.",
        },
      ],
      keyTerms: [
        { term: "Non-Alignment", definition: "Independent foreign policy judging world issues on merit rather than joining US-led or Soviet-led military alliances." },
        { term: "Bandung Conference (1955)", definition: "Landmark Afro-Asian conference in Indonesia laying the immediate foundation for NAM (1961)." },
      ],
      importantDates: [
        { date: "1955 / Sept 1961", event: "Bandung Afro-Asian Conference (1955); First NAM Summit in Belgrade (1961)" },
      ],
      primarySources: ["Article 51 of Constitution", "Bandung & Belgrade Declarations"],
      hinglishRecallHook: "Art 51 + 3 Goals (S-T-E) | 1955 Bandung -> 1961 Belgrade (N-T-N-S-N) | 1956 Suez vs Hungary!",
      fiveMarkQuestion: "Explain the major objectives of Nehru's foreign policy and how India shaped the Non-Aligned Movement.",
      fiveMarkIntro: "Operating amidst the intense US–Soviet Cold War, Prime Minister Jawaharlal Nehru anchored India's diplomacy in sovereign autonomy.",
      fiveMarkPoints: [
        "Three Core Objectives: Preserve hard-earned sovereignty, defend territorial integrity, and accelerate domestic economic development.",
        "Independent Decision-Making: Rejected Cold War military pacts (SEATO, CENTO, Warsaw Pact) so India could judge global crises independently.",
        "Afro-Asian Solidarity: Hosted the 1947 Asian Relations Conference, supported Indonesian independence, and championed anti-apartheid liberation.",
        "Bandung to Belgrade (1955–61): Played a decisive leadership role at the 1955 Bandung Conference, culminating in the first NAM Summit (Belgrade, 1961).",
        "Dual Benefit: Enabled India to receive vital industrial and technological assistance from both Western and Soviet blocs.",
      ],
      fiveMarkConclusion: "Non-alignment transformed newly decolonized states into a moral third voice for global peace.",
    },
    {
      id: "ps11-t2-1962-1971-wars",
      number: 2,
      title: "1962 China Clash, 1965 & 1971 Wars",
      subtitle: "Tibet/Dalai Lama, McMahon Line, Tashkent (1966) & 20-Year Soviet Treaty (1971)",
      timeframe: "1954–1972 CE",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps11-1962",
          label: "Panchsheel (1954) to 1962 Sino-Indian War",
          dateOrPeriod: "1954–Oct 1962",
          keywords: ["1954 Panchsheel", "Tibet & Dalai Lama (1959)", "Aksai Chin & NEFA", "V.K. Krishna Menon Resigned"],
          primarySource: "1954 Panchsheel Agreement & 1962 Parliamentary Debates",
          examSummary:
            "Five Principles of Peaceful Coexistence (Panchsheel, 29 April 1954) soured after China annexed Tibet (1950), India sheltered the Dalai Lama (1959), and China built the Aksai Chin road—triggering China's October 1962 invasion across Aksai Chin and NEFA, shocking Nehru, forcing Krishna Menon's resignation, and splitting the CPI (1964).",
          hinglishHook: "1954 Panchsheel -> 1959 Dalai Lama asylum -> Oct 1962 China attack (Aksai Chin & NEFA) -> Krishna Menon resigned + 1964 CPI split!",
          narrationTag: "1962 China War",
          hinglishNarration:
            "1954 ka Panchsheel Agreement Tibet issue aur 1959 mein Dalai Lama ko asylum dene ke baad crack ho gaya! October 1962 China war mein India ko military setback mila aur Defence Minister Krishna Menon ne resign kiya.",
        },
        {
          id: "hs-ps11-1965",
          label: "1965 War & Tashkent Agreement (Jan 1966)",
          dateOrPeriod: "1965–Jan 1966",
          keywords: ["Rann of Kutch & Kashmir", "Lal Bahadur Shastri", "Tashkent (10 Jan 1966)", "Ayub Khan"],
          primarySource: "1966 Tashkent Declaration brokered by Soviet Premier Kosygin",
          examSummary:
            "Sensing Indian weakness after 1962, Pakistan attacked Rann of Kutch (April 1965) and Kashmir (Aug–Sept 1965). PM Lal Bahadur Shastri ordered a counter-offensive marching near Lahore, ending in the Soviet-brokered Tashkent Agreement (Jan 1966)—where Shastri tragically passed away.",
          hinglishHook: "1965 Pak Attack -> Shastri Ji marched army toward Lahore -> Jan 1966 Tashkent Pact (Kosygin)!",
          narrationTag: "1965 War & Tashkent",
          hinglishNarration:
            "1965 mein Pakistan ne Kutch aur Kashmir par attack kiya, par PM Lal Bahadur Shastri ke leadership mein Indian army Lahore border tak pahunch gayi! January 1966 mein Soviet Union ne Tashkent Agreement karwaya.",
        },
        {
          id: "hs-ps11-1971",
          label: "1971 Bangladesh War & Indo-Soviet Treaty",
          dateOrPeriod: "Aug–Dec 1971 & 1972",
          keywords: ["1971 20-Year USSR Treaty", "US–Pak–China Axis", "16 Dec Surrender (93,000 POWs)", "1972 Shimla Agreement"],
          primarySource: "August 1971 Indo-Soviet Treaty & July 1972 Shimla Agreement",
          examSummary:
            "Confronting a US–Pakistan–China axis during the 1971 East Pakistan refugee crisis, Indira Gandhi signed a 20-year Treaty of Peace and Friendship with the USSR (Aug 1971), decisively won the Dec 1971 war (93,000 Pakistani soldiers surrendered), and signed the 1972 Shimla Agreement with Zulfikar Bhutto.",
          hinglishHook: "Aug 1971 USSR 20-Yr Treaty (US-China-Pak axis counter) -> Dec 1971 93,000 Surrender -> 3 July 1972 Shimla Agreement!",
          narrationTag: "1971 Victory & Shimla",
          hinglishNarration:
            "1971 mein US-China-Pakistan axis ko counter karne ke liye Indira Gandhi ne August 1971 mein USSR se 20-saal ki Treaty sign ki! December 1971 mein 93,000 Pak troops ne surrender kiya aur 1972 Shimla Agreement hua.",
        },
      ],
      keyTerms: [
        { term: "Panchsheel (1954)", definition: "Five Principles of Peaceful Coexistence signed by Nehru and Zhou Enlai on 29 April 1954." },
        { term: "Shimla Agreement (1972)", definition: "Bilateral peace pact signed by Indira Gandhi and Zulfikar Ali Bhutto committing both nations to resolve disputes peacefully." },
      ],
      importantDates: [
        { date: "1954 / Oct 1962", event: "Panchsheel signed (1954); Sino-Indian War (Oct–Nov 1962)" },
        { date: "1966 / 1971 / 1972", event: "Tashkent (Jan 1966); 20-Yr Soviet Treaty & 1971 War; Shimla Pact (July 1972)" },
      ],
      primarySources: ["Panchsheel Declaration", "1971 Indo-Soviet Treaty", "Shimla Pact (1972)"],
      hinglishRecallHook: "1954 Panchsheel -> 1962 China Shock -> 1965/66 Shastri Tashkent -> 1971 USSR Treaty + Dec Victory -> 1972 Shimla!",
      fiveMarkQuestion: "Explain the causes and far-reaching consequences of the 1962 Sino-Indian War.",
      fiveMarkIntro: "Despite initial Panchsheel warmth in 1954, territorial disputes and Tibet fractured Sino-Indian relations by 1962.",
      fiveMarkPoints: [
        "Tibet & Dalai Lama Asylum: China's 1950 takeover of Tibet and India granting asylum to the Dalai Lama (1959) sparked Chinese distrust.",
        "Border Disputes: Unresolved boundary claims over Aksai Chin (Ladakh) and NEFA (Arunachal Pradesh) plus China's strategic highway.",
        "October 1962 Attack: Rapid Chinese advances inflicted humiliating military losses before China declared a unilateral ceasefire.",
        "Political Fallout: Top commanders resigned, Defence Minister V.K. Krishna Menon stepped down, and Nehru's government faced its first no-confidence motion.",
        "Ideological & Strategic Shift: Split the CPI in 1964 (pro-China vs pro-USSR), prompted Nagaland/North-East statehood reorganisations, and accelerated defence modernisation.",
      ],
      fiveMarkConclusion: "The 1962 shock ended early diplomatic idealism and reshaped India's security doctrine permanently.",
    },
    {
      id: "ps11-t3-nuclear-post91",
      number: 3,
      title: "India's Nuclear Policy & Post-1991 Shifts",
      subtitle: "Homi Bhabha, NPT Rejection, Pokhran I (1974) & II (1998) & US–India Ties",
      timeframe: "1940s–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps11-nuclear-74",
          label: "Homi Bhabha, NPT Boycott & Pokhran I (1974)",
          dateOrPeriod: "1940s–1974 CE",
          keywords: ["Homi J. Bhabha", "NPT (1968 Discriminatory)", "May 1974 Pokhran I", "'Peaceful Nuclear Explosion'"],
          primarySource: "1974 Pokhran Statement & India's NPT Objection Record",
          examSummary:
            "Started in the late 1940s under Homi J. Bhabha for peaceful energy, India's nuclear push accelerated after China tested nukes (Oct 1964). Calling the 1968 NPT discriminatory (allowing 5 nuclear powers while banning others), India conducted its first 'peaceful nuclear explosion' in May 1974.",
          hinglishHook: "Homi Bhabha (Energy) + 1964 China Nuke + 1968 NPT Rejected ('Nuclear Apartheid') -> May 1974 Pokhran I!",
          narrationTag: "Pokhran I & NPT Refusal",
          hinglishNarration:
            "Homi Bhabha ke vision se start hua nuclear program 1964 mein China ke test ke baad strategic bana! India ne 1968 ki discriminatory NPT aur CTBT reject karke May 1974 mein pehla nuclear explosion kiya.",
        },
        {
          id: "hs-ps11-1998",
          label: "Pokhran II (1998) & 'No First Use' Doctrine",
          dateOrPeriod: "May 1998 CE",
          keywords: ["Pokhran II (May 1998)", "Pakistan Chagai Tests", "No First Use (NFU)", "Credible Minimum Deterrence"],
          primarySource: "1998 Vajpayee Government Nuclear Doctrine",
          examSummary:
            "Rejecting CTBT (1995), India tested nuclear weapons in May 1998 (followed soon by Pakistan's Chagai tests). Amid global sanctions, India affirmed 'No First Use' (NFU), civilian control, credible minimum deterrence, and support for verifiable global disarmament.",
          hinglishHook: "May 1998 Pokhran II -> Global sanctions -> India's Doctrine: 'No First Use' + Credible Minimum Deterrence!",
          narrationTag: "Pokhran II & NFU Doctrine",
          hinglishNarration:
            "May 1998 mein India ne Pokhran II tests kiye aur Pakistan ne bhi test kiya! Sanctions ke beech India ne clear declare kiya: humara doctrine 'No First Use' aur 'Credible Minimum Deterrence' hai.",
        },
        {
          id: "hs-ps11-post91",
          label: "Post-Cold War Foreign Policy Reorientation",
          dateOrPeriod: "1991–Present",
          keywords: ["Loss of USSR Anchor", "Pro-US & Civil Nuclear Deal", "Israel & Look/Act East", "Multi-Alignment"],
          primarySource: "Post-1991 Economic & Indo-US Strategic Partnership Statements",
          examSummary:
            "After the USSR collapsed (1991), economic interests reshaped foreign policy: India built warm strategic/civil-nuclear ties with the US, normalized relations with Israel (1992), launched Look/Act East with ASEAN, and pursued multi-alignment across BRICS, Russia, and Europe.",
          hinglishHook: "Post-1991 = Economic Interests drive diplomacy! Warm US ties + 1992 Israel + Act East + BRICS Multi-Alignment!",
          narrationTag: "Post-1991 Shifts",
          hinglishNarration:
            "1991 mein USSR ke jaane ke baad India ki foreign policy practical economic interests par shift hui — US ke saath strategic ties, Israel se diplomatic relations aur Act East sab isi ka part hain!",
        },
      ],
      keyTerms: [
        { term: "No First Use (NFU)", definition: "India's pledge never to initiate nuclear strikes against any state, reserving nukes strictly for retaliation." },
        { term: "NPT (1968) / CTBT", definition: "Nuclear non-proliferation treaties India refused to sign as discriminatory toward non-P5 nations." },
      ],
      importantDates: [
        { date: "May 1974 / May 1998", event: "India's Pokhran I (1974) and Pokhran II (1998) nuclear tests" },
      ],
      primarySources: ["India's Nuclear Doctrine (1998/2003)", "NPT & CTBT Objections"],
      hinglishRecallHook: "Bhabha -> 1968 NPT No -> 1974 Pokhran I -> 1998 Pokhran II (NFU) -> Post-1991 US/Israel/Act East!",
      fiveMarkQuestion: "Explain the evolution and core principles of India's nuclear policy.",
      fiveMarkIntro: "Starting in the late 1940s under Homi J. Bhabha, India's nuclear program evolved from peaceful energy research to credible strategic deterrence.",
      fiveMarkPoints: [
        "Peaceful Origins & Global Disarmament: Nehru advocated universal nuclear disarmament and peaceful atomic energy under Homi Bhabha.",
        "Rejection of NPT & CTBT: India refused to sign the 1968 NPT and 1995 CTBT as unequal treaties preserving a five-power monopoly.",
        "1974 Pokhran I: Following China's 1964 test, India conducted a 'peaceful nuclear explosion' in May 1974.",
        "1998 Pokhran II: Demonstrated operational nuclear weapons capability in May 1998 despite temporary international sanctions.",
        "Restrained Nuclear Doctrine: Anchored strictly in 'No First Use' (NFU), Credible Minimum Deterrence, and commitment to verifiable global disarmament.",
      ],
      fiveMarkConclusion: "India's nuclear consensus reflects broad domestic support across political parties for strategic autonomy.",
    },
  ]),

  "ps-12": buildTopicsFromSpecs([
    {
      id: "ps12-t1-succession-1967",
      number: 1,
      title: "Succession Crisis & The 1967 'Political Earthquake'",
      subtitle: "Shastri → Indira Gandhi, 1967 Non-Congressism (Lohia) & Defections ('Aya Ram, Gaya Ram')",
      timeframe: "1964–1967 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps12-succession",
          label: "Two Smooth Successions: Shastri (1964) & Indira (1966)",
          dateOrPeriod: "1964–1966 CE",
          keywords: ["Dangerous Decade", "Shastri ('Jai Jawan, Jai Kisan')", "Indira vs Morarji Desai", "Syndicate Backing"],
          primarySource: "1964 & 1966 Congress Parliamentary Party Ballot Records",
          examSummary:
            "Disproving fears of coup chaos in the 'dangerous decade', Kamaraj and senior Syndicate bosses smoothly elected Lal Bahadur Shastri (1964, slogan 'Jai Jawan, Jai Kisan'). After Shastri's 1966 death, Indira Gandhi defeated Morarji Desai in a secret ballot—picked by Syndicate seniors hoping she would rely on them!",
          hinglishHook: "1964 Shastri ('Jai Jawan Jai Kisan') -> 1966 Indira defeated Morarji (Syndicate thought she'd be a puppet — par ulta pad gaya)!",
          narrationTag: "1964 & 1966 Successions",
          hinglishNarration:
            "1964 mein Nehru ke baad Shastri ji aur 1966 mein Indira Gandhi peacefully PM banin! Syndicate bosses ne socha Indira inexperienced hain aur unki baat manengi — par Indira ne apna independent leadership dikhaya!",
        },
        {
          id: "hs-ps12-1967",
          label: "The 1967 'Political Earthquake' & Non-Congressism",
          dateOrPeriod: "Feb 1967 Elections",
          keywords: ["Rupee Devaluation & Price Rise", "Rammanohar Lohia ('Non-Congressism')", "Lost 9 States", "DMK Clean Sweep (Madras)"],
          primarySource: "1967 Fourth General Election Results across States & Lok Sabha",
          examSummary:
            "Hit by monsoon failure, wars, price rise, and rupee devaluation, Congress scraped a thin Lok Sabha majority (283 seats) while losing 9 major states (including Kamaraj and Atulya Ghosh themselves!) to united opposition SVD coalitions coined 'Non-Congressism' by Lohia, plus DMK's single-party win in Madras.",
          hinglishHook: "1967 = 'Political Earthquake'! Lohia's 'Non-Congressism' -> Congress lost 9 States + SVD Coalitions + DMK won Madras!",
          narrationTag: "1967 Election Earthquake",
          hinglishNarration:
            "1967 elections ko 'Political Earthquake' kaha gaya! Economic crisis ke beech Rammanohar Lohia ke 'Non-Congressism' formula se opposition unite hua aur Congress 9 states mein haar gayi — Madras mein DMK akeli jeeti!",
        },
        {
          id: "hs-ps12-defections",
          label: "SVD Coalitions & 'Aya Ram, Gaya Ram'",
          dateOrPeriod: "1967–1969 Defections",
          keywords: ["Samyukt Vidhayak Dal (SVD)", "Haryana MLA Gaya Lal", "Aya Ram, Gaya Ram", "Anti-Defection Need"],
          primarySource: "1967 Haryana Assembly Floor-Crossing Episode",
          examSummary:
            "Losing majorities birthed patchwork Samyukt Vidhayak Dal (SVD) coalitions uniting Communists and Jana Sangh—and infamous floor-crossing exemplified by Haryana MLA Gaya Lal switching parties thrice in a fortnight ('Aya Ram, Gaya Ram')!",
          hinglishHook: "1967 Haryana MLA Gaya Lal changed party 3 times in 15 days -> Famous phrase 'Aya Ram, Gaya Ram'!",
          narrationTag: "Coalitions & Defections",
          hinglishNarration:
            "1967 ke baad states mein unstable SVD coalition governments banin — aur Haryana ke MLA Gaya Lal ne 15 din mein teen baar party badalkar famous phrase 'Aya Ram, Gaya Ram' de diya!",
        },
      ],
      keyTerms: [
        { term: "Non-Congressism", definition: "Strategy coined by Rammanohar Lohia uniting ideologically diverse opposition parties purely to defeat Congress." },
        { term: "Aya Ram, Gaya Ram", definition: "Phrase describing frequent opportunistic party defections by legislators after the 1967 elections." },
      ],
      importantDates: [
        { date: "1964 / 1966 / 1967", event: "Shastri PM (1964); Indira Gandhi PM (1966); 4th General Elections Earthquake (1967)" },
      ],
      primarySources: ["ECI 1967 Results", "Lohia's Non-Congressism Speeches"],
      hinglishRecallHook: "1964 Shastri -> 1966 Indira vs Morarji -> 1967 Earthquake (9 States lost, DMK Madras, SVD) -> Gaya Lal 'Aya Ram Gaya Ram'!",
      fiveMarkQuestion: "Why were the 1967 General Elections described as a 'political earthquake' in Indian politics?",
      fiveMarkIntro: "Held amid severe economic distress after Shastri's death and two wars, the February 1967 elections shattered uninterrupted Congress hegemony.",
      fiveMarkPoints: [
        "Sharp Decline in Majority: Congress returned to power at the Centre with its lowest Lok Sabha tally and vote share since 1952.",
        "Stalwarts Defeated: Prominent Syndicate heavyweights including K. Kamaraj, S.K. Patil, Atulya Ghosh, and K.B. Sahay lost their seats.",
        "Loss of Nine States: Congress failed to win majorities in 7 states and lost 2 more via defections (Punjab, UP, Bihar, WB, Odisha, Kerala, Madras, etc.).",
        "Era of SVD Coalitions: Ideologically opposed parties forged Samyukt Vidhayak Dal coalitions following Lohia's 'Non-Congressism'.",
        "DMK's Landmark Victory: DMK became the first non-Congress regional party to form a single-party majority government (Madras).",
      ],
      fiveMarkConclusion: "The 1967 verdict permanently ended single-party invincibility and inaugurated India's coalition and regional politics.",
    },
    {
      id: "ps12-t2-split-1969",
      number: 2,
      title: "1969 Congress Split: Syndicate vs Indira",
      subtitle: "Ten-Point Programme, 1969 Presidential Election & Congress (O) vs Congress (R)",
      timeframe: "1967–1970 CE",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps12-syndicate",
          label: "The Syndicate vs Indira's Left Turn",
          dateOrPeriod: "1967–1969 CE",
          keywords: ["K. Kamaraj & Syndicate", "Ten-Point Programme (1967)", "14 Banks Nationalised (1969)", "Privy Purses Abolition"],
          primarySource: "1967 AICC Ten-Point Programme & July 1969 Bank Ordinance",
          examSummary:
            "Outflanking senior Syndicate leaders (Kamaraj, Nijalingappa, S.K. Patil, Sanjiva Reddy), Indira Gandhi adopted the Left-leaning Ten-Point Programme—removing Morarji Desai from Finance, nationalising 14 major banks (July 1969), and pushing Privy Purse abolition.",
          hinglishHook: "Indira's Masterstroke vs Syndicate: Left Turn! 14 Banks Nationalised (1969) + Morarji dropped + Privy Purses target!",
          narrationTag: "Syndicate vs Indira",
          hinglishNarration:
            "Senior Syndicate leaders se clash hone par Indira Gandhi ne bold Left turn liya — unhone Morarji Desai ko Finance se hata kar 14 major banks nationalise kiye aur Princes ke Privy Purses khatam karne ka bill laaya!",
        },
        {
          id: "hs-ps12-presidential",
          label: "1969 Presidential Drama: Sanjiva Reddy vs V.V. Giri",
          dateOrPeriod: "August 1969",
          keywords: ["N. Sanjiva Reddy (Official)", "V.V. Giri (Independent)", "'Conscience Vote'", "V.V. Giri Wins"],
          primarySource: "1969 Presidential Election & Nijalingappa's Whip",
          examSummary:
            "When Syndicate nominated Indira's rival N. Sanjiva Reddy for President despite her objections, Indira backed Vice-President V.V. Giri and called for a 'conscience vote' against party President Nijalingappa's whip—leading to V.V. Giri's dramatic upset victory!",
          hinglishHook: "Aug 1969 Climax: Syndicate picked Sanjiva Reddy; Indira ne V.V. Giri ke liye 'Conscience Vote' bola -> Giri WON!",
          narrationTag: "1969 Presidential Election",
          hinglishNarration:
            "August 1969 ke Presidential election mein Syndicate ne Sanjiva Reddy ko candidate banaya, par Indira ne 'Conscience Vote' ki appeal karke independent candidate V.V. Giri ko jeeta diya!",
        },
        {
          id: "hs-ps12-split",
          label: "Congress (O) vs Congress (R)",
          dateOrPeriod: "November 1969 Split",
          keywords: ["Indira Expelled (Nov 1969)", "Congress (O) — Organisation", "Congress (R) — Requisitionists", "CPI/DMK Support"],
          primarySource: "November 1969 AICC Split Resolutions",
          examSummary:
            "Expelling Indira in Nov 1969 formally split the party into Syndicate-led Congress (O) [Old/Organisation] and Indira-led Congress (R) [Requisitionists]. Indira stayed PM with CPI and DMK support before dissolving Parliament early in Dec 1970.",
          hinglishHook: "Nov 1969 Split: Syndicate = Congress (O) [Old]; Indira = Congress (R) [Requisitionists]!",
          narrationTag: "Formal 1969 Split",
          hinglishNarration:
            "November 1969 mein Congress do hisson mein toot gayi: Syndicate ki Congress (O) aur Indira ki Congress (R)! Indira ne CPI aur DMK ke support se minority government chalayi aur 1970 mein fresh elections call kiye.",
        },
      ],
      keyTerms: [
        { term: "The Syndicate", definition: "Informal group of powerful older state Congress bosses (Kamaraj, Nijalingappa, S.K. Patil, Reddy, Ghosh)." },
        { term: "Privy Purse", definition: "Annual tax-free hereditary allowance guaranteed to former Princely rulers upon accession (abolished via 26th Amendment, 1971)." },
      ],
      importantDates: [
        { date: "July / Aug / Nov 1969", event: "14 Banks nationalised (July); V.V. Giri elected President (Aug); Congress splits (Nov 1969)" },
      ],
      primarySources: ["1967 Ten-Point Programme", "1969 Presidential Poll Records"],
      hinglishRecallHook: "14 Banks + Privy Purses -> Aug 1969 V.V. Giri ('Conscience Vote') -> Nov 1969 Split: Congress (O) vs Congress (R)!",
      fiveMarkQuestion: "Explain the causes and events leading to the formal split of the Congress Party in 1969.",
      fiveMarkIntro: "Beneath personality clashes between Indira Gandhi and senior 'Syndicate' bosses lay sharp ideological disagreements over India's economic direction.",
      fiveMarkPoints: [
        "Syndicate Control vs Autonomy: Senior bosses expected Indira Gandhi to heed their advice, while she sought independent authority.",
        "Pro-Poor Policy Shift: She championed the Ten-Point Programme, nationalising 14 banks (July 1969) and ending Privy Purses, prompting Morarji Desai's exit.",
        "1969 Presidential Nomination: Syndicate forced rival N. Sanjiva Reddy as official candidate over Indira's objection.",
        "'Conscience Vote' Victory: Indira backed independent V.V. Giri and urged MPs/MLAs to vote by conscience, defeating Reddy.",
        "Formal Split (Nov 1969): Expelling Indira divided the party into Congress (Organisation) under Syndicate and Congress (Requisitionists) under Indira.",
      ],
      fiveMarkConclusion: "Indira framed the split as an ideological battle between conservative elites and pro-poor socialism.",
    },
    {
      id: "ps12-t3-1971-restoration",
      number: 3,
      title: "1971 'Garibi Hatao' Sweep & Restoration",
      subtitle: "Grand Alliance vs Indira, 352 Seats & How the 'New' Congress Differed",
      timeframe: "1971–1972 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps12-1971",
          label: "Grand Alliance vs 'Garibi Hatao' (1971)",
          dateOrPeriod: "March 1971 Elections",
          keywords: ["Grand Alliance ('Indira Hatao')", "'Garibi Hatao'", "352 / 518 Seats (375 w/ CPI)", "26th Amendment (1971)"],
          primarySource: "1971 Fifth Lok Sabha Election Verdict",
          examSummary:
            "Against the opposition 'Grand Alliance' (SSP, PSP, BJS, Swatantra, Congress-O) rallying behind 'Indira Hatao', Indira Gandhi countered with 'Garibi Hatao' (Remove Poverty)—winning 352/518 seats on her own (375 with CPI), sweeping 1972 state polls after the 1971 war victory, and abolishing Privy Purses.",
          hinglishHook: "1971 Battle: Grand Alliance ('Indira Hatao') vs Indira ('Garibi Hatao') -> Indira swept 352 Seats (Congress-O got 16)!",
          narrationTag: "1971 Landslide Victory",
          hinglishNarration:
            "1971 elections mein saare opposition ne 'Grand Alliance' banakar 'Indira Hatao' bola, par Indira ke 'Garibi Hatao' slogan ne poor, dalit, minority aur women votes jeet kar 352 seats ka massive sweep dilaya!",
        },
        {
          id: "hs-ps12-restored",
          label: "Was the Old Congress Restored or Reinvented?",
          dateOrPeriod: "Post-1971 Party Structure",
          keywords: ["Personalised Centralisation", "Weak Local Organs", "No Faction Absorption", "Narrower Social Reliance"],
          primarySource: "Rajni Kothari & Political Science Reassessment of 1971 Congress",
          examSummary:
            "Indira didn't restore Nehru's old decentralized 'Congress System'—she reinvented a new party! Unlike the old umbrella accommodating rival factions and local bosses, Congress (R) relied directly on one supreme leader's charisma ('Indira is India') with weak grassroots structures.",
          hinglishHook: "Reinvented, NOT Old Restored! Old = Factions + Local Bosses; New = Supreme Leader Charisma + Weak State Units!",
          narrationTag: "Nature of New Congress",
          hinglishNarration:
            "1971 ke baad Congress jeeti zaroor, par yeh Nehru wali purani Congress nahi thi! Ab power factions aur state bosses ke bajay ek single popular leader ke around centralised ho gayi thi.",
        },
        {
          id: "hs-ps12-tension",
          label: "Mounting Popular Expectations & Strains",
          dateOrPeriod: "1972–1974 Prelude",
          keywords: ["26th Amendment", "Oil Shock & Inflation", "Weak Institution Absorption", "Road to 1975"],
          primarySource: "1973–74 Economic & Institutional Tensions",
          examSummary:
            "With weakened party channels unable to mediate local demands, skyrocketing post-1971 war costs, oil price shocks, and unmet 'Garibi Hatao' promises soon pushed democratic dissatisfaction onto the streets rather than inside party halls.",
          hinglishHook: "High hopes ('Garibi Hatao') + Weak local party + 1973 Inflation = Streets protests leading toward 1975 Emergency!",
          narrationTag: "Strains on the System",
          hinglishNarration:
            "Grassroots party structure weak hone se public anger absorb nahi ho paaya — aur 1973 ki inflation ne streets agitation badha diya!",
        },
      ],
      keyTerms: [
        { term: "Garibi Hatao", definition: "Indira Gandhi's 1971 populist slogan rallying landless, dalit, minority, and women voters against the Grand Alliance." },
        { term: "Congress Restoration", definition: "Re-emergence of Congress dominance in 1971–72, though structurally centralised around one leader." },
      ],
      importantDates: [
        { date: "March 1971 / 1972", event: "Congress (R) wins 352 Lok Sabha seats (1971) and sweeps state polls (1972)" },
      ],
      primarySources: ["1971 Election Manifestos", "26th Constitutional Amendment (1971)"],
      hinglishRecallHook: "Grand Alliance ('Indira Hatao') vs 'Garibi Hatao' -> 352 Seats (1971) -> Reinvented Centralised Congress!",
      fiveMarkQuestion: "In what ways was the Congress Party restored in 1971–72 fundamentally different from the old 'Congress System'?",
      fiveMarkIntro: "Although Indira Gandhi's 1971–72 landslides restored Congress's electoral supremacy, the party's internal character changed drastically.",
      fiveMarkPoints: [
        "Supreme Leader vs Collective Bosses: Replaced collective Syndicate/state-boss leadership with intense personal loyalty to Indira Gandhi.",
        "Absence of Factional Accommodation: Unlike the 1950s umbrella absorbing diverse groups, dissenters were sidelined rather than balanced.",
        "Weak Local Organisation: Grassroots state and district units declined, leaving elections reliant on central waves.",
        "Focused Populist Base: Relied heavily on targeted mobilization of poor, minorities, Dalits, Adivasis, and women via 'Garibi Hatao'.",
        "Reduced Capacity to Absorb Dissent: Fewer institutional feedback channels meant unmet economic grievances later erupted into street protests.",
      ],
      fiveMarkConclusion: "Indira Gandhi restored Congress's dominance by transforming—rather than reviving—its original democratic structure.",
    },
  ]),

  "ps-13": buildTopicsFromSpecs([
    {
      id: "ps13-t1-background",
      number: 1,
      title: "Crisis Build-up: Gujarat, Bihar & Railway Strike",
      subtitle: "1973–74 Inflation, Navnirman & JP Movement, 1974 Strike & Kesavananda Bharati",
      timeframe: "1973–June 1975",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps13-movements",
          label: "Gujarat Navnirman & Bihar JP Movement (1974)",
          dateOrPeriod: "Jan–Mar 1974",
          keywords: ["1973–74 Inflation (23–30%)", "Gujarat Students", "Bihar Students + J.P. Narayan", "'Total Revolution'"],
          primarySource: "Jayaprakash Narayan's 1974 'Total Revolution' (Sampoorna Kranti) Speeches",
          examSummary:
            "Amid 1971 war costs, 1973 oil shocks, and 23–30% inflation, students protested in Gujarat (Jan 1974, toppling the CM) and Bihar (Mar 1974), where veteran leader Jayaprakash Narayan (JP) took command demanding non-violent 'Total Revolution' across society and politics.",
          hinglishHook: "1974 = Inflation 30% -> Gujarat Student Protest -> Bihar Student Protest led by J.P. Narayan ('Total Revolution')!",
          narrationTag: "Gujarat & Bihar Agitations",
          hinglishNarration:
            "1973–74 mein mehengai 30 percent tak pahunch gayi! Jan 1974 mein Gujarat aur March 1974 mein Bihar ke students ne protest kiya, jahan Jayaprakash Narayan ne 'Sampoorna Kranti' (Total Revolution) ki call di.",
        },
        {
          id: "hs-ps13-strike",
          label: "1974 All-India Railway Strike & Kesavananda",
          dateOrPeriod: "1973 & May 1974",
          keywords: ["George Fernandes", "May 1974 Railway Strike (20 Days)", "Kesavananda Bharati (1973)", "A.N. Ray Supersession"],
          primarySource: "1973 Basic Structure Ruling & May 1974 Railway Strike Archives",
          examSummary:
            "Tensions escalated as George Fernandes led a 20-day nationwide Railway Strike (May 1974) crushed via army/arrests. Simultaneously, Executive–Judiciary clashes peaked after the 1973 Kesavananda Bharati 'Basic Structure' ruling, when govt bypassed three senior judges to appoint A.N. Ray as CJI!",
          hinglishHook: "1973 Kesavananda ('Basic Structure' + A.N. Ray supersession) + May 1974 Railway Strike (George Fernandes, 20 days)!",
          narrationTag: "Judiciary Clash & Strike",
          hinglishNarration:
            "1973 mein Supreme Court ne Kesavananda Bharati case mein 'Basic Structure' rule diya aur govt ne 3 senior judges ko supersede karke A.N. Ray ko CJI banaya! May 1974 mein George Fernandes ne 20-day Railway Strike chalayi.",
        },
        {
          id: "hs-ps13-allahabad",
          label: "12 June 1975 Allahabad High Court Verdict",
          dateOrPeriod: "12 June 1975",
          keywords: ["Raj Narain Petition", "Justice Jagmohan Lal Sinha", "Invalidated 1971 Election", "25 June Ramlila Rally"],
          primarySource: "Allahabad HC Verdict (12 June 1975) & Supreme Court Conditional Stay (24 June)",
          examSummary:
            "On 12 June 1975, Justice Jagmohan Lal Sinha of Allahabad High Court upheld Raj Narain's plea, invalidating Indira Gandhi's 1971 Rae Bareli election over using govt official Yashpal Kapoor. When SC gave only a conditional stay (24 June) and JP held a massive 25 June Ramlila rally demanding resignation, Emergency struck!",
          hinglishHook: "12 June 1975 Allahabad HC (Justice Sinha) invalidates Indira's seat -> 25 June JP Rally -> Midnight 25 June EMERGENCY!",
          narrationTag: "12 June Verdict",
          hinglishNarration:
            "12 June 1975 ko Allahabad High Court ke Justice Sinha ne Raj Narain ke case mein Indira Gandhi ka election invalid kar diya! 25 June ko JP ki Ramlila rally ke baad ussi raat Emergency lag gayi.",
        },
      ],
      keyTerms: [
        { term: "Total Revolution (Sampoorna Kranti)", definition: "Jayaprakash Narayan's 1974 call for social, political, and ethical transformation to build true democracy." },
        { term: "Basic Structure Doctrine (1973)", definition: "Supreme Court ruling in Kesavananda Bharati barring Parliament from altering core constitutional principles." },
      ],
      importantDates: [
        { date: "1973 / May 1974", event: "Kesavananda ruling & CJI supersession (1973); Railway Strike (May 1974)" },
        { date: "12 / 25 June 1975", event: "Allahabad HC verdict (12 June); National Emergency declared (25 June 1975)" },
      ],
      primarySources: ["Kesavananda Bharati (1973)", "Allahabad HC Judgment (12 June 1975)"],
      hinglishRecallHook: "1973 Kesavananda -> 1974 Gujarat/Bihar (JP) + Railway Strike -> 12 June Allahabad HC -> 25 June Emergency!",
      fiveMarkQuestion: "Explain the economic, political, and judicial factors that led to the declaration of Emergency in June 1975.",
      fiveMarkIntro: "Proclaimed on the night of 25 June 1975 under Article 352 ('internal disturbance'), the Emergency grew out of deep multi-front crises.",
      fiveMarkPoints: [
        "Severe Economic Crisis: Post-1971 refugee/war spending, 1973 oil shock, industrial slowdown, and 23–30% inflation fueled public distress.",
        "Student & JP Movements (1974): Navnirman in Gujarat and Jayaprakash Narayan's 'Total Revolution' in Bihar mobilized widespread anti-government marches.",
        "1974 Railway Strike: George Fernandes's 20-day nationwide strike exposed deep labour unrest and coercive state response.",
        "Executive–Judiciary Confrontation: Following the 1973 Kesavananda Bharati ruling, bypassing three senior judges for CJI A.N. Ray soured constitutional trust.",
        "Allahabad HC Verdict (12 June 1975): Invalidated Indira Gandhi's 1971 election, triggering JP's 25 June Ramlila rally demanding army/police disobedience.",
      ],
      fiveMarkConclusion: "Indira Gandhi cited JP's rally and opposition paralysis as threats to internal stability when invoking Article 352.",
    },
    {
      id: "ps13-t2-emergency-1975",
      number: 2,
      title: "Inside the Emergency (1975–77) & Shah Commission",
      subtitle: "Art. 352, Press Censorship, 42nd Amendment, Preventive Detention & Excesses",
      timeframe: "25 June 1975 – March 1977",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps13-declaration",
          label: "Midnight Arrests, Press Censorship & Bans",
          dateOrPeriod: "25 June 1975 Onwards",
          keywords: ["Article 352 (Fakhruddin Ali Ahmed)", "Press Censorship", "RSS & Jamaat-e-Islami Banned", "Fundamental Rights Suspended"],
          primarySource: "Presidential Proclamation (25 June 1975) & Indian Express Blank Editorial",
          examSummary:
            "On 25 June 1975 night, President Fakhruddin Ali Ahmed signed Article 352; Delhi's newspaper presses had electricity cut while opposition leaders were arrested. Fundamental Rights were suspended, RSS and Jamaat-e-Islami banned, and press censorship met protests like Indian Express blank editorials.",
          hinglishHook: "25 June Night: Art 352 (President F.A. Ahmed) -> Press power cut + Censorship + Leaders jailed + Rights suspended!",
          narrationTag: "Proclamation & Censorship",
          hinglishNarration:
            "25 June raat President Fakhruddin Ali Ahmed ne Article 352 sign kiya! Newspapers ki electricity kaati gayi, opposition leaders arrest hue, aur Indian Express ne protest mein blank editorials print kiye!",
        },
        {
          id: "hs-ps13-42nd",
          label: "42nd Amendment & ADM Jabalpur Habeas Corpus",
          dateOrPeriod: "1976 Constitutional Changes",
          keywords: ["42nd Amendment (1976)", "LS Term 5 → 6 Years", "ADM Jabalpur (1976)", "1.11 Lakh Arrests"],
          primarySource: "42nd Amendment Act & April 1976 Supreme Court Habeas Corpus Ruling",
          examSummary:
            "In April 1976, the Supreme Court controversially ruled in ADM Jabalpur that citizens couldn't move courts for Fundamental Rights during Emergency—while the sweeping 42nd Amendment (1976) barred courts from hearing PM/President election disputes and extended Lok Sabha terms from 5 to 6 years.",
          hinglishHook: "1976 Double Blow: ADM Jabalpur (No Habeas Corpus!) + 42nd Amendment (LS 5->6 yrs, Election courts barred)!",
          narrationTag: "Legal & Judicial Shock",
          hinglishNarration:
            "1976 mein 42nd Amendment ne Lok Sabha term 5 se 6 saal kar diya aur court powers kam kiye — aur ADM Jabalpur case mein Supreme Court ne kaha Emergency mein right to life petition bhi suspend rahegi!",
        },
        {
          id: "hs-ps13-shah",
          label: "20-Point Programme vs Shah Commission Excesses",
          dateOrPeriod: "1977 Inquiry Findings",
          keywords: ["20-Point Programme", "Sanjay Gandhi", "Turkman Gate Demolitions", "Forced Sterilisation (Shah Commission)"],
          primarySource: "Justice J.C. Shah Commission of Inquiry Report (1978)",
          examSummary:
            "While supporters praised the 20-Point Programme (land reform, bonded labour abolition) and brief administrative efficiency, the 1977 Shah Commission exposed extra-constitutional power wielded by Sanjay Gandhi—including 111,000+ preventive arrests, Turkman Gate demolitions, and coerced mass sterilisations.",
          hinglishHook: "Shah Commission (1977) Findings: Extra-constitutional power (Sanjay Gandhi) + 1.1 Lakh arrests + Turkman Gate + Forced Sterilisation!",
          narrationTag: "Shah Commission Findings",
          hinglishNarration:
            "1977 mein bani Shah Commission report ne expose kiya ki Sanjay Gandhi bina kisi post ke power chala rahe the — 1 lakh se zyada preventive arrests, Turkman Gate demolitions aur forced sterilisation huge excesses the!",
        },
      ],
      keyTerms: [
        { term: "Preventive Detention", definition: "Arresting individuals on suspicion of possible future offence without trial (~1,11,000 arrested during 1975–77)." },
        { term: "Shah Commission (1977)", definition: "Inquiry chaired by retired CJI J.C. Shah investigating abuses of power during the 1975–77 Emergency." },
      ],
      importantDates: [
        { date: "25 June 1975 / 1976", event: "Emergency proclaimed; 42nd Amendment & ADM Jabalpur ruling (1976)" },
        { date: "May 1977", event: "Janata Government appoints Justice J.C. Shah Commission" },
      ],
      primarySources: ["Shah Commission Report (1978)", "42nd Amendment Act (1976)"],
      hinglishRecallHook: "25 June 1975 Art 352 -> Censorship + ADM Jabalpur + 42nd Amend (5->6) -> Shah Commission (1.1L arrests/Sterilisation)!",
      fiveMarkQuestion: "Analyse the major consequences and lessons of the 1975–77 Emergency as revealed by the Shah Commission.",
      fiveMarkIntro: "Lasting 21 months (June 1975–March 1977), India's Emergency tested constitutional checks and civil liberties severely.",
      fiveMarkPoints: [
        "Suspension of Civil Liberties: Over 111,000 people were detained without trial while press censorship silenced newspapers.",
        "Constitutional Centralisation: The 42nd Amendment extended legislative terms (5→6 years) and curtailed judicial review.",
        "Extra-Constitutional Abuses (Shah Commission): Sanjay Gandhi directed forced sterilisations and Turkman Gate demolitions without official office.",
        "Democratic Resilience Lesson: Despite repression, free elections returned swiftly in 1977—proving democracy cannot be permanently suppressed.",
        "44th Amendment Safeguards: Post-1977 reforms changed 'internal disturbance' to 'armed rebellion', required written Cabinet advice, and protected Articles 20–21.",
      ],
      fiveMarkConclusion: "The Emergency permanently strengthened constitutional safeguards and civil-liberties awareness across India.",
    },
    {
      id: "ps13-t3-janata-1977",
      number: 3,
      title: "1977 Lok Sabha Verdict & Janata Experiment",
      subtitle: "Janata Party ('Save Democracy'), Morarji Desai, Mandal Commission & 1980 Comeback",
      timeframe: "1977–1980 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps13-1977",
          label: "March 1977 Mandate: First Non-Congress Govt",
          dateOrPeriod: "March 1977",
          keywords: ["Janata Party (JP Symbol)", "'Save Democracy'", "Congress 154 Seats (Zero UP/Bihar)", "Southern Contrast"],
          primarySource: "1977 Sixth Lok Sabha Election Verdict",
          examSummary:
            "Unexpectedly calling polls in Jan 1977, Indira Gandhi faced united opposition merged into the Janata Party ('Save Democracy'). Congress crashed to 154 seats—winning ZERO in UP, Bihar, Haryana, and Delhi (Indira & Sanjay lost!), though sweeping South India where Emergency excesses were lighter.",
          hinglishHook: "1977 Verdict: Janata + Allies = 330 Seats! Congress 154 (ZERO in UP/Bihar, Indira lost Rae Bareli — par South India saved Congress)!",
          narrationTag: "1977 Mandate & North–South",
          hinglishNarration:
            "1977 ke surprise elections mein Janata Party ne 'Save Democracy' ke naam par North India sweep kiya! Congress ko UP aur Bihar mein zero seats milin, par South India ne Congress ko support diya.",
        },
        {
          id: "hs-ps13-janata-split",
          label: "Why the Janata Government Collapsed (1977–79)",
          dateOrPeriod: "1977–1979 CE",
          keywords: ["Morarji vs Charan Singh vs Jagjivan", "No Common Programme", "18-Month Collapse", "44th Amendment & Mandal"],
          primarySource: "1978–79 Janata Split & 44th Constitutional Amendment",
          examSummary:
            "Despite passing the landmark 44th Amendment (hardening Emergency rules) and appointing the Mandal Commission (1978), the Janata Party lacked shared ideology and fractured over PM ambitions (Morarji Desai, Charan Singh, Jagjivan Ram), falling in just 18 months.",
          hinglishHook: "Janata Pros = 44th Amendment + Mandal Commission; Fatal Flaw = PM Power Struggle (Morarji vs Charan Singh -> Fell in 18 months)!",
          narrationTag: "Janata Collapse (1979)",
          hinglishNarration:
            "Janata govt ne 44th Amendment aur Mandal Commission jaise great steps liye, par Morarji Desai, Charan Singh aur Jagjivan Ram ke beech PM tug-of-war se sirf 18 months mein government gir gayi!",
        },
        {
          id: "hs-ps13-1980",
          label: "1980 Mid-Term Return & Anti-Unstable Vote",
          dateOrPeriod: "Jan 1980 Elections",
          keywords: ["Charan Singh Minority Govt", "Jan 1980 (353 Seats)", "Mandate Against Instability", "Party System Shift"],
          primarySource: "January 1980 Seventh Lok Sabha Results",
          examSummary:
            "After Charan Singh's 4-month Congress-backed government fell, voters punished squabbling coalitions in Jan 1980—returning Indira Gandhi with 353 seats and teaching coalitions that 'non-Congressism' alone cannot govern without ideological cohesion.",
          hinglishHook: "Jan 1980 Comeback: Janata fight se tang aakar voters ne Indira ko phir 353 seats di — lesson: Unstable coalitions get punished!",
          narrationTag: "1980 Return & Lesson",
          hinglishNarration:
            "Charan Singh govt girne ke baad January 1980 ke mid-term polls mein voters ne instability ko reject karke Indira Gandhi ko 353 seats ke saath wapas power mein bheja!",
        },
      ],
      keyTerms: [
        { term: "44th Amendment (1978)", definition: "Replaced 'internal disturbance' with 'armed rebellion', mandated written Cabinet advice for Emergency, and protected Articles 20–21." },
        { term: "Janata Party (1977)", definition: "First non-Congress national ruling coalition formed by merging Congress (O), BJS, BLD, Socialist Party, and CFD." },
      ],
      importantDates: [
        { date: "Mar 1977 / 1978", event: "Janata Party forms first non-Congress Union Govt (1977); 44th Amendment & Mandal Commission (1978)" },
        { date: "Jan 1980", event: "Indira Gandhi returns with 353 Lok Sabha seats" },
      ],
      primarySources: ["1977 & 1980 Lok Sabha Election Data", "44th Amendment Act (1978)"],
      hinglishRecallHook: "1977 Janata (330 vs 154, North-South divide) -> 44th Amend + Mandal -> 18-Mo Split -> Jan 1980 Indira 353!",
      fiveMarkQuestion: "Explain the factors behind the Janata Party's historic victory in 1977 and its rapid collapse by 1979.",
      fiveMarkIntro: "The March 1977 election produced India's first non-Congress central government, yet internal contradictions swiftly undid its mandate.",
      fiveMarkPoints: [
        "1977 Victory — Anti-Emergency Referendum: Voters across North India punished censorship, preventive arrests, and forced sterilisations.",
        "United Opposition Front: Merger into the Janata Party under JP's moral umbrella prevented opposition vote-splitting.",
        "North–South Divergence: Congress lost every seat in UP and Bihar yet retained strong support in southern states.",
        "Reasons for Collapse: Lacked common economic/social direction beyond opposing Indira, sparking fierce PM rivalry (Morarji vs Charan Singh vs Jagjivan Ram).",
        "1980 Midterm Verdict: Failing within 28 months alienated voters, returning Indira Gandhi with 353 seats.",
      ],
      fiveMarkConclusion: "1977 proved Indian voters reject authoritarianism, while 1980 proved they equally punish fractious instability.",
    },
  ]),

  "ps-14": buildTopicsFromSpecs([
    {
      id: "ps14-t1-kashmir-punjab",
      number: 1,
      title: "Jammu & Kashmir (Art. 370) & Punjab Accord (1985)",
      subtitle: "1947 Accession, 1953–74, 2019 Reorganisation & Anandpur Sahib to Rajiv–Longowal",
      timeframe: "1947–2019 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps14-kashmir",
          label: "J&K: Accession, Article 370 & 2019 Act",
          dateOrPeriod: "1947–2019 CE",
          keywords: ["Maharaja Hari Singh (Oct 1947)", "Sheikh Abdullah", "Article 370 / 35A", "Aug 2019 Two UTs"],
          primarySource: "1947 Instrument of Accession, 1974 Indira–Abdullah Accord & 2019 J&K Reorganisation Act",
          examSummary:
            "Invaded by Pakistan-backed tribesmen in Oct 1947, Hari Singh signed the Instrument of Accession, granting special status under Article 370. Amid 1953–89 turbulence and cross-border militancy, Parliament abolished J&K's special status on 5 August 2019, reorganizing it into two UTs: J&K and Ladakh.",
          hinglishHook: "Oct 1947 Accession -> Art 370 Special Status -> 1974 Indira-Sheikh Pact -> 5 Aug 2019: 2 UTs (J&K & Ladakh)!",
          narrationTag: "Jammu & Kashmir Trajectory",
          hinglishNarration:
            "October 1947 mein tribal invasion ke baad J&K ka Instrument of Accession sign hua aur Article 370 mila! Decades of militancy ke baad 5 August 2019 ko special status hata kar J&K aur Ladakh do UTs banaye gaye.",
        },
        {
          id: "hs-ps14-punjab-roots",
          label: "Punjab: 1966 Suba, Anandpur Sahib & Blue Star",
          dateOrPeriod: "1966–1984 CE",
          keywords: ["1966 Punjab/Haryana Split", "Anandpur Sahib Resolution (1973)", "Operation Blue Star (June 1984)", "1984 Anti-Sikh Violence"],
          primarySource: "1973 Anandpur Sahib Resolution & June 1984 Statements",
          examSummary:
            "Carved linguistically in 1966 (missing Chandigarh), Akali Dal passed the 1973 Anandpur Sahib Resolution seeking federal autonomy. Militant radicalism under Bhindranwale turning the Golden Temple into a fortress triggered Operation Blue Star (June 1984), Indira Gandhi's assassination (31 Oct 1984), and anti-Sikh pogroms.",
          hinglishHook: "1966 Linguistic Punjab -> 1973 Anandpur Sahib (Federalism) -> June 1984 Blue Star -> 31 Oct 1984 Indira Assassination!",
          narrationTag: "Punjab Crisis (1973–84)",
          hinglishNarration:
            "1966 mein linguistic Punjab bana par Chandigarh issue pending raha. 1973 Anandpur Sahib Resolution ke baad militancy badhi, jiska tragic peak June 1984 Operation Blue Star aur 31 Oct 1984 ko hua.",
        },
        {
          id: "hs-ps14-punjab-accord",
          label: "Rajiv–Longowal Punjab Accord (July 1985)",
          dateOrPeriod: "24 July 1985",
          keywords: ["Rajiv–Longowal Accord (1985)", "Chandigarh Transfer Promise", "River Water Tribunal", "1992/1997 Normalcy"],
          primarySource: "1985 Punjab Accord Text (Rajiv Gandhi & Harchand Singh Longowal)",
          examSummary:
            "In July 1985, PM Rajiv Gandhi and Akali leader Harchand Singh Longowal signed the Punjab Accord promising Chandigarh's transfer, river-water adjudication (Ravi–Beas), compensation for 1984 victims, and withdrawing AFSPA—ultimately restoring democratic peace by the mid-1990s.",
          hinglishHook: "July 1985 Rajiv–Longowal Accord = Chandigarh + Ravi-Beas Tribunal + 1984 Inquiry + AFSPA Withdrawal -> Peace restored!",
          narrationTag: "Punjab Accord (1985)",
          hinglishNarration:
            "July 1985 mein Rajiv Gandhi aur Sant Longowal ne historic Punjab Accord sign kiya — Chandigarh aur river water par fair tribunal ke saath 1990s mein Punjab mein peaceful democracy laut aayi!",
        },
      ],
      keyTerms: [
        { term: "Article 370", definition: "Special constitutional status accorded to J&K in 1949; abrogated/modified in August 2019 creating UTs of J&K and Ladakh." },
        { term: "Anandpur Sahib Resolution (1973)", definition: "Akali Dal resolution asserting stronger federalism and redefining Centre–State relations." },
      ],
      importantDates: [
        { date: "June 1984 / July 1985", event: "Operation Blue Star (1984); Rajiv–Longowal Punjab Accord (1985)" },
        { date: "5 August 2019", event: "Article 370 special status revoked; J&K and Ladakh created as Union Territories" },
      ],
      primarySources: ["1973 Anandpur Sahib Resolution", "1985 Punjab Accord", "2019 J&K Act"],
      hinglishRecallHook: "J&K (1947 -> Art 370 -> 2019 2 UTs) | Punjab (1966 -> 1973 Anandpur -> 1984 Blue Star -> 1985 Longowal Accord)!",
      fiveMarkQuestion: "Trace the key provisions of the 1985 Punjab Accord and explain how normalcy returned to Punjab.",
      fiveMarkIntro: "Following the 1984 Operation Blue Star tragedy and communal violence, the July 1985 Rajiv–Longowal Accord opened a negotiated path to peace.",
      fiveMarkPoints: [
        "Chandigarh & Territory: Agreed to transfer Chandigarh to Punjab while setting up a commission for Hindi-speaking border areas to Haryana.",
        "River Water Tribunal: Established a judicial tribunal to adjudicate sharing of Ravi–Beas waters among Punjab, Haryana, and Rajasthan.",
        "Justice & Rehabilitation: Promised compensation and treatment for innocent persons affected after 1982 alongside inquiring into 1984 Delhi riots.",
        "Withdrawal of Special Powers: Committed to gradually withdrawing the Armed Forces Special Powers Act (AFSPA) from Punjab.",
        "Eventual Peace (1990s): Despite Longowal's assassination and a decade of militancy, sustained policing and open elections (1992, 1997) restored normalcy.",
      ],
      fiveMarkConclusion: "Dialogue, judicial redress, and democratic elections defeated militancy in Punjab.",
    },
    {
      id: "ps14-t2-northeast",
      number: 2,
      title: "The North-East: Assam, Mizoram & Nagaland",
      subtitle: "Three demands (Autonomy, Secession, Anti-Outsiders), Laldenga (1986) & Assam Accord (1985)",
      timeframe: "1947–Present",
      sceneKey: "pol-geopolitics",
      nodes: [
        {
          id: "hs-ps14-ne-issues",
          label: "Three Issues: Autonomy, Secession, Outsiders",
          dateOrPeriod: "North-East Politics",
          keywords: ["1. Autonomy (7 Sisters)", "2. Secession (Nagas/Mizos)", "3. Anti-Outsiders (Assam)", "Article 371 / Sixth Schedule"],
          primarySource: "1972 North-East Reorganisation & Sixth Schedule Provisions",
          examSummary:
            "Isolated geographically via a narrow 22-km corridor, North-East politics centres on three issues: (1) Tribal demands for autonomy from Assam (creating Meghalaya, Manipur, Tripura in 1972, Arunachal/Mizoram 1987); (2) Secessionist insurgencies (Nagaland's Phizo, Mizoram's Laldenga); and (3) Opposition to 'outsiders'/migrants.",
          hinglishHook: "North-East 3 Issues (A-S-O): Autonomy (New States 1972/87), Secession (Nagas/Mizos), Outsiders (Assam AASU)!",
          narrationTag: "Three North-East Issues",
          hinglishNarration:
            "North-East India ke teen core issues hain: Autonomy ki demand (jisse 7 sisters states bane), Secessionist movements (Nagaland aur Mizoram), aur illegal Outsiders ke against Assam movement!",
        },
        {
          id: "hs-ps14-mizo",
          label: "Laldenga & The 1986 Mizoram Accord (Success Story)",
          dateOrPeriod: "1959 Famine → 1986 Accord",
          keywords: ["1959 Famine Neglect", "MNF (Laldenga)", "1986 Rajiv–Laldenga Accord", "Full Statehood (1987)"],
          primarySource: "1986 Mizoram Peace Accord (Rajiv Gandhi & Laldenga)",
          examSummary:
            "Neglected during the 1959 famine, Mizo National Front (MNF) under Laldenga waged a 20-year guerrilla war. Ending in the historic 1986 Rajiv Gandhi–Laldenga Accord, Mizoram became a full state with special protections (Art. 371G), MNF disarmed, and Laldenga became Chief Minister!",
          hinglishHook: "Mizoram = Best Peace Model! 1959 Famine -> MNF Guerrilla War -> 1986 Rajiv-Laldenga Accord -> Statehood + Laldenga CM!",
          narrationTag: "Mizoram Peace Story",
          hinglishNarration:
            "1959 famine mein neglect se MNF leader Laldenga ne 20 saal guerrilla ladai ladi — par 1986 ke Rajiv-Laldenga Peace Accord ne Mizoram ko full state banaya aur Laldenga khud peaceful CM ban gaye!",
        },
        {
          id: "hs-ps14-assam",
          label: "AASU Anti-Foreigner Movement & 1985 Assam Accord",
          dateOrPeriod: "1979–1985 CE",
          keywords: ["AASU (1979–85)", "Illegal Migrants (Bangladesh)", "Assam Accord (1985)", "AGP Government (Prafulla Mahanta)"],
          primarySource: "15 August 1985 Assam Accord",
          examSummary:
            "Fearing demographic swamping and resource drain (oil, tea, coal), All Assam Students' Union (AASU) led a massive 1979–85 movement. The 1985 Assam Accord set 1971 as the cut-off to detect/deport foreigners, after which AASU formed Asom Gana Parishad (AGP) and won office.",
          hinglishHook: "1979–85 AASU Agitation -> 15 Aug 1985 Assam Accord (1971 cut-off) -> Prafulla Mahanta's AGP won elections!",
          narrationTag: "Assam Movement & Accord",
          hinglishNarration:
            "1979 se 1985 tak AASU ne Assam mein illegal immigration aur oil-tea exploitation ke against mass agitation chalaya — 1985 ke Assam Accord ke baad students ki party AGP jeet kar govt mein aayi.",
        },
      ],
      keyTerms: [
        { term: "Mizoram Accord (1986)", definition: "Landmark peace settlement signed by Rajiv Gandhi and MNF leader Laldenga ending 20 years of insurgency." },
        { term: "AASU & Assam Accord (1985)", definition: "Student-led anti-foreigner movement culminating in the 1985 Accord establishing a 1971 citizenship cut-off." },
      ],
      importantDates: [
        { date: "1985 / 1986", event: "Assam Accord signed (Aug 1985); Mizoram Peace Accord signed (June 1986)" },
      ],
      primarySources: ["1985 Assam Accord", "1986 Mizoram Accord", "Article 371 Special Provisions"],
      hinglishRecallHook: "NE 3 Issues (Autonomy/Secession/Outsiders) | Mizoram 1986 (Laldenga Best Model) | Assam 1985 (AASU/AGP)!",
      fiveMarkQuestion: "Why is the Mizoram Accord of 1986 celebrated as a success story of accommodating regional aspirations in the North-East?",
      fiveMarkIntro: "Unlike prolonged stalemates elsewhere, the June 1986 Mizoram Accord peacefully ended two decades of armed secessionism.",
      fiveMarkPoints: [
        "Roots of Alienation: Neglect by Assam during the 1959 bamboo-flowering famine fueled Laldenga's Mizo National Front (MNF) insurgency (1966).",
        "Two-Decade Guerrilla War: Prolonged military conflict caused immense civilian hardship without resolving political aspirations.",
        "Patient Negotiations: PM Rajiv Gandhi and exiled MNF leader Laldenga reached a mutually respectful compromise in June 1986.",
        "Special Constitutional Protections: Granted Mizoram full statehood (1987) with special cultural/land safeguards under Article 371G.",
        "Democratic Integration: MNF laid down arms, joined electoral politics, and Laldenga became Chief Minister—delivering lasting peace and literacy.",
      ],
      fiveMarkConclusion: "The Mizoram model proves power-sharing and respect for cultural autonomy turn insurgents into democratic stakeholders.",
    },
    {
      id: "ps14-t3-dravidian-lessons",
      number: 3,
      title: "Dravidian Movement, Goa/Sikkim & Five Lessons",
      subtitle: "Periyar's Self-Respect, 1965 Anti-Hindi, Operation Vijay (1961) & Federal Accommodation",
      timeframe: "1940s–Present",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps14-dravidian",
          label: "Periyar, DMK & Triumph Over Separatism",
          dateOrPeriod: "1925–1967 CE",
          keywords: ["Periyar E.V. Ramasami", "C.N. Annadurai (DMK 1949)", "1965 Anti-Hindi Agitation", "Dropped Secession (1963)"],
          primarySource: "1965 Anti-Hindi Protests & 1967 DMK Madras Victory",
          examSummary:
            "Pioneered by Periyar's Self-Respect Movement against caste and North Indian Brahmin dominance ('Vadakku Vaazhgiradhu'), C.N. Annadurai's DMK dropped secessionist 'Dravida Nadu' demands (1963), led 1965 anti-Hindi agitations, and swept 1967 Madras polls—proving regional pride strengthens Indian unity!",
          hinglishHook: "Periyar (Self-Respect) -> Annadurai DMK -> 1965 Anti-Hindi -> 1967 Madras Win: Secession dropped, Federal Unity won!",
          narrationTag: "Dravidian Integration",
          hinglishNarration:
            "Tamil Nadu mein Periyar ke Self-Respect Movement se nikli DMK ne 1963 mein alag desh ki maang chhod kar 1965 anti-Hindi agitation ke baad 1967 mein election jeeta — dikhaya ki regionalism unity todta nahi!",
        },
        {
          id: "hs-ps14-sikkim-goa",
          label: "Sikkim (1975) & Goa Liberation (1961/1987)",
          dateOrPeriod: "1961–1987 CE",
          keywords: ["Goa (Dec 1961 Operation Vijay)", "1967 Opinion Poll (No Merger)", "Sikkim 1974 Assembly", "22nd State (1975)"],
          primarySource: "1967 Goa Opinion Poll & 1975 Sikkim 36th Amendment",
          examSummary:
            "India liberated Goa, Daman & Diu from Portugal via Operation Vijay (Dec 1961), and a unique 1967 Opinion Poll saw Goans vote to stay a distinct UT (becoming a state in 1987). In Sikkim, democratic protests against the Chogyal monarch led the Assembly to vote for full Indian merger as the 22nd state (1975).",
          hinglishHook: "Goa = Dec 1961 Liberation + 1967 Opinion Poll (No Maharashta merger) + 1987 State; Sikkim = 1975 22nd State!",
          narrationTag: "Goa & Sikkim Integration",
          hinglishNarration:
            "December 1961 mein Goa Portugal se liberate hua aur 1967 Opinion Poll se alag identity bachi rahi; wahin Sikkim mein anti-Chogyal democratic vote ke baad 1975 mein woh India ka 22nd state bana!",
        },
        {
          id: "hs-ps14-lessons",
          label: "Five Lessons of National Integration",
          dateOrPeriod: "Democratic Federal Wisdom",
          keywords: ["1. Regionalism Is Normal", "2. Dialogue Over Suppression", "3. Power-Sharing Crucial", "4. Economic Balance & 5. Federal Flexibility"],
          primarySource: "Comparative Synthesis of J&K, Punjab, North-East & Tamil Nadu",
          examSummary:
            "India's 75-year track record yields five core lessons: (1) Regional aspirations are natural in a democracy; (2) Negotiated dialogue works better than force; (3) Regional winners must share power at the state/Centre; (4) Backward regions need balanced economic growth; and (5) Asymmetric federalism (Sixth Schedule/Art. 371) preserves unity.",
          hinglishHook: "5 Lessons (N-D-P-E-F): Normal, Dialogue, Power-sharing, Economic equity, Federal flexibility!",
          narrationTag: "Lessons of Accommodation",
          hinglishNarration:
            "India ke experiences paanch golden lessons dete hain: Regional demands democracy mein normal hain, unhe force ke bajay dialogue, power-sharing, economic equality aur flexible federalism se solve karna chahiye!",
        },
      ],
      keyTerms: [
        { term: "1967 Goa Opinion Poll", definition: "Historic referendum in which Goan voters rejected merging into Maharashtra, preserving Konkani identity." },
        { term: "Asymmetric Federalism", definition: "Constitutional safeguards like Article 371 and Sixth Schedule granting tailored autonomy to tribal and hill states." },
      ],
      importantDates: [
        { date: "Dec 1961 / 1967 / 1987", event: "Goa liberated (1961); Opinion Poll (1967); Goa becomes a State (1987)" },
        { date: "1975 CE", event: "Sikkim merges with India as the 22nd State" },
      ],
      primarySources: ["1967 Goa Referendum", "36th Constitutional Amendment (Sikkim, 1975)"],
      hinglishRecallHook: "Dravidian (Periyar -> DMK 1967) | Goa (1961/67/87) & Sikkim (1975) | 5 Lessons (Normal, Dialogue, Power, Econ, Federal)!",
      fiveMarkQuestion: "What key lessons can be drawn from India's democratic handling of diverse regional aspirations since Independence?",
      fiveMarkIntro: "Across Tamil Nadu, Punjab, the North-East, Goa, and Sikkim, India forged unity through democratic accommodation rather than uniformity.",
      fiveMarkPoints: [
        "Regional Aspirations Are Normal: Expressing linguistic or cultural identity within a democracy does not equal anti-nationalism.",
        "Negotiated Dialogue Beats Suppression: Accords in Mizoram (1986), Assam (1985), and Punjab (1985) succeeded where force stalled.",
        "Power-Sharing at All Levels: Including regional parties in state and national governance gives regions an active stake in India.",
        "Addressing Economic Imbalances: Neglect of backward zones fuels alienation, requiring equitable regional investment.",
        "Flexible Constitutional Design: Asymmetric provisions (Article 371, Sixth Schedule) respect special tribal and cultural needs without fracturing unity.",
      ],
      fiveMarkConclusion: "India proved that celebrating diversity reinforces—rather than weakens—national unity.",
    },
  ]),

  "ps-15": buildTopicsFromSpecs([
    {
      id: "ps15-t1-five-developments",
      number: 1,
      title: "Five Transformative Developments After 1989",
      subtitle: "End of Congress System, Mandal Politics, 1991 LPG, Ayodhya & Coalition Era",
      timeframe: "1989–1999 CE",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps15-coalition",
          label: "1. End of Congress System & Coalition Era (1989)",
          dateOrPeriod: "1989–2014 CE",
          keywords: ["1989 (Congress 197 Seats)", "National Front (V.P. Singh)", "United Front (1996)", "NDA (1998–2004) & UPA (2004–14)"],
          primarySource: "Lok Sabha Mandate Trends (1989–2014)",
          examSummary:
            "After Rajiv Gandhi's 415-seat peak (1984), Congress fell to 197 in 1989—ending the 'Congress System' and launching a 25-year Coalition Era (National Front 1989, United Front 1996, Vajpayee's NDA 1998–2004, Manmohan Singh's UPA 2004–14) where regional parties became kingmakers.",
          hinglishHook: "1989 Congress 415 -> 197! Coalition Era: NF (1989) -> UF (1996) -> NDA (1998–04) -> UPA (2004–14) -> Regional Kingmakers!",
          narrationTag: "Coalition Era Begins (1989)",
          hinglishNarration:
            "1989 elections ne Congress System khatam kar diya! Agle 25 saal National Front, United Front, NDA aur UPA jaise multi-party coalitions aur powerful regional parties ka era raha.",
        },
        {
          id: "hs-ps15-mandal",
          label: "2. Mandal Issue (1990) & 3. Economic Reforms (1991)",
          dateOrPeriod: "1990–1992 CE",
          keywords: ["B.P. Mandal (27% OBC Quota)", "V.P. Singh (Aug 1990)", "Indra Sawhney Case (1992)", "1991 LPG Reforms"],
          primarySource: "Mandal Commission Report (1980/1990) & 1992 SC Indra Sawhney Judgment",
          examSummary:
            "In Aug 1990, PM V.P. Singh implemented the Mandal Commission recommendation of 27% central-job reservations for OBCs—upheld by the Supreme Court in the 1992 Indra Sawhney judgment (50% cap) and spurring BSP and OBC parties. Meanwhile, 1991 LPG reforms opened India's market globally.",
          hinglishHook: "Aug 1990 V.P. Singh = 27% OBC Mandal Quota -> 1992 SC Indra Sawhney Upheld + 1991 LPG Market Reforms!",
          narrationTag: "Mandal & 1991 LPG",
          hinglishNarration:
            "August 1990 mein V.P. Singh ne Mandal Commission ke 27% OBC reservation lagu kiye, jise 1992 mein Supreme Court ne uphold kiya! Iske saath 1991 ke LPG reforms ne India ki economy badal di.",
        },
        {
          id: "hs-ps15-ayodhya",
          label: "4. Ayodhya Issue & 5. Rajiv Gandhi Assassination",
          dateOrPeriod: "May 1991 & Dec 1992",
          keywords: ["Rajiv Gandhi (May 1991)", "Shah Bano (1985)", "6 Dec 1992 Demolition", "2019 Supreme Court Verdict"],
          primarySource: "Liberhan Commission & 9 Nov 2019 Supreme Court Judgment",
          examSummary:
            "Rajiv Gandhi's assassination by LTTE (May 1991) shifted Congress leadership to P.V. Narasimha Rao. Simultaneously, Hindutva mobilization following the 1985 Shah Bano case and 1986 Ayodhya lock-opening culminated in the 6 December 1992 Babri Masjid demolition (resolved by the Nov 2019 SC Ram Temple verdict).",
          hinglishHook: "1985 Shah Bano -> 1991 Rajiv Assassination -> 6 Dec 1992 Babri Demolition -> Nov 2019 SC Final Verdict!",
          narrationTag: "Ayodhya & Leadership Shift",
          hinglishNarration:
            "May 1991 mein Rajiv Gandhi ki assassination ke baad Narasimha Rao PM bane, aur 6 December 1992 ko Ayodhya demolition ne Indian politics mein secularism debate ko central bana diya.",
        },
      ],
      keyTerms: [
        { term: "Mandal Commission", definition: "Second Backward Classes Commission (1978–80) chaired by B.P. Mandal recommending 27% OBC job reservations." },
        { term: "Indra Sawhney Case (1992)", definition: "Landmark Supreme Court verdict upholding 27% OBC reservation while capping total quotas at 50% (excluding creamy layer)." },
      ],
      importantDates: [
        { date: "1989 / Aug 1990", event: "Coalition era begins (1989); V.P. Singh implements Mandal 27% OBC quota (1990)" },
        { date: "1991 / 6 Dec 1992", event: "LPG economic reforms & Rajiv Gandhi assassinated (1991); Ayodhya demolition (1992)" },
      ],
      primarySources: ["Mandal Commission Report", "Indra Sawhney (1992)", "2019 Ayodhya SC Judgment"],
      hinglishRecallHook: "5 Shifts post-1989: (1) Coalitions, (2) Mandal 1990/92, (3) 1991 LPG, (4) Ayodhya 1992/2019, (5) Rajiv 1991!",
      fiveMarkQuestion: "Identify and explain the five major developments that transformed Indian politics after 1989.",
      fiveMarkIntro: "The years following 1989 ushered in structural transformations reshaping India's party system, social coalitions, and economy.",
      fiveMarkPoints: [
        "End of the Congress System (1989): Congress dropped to 197 seats, triggering a quarter-century of National Front, United Front, NDA, and UPA coalitions.",
        "Rise of Mandal & OBC Politics (1990): Implementing 27% OBC quotas (upheld in Indra Sawhney 1992) alongside Dalit mobilization (BAMCEF/BSP) altered electoral caste equations.",
        "1991 Economic Reforms (LPG): Liberalisation, Privatisation, and Globalisation replaced state-planned protectionism with global market integration.",
        "Ayodhya & Hindutva Debates (1992): The 6 December 1992 Babri demolition intensified debates on secularism, culminating in the 2019 SC verdict.",
        "Leadership Transition (1991): Rajiv Gandhi's assassination shifted Congress leadership to P.V. Narasimha Rao.",
      ],
      fiveMarkConclusion: "These five currents permanently shifted India from one-party hegemony toward competitive multi-party federalism.",
    },
    {
      id: "ps15-t2-obc-bjp",
      number: 2,
      title: "Mandal, BAMCEF/BSP & Rise of BJP",
      subtitle: "Kanshi Ram's Bahujan politics, Shah Bano (1985), 2002 Gujarat & BJP Surge",
      timeframe: "1978–2014 CE",
      sceneKey: "pol-diplomacy",
      nodes: [
        {
          id: "hs-ps15-bamcef",
          label: "BAMCEF (1978) & Kanshi Ram's BSP (1984)",
          dateOrPeriod: "1978–1990s CE",
          keywords: ["BAMCEF (1978)", "Kanshi Ram & Mayawati", "Bahujan (SC/ST/OBC/Minority)", "UP Electoral Power"],
          primarySource: "BSP Founding Principles & UP Coalition Records",
          examSummary:
            "Formed in 1978 among Dalit government staff, BAMCEF evolved into Kanshi Ram's Bahujan Samaj Party (BSP, 1984) uniting Dalits, STs, OBCs, and minorities ('Bahujan') as the majority—breaking upper-caste monopoly in UP alongside Mayawati's CM terms.",
          hinglishHook: "1978 BAMCEF -> 1984 BSP (Kanshi Ram & Mayawati) = SC/ST/OBC/Minorities 'Bahujan' vote bank power in UP!",
          narrationTag: "Dalit & Bahujan Politics",
          hinglishNarration:
            "1978 mein BAMCEF aur 1984 mein Kanshi Ram ne BSP banakar Dalits, OBCs aur minorities ko 'Bahujan' identity di — jisse UP mein poor aur Dalit leadership power mein aayi!",
        },
        {
          id: "hs-ps15-bjp-growth",
          label: "BJP's Climb: 2 Seats (1984) to NDA Majority",
          dateOrPeriod: "1980–2004 CE",
          keywords: ["BJP Founded (1980)", "2 Seats (1984) → 85 (1989)", "Somnath–Ayodhya Rath Yatra (1990)", "NDA Coalitions (1998–2004)"],
          primarySource: "Lok Sabha BJP Seat Progression (1984–2004)",
          examSummary:
            "Born in 1980 from the Janata breakup and dropping to just 2 seats in 1984, the BJP pivoted to Hindutva ('cultural nationalism') after the 1985 Shah Bano controversy and 1990 Rath Yatra—climbing to 85 seats (1989), 182 (1998/99), and heading the 24-party NDA under A.B. Vajpayee.",
          hinglishHook: "BJP Jump: 1980 Born -> 1984 (2 Seats) -> 1985 Shah Bano & 1990 Rath Yatra -> 1998/99 (182 Seats, Vajpayee NDA)!",
          narrationTag: "Rise of the BJP",
          hinglishNarration:
            "1984 mein sirf 2 seats jeetne wali BJP ne 1985 Shah Bano issue aur 1990 Rath Yatra ke baad massive growth ki aur 1998–2004 mein Atal Bihari Vajpayee ke leadership mein NDA coalition chalaya!",
        },
        {
          id: "hs-ps15-gujarat2002",
          label: "2002 Gujarat Riots & ECI Neutrality",
          dateOrPeriod: "Feb–Mar 2002",
          keywords: ["Godhra Train Burning (Feb 2002)", "Communal Riots", "NHRC Intervention", "ECI Poll Postponement"],
          primarySource: "NHRC Gujarat Report & 2002 ECI Election Timing Ruling",
          examSummary:
            "Following the tragic Godhra train burning (Feb 2002) killing 57 kar sevaks, horrific anti-Muslim violence erupted in Gujarat. The NHRC criticized state failure to protect minorities while the Election Commission delayed assembly polls until calm returned—underscoring institutional checks.",
          hinglishHook: "Feb 2002 Godhra -> Gujarat Riots -> NHRC criticized state failure + ECI delayed elections to ensure fairness!",
          narrationTag: "2002 & Institutional Checks",
          hinglishNarration:
            "2002 Gujarat riots ke time NHRC aur Election Commission ne strong institutional stand liya — ECI ne elections tab tak postpone kiye jab tak free aur fair environment wapas nahi aaya.",
        },
      ],
      keyTerms: [
        { term: "Bahujan", definition: "Kanshi Ram's inclusive term uniting SC, ST, OBC, and religious minorities as the demographic majority." },
        { term: "NDA (1998)", definition: "National Democratic Alliance led by the BJP under Prime Minister Atal Bihari Vajpayee (1998–2004)." },
      ],
      importantDates: [
        { date: "1980 / 1984 / 1998", event: "BJP founded (1980); BSP founded (1984); Vajpayee forms NDA Govt (1998)" },
      ],
      primarySources: ["BSP Constitution", "NHRC 2002 Gujarat Observations"],
      hinglishRecallHook: "1978 BAMCEF/1984 BSP | BJP (2->85->182 NDA Vajpayee) | 2002 NHRC & ECI Constitutional Checks!",
      fiveMarkQuestion: "Trace the rise of backward caste politics and the Bahujan Samaj Party (BSP) in India since the late 1980s.",
      fiveMarkIntro: "Electoral mobilization of OBCs and Dalits permanently transformed Indian democracy from upper-caste patronage into broad social representation.",
      fiveMarkPoints: [
        "Mandal Breakthrough (1990): Implementing 27% central-job quotas (upheld in 1992) unified diverse OBC communities politically.",
        "Rise of Regional OBC Parties: Janata Dal, Samajwadi Party (UP), and RJD (Bihar) captured key Hindi-belt state governments.",
        "BAMCEF & Kanshi Ram's BSP: Organized educated Dalit staff (1978) into the BSP (1984), forging a 'Bahujan' coalition of SC, ST, OBC, and minorities.",
        "Independent Dalit Voice: Shifted Dalits away from passive Congress vote-banks toward independent political bargaining under Mayawati.",
        "Deepening Democracy: Forced every national party—including Congress and BJP—to actively field and court OBC/Dalit leadership.",
      ],
      fiveMarkConclusion: "Caste empowerment anchored marginalized voices permanently at the heart of Indian parliamentary politics.",
    },
    {
      id: "ps15-t3-consensus-nda3",
      number: 3,
      title: "Four-Point Consensus & Post-2014 Era",
      subtitle: "Hidden Agreement Across Coalitions + 2014/2019 NDA III–IV Majority",
      timeframe: "2004–Present",
      sceneKey: "pol-constitution",
      nodes: [
        {
          id: "hs-ps15-consensus",
          label: "Four-Point Consensus Across Rival Parties",
          dateOrPeriod: "1998–Present",
          keywords: ["1. New Economic Policy (LPG)", "2. OBC/Dalit Claims", "3. Regional Role in Governance", "4. Pragmatic Power Alliances"],
          primarySource: "Comparative Manifesto & Policy Study (NDA vs UPA)",
          examSummary:
            "Despite bitter ideological battles, almost all Indian parties share four hidden points of consensus: (1) broad backing for 1991 economic liberalisation; (2) support for OBC/Dalit reservation and welfare; (3) accepting regional parties' central governing role; and (4) pragmatic issue-based alliances over dogma.",
          hinglishHook: "4-Point Consensus (E-O-R-P): Economic LPG, OBC/Dalit Rights, Regional Role, Pragmatic Coalitions!",
          narrationTag: "Hidden Consensus",
          hinglishNarration:
            "Hard political fights ke bawajood India ki parties mein 4 cheezon par broad consensus hai: 1991 Economic Policies, OBC-Dalit claims, Regional parties ka central role aur pragmatic coalitions!",
        },
        {
          id: "hs-ps15-2014",
          label: "2014 & 2019: Return of Single-Party Majority",
          dateOrPeriod: "2014 & 2019 Verdicts",
          keywords: ["2014 BJP (282 Seats)", "2019 BJP (303 Seats)", "'Sabka Saath, Sabka Vikas'", "Surplus Coalition (NDA)"],
          primarySource: "2014 & 2019 Lok Sabha Election Results",
          examSummary:
            "Ending 25 years of hung Parliaments, Narendra Modi's BJP won single-party majorities in 2014 (282 seats, first since 1984) and 2019 (303 seats) while still governing within a 'surplus coalition' (NDA III & IV)—pivoting toward caste-neutral 'Sabka Saath, Sabka Vikas' welfare delivery.",
          hinglishHook: "2014 (282 BJP) & 2019 (303 BJP) = Single-Party Majority returns after 30 yrs — STILL governing inside NDA Coalition!",
          narrationTag: "2014–2019 Majority Shift",
          hinglishNarration:
            "30 saal baad 2014 mein BJP ne 282 aur 2019 mein 303 seats ke saath clear single-party majority jeeti — par phir bhi NDA coalition allies ko saath rakh kar 'Sabka Saath, Sabka Vikas' agenda chalaya!",
        },
        {
          id: "hs-ps15-welfare",
          label: "New Welfare Politics & Cooperative Federalism",
          dateOrPeriod: "Contemporary India",
          keywords: ["Jan Dhan & Ujjwala", "Swachh Bharat & Ayushman", "Direct Benefit Transfers", "Vibrant Multi-Party Democracy"],
          primarySource: "Contemporary Welfare & Federal Governance Programmes",
          examSummary:
            "Modern Indian politics balances ideological contestation with direct-benefit welfare schemes (Jan Dhan, Ujjwala, Ayushman Bharat, PM Awas) alongside thriving regional governments across states—proving India's democracy remains remarkably adaptable.",
          hinglishHook: "Direct Welfare (Jan Dhan, Ujjwala, Ayushman) + Strong State Regional Govts = Vibrant Federal Democracy!",
          narrationTag: "Welfare & Federal Balance",
          hinglishNarration:
            "Contemporary politics mein Jan Dhan aur Ujjwala jaise direct welfare delivery ke saath strong regional state governments India ki federal democracy ko vibrant aur responsive banati hain.",
        },
      ],
      keyTerms: [
        { term: "Surplus Coalition", definition: "Coalition where the lead party (BJP in 2014/2019) holds a solo majority yet shares cabinet power with smaller allies." },
        { term: "Four-Point Consensus", definition: "Shared cross-party agreement on market reforms, OBC/Dalit empowerment, regional inclusion, and pragmatic alliances." },
      ],
      importantDates: [
        { date: "2004–2014 / 2014 / 2019", event: "UPA coalitions (2004–14); BJP solo majorities in 2014 (282) & 2019 (303)" },
      ],
      primarySources: ["2014 & 2019 ECI Election Compendiums"],
      hinglishRecallHook: "4 Consensus (E-O-R-P) -> 2014 (282) & 2019 (303) Surplus Coalition + Direct Welfare Schemes!",
      fiveMarkQuestion: "Explain the four areas of emerging consensus among most political parties in India despite coalition rivalries.",
      fiveMarkIntro: "Beneath fierce electoral competition since 1989, Indian political parties quietly converged around four foundational national agreements.",
      fiveMarkPoints: [
        "Acceptance of New Economic Policies: Successive NDA, United Front, and UPA governments continued liberalisation, global trade, and FDI reforms.",
        "Support for OBC & Backward Claims: Virtually all parties endorse OBC reservations and expanded social empowerment.",
        "Role of Regional Parties in National Governance: Regional parties are accepted as indispensable partners in national coalitions and Cabinet making.",
        "Pragmatic Alliances Over Ideology: Coalitions prioritize power-sharing and common minimum programs over rigid ideological purity.",
        "Continuity in 2014/2019: Even after winning solo majorities, the BJP retained the NDA 'surplus coalition' and expanded welfare delivery.",
      ],
      fiveMarkConclusion: "This silent consensus ensures policy stability and democratic inclusivity amidst intense multi-party competition.",
    },
  ]),
};
