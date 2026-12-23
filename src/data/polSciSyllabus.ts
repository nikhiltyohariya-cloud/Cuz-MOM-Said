import type { Chapter } from "../types/history";
import { POL_SCI_REMAINING_TOPICS } from "./chapters/polSciRemainingChapters";

export const POL_SCI_CHAPTERS: Chapter[] = [
  // Book 1: Contemporary World Politics
  {
    id: "ps-1",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 1,
    title: "The End of Bipolarity",
    period: "1985–1991 & Beyond",
    overview: "Soviet system collapse, Gorbachev's reforms, Shock Therapy, Unipolar world, and India–Russia ties.",
    isLoaded: true,
    topics: [
      {
        id: "ps1-soviet-system",
        number: 1,
        title: "The Soviet System & Berlin Wall Fall",
        subtitle: "Command economy, Warsaw Pact & why the USSR stagnated",
        timeframe: "1917–1989",
        sceneKey: "pol-bipolarity",
        hotspots: [
          {
            id: "hs-ps-ussr-core",
            label: "USSR State-Controlled Economy",
            x: 24,
            y: 44,
            dateOrPeriod: "Post-WWII (1945–1980s)",
            keywords: ["Socialism", "One-Party CPSU", "Minimum Standard of Living", "No Unemployment"],
            primarySource: "Constitution & 5-Year Plans of the USSR (15 Republics)",
            examSummary:
              "After the 1917 Socialist Revolution, the USSR built a vast state-controlled economy banning private property. It ensured a minimum standard of living, subsidized health/education, and zero unemployment, but became bureaucratic, authoritarian, and dominated by one party (CPSU).",
            hinglishHook: "USSR pros: Free health/education, zero unemployment; Cons: CPSU dictatorship, no freedom, bureaucratic!",
          },
          {
            id: "hs-ps-berlin-wall",
            label: "Fall of Berlin Wall (1989)",
            x: 54,
            y: 34,
            dateOrPeriod: "9 November 1989",
            keywords: ["Berlin Wall (1961–1989)", "Second World Collapse", "15 Republics"],
            primarySource: "East-West Berlin reunification & dissolution of Warsaw Pact",
            examSummary:
              "Built in 1961 as the ultimate symbol of the Cold War dividing capitalist West from communist East, the 150-km Berlin Wall was toppled by ordinary citizens on 9 November 1989—triggering the collapse of the Second World.",
            hinglishHook: "Berlin Wall: 1961 mein bana, 9 Nov 1989 mein gira = Cold War khatam hone ka big signal!",
          },
          {
            id: "hs-ps-stagnation",
            label: "Economic & Technological Lag",
            x: 78,
            y: 52,
            dateOrPeriod: "1970s–1985",
            keywords: ["Arms Race Burden", "Afghanistan Invasion (1979)", "Consumer Shortages"],
            primarySource: "Soviet military spending & 1979 Afghanistan intervention records",
            examSummary:
              "Matching the US in nuclear and space arms parity drained Soviet resources. Productivity stagnated, consumer goods became scarce (food imports rose), and the 1979 invasion of Afghanistan further weakened the economy.",
            hinglishHook: "Arms race + 1979 Afghanistan war ne USSR ki economy khokhli kar di — food import karna pada!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps1-1",
            hotspotId: "hs-ps-ussr-core",
            highlightTag: "The Soviet System",
            hinglishText:
              "Second World yaani Soviet Union 1917 Socialist Revolution ke baad bana. State ne sabko health, education aur employment diya, par ek hi party CPSU ke rule ne system ko rigid aur authoritarian bana diya!",
          },
          {
            id: "cue-ps1-2",
            hotspotId: "hs-ps-berlin-wall",
            highlightTag: "Berlin Wall Fall (1989)",
            hinglishText:
              "9 November 1989 ko 150 km lambi Berlin Wall gir gayi jo 1961 se Cold War ka symbol thi — aur iske saath hi Eastern European communist regimes domino ki tarah girne lage!",
          },
          {
            id: "cue-ps1-3",
            hotspotId: "hs-ps-stagnation",
            highlightTag: "Why USSR Weakened",
            hinglishText:
              "USSR ne US ke saath arms race mein saara paisa laga diya, consumer goods ki shortage hui aur 1979 ke Afghanistan invasion ne economy par aur heavy load daal diya.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Second World / Socialist Bloc", definition: "East European countries liberated by Soviet army after WWII and aligned under the Warsaw Pact." },
            { term: "Berlin Wall", definition: "Built in 1961, pulled down on 9 November 1989; marked the end of the Cold War divide." },
          ],
          importantDates: [
            { date: "1917", event: "Russian Socialist Revolution establishing the USSR" },
            { date: "1961 / 1989", event: "Berlin Wall erected (1961) and demolished (9 Nov 1989)" },
            { date: "Dec 1991", event: "Formal disintegration of USSR led by Yeltsin (Russia, Ukraine, Belarus)" },
          ],
          primarySources: ["Alma-Ata Declaration (CIS)", "CPSU Records"],
          hinglishRecallHook: "1917 Revolution -> 1961 Wall -> 1979 Afghan War -> 1989 Wall Falls -> Dec 1991 USSR Ends!",
          fiveMarkBlueprint: {
            question: "What were the core strengths and weaknesses of the Soviet system?",
            intro: "The USSR emerged after WWII as a superpower championing state socialism, yet structural flaws led to its collapse.",
            points: [
              "Complex communications network, vast energy reserves, and domestic consumer industry.",
              "Minimum standard of living ensured via subsidized healthcare, education, and zero unemployment.",
              "Authoritarian one-party rule by the Communist Party (CPSU) lacking democratic accountability.",
              "Heavy military expenditure on the arms race and the 1979 Afghanistan intervention created shortages.",
              "Technological lag behind the West and rising nationalism among the 15 Soviet republics.",
            ],
            conclusion: "By the late 1980s, internal stagnation combined with administrative rigidity pushed the USSR toward disintegration.",
          },
        },
      },
      {
        id: "ps1-gorbachev",
        number: 2,
        title: "Gorbachev's Reforms & 1991 Disintegration",
        subtitle: "Glasnost, Perestroika, August 1991 Coup & CIS Formation",
        timeframe: "1985–1991",
        sceneKey: "pol-gorbachev",
        hotspots: [
          {
            id: "hs-ps-reforms",
            label: "Glasnost & Perestroika (1985)",
            x: 26,
            y: 44,
            dateOrPeriod: "1985–1990",
            keywords: ["Mikhail Gorbachev", "Glasnost (Openness)", "Perestroika (Restructuring)"],
            primarySource: "Gorbachev's 27th Party Congress reform agenda",
            examSummary:
              "General Secretary Mikhail Gorbachev introduced Perestroika (economic/political restructuring) and Glasnost (openness/free expression) to modernize the USSR and normalize ties with the West—without intervening militarily when East European regimes fell.",
            hinglishHook: "P = Perestroika (Restructuring), G = Glasnost (Openness) — Gorbachev ne darwaza khola aur control chhoot gaya!",
          },
          {
            id: "hs-ps-coup-yeltsin",
            label: "1991 Coup & Boris Yeltsin",
            x: 74,
            y: 46,
            dateOrPeriod: "Aug – Dec 1991",
            keywords: ["August 1991 Hardliner Coup", "Boris Yeltsin", "Russia, Ukraine, Belarus", "CIS"],
            primarySource: "December 1991 Minsk & Alma-Ata Declarations forming CIS",
            examSummary:
              "CPSU hardliners attempted a coup in August 1991, which Boris Yeltsin opposed as a hero. In December 1991, Russia, Ukraine, and Belarus declared the USSR disbanded, forming the Commonwealth of Independent States (CIS), with Russia inheriting the UNSC permanent seat.",
            hinglishHook: "Dec 1991 mein RUB (Russia, Ukraine, Belarus) ne USSR dissolve kiya -> CIS bana aur Russia ko UNSC seat mili!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps1-4",
            hotspotId: "hs-ps-reforms",
            highlightTag: "Glasnost & Perestroika",
            hinglishText:
              "1985 mein Mikhail Gorbachev ne system reform karne ke liye Perestroika yaani restructuring aur Glasnost yaani openness start kiya. Par expectations itni tezi se badhi ki reforms control se bahar ho gaye!",
          },
          {
            id: "cue-ps1-5",
            hotspotId: "hs-ps-coup-yeltsin",
            highlightTag: "1991 Coup & CIS",
            hinglishText:
              "August 1991 mein Communist hardliners ka coup fail hua aur Boris Yeltsin hero banke ubhre. December 1991 mein Russia, Ukraine aur Belarus ne USSR end karke CIS banaya!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Perestroika & Glasnost", definition: "Gorbachev's twin policies of economic/political restructuring and democratic openness." },
            { term: "CIS", definition: "Commonwealth of Independent States formed by former Soviet republics in December 1991." },
          ],
          importantDates: [
            { date: "1985", event: "Mikhail Gorbachev becomes General Secretary of CPSU" },
            { date: "Aug 1991", event: "Failed conservative coup in Moscow; Boris Yeltsin rises" },
            { date: "25 Dec 1991", event: "Gorbachev resigns; USSR officially ceases to exist" },
          ],
          primarySources: ["Treaty of Belovezha / CIS Founding Accord"],
          hinglishRecallHook: "P-G (Perestroika-Glasnost) -> Aug 1991 Coup -> Dec 1991 RUB dissolves USSR!",
          fiveMarkBlueprint: {
            question: "Why did the Soviet Union disintegrate in 1991?",
            intro: "The sudden collapse of the USSR resulted from deep internal structural failures accelerated by Gorbachev's reforms.",
            points: [
              "Internal Economic & Political Stagnation: Years of bureaucratic corruption and consumer shortages eroded public trust.",
              "Tug-of-War Over Reforms: Hardliners felt Gorbachev moved too fast, while citizens felt changes were too slow.",
              "Rise of Nationalism: Republics like Russia, the Baltic states, and Ukraine demanded sovereignty.",
              "Non-Intervention Policy: Gorbachev refused to use Soviet troops to suppress East European protests.",
              "1991 Coup & Yeltsin's Role: The failed August 1991 coup led Russia, Ukraine, and Belarus to formally disband the USSR in December.",
            ],
            conclusion: "Thus, nationalism and internal institutional breakdown ended bipolarity and birthed 15 independent states.",
          },
        },
      },
      {
        id: "ps1-shock-therapy",
        number: 3,
        title: "Shock Therapy & Its Consequences",
        subtitle: "Rapid transition from authoritarian socialism to capitalism",
        timeframe: "1992–1999",
        sceneKey: "pol-shock-therapy",
        hotspots: [
          {
            id: "hs-ps-shock-model",
            label: "World Bank–IMF Transition Model",
            x: 28,
            y: 44,
            dateOrPeriod: "1990s Post-Communist States",
            keywords: ["Privatisation", "Free Trade", "FDI", "Collective Farms Broken"],
            primarySource: "IMF/World Bank structural adjustment packages in Russia & Central Asia",
            examSummary:
              "Shock Therapy demanded a sudden, complete shift away from state socialism: total privatisation of state assets, breaking collective farms into private farms, currency convertibility, and opening markets to Western trade.",
            hinglishHook: "Shock Therapy = Overnight socialism se capitalism shift via World Bank & IMF!",
          },
          {
            id: "hs-ps-garage-sale",
            label: "Largest Garage Sale in History",
            x: 72,
            y: 48,
            dateOrPeriod: "1990s Economic Ruin",
            keywords: ["Garage Sale", "Ruble Collapse", "90% Industries Sold", "Oligarchs & Mafia"],
            primarySource: "Russian voucher privatisation & 1998 financial crisis records",
            examSummary:
              "Rather than prosperity, Shock Therapy brought ruin: 90% of state industries were undervalued and sold at throwaway prices ('largest garage sale in history'), vouchers were bought up by mafia/oligarchs, the Ruble collapsed, and inflation wiped out savings.",
            hinglishHook: "Result = Disaster! 90% industries cheap mein biki ('Largest Garage Sale'), Ruble crashed, Mafia/Oligarchs rich ho gaye!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps1-6",
            hotspotId: "hs-ps-shock-model",
            highlightTag: "What is Shock Therapy?",
            hinglishText:
              "USSR tootne ke baad World Bank aur IMF ne ek radical plan diya jise Shock Therapy kehte hain — yaani state industries, collective farms sab kuch overnight privatise aur free-trade open karo!",
          },
          {
            id: "cue-ps1-7",
            hotspotId: "hs-ps-garage-sale",
            highlightTag: "Largest Garage Sale",
            hinglishText:
              "Par yeh therapy shock ban gayi! Russia ke 90 percent state industries saste daam mein bik gaye — ise 'largest garage sale in history' kaha gaya! Ruble gira aur welfare system toot gaya.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Shock Therapy", definition: "Painful rapid transition from authoritarian socialist economy to democratic capitalism guided by World Bank & IMF." },
            { term: "Largest Garage Sale", definition: "Term describing the extreme undervaluation and sell-off of 90% of Russian state industries to private buyers." },
          ],
          importantDates: [
            { date: "1992–1998", event: "Hyperinflation, Ruble crash, and GDP collapse across post-Soviet republics" },
          ],
          primarySources: ["IMF Privatisation Assessments"],
          hinglishRecallHook: "Shock Therapy = IMF/WB model -> 90% industries sold -> Largest Garage Sale -> Ruble crash + Strong Presidents!",
          fiveMarkBlueprint: {
            question: "What was Shock Therapy and what were its major consequences in post-communist countries?",
            intro: "Shock Therapy was the painful transition model backed by the World Bank and IMF to convert post-Soviet economies to capitalism.",
            points: [
              "Total privatisation of state property, breaking up collective farms, and deregulating trade/FDI.",
              "Industrial Collapse: 90% of Russian industries were sold cheaply ('largest garage sale in history').",
              "Financial Ruin: Hyperinflation destroyed household savings and the Russian Ruble plunged.",
              "Social Security Breakdown: Withdrawal of state subsidies pushed millions into poverty while a mafia class emerged.",
              "Weak Democracy: Strong executive presidencies (e.g., Central Asia, Russia) sidelined parliaments.",
            ],
            conclusion: "Only after 2000 did economies like Russia begin recovering via oil, gas, and mineral exports.",
          },
        },
      },
      {
        id: "ps1-unipolarity",
        number: 4,
        title: "Consequences & Shift to Unipolar World",
        subtitle: "End of Cold War confrontation, US Hegemony & 15 New States",
        timeframe: "1991–2000s",
        sceneKey: "pol-unipolarity",
        hotspots: [
          {
            id: "hs-ps-us-sole",
            label: "US Sole Superpower & Capitalism",
            x: 32,
            y: 44,
            dateOrPeriod: "Post-1991 Unipolarity",
            keywords: ["End of Cold War", "US Hegemony", "Liberal Democracy", "World Bank/IMF"],
            primarySource: "Post-1991 Global Order & NATO Eastward Expansion",
            examSummary:
              "First, the Cold War ideological clash ended. Second, power relations shifted toward a unipolar world led by the US, making capitalism and liberal democracy the dominant global blueprint.",
            hinglishHook: "Cold War khatam -> Bipolarity gayi -> US sole superpower (Unipolarity) + Capitalism dominant!",
          },
          {
            id: "hs-ps-new-players",
            label: "15 New Republics & EU/NATO",
            x: 72,
            y: 48,
            dateOrPeriod: "1991–2004",
            keywords: ["Baltic States", "Central Asian Republics", "Baltics Join NATO (2004)", "Chechnya & Tajikistan"],
            primarySource: "EU & NATO enlargement maps (2004)",
            examSummary:
              "Fifteen new countries emerged with distinct aspirations: Baltic and East European states leaned toward the EU and NATO, while Central Asian republics balanced Russia, the US, and China—amid ethnic/civil tensions like Chechnya and Tajikistan.",
            hinglishHook: "15 new players! Baltics NATO/EU mein gaye, aur Central Asia Russia-US-China ke beech strategic hub bana!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps1-8",
            hotspotId: "hs-ps-us-sole",
            highlightTag: "Unipolar World Order",
            hinglishText:
              "USSR ke disintegration ke teen massive consequences hue! Sabse pehle Cold War end hua aur US akela superpower ban gaya — yaani Unipolar world jahan capitalism dominant model bana.",
          },
          {
            id: "cue-ps1-9",
            hotspotId: "hs-ps-new-players",
            highlightTag: "15 New Players",
            hinglishText:
              "Saath hi 15 new independent countries ubhre! Baltic states ne EU aur NATO join kiya, jabki Tajikistan, Chechnya aur Yugoslavia mein ethnic tensions aur civil wars dekhne ko mile.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Unipolar System", definition: "Global distribution of power dominated by a single superpower (the United States after 1991)." },
          ],
          importantDates: [
            { date: "1991–2001", event: "Civil war in Tajikistan; Chechnya & Dagestan secessionist movements" },
            { date: "2004", event: "Baltic states join NATO and the European Union" },
          ],
          primarySources: ["NATO & EU Accession Treaties"],
          hinglishRecallHook: "3 Consequences: (1) Cold War End, (2) US Hegemony + Capitalism, (3) 15 New Countries & Tensions.",
          fiveMarkBlueprint: {
            question: "Examine the three major consequences of the disintegration of the Soviet Union on world politics.",
            intro: "The dissolution of the USSR in 1991 fundamentally restructured international relations.",
            points: [
              "End of Cold War Confrontations: Ideological rivalry between socialism and capitalism ended, halting the bloc arms race.",
              "Emergence of a Unipolar World: The US remained the sole superpower with World Bank/IMF shaping global capitalism.",
              "Rise of 15 New States: Post-Soviet republics charted independent foreign policies.",
              "Shift of Eastern Europe: Baltic and East European states joined NATO and the European Union.",
              "Regional Tensions: Civil wars and secessionist conflicts erupted in Chechnya, Dagestan, Tajikistan, and Yugoslavia.",
            ],
            conclusion: "Thus, bipolarity gave way to US dominance alongside complex regional flashpoints.",
          },
        },
      },
      {
        id: "ps1-india-russia",
        number: 5,
        title: "India & Post-Communist Countries",
        subtitle: "Multipolar vision, 2001 Strategic Pact, Defence & Energy",
        timeframe: "1991–Present",
        sceneKey: "pol-india-post-soviet",
        hotspots: [
          {
            id: "hs-ps-india-multipolar",
            label: "Shared Multipolar World Vision",
            x: 28,
            y: 44,
            dateOrPeriod: "2001 Indo-Russian Strategic Agreement",
            keywords: ["Multipolar World", "80+ Bilateral Agreements (2001)", "Collective Security"],
            primarySource: "Indo-Russian Strategic Partnership Declaration",
            examSummary:
              "India maintained warm relations with all post-communist nations—especially Russia. Both envision a multipolar world with co-existence of several powers, collective security, and UN strengthening, signing over 80 bilateral agreements in 2001.",
            hinglishHook: "India + Russia dream = Multipolar world (no single boss)! 2001 mein 80+ bilateral agreements sign hue!",
          },
          {
            id: "hs-ps-india-defence",
            label: "Defence, Kashmir, Cryogenics & Energy",
            x: 72,
            y: 48,
            dateOrPeriod: "1990s–Present",
            keywords: ["2nd Largest Arms Market", "Cryogenic Rockets", "Kazakhstan & Turkmenistan Oil", "Kashmir Support"],
            primarySource: "ISRO–Roscosmos & ONGC Videsh Central Asian energy accords",
            examSummary:
              "India benefits from Russian diplomatic support on Kashmir, energy supplies, Central Asian cooperation, and military hardware (India is Russia's second-largest arms market), plus cryogenic rockets for space exploration.",
            hinglishHook: "Russia se India ko milta hai: Kashmir par backing, Defence hardware (2nd largest buyer), Cryogenic rockets & Oil!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps1-10",
            hotspotId: "hs-ps-india-multipolar",
            highlightTag: "Multipolar Partnership",
            hinglishText:
              "USSR tootne ke baad bhi India ke Russia ke saath deepest ties rahe! Dono countries ek Multipolar World chahti hain — aur 2001 mein 80 se zyada bilateral agreements sign hue.",
          },
          {
            id: "cue-ps1-11",
            hotspotId: "hs-ps-india-defence",
            highlightTag: "Mutual Benefits",
            hinglishText:
              "India ko Russia se Kashmir issue par support, energy cooperation aur military hardware milta hai — hum Russia ke second largest arms buyer hain, saath hi space ke liye cryogenic rockets bhi mile!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Multipolar World", definition: "International system where power is shared among multiple major centres rather than one superpower." },
          ],
          importantDates: [
            { date: "2001", event: "India and Russia sign over 80 bilateral agreements under Strategic Partnership" },
          ],
          primarySources: ["Indo-Russian Strategic Partnership (2000–2001)"],
          hinglishRecallHook: "India-Russia = Multipolar dream + 2001 (80+ pacts) + Defence, Kashmir, Cryogenics, Central Asia Oil!",
          fiveMarkBlueprint: {
            question: "Evaluate the nature of India's relations with Russia and post-communist countries after 1991.",
            intro: "Despite the Soviet breakup, Russia remained one of India's most trusted strategic partners.",
            points: [
              "Shared Vision: Both advocate a multipolar world order, negotiated conflict resolution, and stronger UN.",
              "Bilateral Institutionalization: Over 80 agreements were signed under the 2001 Indo-Russian Strategic Agreement.",
              "Benefits for India: Russian backing on Kashmir, intelligence sharing, energy access, and defence imports.",
              "Benefits for Russia: India serves as the second-largest arms market and strategic Asian partner.",
              "Space & Energy Ties: Cooperation on cryogenic rocket technology and oil/gas exploration in Kazakhstan & Turkmenistan.",
            ],
            conclusion: "Indo-Russian ties exemplify resilient mutual benefit rooted in strategic autonomy.",
          },
        },
      },
      {
        id: "ps1-arab-spring",
        number: 6,
        title: "CIS, Post-Soviet Conflicts & Arab Spring",
        subtitle: "Commonwealth of Independent States, Regional Civil Wars & 2010–11 Democratic Upsurge",
        timeframe: "1991–2011",
        sceneKey: "pol-geopolitics",
        hotspots: [
          {
            id: "hs-ps1-cis",
            label: "CIS & Post-Soviet Civil Wars",
            x: 21,
            y: 20,
            dateOrPeriod: "1991–2000s",
            keywords: ["CIS Formation (1991)", "Chechnya & Dagestan", "Tajikistan Civil War", "Czechoslovakia Split"],
            primarySource: "Alma-Ata Declaration (Dec 1991) & Central Asian Conflict Records",
            examSummary:
              "Russia, Belarus, and Ukraine founded the Commonwealth of Independent States (CIS) in December 1991, joined later by most ex-Soviet republics except the Baltics. Several post-communist zones suffered conflict: Chechnya and Dagestan in Russia, Tajikistan's 10-year civil war, and the peaceful split of Czechoslovakia.",
            hinglishHook: "1991 CIS bana (Baltics chhodkar), Chechnya/Tajikistan mein tensions hue, aur Czechoslovakia peaceful split hua!",
          },
          {
            id: "hs-ps1-arab-start",
            label: "Arab Spring: Tunisia Trigger (2010)",
            x: 50,
            y: 54,
            dateOrPeriod: "Dec 2010–2011",
            keywords: ["Mohamed Bouazizi", "Tunisia Jasmine Revolution", "Hosni Mubarak (Egypt)", "Social Media Mobilisation"],
            primarySource: "Arab Spring Protests across Tunisia, Egypt, Libya & Yemen",
            examSummary:
              "Triggered in December 2010 after Tunisian vendor Mohamed Bouazizi's self-immolation against corruption and autocracy, the Arab Spring swept West Asia and North Africa—toppling Tunisia's Ben Ali and Egypt's long-time ruler Hosni Mubarak via youth-led digital protests.",
            hinglishHook: "Dec 2010 Tunisia se Arab Spring shuru -> Social media youth protests ne Egypt ke Hosni Mubarak ko hata diya!",
          },
          {
            id: "hs-ps1-arab-outcome",
            label: "Divergent Outcomes: Libya, Syria & Yemen",
            x: 79,
            y: 20,
            dateOrPeriod: "2011 Onwards",
            keywords: ["Muammar Gaddafi (Libya)", "Syrian Civil War", "Humanitarian Crisis", "Democratic Fragility"],
            primarySource: "UN Reports on Arab Spring Transitions",
            examSummary:
              "While Tunisia consolidated a democratic transition, authoritarian regimes resisted violently elsewhere: Libya fractured after Gaddafi's fall, Yemen sank into civil war, and Syria endured devastating multi-power conflict—highlighting the difficulty of democratic institutionalisation.",
            hinglishHook: "Tunisia survived as democracy, par Libya, Syria aur Yemen mein devastating civil wars shuru ho gayi!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps1-12",
            hotspotId: "hs-ps1-cis",
            highlightTag: "CIS & Ethnic Strife",
            hinglishText:
              "USSR ke baad Russia, Ukraine aur Belarus ne CIS banaya, par Chechnya aur Tajikistan mein lambe internal conflicts chale!",
          },
          {
            id: "cue-ps1-13",
            hotspotId: "hs-ps1-arab-start",
            highlightTag: "Arab Spring (2010)",
            hinglishText:
              "2010 mein Tunisia se Arab Spring shuru hua — corruption aur unemployment ke khilaaf protests ne Egypt mein Hosni Mubarak tak ko power se hata diya!",
          },
          {
            id: "cue-ps1-14",
            hotspotId: "hs-ps1-arab-outcome",
            highlightTag: "Outcomes in West Asia",
            hinglishText:
              "Par har jagah democracy nahi bani: Tunisia stable hua, jabki Libya, Syria aur Yemen mein prolonged civil wars chhid gayin.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Arab Spring", definition: "2010–11 wave of pro-democracy uprisings across West Asia and North Africa against autocracy and corruption." },
            { term: "Commonwealth of Independent States (CIS)", definition: "Loose regional grouping formed in Dec 1991 by former Soviet republics after the USSR's breakup." },
          ],
          importantDates: [
            { date: "Dec 2010–2011", event: "Arab Spring erupts in Tunisia and spreads to Egypt, Libya, Yemen, and Syria" },
          ],
          primarySources: ["CBSE Pol Sci Ch. 1 Rationalised Addition: Arab Spring"],
          hinglishRecallHook: "CIS (1991) + Chechnya/Tajikistan; Arab Spring (2010 Tunisia -> Egypt -> Syria/Libya wars)!",
          fiveMarkBlueprint: {
            question: "What were the causes and varied consequences of the Arab Spring in West Asia and North Africa?",
            intro: "The Arab Spring (2010–11) represented a landmark grassroots challenge to entrenched authoritarianism across the Arab world.",
            points: [
              "Root Causes: Decades of autocratic rule, unemployment, price rise, corruption, and police brutality.",
              "Trigger in Tunisia: Self-immolation of street vendor Mohamed Bouazizi in Dec 2010 sparked the Jasmine Revolution.",
              "Role of Digital Media: Youth mobilised across borders via social media platforms.",
              "Regime Topplings: Rulers in Tunisia (Ben Ali) and Egypt (Hosni Mubarak) stepped down under mass protests.",
              "Mixed Outcomes: While Tunisia moved toward democracy, Libya, Syria, and Yemen descended into prolonged civil conflict.",
            ],
            conclusion: "The movement showed popular hunger for democracy alongside the fragility of post-authoritarian transitions.",
          },
        },
      },
    ],
  },
  {
    id: "ps-2",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 2,
    title: "Contemporary Centres of Power",
    period: "1957–Present",
    overview: "European Union, ASEAN (Bangkok Declaration), rise of China's economy, Japan & South Korea.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-2"],
  },
  {
    id: "ps-3",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 3,
    title: "Contemporary South Asia",
    period: "1947–Present",
    overview: "Democracy in Pakistan, Bangladesh, Nepal, Sri Lanka; India–Pakistan ties and SAARC.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-3"],
  },
  {
    id: "ps-4",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 4,
    title: "International Organisations",
    period: "1945–Present",
    overview: "UN reform, Security Council expansion, IMF, WTO, and India's claim to permanent UNSC seat.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-4"],
  },
  {
    id: "ps-5",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 5,
    title: "Security in the Contemporary World",
    period: "Cold War–Present",
    overview: "Traditional vs non-traditional security, terrorism, human rights, migration, and India's strategy.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-5"],
  },
  {
    id: "ps-6",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 6,
    title: "Environment and Natural Resources",
    period: "1972–Present",
    overview: "Rio Summit (1992), Common but Differentiated Responsibilities, Kyoto Protocol, indigenous rights.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-6"],
  },
  {
    id: "ps-7",
    subjectId: "polsci",
    bookPart: "I",
    bookLabel: "Contemporary World Politics",
    chapterNumber: 7,
    title: "Globalisation",
    period: "1991–Present",
    overview: "Political, economic, and cultural dimensions of globalisation and resistance movements.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-7"],
  },
  // Book 2: Politics in India Since Independence
  {
    id: "ps-8",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 8,
    title: "Challenges of Nation Building",
    period: "1947–1956",
    overview: "Three challenges at independence, Partition trauma, Princely States integration, and States Reorganisation.",
    isLoaded: true,
    topics: [
      {
        id: "ps8-three-challenges",
        number: 1,
        title: "Tryst with Destiny & Three Challenges",
        subtitle: "Unity in Diversity, Democracy & Inclusive Development (Aug 1947)",
        timeframe: "14–15 August 1947",
        sceneKey: "pol-nation-challenges",
        hotspots: [
          {
            id: "hs-ps8-tryst",
            label: "Nehru's 'Tryst with Destiny'",
            x: 24,
            y: 38,
            dateOrPeriod: "14–15 August 1947",
            keywords: ["Jawaharlal Nehru", "Two Goals Agreed", "Democratic Govt", "Welfare of Poor"],
            primarySource: "Jawaharlal Nehru's midnight speech to the Constituent Assembly",
            examSummary:
              "On the midnight of 14–15 August 1947, PM Jawaharlal Nehru delivered 'Tryst with Destiny'. Two goals had universal consensus: governing through democratic elections and working for the welfare of socially disadvantaged groups.",
            hinglishHook: "14-15 Aug midnight speech: 'Tryst with Destiny' — sabko clear tha: Democracy + Gareebon ka welfare!",
          },
          {
            id: "hs-ps8-pillars",
            label: "Three Historic Challenges",
            x: 68,
            y: 48,
            dateOrPeriod: "Immediate Post-Independence",
            keywords: ["1. Shape a United Nation", "2. Establish Democracy", "3. Egalitarian Development"],
            primarySource: "NCERT Politics in India Since Independence Ch. 1",
            examSummary:
              "Independent India faced three urgent tests: (1) shaping a unified nation accommodating immense linguistic/cultural diversity, (2) establishing representative democracy with universal adult franchise, and (3) ensuring development for all—not just a privileged few.",
            hinglishHook: "3 Challenges Formula = U-D-E: Unity + Democracy + Egalitarian Development!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps8-1",
            hotspotId: "hs-ps8-tryst",
            highlightTag: "Midnight of Freedom",
            hinglishText:
              "14–15 August 1947 ki midnight ko Jawaharlal Nehru ne famous 'Tryst with Destiny' speech di. Us waqt poore freedom struggle mein do baaton par full agreement tha — Democratic government aur poor & disadvantaged groups ka welfare!",
          },
          {
            id: "cue-ps8-2",
            hotspotId: "hs-ps8-pillars",
            highlightTag: "The 3 Challenges",
            hinglishText:
              "Par aage teen massive challenges khade the: pehla — itni diversity ke saath ek united nation banana; doosra — democracy aur Constitution laagu karna; aur teesra — poore society ki development, na ki sirf kuch sections ki!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Three Challenges", definition: "1) Accommodating diversity for national unity, 2) Establishing democracy, 3) Ensuring equitable socio-economic development." },
          ],
          importantDates: [
            { date: "14–15 Aug 1947", event: "India attains independence; Nehru delivers 'Tryst with Destiny'" },
          ],
          primarySources: ["Constituent Assembly Midnight Address (1947)"],
          hinglishRecallHook: "U-D-E = Unity (Diversity), Democracy (Franchise), Equality (Development for all)!",
          fiveMarkBlueprint: {
            question: "Explain the three major challenges faced by independent India in 1947.",
            intro: "Born into freedom alongside Partition, India had to resolve three foundational challenges simultaneously.",
            points: [
              "Shape a United Nation: Accommodating vast regional, linguistic, and religious diversity without breaking apart.",
              "Establish Democracy: Operationalizing fundamental rights and universal adult suffrage—rare in newly decolonized nations.",
              "Ensure Inclusive Development: Uplifting the poor and disadvantaged as promised in the Directive Principles.",
              "Consensus on Democratic Governance: Unlike many neighbours, India committed to parliamentary democracy from day one.",
              "Balancing Unity with Autonomy: Managing tensions between central authority and regional identities.",
            ],
            conclusion: "Addressing these three pillars defined India's constitutional politics in its opening decade.",
          },
        },
      },
      {
        id: "ps8-partition",
        number: 2,
        title: "Partition: Process, Displacement & Trauma",
        subtitle: "Two-Nation Theory, Khan Abdul Ghaffar Khan & Punjab/Bengal Split",
        timeframe: "1947–1948",
        sceneKey: "pol-partition",
        hotspots: [
          {
            id: "hs-ps8-twonation",
            label: "Two-Nation Theory & Four Difficulties",
            x: 28,
            y: 44,
            dateOrPeriod: "1947 Partition Plan",
            keywords: ["Muslim League", "Khan Abdul Ghaffar Khan", "No Single Belt", "Punjab & Bengal Split"],
            primarySource: "Boundary Commission (Radcliffe) & Frontier Gandhi speeches",
            examSummary:
              "Based on the Muslim League's Two-Nation Theory, British India was partitioned into India and Pakistan. Four hurdles complicated it: no single contiguous Muslim-majority belt, NWFP leader Khan Abdul Ghaffar Khan's opposition, bifurcating Punjab & Bengal by districts, and trapped minorities on both sides.",
            hinglishHook: "4 Hurdles: (1) East+West Pakistan gap, (2) Frontier Gandhi opposed, (3) Punjab-Bengal split, (4) Minorities trapped!",
          },
          {
            id: "hs-ps8-displacement",
            label: "80 Lakh Refugees & Secular Ideal",
            x: 74,
            y: 48,
            dateOrPeriod: "1947–1948",
            keywords: ["80 Lakh Displaced", "5–10 Lakh Killed", "Lahore/Amritsar/Kolkata", "Secular India"],
            primarySource: "Faiz Ahmed Faiz & Amrita Pritam Partition literature",
            examSummary:
              "Around 80 lakh people crossed borders amid communal massacres killing 5–10 lakh people. Cities like Lahore, Amritsar, and Kolkata split into communal zones. Despite Pakistan becoming an Islamic state, Indian leaders committed firmly to a secular nation.",
            hinglishHook: "80 lakh log displaced, 5–10 lakh killed — par India ne religious state ki jagah Secular democracy chuna!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps8-3",
            hotspotId: "hs-ps8-twonation",
            highlightTag: "Difficulties of Partition",
            hinglishText:
              "Partition sirf line kheenchne jitna aasaan nahi tha! Muslim-majority areas do belts mein the — West aur East! Frontier Gandhi Khan Abdul Ghaffar Khan ne iska virodh kiya, aur Punjab-Bengal ko district level par kaatna pada.",
          },
          {
            id: "cue-ps8-4",
            hotspotId: "hs-ps8-displacement",
            highlightTag: "Human Cost & Secularism",
            hinglishText:
              "Yeh history ki sabse tragic migrations mein se thi — lagbhag 80 lakh log refugee camps mein pahunche aur 5 se 10 lakh jaanein gayin! Itne trauma ke baad bhi India ne secular state rehne ka faisla kiya.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Khan Abdul Ghaffar Khan", definition: "Known as 'Frontier Gandhi', leader of NWFP who staunchly opposed the Two-Nation Theory." },
            { term: "Two-Nation Theory", definition: "Muslim League theory claiming Hindus and Muslims were two distinct nations requiring Pakistan." },
          ],
          importantDates: [
            { date: "14–15 Aug 1947", event: "Partition of British India; Punjab and Bengal divided" },
            { date: "30 Jan 1948", event: "Assassination of Mahatma Gandhi in New Delhi" },
          ],
          primarySources: ["Radcliffe Line Awards", "Poems of Amrita Pritam & Faiz Ahmed Faiz"],
          hinglishRecallHook: "4 Hurdles + 80 Lakh Refugees + Frontier Gandhi = Partition's human and political reality.",
          fiveMarkBlueprint: {
            question: "Describe the four major difficulties in the process of Partition and its immediate consequences.",
            intro: "The 1947 Partition was unprecedented in scale, driven by the principle of religious majorities.",
            points: [
              "No Single Belt: Muslim-majority provinces lay in two separated wings—West and East—requiring two territories for Pakistan.",
              "Regional Opposition: Leaders like Khan Abdul Ghaffar Khan of NWFP rejected the Two-Nation Theory.",
              "Division of Punjab & Bengal: Large non-Muslim populations forced district-level bifurcation of both provinces.",
              "Minority Predicament: Millions of Hindus, Sikhs, and Muslims became stranded minorities overnight.",
              "Mass Tragedy: ~80 lakh people were displaced and 5–10 lakh killed, yet India reaffirmed secular citizenship.",
            ],
            conclusion: "Partition left deep scars captured in literature as a 'division of hearts', making secular unity paramount.",
          },
        },
      },
      {
        id: "ps8-princely-states",
        number: 3,
        title: "Integration of 565 Princely States",
        subtitle: "Sardar Patel, Instrument of Accession, Hyderabad & Manipur",
        timeframe: "1947–1949",
        sceneKey: "pol-princely-states",
        hotspots: [
          {
            id: "hs-ps8-patel",
            label: "Sardar Patel & Instrument of Accession",
            x: 26,
            y: 44,
            dateOrPeriod: "1947 (Pre-15 Aug)",
            keywords: ["565 Princely States", "Sardar Vallabhbhai Patel", "Instrument of Accession"],
            primarySource: "Ministry of States Instrument of Accession documents",
            examSummary:
              "At independence, 565 princely states covering one-third of India could legally stay independent or join either dominion. Sardar Vallabhbhai Patel combined firm persuasion and tactful diplomacy so nearly all states signed the Instrument of Accession before 15 August 1947.",
            hinglishHook: "565 Princely States = 1/3rd land! Sardar Patel ki diplomacy se almost sabne Instrument of Accession sign kiya!",
          },
          {
            id: "hs-ps8-hyderabad-manipur",
            label: "Junagadh, Hyderabad, Kashmir & Manipur",
            x: 74,
            y: 46,
            dateOrPeriod: "1947–1949",
            keywords: ["Razakars & Operation Polo (1948)", "Bodhachandra Singh (Manipur)", "Junagadh Plebiscite"],
            primarySource: "Hyderabad Standstill Agreement & Manipur Merger Agreement (1949)",
            examSummary:
              "Four states proved difficult: Junagadh joined after a plebiscite; Hyderabad's Nizam unleashed Razakars until Indian forces intervened in Sept 1948; Kashmir acceded in Oct 1947; Manipur held India's first universal-franchise election (June 1948) before its 1949 Merger Agreement.",
            hinglishHook: "4 Tough Cases: Junagadh (plebiscite), Hyderabad (Razakars vs 1948 Army), Kashmir, Manipur (1st election 1948)!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps8-5",
            hotspotId: "hs-ps8-patel",
            highlightTag: "Patel's Diplomacy",
            hinglishText:
              "British rule end hote hi 565 Princely States independent ho sakte the! Sardar Vallabhbhai Patel ne firm aur smart diplomacy se lagbhag sabhi states se Instrument of Accession sign karwa liya.",
          },
          {
            id: "cue-ps8-6",
            hotspotId: "hs-ps8-hyderabad-manipur",
            highlightTag: "Hyderabad & Manipur",
            hinglishText:
              "Char states mein twist aaya: Junagadh mein plebiscite hua, Hyderabad ke Nizam ke Razakars ko Sept 1948 action se roka gaya, aur Manipur 1948 mein universal adult franchise election karwane wala India ka pehla part bana!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Instrument of Accession", definition: "Legal treaty through which rulers of princely states agreed to become part of the Union of India." },
            { term: "Razakars", definition: "Paramilitary force of the Nizam of Hyderabad unleashed against peasants and protesters before 1948 integration." },
          ],
          importantDates: [
            { date: "June 1948", event: "Manipur holds first election in India based on universal adult franchise" },
            { date: "Sept 1948", event: "Indian army intervenes in Hyderabad; Nizam surrenders" },
            { date: "Sept 1949", event: "Maharaja of Manipur signs Merger Agreement" },
          ],
          primarySources: ["Instrument of Accession (1947)", "Manipur Merger Agreement (1949)"],
          hinglishRecallHook: "565 States + Sardar Patel = Unity; Remember Manipur = First Universal Adult Franchise (1948)!",
          fiveMarkBlueprint: {
            question: "Describe Sardar Patel's role in integrating the princely states, with special reference to Hyderabad and Manipur.",
            intro: "With British paramountcy lapsing, 565 princely states posed a grave threat of Balkanizing India.",
            points: [
              "Sardar Patel's Approach: Promised autonomy in internal matters while persuading rulers to sign the Instrument of Accession before 15 August 1947.",
              "Junagadh: Resolved through a public plebiscite favouring union with India.",
              "Hyderabad: After the Nizam signed a Standstill Agreement, peasants rose against oppressive Razakars; Indian forces restored order in Sept 1948.",
              "Manipur (Democracy First): Maharaja Bodhachandra Singh signed Accession and held India's first universal adult franchise election in June 1948.",
              "Manipur Merger (1949): Later in September 1949, the Maharaja signed the Merger Agreement without consulting the elected Assembly, causing lasting resentment.",
            ],
            conclusion: "Patel's leadership consolidated India's territorial integrity without fragmenting the fledgling republic.",
          },
        },
      },
      {
        id: "ps8-states-reorg",
        number: 4,
        title: "Reorganisation of States (Linguistic Map)",
        subtitle: "Vishalandhra Movement, Potti Sriramulu & SRC 1953–1956",
        timeframe: "1952–1966",
        sceneKey: "pol-states-reorg",
        hotspots: [
          {
            id: "hs-ps8-sriramulu",
            label: "Vishalandhra & Potti Sriramulu",
            x: 26,
            y: 44,
            dateOrPeriod: "Dec 1952",
            keywords: ["Vishalandhra Movement", "Potti Sriramulu (56-Day Fast)", "Andhra State (1952)"],
            primarySource: "1952 Madras Presidency Telugu linguistic agitation records",
            examSummary:
              "Though the 1920 Nagpur Congress session promised linguistic provinces, Nehru feared it might spark separatism after Partition. Veteran Gandhian Potti Sriramulu's 56-day fast unto death in Dec 1952 forced the creation of Andhra Pradesh—India's first linguistic state.",
            hinglishHook: "1920 Nagpur promise -> Dec 1952 Potti Sriramulu ji ka 56-day fast -> Andhra bana first linguistic state!",
          },
          {
            id: "hs-ps8-src1956",
            label: "SRC (1953) & States Reorganisation Act (1956)",
            x: 74,
            y: 46,
            dateOrPeriod: "1953–1956 & Beyond",
            keywords: ["States Reorganisation Commission", "14 States & 6 UTs", "1960 Maharashtra/Gujarat", "1966 Punjab/Haryana"],
            primarySource: "States Reorganisation Act, 1956",
            examSummary:
              "The 1953 States Reorganisation Commission recommended redrawing borders on linguistic lines. The 1956 Act created 14 states and 6 Union Territories—deepening democracy rather than breaking India, followed by Maharashtra/Gujarat (1960) and Punjab/Haryana/Himachal (1966).",
            hinglishHook: "SRC (1953) -> 1956 Act = 14 States + 6 UTs; 1960 Bombay split, 1966 Punjab split -> Unity aur strong hui!",
          },
        ],
        narrationCues: [
          {
            id: "cue-ps8-7",
            hotspotId: "hs-ps8-sriramulu",
            highlightTag: "Vishalandhra & First State",
            hinglishText:
              "Partition ke baad leaders darte the ki language par states banane se unity toot jaayegi. Par Dec 1952 mein Gandhian leader Potti Sriramulu ke 56-day fast ke baad Andhra Pradesh India ka pehla linguistic state bana!",
          },
          {
            id: "cue-ps8-8",
            hotspotId: "hs-ps8-src1956",
            highlightTag: "1956 Act: 14 States, 6 UTs",
            hinglishText:
              "Iske baad 1953 mein States Reorganisation Commission bana aur 1956 Act se 14 States aur 6 Union Territories bane! Linguistic states ne India ko toda nahi, balki democracy ko aur strong banaya!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "States Reorganisation Act (1956)", definition: "Act establishing 14 states and 6 Union Territories on linguistic principles." },
            { term: "Vishalandhra Movement", definition: "Movement demanding a separate Telugu-speaking state carved out of Madras Province." },
          ],
          importantDates: [
            { date: "Dec 1952", event: "Death of Potti Sriramulu; Prime Minister announces creation of Andhra State" },
            { date: "1953 / 1956", event: "SRC appointed (1953); States Reorganisation Act creates 14 States & 6 UTs (1956)" },
            { date: "1960 / 1966", event: "Maharashtra-Gujarat split (1960); Punjab-Haryana reorganisation (1966)" },
          ],
          primarySources: ["States Reorganisation Commission Report (1955)"],
          hinglishRecallHook: "1952 Andhra -> 1953 SRC -> 1956 Act (14 States + 6 UTs) -> 1960 Maha/Guj -> 1966 Pun/Har!",
          fiveMarkBlueprint: {
            question: "How did linguistic reorganisation of states strengthen Indian democracy instead of dividing the nation?",
            intro: "Following independence, leaders feared linguistic states might trigger separatism, yet experience proved the opposite.",
            points: [
              "Nagpur Session Legacy (1920) clashed with post-Partition caution until Potti Sriramulu's 56-day fast in 1952 birthed Andhra Pradesh.",
              "The 1953 States Reorganisation Commission and 1956 Act created 14 states and 6 Union Territories.",
              "Uniform basis for carving states prevented arbitrary administrative disputes.",
              "Regional languages entered governance and education, widening democratic participation beyond English elites.",
              "Respecting linguistic diversity diffused secessionist pressures (followed by 1960, 1966, and later reorganisations).",
            ],
            conclusion: "Linguistic federalism transformed potential fault lines into durable foundations of Indian unity.",
          },
        },
      },
    ],
  },
  {
    id: "ps-9",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 9,
    title: "Era of One-Party Dominance",
    period: "1952–1967",
    overview: "First three general elections, Election Commission (Sukumar Sen), Congress coalition & opposition.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-9"],
  },
  {
    id: "ps-10",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 10,
    title: "Politics of Planned Development",
    period: "1950–1969",
    overview: "Bombay Plan, Planning Commission, First & Second Five Year Plans (Mahalanobis), Green Revolution.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-10"],
  },
  {
    id: "ps-11",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 11,
    title: "India's External Relations",
    period: "1947–1974",
    overview: "Non-Alignment (NAM), Afro-Asian Bandung unity, 1962 China conflict, 1965 & 1971 wars, Nuclear policy.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-11"],
  },
  {
    id: "ps-12",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 12,
    title: "Challenges to and Restoration of the Congress System",
    period: "1964–1971",
    overview: "1967 Non-Congressism, Syndicate vs Indira Gandhi, 1969 Split, Privy Purses & 1971 Garibi Hatao.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-12"],
  },
  {
    id: "ps-13",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 13,
    title: "The Crisis of Democratic Order",
    period: "1973–1977",
    overview: "Navnirman & Bihar movements, Allahabad HC verdict, 1975 Emergency, Shah Commission, 1977 Janata Party.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-13"],
  },
  {
    id: "ps-14",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 14,
    title: "Regional Aspirations",
    period: "1947–1990s",
    overview: "Jammu & Kashmir (Art 370), Punjab Accord (Rajiv-Longowal), Assam Movement & North-East autonomy.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-14"],
  },
  {
    id: "ps-15",
    subjectId: "polsci",
    bookPart: "II",
    bookLabel: "Politics in India Since Independence",
    chapterNumber: 15,
    title: "Recent Developments in Indian Politics",
    period: "1989–Present",
    overview: "Coalition era (1989), Mandal Commission, Ayodhya, 1991 Liberalisation, UPA/NDA & growing consensus.",
    isLoaded: true,
    topics: POL_SCI_REMAINING_TOPICS["ps-15"],
  },
];
