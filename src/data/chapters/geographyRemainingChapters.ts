import type { Topic } from "../../types/history";
import { buildTopicsFromSpecs } from "./chapterFactory";

export const GEOGRAPHY_REMAINING_TOPICS: Record<string, Topic[]> = {
  "geo-1": buildTopicsFromSpecs([
    {
      id: "geo1-t1-nature",
      number: 1,
      title: "Nature of Human Geography & Dualisms",
      subtitle: "Ratzel, Ellen Semple, Vidal de la Blache & man-environment mutuality",
      timeframe: "Foundations of Human Geography",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo1-def",
          label: "Ratzel, Semple & Paul Vidal de la Blache",
          dateOrPeriod: "Classical Definitions",
          keywords: ["Synthetic Study (Ratzel)", "Changing Relationship (Semple)", "Earth & Man Interrelation (Blache)"],
          primarySource: "NCERT Ch. 1: Human Geography Definitions",
          examSummary:
            "Friedrich Ratzel defined human geography as the synthetic study of the relationship between human societies and earth's surface; Ellen C. Semple stressed the changing relationship between the unresting man and unstable earth; Vidal de la Blache highlighted laws governing Earth and human life.",
          hinglishHook: "3 Definitions: Ratzel = Synthetic study; Semple = Unresting man & unstable earth; Blache = Dynamic inter-relation!",
          narrationTag: "Core Definitions",
          hinglishNarration:
            "Human Geography Physical aur Human world ke beech relationship padhti hai! Ratzel ne ise synthetic study kaha, Ellen Semple ne unresting man aur unstable earth ka changing relationship bataya, aur Vidal de la Blache ne dynamic earth laws par focus kiya.",
        },
        {
          id: "hs-geo1-metaphors",
          label: "Humanisation of Nature & Metaphors",
          dateOrPeriod: "Conceptual Core",
          keywords: ["Face of Earth", "Eye of Storm", "Arteries of Circulation", "Nasal Passage / Snout"],
          primarySource: "Metaphorical terminology linking physical and human features",
          examSummary:
            "Geographers use human anatomy metaphors for physical terrain ('face' of the earth, 'eye' of the storm, 'mouth' of the river, 'snout' of glacier, 'neck' of isthmus) and call transport networks 'arteries of circulation', expressing seamless nature–society entanglement.",
          hinglishHook: "Nature ko human terms mein padhte hain: Eye of storm, Mouth of river, Arteries of circulation!",
          narrationTag: "Geographical Metaphors",
          hinglishNarration:
            "Dekho kaise geography mein nature aur humans jude hain: hum kehte hain eye of the storm, mouth of the river, glacier ka snout, aur road-rail networks ko arteries of circulation!",
        },
        {
          id: "hs-geo1-dualism",
          label: "Avoiding False Dualisms",
          dateOrPeriod: "Synthesis Approach",
          keywords: ["Physical vs Human", "Nomothetic vs Idiographic", "Regional vs Systematic"],
          primarySource: "Nature and humans are inseparable elements",
          examSummary:
            "NCERT emphasizes that physical geography and human geography are inseparable—dichotomies like physical/human, systematic/regional, or nomothetic (law-making) vs idiographic (descriptive) are artificial because nature and culture continually co-evolve.",
          hinglishHook: "No Dichotomy! Physical aur Human alag nahi balki ek hi coin ke do sides hain!",
          narrationTag: "Unity of Geography",
          hinglishNarration:
            "Geography mein Physical vs Human ya Regional vs Systematic dualism artificial hai — kyunki nature aur human society hamesha saath-saath evolve hote hain!",
        },
      ],
      keyTerms: [
        { term: "Human Geography", definition: "Study of the inter-relationship between the physical environment and socio-cultural environment created by human beings." },
        { term: "Arteries of Circulation", definition: "Anatomical metaphor describing roads, railways, and waterways facilitating movement." },
      ],
      importantDates: [
        { date: "Late 19th C", event: "Friedrich Ratzel formulates modern Human Geography principles (Anthropogeographie)" },
      ],
      primarySources: ["NCERT Fundamentals of Human Geography Ch. 1"],
      hinglishRecallHook: "Ratzel (Synthetic) + Semple (Unresting man) + Blache (Dynamic laws) + Zero Dualism!",
      fiveMarkQuestion: "Explain the nature of Human Geography with reference to classical definitions and geographical metaphors.",
      fiveMarkIntro: "Human Geography examines the mutually interactive relationship between the natural environment and human-created cultural landscapes.",
      fiveMarkPoints: [
        "Ratzel's Definition: Synthetic study of the relationship between human societies and the earth's surface.",
        "Ellen Semple's Emphasis: Highlights dynamism—studying the changing relationship between 'unresting man and unstable earth'.",
        "Vidal de la Blache's Conception: Offers a more balanced understanding of interrelationships between physical laws and human adaptation.",
        "Naturalisation & Humanisation: Tracks how early humans obeyed nature before technology enabled cultural modification.",
        "Anatomical Metaphors & Unity: Uses terms like 'eye of storm' and 'arteries of circulation' to reject rigid physical–human dualism.",
      ],
      fiveMarkConclusion: "Thus, Human Geography bridges physical sciences and social realities into a single integrated discipline.",
    },
    {
      id: "geo1-t2-approaches",
      number: 2,
      title: "Determinism, Possibilism & Neo-Determinism",
      subtitle: "Environmental control vs Griffith Taylor's 'Stop and Go' traffic light",
      timeframe: "Three Environmental Paradigms",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo1-determ",
          label: "Environmental Determinism (Naturalisation of Humans)",
          dateOrPeriod: "Early Stage",
          keywords: ["Nature Controls Humans", "Low Technology", "Benda in Abujhmaad", "Worshipping Nature"],
          primarySource: "Benda's forest life in Abujhmaad (Central India)",
          examSummary:
            "With primitive technology, early societies listened to nature, feared its fury, and worshipped it—known as the naturalisation of humans or environmental determinism (illustrated by Benda in Abujhmaad forests gathering wild plants).",
          hinglishHook: "Determinism = Nature Boss Hai! Low technology ki wajah se humans nature ke rule maante the (Benda example)!",
          narrationTag: "Environmental Determinism",
          hinglishNarration:
            "Jab technology low thi, toh nature supreme boss tha — ise Environmental Determinism ya Naturalisation of Humans kehte hain! Jaise Abujhmaad ke Benda forest par fully depend karte hain.",
        },
        {
          id: "hs-geo1-possib",
          label: "Possibilism (Humanisation of Nature)",
          dateOrPeriod: "Technological Shift",
          keywords: ["Vidal de la Blache", "Human Freedom & Choices", "Trondheim Spices/Glasshouses", "Cultural Landscape"],
          primarySource: "Kari's winter city life in Trondheim (Norway)",
          examSummary:
            "As technology advanced, humans moved from necessity to freedom—creating possibilities out of natural resources (health resorts on highlands, orchards, oceanic routes, heated glasshouses in Trondheim). Nature offers opportunities; humans choose.",
          hinglishHook: "Possibilism = Nature gives options, Humans create possibilities (Kari in snowy Trondheim using glasshouses)!",
          narrationTag: "Possibilism",
          hinglishNarration:
            "Technology badhne par humans ne nature ko modify kiya — ise Possibilism ya Humanisation of Nature kehte hain! Jaise Kari Norway ke freezing Trondheim mein bhi glasshouses aur tropical fruits enjoy karti hai.",
        },
        {
          id: "hs-geo1-neodet",
          label: "Neo-Determinism (Griffith Taylor's Traffic Light)",
          dateOrPeriod: "Middle Path",
          keywords: ["Griffith Taylor", "Stop and Go Determinism", "Red/Amber/Green Signal", "Sustainable Balance"],
          primarySource: "Griffith Taylor's traffic controller analogy",
          examSummary:
            "Australian geographer Griffith Taylor introduced Neo-determinism ('Stop and Go Determinism'): like a city traffic controller, humans can alter pace (stop at red, prepare at amber, go at green) without changing nature's fundamental direction—avoiding ecological disasters.",
          hinglishHook: "Griffith Taylor = Stop & Go Determinism! Traffic signal ki tarah nature Red/Amber/Green dikhata hai!",
          narrationTag: "Neo-Determinism",
          hinglishNarration:
            "Griffith Taylor ne middle path diya: Neo-determinism ya 'Stop and Go Determinism'! Jaise traffic policeman pace control karta hai par road direction nahi badalta, waise hi humans ko nature ki limits respect karni hongi.",
        },
      ],
      keyTerms: [
        { term: "Environmental Determinism", definition: "View that physical environment dictates human behaviour, livelihoods, and culture when technology is primitive." },
        { term: "Neo-Determinism", definition: "Griffith Taylor's middle path between determinism and possibilism—nature sets limits like traffic lights." },
      ],
      importantDates: [
        { date: "Early 20th C", event: "Rise of Possibilism (French school) and Griffith Taylor's Stop-and-Go Determinism" },
      ],
      primarySources: ["Story of Benda (Abujhmaad) & Kari (Trondheim)", "Griffith Taylor's Traffic Analogy"],
      hinglishRecallHook: "Determinism (Nature Boss) -> Possibilism (Human Boss) -> Neo-Determinism (Griffith Taylor Traffic Light)!",
      fiveMarkQuestion: "Contrast Environmental Determinism, Possibilism, and Griffith Taylor's Neo-Determinism.",
      fiveMarkIntro: "Geographical thought evolved through three core frameworks interpreting human–nature interactions.",
      fiveMarkPoints: [
        "Environmental Determinism: Early societies with low technology bowed to nature's constraints ('naturalisation of humans').",
        "Possibilism: Technological mastery allowed humans to imprint cultural landscapes across harsh climates ('humanisation of nature').",
        "Ecological Hazard of Extreme Possibilism: Unchecked exploitation leads to greenhouse warming, ozone depletion, and glacier retreat.",
        "Neo-Determinism (Griffith Taylor): Proposes a balanced 'Stop and Go' middle path avoiding both absolute necessity and absolute freedom.",
        "Traffic Light Analogy: Humans may proceed when nature signals green, pause at red, and avoid exceeding ecological carrying capacity.",
      ],
      fiveMarkConclusion: "Neo-determinism provides the essential ethical blueprint for 21st-century sustainable development.",
    },
    {
      id: "geo1-t3-schools",
      number: 3,
      title: "Schools of Thought & Fields of Human Geography",
      subtitle: "Welfare, Radical, Behavioural approaches & sub-fields evolution",
      timeframe: "1930s–1990s Evolution",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo1-epochs",
          label: "Exploration to Spatial Organisation",
          dateOrPeriod: "15th C – 1960s",
          keywords: ["Exploration & Description", "Areal Differentiation (1930s)", "Quantitative Revolution (1950s–60s)"],
          primarySource: "Chronological table of stages in Human Geography",
          examSummary:
            "Human geography evolved from colonial exploration and regional areal differentiation (1930s–40s uniqueness focus) into the Quantitative Revolution (late 1950s–60s) using computers and statistical models to map spatial patterns.",
          hinglishHook: "1930s Areal Differentiation -> 1950s-60s Quantitative Revolution (Computers & Statistics)!",
          narrationTag: "Early Evolution",
          hinglishNarration:
            "Colonial exploration ke baad 1930s mein Areal Differentiation aaya, aur phir 1950s–60s mein Quantitative Revolution jismein computers aur mathematical models use hue!",
        },
        {
          id: "hs-geo1-three-schools",
          label: "Welfare, Radical & Behavioural Schools (1970s)",
          dateOrPeriod: "1970s Discontent",
          keywords: ["Welfare / Humanistic", "Radical (Marxian)", "Behavioural (Lived Experience)"],
          primarySource: "Post-Quantitative Revolution human turn of the 1970s",
          examSummary:
            "Disillusioned with cold quantitative statistics, the 1970s birthed three schools: Welfare/Humanistic (housing, health, education access), Radical (using Marxian theory to explain poverty and inequality), and Behavioural (highlighting lived perception of space by ethnic/religious groups).",
          hinglishHook: "1970s ke 3 Schools = W-R-B: Welfare (Health/Edu), Radical (Marxian poverty analysis), Behavioural (Lived perception)!",
          narrationTag: "1970s Three Schools",
          hinglishNarration:
            "1970s mein quantitative math se bore hokar teen human schools ubhre: Welfare (housing-health), Radical (Marxian lens se poverty) aur Behavioural (logon ki lived mental perception)!",
        },
        {
          id: "hs-geo1-postmod",
          label: "Post-Modernism & Sub-Fields Matrix",
          dateOrPeriod: "1990s & Sister Disciplines",
          keywords: ["Post-Modernism (1990s)", "Social/Political/Economic Geography", "Epidemiology & Electoral Studies"],
          primarySource: "NCERT Table 1.2: Fields, Sub-fields and Sister Disciplines",
          examSummary:
            "Post-modernism (1990s) questioned grand universal theories, valuing local context. Today, sub-fields link tightly with sister social sciences: Medical Geography–Epidemiology, Electoral Geography–Psephology, Economic Geography–Economics, and Social Geography–Sociology.",
          hinglishHook: "1990s Post-Modernism = Local context matters! Sub-fields bridge Psephology, Epidemiology & Economics!",
          narrationTag: "1990s & Sub-Fields",
          hinglishNarration:
            "1990s mein Post-Modernism ne local context ki importance samjhayi — aur aaj Electoral Geography Psephology se aur Medical Geography Epidemiology se judi hui hai!",
        },
      ],
      keyTerms: [
        { term: "Quantitative Revolution", definition: "1950s–60s shift applying statistical laws and computer mapping to explain spatial organisation." },
        { term: "Radical School", definition: "1970s approach using Marxian theory to trace poverty, deprivation, and social inequality." },
      ],
      importantDates: [
        { date: "1950s–60s", event: "Quantitative Revolution transforms spatial analysis" },
        { date: "1970s / 1990s", event: "Welfare, Radical, Behavioural schools (1970s); Post-modernism (1990s)" },
      ],
      primarySources: ["NCERT Ch. 1 Broad Stages & Sub-fields Matrix"],
      hinglishRecallHook: "1930s Areal -> 1950s Quant -> 1970s W-R-B (Welfare/Radical/Behavioural) -> 1990s Post-Modernism!",
      fiveMarkQuestion: "Trace the emergence of the Welfare, Radical, and Behavioural schools of thought in the 1970s.",
      fiveMarkIntro: "During the 1970s, dissatisfaction with the dehumanized statistical focus of the Quantitative Revolution transformed Human Geography.",
      fiveMarkPoints: [
        "Critique of Quantitative Models: Critics felt math and spatial geometry ignored real human suffering and social injustice.",
        "Welfare (Humanistic) School: Prioritized social well-being—analyzing spatial access to housing, healthcare, and education.",
        "Radical School: Applied Marxian theory to expose structural causes of poverty, exploitation, and inequality.",
        "Behavioural School: Emphasized how individuals and cultural groups actually perceive and experience their environment.",
        "Legacy & Post-Modernism (1990s): Paved the way for diverse, locally sensitive sub-fields linked to sister social sciences.",
      ],
      fiveMarkConclusion: "These three schools restored human agency, ethics, and lived experience to the center of geographic inquiry.",
    },
  ]),

  "geo-2": buildTopicsFromSpecs([
    {
      id: "geo2-t1-distribution",
      number: 1,
      title: "World Population Distribution & Density Factors",
      subtitle: "90% on 10% land, George B. Cressey & physical/economic/cultural drivers",
      timeframe: "Spatial Demographic Patterns",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo2-density",
          label: "Arithmetic Density & Top 10 Concentration",
          dateOrPeriod: "Global Concentration",
          keywords: ["90% on 10% Land", "Density = Pop / Area", "Asia's 60%+ Share", "George B. Cressey"],
          primarySource: "George B. Cressey's quote on Asia's population",
          examSummary:
            "Around 90% of world population lives on 10% of its land area; the 10 most populous nations hold nearly 60% of humanity (6 in Asia). Population density (Persons / Sq km) measures the ratio of numbers to land area. Cressey noted Asia has too many people in too few places.",
          hinglishHook: "90% log sirf 10% zameen par rehte hain! Density formula: Total Population / Total Area!",
          narrationTag: "Density Pattern",
          hinglishNarration:
            "World population distribution super uneven hai — 90% log sirf 10% land area par rehte hain! Top 10 countries mein 60% world population hai, aur unmein se 6 Asia mein hain.",
        },
        {
          id: "hs-geo2-phys",
          label: "Geographical Factors (Water, Landforms, Climate, Soil)",
          dateOrPeriod: "Physical Pulls",
          keywords: ["River Valleys", "Flat Ganga/Yangtze Plains", "Mediterranean Climate", "Fertile Loamy Soil"],
          primarySource: "Density contrasts: Nile/Ganga valleys vs Himalayan slopes & deserts",
          examSummary:
            "People cluster where fresh water is accessible (river valleys), terrain is flat for agriculture/roads (Ganga plain vs mountains), climate is moderate without extremes (Mediterranean belt), and fertile loamy soil supports intensive farming.",
          hinglishHook: "4 Physical Factors = W-L-C-S: Water, Landforms (plains), Climate (moderate), Soil (fertile)!",
          narrationTag: "Physical Factors",
          hinglishNarration:
            "4 physical factors log attract karte hain: Water (river valleys), Landforms (flat plains), Climate (comfortable temperature), aur Fertile Soil!",
        },
        {
          id: "hs-geo2-econ",
          label: "Economic & Social/Cultural Drivers",
          dateOrPeriod: "Human Pulls",
          keywords: ["Katanga-Zambia Copper Belt", "Kobe-Osaka Industrial Belt", "Urbanisation", "Cultural Shrines"],
          primarySource: "Industrial and religious population hubs",
          examSummary:
            "Minerals spark population boom even in harsh belts (Katanga-Zambia copper belt), factories create jobs (Kobe-Osaka, Japan), cities offer healthcare/schools, and cultural significance draws settlers—while unrest pushes populations out.",
          hinglishHook: "Mineral + Industry = Dense pockets! Yaad rakhna Katanga-Zambia Copper Belt aur Japan ka Kobe-Osaka!",
          narrationTag: "Economic & Social Pulls",
          hinglishNarration:
            "Sirf nature nahi, economy bhi pull karti hai: Zambia ka Katanga copper belt aur Japan ka Kobe-Osaka industrial belt dense hain kyunki wahan minerals aur jobs hain!",
        },
      ],
      keyTerms: [
        { term: "Density of Population", definition: "Ratio between numbers of people to the size of land, expressed as persons per sq km." },
        { term: "Kobe-Osaka Region", definition: "Densely populated Japanese industrial belt attracting workers despite limited flat land." },
      ],
      importantDates: [
        { date: "21st Century", event: "World population crosses 8 billion mark with continuing concentration in Asia & Africa" },
      ],
      primarySources: ["NCERT Distribution & Density Factors"],
      hinglishRecallHook: "90/10 Rule + Density = Pop/Area + Physical (W-L-C-S) + Economic (Katanga Copper, Kobe-Osaka)!",
      fiveMarkQuestion: "Explain the geographical and economic factors influencing the distribution of population in the world.",
      fiveMarkIntro: "Global population distribution is highly uneven, with 90 percent of people concentrated on just 10 percent of land.",
      fiveMarkPoints: [
        "Availability of Water: Ancient civilisations and modern cities thrive along fertile river valleys providing drinking water and irrigation.",
        "Landforms & Soils: Flat alluvial plains (like the Ganga plain) facilitate roads and mechanized farming, unlike rugged mountains.",
        "Climate: Moderate, seasonally comfortable regions attract dense settlement compared to polar ice or arid deserts.",
        "Minerals & Industrialisation: Mineral hubs like Africa's Katanga-Zambia copper belt and industrial zones like Kobe-Osaka draw dense workforces.",
        "Urbanisation & Cultural Peace: Cities offering employment, healthcare, and social stability steadily pull rural populations.",
      ],
      fiveMarkConclusion: "Population density reflects a continuous interplay between physical habitability and economic opportunity.",
    },
    {
      id: "geo2-t2-change",
      number: 2,
      title: "Components of Population Change & Migration",
      subtitle: "CBR, CDR, Natural vs Actual Growth & Push–Pull migration drivers",
      timeframe: "Demographic Dynamics",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo2-rates",
          label: "CBR, CDR & Natural vs Actual Growth",
          dateOrPeriod: "Vital Formulas",
          keywords: ["CBR = (Bi / P) × 1000", "CDR = (D / P) × 1000", "Natural = Births − Deaths", "Actual = Birth − Death + In − Out"],
          primarySource: "Standard demographic rates in NCERT Ch. 2",
          examSummary:
            "Crude Birth Rate (live births per 1,000 people) and Crude Death Rate (deaths per 1,000) drive Natural Growth (Births − Deaths). Actual Growth includes migration: (Births − Deaths) + (In-Migration − Out-Migration).",
          hinglishHook: "Natural Growth = Birth - Death; Actual Growth = Natural + (In-migration - Out-migration)!",
          narrationTag: "Growth Formulas",
          hinglishNarration:
            "Population change ke 3 components hain: Birth, Death aur Migration! Natural Growth sirf Birth minus Death hota hai, par Actual Growth mein In-migration aur Out-migration bhi jodte hain.",
        },
        {
          id: "hs-geo2-pushpull",
          label: "Migration: Place of Origin vs Destination",
          dateOrPeriod: "Push vs Pull",
          keywords: ["Push Factors (Poverty, War, Floods)", "Pull Factors (Jobs, Peace, Healthcare)", "Immigration / Emigration"],
          primarySource: "Push–Pull Migration Framework",
          examSummary:
            "People leave their Place of Origin (Emigrants) due to Push factors—unemployment, political turmoil, poor living conditions, disasters—and move to a Place of Destination (Immigrants) drawn by Pull factors like better jobs, security, and education.",
          hinglishHook: "Origin se PUSH (unemployment/war) karta hai -> Destination ko PULL (better jobs/peace) karta hai!",
          narrationTag: "Push & Pull Factors",
          hinglishNarration:
            "Migration mein do sets hote hain: Place of Origin ke Push factors jaise unemployment aur conflicts, aur Place of Destination ke Pull factors jaise better wages aur peace!",
        },
        {
          id: "hs-geo2-doubling",
          label: "Historical Population Explosion & Doubling Time",
          dateOrPeriod: "1750s–Present",
          keywords: ["Industrial Revolution", "Steam Engine & Mechanisation", "Inoculation / Sanitation", "1 Billion (1830) → 8 Billion"],
          primarySource: "World Population Doubling Time Graph",
          examSummary:
            "From just 8 million at agriculture's dawn, world population reached 1 billion around 1830 after the Industrial Revolution, then exploded via medical sanitation and vaccines—halving doubling times until recent fertility decline.",
          hinglishHook: "1 Billion (1830) -> Science & Sanitation ne Death Rate girayi -> Doubling time tezi se ghat gaya!",
          narrationTag: "Doubling Time Explosion",
          hinglishNarration:
            "1830 mein duniya ki population 1 billion thi, par Industrial Revolution aur medical advances ne death rate itni girayi ki doubling time drastically shrink ho gaya!",
        },
      ],
      keyTerms: [
        { term: "Crude Birth Rate (CBR)", definition: "Number of live births in a year per thousand of mid-year population." },
        { term: "Push vs Pull Factors", definition: "Adverse conditions compelling departure (Push) versus attractive opportunities drawing migrants (Pull)." },
      ],
      importantDates: [
        { date: "1830 CE", event: "World population reaches 1 billion following agrarian and industrial breakthroughs" },
      ],
      primarySources: ["NCERT Ch. 2 Demographic Formula Box"],
      hinglishRecallHook: "3 Components: Birth + Death + Migration (Push leaves Origin, Pull greets Destination)!",
      fiveMarkQuestion: "Explain the three components of population change and distinguish between Push and Pull factors of migration.",
      fiveMarkIntro: "Population size is dynamic, constantly reshaped by fertility, mortality, and spatial mobility.",
      fiveMarkPoints: [
        "Crude Birth Rate (CBR): Live births per 1,000 population in a year; drives natural addition.",
        "Crude Death Rate (CDR): Deaths per 1,000 population; rapid medical reductions in CDR triggered 20th-century growth.",
        "Natural vs Actual Growth: Natural growth measures Births − Deaths, while Actual growth adjusts for net migration.",
        "Push Factors of Migration: Adverse conditions at Place of Origin—unemployment, war, poor healthcare, epidemics, or climate disasters.",
        "Pull Factors of Migration: Attractions at Destination—higher wages, educational facilities, rule of law, and pleasant climate.",
      ],
      fiveMarkConclusion: "Together, vital rates and migration streams redistribute human capital across global regions.",
    },
    {
      id: "geo2-t3-transition",
      number: 3,
      title: "Demographic Transition Theory & Malthus",
      subtitle: "Three-stage shift from High Stationary to Low Fluctuating + Population Control",
      timeframe: "Demographic Transition Model",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo2-stage1",
          label: "Stage I: High Fertility & High Mortality",
          dateOrPeriod: "Agrarian Society",
          keywords: ["High Birth + High Death", "Epidemics & Famine", "Low Life Expectancy", "200 Years Ago"],
          primarySource: "Stage I of the Demographic Transition Graph",
          examSummary:
            "In Stage I (pre-industrial agrarian societies like 200 years ago), both birth and death rates are very high due to epidemics, uncertain food, and illiteracy—resulting in slow, fluctuating population growth and low life expectancy.",
          hinglishHook: "Stage 1: High Birth + High Death = Slow Growth (e.g., Rainforest tribes / pre-industrial societies)!",
          narrationTag: "Transition Stage 1",
          hinglishNarration:
            "Demographic Transition ke Stage 1 mein Birth aur Death dono super high hote hain — epidemics aur kam literacy ki wajah se life expectancy low aur growth slow rehti hai!",
        },
        {
          id: "hs-geo2-stage2",
          label: "Stage II: Expanding Population Gap",
          dateOrPeriod: "Sanitation & Medical Drop",
          keywords: ["High Birth Remains", "Rapid Death Drop", "Widest Net Addition", "Peru / Sri Lanka / Kenya"],
          primarySource: "Stage II Demographic Gap Curve",
          examSummary:
            "In Stage II, fertility initially stays high while mortality drops sharply thanks to sanitation and healthcare, creating a massive gap between births and deaths and rapid net population expansion (seen in Peru, Sri Lanka, Kenya historically).",
          hinglishHook: "Stage 2 = Population Explosion! Birth high rehta hai par Death tezi se girti hai (widest gap)!",
          narrationTag: "Transition Stage 2",
          hinglishNarration:
            "Stage 2 sabse dramatic hai: medical care se Death Rate tezi se neeche aati hai jabki Birth Rate high rehti hai — is widening gap se rapid population growth hoti hai!",
        },
        {
          id: "hs-geo2-stage3",
          label: "Stage III & Thomas Malthus Warning (1798)",
          dateOrPeriod: "Urbanised & Literate",
          keywords: ["Low Birth & Low Death", "Family Planning", "Malthus (1798): Food < People", "Positive Checks"],
          primarySource: "Thomas Malthus Essay on Population (1798)",
          examSummary:
            "Stage III features urbanised, literate societies deliberately controlling family size so both birth and death rates stay low (stable/declining growth, e.g., Canada, Japan). Earlier in 1798, Thomas Malthus warned population outpaces food supply unless checked by family planning or famine.",
          hinglishHook: "Stage 3: Low Birth + Low Death = Stable! Malthus (1798): Population grows faster than food -> Family planning needed!",
          narrationTag: "Stage 3 & Malthus",
          hinglishNarration:
            "Stage 3 mein literate aur urbanised log small families choose karte hain toh Birth aur Death dono low hokar stable ho jaate hain — aur Thomas Malthus ne 1798 mein isi imbalance par caution diya tha!",
        },
      ],
      keyTerms: [
        { term: "Demographic Transition Theory", definition: "Model describing how societies shift from high births/deaths to low births/deaths as they industrialise and urbanise." },
        { term: "Malthusian Check", definition: "Thomas Malthus's 1798 thesis that population multiplies faster than food unless preventive family planning intervenes." },
      ],
      importantDates: [
        { date: "1798 CE", event: "Thomas Malthus warns that population outgrows food resources" },
      ],
      primarySources: ["Three-Stage Demographic Transition Curve (NCERT Ch. 2)"],
      hinglishRecallHook: "3 Stages Graph: S1 (High-High) -> S2 (High Birth-Low Death = Boom!) -> S3 (Low-Low = Stable)!",
      fiveMarkQuestion: "Explain the three stages of the Demographic Transition Theory with suitable examples.",
      fiveMarkIntro: "Demographic Transition Theory forecasts a region's future population as it progresses from rural illiteracy to urban industrial literacy.",
      fiveMarkPoints: [
        "Stage I (High Fluctuating): Both fertility and mortality are high due to epidemics and food scarcity; growth is slow and mostly agrarian.",
        "Stage II (Expanding): Improved sanitation and healthcare slash mortality rapidly while fertility declines slowly, causing a sharp population surge (e.g., Kenya, Peru).",
        "Stage III (Low Fluctuating): Urbanisation, education, and technology lower both birth and death rates; families consciously regulate births (e.g., Japan, USA).",
        "Predictive Utility: Helps planners anticipate labour surpluses, school needs, or ageing crises across stages.",
        "Population Control Link: Reflects Malthus's 1798 concern by proving education and female empowerment stabilize growth sustainably.",
      ],
      fiveMarkConclusion: "Different countries today occupy different stages simultaneously, explaining varied global growth rates.",
    },
  ]),

  "geo-4": buildTopicsFromSpecs([
    {
      id: "geo4-t1-gathering",
      number: 1,
      title: "Hunting, Gathering & Pastoralism",
      subtitle: "'Red Collar' workers, Nomadic Herding vs Commercial Livestock Rearing",
      timeframe: "Earliest Primary Activities",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo4-gather",
          label: "Gathering & 'Red Collar' Workers",
          dateOrPeriod: "Primitive to Market-Oriented",
          keywords: ["Red Collar Workers", "Low Capital / Low Yield", "Chicle (Chewing Gum)", "Amazon & Tundra"],
          primarySource: "Gathering of medicinal plants, balata, and chicle",
          examSummary:
            "Primary workers directly depend on environment and are called 'Red Collar' workers. Gathering survives in harsh zones (Amazon basin, northern Canada) and yields commercial items like medicinal herbs, tannin, balata, and Zapota chicle (chewing gum base).",
          hinglishHook: "Primary Workers = RED Collar! Gathering mein Zapata tree ka 'Chicle' chewing gum banata hai!",
          narrationTag: "Gathering & Red Collar",
          hinglishNarration:
            "Primary activities mein kaam karne waalon ko 'Red Collar Workers' kehte hain! Gathering harsh zones mein hoti hai aur Chicle (chewing gum base) ya medicinal herbs deti hai.",
        },
        {
          id: "hs-geo4-nomadic",
          label: "Nomadic Herding & Transhumance",
          dateOrPeriod: "Pastoral Nomadism",
          keywords: ["3 Core Regions (Sahara–Tibet)", "Transhumance (Seasonal)", "Gujjars, Bakarwals, Gaddis, Bhotiyas"],
          primarySource: "Himalayan transhumance & Tundra reindeer herders",
          examSummary:
            "Nomadic herding is subsistence reliance on camels (Sahara), yak/llamas (Tibet/Andes), or reindeer (Arctic). Transhumance is seasonal vertical migration—mountains in summer, plains in winter—practised by Gujjars, Bakarwals, Gaddis, and Bhotiyas.",
          hinglishHook: "Transhumance = Summer mountains, Winter plains! Tribes trick = G-B-G-B (Gujjars, Bakarwals, Gaddis, Bhotiyas)!",
          narrationTag: "Nomadic Herding",
          hinglishNarration:
            "Nomadic herding mein animals par depend karte hain — aur seasonal hill migration ko Transhumance kehte hain, jo Himalayas mein Gujjars, Bakarwals, Gaddis aur Bhotiyas karte hain!",
        },
        {
          id: "hs-geo4-ranching",
          label: "Commercial Livestock Rearing (Ranches)",
          dateOrPeriod: "Capital-Intensive",
          keywords: ["Permanent Fenced Ranches", "Single Animal Focus", "Scientific Breeding", "USA, Australia, Argentina"],
          primarySource: "Fenced parcel rotation in New Zealand & USA",
          examSummary:
            "Unlike nomadic herding, commercial livestock rearing operates on permanent, fenced ranches divided into grazing parcels in New Zealand, Australia, Argentina, and USA—focusing on one specialized breed with scientific disease control and refrigerated processing.",
          hinglishHook: "Ranching vs Nomadic: Permanent fenced ranches, 1 specialized animal, scientific & export-oriented (NZ/Aus/USA)!",
          narrationTag: "Commercial Ranching",
          hinglishNarration:
            "Nomadic ke opposite Commercial Livestock Rearing permanent fenced ranches par hoti hai (New Zealand, Australia, Argentina) — ek hi animal species par scientific breeding ke saath!",
        },
      ],
      keyTerms: [
        { term: "Transhumance", definition: "Seasonal vertical movement of pastoralists and flocks between mountain pastures in summer and valley plains in winter." },
        { term: "Red Collar Workers", definition: "People engaged directly in outdoor primary activities like farming, herding, fishing, and mining." },
      ],
      importantDates: [
        { date: "Modern Era", event: "Political borders & settlement plans shrink traditional nomadic grazing territories" },
      ],
      primarySources: ["NCERT Ch. 4: Map of Nomadic vs Commercial Ranching"],
      hinglishRecallHook: "Red Collar = Primary | Chicle = Gum | Transhumance = G-B-G-B | Ranching = Fixed Fenced NZ/USA!",
      fiveMarkQuestion: "Differentiate between Nomadic Herding and Commercial Livestock Rearing.",
      fiveMarkIntro: "Animal domestication bifurcated into subsistence pastoral nomadism and capital-intensive commercial ranching.",
      fiveMarkPoints: [
        "Objective & Scale: Nomadic herding meets local subsistence needs; commercial rearing targets global meat, wool, and dairy markets.",
        "Mobility vs Permanence: Nomads migrate constantly for grass and water; ranching relies on permanent fenced properties with parcel rotation.",
        "Livestock Diversity: Nomads keep mixed herds (cattle, sheep, camel, yak); ranches specialize scientifically in one animal type.",
        "Capital & Science: Nomadic herding uses minimal capital; commercial rearing invests heavily in genetics, disease control, and cold chains.",
        "Distribution: Nomadic herding spans arid Afro-Eurasia and Tundra; ranching thrives in New Zealand, Australia, Argentina, Uruguay, and USA.",
      ],
      fiveMarkConclusion: "While nomadism faces shrinking ranges due to national borders, ranching operates as an organized agribusiness.",
    },
    {
      id: "geo4-t2-farming",
      number: 2,
      title: "Agricultural Systems: Shifting, Intensive & Plantation",
      subtitle: "Jhum/Milpa/Ladang, Intensive Paddy, Viticulture & Truck Farming",
      timeframe: "Global Farming Typology",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo4-subsist",
          label: "Primitive Shifting vs Intensive Subsistence",
          dateOrPeriod: "Tropical & Monsoon Zones",
          keywords: ["Jhum (NE India)", "Milpa (Central America)", "Ladang (Indonesia/Malaysia)", "Monsoon Asia Wet Paddy"],
          primarySource: "Local names of slash-and-burn cultivation",
          examSummary:
            "Primitive slash-and-burn agriculture is called Jhuming (NE India), Milpa (Central America/Mexico), and Ladang (Indonesia/Malaysia). By contrast, Intensive Subsistence (Wet Paddy vs Non-Paddy in Monsoon Asia) uses tiny plots, heavy manual labour, and manure for high yield per acre.",
          hinglishHook: "Slash-and-Burn Names = J-M-L: Jhum (NE India), Milpa (Mexico), Ladang (Malaysia/Indonesia)!",
          narrationTag: "Subsistence Systems",
          hinglishNarration:
            "Shifting cultivation ke exam names yaad kar lo: North East India mein Jhuming, Mexico mein Milpa, aur Indonesia-Malaysia mein Ladang! Jabki Monsoon Asia mein tiny plots par Intensive Paddy farming hoti hai.",
        },
        {
          id: "hs-geo4-plantation",
          label: "Plantation & Extensive Commercial Grain Farming",
          dateOrPeriod: "Colonial Legacy vs Steppes/Prairies",
          keywords: ["Single Cash Crop Estates", "High Yield per Acre vs Per Person", "Prairies/Pampas/Steppes/Downs"],
          primarySource: "Tea/Coffee/Rubber plantations vs Mechanised Wheat Prairies",
          examSummary:
            "Introduced by Europeans in colonies (French cocoa in W. Africa, British tea in India/Sri Lanka, Dutch sugarcane in Indonesia), plantations are huge single-crop estates. Extensive Commercial Grain farming (Eurasian Steppes, US Prairies, Argentine Pampas, Aus Downs) uses machines for huge yield per person.",
          hinglishHook: "Plantation = Colonial single cash crop estates; Commercial Grain = Mechanised wheat belts (high yield PER PERSON)!",
          narrationTag: "Plantation & Grain",
          hinglishNarration:
            "Plantations colonial era ki single cash crop estates hain jaise Assam Tea ya Brazil Coffee Fazendas! Jabki Prairies aur Pampas mein machines se Extensive Wheat farming hoti hai — low yield per acre par highest yield per person!",
        },
        {
          id: "hs-geo4-medit",
          label: "Mediterranean Viticulture, Dairy & Truck Farming",
          dateOrPeriod: "Specialized Market Farming",
          keywords: ["Viticulture (Grapes/Wine)", "Dairy (No Off-Season)", "Truck Farming (Overnight Market)", "Kolkhoz"],
          primarySource: "Specialized European and North American farming belts",
          examSummary:
            "Mediterranean farming excels in viticulture (grape cultivation for wine, raisins, olives). Dairy farming thrives near urban markets with no off-season. Truck farming grows vegetables packed and trucked overnight; Factory farming raises stall-fed poultry/cattle; Kolkhoz was Soviet collective farming.",
          hinglishHook: "Viticulture = Grapes (Mediterranean); Truck Farming = Overnight vegetable trucks; Kolkhoz = USSR Collective!",
          narrationTag: "Specialized Farming",
          hinglishNarration:
            "Mediterranean region Viticulture yaani grapes aur wine ke liye famous hai! Dairy mein koi off-season nahi hota, aur cities ko overnight vegetables bhejne ko Truck Farming kehte hain.",
        },
      ],
      keyTerms: [
        { term: "Viticulture", definition: "Specialty grape cultivation characteristic of Mediterranean regions for high-quality wines and raisins." },
        { term: "Truck Farming", definition: "Specialized vegetable farming governed by the overnight distance a truck can haul produce to urban markets." },
      ],
      importantDates: [
        { date: "19th–20th C", event: "Colonial plantations & mechanised grain belts reshape global agricultural trade" },
      ],
      primarySources: ["NCERT Agricultural Typology Classifications"],
      hinglishRecallHook: "J-M-L (Jhum/Milpa/Ladang) + High Per Person (Prairies) + Viticulture (Grapes) + Truck (Overnight Veg)!",
      fiveMarkQuestion: "Explain the distinguishing characteristics of Plantation Agriculture and Extensive Commercial Grain Cultivation.",
      fiveMarkIntro: "Global commercial farming varies sharply according to colonial history, labour availability, and land abundance.",
      fiveMarkPoints: [
        "Plantation Origins & Crops: Initiated by colonial powers across tropics for single cash crops—tea, coffee, rubber, cocoa, sugarcane.",
        "Plantation Organization: Large estates, massive capital, cheap local labour, scientific management, and export transport links.",
        "Extensive Grain Regions: Mid-latitude semi-arid grasslands—Steppes, Prairies, Pampas, Velds, Downs, Canterbury Plains.",
        "Mechanisation & Yield Profile: Totally mechanised wheat farms produce modest yield per acre but the highest yield per person.",
        "Economic Contrast: Plantations rely on intensive labour and processing factories, whereas grain belts rely on combines and sparse labour.",
      ],
      fiveMarkConclusion: "Both systems remain deeply embedded in global agricultural supply chains.",
    },
    {
      id: "geo4-t3-mining",
      number: 3,
      title: "Co-operative vs Collective Farming & Mining",
      subtitle: "Denmark's co-op model, Soviet Kolkhoz & Surface vs Shaft mining",
      timeframe: "Agrarian Institutions & Extraction",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo4-coop",
          label: "Co-operative vs Collective (Kolkhoz)",
          dateOrPeriod: "Institutional Farming",
          keywords: ["Voluntary Pool (Co-op)", "Denmark Success", "State Kolkhoz (USSR)", "Private Kitchen Plots"],
          primarySource: "Danish dairy co-operatives vs Soviet Kolkhoz model",
          examSummary:
            "In Co-operative farming (most successful in Denmark), farmers voluntarily pool resources for bulk buying/selling while keeping private ownership. In Collective farming (USSR's Kolkhoz), land and labour were socially/state pooled with quotas, allowing only tiny private plots.",
          hinglishHook: "Co-operative (Denmark) = Voluntary + Private farms intact; Collective/Kolkhoz (USSR) = Social ownership + State targets!",
          narrationTag: "Co-op vs Kolkhoz",
          hinglishNarration:
            "Co-operative farming mein farmers voluntarily judte hain aur apni ownership rakhte hain — Denmark iska top example hai! Jabki USSR ke Kolkhoz mein poori land socially pool hoti thi.",
        },
        {
          id: "hs-geo4-mining-fac",
          label: "Factors Affecting Mining Profitability",
          dateOrPeriod: "Physical & Economic Factors",
          keywords: ["Ore Grade & Size", "Depth of Deposit", "Market Demand & Tech", "Transport Cost"],
          primarySource: "Physical vs Economic determinants of mineral extraction",
          examSummary:
            "Mining viability depends on two sets of factors: Physical (size, grade, and mode of occurrence of ore) and Economic (market demand, technology, capital to build infrastructure, and labour/transport expenses).",
          hinglishHook: "Mining depends on 2 factors: Physical (Size, Grade, Depth) + Economic (Demand, Tech, Capital, Transport)!",
          narrationTag: "Mining Viability",
          hinglishNarration:
            "Har mineral mine profit nahi deti! Yeh depend karta hai Physical factors (ore grade, size, depth) aur Economic factors (demand, tech, capital aur transport) par.",
        },
        {
          id: "hs-geo4-methods",
          label: "Surface (Open-Cast) vs Underground (Shaft) Mining",
          dateOrPeriod: "Extraction Safety",
          keywords: ["Open-Cast (Cheap/Fast)", "Shaft Mining (Deep)", "Lifts, Haulage & Ventilation", "Poisonous Gases / Flood Risk"],
          primarySource: "Surface strip mining vs vertical shaft engineering",
          examSummary:
            "Open-cast (surface) mining is the easiest and cheapest method when ores lie close to the surface. When ores lie deep underground, vertical Shaft mining is required—using lifts, drills, and ventilation galleries, carrying serious risks of fires, floods, and poisonous gases.",
          hinglishHook: "Shallow ore = Open-Cast (Cheap & Safe); Deep ore = Shaft Mining (Costly, Vertical Lifts, High Risk)!",
          narrationTag: "Open-Cast vs Shaft",
          hinglishNarration:
            "Agar ore surface ke paas hai toh sasta Open-Cast mining karte hain; par deep ore ke liye vertical Shaft mining hoti hai jismein lifts, ventilation aur gas-flooding ka risk hota hai!",
        },
      ],
      keyTerms: [
        { term: "Kolkhoz", definition: "Collective farming model introduced in the former Soviet Union pooling land, livestock, and labour under state quotas." },
        { term: "Open-Cast Mining", definition: "Economical surface extraction used when mineral deposits lie near the earth's crust." },
      ],
      importantDates: [
        { date: "20th Century", event: "Shift of major mining employment toward developing economies" },
      ],
      primarySources: ["NCERT Ch. 4: Farming Organisation & Mining Methods"],
      hinglishRecallHook: "Co-op = Denmark; Kolkhoz = USSR; Open-Cast = Cheap Shallow; Shaft = Deep Risky!",
      fiveMarkQuestion: "Compare Open-Cast mining with Underground (Shaft) mining and explain factors affecting mining profitability.",
      fiveMarkIntro: "Mineral extraction demands heavy capital investment shaped by geology and market economics.",
      fiveMarkPoints: [
        "Physical Determinants: Ore body size, mineral concentration (grade), and depth beneath overburden.",
        "Economic Determinants: Global demand, extraction technology, transport connectivity, and labour costs.",
        "Open-Cast (Surface) Mining: Conducted for shallow deposits; requires low overhead, allows rapid bulk output, and is relatively safer.",
        "Underground (Shaft) Mining: Necessary for deep seams; uses vertical shafts, galleries, lifts, and ventilation systems.",
        "Hazards & Shift: Shaft mining faces high accident rates from cave-ins, floods, and toxic gases; developed nations increasingly outsource mining due to rising labour costs.",
      ],
      fiveMarkConclusion: "Technological efficiency and safety protocols govern which deposits become economically viable mines.",
    },
  ]),

  "geo-5": buildTopicsFromSpecs([
    {
      id: "geo5-t1-location",
      number: 1,
      title: "Manufacturing Features & Weber's Location Factors",
      subtitle: "Mechanisation, specialisation, raw materials, labour & agglomeration economies",
      timeframe: "Industrial Geography",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo5-traits",
          label: "Modern Large-Scale Manufacturing Traits",
          dateOrPeriod: "Industrial Characteristics",
          keywords: ["Specialisation of Skills", "Mechanisation", "Technological Innovation", "Stratified Organisation"],
          primarySource: "Core attributes of modern industry in NCERT Ch. 5",
          examSummary:
            "Modern manufacturing relies on division of labour (each worker performs one task repeatedly), mechanised automation, R&D technological innovation, corporate management bureaucracy, and extreme geographic concentration covering under 10% of land.",
          hinglishHook: "Modern Industry = S-M-T-O: Specialisation, Mechanisation, Tech R&D, Organisational hierarchy!",
          narrationTag: "Manufacturing Traits",
          hinglishNarration:
            "Modern manufacturing small-scale crafts se bilkul alag hai — yahan specialisation of skills, full mechanisation, R&D tech innovation aur complex corporate organisation hoti hai!",
        },
        {
          id: "hs-geo5-factors",
          label: "Raw Materials, Market, Power & Transport",
          dateOrPeriod: "Cost Minimization",
          keywords: ["Weight-Losing Raw Material", "Sugar/Steel Near Source", "Perishable Dairy Near Market", "Agglomeration"],
          primarySource: "Industrial siting calculus in NCERT Ch. 5",
          examSummary:
            "Industries locate at least-cost points: weight-losing/perishable raw materials (sugar mills, iron-steel smelters) locate near inputs; bulky/fragile goods locate near urban markets; clustering yields 'agglomeration economies' from shared utilities.",
          hinglishHook: "Weight-losing raw material (Steel/Sugar) = Near Mine/Farm; Agglomeration = Pass-pass factories ka shared benefit!",
          narrationTag: "Location Drivers",
          hinglishNarration:
            "Factory wahan lagti hai jahan cost lowest ho: weight-losing goods jaise iron-steel raw material ke paas, aur clustering se factories ko 'Agglomeration Economies' ka profit milta hai!",
        },
        {
          id: "hs-geo5-footloose",
          label: "Footloose Industries & High-Tech Technopolies",
          dateOrPeriod: "Silicon Valley Model",
          keywords: ["Footloose (No Specific Raw Material)", "Light Components", "White-Collar R&D", "Silicon Valley / Forest"],
          primarySource: "Modern high-tech industrial estates (Technopolies)",
          examSummary:
            "Footloose industries (watchmaking, electronics) don't depend on heavy raw materials—they need small components and accessible highways. High-tech industries rely on white-collar scientists in landscaped office parks ('Technopolies') like Silicon Valley (San Francisco) and Silicon Forest (Seattle).",
          hinglishHook: "Footloose = Kahin bhi road ke paas lagao! Technopolies = Planned high-tech hubs (Silicon Valley)!",
          narrationTag: "Footloose & High-Tech",
          hinglishNarration:
            "Footloose industries kisi raw material se bandhi nahi hoti — sirf road connectivity aur light parts chahiye! Jabki High-Tech Technopolies mein white-collar scientists landscaped parks mein kaam karte hain, jaise Silicon Valley.",
        },
      ],
      keyTerms: [
        { term: "Footloose Industry", definition: "Industry free to locate anywhere with road access because it uses light component parts and produces negligible pollution." },
        { term: "Agglomeration Economies", definition: "Cost savings enjoyed by firms clustering near one another via shared transport, power, and services." },
      ],
      importantDates: [
        { date: "Post-1970s", event: "Rise of High-Tech Technopolies emphasizing R&D and white-collar labour" },
      ],
      primarySources: ["NCERT Ch. 5 Location & High-Tech Analysis"],
      hinglishRecallHook: "Weight-losing -> Source | Agglomeration -> Cluster savings | Footloose -> Flexible | Technopoly -> Silicon Valley!",
      fiveMarkQuestion: "Explain any five factors influencing the location of industries, highlighting the rise of Footloose industries.",
      fiveMarkIntro: "Industrialists select manufacturing sites that minimize combined production and distribution costs.",
      fiveMarkPoints: [
        "Access to Market: High purchasing-power regions (Western Europe, North America, East Asia) anchor final assembly hubs.",
        "Access to Raw Materials: Weight-losing, bulky, or perishable inputs (sugarcane, iron ore, timber) tie factories near extraction sites.",
        "Labour & Energy Supply: Skilled/low-cost workers and reliable electricity (historically coalfields, now hydro/grid) remain essential.",
        "Transport & Agglomeration Economies: Fast rail/port corridors and clustering reduce overhead through shared linkages.",
        "Footloose Rise: Lightweight, high-value components allow clean electronics/software firms to cluster flexibly along highways as Technopolies.",
      ],
      fiveMarkConclusion: "Modern transport and digital coordination steadily loosen traditional raw-material constraints.",
    },
    {
      id: "geo5-t2-classify",
      number: 2,
      title: "Classification of Industries: Size, Inputs & Ownership",
      subtitle: "Cottage vs Small vs Large Scale; Basic vs Consumer; Public, Private & Joint",
      timeframe: "Industrial Matrix",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo5-size",
          label: "Household (Cottage), Small & Large Scale",
          dateOrPeriod: "Classification by Size",
          keywords: ["Household (Family Labour)", "Small-Scale (Power Driven)", "Large-Scale (Assembly Line)", "Capital Intensity"],
          primarySource: "Scale-based industrial hierarchy in NCERT",
          examSummary:
            "Household/cottage industry is the smallest unit using family labour, local raw materials, and simple hand tools (pottery, baskets). Small-scale uses local inputs, simple power machines, and semi-skilled workers; Large-scale uses huge capital, global raw materials, and assembly lines.",
          hinglishHook: "Size = 3 Tiers: Household (Family + Hand tools) < Small-Scale (Local + Simple machines) < Large-Scale (Assembly lines)!",
          narrationTag: "Classification by Size",
          hinglishNarration:
            "Size ke basis par 3 types hain: Household ya Cottage (family + hand tools), Small-Scale (power machines + jobs), aur Large-Scale (massive capital aur assembly lines)!",
        },
        {
          id: "hs-geo5-input",
          label: "Inputs & Outputs (Basic vs Consumer)",
          dateOrPeriod: "Classification by Input/Output",
          keywords: ["Agro-Based (Sugar/Tea)", "Mineral/Chemical/Forest", "Basic Industry (Iron & Steel)", "Consumer Goods"],
          primarySource: "Basic vs non-basic output distinction",
          examSummary:
            "By raw material, industries are Agro-based, Mineral-based, Chemical-based (petrochemicals), Forest-based (paper/lac), or Animal-based (leather/wool). By output, Basic industries supply inputs to other factories (iron & steel → machinery), whereas Consumer goods serve direct buyers (tea, TVs).",
          hinglishHook: "Basic Industry = Jiska product doosre factories mein machine banaye (Iron & Steel)! Consumer = Direct public use!",
          narrationTag: "Inputs & Outputs",
          hinglishNarration:
            "Output ke basis par Iron & Steel ek Basic Industry hai kyunki isse baaki factories ki machines banti hain — jabki bread, soap ya paper Consumer Goods hain!",
        },
        {
          id: "hs-geo5-owner",
          label: "Public, Private & Joint Sector Ownership",
          dateOrPeriod: "Classification by Ownership",
          keywords: ["Public (State Owned)", "Private (Capitalist)", "Joint Sector (Public + Private)", "Socialist vs Mixed"],
          primarySource: "Ownership typology in NCERT Ch. 5",
          examSummary:
            "Public Sector enterprises are owned and managed by governments (dominant in socialist states and Indian PSUs); Private Sector firms belong to individual/corporate investors; Joint Sector ventures combine state and private capital.",
          hinglishHook: "Ownership = Public (Govt), Private (Individuals), Joint (Govt + Private partnership)!",
          narrationTag: "Ownership Sectors",
          hinglishNarration:
            "Ownership teen tarah ki hoti hai: Public Sector (government owned), Private Sector (individual investors), aur Joint Sector jahan dono collaborate karte hain!",
        },
      ],
      keyTerms: [
        { term: "Household (Cottage) Industry", definition: "Smallest manufacturing unit where artisans use local raw materials and simple hand tools with family labour." },
        { term: "Basic Industry", definition: "Industry whose finished output (e.g., steel) becomes raw material for building tools and other factories." },
      ],
      importantDates: [
        { date: "Modern Era", event: "Expansion of small-scale manufacturing across labour-abundant economies like India & China" },
      ],
      primarySources: ["NCERT Ch. 5 Industrial Classification Chart"],
      hinglishRecallHook: "Size (Cottage/Small/Large) + Basic (Steel = Backbone) + Ownership (Public/Private/Joint)!",
      fiveMarkQuestion: "Classify manufacturing industries on the basis of size and ownership, comparing Cottage and Small-Scale industries.",
      fiveMarkIntro: "Manufacturing industries span hand-crafted household workshops to multinational automated complexes.",
      fiveMarkPoints: [
        "Household (Cottage) Industry: Operates at home with family artisans, simple hand tools, and local inputs primarily for local barter or sale.",
        "Small-Scale Industry: Located in workshops outside home using simple power-driven machinery and hired semi-skilled labour—crucial for rural employment.",
        "Large-Scale Industry: Involves massive capital, global supply chains, energy intensity, and assembly-line specialisation.",
        "Public & Private Sectors: Public enterprises are state-managed for strategic/welfare goals, while Private firms maximize capitalist profit.",
        "Joint Sector: Bridges public oversight with private efficiency through shared equity.",
      ],
      fiveMarkConclusion: "Developing countries rely heavily on small-scale industry to absorb surplus agrarian labour.",
    },
    {
      id: "geo5-t3-iron",
      number: 3,
      title: "Ruhr Region, Iron-Steel & Cotton Textile Belts",
      subtitle: "'Rust Bowl' transition, 'Basic Industry' hubs & Spinning/Weaving sectors",
      timeframe: "Classic Heavy & Light Belts",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo5-ruhr",
          label: "The Ruhr Coalfield & 'New Ruhr' Shift",
          dateOrPeriod: "Germany's Industrial Heart",
          keywords: ["80% German Steel", "Coalfield Exhaustion", "Opel Cars & Universities", "New Ruhr Clean Landscape"],
          primarySource: "Post-industrial transition of Germany's Ruhr Valley",
          examSummary:
            "For decades the Ruhr coalfield produced 80% of Germany's steel. As coal demand fell and ore exhausted, the 'New Ruhr' pivoted away from smoke-stack steel toward Opel car plants, chemical units, universities, and out-of-town shopping malls.",
          hinglishHook: "Old Ruhr = 80% German Steel & Coal; New Ruhr = Opel Cars, Universities & Shopping Malls!",
          narrationTag: "Ruhr Transformation",
          hinglishNarration:
            "Germany ka Ruhr region kabhi 80% German steel banata tha! Coal ghatne par 'New Ruhr' ne khud ko transform kiya — ab wahan Opel car plants, chemical units aur universities hain.",
        },
        {
          id: "hs-geo5-steel",
          label: "Iron & Steel: Pittsburgh 'Rust Bowl' to China/Asia",
          dateOrPeriod: "Basic Industry Shifts",
          keywords: ["Coking Coal + Limestone + Iron Ore", "Pittsburgh 'Rust Bowl'", "Great Lakes Ports", "Mini Steel Mills"],
          primarySource: "Global distribution of Integrated Iron & Steel plants",
          examSummary:
            "Smelting iron ore in blast furnaces with coking coal and limestone anchors integrated steel plants near coal/iron belts (Great Lakes, Ruhr, Chotanagpur, Wuhan/Shanghai). Today Pittsburgh is losing ground as a 'Rust Bowl', while Asia (China, India, Japan) leads global output.",
          hinglishHook: "Pittsburgh = 'Rust Bowl' of USA! Steel ko chahiye: Iron Ore + Coking Coal + Limestone + Manganese!",
          narrationTag: "Iron & Steel Hubs",
          hinglishNarration:
            "Iron & Steel ko Basic Industry kehte hain — iske liye Iron Ore, Coking Coal aur Limestone chahiye! USA ka Pittsburgh ab 'Rust Bowl' kehlata hai kyunki steel shift hokar Asia mein boom kar raha hai.",
        },
        {
          id: "hs-geo5-cotton",
          label: "Cotton Textile: Handloom, Powerloom & Mill",
          dateOrPeriod: "3 Sub-Sectors",
          keywords: ["Handloom (Labour Intensive)", "Powerloom (Less Labour)", "Mill Sector (Capital)", "Shift to Asia"],
          primarySource: "Raw cotton as a non-weight-losing raw material",
          examSummary:
            "Raw cotton loses virtually no weight during spinning/weaving, so mills can locate near markets or cheap labour. It splits into three sub-sectors: Handloom (highly labour-intensive, semi-skilled), Powerloom (machines, higher volume), and Mill sector (capital-intensive quality cloth)—increasingly concentrated in India, China, Pakistan, and Uzbekistan.",
          hinglishHook: "Cotton = Pure (non-weight-losing) raw material -> 3 sectors: Handloom, Powerloom, Mill!",
          narrationTag: "Cotton Textile Sectors",
          hinglishNarration:
            "Cotton textile mein raw cotton apna weight nahi khota, isliye mills markets ya labour ke paas lagti hain! Iske 3 sub-sectors hain: Handloom, Powerloom aur Mill sector.",
        },
      ],
      keyTerms: [
        { term: "Rust Bowl (Pittsburgh)", definition: "Nickname for once-dominant US steel belts in the Upper Ohio valley that declined due to global competition." },
        { term: "New Ruhr Landscape", definition: "Post-industrial makeover of Germany's Ruhr valley replacing steelworks with automotive, university, and service hubs." },
      ],
      importantDates: [
        { date: "Late 20th C", event: "Shift of global steel and textile production from Western Europe/US to East & South Asia" },
      ],
      primarySources: ["NCERT Ch. 5 Case Studies: Ruhr, Iron-Steel & Cotton Textiles"],
      hinglishRecallHook: "Ruhr (80% -> New Ruhr Opel) + Pittsburgh (Rust Bowl) + Cotton (3 Sectors, non-weight-losing)!",
      fiveMarkQuestion: "Explain the industrial transformation of the Ruhr region in Germany and describe the three sub-sectors of the cotton textile industry.",
      fiveMarkIntro: "Traditional smokestack manufacturing belts have steadily restructured toward modern services and relocated toward Asian markets.",
      fiveMarkPoints: [
        "Ruhr Heritage: Built upon rich coal deposits, once producing 80% of Germany's steel alongside heavy waterways.",
        "New Ruhr Makeover: Coal decline and pollution pushed transition toward Opel automobile assembly, chemical plants, universities, and malls.",
        "Cotton Handloom Sector: Labour-intensive, employing semi-skilled family weavers with low capital and artistic heritage.",
        "Cotton Powerloom Sector: Mechanised looms raising output per worker while cutting direct manual jobs.",
        "Cotton Mill Sector: Capital-intensive factory setups manufacturing high-grade bulk cloth across India, China, and Uzbekistan.",
      ],
      fiveMarkConclusion: "Regional adaptability determines whether old industrial belts stagnate or reinvent themselves.",
    },
  ]),

  "geo-6": buildTopicsFromSpecs([
    {
      id: "geo6-t1-tertiary",
      number: 1,
      title: "Tertiary Activities: Trade, Transport & Tourism",
      subtitle: "Commercial services, Isochrone lines, Node vs Link & Medical Tourism",
      timeframe: "Service Economy Foundations",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo6-trade",
          label: "Rural Mandis, Chain Stores & Periodic Markets",
          dateOrPeriod: "Trade & Commerce",
          keywords: ["Wholesale vs Retail", "Periodic Markets", "Chain Stores / Departmental", "Rural Marketing Centres"],
          primarySource: "Hierarchy of trading and retail formats in NCERT Ch. 6",
          examSummary:
            "Tertiary activities sell expertise and services rather than making tangible goods. Retail connects producers to consumers via fixed shops, departmental stores, chain stores (bulk buying), mail-order/internet, and weekly periodic markets in rural areas.",
          hinglishHook: "Tertiary = Services! Chain Stores bulk mein khareedte hain; Rural areas mein weekly Periodic Markets lagti hain!",
          narrationTag: "Trade & Retail",
          hinglishNarration:
            "Tertiary activities tangible goods nahi balki services aur expertise bechti hain! Cities mein Chain aur Departmental stores hote hain, jabki villages mein weekly Periodic Markets lagti hain.",
        },
        {
          id: "hs-geo6-trans",
          label: "Isochrone Lines, Nodes, Links & Accessibility",
          dateOrPeriod: "Transport Economics",
          keywords: ["Km / Time / Cost Distance", "Isochrone Lines", "Node (Meeting Point)", "Link (Route)"],
          primarySource: "Transport distance measures & network geometry",
          examSummary:
            "Transport distance is measured in three ways: km distance (route length), time distance (hours taken), and cost distance (expense). Isochrone lines join places equal in travel time; transport networks comprise Nodes (junctions) and Links (roads/lines).",
          hinglishHook: "Isochrone = Equal travel TIME lines! Network = Nodes (junctions) + Links (routes)!",
          narrationTag: "Isochrones & Networks",
          hinglishNarration:
            "Transport distance 3 tareekon se measure hoti hai: km, time aur cost! Equal travel time waale places ko jodne waali lines ko 'Isochrone Lines' kehte hain, aur network mein Nodes aur Links hote hain.",
        },
        {
          id: "hs-geo6-tourism",
          label: "Tourism Factors & India's Medical Tourism Boom",
          dateOrPeriod: "World's Largest Tertiary Sector",
          keywords: ["Demand & Transport", "Climate / History / Scenery", "Medical Tourism (India/Thailand)", "Outsourcing Diagnostics"],
          primarySource: "India as a premier medical tourism destination",
          examSummary:
            "Tourism is the world's single largest tertiary activity (250M+ jobs), driven by climate, scenery, history, and affordability. Combining medical treatment with international tourism creates Medical Tourism—where India, Thailand, Singapore, and Malaysia lead via world-class affordable surgery.",
          hinglishHook: "Medical Tourism = Surgery + Vacation! India (2005: 55,000+ US patients) affordable world-class doctors ke liye top hai!",
          narrationTag: "Tourism & Medical Hub",
          hinglishNarration:
            "Tourism duniya ki largest tertiary activity hai! Jab international patients affordable world-class treatment ke liye India ya Thailand aate hain, toh use Medical Tourism kehte hain.",
        },
      ],
      keyTerms: [
        { term: "Isochrone Lines", definition: "Cartographic lines drawn on a map joining places equal in terms of the time taken to reach them." },
        { term: "Medical Tourism", definition: "Combination of international travel with affordable, high-quality medical treatment and recovery." },
      ],
      importantDates: [
        { date: "2005 CE", event: "Over 55,000 US patients visit India for medical tourism" },
      ],
      primarySources: ["NCERT Ch. 6 Service Sector Typology"],
      hinglishRecallHook: "Isochrone = Equal Time | Node+Link = Network | Tourism = Largest Tertiary | India = Medical Tourism!",
      fiveMarkQuestion: "What is Medical Tourism? Discuss the factors affecting tourism and explain the three ways transport distance is measured.",
      fiveMarkIntro: "Services now dominate developed economies and rapidly expanding trade hubs across Asia.",
      fiveMarkPoints: [
        "Transport Distance Measures: Measured by kilometre distance (actual route), time distance (travel duration), and cost distance (expense).",
        "Isochrone Lines: Map lines connecting points accessible within identical travel time.",
        "Factors Driving Tourism: Rising disposable income/leisure (demand) and improved highways/airlines (transport accessibility).",
        "Tourist Attractions: Warm coastal climates (Mediterranean), scenic mountains, historic monuments, and affordable culture.",
        "Medical Tourism: India, Thailand, Singapore, and Malaysia attract global patients by pairing skilled hospital care with cost savings and diagnostic outsourcing.",
      ],
      fiveMarkConclusion: "Connectivity and specialised skills continue expanding high-value service exports.",
    },
    {
      id: "geo6-t2-quat",
      number: 2,
      title: "Quaternary, Quinary ('Gold Collar') & Outsourcing",
      subtitle: "Knowledge sector, KPO vs BPO, Off-shoring & Home-shoring",
      timeframe: "Knowledge Economy",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo6-quat",
          label: "Quaternary Activities (Knowledge-Based)",
          dateOrPeriod: "Information Economy",
          keywords: ["Collection, Production & Dissemination", "R&D Scientists", "Mutual Fund Managers", "Tax Consultants"],
          primarySource: "Knowledge-oriented quaternary workers in NCERT Ch. 6",
          examSummary:
            "Quaternary activities centre on knowledge—collection, production, and dissemination of information (R&D scientists, software developers, tax consultants, mutual fund managers). Like tertiary work, they are not tied to raw materials or local markets.",
          hinglishHook: "Quaternary = Knowledge & R&D! Software, scientists, tax consultants — pure brainpower!",
          narrationTag: "Quaternary Sector",
          hinglishNarration:
            "Tertiary ke upar aata hai Quaternary sector — jo pure knowledge, R&D, software aur information analysis par chalta hai, jaise scientists aur financial advisors!",
        },
        {
          id: "hs-geo6-quinary",
          label: "Quinary Activities ('Gold Collar' Professions)",
          dateOrPeriod: "Top Decision Makers",
          keywords: ["Gold Collar", "Policy Formulators", "CEOs & Senior Officials", "Highest Level Decisions"],
          primarySource: "NCERT definition of Quinary 'Gold Collar' roles",
          examSummary:
            "Quinary activities represent the highest level of decision-makers and policy-formulators—senior business executives, government officials, research scientists, and legal/financial consultants, termed 'Gold Collar' professions.",
          hinglishHook: "Quinary = GOLD Collar! Top CEOs, Senior Policy Makers aur Supreme Consultants!",
          narrationTag: "Gold Collar Quinary",
          hinglishNarration:
            "Sabse top level par aate hain Quinary activities yaani 'Gold Collar' professionals — CEOs, senior government officers aur top policy makers!",
        },
        {
          id: "hs-geo6-bpo-kpo",
          label: "BPO vs KPO & Off-Shoring",
          dateOrPeriod: "Global Outsourcing",
          keywords: ["Off-Shoring", "BPO (Call Centres/Data)", "KPO (R&D, Legal, IP)", "Home-Shoring"],
          primarySource: "Comparative outsourcing hubs: India, Philippines, Eastern Europe",
          examSummary:
            "Outsourcing transfers work to external agencies to cut costs and lift efficiency; shifting overseas is Off-shoring. BPO handles routine customer support/data entry, whereas KPO (Knowledge Process Outsourcing) needs skilled professionals (e-learning, legal research, IP, banking analytics).",
          hinglishHook: "BPO = Routine Business/Voice support; KPO = High-skill Knowledge (Legal, R&D, IP) — India/Philippines top hubs!",
          narrationTag: "BPO vs KPO",
          hinglishNarration:
            "Companies cost ghatane ke liye kaam overseas 'Off-shore' karti hain! BPO routine voice/data kaam hai, jabki KPO mein high-skilled Legal, R&D aur Banking analytics hota hai.",
        },
      ],
      keyTerms: [
        { term: "Gold Collar Professions", definition: "Quinary specialists and top executives responsible for policy creation and high-level strategic decisions." },
        { term: "KPO vs BPO", definition: "KPO outsources skill-intensive analytical/R&D work, whereas BPO outsources routine customer and back-office business processes." },
      ],
      importantDates: [
        { date: "1990s–Present", event: "India emerges as a global leader in IT-BPO and KPO outsourcing" },
      ],
      primarySources: ["NCERT Ch. 6 Colour of Collar & KPO Analysis"],
      hinglishRecallHook: "Red = Primary | Pink/White = Service | GOLD = Quinary CEOs | KPO > BPO skill!",
      fiveMarkQuestion: "Distinguish between Quaternary and Quinary activities, and explain how KPO differs from BPO.",
      fiveMarkIntro: "Advanced economies shift workforce share away from factories toward specialised knowledge creation and executive decision-making.",
      fiveMarkPoints: [
        "Quaternary Focus: Revolves around collecting, processing, and sharing specialized information (R&D, tax consultancy, software).",
        "Quinary ('Gold Collar') Roles: Encompasses the pinnacle decision-makers—corporate CEOs, senior policymakers, and leading legal advisors.",
        "Rationale of Outsourcing: Firms off-shore jobs to India, Philippines, or Eastern Europe where English-speaking skilled labour costs less.",
        "BPO Nature: Covers routine customer support, tele-marketing, and standardized back-office workflows.",
        "KPO Edge: Involves high-end analytical tasks—e-learning, medical diagnostics, legal/patent research, creating far greater value per employee.",
      ],
      fiveMarkConclusion: "Knowledge-intensive outsourcing has turned human skill into developing countries' premier export.",
    },
    {
      id: "geo6-t3-divide",
      number: 3,
      title: "The Digital Divide & People-Oriented Services",
      subtitle: "Global ICT inequality, Rural–Urban gaps & Personal/Informal sector",
      timeframe: "Contemporary Issues",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo6-divide",
          label: "The Global & Domestic Digital Divide",
          dateOrPeriod: "ICT Inequality",
          keywords: ["Information & Communication Tech", "Developed vs Developing", "Metro vs Rural India", "Bandwidth Access"],
          primarySource: "Uneven spatial diffusion of Internet & ICT",
          examSummary:
            "Benefits of Information and Communication Technology (ICT) are distributed unevenly across countries and within nations. While developed economies race ahead digitally, many developing countries—and rural areas inside India compared to Mumbai or Bengaluru—lag behind, creating a 'Digital Divide'.",
          hinglishHook: "Digital Divide = Metro/Developed areas fast ICT access vs Rural/Developing areas left behind!",
          narrationTag: "Digital Divide",
          hinglishNarration:
            "Har kisi ke paas equal internet aur ICT access nahi hai! Developed vs Developing nations ke beech — aur India ke metros jaise Bengaluru vs villages ke beech — isi gap ko 'Digital Divide' kehte hain.",
        },
        {
          id: "hs-geo6-personal",
          label: "Unorganised Personal Services (Dabbawalas)",
          dateOrPeriod: "Informal Urban Services",
          keywords: ["Migrant Domestic Workers", "Mumbai Dabbawala System", "Low-Skilled Entry", "Unregulated Sector"],
          primarySource: "Mumbai Dabbawala lunch-box delivery network case",
          examSummary:
            "Personal services serve everyday individuals (housekeepers, cooks, gardeners) and often employ unorganised migrant workers. Yet disciplined informal cooperatives like Mumbai's Dabbawalas deliver hundreds of thousands of hot home-cooked tiffins daily with near-zero error.",
          hinglishHook: "Mumbai Dabbawalas = Unorganised sector ka brilliant Six-Sigma coordination example!",
          narrationTag: "Personal Services",
          hinglishNarration:
            "Cities mein gardeners, cooks aur housekeepers unorganised personal services mein aate hain — aur ismein Mumbai ka famous Dabbawala tiffin network discipline ki legendary misaal hai!",
        },
        {
          id: "hs-geo6-quinary-emp",
          label: "Shift of Employment to Tertiary Economies",
          dateOrPeriod: "Developed Country Profile",
          keywords: ["Over 75% in Services", "Lower Manufacturing Share", "Producer vs Consumer Services", "High-Income Multiplier"],
          primarySource: "Sectoral employment breakdown across OECD countries",
          examSummary:
            "In advanced economies, over 75% of workers now occupy tertiary, quaternary, and quinary jobs as automation trims factory headcount. Services fuel innovation, banking, logistics, and urban economic multipliers.",
          hinglishHook: "Developed nations mein >75% workforce Service Sector mein hai!",
          narrationTag: "Service Shift",
          hinglishNarration:
            "Developed countries mein aaj 75% se zyada log Service Sector mein kaam karte hain, kyunki automation ne factory jobs kam kiye hain aur knowledge jobs badhaye hain.",
        },
      ],
      keyTerms: [
        { term: "Digital Divide", definition: "Unequal distribution of Information and Communication Technology (ICT) access between regions, nations, or rural-urban populations." },
        { term: "Mumbai Dabbawala", definition: "Iconic informal urban tiffin-delivery network exemplifying precision logistics in personal services." },
      ],
      importantDates: [
        { date: "21st Century", event: "Digital infrastructure and mobile internet shrink—yet highlight—domestic ICT disparities" },
      ],
      primarySources: ["NCERT Ch. 6: Digital Divide & Mumbai Dabbawalas"],
      hinglishRecallHook: "Digital Divide = Metro vs Rural ICT gap; Dabbawala = Personal service efficiency; >75% Services in rich nations!",
      fiveMarkQuestion: "What is meant by the 'Digital Divide'? Explain why it occurs both globally and within nations like India.",
      fiveMarkIntro: "Rapid digital transformation creates stark spatial inequalities in who benefits from the knowledge economy.",
      fiveMarkPoints: [
        "Concept: The Digital Divide measures uneven access to Information and Communication Technology (computers, high-speed internet, digital literacy).",
        "Global Disparity: Wealthy nations deploy broadband, e-commerce, and AI infrastructure far faster than low-income nations.",
        "Domestic Urban–Rural Gap: In India, metropolitan cities like Bengaluru, Delhi, and Mumbai enjoy rich ICT ecosystems while remote villages lag.",
        "Economic Consequences: Limits remote education, telemedicine, banking, and high-paying KPO jobs for marginalized groups.",
        "Policy Need: Expanding rural fibre, affordable devices, and digital literacy is essential to prevent widening socio-economic inequality.",
      ],
      fiveMarkConclusion: "Bridging the digital divide is vital to make quaternary growth socially inclusive.",
    },
  ]),

  "geo-8": buildTopicsFromSpecs([
    {
      id: "geo8-t1-basis",
      number: 1,
      title: "History & Five Bases of International Trade",
      subtitle: "Barter, Jon Beel Mela, Silk Route, Slave Trade & Comparative Advantage",
      timeframe: "Historical to Modern Trade",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo8-history",
          label: "Barter (Jon Beel Mela), Silk Route & Colonial Trade",
          dateOrPeriod: "Evolution of Trade",
          keywords: ["Jon Beel Mela (Assam)", "Silk Route (6,000 km)", "15th C Slave Trade", "Industrial Revolution"],
          primarySource: "Jon Beel Mela (Assam barter fair) & ancient Silk Route",
          examSummary:
            "Trade began as barter (still celebrated yearly at Assam's Jon Beel Mela) and expanded along the 6,000-km Silk Route linking Rome and China. Colonial expansion spawned the horrific Slave Trade (15th–19th C) before the Industrial Revolution turned colonies into raw-material suppliers.",
          hinglishHook: "Jon Beel Mela (Assam) = Live Barter fair today! Silk Route = 6,000 km Rome to China!",
          narrationTag: "Trade Evolution",
          hinglishNarration:
            "Trade Barter se shuru hua — jiski live misaal Assam ka Jon Beel Mela hai! Phir 6,000 km lamba Silk Route Rome ko China se joda, aur 15th century mein tragic Slave Trade dekha gaya.",
        },
        {
          id: "hs-geo8-basis",
          label: "Five Geographic Bases of International Trade",
          dateOrPeriod: "Why Nations Trade",
          keywords: ["Natural Resources", "Population/Cultural Factors", "Economic Development", "Foreign Investment & Transport"],
          primarySource: "Five structural drivers of trade in NCERT Ch. 8",
          examSummary:
            "International trade rests on five bases: (1) Difference in national resources (geology, mineral belts, climate), (2) Population factors (Chinese porcelain, Iranian carpets; dense nations import food), (3) Stage of economic development, (4) Foreign investment, and (5) Ocean/air transport breakthroughs.",
          hinglishHook: "5 Bases = R-P-E-F-T: Resources, Population/Culture, Economic stage, Foreign investment, Transport!",
          narrationTag: "Five Bases of Trade",
          hinglishNarration:
            "Countries 5 reasons se trade karti hain — R-P-E-F-T: uneven Resources, Population & Cultural specialities (Iranian carpets, Chinese porcelain), Economic stage, Foreign investment aur Transport!",
        },
        {
          id: "hs-geo8-aspect",
          label: "Volume, Composition & Balance of Trade",
          dateOrPeriod: "Trade Metrics",
          keywords: ["Volume vs Value", "Bilateral vs Multilateral", "Favourable vs Negative Balance", "Dumping"],
          primarySource: "Balance of Trade & Dumping concepts",
          examSummary:
            "Trade volume is measured by value (not mere tonnage). Balance of Trade compares exports vs imports: Exports > Imports = Favourable/Positive; Imports > Exports = Negative/Unfavourable. Selling goods abroad below domestic cost to capture markets is called 'Dumping'.",
          hinglishHook: "Export > Import = Favourable BOT! Sasta foreign mein bechna cost se kam par = DUMPING!",
          narrationTag: "Balance & Dumping",
          hinglishNarration:
            "Agar Exports Imports se zyada hain toh Balance of Trade Favourable hai! Aur agar koi desh foreign market capture karne ke liye cost se bhi saste price par goods beche toh use 'Dumping' kehte hain.",
        },
      ],
      keyTerms: [
        { term: "Balance of Trade (BOT)", definition: "Difference in monetary value between a nation's total exports and total imports over a year." },
        { term: "Dumping", definition: "Practice of selling a commodity in foreign markets at a price lower than its home-market production cost." },
      ],
      importantDates: [
        { date: "1807–1833", event: "Slave trade officially abolished in Denmark (1792), Britain (1807), and US (1808)" },
      ],
      primarySources: ["Jon Beel Mela (Guwahati, Assam)", "NCERT Ch. 8 Bases of Trade"],
      hinglishRecallHook: "Jon Beel = Barter; Silk = 6000km; 5 Bases = R-P-E-F-T; BOT = Export - Import; Dumping = Predatory pricing!",
      fiveMarkQuestion: "Explain the five bases of international trade and define 'Balance of Trade' and 'Dumping'.",
      fiveMarkIntro: "International trade arises from specialization, uneven resource endowments, and comparative cost advantages.",
      fiveMarkPoints: [
        "Difference in National Resources: Climate, soils, and geological belts compel exchange of ores, fuels, and crops.",
        "Population Factors: Cultural specialities (e.g., Iranian carpets, Indian handicrafts) and sheer domestic consumption drive imports.",
        "Stage of Economic Development: Agrarian nations trade farm products for industrial nations' machinery.",
        "Foreign Investment & Transport: Capital flows build mines/plantations in developing lands; refrigerated ships connect distant markets.",
        "Balance of Trade & Dumping: BOT equals Exports minus Imports (favourable when positive); Dumping sells exports below domestic cost to crush rivals.",
      ],
      fiveMarkConclusion: "Fair rules must balance comparative advantage against predatory trade practices.",
    },
    {
      id: "geo8-t2-wto",
      number: 2,
      title: "GATT to WTO & Regional Trade Blocs",
      subtitle: "1948 GATT, 1995 WTO Transformation, Free Trade Critique & OPEC/EU/ASEAN",
      timeframe: "1948–Present",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo8-wto",
          label: "GATT (1948) → WTO (1995, Geneva)",
          dateOrPeriod: "1948 & 1995",
          keywords: ["GATT (1948)", "WTO (1 Jan 1995)", "Geneva HQ", "Services & IP Rules"],
          primarySource: "Creation of World Trade Organisation (1995)",
          examSummary:
            "Formed in 1948 as GATT (General Agreement on Tariffs and Trade) to slash tariffs, it was transformed on 1 January 1995 into the permanent World Trade Organisation (WTO, HQ Geneva), widening global rules into services, banking, and intellectual property rights.",
          hinglishHook: "1948 GATT -> 1 Jan 1995 WTO (HQ: Geneva) — goods ke saath Services & IPR bhi regulate karta hai!",
          narrationTag: "GATT to WTO",
          hinglishNarration:
            "1948 mein tariffs kam karne ke liye GATT bana, aur 1 January 1995 ko wahi permanent WTO (World Trade Organisation) ban gaya jiska HQ Geneva mein hai!",
        },
        {
          id: "hs-geo8-critique",
          label: "Concerns About Free Trade & WTO",
          dateOrPeriod: "Developing World Critique",
          keywords: ["Rich Protect Farm Subsidies", "Health & Environment", "Dumping Threat", "Unequal Bargaining"],
          primarySource: "Developing countries' critiques of WTO negotiations",
          examSummary:
            "Critics argue WTO rules favour rich nations: developed countries force poor markets open while shielding their own farm subsidies, and unrestricted trade can hurt workers' rights, local ecosystems, and health standards.",
          hinglishHook: "WTO Critique: Rich countries apni markets mein farm subsidies bachate hain par poor countries ke gates khulwate hain!",
          narrationTag: "Free Trade Debate",
          hinglishNarration:
            "Critics kehte hain free trade har baar fair nahi hota — rich nations apni agriculture subsidies hold karti hain jabki developing nations par markets kholne ka pressure dalti hain.",
        },
        {
          id: "hs-geo8-blocs",
          label: "Major Regional Trade Blocs",
          dateOrPeriod: "Regional Agreements",
          keywords: ["ASEAN (Jakarta)", "EU (Brussels)", "OPEC (Vienna)", "SAFTA / CIS / NAFTA"],
          primarySource: "Table 8.1: Major Regional Trade Blocs in NCERT",
          examSummary:
            "Over 120 Regional Trade Blocs remove intra-bloc tariffs to accelerate neighbourly trade: EU (HQ Brussels), ASEAN (Jakarta), OPEC oil exporters (Vienna), NAFTA/USMCA, CIS (Minsk), LAIA (Montevideo), and South Asia's SAFTA.",
          hinglishHook: "HQs Remember: EU (Brussels), ASEAN (Jakarta), OPEC (Vienna), CIS (Minsk)!",
          narrationTag: "Regional Trade Blocs",
          hinglishNarration:
            "Padosi deshon ke beech fast trade ke liye 120+ Regional Trade Blocs bane hain — jaise Brussels mein EU, Jakarta mein ASEAN, Vienna mein OPEC aur South Asia mein SAFTA!",
        },
      ],
      keyTerms: [
        { term: "World Trade Organisation (WTO)", definition: "Permanent international body founded in 1995 (replacing 1948 GATT) setting global trade rules and settling disputes." },
        { term: "Regional Trade Blocs", definition: "Groups of geographically proximate nations lowering tariffs among members to boost regional commerce." },
      ],
      importantDates: [
        { date: "1948 / 1995", event: "GATT established (1948); converted into WTO on 1 January 1995 (Geneva)" },
      ],
      primarySources: ["NCERT Ch. 8 WTO & Regional Blocs Table"],
      hinglishRecallHook: "1948 GATT -> 1995 WTO (Geneva); Criticisms = Subsidies/Environment; Blocs = EU/ASEAN/OPEC/SAFTA!",
      fiveMarkQuestion: "Trace the transformation of GATT into the WTO and critically evaluate the impact of free trade on developing nations.",
      fiveMarkIntro: "Post-WWII multilateralism sought to replace tariff wars with predictable global trade rules.",
      fiveMarkPoints: [
        "GATT Origins (1948): Established to reduce customs duties and remove quantitative barriers among trading nations.",
        "WTO Creation (1 Jan 1995): Upgraded GATT into a permanent institution in Geneva covering services, telecom, and intellectual property.",
        "Dispute Resolution: Provides binding arbitration mechanisms between member governments.",
        "Concerns of Developing Nations: Developed countries retain heavy agricultural subsidies while demanding open markets elsewhere.",
        "Social & Ecological Costs: Unregulated competition risks domestic infant industries, labour rights, and environmental degradation.",
      ],
      fiveMarkConclusion: "Equitable trade governance requires balancing openness with safeguards for vulnerable economies.",
    },
    {
      id: "geo8-t3-ports",
      number: 3,
      title: "Gateways of International Trade: Types of Ports",
      subtitle: "Cargo handling vs Specialised Function & Location (Outports vs Entrepots)",
      timeframe: "Maritime Port Typology",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo8-cargo",
          label: "Cargo Types: Industrial, Commercial & Comprehensive",
          dateOrPeriod: "By Cargo Handled",
          keywords: ["Industrial Ports (Bulk Ore/Grain)", "Commercial Ports (Packaged/Passengers)", "Comprehensive Ports"],
          primarySource: "Classification of seaports by cargo in NCERT Ch. 8",
          examSummary:
            "By cargo handled: Industrial Ports manage bulk unpackaged cargo (coal, iron ore, grain); Commercial Ports handle packaged manufactures and passengers; Comprehensive Ports process huge volumes of bulk and general cargo—comprising most major world ports.",
          hinglishHook: "Cargo Ports = Industrial (Bulk Ore/Oil), Commercial (Packaged/Passengers), Comprehensive (All Big Ports)!",
          narrationTag: "Ports by Cargo",
          hinglishNarration:
            "Ports ko cargo ke basis par 3 parts mein baant-te hain: Industrial ports bulk ore-oil sambhalte hain, Commercial packaged goods-passengers, aur sabse bade hote hain Comprehensive ports!",
        },
        {
          id: "hs-geo8-loc",
          label: "Inland Ports vs Deep-Water Outports",
          dateOrPeriod: "By Location",
          keywords: ["Inland (Manchester, Kolkata, Memphis)", "Outport (Athens/Piraeus)", "Deep Water Feeder Ships"],
          primarySource: "Riverine inland ports vs deep-water coastal outports",
          examSummary:
            "Inland Ports sit away from sea coasts linked via rivers/canals (Kolkata on Hooghly, Manchester on ship canal, Duisburg on Rhine, Memphis on Mississippi). Outports are deep-water satellite ports handling mega-ships unable to reach shallow parent ports (Piraeus for Athens).",
          hinglishHook: "Inland Port = Kolkata (Hooghly), Memphis (Mississippi); Outport = Piraeus serves shallow Athens!",
          narrationTag: "Inland vs Outports",
          hinglishNarration:
            "Location ke hisaab se Inland Ports rivers par andar hote hain jaise Kolkata aur Duisburg! Jab parent port shallow ho toh bahar deep-water Outport banate hain jaise Athens ke liye Piraeus.",
        },
        {
          id: "hs-geo8-spec",
          label: "Specialised Ports: Entrepot, Packet, Oil & Naval",
          dateOrPeriod: "By Special Function",
          keywords: ["Entrepot (Singapore/Rotterdam)", "Packet Station (Dover–Calais)", "Oil Ports (Maracaibo/Abadan)", "Naval (Kochi/Karwar)"],
          primarySource: "Functional seaport types in NCERT Ch. 8",
          examSummary:
            "Specialised ports include: Oil Ports (Maracaibo, Abadan refinery), Ports of Call (refuel stops like Aden, Honolulu), Packet Stations (short-ferry passenger crosses like Dover–Calais), Entrepot Ports (collecting centres for re-export: Singapore for Asia, Rotterdam for Europe), and Naval Ports (Kochi, Karwar).",
          hinglishHook: "Entrepot = Re-export hub (Singapore, Rotterdam); Packet = Ferry (Dover-Calais); Naval = Kochi & Karwar!",
          narrationTag: "Specialised Ports",
          hinglishNarration:
            "Function ke hisaab se: Singapore aur Rotterdam Entrepot ports hain (collection & re-export), Dover-Calais Packet station ferry ke liye, aur India mein Kochi-Karwar Naval ports hain!",
        },
      ],
      keyTerms: [
        { term: "Entrepot Port", definition: "Collection centre where goods from diverse countries are gathered for redistribution/re-export (e.g., Singapore, Rotterdam)." },
        { term: "Outport", definition: "Deep-water port built away from a shallow parent port to berth giant ocean vessels (e.g., Piraeus for Athens)." },
      ],
      importantDates: [
        { date: "Modern Maritime", event: "Containerisation concentrates bulk & packaged cargo in Comprehensive & Entrepot ports" },
      ],
      primarySources: ["NCERT Ch. 8 Port Classification Examples"],
      hinglishRecallHook: "Entrepot = Singapore/Rotterdam | Packet = Dover-Calais | Outport = Piraeus | Naval = Kochi/Karwar!",
      fiveMarkQuestion: "Classify seaports on the basis of location and specialised functions, giving suitable world examples.",
      fiveMarkIntro: "Seaports serve as the indispensable gateways connecting continental transport corridors with global oceanic highways.",
      fiveMarkPoints: [
        "Inland Ports: Located inland along navigable rivers or canals (e.g., Kolkata on Hooghly, Duisburg on Rhine, Memphis on Mississippi).",
        "Outports: Deep-water ports built to handle giant cargo vessels for shallow parent ports (e.g., Piraeus for Athens).",
        "Entrepot Ports: Major collection hubs importing goods solely for re-export across a region (e.g., Singapore, Rotterdam, Copenhagen).",
        "Packet Stations & Ports of Call: Packet stations ferry mail/passengers across narrow channels (Dover–Calais); Ports of Call refuel ships (Aden, Honolulu).",
        "Oil & Naval Ports: Oil ports specialize in tankers/refining (Maracaibo, Abadan); Naval ports anchor warships and repair yards (Kochi, Karwar).",
      ],
      fiveMarkConclusion: "Port specialization streamlines global maritime logistics across continents.",
    },
  ]),

  "geo-9": buildTopicsFromSpecs([
    {
      id: "geo9-t1-dist",
      number: 1,
      title: "India Population: Distribution & Four Growth Phases",
      subtitle: "2011 Density (382/km²) & 1901–Present Phases I to IV",
      timeframe: "Census of India 1901–2011",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo9-dist",
          label: "Uneven Spatial Distribution & 382/sq km Density",
          dateOrPeriod: "2011 Census",
          keywords: ["1,210M (2011)", "382 Persons/sq km", "Bihar (1102) vs Arunachal (17)", "UP Highest Share"],
          primarySource: "Census of India 2011 Spatial Density Data",
          examSummary:
            "India's 2011 population stood at 1,210 million with an average density of 382 persons/sq km (up from 117 in 1951). Spatial contrast is stark: Uttar Pradesh holds the highest share; Bihar peaks at 1,102/sq km while Arunachal Pradesh drops to 17/sq km (Delhi NCT: 11,297).",
          hinglishHook: "2011 India Density = 382/km² | Highest State = Bihar (1102) | Lowest = Arunachal (17) | Populous = UP!",
          narrationTag: "2011 Density Contrast",
          hinglishNarration:
            "2011 Census ke hisaab se India ki average density 382 persons per sq km thi! Par extremes dekho: Bihar mein 1,102 aur Arunachal Pradesh mein sirf 17!",
        },
        {
          id: "hs-geo9-phases12",
          label: "Phase I (1901–21 Stagnant) & Phase II (1921–51 Steady)",
          dateOrPeriod: "1901–1951",
          keywords: ["1921 Great Demographic Divide", "Phase I: Negative Growth (-0.31%)", "Phase II: Steady Sanitation Drop"],
          primarySource: "Census Phases I & II Growth Trends",
          examSummary:
            "Phase I (1901–1921) saw stagnant growth and even negative growth (-0.31%) during 1911–21 due to epidemics and famines—making 1921 the 'Year of Demographic Divide'. Phase II (1921–1951) brought steady growth as sanitation lowered mortality while birth rates stayed high.",
          hinglishHook: "Phase I (1901-21) = Stagnant (1921 = Year of Great Divide); Phase II (1921-51) = Steady Mortality Drop!",
          narrationTag: "Phases I & II",
          hinglishNarration:
            "1911–21 mein famines aur epidemics se negative growth hui — isliye 1921 ko 'Year of Great Demographic Divide' kehte hain! Phir Phase II (1921–51) mein sanitation se steady growth shuru hui.",
        },
        {
          id: "hs-geo9-phases34",
          label: "Phase III (1951–81 Explosion) & Phase IV (Post-1981 Slowdown)",
          dateOrPeriod: "1951–Present",
          keywords: ["Phase III: 2.2% Explosion", "Developmental Boom + Migration", "Phase IV: Gradual Slowdown", "Female Literacy"],
          primarySource: "Post-Independence Census Growth Phases III & IV",
          examSummary:
            "Phase III (1951–1981) marked the 'Population Explosion' (~2.2% annual growth) as rapid death-rate fall met post-Partition development and high fertility. Phase IV (post-1981) reflects gradual slowdown driven by rising age at marriage, female literacy, and family welfare.",
          hinglishHook: "Phase III (1951-81) = Population EXPLOSION (2.2%); Phase IV (1981+) = Slowing down via Female Literacy!",
          narrationTag: "Phases III & IV",
          hinglishNarration:
            "Phase III (1951–81) India ka Population Explosion period tha (~2.2% annual)! Phir 1981 ke baad Phase IV mein female education aur delayed marriage se growth rate dhire-dhire neeche aa rahi hai.",
        },
      ],
      keyTerms: [
        { term: "Year of Demographic Divide (1921)", definition: "Census year after which India never experienced negative population growth." },
        { term: "Physiological vs Agricultural Density", definition: "Physiological = Total Pop / Net Cultivated Area; Agricultural = Agricultural Pop / Net Cultivable Area." },
      ],
      importantDates: [
        { date: "1921 / 1951–81", event: "Demographic Divide (1921); Peak population explosion (1951–81)" },
      ],
      primarySources: ["Census of India Growth Rate Tables (1901–2011)"],
      hinglishRecallHook: "4 Phases: I (1901-21 Stagnant) -> II (21-51 Steady) -> III (51-81 BOOM!) -> IV (81+ Slowdown)!",
      fiveMarkQuestion: "Describe the four distinct phases of India's population growth from 1901 to the present.",
      fiveMarkIntro: "India's demographic history across the 20th century divides into four contrasting growth phases.",
      fiveMarkPoints: [
        "Phase I (1901–1921 — Stagnant): High birth and high death rates due to epidemics and famines; 1911–21 recorded a rare negative rate (-0.31%).",
        "Phase II (1921–1951 — Steady Growth): Improved health, sanitation, and transport cut mortality while fertility remained high.",
        "Phase III (1951–1981 — Population Explosion): Post-independence development accelerated mortality decline alongside high births (~2.2% growth) and refugee inflows.",
        "Phase IV (Post-1981 — Gradual Decline): Rising age at marriage, female literacy, and family planning initiated sustained fertility decline.",
        "Regional Contrast: Southern states like Kerala have largely stabilized growth earlier than northern states.",
      ],
      fiveMarkConclusion: "Investing in girls' education remains the most effective lever to stabilize population growth.",
    },
    {
      id: "geo9-t2-youth",
      number: 2,
      title: "Rural-Urban, Linguistic & Religious Composition",
      subtitle: "68.8% Rural, 4 Linguistic Families & 'Beti Bachao – Beti Padhao'",
      timeframe: "Social Composition (2011)",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo9-rural-urb",
          label: "Rural (68.8%) vs Urban (31.2%) & Adolescent Share",
          dateOrPeriod: "2011 Composition",
          keywords: ["68.8% Rural / 31.2% Urban", "20.9% Adolescents (10–19)", "NYP 2014", "Skill Development"],
          primarySource: "National Youth Policy (NYP-2014) & Skill India",
          examSummary:
            "In 2011, 68.8% of Indians lived in villages and 31.2% in towns/cities—urbanisation rising quickly along corridors. Adolescents (10–19 years) form 20.9% of India; NYP-2014 (15–29 youth) and Skill India aim to unlock this demographic dividend while tackling early marriage and anaemia.",
          hinglishHook: "India 2011 = 68.8% Rural, 31.2% Urban; Youth/Adolescents (10-19) = 20.9% -> NYP 2014!",
          narrationTag: "Rural-Urban & Youth",
          hinglishNarration:
            "2011 mein 68.8% log rural aur 31.2% urban areas mein the! India ka 20.9% adolescent group (10–19 years) hamara demographic dividend hai, jise NYP-2014 skill aur empower karna chahta hai.",
        },
        {
          id: "hs-geo9-lang",
          label: "Four Linguistic Families & 22 Scheduled Languages",
          dateOrPeriod: "Grierson's Survey",
          keywords: ["Indo-European (Aryan ~73%)", "Dravidian (~20%)", "Austric (1.38%)", "Sino-Tibetan (0.85%)"],
          primarySource: "4 Linguistic Families in NCERT India: People & Economy Ch. 1",
          examSummary:
            "India recognises 22 Scheduled languages falling into four major linguistic families: Indo-European/Aryan (~73%, Hindi largest), Dravidian (~20%, Tamil/Telugu/Kannada/Malayalam), Austric/Nishada (1.38%, Santhali/Munda), and Sino-Tibetan/Kirata (0.85%, Himalayan/NE hills).",
          hinglishHook: "4 Language Families = I-D-A-S: Indo-European (73%) > Dravidian (20%) > Austric (1.38%) > Sino-Tibetan (0.85%)!",
          narrationTag: "Linguistic Diversity",
          hinglishNarration:
            "India mein 22 scheduled languages 4 families se aati hain — Indo-European (73%), Dravidian (20%), Austric (1.38%) aur Sino-Tibetan (0.85%)!",
        },
        {
          id: "hs-geo9-beti",
          label: "Religious Minorities & Beti Bachao – Beti Padhao",
          dateOrPeriod: "Social Equity",
          keywords: ["Hindus (79.8%) & Muslims (14.2%)", "Christians (2.3%) & Sikhs (1.7%)", "Gender Ratio", "Beti Bachao – Beti Padhao"],
          primarySource: "2011 Religious Composition & Gender Equality Campaign",
          examSummary:
            "Religious composition (2011): Hindus (79.8%), Muslims (14.2%), Christians (2.3%), Sikhs (1.7%), Buddhists (0.7%), Jains (0.4%). To counter declining child sex ratios and empower girls, the government launched 'Beti Bachao – Beti Padhao'.",
          hinglishHook: "Gender balance & empowerment ke liye 'Beti Bachao – Beti Padhao' + Adolescent health focus!",
          narrationTag: "Religious & Gender Profile",
          hinglishNarration:
            "Religious composition ke saath gender equality ek key challenge hai — declined child sex ratio ko improve karne ke liye 'Beti Bachao – Beti Padhao' abhiyan chalaya gaya!",
        },
      ],
      keyTerms: [
        { term: "National Youth Policy (NYP-2014)", definition: "Framework defining youth (15–29 years) to build productive skills, leadership, and healthy civic participation." },
        { term: "Four Linguistic Families", definition: "Indo-European (Aryan), Dravidian, Austric (Nishada), and Sino-Tibetan (Kirata) language groups in India." },
      ],
      importantDates: [
        { date: "2014 / 2015", event: "National Youth Policy (2014) and Beti Bachao – Beti Padhao campaign launched" },
      ],
      primarySources: ["Census of India 2011 Linguistic & Religious Tables"],
      hinglishRecallHook: "68.8% Rural | 4 Families (73-20-1.38-0.85) | NYP-2014 (Youth) + Beti Bachao – Beti Padhao!",
      fiveMarkQuestion: "Classify India's population into its four major linguistic families and highlight key challenges facing Indian adolescents.",
      fiveMarkIntro: "India's social composition reflects millennia of cultural synthesis alongside modern demographic transitions.",
      fiveMarkPoints: [
        "Indo-European (Aryan — ~73%): Largest group spread across northern, western, and central India (Hindi, Bengali, Marathi, Gujarati).",
        "Dravidian (~20%): Concentrated in peninsular South India (Telugu, Tamil, Kannada, Malayalam).",
        "Austric (~1.38%) & Sino-Tibetan (~0.85%): Tribal and frontier groups in Chotanagpur/Meghalaya (Santhali) and Himalayan/NE belts (Bodo, Manipuri).",
        "Adolescent Challenges: Lower female literacy, early marriage, maternal mortality, anaemia, substance abuse, and dropout rates.",
        "Policy Interventions: NYP-2014, Skill India, and 'Beti Bachao – Beti Padhao' work to channel youth energy positively.",
      ],
      fiveMarkConclusion: "Empowering India's youth and preserving linguistic diversity together sustain social cohesion.",
    },
    {
      id: "geo9-t3-occupational",
      number: 3,
      title: "Occupational Composition & Work Participation",
      subtitle: "Main vs Marginal Workers, 39.8% Participation & Farm-to-Service Shift",
      timeframe: "Census Economic Profile",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo9-workers",
          label: "Main (≥183 Days), Marginal & Non-Workers",
          dateOrPeriod: "2011 Economic Status",
          keywords: ["Main (>=183 Days)", "Marginal (<183 Days)", "39.8% Total Workers", "60.2% Non-Workers"],
          primarySource: "Census of India Work Classification (2011)",
          examSummary:
            "Census divides Indians into Main Workers (employed at least 183 days / 6 months in a year), Marginal Workers (fewer than 183 days), and Non-Workers. Only 39.8% of India comprises Main+Marginal workers, leaving ~60% dependents.",
          hinglishHook: "183 Days Rule! >=183 days = Main Worker; <183 days = Marginal; India working share = 39.8%!",
          narrationTag: "Work Status Tiers",
          hinglishNarration:
            "Census mein 183 days ka threshold hai: saal mein kam se kam 183 din kaam karne waale Main Workers aur usse kam Marginal Workers hain — total workers sirf 39.8% hain!",
        },
        {
          id: "hs-geo9-sectors",
          label: "Four Occupational Categories & Agrarian Dominance",
          dateOrPeriod: "54.6% Primary Share",
          keywords: ["Cultivators & Agri Labourers (54.6%)", "Household Industry (3.8%)", "Other Workers (41.6%)", "Tertiary Rise"],
          primarySource: "Census Four-Fold Worker Categories",
          examSummary:
            "Census groups workers into: (1) Cultivators, (2) Agricultural Labourers (together 54.6%), (3) Household Industrial Workers (3.8%), and (4) Other Workers (41.6% in factories, trade, services). Gradually, primary share is falling as secondary/tertiary jobs grow.",
          hinglishHook: "54.6% Primary (Cultivators + Labourers) vs 41.6% Other Workers vs 3.8% Household Industry!",
          narrationTag: "Occupational Categories",
          hinglishNarration:
            "Aaj bhi 54.6% Indian workforce Cultivators aur Agricultural Labourers ke roop mein agriculture par dependent hai, jabki 41.6% 'Other Workers' trade, factories aur services mein hain!",
        },
        {
          id: "hs-geo9-gender-work",
          label: "Regional & Gender Gap in Work Participation",
          dateOrPeriod: "Socio-Spatial Variance",
          keywords: ["Himachal / Nagaland High Rates", "Goa / UP Lower Rates", "Female Workforce Gap", "Dependency Ratio"],
          primarySource: "State-level work participation patterns",
          examSummary:
            "Work participation rates vary regionally—highest in hilly/tribal or intensive farm states (Himachal Pradesh ~51.9%, Sikkim, Chhattisgarh) and lower in Goa/UP. Female participation remains undercounted in unpaid household work and needs formal non-farm opportunities.",
          hinglishHook: "Highest Work Participation = Himachal/Sikkim/Chhattisgarh (farming & hills)!",
          narrationTag: "Work Participation",
          hinglishNarration:
            "Economic development aur regional pattern work rate decide karta hai — Himachal aur Chhattisgarh mein high participation hai, par female formal workforce participation badhana zaroori hai!",
        },
      ],
      keyTerms: [
        { term: "Main Worker", definition: "Person who works for at least 183 days (or six months) in a year." },
        { term: "Marginal Worker", definition: "Person who works for less than 183 days (six months) in a year." },
      ],
      importantDates: [
        { date: "2001–2011", event: "Noticeable shift of workers out of farm cultivation toward secondary & tertiary 'Other Workers'" },
      ],
      primarySources: ["Census 2011 Occupational Structure Data"],
      hinglishRecallHook: "183 Days = Main vs Marginal | 39.8% Workers | 54.6% Agri vs 41.6% Other Workers!",
      fiveMarkQuestion: "Explain the economic classification of India's working population and highlight the sectoral composition trends.",
      fiveMarkIntro: "India's occupational structure highlights both the persistence of agrarian employment and a gradual shift toward non-farm sectors.",
      fiveMarkPoints: [
        "Three Economic Classes: Main Workers (>=183 days/year), Marginal Workers (<183 days/year), and Non-Workers (~60.2%).",
        "High Dependency Ratio: Only 39.8% of the population constitutes the active workforce, straining family earners.",
        "Four Census Categories: Cultivators, Agricultural Labourers, Household Industry Workers (3.8%), and Other Workers (41.6%).",
        "Agrarian Dominance: 54.6% remain engaged in agriculture, though rural non-farm work is slowly rising.",
        "Spatial & Gender Gaps: Tribal and mountain states record higher female participation than urbanized or conservative plains.",
      ],
      fiveMarkConclusion: "Expanding non-agricultural manufacturing and service employment is key to absorbing rural surplus labour.",
    },
  ]),

  "geo-10": buildTopicsFromSpecs([
    {
      id: "geo10-t1-rural",
      number: 1,
      title: "Four Rural Settlement Types in India",
      subtitle: "Clustered, Semi-Clustered, Hamleted (Panna/Para) & Dispersed",
      timeframe: "Rural Morphology",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo10-clust",
          label: "Clustered (Agglomerated) & Semi-Clustered",
          dateOrPeriod: "Plains vs Segregation",
          keywords: ["Fertile Alluvial Plains", "Bundelkhand & Nagaland (Security)", "Rajasthan Water", "Gujarat/Rajasthan Semi-Clustered"],
          primarySource: "Ganga plain compact villages vs caste-fragmented outskirts",
          examSummary:
            "Clustered settlements feature tightly packed houses in fertile plains (Ganga valley), security zones (Bundelkhand, Nagaland), or water-scarce Rajasthan. Semi-clustered settlements emerge when a compact village fragments or lower-caste sections settle along outer margins (Gujarat, Rajasthan).",
          hinglishHook: "Clustered = Fertile Plains + Security (Bundelkhand/Nagaland); Semi-Clustered = Outskirts par segregated blocks (Gujarat/Raj)!",
          narrationTag: "Clustered & Semi-Clustered",
          hinglishNarration:
            "Fertile Ganga plains ya security ke liye Bundelkhand aur Nagaland mein houses chipak kar 'Clustered' hote hain! Jab kuch sections village ke outskirts par alag bas jaayein toh 'Semi-Clustered' banta hai (Gujarat/Rajasthan).",
        },
        {
          id: "hs-geo10-hamlet",
          label: "Hamleted Settlements (Panna, Para, Palli, Dhani)",
          dateOrPeriod: "Middle/Lower Ganga & Hills",
          keywords: ["Physically Fragmented Units", "Same Village Name", "Panna, Para, Palli, Nagla, Dhani", "Chhattisgarh/Himalayas"],
          primarySource: "Local terms for fragmented rural hamlets",
          examSummary:
            "Hamleted settlements split into physically separated units sharing one common village name due to social/ethnic segmentation—known locally as Panna, Para, Palli, Nagla, or Dhani across Middle/Lower Ganga plains, Chhattisgarh, and lower Himalayan valleys.",
          hinglishHook: "Hamleted local names exam mein aate hain: Panna, Para, Palli, Nagla, Dhani!",
          narrationTag: "Hamleted Names",
          hinglishNarration:
            "Jab ek hi village social divisions ki wajah se chhote-chhote units mein toot jaaye par common name rakhe, toh use Hamleted kehte hain — locally Panna, Para, Palli, Nagla ya Dhani!",
        },
        {
          id: "hs-geo10-disp",
          label: "Dispersed (Isolated) Settlements",
          dateOrPeriod: "Hills & Forests",
          keywords: ["Isolated Huts", "Meghalaya, Uttarakhand, HP, Kerala", "Fragmented Terrain", "Small Holdings"],
          primarySource: "Dispersed hill slopes and forested valleys",
          examSummary:
            "Dispersed or isolated settlements appear as remote huts scattered across rugged hills, dense jungles, or tiny terraced fields in Meghalaya, Uttarakhand, Himachal Pradesh, and Kerala.",
          hinglishHook: "Dispersed = Isolated huts on hills/jungles (Meghalaya, Uttarakhand, HP, Kerala)!",
          narrationTag: "Dispersed Huts",
          hinglishNarration:
            "Meghalaya, Uttarakhand, Himachal Pradesh aur Kerala ke rugged hills ya jungles mein isolated huts dikhti hain — inhe Dispersed ya Isolated settlements kehte hain.",
        },
      ],
      keyTerms: [
        { term: "Clustered Settlement", definition: "Compact rural layout where living areas are tightly built and clearly separated from surrounding farms." },
        { term: "Hamleted Settlement", definition: "Physically fragmented village units sharing a common name, called panna, para, palli, nagla, or dhani." },
      ],
      importantDates: [
        { date: "Historical Pattern", event: "Terrain, water scarcity, defence, and caste hierarchy shape India's rural layout" },
      ],
      primarySources: ["NCERT India: People and Economy Ch. 2: Rural Types"],
      hinglishRecallHook: "4 Rural Types: Clustered (Ganga/Bundelkhand) | Semi-Clust (Guj/Raj) | Hamleted (Panna/Para/Dhani) | Dispersed (Hills/Kerala)!",
      fiveMarkQuestion: "Classify rural settlements in India into four types and explain the factors behind each pattern.",
      fiveMarkIntro: "Rural settlement forms in India reflect physical geography, water scarcity, security needs, and social structure.",
      fiveMarkPoints: [
        "Clustered (Compact): Tightly knit houses in fertile alluvial plains (Ganga valley), defence-oriented Bundelkhand/Nagaland, or scarce-water Rajasthan.",
        "Semi-Clustered: Formed through fragmentation or social segregation along village fringes, common in Gujarat plains and Rajasthan.",
        "Hamleted: Divided into discrete units bearing a single village name (panna, para, palli, nagla, dhani) in Middle/Lower Ganga and Chhattisgarh.",
        "Dispersed (Isolated): Scattered huts amidst steep ridges, small pastures, and forests in Meghalaya, Uttarakhand, Himachal Pradesh, and Kerala.",
        "Key Determinants: Relief, climate, resource fragmentation, and caste/kinship structures dictate clustering versus dispersal.",
      ],
      fiveMarkConclusion: "Understanding rural morphology helps planners extend roads, water, and sanitation equitably.",
    },
    {
      id: "geo10-t2-urban-hist",
      number: 2,
      title: "Evolution of Indian Towns & Urban Hierarchy",
      subtitle: "Ancient (Varanasi/Pataliputra), Medieval, Modern Colonial & Class I Cities",
      timeframe: "Harappa to 2011 Census",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo10-ancient",
          label: "Ancient & Medieval Towns",
          dateOrPeriod: "2000+ Years Old",
          keywords: ["Varanasi, Prayag, Pataliputra, Madurai", "Delhi, Hyderabad, Jaipur, Lucknow", "Fort/Kila Cities"],
          primarySource: "Religious-cultural ancient centres & princely medieval capitals",
          examSummary:
            "Ancient towns (>2,000 years old) arose largely as religious/cultural hubs like Varanasi, Prayag, Pataliputra, and Madurai. Medieval towns (~100 surviving today) developed as fort capitals of kings and nawabs—Delhi, Hyderabad, Jaipur, Lucknow, Agra, and Nagpur.",
          hinglishHook: "Ancient = Religious (Varanasi, Madurai, Pataliputra); Medieval = Princely Fort Capitals (Delhi, Jaipur, Lucknow)!",
          narrationTag: "Ancient & Medieval Towns",
          hinglishNarration:
            "India ke Ancient towns jaise Varanasi aur Madurai 2,000 saal se zyada purane cultural centres the! Jabki Delhi, Jaipur aur Lucknow Medieval era mein fort capitals ke roop mein ubhre.",
        },
        {
          id: "hs-geo10-modern",
          label: "Modern Towns: Colonial Ports, Hill Stations & Post-1947",
          dateOrPeriod: "17th C – Present",
          keywords: ["Surat, Mumbai, Chennai, Kolkata", "Hill Stations & Cantonments", "Chandigarh, Bhilai, Bokaro", "31.16% Urban (2011)"],
          primarySource: "British trading ports vs post-independence industrial cities",
          examSummary:
            "Britishers built trading ports (Surat, Daman, Mumbai, Chennai, Kolkata), hill stations, civil lines, and industrial hubs like Jamshedpur. Post-1947 brought planned administrative capitals (Chandigarh, Bhubaneswar, Gandhinagar) and steel cities (Bhilai, Durgapur, Rourkela, Sindri).",
          hinglishHook: "Modern = Colonial Ports (Mumbai/Kolkata/Chennai) + Post-1947 Capitals (Chandigarh/Gandhinagar) & Steel Towns (Bhilai)!",
          narrationTag: "Modern Towns",
          hinglishNarration:
            "British period mein trading ports (Mumbai, Kolkata, Chennai) aur hill stations bane — aur 1947 ke baad Chandigarh jaise planned capitals aur Bhilai-Durgapur jaise industrial towns aaye!",
        },
        {
          id: "hs-geo10-tiers",
          label: "Class I Cities, Million-Plus & Mega Cities",
          dateOrPeriod: "Census Size Tiers",
          keywords: ["Class I (>1 Lakh)", "Metropolitan (>10 Lakh)", "Mega City (>50 Lakh)", "Greater Mumbai / Delhi"],
          primarySource: "Census of India Six-Class Urban Classification",
          examSummary:
            "Census groups towns into 6 population classes: Class I cities (>1 lakh population) hold over 60% of India's urban population! Metropolitan cities exceed 1 million (10 lakh), while Mega Cities (>5 million) include Greater Mumbai, Delhi, Kolkata, Chennai, Bengaluru, and Hyderabad.",
          hinglishHook: "Class I (>1 Lakh) holds >60% urban India! Metro = >10 Lakh; Mega City = >50 Lakh (Mumbai, Delhi, Kolkata)!",
          narrationTag: "Urban Size Tiers",
          hinglishNarration:
            "Census towns ko 6 classes mein baant-ta hai! Class I cities (1 lakh+) mein India ki 60% se zyada urban population rehti hai — aur 50 lakh+ waali cities 'Mega Cities' kehlati hain!",
        },
      ],
      keyTerms: [
        { term: "Metropolitan vs Mega City", definition: "Metropolitan cities hold 1 to 5 million residents; Mega Cities exceed 5 million (e.g., Greater Mumbai, Delhi)." },
        { term: "Class I City", definition: "Urban centre with population >= 100,000, accounting for over 60% of India's total urban population." },
      ],
      importantDates: [
        { date: "2011 Census", event: "Urbanisation reaches 31.16% across India, heavily concentrated in Class I cities" },
      ],
      primarySources: ["NCERT Ch. 2 Urban History & Six-Class Census Matrix"],
      hinglishRecallHook: "Ancient (Varanasi) -> Medieval (Jaipur/Delhi) -> Modern (Ports + Chandigarh/Bhilai) -> Class I (>60% urban)!",
      fiveMarkQuestion: "Trace the historical evolution of towns in India from ancient to modern times, citing examples for each period.",
      fiveMarkIntro: "Urbanisation in India spans over 4,500 years from Harappan cities to contemporary metropolitan megacities.",
      fiveMarkPoints: [
        "Ancient Towns: Over 2,000 years old, originating primarily as religious and cultural hubs—Varanasi, Prayag, Pataliputra, Madurai.",
        "Medieval Towns: Roughly 100 towns served as fortified headquarters of kingdoms and principalities—Delhi, Hyderabad, Jaipur, Lucknow, Agra.",
        "Modern Coastal & Colonial Towns: Europeans developed port bases (Surat, Mumbai, Chennai, Kolkata), hill stations, civil lines, and cantonments.",
        "Post-1947 Planned & Industrial Towns: Administrative capitals (Chandigarh, Bhubaneswar, Gandhinagar) and industrial centres (Bhilai, Durgapur, Barauni).",
        "Top-Heavy Urban Growth: Over 60% of urban residents now crowd into Class I and Mega Cities.",
      ],
      fiveMarkConclusion: "Each historical phase layered distinct spatial geometry onto India's contemporary urban map.",
    },
    {
      id: "geo10-t3-func",
      number: 3,
      title: "Functional Classification of Indian Cities & Smart Cities",
      subtitle: "Nine specialized urban functions + India's Smart Cities Mission",
      timeframe: "Urban Functions",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo10-admin",
          label: "Administrative, Industrial, Transport & Mining",
          dateOrPeriod: "Core Economic Towns",
          keywords: ["Admin (Chandigarh, Dispur)", "Industrial (Mumbai, Salem, Jamshedpur)", "Transport (Kandla, Itarsi)", "Mining (Jharia, Ankleshwar)"],
          primarySource: "Functional city pairs in NCERT Ch. 2",
          examSummary:
            "Towns specialise by dominant role: Administrative capitals (Chandigarh, Bhopal, Dispur), Industrial hubs (Mumbai, Jamshedpur, Bhilai, Coimbatore), Transport ports/junctions (Kandla, Kochi, Agra, Mughal Sarai, Itarsi), and Mining centres (Raniganj, Jharia, Digboi, Ankleshwar, Singrauli).",
          hinglishHook: "Functions Memorize: Admin = Chandigarh/Dispur | Mining = Jharia/Digboi/Ankleshwar | Transport = Kandla/Itarsi!",
          narrationTag: "Economic Functions",
          hinglishNarration:
            "Har shehar ek special kaam ke liye famous hai: Chandigarh Administrative hai, Jamshedpur-Salem Industrial, Kandla-Itarsi Transport junctions, aur Digboi-Ankleshwar Mining towns!",
        },
        {
          id: "hs-geo10-cultural",
          label: "Garrison, Educational, Religious & Tourist Towns",
          dateOrPeriod: "Specialized Hubs",
          keywords: ["Garrison (Ambala, Mhow, Babina)", "Education (Roorkee, Aligarh, Pilani)", "Religious (Varanasi, Tirupati)", "Tourist (Nainital, Ooty, Pachmarhi)"],
          primarySource: "Specialised non-industrial city categories",
          examSummary:
            "Further functional towns include Garrison/Cantonment bases (Ambala, Jalandhar, Mhow, Babina, Udhampur), Educational hubs (Roorkee, Varanasi, Aligarh, Pilani, Allahabad), Religious centres (Mathura, Amritsar, Madurai, Ajmer, Tirupati), and Tourist retreats (Nainital, Mussoorie, Shimla, Jaisalmer, Ooty).",
          hinglishHook: "Cantonment = Ambala/Mhow | Education = Roorkee/Pilani/Aligarh | Tourist = Nainital/Ooty/Pachmarhi!",
          narrationTag: "Cultural & Garrison",
          hinglishNarration:
            "Defense ke liye Ambala aur Mhow Garrison towns hain; padhai ke liye Roorkee aur Pilani Educational; aur ghoomne ke liye Nainital, Ooty aur Pachmarhi Tourist towns!",
        },
        {
          id: "hs-geo10-smart",
          label: "Smart Cities Mission & Urban Challenges",
          dateOrPeriod: "Sustainable Urbanism",
          keywords: ["Core Infrastructure", "Clean & Sustainable Environment", "Smart Solutions", "Area-Based + Pan-City"],
          primarySource: "Government of India Smart Cities Mission objective",
          examSummary:
            "Rapid urban growth outstrips water, drainage, housing, and public transit. The Smart Cities Mission promotes compact cities providing core infrastructure, clean/sustainable environments, disaster resilience, and digital governance as replicable models.",
          hinglishHook: "Smart Cities Mission = Core infrastructure + Clean sustainable environment + Smart tech governance!",
          narrationTag: "Smart Cities Mission",
          hinglishNarration:
            "Rapid urbanisation ke congestion aur pollution ko tackle karne ke liye Smart Cities Mission shuru hua — taaki clean sustainable environment aur smart core infrastructure mile!",
        },
      ],
      keyTerms: [
        { term: "Garrison Cantonment Town", definition: "Town developed primarily as a military base and training hub (e.g., Ambala, Jalandhar, Mhow, Babina)." },
        { term: "Smart Cities Mission", definition: "Urban renewal programme integrating core infrastructure, sustainability, and smart digital solutions." },
      ],
      importantDates: [
        { date: "2015 CE", event: "Launch of India's Smart Cities Mission for sustainable urban regeneration" },
      ],
      primarySources: ["NCERT Ch. 2 Functional Classification List"],
      hinglishRecallHook: "9 Functions -> Admin, Industry, Transport, Commercial, Mining, Garrison, Edu, Religious, Tourist + Smart Cities!",
      fiveMarkQuestion: "Classify Indian cities on the basis of their specialized functions, giving two examples of each type, and state the core aim of the Smart Cities Mission.",
      fiveMarkIntro: "Beyond population size, Indian towns exhibit distinct dominant economic, strategic, and cultural functions.",
      fiveMarkPoints: [
        "Administrative & Industrial: Capitals like Chandigarh/Dispur govern regions; Bhilai, Salem, and Jamshedpur drive manufacturing.",
        "Transport & Mining: Kandla, Kochi, and Mughal Sarai anchor trade/rail hubs; Raniganj, Jharia, Digboi, and Ankleshwar extract coal and petroleum.",
        "Garrison Cantonments: Ambala, Jalandhar, Mhow, and Udhampur house strategic defence establishments.",
        "Educational, Religious & Tourist: Roorkee/Pilani lead education; Varanasi/Tirupati lead pilgrimage; Nainital/Ooty lead tourism.",
        "Smart Cities Mission: Responds to urban congestion by building core infrastructure, clean green spaces, and resilient digital citizen services.",
      ],
      fiveMarkConclusion: "Though large metropolises grow multifunctional, smaller towns remain anchored in signature specialties.",
    },
  ]),

  "geo-11": buildTopicsFromSpecs([
    {
      id: "geo11-t1-landuse",
      number: 1,
      title: "Land-Use Categories & Common Property Resources",
      subtitle: "Nine Revenue Categories, Barren vs Culturable Wasteland & CPR",
      timeframe: "Land Revenue Records",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo11-9cats",
          label: "Nine Land-Use Categories & Changing Shares",
          dateOrPeriod: "1950–Present",
          keywords: ["Forests vs Area Under Forest", "Non-Agri Uses Rising", "Current vs Other Fallow", "Barren vs Culturable Waste"],
          primarySource: "Land Revenue Department 9-fold Classification",
          examSummary:
            "India's Land Revenue Department classifies land into 9 categories: Forests, Barren/Unculturable Waste, Non-Agricultural Uses, Permanent Pastures, Miscellaneous Tree Crops, Culturable Wasteland (>5 yrs uncultivated), Current Fallow (<=1 yr), Other Fallow (1–5 yrs), and Net Sown Area (NSA).",
          hinglishHook: "Trick: Current Fallow <= 1 yr; Other Fallow = 1–5 yrs; Culturable Wasteland > 5 yrs uncultivated!",
          narrationTag: "Nine Land Categories",
          hinglishNarration:
            "Fallow timelines exam mein pakke aate hain: 1 saal tak khaali toh Current Fallow, 1 se 5 saal toh Other than Current Fallow, aur 5 saal se zyada khali par cultivable toh Culturable Wasteland!",
        },
        {
          id: "hs-geo11-cpr",
          label: "Common Property Resources (CPRs)",
          dateOrPeriod: "Village Commons",
          keywords: ["Community Ownership", "Fodder, Fuelwood & Water", "Women & Landless Poor", "Shrinking Pastures"],
          primarySource: "Importance of CPRs for rural landless households",
          examSummary:
            "CPRs belong to the community (village pastures, forests, ponds) where every member holds usage rights without individual title. They sustain landless labourers and rural women for fuelwood, fodder, and water, yet face encroachment and declining area.",
          hinglishHook: "CPR = Community Pastures & Forests! Landless gareeb aur rural women ke fodder-fuelwood ki lifeline!",
          narrationTag: "Common Property Resources",
          hinglishNarration:
            "Common Property Resources yaani village pastures aur community forests par poore gaon ka haq hota hai — yeh landless farmers aur women ke liye fuelwood aur fodder ka main source hain!",
        },
        {
          id: "hs-geo11-intensity",
          label: "Cropping Intensity (GCA ÷ NSA × 100)",
          dateOrPeriod: "Land Scarcity Solution",
          keywords: ["Net Sown Area (NSA)", "Gross Cropped Area (GCA)", "Cropping Intensity Formula", "Multiple Cropping"],
          primarySource: "Formula for agricultural land-use efficiency",
          examSummary:
            "Because India cannot easily expand physical farmland, output must rise through Cropping Intensity = (Gross Cropped Area ÷ Net Sown Area) × 100—growing 2 or 3 crops per year on the same plot using irrigation and short-duration seeds.",
          hinglishHook: "Cropping Intensity = (GCA / NSA) × 100 -> Ek hi zameen par saal mein 2-3 crops ugana!",
          narrationTag: "Cropping Intensity",
          hinglishNarration:
            "India mein extra zameen nahi bachi hai, isliye ek hi plot par saal mein multiple crops ugana zaroori hai! Cropping Intensity formula hai: Gross Cropped Area divided by Net Sown Area into 100.",
        },
      ],
      keyTerms: [
        { term: "Culturable Wasteland", definition: "Land left fallow/uncultivated for more than 5 years that can be brought under cultivation through reclamation." },
        { term: "Common Property Resources (CPR)", definition: "Community-owned pastures, forests, and waterbodies vital for landless poor, fodder, and fuelwood." },
      ],
      importantDates: [
        { date: "1950–2015", event: "Area under non-agricultural uses and forests expands while barren waste and pastures shrink" },
      ],
      primarySources: ["NCERT Ch. 3 Land-Use & CPR Records"],
      hinglishRecallHook: "Fallow: <=1 Current, 1-5 Other, >5 Culturable Waste; CPR = Village lifeline; CI = GCA/NSA×100!",
      fiveMarkQuestion: "Distinguish between Barren Wasteland, Culturable Wasteland, and Fallow Lands, and explain the significance of Common Property Resources (CPRs).",
      fiveMarkIntro: "Understanding land-use categories reveals how India balances agricultural demands against urban-industrial expansion.",
      fiveMarkPoints: [
        "Barren & Unculturable Land: Steep hills, deserts, or ravines unsuitable for farming even with modern technology.",
        "Culturable Wasteland: Land left uncultivated for over five consecutive years that could be reclaimed for crops.",
        "Current vs Other Fallow: Current fallow rests <=1 agricultural year to regain fertility; Other fallow lies idle 1–5 years.",
        "Common Property Resources (CPRs): Village grazing grounds, community forests, and water tanks providing fuel, fodder, and minor forest produce.",
        "Social Security Role: CPRs buffer landless households, marginal farmers, and rural women against income shocks.",
      ],
      fiveMarkConclusion: "Protecting CPRs and raising cropping intensity are twin pillars of sustainable rural livelihoods.",
    },
    {
      id: "geo11-t2-crops",
      number: 2,
      title: "Cropping Seasons & Major Food/Cash Crops",
      subtitle: "Kharif, Rabi & Zaid; Rice (3 crops in WB), Wheat, Cotton, Jute, Tea & Coffee",
      timeframe: "Indian Agrarian Seasons",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo11-seasons",
          label: "Kharif, Rabi & Zaid (North India)",
          dateOrPeriod: "Three Seasons",
          keywords: ["Kharif (Jun–Sep Monsoon)", "Rabi (Oct–Mar Winter)", "Zaid (Apr–Jun Veg/Fruits)", "Aus, Aman, Boro (WB)"],
          primarySource: "Cropping calendar across Northern vs Southern India",
          examSummary:
            "North India follows three seasons: Kharif (SW Monsoon: rice, cotton, jowar, bajra), Rabi (Winter: wheat, gram, mustard), and Zaid (Short summer: watermelon, cucumber). South India's warm climate lets West Bengal farmers grow three rice crops yearly—Aus, Aman, and Boro.",
          hinglishHook: "Seasons = Kharif (Monsoon Rice) | Rabi (Winter Wheat) | Zaid (Summer Melons) | Bengal 3 Rice = Aus, Aman, Boro!",
          narrationTag: "Cropping Seasons",
          hinglishNarration:
            "North India mein 3 cropping seasons hain: Monsoon mein Kharif (Rice/Cotton), Winter mein Rabi (Wheat/Mustard), aur Summer mein Zaid (Watermelon)! West Bengal mein rice ke 3 crops hote hain: Aus, Aman, Boro.",
        },
        {
          id: "hs-geo11-cereals",
          label: "Rice, Wheat, Jowar, Bajra & Pulses (Rainfed)",
          dateOrPeriod: "Dryland vs Irrigated",
          keywords: ["Dryland Farming (<75cm Rain)", "Wetland Farming (>75cm)", "WB Rice Topper", "UP/Punjab Wheat Belt"],
          primarySource: "NCERT Ch. 3 Dryland vs Wetland Crop Map",
          examSummary:
            "By moisture source, farming splits into Irrigated and Rainfed—further divided into Dryland (<75 cm rain: ragi, bajra, moong, gram) and Wetland (>75 cm: rice, jute, sugarcane). West Bengal leads rice output; UP/Punjab/Haryana dominate wheat.",
          hinglishHook: "Dryland = <75cm rainfall (Jowar, Bajra, Ragi); Wetland = >75cm (Rice, Jute, Sugarcane)!",
          narrationTag: "Dryland & Wetland Crops",
          hinglishNarration:
            "Rainfed farming 75 cm rainfall par divide hoti hai: <75 cm mein Dryland crops jaise Bajra-Jowar-Ragi, aur >75 cm mein Wetland crops jaise Rice, Jute aur Sugarcane!",
        },
        {
          id: "hs-geo11-cash",
          label: "Cotton, Jute, Sugarcane, Tea & Coffee (Arabica)",
          dateOrPeriod: "Fibre & Beverage Belts",
          keywords: ["Cotton (Narma & Black Soil)", "Jute (WB 3/4th Output)", "Assam Black Tea", "Karnataka Arabica Coffee"],
          primarySource: "Cash crop belts across Gujarat, Maharashtra, WB, Assam & Karnataka",
          examSummary:
            "Cotton (short-staple Indian & long-staple 'Narma') thrives in black lava soils of Gujarat/Maharashtra and irrigated Punjab; West Bengal produces ~3/4ths of India's jute. Assam leads black tea (>50% area); Karnataka grows over two-thirds of India's prized Arabica coffee.",
          hinglishHook: "Cash Crop Kings: Jute = WB (75%), Tea = Assam, Coffee = Karnataka (Arabica), Cotton Narma = NW India!",
          narrationTag: "Fibre & Beverage Crops",
          hinglishNarration:
            "Cash crops ke leaders yaad rakhna: West Bengal India ka 3/4th Jute ugaata hai, Assam Tea mein topper hai, aur Karnataka 2/3rd Coffee (mainly Arabica variety) produce karta hai!",
        },
      ],
      keyTerms: [
        { term: "Aus, Aman & Boro", definition: "Three successive rice crops cultivated within a single agricultural year in tropical West Bengal." },
        { term: "Dryland Farming", definition: "Rainfed farming in regions receiving <75 cm annual rainfall, focusing on hardy drought crops like bajra and gram." },
      ],
      importantDates: [
        { date: "1960s", event: "Green Revolution HYV seeds transform irrigated Punjab, Haryana, and Western UP wheat belts" },
      ],
      primarySources: ["NCERT Ch. 3 Major Crops Distribution Maps"],
      hinglishRecallHook: "Seasons (K-R-Z) | Bengal Rice (Aus-Aman-Boro) | Dryland (<75cm) | Leaders: WB Jute, Assam Tea, Karnataka Arabica!",
      fiveMarkQuestion: "Differentiate between Kharif, Rabi, and Zaid cropping seasons, and distinguish Dryland from Wetland farming in India.",
      fiveMarkIntro: "India's monsoonal rhythm and tropical temperatures sustain diverse seasonal cropping calendars across regions.",
      fiveMarkPoints: [
        "Kharif Season (June–Sept): Sown with SW monsoon onset; grows tropical moisture-loving rice, cotton, jute, jowar, bajra, and tur.",
        "Rabi Season (Oct–March): Cooler winter season suited to temperate crops—wheat, gram, rapeseed, and mustard.",
        "Zaid Season (April–June): Short summer window cultivating watermelon, cucumber, vegetables, and fodder on irrigated plots.",
        "Dryland Farming: Practised where rainfall <75 cm; stresses moisture conservation and hardy crops (ragi, bajra, moong, guar).",
        "Wetland Farming: Regions >75 cm rain facing occasional floods; focuses on water-intensive crops (rice, jute, sugarcane, aquaculture).",
      ],
      fiveMarkConclusion: "Regional matching of crops to moisture zones stabilizes farm resilience.",
    },
    {
      id: "geo11-t3-problems",
      number: 3,
      title: "Green Revolution & Problems of Indian Agriculture",
      subtitle: "HYV Gains vs Monsoon Dependence, Small Holdings, Degradation & Indebtedness",
      timeframe: "Post-1960s Agrarian Crisis",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo11-green",
          label: "Green Revolution: Gains & Ecological Limits",
          dateOrPeriod: "Mid-1960s Onwards",
          keywords: ["HYV Wheat & Rice", "Irrigation + Fertilizers", "Food Self-Sufficiency", "Regional Inequality"],
          primarySource: "Package technology in Punjab, Haryana & W. UP",
          examSummary:
            "The 1960s Green Revolution combined High Yielding Variety (HYV) seeds from Mexico/Philippines with assured irrigation, chemical fertilizers, and tractors—making India food-self-sufficient and boosting agro-industries, though largely confined to irrigated belts initially.",
          hinglishHook: "Green Revolution = HYV Seeds + Irrigation + Chemical Fertilizers -> Food self-sufficient par region inequality!",
          narrationTag: "Green Revolution",
          hinglishNarration:
            "1960s mein Green Revolution ne HYV seeds, irrigation aur fertilizers ke package se India ko foodgrain mein self-sufficient banaya — par iska benefit mainly irrigated Punjab-Haryana-West UP tak limited raha!",
        },
        {
          id: "hs-geo11-probs",
          label: "Six Core Problems of Indian Farmers",
          dateOrPeriod: "Structural Bottlenecks",
          keywords: ["Monsoon Dependence", "Small & Fragmented Plots", "Lack of Commercialisation", "Massive Underemployment"],
          primarySource: "Diagnostic checklist of Indian farm challenges in NCERT",
          examSummary:
            "Indian agriculture suffers from: (1) Erratic monsoon dependence (only ~1/3rd irrigated), (2) Low per-hectare yield compared to global peers, (3) Small & fragmented holdings (<1–2 ha average), (4) Heavy indebtedness from costly inputs, (5) Lack of crop/cold-chain commercialisation, and (6) Seasonal underemployment.",
          hinglishHook: "Farm Problems: Monsoon gambling + Tiny fragmented plots + Debt burden + Seasonal unemployment!",
          narrationTag: "Structural Problems",
          hinglishNarration:
            "Indian farmers ki core problems hain: erratic monsoon par dependence, small aur fragmented landholdings, costly seeds/fertilizers se debt trap, aur post-harvest cold storage ki kami!",
        },
        {
          id: "hs-geo11-degrad",
          label: "Soil Salinity, Alkalinisation & National Agri Policy",
          dateOrPeriod: "Ecological Damage",
          keywords: ["Waterlogging & Salinity", "Pesticide Toxicity", "Falling Water Table", "Watershed & Dryland Focus"],
          primarySource: "Irrigated Punjab/Haryana land degradation trends",
          examSummary:
            "Over-irrigation and excessive nitrogen fertilizers triggered waterlogging, soil salinisation, groundwater depletion, and loss of native pulse/oilseed diversity across Green Revolution heartlands—requiring watershed management and organic diversification.",
          hinglishHook: "Over-irrigation in Green Revolution belts = Waterlogging + Salinity + Falling Groundwater!",
          narrationTag: "Land Degradation",
          hinglishNarration:
            "Punjab-Haryana mein excessive irrigation aur chemicals se waterlogging, soil salinity aur groundwater drop hua — ab watershed aur sustainable organic farming hi aage ka rasta hai!",
        },
      ],
      keyTerms: [
        { term: "Package Technology (Green Revolution)", definition: "Simultaneous deployment of HYV seeds, chemical fertilizers, pesticides, and assured irrigation from mid-1960s." },
        { term: "Fragmented Land Holdings", definition: "Repeated inheritance splitting plots into tiny, uneconomical scattered parcels (<1–2 hectares)." },
      ],
      importantDates: [
        { date: "1966–67", event: "Introduction of Green Revolution HYV package in northern irrigated states" },
      ],
      primarySources: ["NCERT Ch. 3 Problems of Indian Agriculture"],
      hinglishRecallHook: "Green Rev (HYV + Water = Self-sufficiency) vs 6 Problems (Monsoon, Tiny Plots, Debt, Salinity)!",
      fiveMarkQuestion: "Examine five major problems confronting Indian agriculture today, including ecological fallout of faulty irrigation.",
      fiveMarkIntro: "Despite achieving national foodgrain self-sufficiency, Indian farming remains constrained by deep structural and environmental challenges.",
      fiveMarkPoints: [
        "Dependence on Erratic Monsoon: Nearly two-thirds of net sown area remains rainfed, exposing farmers to droughts and floods.",
        "Small & Fragmented Holdings: Over 60% of farmers cultivate tiny plots (<2 ha), obstructing mechanisation and economies of scale.",
        "Financial Constraints & Indebtedness: High input costs (HYV seeds, diesel, fertilizers) push marginal farmers toward exploitative informal credit.",
        "Lack of Commercialisation & Storage: Inadequate cold chains, mandis, and rural roads cause post-harvest losses and distress sales.",
        "Ecological Degradation: Over-irrigation and excess agro-chemicals trigger soil salinity, alkalinity, falling water tables, and seasonal underemployment.",
      ],
      fiveMarkConclusion: "Reforming land consolidation, crop insurance, and sustainable irrigation is crucial for farmer prosperity.",
    },
  ]),

  "geo-12": buildTopicsFromSpecs([
    {
      id: "geo12-t1-supply",
      number: 1,
      title: "Surface vs Groundwater & Emerging Water Scarcity",
      subtitle: "1,869 BCM total, 1,122 BCM utilisable, River Basins & Irrigation Share",
      timeframe: "India's Water Budget",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo12-budget",
          label: "India's 4% Share & 1,122 BCM Utilisable Water",
          dateOrPeriod: "National Water Budget",
          keywords: ["2.45% Area / 16% Pop / 4% Water", "4,000 BCM Rain", "690 BCM Surface", "432 BCM Groundwater"],
          primarySource: "India's surface and replenishable groundwater statistics",
          examSummary:
            "India holds 2.45% of global land and ~16% of humanity but only 4% of world water resources. Out of 4,000 BCM precipitation and 1,869 BCM river flow, topographic constraints leave only 1,122 BCM utilisable (690 BCM surface + 432 BCM groundwater).",
          hinglishHook: "India Numbers: 4% Global Water | Total Utilisable = 1,122 BCM (690 Surface + 432 Groundwater)!",
          narrationTag: "India Water Budget",
          hinglishNarration:
            "India ke paas duniya ki 16% population hai par sirf 4% fresh water! Hamara total utilisable water 1,122 BCM hai — 690 BCM Surface rivers aur 432 BCM Groundwater.",
        },
        {
          id: "hs-geo12-demand",
          label: "89% Agriculture Demand & Lagoon/Backwaters",
          dateOrPeriod: "Sectoral Consumption",
          keywords: ["89% Surface Agri", "92% Groundwater Agri", "Ganga/Brahmaputra 60% Share", "Kerala/Odisha Lagoons"],
          primarySource: "Sectoral usage charts & brackish lagoon uses",
          examSummary:
            "Agriculture swallows 89% of surface water and 92% of groundwater (domestic: 9%, industry: 2%). Ganga, Brahmaputra, and Barak carry 60% of India's surface runoff; coastal states like Kerala, Odisha, and WB also use brackish lagoons for paddy and fishing.",
          hinglishHook: "Water hogger = Agriculture (89% Surface, 92% Ground)! Ganga-Brahmaputra hold 60% surface runoff!",
          narrationTag: "Agrarian Demand",
          hinglishNarration:
            "Sabse zyada paani Agriculture leti hai — 89% surface water aur 92% groundwater! Aur Ganga-Brahmaputra-Barak basins India ke 60% surface water ko carry karte hain.",
        },
        {
          id: "hs-geo12-deplete",
          label: "Over-Exploitation, Arsenic & Fluoride Contamination",
          dateOrPeriod: "Quality & Falling Tables",
          keywords: ["Punjab/Haryana/TN Overuse", "Fluoride (Rajasthan/Maha)", "Arsenic (WB & Bihar)", "Yamuna/Ganga Pollution"],
          primarySource: "CPCB river pollution & toxic groundwater pockets",
          examSummary:
            "Excessive tube-well pumping has dropped water tables across Punjab, Haryana, Rajasthan, and Tamil Nadu—concentrating toxic Fluoride (Rajasthan, Maharashtra) and Arsenic (West Bengal, Bihar). Meanwhile, the Yamuna (Delhi–Etawah) and Ganga (Kanpur–Varanasi) top CPCB pollution charts.",
          hinglishHook: "Groundwater Toxins: West Bengal/Bihar = ARSENIC; Rajasthan/Maharashtra = FLUORIDE; Yamuna = Most polluted!",
          narrationTag: "Pollution & Toxins",
          hinglishNarration:
            "Over-pumping se toxic chemicals badh rahe hain: Rajasthan-Maharashtra mein Fluoride aur West Bengal-Bihar mein Arsenic! Aur CPCB ke hisaab se Yamuna (Delhi–Etawah) aur Ganga severely polluted hain.",
        },
      ],
      keyTerms: [
        { term: "1,122 BCM Utilisable Water", definition: "Combined usable annual fresh water in India: 690 BCM surface water + 432 BCM replenishable groundwater." },
        { term: "Arsenic & Fluoride Contamination", definition: "Toxic mineral leaching exacerbated by falling groundwater levels in WB/Bihar (Arsenic) and Rajasthan/Maharashtra (Fluoride)." },
      ],
      importantDates: [
        { date: "2002 / 2012", event: "National Water Policy prioritizes drinking water and holistic basin management" },
      ],
      primarySources: ["NCERT Ch. 4 Water Resources Data & CPCB River Study"],
      hinglishRecallHook: "4% Water | 1,122 BCM (690+432) | 89% Agri | WB=Arsenic, Raj=Fluoride!",
      fiveMarkQuestion: "Explain why groundwater quality and availability are deteriorating rapidly in India, highlighting sectoral demand patterns.",
      fiveMarkIntro: "Although India receives substantial monsoon rainfall, unequal basin distribution and intensive agricultural pumping threaten water security.",
      fiveMarkPoints: [
        "Limited Utilisable Share: Only 1,122 BCM (690 surface + 432 groundwater) out of 1,869 BCM total potential is usable.",
        "Overwhelming Agricultural Demand: Agriculture consumes 89% of surface water and 92% of groundwater due to water-intensive rice/sugarcane belts.",
        "Regional Depletion: Green Revolution states (Punjab, Haryana) and dry states (Rajasthan, Tamil Nadu) over-extract groundwater faster than recharge.",
        "Toxic Mineral Concentration: Declining water tables elevate Fluoride in Rajasthan/Maharashtra and Arsenic in West Bengal/Bihar.",
        "Industrial & Urban Pollution: Untreated sewage and factory effluents severely pollute rivers like the Yamuna (Delhi–Etawah) and Ganga (Kanpur–Varanasi).",
      ],
      fiveMarkConclusion: "Curbing groundwater depletion demands drip irrigation, effluent treatment, and crop diversification.",
    },
    {
      id: "geo12-t2-watershed",
      number: 2,
      title: "Watershed Management & Success Case Studies",
      subtitle: "Haryali, Neeru-Meeru (AP), Arvary Pani Sansad & Ralegan Siddhi",
      timeframe: "Community Water Revival",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo12-ws",
          label: "Principles & Haryali Central Scheme",
          dateOrPeriod: "Community Conservation",
          keywords: ["Preventing Runoff", "Percolation Tanks & Check Dams", "Haryali (Gram Panchayats)", "Recharging Aquifers"],
          primarySource: "Central Government Haryali watershed project",
          examSummary:
            "Watershed management efficiently prevents surface runoff and recharges groundwater using percolation tanks, recharge wells, and contour bunding. The Central Government's 'Haryali' project enables rural populations via Gram Panchayats to conserve water for drinking, irrigation, and afforestation.",
          hinglishHook: "Watershed = Runoff roko, check dams & percolation tanks se ground recharge karo! Central scheme = HARYALI!",
          narrationTag: "Haryali & Watershed",
          hinglishNarration:
            "Watershed Management ka matlab hai surface runoff ko check dams aur percolation tanks se rok kar groundwater recharge karna! Central government ki 'Haryali' scheme Gram Panchayats ke through yahi karti hai.",
        },
        {
          id: "hs-geo12-ap-raj",
          label: "Neeru-Meeru (AP) & Arvary Pani Sansad (Alwar)",
          dateOrPeriod: "State & NGO Models",
          keywords: ["Neeru-Meeru ('Water & You' AP)", "Arvary Pani Sansad (Alwar, Raj)", "Johads & Check Dams", "Mandatory RWH (TN)"],
          primarySource: "Andhra Pradesh & Rajasthan community programmes",
          examSummary:
            "State-level peoples' movements include 'Neeru-Meeru' (Water and You) in Andhra Pradesh and 'Arvary Pani Sansad' in Alwar (Rajasthan), building johads and check dams through public participation. Tamil Nadu made rooftop rainwater harvesting compulsory for all buildings.",
          hinglishHook: "Match the Following Fixed Exam Q: Neeru-Meeru = AP | Arvary Pani Sansad = Alwar, Rajasthan | Compulsory RWH = Tamil Nadu!",
          narrationTag: "Neeru-Meeru & Arvary",
          hinglishNarration:
            "Match-the-following pakka yaad kar lo: Neeru-Meeru Andhra Pradesh mein, Arvary Pani Sansad Rajasthan ke Alwar mein, aur Tamil Nadu pehla state hai jahan rooftop Rainwater Harvesting compulsory hai!",
        },
        {
          id: "hs-geo12-ralegan",
          label: "Ralegan Siddhi (Maharashtra) Transformation",
          dateOrPeriod: "Model Watershed Village",
          keywords: ["Ahmadnagar District", "Shramdan (Voluntary Labour)", "Ban on Water-Intensive Crops", "Tarun Mandal & Gram Sabha"],
          primarySource: "Ralegan Siddhi watershed revival case study",
          examSummary:
            "Once poverty-stricken and drought-prone in Ahmadnagar (Maharashtra), Ralegan Siddhi transformed through watershed percolation tanks, voluntary shramdan, social bans on liquor/open grazing/dowry, and banning water-guzzling sugarcane—turning wells perennial.",
          hinglishHook: "Ralegan Siddhi (Maharashtra) = Shramdan + No water-heavy crops + Check dams -> Drought-free model village!",
          narrationTag: "Ralegan Siddhi",
          hinglishNarration:
            "Maharashtra ke Ralegan Siddhi gaon ne shramdan, percolation tanks aur sugarcane jaise water-heavy crops ko ban karke khud ko drought-prone se prosperous model village mein badal diya!",
        },
      ],
      keyTerms: [
        { term: "Watershed Management", definition: "Holistic conservation of surface and groundwater runoff via percolation tanks, check dams, and community participation." },
        { term: "Haryali / Neeru-Meeru / Arvary", definition: "Landmark community watershed schemes run by Gram Panchayats (Central), Andhra Pradesh, and Alwar (Rajasthan)." },
      ],
      importantDates: [
        { date: "1975–Present", event: "Ralegan Siddhi watershed regeneration inspires national community schemes" },
      ],
      primarySources: ["NCERT Ch. 4: Ralegan Siddhi & State Case Studies"],
      hinglishRecallHook: "Haryali (Centre) + Neeru-Meeru (AP) + Arvary Pani Sansad (Alwar) + TN (Compulsory RWH) + Ralegan Siddhi!",
      fiveMarkQuestion: "What is Watershed Management? Discuss the success of Ralegan Siddhi and major regional watershed programmes in India.",
      fiveMarkIntro: "Watershed management harnesses community action to prevent runoff and sustainably recharge local water tables.",
      fiveMarkPoints: [
        "Concept & Techniques: Integrates check dams, contour bunding, percolation tanks, and recharge wells across a natural drainage basin.",
        "Haryali (Central Scheme): Empowers Gram Panchayats to conserve water for drinking, irrigation, fisheries, and afforestation.",
        "Neeru-Meeru (Andhra Pradesh) & Arvary Pani Sansad (Alwar, Rajasthan): Mobilize villagers to construct johads, dug-out ponds, and check dams.",
        "Ralegan Siddhi Model (Maharashtra): Combined percolation tanks with voluntary shramdan, stall-feeding, and switching away from water-intensive crops.",
        "Outcome: Transformed barren village economies, reversed out-migration, and inspired compulsory harvesting laws like Tamil Nadu's.",
      ],
      fiveMarkConclusion: "Community ownership determines the long-term success of water conservation infrastructure.",
    },
    {
      id: "geo12-t3-rwh",
      number: 3,
      title: "Rainwater Harvesting, Recycle & Jal Kranti Abhiyan",
      subtitle: "Kund / Tanka in Rajasthan, Desalination, Recycle & National Policy",
      timeframe: "Conservation Toolkit",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo12-rwh",
          label: "Traditional Kund / Tanka & Rooftop Harvesting",
          dateOrPeriod: "Rainwater Harvesting",
          keywords: ["Kund / Tanka (Rajasthan)", "Rooftop Recharge Pit", "Reduces Fluoride Dilution", "Saves Pumping Energy"],
          primarySource: "Traditional desert tankas and modern urban recharge wells",
          examSummary:
            "Rainwater harvesting captures monsoon rain via rooftops or service wells to recharge aquifers directly—cutting urban runoff flooding, diluting toxic fluoride/nitrate levels, and saving electricity used for deep pumping. In arid Rajasthan, underground 'Kunds' or 'Tankas' preserve drinking water cleanly.",
          hinglishHook: "Rajasthan mein underground harvesting tanks ko 'Kund' ya 'Tanka' kehte hain; RWH Fluoride bhi dilute karta hai!",
          narrationTag: "Kund & Rooftop RWH",
          hinglishNarration:
            "Rainwater Harvesting sasta aur eco-friendly method hai! Rajasthan mein log ghar ke paas underground 'Kund' ya 'Tanka' banate hain — yeh groundwater recharge karta hai aur fluoride/nitrate dilute karta hai.",
        },
        {
          id: "hs-geo12-recycle",
          label: "Recycle, Reuse & National Water Policy (2002)",
          dateOrPeriod: "Policy Priorities",
          keywords: ["Greywater for Cooling/Gardening", "1st Priority: Drinking Water", "2nd: Irrigation & Hydropower", "Effluent Limits"],
          primarySource: "Water allocation order under National Water Policy",
          examSummary:
            "Industries can reuse treated cooling/firefighting water, and cities can irrigate parks with treated greywater—slashing fresh demand. India's National Water Policy assigns top priority to drinking water, followed by irrigation, hydro-power, navigation, and industry.",
          hinglishHook: "National Water Policy Priority #1 = Drinking Water! Greywater recycle gardening & cooling ke liye!",
          narrationTag: "Recycle & Water Policy",
          hinglishNarration:
            "National Water Policy ke hisaab se Sabse pehli priority Drinking Water hai, phir irrigation aur hydropower! Saath hi treated urban greywater aur industrial cooling water ko recycle karna zaroori hai.",
        },
        {
          id: "hs-geo12-jalkranti",
          label: "Jal Kranti Abhiyan (2015–16)",
          dateOrPeriod: "Jal Gram Programme",
          keywords: ["2015–16 Launch", "One 'Jal Gram' per District", "1000-Ha Model Command Area", "Sujalam Sufalam"],
          primarySource: "Four pillars of Jal Kranti Abhiyan in NCERT Ch. 4",
          examSummary:
            "Launched in 2015–16, Jal Kranti Abhiyan ensures water security via: selecting one water-stressed village per district as a 'Jal Gram', developing 1,000-hectare model command areas (UP, Haryana, Karnataka, Telangana, Rajasthan, Odisha, Meghalaya), pollution abatement, and mass awareness.",
          hinglishHook: "Jal Kranti Abhiyan (2015-16) = Har district mein ek 'Jal Gram' + 1000-ha Model Command Area!",
          narrationTag: "Jal Kranti Abhiyan",
          hinglishNarration:
            "2015–16 mein launch hua Jal Kranti Abhiyan har district ke ek water-stressed village ko 'Jal Gram' banata hai aur 1,000-hectare model command areas develop karta hai!",
        },
      ],
      keyTerms: [
        { term: "Kund / Tanka", definition: "Traditional covered underground rainwater storage structure built near homes in arid Rajasthan." },
        { term: "Jal Kranti Abhiyan (2015–16)", definition: "National campaign building one model 'Jal Gram' in every district alongside 1,000-ha command efficiency projects." },
      ],
      importantDates: [
        { date: "2015–16", event: "Government of India launches Jal Kranti Abhiyan" },
      ],
      primarySources: ["NCERT Ch. 4 Conservation & Jal Kranti Abhiyan"],
      hinglishRecallHook: "Kund/Tanka = Rajasthan | Priority #1 = Drinking Water | Jal Kranti (2015-16) = 1 Jal Gram/district!",
      fiveMarkQuestion: "Explain the benefits of Rainwater Harvesting and outline the key objectives of the Jal Kranti Abhiyan (2015–16).",
      fiveMarkIntro: "Decentralised rainwater conservation and reuse are essential to bridge India's rising demand–supply gap.",
      fiveMarkPoints: [
        "Aquifer Recharge & Dilution: Rooftop/service-well harvesting raises depleted water tables while diluting toxic fluoride and nitrates.",
        "Traditional & Urban Savings: Desert 'Kunds/Tankas' ensure drinking water, while urban recharge curtails monsoon street flooding and pumping power.",
        "Recycle & Reuse: Industrial cooling and treated domestic greywater cut fresh river withdrawals.",
        "Jal Gram Component (2015–16): Targets one acutely water-stressed village in every district for holistic local planning.",
        "Model Command Areas & Awareness: Creates 1,000-ha water-efficient demonstration farms and promotes mass conservation literacy.",
      ],
      fiveMarkConclusion: "Making water conservation a civic habit safeguards agriculture and cities alike.",
    },
  ]),

  "geo-13": buildTopicsFromSpecs([
    {
      id: "geo13-t1-belts",
      number: 1,
      title: "Mineral Belts of India & Ferrous Minerals",
      subtitle: "NE Plateau, SW Plateau, NW Region + Iron Ore (Bailadila) & Manganese (Odisha)",
      timeframe: "Metallic Geography",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo13-belts",
          label: "Three Major Mineral Belts of India",
          dateOrPeriod: "Peninsular Concentration",
          keywords: ["NE Plateau (Chotanagpur/Odisha)", "SW Plateau (Karnataka/Goa/TN)", "NW Region (Aravalli/Gujarat)", "Coal–Iron Overlap"],
          primarySource: "Three broad mineral belts in NCERT Ch. 5",
          examSummary:
            "India's minerals cluster across three main belts: (1) North-Eastern Plateau (Chotanagpur, Odisha, WB, Chhattisgarh—iron, coal, manganese, bauxite), (2) South-Western Plateau (Karnataka, Goa, Kerala, TN—ferrous ores, bauxite, monazite), and (3) North-Western Region (Aravalli & Gujarat—copper, zinc, gypsum, oil).",
          hinglishHook: "3 Mineral Belts: NE Plateau (Richest: Coal+Iron) | SW Plateau (Iron+Monazite) | NW (Aravalli Copper/Zinc + Gujarat Oil)!",
          narrationTag: "Three Mineral Belts",
          hinglishNarration:
            "India ke minerals teen main belts mein concentrated hain: richest hai North-Eastern Plateau (Chotanagpur-Odisha), phir South-Western Plateau (Karnataka-Goa), aur North-Western Aravalli-Gujarat belt!",
        },
        {
          id: "hs-geo13-iron",
          label: "Iron Ore: Haematite, Magnetite & Bailadila",
          dateOrPeriod: "95% in 5 States",
          keywords: ["Haematite & Magnetite", "Odisha (Sundergarh/Mayurbhanj)", "Bailadila (Chhattisgarh → Vizag)", "Kudremukh (Karnataka)"],
          primarySource: "Top Indian iron ore mines (Map Exam Staples)",
          examSummary:
            "India possesses Asia's richest reserves of Haematite and Magnetite iron ore—95% lying across Odisha (Sundergarh, Mayurbhanj, Kendujhar), Jharkhand (Noamundi, Gua), Chhattisgarh (Dalli-Rajhara, Bailadila exported via Vishakhapatnam to Japan), and Karnataka (Bellary, Kudremukh, Baba Budan hills).",
          hinglishHook: "Map Must-Knows: Odisha = Mayurbhanj/Kendujhar; Jharkhand = Noamundi; Chhattisgarh = Bailadila; Karnataka = Kudremukh/Bellary!",
          narrationTag: "Iron Ore Mines",
          hinglishNarration:
            "Iron ore mines map exam ke liye rat lo: Odisha mein Mayurbhanj-Kendujhar, Jharkhand mein Noamundi-Gua, Chhattisgarh mein Bailadila (jahan se Vizag port ke through Japan export hota hai), aur Karnataka mein Kudremukh!",
        },
        {
          id: "hs-geo13-mang",
          label: "Manganese (Odisha Lead) & Ferrous Alloy Role",
          dateOrPeriod: "Steel Smelting Input",
          keywords: ["Smelting Iron Ore", "Odisha (Kendujhar/Bonai)", "Karnataka (Bellary/Shimoga)", "MP (Balaghat)"],
          primarySource: "Leading manganese-producing districts",
          examSummary:
            "Essential for smelting iron ore and manufacturing ferro-alloys, manganese is led by Odisha (Bonai, Kendujhar, Sundergarh, Koraput) followed by Karnataka (Dharwar, Bellary, Shimoga) and the Balaghat–Chhindwara–Nagpur belt of Maharashtra/MP.",
          hinglishHook: "Manganese Steel banane mein lagta hai — Odisha #1 (Kendujhar/Bonai), plus MP ka Balaghat!",
          narrationTag: "Manganese Distribution",
          hinglishNarration:
            "Iron ko steel mein badalne aur ferro-alloys banane mein Manganese lagta hai — ismein Odisha (Kendujhar, Bonai) leading producer hai aur MP mein Balaghat famous hai!",
        },
      ],
      keyTerms: [
        { term: "Chotanagpur Plateau", definition: "Richest mineral heartland of the North-Eastern belt hosting iron ore, coking coal, mica, and bauxite." },
        { term: "Bailadila & Kudremukh", definition: "Premier Haematite/Magnetite iron ore ranges in Chhattisgarh and Karnataka." },
      ],
      importantDates: [
        { date: "Geological Era", event: "Peninsular ancient crystalline rocks lock 90%+ of India's metallic mineral reserves" },
      ],
      primarySources: ["NCERT India: People and Economy Ch. 5 Metallic Map"],
      hinglishRecallHook: "3 Belts (NE/SW/NW) | Iron: Mayurbhanj, Bailadila, Kudremukh | Manganese: Odisha & Balaghat!",
      fiveMarkQuestion: "Describe the three major mineral belts of India and map the key iron-ore producing regions.",
      fiveMarkIntro: "Over 95% of India's metallic minerals concentrate within ancient crystalline rocks of Peninsular India.",
      fiveMarkPoints: [
        "North-Eastern Plateau Belt: Spans Chotanagpur (Jharkhand), Odisha, West Bengal, and Chhattisgarh—holding iron ore, coal, manganese, and mica.",
        "South-Western Plateau Belt: Covers Karnataka, Goa, Tamil Nadu uplands, and Kerala—rich in iron ore, limestone, bauxite, and coastal monazite.",
        "North-Western Belt: Extends along the Aravalli hills in Rajasthan and Gujarat—producing copper, zinc, building stones, gypsum, and petroleum.",
        "Major Iron Ore Centres: Odisha (Sundergarh, Mayurbhanj, Kendujhar), Jharkhand (Noamundi, Gua), Chhattisgarh (Dalli-Rajhara, Bailadila), Karnataka (Kudremukh, Bellary).",
        "Export Linkages: High-grade ores from Bailadila and Goa move via Vishakhapatnam and Marmagao ports to Japan and global markets.",
      ],
      fiveMarkConclusion: "Spatial proximity of coal and iron in the NE belt anchored India's integrated steel industry.",
    },
    {
      id: "geo13-t2-nonferr",
      number: 2,
      title: "Non-Ferrous & Conventional Energy Resources",
      subtitle: "Bauxite (Koraput), Copper (Khetri), Mica, Coal (Jharia), Oil (Digboi/Bombay High)",
      timeframe: "Non-Ferrous & Fossil Fuels",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo13-nonferr",
          label: "Bauxite (Odisha), Copper (Khetri/Singhbhum) & Mica",
          dateOrPeriod: "Non-Ferrous & Non-Metallic",
          keywords: ["Bauxite → Aluminium (Kalahandi/Koraput)", "Copper (Singhbhum, Balaghat, Khetri)", "Mica (Koderma/Hazaribagh)"],
          primarySource: "Bauxite, Copper and Mica production belts",
          examSummary:
            "India lacks abundant copper/lead/zinc yet leads in Bauxite (aluminium ore)—dominated by Odisha (Kalahandi, Sambalpur, Koraput). Copper lies in Singhbhum (Jharkhand), Balaghat (MP), and Khetri (Rajasthan). Mica (electrical insulator) clusters in Koderma–Hazaribagh (Jharkhand) and Nellore (AP).",
          hinglishHook: "Bauxite = Odisha (Koraput) | Copper = Khetri (Raj) + Balaghat (MP) + Singhbhum | Mica = Koderma/Nellore!",
          narrationTag: "Bauxite, Copper & Mica",
          hinglishNarration:
            "Non-ferrous mein Bauxite se Aluminium banta hai aur Odisha (Koraput, Kalahandi) topper hai! Copper milta hai Rajasthan ke Khetri, MP ke Balaghat aur Jharkhand ke Singhbhum mein; Mica Koderma mein!",
        },
        {
          id: "hs-geo13-coal",
          label: "Gondwana Coal (98% Share) vs Tertiary Coal",
          dateOrPeriod: "Coal Fields",
          keywords: ["80% Bituminous Non-Coking", "Jharia (Largest) & Raniganj", "Singrauli / Korba / Talcher", "Neyveli Lignite"],
          primarySource: "Damodar, Son, Mahanadi & Godavari Valley Coalfields",
          examSummary:
            "About 80% of Indian coal is bituminous non-coking, and 98% occurs in Gondwana river-valley deposits (Damodar, Son, Mahanadi, Godavari): Raniganj (oldest, WB), Jharia (largest, Jharkhand), Bokaro, Korba, Talcher, Singrauli, and Singareni. Tertiary coal occurs in Assam/Meghalaya, while Neyveli (TN) mines lignite.",
          hinglishHook: "Coal: 98% Gondwana! Raniganj (Oldest, WB), Jharia (Largest, Jharkhand), Talcher (Odisha), Neyveli (Lignite TN)!",
          narrationTag: "Gondwana Coalfields",
          hinglishNarration:
            "India ka 98% coal Gondwana river valleys mein hai! West Bengal ka Raniganj oldest coalfield hai, aur Jharkhand ka Jharia sabse bada! Tamil Nadu ke Neyveli mein Lignite (brown coal) milta hai.",
        },
        {
          id: "hs-geo13-oilgas",
          label: "Petroleum (Digboi, Ankleshwar, Mumbai High) & GAIL",
          dateOrPeriod: "Oil & Natural Gas",
          keywords: ["Digboi (Oldest, 1901)", "Mumbai High (Offshore 1973/76)", "Ankleshwar & Kalol (Gujarat)", "GAIL (1984)"],
          primarySource: "Assam, Gujarat & Western Offshore oilfields",
          examSummary:
            "Known as 'liquid gold', Indian petroleum flows from Assam (Digboi, Naharkatiya, Moran), Gujarat (Ankleshwar, Kalol, Mehsana), and offshore Mumbai High (discovered 1973, output 1976). GAIL (1984) transports natural gas through Hazira–Vijaipur–Jagdishpur pipelines; KG Basin boosts eastern reserves.",
          hinglishHook: "Oil Landmarks: Digboi (Assam, 1st) | Ankleshwar (Gujarat) | Mumbai High (Offshore 1973) | GAIL (1984)!",
          narrationTag: "Oil & Gas Fields",
          hinglishNarration:
            "Petroleum ko 'Liquid Gold' kehte hain! India mein Assam ka Digboi oldest oilfield hai, Gujarat mein Ankleshwar-Kalol famous hain, aur 1973 mein offshore Mumbai High discover hua!",
        },
      ],
      keyTerms: [
        { term: "Bauxite & Khetri", definition: "Aluminium ore led by Odisha (Koraput/Kalahandi); Khetri (Rajasthan) is India's historic copper belt." },
        { term: "Mumbai High", definition: "Premier offshore oil and natural gas field 160 km off Mumbai coast, discovered in 1973." },
      ],
      importantDates: [
        { date: "1973 / 1984", event: "Discovery of Mumbai High oilfield (1973); GAIL established (1984)" },
      ],
      primarySources: ["NCERT Ch. 5 Coalfields & Petroleum Map"],
      hinglishRecallHook: "Bauxite (Koraput) | Copper (Khetri/Balaghat) | Coal (Jharia/Raniganj) | Oil (Digboi/Ankleshwar/Mumbai High)!",
      fiveMarkQuestion: "Describe the spatial distribution of Coal and Petroleum reserves in India, naming major fields in each belt.",
      fiveMarkIntro: "Conventional fossil fuels continue to power India's thermal electricity grids, industry, and transport.",
      fiveMarkPoints: [
        "Gondwana Coal Fields: Account for 98% of reserves along river valleys—Damodar (Jharia, Raniganj, Bokaro), Mahanadi (Talcher), Son (Singrauli), and Godavari (Singareni).",
        "Tertiary & Lignite Deposits: Younger tertiary coal occurs in Assam (Makum) and Meghalaya; brown lignite is mined at Neyveli (Tamil Nadu).",
        "Assam Petroleum Belt: Oldest oil-producing region housing Digboi, Naharkatiya, and Moran.",
        "Gujarat & Offshore Belts: Ankleshwar, Kalol, and Mehsana fields in Gujarat alongside the massive offshore Mumbai High field (1973).",
        "Refining & Gas Grid: Field-based (Digboi) and market-based (Barauni, Mathura) refineries plus GAIL's gas grid link supply to industrial heartlands.",
      ],
      fiveMarkConclusion: "Heavy fossil fuel dependence underscores the urgent need to scale clean renewable alternatives.",
    },
    {
      id: "geo13-t3-renew",
      number: 3,
      title: "Nuclear, Solar, Wind, Geothermal & Conservation",
      subtitle: "6 Nuclear Stations, Thar Solar/Wind, Manikaran & Mineral Conservation",
      timeframe: "Clean Energy Transition",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo13-nuke",
          label: "Uranium, Thorium (Monazite) & 6 Nuclear Plants",
          dateOrPeriod: "Nuclear Energy",
          keywords: ["Jaduguda Uranium", "Kerala Monazite (Thorium)", "Tarapur & Rawatbhata", "Kalpakkam, Narora, Kaiga, Kakrapara"],
          primarySource: "Six operational nuclear power plants listed in NCERT",
          examSummary:
            "Uranium occurs in Singhbhum's Jaduguda and Aravallis, while Thorium comes from monazite sands of Kerala & Odisha beaches. India's six major nuclear stations: Tarapur (Maharashtra), Rawatbhata/Kota (Rajasthan), Kalpakkam (TN), Narora (UP), Kaiga (Karnataka), and Kakrapara (Gujarat).",
          hinglishHook: "6 Nuclear Plants Map: Tarapur (MH), Rawatbhata (RJ), Kalpakkam (TN), Narora (UP), Kaiga (KA), Kakrapara (GJ)!",
          narrationTag: "Nuclear Power Stations",
          hinglishNarration:
            "India ke 6 Nuclear Power Plants exam mein aate hain: Tarapur (Maharashtra), Rawatbhata (Rajasthan), Kalpakkam (TN), Narora (UP), Kaiga (Karnataka) aur Kakrapara (Gujarat)!",
        },
        {
          id: "hs-geo13-renew",
          label: "Solar, Wind, Tidal, Geothermal & Bio-Energy",
          dateOrPeriod: "Non-Conventional",
          keywords: ["Photovoltaic Solar (Gujarat/Raj)", "Wind (TN/Gujarat/Maha)", "Manikaran Geothermal (HP)", "Okhla Bio-Energy"],
          primarySource: "Non-conventional renewable sources in NCERT Ch. 5",
          examSummary:
            "Non-conventional renewables are inexhaustible and clean: Western India (Gujarat/Rajasthan) leads solar photovoltaics and wind corridors alongside Tamil Nadu/Maharashtra; Manikaran (Himachal Pradesh) harnesses geothermal steam; tidal waves suit Gujarat/Sundarbans; Okhla (Delhi) converts urban waste into bio-energy.",
          hinglishHook: "Solar/Wind = Gujarat-Raj-TN | Geothermal = Manikaran (HP) | Waste-to-Energy = Okhla (Delhi)!",
          narrationTag: "Clean Renewables",
          hinglishNarration:
            "Renewable sources inexhaustible aur eco-friendly hain: Gujarat-Rajasthan Solar & Wind ke liye, Himachal ka Manikaran Geothermal energy ke liye, aur Delhi ka Okhla municipal waste se Bio-Energy banane ke liye!",
        },
        {
          id: "hs-geo13-cons",
          label: "Four Pillars of Mineral Conservation",
          dateOrPeriod: "Exhaustible Heritage",
          keywords: ["Recycling Scrap Metals", "Use of Substitutes", "Non-Conventional Substitution", "Strict Export Curb on Strategic Ores"],
          primarySource: "Strategies to sustain finite metallic reserves",
          examSummary:
            "Minerals are non-renewable over human timescales. Conservation demands: (1) Switching to solar/wind/hydel renewables, (2) Recycling scrap metals (copper, lead, zinc, aluminium), (3) Substituting scarce ores, and (4) Exporting processed manufactures instead of raw strategic minerals.",
          hinglishHook: "Conserve Minerals = R-S-R-E: Recycle scrap + Substitutes + Renewables + Export finished goods not raw ore!",
          narrationTag: "Mineral Conservation",
          hinglishNarration:
            "Minerals finite hain aur jaldi khatam ho sakte hain! Conservation ke liye scrap metals recycle karo, substitutes dhundo, renewable energy use karo aur raw ore export karne ki jagah finished goods export karo!",
        },
      ],
      keyTerms: [
        { term: "Manikaran (Himachal Pradesh)", definition: "Site of India's pioneering geothermal energy plant tapping hot subsurface steam." },
        { term: "Monazite Sands", definition: "Coastal mineral sands along Kerala and Odisha beaches rich in nuclear Thorium." },
      ],
      importantDates: [
        { date: "1948 / 1969", event: "Atomic Energy Commission set up (1948); Tarapur Nuclear Station commissioned (1969)" },
      ],
      primarySources: ["NCERT Ch. 5 Nuclear Plants & Renewables"],
      hinglishRecallHook: "6 Nuke (T-R-K-N-K-K) + Manikaran (Geothermal) + Okhla (Bio) + Mineral Recycle!",
      fiveMarkQuestion: "Explain the advantages of non-conventional energy sources in India and suggest four measures for conserving mineral resources.",
      fiveMarkIntro: "Depleting fossil fuels and worsening climate risks make non-conventional energy and mineral thrift national imperatives.",
      fiveMarkPoints: [
        "Solar & Wind Potential: Gujarat, Rajasthan, and Tamil Nadu receive intense sunlight and coastal winds offering clean, zero-emission electricity.",
        "Geothermal, Bio & Tidal: Manikaran (HP) taps earth heat; Okhla (Delhi) converts waste into bio-energy; coastal gulfs offer tidal energy.",
        "Scrap Metal Recycling: Reclaiming copper, aluminium, lead, and steel cuts ore mining drastically.",
        "Resource Substitution: Replacing scarce metals with polymers, ceramics, or plentiful alternatives.",
        "Value-Added Exports: Restricting export of raw strategic minerals in favour of finished goods sustains domestic reserves.",
      ],
      fiveMarkConclusion: "Clean energy and circular recycling ensure industrial growth without exhausting geological capital.",
    },
  ]),

  "geo-14": buildTopicsFromSpecs([
    {
      id: "geo14-t1-planning",
      number: 1,
      title: "Sectoral vs Regional Planning & Target Area Schemes",
      subtitle: "NITI Aayog (2015), Hill Area, Drought Prone & Command Area Programmes",
      timeframe: "1951–Present",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo14-niti",
          label: "Planning Commission → NITI Aayog (1 Jan 2015)",
          dateOrPeriod: "1950–2015",
          keywords: ["Sectoral vs Regional Planning", "NITI Aayog (2015)", "Cooperative Federalism", "Five Year Plans"],
          primarySource: "Sectoral vs Regional approach & NITI Aayog mandate",
          examSummary:
            "Sectoral planning targets individual sectors (agriculture, power, transport), while Regional planning narrows spatial backwardness across geographies. On 1 January 2015, NITI Aayog replaced the Planning Commission as India's strategic think tank fostering cooperative federalism.",
          hinglishHook: "Sectoral = Sector focus (Agri/Roads); Regional = Area inequality ghatana; 1 Jan 2015 = NITI Aayog!",
          narrationTag: "Sectoral vs Regional",
          hinglishNarration:
            "Planning ke do approaches hain: Sectoral (agriculture ya power par focus) aur Regional (backward areas ko upar laana)! 1 Jan 2015 ko Planning Commission ki jagah NITI Aayog aaya.",
        },
        {
          id: "hs-geo14-target",
          label: "Target Area & Target Group Programmes",
          dateOrPeriod: "4th–8th Five Year Plans",
          keywords: ["CADP (Command Area)", "DPAP (Drought Prone, 4th Plan)", "SFDA & MFDA", "Hill Area (>600m Slope)"],
          primarySource: "Target Area vs Target Group distinction in NCERT Ch. 6",
          examSummary:
            "To help regions bypassed by growth, Target Area programmes include Command Area Development (CADP), Drought Prone Area Programme (DPAP, 4th Plan), Desert Development, and Hill Area Development (>600 m not under Tribal Sub-Plan); Target Group schemes include Small Farmers (SFDA) and Marginal Farmers (MFDA).",
          hinglishHook: "Target AREA = DPAP / CADP / Hill Area; Target GROUP = SFDA (Small) & MFDA (Marginal Farmers)!",
          narrationTag: "Target Schemes",
          hinglishNarration:
            "Backward areas ke liye Target Area schemes bani — jaise DPAP (Drought Prone) aur Hill Area (>600 m), jabki poor groups ke liye Target Group schemes bani — SFDA aur MFDA!",
        },
        {
          id: "hs-geo14-hill",
          label: "Hill Area Development Ecological Design",
          dateOrPeriod: "5th Plan · 15 Districts",
          keywords: ["5th Five Year Plan", "15 Hill Districts", "Horticulture & Forestry", "Indigenous Ecology"],
          primarySource: "Hill Area Development Programme guidelines",
          examSummary:
            "Initiated in the 5th Plan across 15 districts (Uttarakhand, Mikir Hills/North Cachar in Assam, Darjeeling, Nilgiris), Hill Area schemes focus on horticulture, plantation crops, animal husbandry, poultry, and forestry suited to fragile slopes.",
          hinglishHook: "Hill Area Plan (5th Plan, 15 districts) = Horticulture, Poultry & Forestry instead of heavy factories!",
          narrationTag: "Hill Area Development",
          hinglishNarration:
            "5th Five Year Plan mein Hill Area Development shuru hua — ismein delicate mountain ecology ko bachate hue horticulture, forestry aur poultry par focus kiya gaya.",
        },
      ],
      keyTerms: [
        { term: "NITI Aayog (2015)", definition: "National Institution for Transforming India, policy think tank formed on 1 Jan 2015 replacing the Planning Commission." },
        { term: "Target Area vs Target Group", definition: "Schemes directed at backward geographical zones (DPAP, Hill Area) vs disadvantaged social classes (SFDA, MFDA)." },
      ],
      importantDates: [
        { date: "1 Jan 2015", event: "NITI Aayog replaces the Planning Commission" },
      ],
      primarySources: ["NCERT Ch. 6 Planning & Target Area Framework"],
      hinglishRecallHook: "1 Jan 2015 NITI Aayog | Target Area (DPAP/Hill/CADP) vs Target Group (SFDA/MFDA)!",
      fiveMarkQuestion: "Distinguish between Sectoral and Regional planning, and explain India's Target Area and Target Group programmes.",
      fiveMarkIntro: "India discovered early that national economic growth alone failed to automatically lift backward areas and marginal groups.",
      fiveMarkPoints: [
        "Sectoral vs Regional Planning: Sectoral focuses on specific economic activities (irrigation, transport); Regional narrows spatial disparities across lagging zones.",
        "NITI Aayog (2015): Replaced the centralized Planning Commission to align economic policy with cooperative state federalism.",
        "Target Area Programmes: Drought Prone Area (DPAP), Desert Development, Command Area Development, and Hill Area Development (>600 m altitude).",
        "Target Group Programmes: Small Farmers Development Agency (SFDA) and Marginal Farmers Development Agency (MFDA) assisting vulnerable households.",
        "Ecological Alignment: Programmes tailor interventions (horticulture in hills, watershed forestry in drylands) rather than imposing one uniform industrial blueprint.",
      ],
      fiveMarkConclusion: "Targeted planning balances aggregate national output with regional social equity.",
    },
    {
      id: "geo14-t2-bharmaur",
      number: 2,
      title: "ITDP Case Study: Bharmaur Tribal Region (HP)",
      subtitle: "Gaddi transhumance, Gaddi-ali dialect, Literacy jump (1.88% → 65%) & Roads",
      timeframe: "5th Plan Case Study · 1974–Present",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo14-gaddi",
          label: "Bharmaur Topography & Gaddi Transhumance",
          dateOrPeriod: "Chamba District, HP",
          keywords: ["Ravi & Budhil Rivers", "Pir Panjal & Dhauladhar", "Gaddi Tribes (Gaddiali)", "Notified 1974 ITDP"],
          primarySource: "Integrated Tribal Development Project (ITDP) Bharmaur",
          examSummary:
            "Lying between Pir Panjal and Dhauladhar ranges along the Ravi river in Chamba (HP), Bharmaur and Holi tehsils were notified as a tribal area in 1975/1974 ITDP. The Gaddi shepherds speak Gaddiali and practice seasonal transhumance.",
          hinglishHook: "Bharmaur (Chamba, HP) = Ravi river + Gaddi tribe (Gaddiali dialect) + Transhumance shepherds!",
          narrationTag: "Bharmaur & Gaddi Life",
          hinglishNarration:
            "Himachal ke Chamba district mein Bharmaur aur Holi tehsils Ravi river ke paas hain! Yahan Gaddi tribe rehti hai jo Gaddiali bolti hai aur seasonal transhumance karti hai.",
        },
        {
          id: "hs-geo14-infra",
          label: "ITDP Infrastructure & Cash-Crop Shift",
          dateOrPeriod: "1974–Present Gains",
          keywords: ["Schools & Primary Health", "All-Weather Roads & Electricity", "Apple & Rajmah Cultivation", "Reduced Transhumance"],
          primarySource: "ITDP sectoral priorities in Bharmaur",
          examSummary:
            "Prioritising transport, schools, electricity, and potable water, ITDP bridged snowbound isolation. Road links allowed Gaddis to shift from pure subsistence pastoralism toward commercial apples, walnuts, and rajmah/pulses—reducing transhumance.",
          hinglishHook: "ITDP Impact: Roads & schools aane se Gaddis subsistence herding se Apple-Walnut-Pulses cash farming ki taraf badhe!",
          narrationTag: "ITDP Gains",
          hinglishNarration:
            "ITDP ne roads, schools, health centres aur electricity pahunchayi — isse Gaddis ne sirf nomadic herding chhodkar Apples, Walnuts aur Rajmah jaisi cash crops ugana shuru kiya!",
        },
        {
          id: "hs-geo14-literacy",
          label: "Remarkable Rise in Female Literacy",
          dateOrPeriod: "1.88% (1971) → 65% (2011)",
          keywords: ["Female Literacy 1.88% → 65%", "Fall in Child Marriage", "Sex Ratio Improvement", "Reduced Migration"],
          primarySource: "Social transformation indicators in Bharmaur",
          examSummary:
            "The most striking social benefit of Bharmaur ITDP was female literacy surging from a dismal 1.88% (1971) to over 65% (2011), accompanied by improved sex ratios and steep decline in child marriages.",
          hinglishHook: "Golden Stat for Answer: Bharmaur Female Literacy jumped from 1.88% (1971) to 65% (2011)!",
          narrationTag: "Social Transformation",
          hinglishNarration:
            "Sabse awesome achievement dekho: Bharmaur mein female literacy 1971 ke 1.88% se jump hokar 2011 mein 65% par pahunch gayi aur child marriage khatam hui!",
        },
      ],
      keyTerms: [
        { term: "ITDP Bharmaur", definition: "Integrated Tribal Development Project launched under the 5th Plan in Chamba, Himachal Pradesh for the Gaddi community." },
        { term: "Gaddis", definition: "Transhumant pastoral community of Bharmaur speaking Gaddiali who transitioned toward horticulture and literacy." },
      ],
      importantDates: [
        { date: "1974 / 1971–2011", event: "Bharmaur ITDP initiated under 5th Plan; female literacy surges from 1.88% to 65%" },
      ],
      primarySources: ["NCERT Ch. 6 Case Study: ITDP in Bharmaur"],
      hinglishRecallHook: "Bharmaur (Chamba, Ravi) -> Gaddi tribe -> Roads + Apples -> Female Literacy 1.88% to 65%!",
      fiveMarkQuestion: "Evaluate the social and economic impact of the Integrated Tribal Development Project (ITDP) in the Bharmaur region.",
      fiveMarkIntro: "Launched in the Fifth Five Year Plan, ITDP Bharmaur illustrates how tailored mountain planning transforms tribal isolation.",
      fiveMarkPoints: [
        "Geographic Context: Remote Ravi valley tehsils (Bharmaur & Holi, HP) inhabited by transhumant Gaddi pastoralists.",
        "Infrastructure Priorities: Expanded all-weather roads, electricity, schools, primary health centres, and clean water.",
        "Female Literacy Boom: Female literacy soared from just 1.88% in 1971 to ~65% in 2011, lowering gender gaps and child marriage.",
        "Economic Diversification: Road access sparked commercial cash crops—apples, pulses, and vegetables—supplementing sheep rearing.",
        "Social Shift: Transhumance declined gradually as families settled near Kangra valley linkages and local jobs.",
      ],
      fiveMarkConclusion: "ITDP Bharmaur proves infrastructure plus education steadily empowers isolated mountain communities.",
    },
    {
      id: "geo14-t3-igcp",
      number: 3,
      title: "Sustainable Development & Indira Gandhi Canal (IGCP)",
      subtitle: "Brundtland Report (1987), Marusthali Greening vs Waterlogging & 7 Fix Measures",
      timeframe: "1958–Present",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo14-brundt",
          label: "Brundtland Report (1987) — Our Common Future",
          dateOrPeriod: "1987 Definition",
          keywords: ["WCED (Gro Harlem Brundtland)", "Our Common Future (1987)", "Future Generations' Needs", "Ehrlich & Ehrlich"],
          primarySource: "WCED Definition of Sustainable Development (1987)",
          examSummary:
            "Following 'The Population Bomb' (1968) and 'Limits to Growth' (1972), the UN's World Commission on Environment and Development (chaired by Gro Harlem Brundtland) published 'Our Common Future' (1987), defining sustainable development as meeting present needs without compromising future generations.",
          hinglishHook: "1987 Brundtland Report = 'Our Common Future' -> Present needs poori karo bina Future generations ko harm kiye!",
          narrationTag: "Brundtland Report",
          hinglishNarration:
            "1987 mein WCED chairperson Gro Harlem Brundtland ne 'Our Common Future' report di — jismein Sustainable Development ka famous rule aaya: present needs poori karo without risking future generations!",
        },
        {
          id: "hs-geo14-igcp",
          label: "Indira Gandhi Canal: Green Desert vs Salinity",
          dateOrPeriod: "Harike Barrage (1958)",
          keywords: ["Harike Barrage (Punjab)", "Stage I (Ganganagar) & Stage II", "Cotton/Wheat Boom", "Waterlogging & Salinity"],
          primarySource: "Environmental trade-offs of the Indira Gandhi Canal Command Area",
          examSummary:
            "Originating at Harike Barrage (Punjab) and running across western Rajasthan's Thar desert (Stage I: Ganganagar/Hanumangarh; Stage II: Bikaner/Jaisalmer/Barmer), the IGCP greened shifting dunes and boosted cotton/wheat—yet intensive flood irrigation caused severe waterlogging and soil salinity.",
          hinglishHook: "IGCP (Harike Barrage) = Pros: Green Thar + Cotton/Wheat; Cons: Waterlogging + Salinity due to over-irrigation!",
          narrationTag: "Indira Gandhi Canal",
          hinglishNarration:
            "Punjab ke Harike Barrage se nikli Indira Gandhi Canal ne Thar desert ko green banaya aur cotton-wheat boom diya — par over-irrigation se waterlogging aur soil salinity ki serious problem bhi khadi ho gayi!",
        },
        {
          id: "hs-geo14-seven",
          label: "7 Measures for Ecological Sustainability in IGCP",
          dateOrPeriod: "Action Plan",
          keywords: ["Water Management Policy", "No Water-Intensive Crops (Citrus/Plantation)", "Warabandi System", "CAD Lining & Shelterbelts"],
          primarySource: "Seven sustainability reforms listed in NCERT Ch. 6",
          examSummary:
            "To make IGCP ecologically sustainable: (1) Enforce strict water policy (protective irrigation in Stage I, extensive in II), (2) Avoid water-guzzling crops; promote citrus plantations, (3) Apply equitable 'Warabandi' water rotation, (4) Reclaim waterlogged soils, (5) Eco-development via afforestation & shelterbelts, (6) Credit for poor allottees, and (7) Agro-based allied sectors.",
          hinglishHook: "IGCP 7 Fixes: Warabandi (equal water turns) + Citrus/Plantation instead of Rice + Canal lining + Shelterbelts!",
          narrationTag: "Seven Canal Reforms",
          hinglishNarration:
            "IGCP ko sustainable banane ke liye 7 measures hain: equal water turns ('Warabandi'), citrus plantation instead of heavy crops, canal lining, aur sand-dune stabilizing shelterbelts!",
        },
      ],
      keyTerms: [
        { term: "Our Common Future (1987)", definition: "Landmark Brundtland Commission report coining the classic definition of Sustainable Development." },
        { term: "Warabandi System", definition: "Rotational canal water distribution schedule ensuring equitable irrigation turns for tail-end farmers." },
      ],
      importantDates: [
        { date: "1958 / 1987", event: "Indira Gandhi Canal construction launched (1958); Brundtland Report published (1987)" },
      ],
      primarySources: ["NCERT Ch. 6: Seven Measures for IGCP Sustainability"],
      hinglishRecallHook: "1987 Brundtland + IGCP (Harike -> Stage I/II) = Waterlogging fix via Warabandi, Citrus & Shelterbelts!",
      fiveMarkQuestion: "Evaluate the positive and negative impacts of the Indira Gandhi Canal Command Area and suggest five measures to ensure its ecological sustainability.",
      fiveMarkIntro: "The Indira Gandhi Canal represents both a triumph of desert irrigation and a cautionary lesson in ecological management.",
      fiveMarkPoints: [
        "Positive Gains: Arrested shifting sand dunes, boosted soil moisture, and replaced bajra/gram with high-value wheat, cotton, and groundnut.",
        "Ecological Fallout: Over-irrigation and seepage created widespread waterlogging and soil salinity, threatening fertile lands.",
        "Water Policy & Warabandi: Enforce strict water-management quotas and equal rotational distribution ('Warabandi') to stop excess flooding.",
        "Crop Restructuring: Discourage water-intensive crops in favour of citrus orchards and horticulture.",
        "Shelterbelts & Land Reclamation: Line canals to prevent seepage, reclaim saline soil, and stabilize dunes with shelterbelt plantations.",
      ],
      fiveMarkConclusion: "Balancing agricultural intensity with ecological limits ensures desert prosperity endures for future generations.",
    },
  ]),

  "geo-15": buildTopicsFromSpecs([
    {
      id: "geo15-t1-land",
      number: 1,
      title: "Roads, Golden Quadrilateral & Indian Railways",
      subtitle: "Nagpur Plan, NHAI Corridors, Three Rail Gauges & Konkan Railway (1998)",
      timeframe: "Land Transport Network",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo15-roads",
          label: "Golden Quadrilateral, NS–EW Corridors & BRO",
          dateOrPeriod: "World's 2nd Largest Road Network",
          keywords: ["Golden Quad (5,846 km)", "N–S (Srinagar–Kanyakumari)", "E–W (Silchar–Porbandar)", "BRO (1960) & Atal Tunnel"],
          primarySource: "NHAI Superhighways & Border Roads Organisation",
          examSummary:
            "India holds the world's second-largest road network. NHAI manages National Highways (40% traffic on ~2% road length): Golden Quadrilateral (5,846 km linking Delhi–Mumbai–Chennai–Kolkata), North–South (Srinagar–Kanyakumari), and East–West (Silchar–Porbandar). BRO (est. 1960) builds strategic roads including the 9.02 km Atal Tunnel.",
          hinglishHook: "Golden Quad = D-M-C-K (5,846 km) | N-S = Srinagar–Kanyakumari | E-W = Silchar–Porbandar | BRO = 1960!",
          narrationTag: "National Highways & BRO",
          hinglishNarration:
            "National Highways sirf ~2% length mein hain par 40% road traffic carry karti hain! Golden Quadrilateral 4 metros ko jodta hai, N-S Srinagar se Kanyakumari aur E-W Silchar se Porbandar!",
        },
        {
          id: "hs-geo15-rail",
          label: "1853 Mumbai–Thane & Three Railway Gauges",
          dateOrPeriod: "1853–Present",
          keywords: ["1853 (34 km Mumbai–Thane)", "Broad Gauge (1.676 m)", "Metre Gauge (1 m)", "Narrow Gauge (0.762 m)"],
          primarySource: "Indian Railways 18 Zones & Gauge Standardisation",
          examSummary:
            "Introduced in 1853 (34 km Bombay to Thane), Indian Railways runs three gauges: Broad Gauge (1.676 m — dominant backbone under Project Unigauge), Metre Gauge (1.0 m), and Narrow Gauge (0.762 m / 0.610 m in hill tracks like Darjeeling and Kalka–Shimla).",
          hinglishHook: "1853 Mumbai-Thane (34 km)! Gauges: Broad (1.676 m), Metre (1 m), Narrow (0.762 m hills)!",
          narrationTag: "Railway Gauges",
          hinglishNarration:
            "1853 mein 34 km Mumbai–Thane se shuru hui Indian Railways aaj 3 gauges par chalti hai: Broad Gauge (1.676 m), Metre Gauge (1 m) aur hilly tracks ke liye Narrow Gauge (0.762 m)!",
        },
        {
          id: "hs-geo15-konkan",
          label: "Konkan Railway (1998): Engineering Marvel",
          dateOrPeriod: "1998 CE · 760 km",
          keywords: ["Roha (MH) to Mangalore (KA)", "760 km & 146 Rivers", "2,000 Bridges & 91 Tunnels", "6.5 km Tunnel"],
          primarySource: "Konkan Railway Western Ghats Corridor",
          examSummary:
            "Completed in 1998 across rugged Western Ghats, the 760-km Konkan Railway links Roha (Maharashtra) to Mangalore (Karnataka) via Goa—crossing 146 rivers/streams, ~2,000 bridges, and 91 tunnels (including Asia's longest early 6.5-km railway tunnel).",
          hinglishHook: "Konkan Railway (1998) = Roha to Mangalore (760 km), 91 tunnels, 146 rivers — shared by MH, Goa, KA!",
          narrationTag: "Konkan Railway",
          hinglishNarration:
            "1998 mein bani 760 km ki Konkan Railway Roha (Maharashtra) ko Mangalore (Karnataka) se jodti hai — ismein 146 rivers, lagbhag 2,000 bridges aur 91 tunnels hain!",
        },
      ],
      keyTerms: [
        { term: "Golden Quadrilateral", definition: "5,846-km 4/6-lane high-density highway corridor connecting Delhi, Mumbai, Chennai, and Kolkata." },
        { term: "Konkan Railway (1998)", definition: "760-km coastal rail marvel between Roha and Mangalore overcoming Western Ghats rivers and cliffs." },
      ],
      importantDates: [
        { date: "1853 / 1960 / 1998", event: "First Indian train (1853); BRO formed (1960); Konkan Railway opens (1998)" },
      ],
      primarySources: ["NCERT India: People and Economy Ch. 7 Transport Atlas"],
      hinglishRecallHook: "GQ (D-M-C-K) | N-S & E-W | Broad Gauge (1.676m) | Konkan (1998, Roha-Mangalore, 760km)!",
      fiveMarkQuestion: "Explain the strategic importance of NHAI's Golden Quadrilateral and Corridors, and highlight the engineering feat of the Konkan Railway.",
      fiveMarkIntro: "Land transport corridors knit India's sprawling regions into a unified national economy.",
      fiveMarkPoints: [
        "Golden Quadrilateral: 5,846-km express network linking Delhi–Mumbai–Chennai–Kolkata, cutting inter-metro freight times dramatically.",
        "North–South & East–West Corridors: Connect Srinagar to Kanyakumari and Silchar (Assam) to Porbandar (Gujarat).",
        "BRO Strategic Roads: Since 1960, Border Roads Organisation constructs high-altitude alpine highways and Atal Tunnel (9.02 km) across Himalayas.",
        "Konkan Railway Route: Constructed in 1998 between Roha (Maharashtra) and Mangalore (Karnataka) across 760 km of rugged Western Ghats.",
        "Engineering Scale: Crosses 146 rivers, ~2,000 bridges, and 91 tunnels (including a 6.5-km tunnel) under a Maharashtra–Goa–Karnataka partnership.",
      ],
      fiveMarkConclusion: "Modern highway and railway modernization directly lowers logistics costs for Indian industry.",
    },
    {
      id: "geo15-t2-waterair",
      number: 2,
      title: "Waterways (NW 1–5), Pipelines (HVJ) & Air Transport",
      subtitle: "National Waterways Act, Air India 1911→1953 & UDAN / OIL / GAIL",
      timeframe: "Water, Air & Pipelines",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo15-nw",
          label: "National Waterways (NW-1 to NW-5) & Backwaters",
          dateOrPeriod: "Cheapest Bulk Transport",
          keywords: ["NW-1 Ganga (Allahabad–Haldia 1620km)", "NW-2 Brahmaputra (Sadiya–Dhubri)", "NW-3 Kerala Kottapuram", "Nehru Trophy Boat Race"],
          primarySource: "Inland Waterways Authority (IWAI 1986) NW-1 to NW-5",
          examSummary:
            "Inland Waterways Authority (1986) maintains National Waterways: NW-1 (Allahabad–Haldia on Ganga, 1,620 km), NW-2 (Sadiya–Dhubri on Brahmaputra, 891 km), NW-3 (Kottapuram–Kollam in Kerala backwaters, hosting Nehru Trophy Boat Race), NW-4 (Godavari–Krishna), and NW-5 (Brahmani–Mahanadi).",
          hinglishHook: "Waterways Map: NW-1 = Prayagraj–Haldia (1620km Ganga) | NW-2 = Sadiya–Dhubri (Assam) | NW-3 = Kerala!",
          narrationTag: "National Waterways",
          hinglishNarration:
            "Sabse sasta bulk transport Inland Waterways hai! NW-1 Ganga par Prayagraj se Haldia (1620 km), NW-2 Brahmaputra par Sadiya se Dhubri, aur NW-3 Kerala ke scenic backwaters mein hai!",
        },
        {
          id: "hs-geo15-pipe",
          label: "Oil India & GAIL HVJ Pipeline Grid",
          dateOrPeriod: "1959–Present",
          keywords: ["Naharkatiya–Barauni (First)", "Salaya–Mathura", "HVJ Gas Pipeline (1700 km)", "Zero Trans-shipment Loss"],
          primarySource: "Oil & Natural Gas Pipeline Networks in India",
          examSummary:
            "Pipelines smoothly move crude, petroleum products, and gas across terrain with minimal weather disruption or transit loss. Key lines include Asia's first cross-country line (Naharkatiya–Nunmati–Barauni, 1,157 km), Ankleshwar–Koyali, Salaya–Mathura, and GAIL's 1,700-km Hazira–Vijaipur–Jagdishpur (HVJ) gas pipeline.",
          hinglishHook: "1st Pipeline = Naharkatiya–Nunmati–Barauni; Gas Backbone = HVJ (Hazira–Vijaipur–Jagdishpur)!",
          narrationTag: "Pipelines & HVJ",
          hinglishNarration:
            "Pipelines liquids aur gas ko bina transit loss ke pahunchati hain! Asia ki pehli line Assam ke Naharkatiya se Barauni gayi, aur GAIL ki 1,700 km HVJ gas pipeline fertilizer & power plants chalati hai.",
        },
        {
          id: "hs-geo15-air",
          label: "Air Transport: 1911 Airmail, 1953 Nationalisation & UDAN",
          dateOrPeriod: "1911–Present",
          keywords: ["1911 Allahabad–Naini", "1953 Nationalisation", "Pawan Hans (NE Helicopters)", "UDAN Regional Scheme"],
          primarySource: "Milestones of Civil Aviation in India",
          examSummary:
            "Indian aviation began in 1911 (10 km airmail flight from Allahabad to Naini) and was nationalised in 1953. Today Pawan Hans provides crucial helicopter connectivity across inaccessible Himalayan/North-East terrain and offshore oil rigs, while UDAN democratizes regional flights.",
          hinglishHook: "1911 = 1st Airmail (Allahabad–Naini); 1953 = Nationalisation; Pawan Hans = Hills/Offshore Helicopters!",
          narrationTag: "Aviation & Pawan Hans",
          hinglishNarration:
            "India mein aviation 1911 mein Allahabad se Naini 10 km airmail flight se shuru hua aur 1953 mein nationalise hua! Pawan Hans helicopters NE hills aur ONGC offshore rigs ko connect karte hain.",
        },
      ],
      keyTerms: [
        { term: "HVJ Pipeline", definition: "GAIL's 1,700-km Hazira–Vijaipur–Jagdishpur cross-country gas pipeline connecting western reserves to northern power/fertilizer hubs." },
        { term: "NW-1 & NW-2", definition: "NW-1 runs 1,620 km along the Ganga (Allahabad–Haldia); NW-2 runs 891 km along the Brahmaputra (Sadiya–Dhubri)." },
      ],
      importantDates: [
        { date: "1911 / 1953 / 1986", event: "First airmail (1911); Aviation nationalised (1953); IWAI formed (1986)" },
      ],
      primarySources: ["NCERT Ch. 7 Waterways, Pipelines & Air Milestones"],
      hinglishRecallHook: "NW-1 (Ganga) & NW-2 (Brahmaputra) | HVJ Gas Pipeline | 1911 Airmail + Pawan Hans!",
      fiveMarkQuestion: "Identify India's first three National Waterways and explain the advantages of pipelines for energy transport.",
      fiveMarkIntro: "Diversifying beyond congested highways and railways requires expanding fuel-efficient inland waterways and pipelines.",
      fiveMarkPoints: [
        "NW-1 (Ganga–Bhagirathi–Hooghly): Runs 1,620 km from Prayagraj (Allahabad) to Haldia, India's longest navigable inland artery.",
        "NW-2 (Brahmaputra) & NW-3 (Kerala): NW-2 covers 891 km (Sadiya–Dhubri) serving Assam; NW-3 links Kottapuram–Kollam along Kerala's backwaters.",
        "Pipeline Advantage (Continuous Flow): Operates 24/7 underground or overland unaffected by monsoon weather or traffic.",
        "Efficiency & Safety: Minimizes evaporation/trans-shipment loss and saves road-rail freight capacity.",
        "Key Network Examples: Naharkatiya–Barauni oil line, Salaya–Mathura, and GAIL's 1,700-km HVJ natural gas trunk line.",
      ],
      fiveMarkConclusion: "Waterways and pipelines lower industrial energy costs while reducing carbon emissions.",
    },
    {
      id: "geo15-t3-comm",
      number: 3,
      title: "Personal vs Mass Communication & ISRO Remote Sensing",
      subtitle: "AIR (1936), Doordarshan (1959/1976), INSAT vs IRS & PSLV Launchers",
      timeframe: "Communication Networks",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo15-personal",
          label: "Personal (Letters, Internet) vs Mass (Radio, TV)",
          dateOrPeriod: "Classification",
          keywords: ["Personal (1-to-1 Digital)", "All India Radio (1936)", "Doordarshan Delinked (1976)", "National & Regional Press"],
          primarySource: "Personal vs Mass communication media in NCERT",
          examSummary:
            "Communication splits into Personal (letters, phones, e-mail—most revolutionary being Internet for instant direct messaging) and Mass Communication (Radio, TV, Cinema, Newspapers). Radio began in 1923 (renamed All India Radio 1936, Akashwani 1957); TV became independent Doordarshan in 1976.",
          hinglishHook: "Radio = 1936 AIR -> 1957 Akashwani | TV = 1959 start -> 1976 independent Doordarshan!",
          narrationTag: "Personal vs Mass Media",
          hinglishNarration:
            "Communication do tarah ka hai: Personal (mobile, email, internet) aur Mass (Radio, TV, newspapers)! 1936 mein AIR bana (1957 Akashwani), aur 1976 mein Doordarshan AIR se alag hua.",
        },
        {
          id: "hs-geo15-insat",
          label: "INSAT (Telecom & Weather) vs IRS (Earth Resources)",
          dateOrPeriod: "Two Satellite Systems",
          keywords: ["INSAT (1983 Multipurpose)", "IRS (1988 Remote Sensing)", "PSLV Rocket Launcher", "NRSC Hyderabad"],
          primarySource: "ISRO dual satellite constellations",
          examSummary:
            "India's satellite architecture divides into two clear tracks: INSAT (Indian National Satellite System, 1983) for telecommunications, meteorology, and disaster warnings; and IRS (Indian Remote Sensing System, IRS-1A 1988, launched by PSLV) for crop, forest, mineral, and groundwater mapping via NRSC Hyderabad.",
          hinglishHook: "INSAT (1983) = Telecom & Weather | IRS (1988) = Resource Mapping (NRSC Hyderabad) + PSLV Launcher!",
          narrationTag: "INSAT vs IRS Satellites",
          hinglishNarration:
            "ISRO ke do main systems yaad rakho: INSAT (1983) telecommunication aur weather cyclone warnings ke liye, aur IRS (1988) crop, minerals aur water survey (Remote Sensing) ke liye!",
        },
        {
          id: "hs-geo15-digital",
          label: "E-Mail, E-Governance & Rural Connectivity",
          dateOrPeriod: "Information Age",
          keywords: ["Lowest Cost Data Access", "Tele-Medicine & Tele-Edu", "Cyclone Early Warning", "Bridging Isolation"],
          primarySource: "Developmental impact of digital infrastructure",
          examSummary:
            "High-speed digital links and satellites convert disaster-prone coastal areas (early cyclone evacuation via INSAT) and isolated villages into connected communities receiving tele-education, UPI digital payments, and agricultural price alerts.",
          hinglishHook: "Satellites + Internet = Live Cyclone Warning + Rural E-Governance + Tele-Education!",
          narrationTag: "Digital Impact",
          hinglishNarration:
            "INSAT aur Internet ne rural India ko direct empower kiya hai — cyclone alerts se lives bachti hain aur farmers ko real-time market updates milte hain!",
        },
      ],
      keyTerms: [
        { term: "INSAT vs IRS", definition: "INSAT (1983) handles telecom, TV, and weather monitoring; IRS (1988) handles earth observation and resource mapping." },
        { term: "PSLV", definition: "Polar Satellite Launch Vehicle developed indigenously by ISRO to place IRS satellites into orbit." },
      ],
      importantDates: [
        { date: "1936 / 1976 / 1983 / 1988", event: "AIR (1936); Doordarshan separate (1976); INSAT (1983); IRS-1A (1988)" },
      ],
      primarySources: ["NCERT Ch. 7 Communication & Satellite Milestones"],
      hinglishRecallHook: "AIR (1936) | DD (1976) | INSAT (1983 Weather/Telecom) vs IRS (1988 Resource Survey, PSLV)!",
      fiveMarkQuestion: "Differentiate between INSAT and IRS satellite systems and explain the role of mass communication in national integration.",
      fiveMarkIntro: "Communication networks connect India's citizens digitally while satellite platforms guide disaster preparedness and planning.",
      fiveMarkPoints: [
        "Personal vs Mass Media: Personal channels (phones, email) link individuals; Mass media (Akashwani, Doordarshan, press) educate millions simultaneously.",
        "INSAT System (1983): Multipurpose geostationary satellites delivering telecom, television broadcasting, and real-time meteorological/cyclone warnings.",
        "IRS System (1988): Sun-synchronous remote sensing satellites (launched via PSLV) capturing data on crops, forests, minerals, and groundwater.",
        "Data Processing: National Remote Sensing Centre (NRSC) at Hyderabad transforms IRS imagery for urban and agricultural planning.",
        "Integration & Resilience: Early storm alerts save coastal lives while vernacular broadcasts strengthen civic awareness across diverse regions.",
      ],
      fiveMarkConclusion: "Indigenous space engineering remains a cornerstone of India's modern infrastructure.",
    },
  ]),

  "geo-16": buildTopicsFromSpecs([
    {
      id: "geo16-t1-basket",
      number: 1,
      title: "India's Foreign Trade & Changing Export/Import Basket",
      subtitle: "Deficit growth, Rise of Engineering/IT/Pharma Exports & Crude Oil Imports",
      timeframe: "1950–Present",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo16-shift",
          label: "Negative Balance of Trade & Global Share (~2%)",
          dateOrPeriod: "Trade Pattern",
          keywords: ["Low Global Share", "Rising Import Deficit", "Petroleum Price Spike", "East Asia & USA Partners"],
          primarySource: "Value comparison of India's exports vs imports",
          examSummary:
            "Despite tremendous growth in value, India handles barely ~2% of global merchandise trade. Imports consistently exceed exports (negative Balance of Trade), driven largely by crude oil imports and capital machinery, while major partners shift toward USA, UAE, China, and EU.",
          hinglishHook: "India Trade Fact: Imports > Exports (Negative BOT) mainly due to Crude Petroleum bills!",
          narrationTag: "Trade Balance Trend",
          hinglishNarration:
            "India ke total imports exports se zyada rehte hain — yaani Negative Balance of Trade, jiska sabse bada reason high crude petroleum aur capital goods ke imports hain!",
        },
        {
          id: "hs-geo16-exp",
          label: "Changing Exports: Raw Crops → Manufactured & Gems",
          dateOrPeriod: "Export Transformation",
          keywords: ["Agri Share Declining", "Engineering & Petroleum Products", "Gems & Jewellery", "IT & Software Services"],
          primarySource: "Composition of India's Exports in NCERT Ch. 8",
          examSummary:
            "Traditional exports like jute, tea, and cashew declined in percentage share, replaced by manufactured goods (>70%): engineering goods, gems and jewellery, pharmaceuticals, chemicals, refined petroleum products, and booming IT/software services.",
          hinglishHook: "Exports Shift: Tea-Jute share gira -> Engineering Goods, Refined Fuel, Pharma & Gems-Jewellery top par aaye!",
          narrationTag: "Export Basket Shift",
          hinglishNarration:
            "Independence ke waqt hum mainly tea, cotton aur jute export karte the — par aaj manufactured goods jaise Engineering items, Gems & Jewellery, Pharma aur Refined Petroleum products top par hain!",
        },
        {
          id: "hs-geo16-imp",
          label: "Changing Imports: Foodgrains Out, Crude & Electronics In",
          dateOrPeriod: "Import Transformation",
          keywords: ["Foodgrains Stopped (Green Rev)", "Crude Oil Largest Import", "Capital Machinery & Electronics", "Fertilizers & Gold"],
          primarySource: "Composition of India's Imports in NCERT Ch. 8",
          examSummary:
            "Pre-1970s India imported massive foodgrains; Green Revolution ended grain imports, shifting India's import bill toward Crude Petroleum (largest single item for transport and industry), industrial machinery, electronic components, gold/silver, and fertilizers.",
          hinglishHook: "Imports Change: Green Revolution ne Foodgrain imports band kiye -> Ab Crude Oil + Electronics + Machinery main hain!",
          narrationTag: "Import Basket Shift",
          hinglishNarration:
            "1960s ke Green Revolution ne hamara foodgrain import bill khatam kar diya! Aaj sabse bada import Crude Oil hai, aur saath hi industrial machinery, electronics aur gold.",
        },
      ],
      keyTerms: [
        { term: "Composition of Trade", definition: "Percentage breakdown of commodities a nation sells abroad (exports) and buys from abroad (imports)." },
        { term: "Value-Added Exports", definition: "Processed industrial items (refined fuel, cut gems, pharmaceuticals) earning higher returns than raw ores or grains." },
      ],
      importantDates: [
        { date: "1991–Present", event: "Economic liberalisation diversifies India's engineering, pharma, and IT service exports" },
      ],
      primarySources: ["NCERT Ch. 8 India Trade Composition Tables"],
      hinglishRecallHook: "Exports: Tea/Jute down -> Engg/Gems/Pharma up | Imports: Foodgrain gone -> Crude Oil #1 + Electronics!",
      fiveMarkQuestion: "Explain the major changes in the composition of India's exports and imports since the 1950s.",
      fiveMarkIntro: "India's post-independence industrialisation reshaped what the nation buys from and sells to the global economy.",
      fiveMarkPoints: [
        "Decline of Traditional Raw Exports: Share of raw agricultural items (jute, tea, spices) steadily dropped in percentage terms.",
        "Rise of Manufactured & Refined Exports: Engineering products, refined petroleum, gems & jewellery, chemicals, and pharmaceuticals now dominate.",
        "End of Foodgrain Imports: Following the 1960s Green Revolution, India stopped relying on imported wheat and rice.",
        "Energy & Tech Imports: Crude petroleum became the single largest import alongside capital goods, electronic parts, and fertilizers.",
        "Software & Direction Shift: Services/IT exports expanded alongside growing trade with USA, UAE, China, and ASEAN.",
      ],
      fiveMarkConclusion: "Boosting high-tech manufacturing and green energy is vital to narrow India's merchandise trade deficit.",
    },
    {
      id: "geo16-t2-west",
      number: 2,
      title: "Western Coast Major Seaports of India",
      subtitle: "Deendayal (Kandla), Mumbai, JNPT, Marmagao, New Mangalore & Kochi",
      timeframe: "Arabian Sea Gateways",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo16-kandla",
          label: "Deendayal (Kandla) & Mumbai / JNPT Twins",
          dateOrPeriod: "Gujarat & Maharashtra",
          keywords: ["Kandla (Gulf of Kachchh)", "Vadinar Oil Terminal", "Mumbai (Largest Natural)", "JNPT (Largest Container)"],
          primarySource: "West coast ports post-1947 Karachi loss",
          examSummary:
            "Built at Gulf of Kachchh after losing Karachi in 1947, Kandla (Deendayal Port) plus Vadinar oil terminal serves NW India. Mumbai is India's largest natural harbour handling Middle East/European trade, while satellite JNPT (Nhava Sheva) across Mumbai harbour is India's largest container port.",
          hinglishHook: "West Port Trio: Kandla = Karachi loss relief | Mumbai = Largest Natural | JNPT (Nhava Sheva) = Largest Container!",
          narrationTag: "Kandla, Mumbai & JNPT",
          hinglishNarration:
            "1947 mein Karachi jaane ke baad Gujarat mein Kandla (Deendayal) port bana! Mumbai India ka largest natural harbour hai, aur uske paas JNPT (Nhava Sheva) largest container port hai!",
        },
        {
          id: "hs-geo16-goa",
          label: "Marmagao (Zuari, Goa) & New Mangalore (Kudremukh)",
          dateOrPeriod: "Konkan–Kanara Coast",
          keywords: ["Marmagao (Zuari Estuary)", "Iron Ore to Japan", "Konkan Rail Link", "New Mangalore (Kudremukh Ore)"],
          primarySource: "Ore and fertilizer ports of Goa and Karnataka",
          examSummary:
            "Marmagao at the Zuari river mouth in Goa became a premier iron-ore export gateway to Japan (modernized 1961 and aided by Konkan Railway). New Mangalore handles Karnataka's Kudremukh iron ore concentrates, petroleum products, and coffee exports.",
          hinglishHook: "Marmagao (Goa, Zuari estuary) = Japan iron ore export | New Mangalore (KA) = Kudremukh ore & coffee!",
          narrationTag: "Marmagao & Mangalore",
          hinglishNarration:
            "Goa ki Zuari river ke mouth par Marmagao port iron ore export ke liye famous hai — aur Karnataka mein New Mangalore port Kudremukh ke ore aur coffee handle karta hai!",
        },
        {
          id: "hs-geo16-kochi",
          label: "Kochi Port ('Queen of the Arabian Sea')",
          dateOrPeriod: "Vembanad Kayal, Kerala",
          keywords: ["Queen of Arabian Sea", "Vembanad Kayal Lagoon", "Suez–Colombo Route", "Spices, Tea & Fertilizers"],
          primarySource: "Natural lagoon port at Kochi",
          examSummary:
            "Anchored inside the Vembanad Kayal lagoon in Kerala, Kochi is celebrated as the 'Queen of the Arabian Sea'. Sitting directly along the busy Suez–Colombo maritime highway, it serves Kerala, southern Karnataka, and Tamil Nadu for spices, tea, oil, and fertilizers.",
          hinglishHook: "Kochi = 'Queen of Arabian Sea' inside Vembanad Kayal — right on Suez–Colombo sea route!",
          narrationTag: "Kochi Lagoon Port",
          hinglishNarration:
            "Kerala ka Kochi port Vembanad Kayal lagoon ke andar bana hai — ise 'Queen of the Arabian Sea' kehte hain aur yeh seedhe Suez–Colombo sea route par sthit hai!",
        },
      ],
      keyTerms: [
        { term: "JNPT (Nhava Sheva)", definition: "Satellite container port built across Mumbai harbour to decongest Mumbai and serve as India's largest container hub." },
        { term: "Kochi ('Queen of Arabian Sea')", definition: "Natural harbour sited on the Vembanad Kayal lagoon strategically placed along the Suez–Colombo route." },
      ],
      importantDates: [
        { date: "1947 / 1961", event: "Kandla built post-Partition (1950s); Marmagao integrated & modernized (1961)" },
      ],
      primarySources: ["NCERT Ch. 8 Major West Coast Ports"],
      hinglishRecallHook: "West 6 Ports Top→Bottom: Kandla (Karachi relief) -> Mumbai (Natural) -> JNPT (Container) -> Marmagao (Goa) -> Mangalore -> Kochi (Queen)!",
      fiveMarkQuestion: "Describe the location and specialized economic significance of the six major ports along India's West Coast.",
      fiveMarkIntro: "Handling over half of India's overseas cargo, the Western coastline links India directly with West Asia, Africa, and Europe.",
      fiveMarkPoints: [
        "Deendayal (Kandla, Gujarat): Built at Gulf of Kachchh to replace Karachi after 1947; handles petroleum, grain, and fertilizers for NW India.",
        "Mumbai & JNPT (Maharashtra): Mumbai is India's largest natural harbour; satellite JNPT (Nhava Sheva) operates as the country's largest container port.",
        "Marmagao (Goa): Sited on the Zuari estuary, exporting iron ore to Japan and linking rich hinterlands via Konkan Railway.",
        "New Mangalore (Karnataka): Handles Kudremukh iron ore concentrates, petroleum products, coffee, and cashew.",
        "Kochi (Kerala): Positioned inside Vembanad Kayal along the Suez–Colombo shipping lane, serving Kerala and Tamil Nadu.",
      ],
      fiveMarkConclusion: "Western ports anchor India's vital energy imports and western export routes.",
    },
    {
      id: "geo16-t3-east",
      number: 3,
      title: "East Coast Ports & Air/Dry Port Hinterlands",
      subtitle: "Kolkata/Haldia, Paradip, Vishakhapatnam, Chennai/Ennore, Tuticorin & Airports",
      timeframe: "Bay of Bengal & Air Links",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo16-kol",
          label: "Kolkata (Riverine) → Haldia Satellite & Paradip",
          dateOrPeriod: "Hooghly & Odisha",
          keywords: ["Kolkata (128 km Inland Hooghly)", "Siltation Problem", "Haldia Satellite Port", "Paradip (Mahanadi Deepest)"],
          primarySource: "Riverine siltation & satellite port solutions",
          examSummary:
            "Kolkata sits 128 km inland along the Hooghly River, serving eastern India, Nepal, and Bhutan, yet suffers from river siltation—requiring Haldia downstream as a satellite port. Nearby Paradip (Mahanadi delta, Odisha) boasts the deepest harbour for giant iron-ore vessels.",
          hinglishHook: "Kolkata = Riverine port on Hooghly (silt problem -> Haldia satellite); Paradip (Odisha) = Deepest ore port!",
          narrationTag: "Kolkata, Haldia & Paradip",
          hinglishNarration:
            "East coast par Kolkata 128 km andar Hooghly river par hai — par siltation ki wajah se Haldia satellite port bana! Odisha ka Paradip Mahanadi delta par bahut deep ore harbour hai.",
        },
        {
          id: "hs-geo16-vizag",
          label: "Vishakhapatnam (Landlocked), Chennai (Artificial) & Tuticorin",
          dateOrPeriod: "AP & Tamil Nadu",
          keywords: ["Vishakhapatnam (Landlocked Rock)", "Chennai (1859 Artificial)", "Ennore (Kamarajar)", "Tuticorin (Pearl/Coal)"],
          primarySource: "Bay of Bengal port hierarchy",
          examSummary:
            "Vishakhapatnam (AP) is a landlocked harbour carved through rock serving Bailadila iron ore exports. Chennai (built 1859) is India's oldest artificial port—supplemented by Ennore (Kamarajar) north of Chennai—while Tuticorin handles coal, salt, foodgrains, and edible oils in southern TN.",
          hinglishHook: "Vizag = Landlocked harbour (Bailadila ore) | Chennai = Oldest Artificial (1859) | Ennore = Satellite | Tuticorin = S. TN!",
          narrationTag: "Vizag, Chennai & Tuticorin",
          hinglishNarration:
            "Vishakhapatnam ek natural landlocked harbour hai jo Bailadila iron ore export karta hai! Chennai 1859 mein bana oldest artificial port hai (congestion kam karne ke liye Ennore bana), aur south mein Tuticorin hai!",
        },
        {
          id: "hs-geo16-airports",
          label: "Hinterlands, Air Cargo & International Airports",
          dateOrPeriod: "High-Value & Perishable Trade",
          keywords: ["Hinterland (Catchment Area)", "25+ International Airports", "Perishables & High-Value", "Distance Unsuitable for Bulk"],
          primarySource: "Role of aviation and dry ports in foreign trade",
          examSummary:
            "A port's economic catchment area is its 'Hinterland'. Meanwhile, 25+ international airports (Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Kolkata) rapidly move high-value, low-volume exports—diamonds, electronics, precision pharma, and fresh flowers/fruits—unsuited for slow ocean freight.",
          hinglishHook: "Hinterland = Port ka catchment area; Airports = High-value + Perishable cargo (Diamonds, Flowers, Pharma)!",
          narrationTag: "Hinterlands & Air Cargo",
          hinglishNarration:
            "Jis territory ko ek port serve karta hai use uska 'Hinterland' kehte hain! Jabki costly aur jaldi kharab hone waale goods jaise diamonds, electronics aur fresh flowers International Airports se fast jaate hain.",
        },
      ],
      keyTerms: [
        { term: "Port Hinterland", definition: "Inland geographic area economically served by a seaport for gathering exports and distributing imports." },
        { term: "Landlocked Harbour (Vizag)", definition: "Naturally sheltered basin connected to the open sea via a narrow channel cut through solid rock." },
      ],
      importantDates: [
        { date: "1859 CE", event: "Construction of Chennai artificial harbour on the shallow Coromandel coast" },
      ],
      primarySources: ["NCERT Ch. 8 East Coast Ports & Hinterland Map"],
      hinglishRecallHook: "East 6 Ports Top→Bottom: Kolkata (River/Silt) -> Haldia -> Paradip (Odisha) -> Vizag (Landlocked) -> Chennai (Artificial) -> Ennore -> Tuticorin!",
      fiveMarkQuestion: "Examine the special geographical features and challenges of the major ports along India's East Coast.",
      fiveMarkIntro: "Unlike the deep indented West Coast, India's wide Eastern coastal deltas shape distinct port challenges and engineering solutions.",
      fiveMarkPoints: [
        "Kolkata & Haldia (West Bengal): Kolkata is a riverine port 128 km up the Hooghly facing siltation; downstream Haldia acts as its satellite port.",
        "Paradip (Odisha): Sited on the Mahanadi delta with deep water suited for large vessels exporting iron ore.",
        "Vishakhapatnam (Andhra Pradesh): A naturally sheltered landlocked harbour linked to Bailadila mines and Bhilai/Vizag steel zones.",
        "Chennai & Ennore (Tamil Nadu): Chennai (1859) is an artificial port limited by shallow waters; Ennore (Kamarajar) was built nearby to decongest it.",
        "Tuticorin (Tamil Nadu): Serves southern Tamil Nadu handling coal, salt, foodgrains, edible oil, and petroleum products.",
      ],
      fiveMarkConclusion: "Paired satellite ports and modern dredging keep Bay of Bengal shipping competitive.",
    },
  ]),

  "geo-17": buildTopicsFromSpecs([
    {
      id: "geo17-t1-pollution",
      number: 1,
      title: "Environmental Pollution: Water, Air, Noise & Waste",
      subtitle: "Namami Gange (Ganga/Yamuna), Urban Smog, Decibel Zones & Solid Waste Hazards",
      timeframe: "Environmental Geography",
      sceneKey: "geo-system",
      nodes: [
        {
          id: "hs-geo17-water",
          label: "Water Pollution & Namami Gange Programme",
          dateOrPeriod: "Biological vs Chemical Load",
          keywords: ["Water-Borne Diseases", "Yamuna (Delhi–Etawah)", "Ganga (Kanpur–Varanasi)", "Namami Gange 5 Pillars"],
          primarySource: "Namami Gange Programme objectives in NCERT Ch. 9",
          examSummary:
            "Water pollution causes diarrhoea, intestinal worms, and hepatitis—accounting for ~1/4th of communicable diseases. Industrial waste (tanneries, paper, distilleries) and sewage poison Yamuna (Delhi–Etawah) and Ganga (Kanpur–Varanasi). Namami Gange tackles this via STPs, river-front beautification, afforestation, biodiversity protection, and ghat cleaning.",
          hinglishHook: "Yamuna (Delhi–Etawah) & Ganga (Kanpur–Varanasi) top pollution; Namami Gange = Sewage plants + Afforestation + Ghat cleanup!",
          narrationTag: "Water Pollution & Ganga",
          hinglishNarration:
            "Polluted water se ~1/4th communicable diseases hoti hain! Tanneries aur city sewage se Yamuna aur Ganga severely hit hain — iske liye Namami Gange scheme STP, ghat cleaning aur afforestation chala rahi hai.",
        },
        {
          id: "hs-geo17-airnoise",
          label: "Air (Smog/Acid Rain) & Location-Specific Noise Pollution",
          dateOrPeriod: "Urban Health Hazards",
          keywords: ["SO2, NOx & PM", "Smog & Acid Rain", "Noise Location-Specific", "Traffic & Factories"],
          primarySource: "Respiratory & cardiovascular impacts of smog and decibel stress",
          examSummary:
            "Fossil fuel burning, factories, and vehicles release sulphur/nitrogen oxides, CO, and particulates—causing respiratory disease, toxic urban smog, and acid rain. Noise pollution (from aircraft, sirens, loudspeakers, traffic) is uniquely location-specific, fading quickly with distance.",
          hinglishHook: "Air = Smog + Acid Rain (Fossil fuels); Noise = LOCATION-SPECIFIC (fades away from traffic/airport source)!",
          narrationTag: "Air & Noise Pollution",
          hinglishNarration:
            "Vehicles aur factories ke smoke se Urban Smog aur Acid Rain hota hai! Jabki Noise pollution baaki pollutions se alag 'Location-Specific' hota hai — source se door jaate hi kam ho jaata hai.",
        },
        {
          id: "hs-geo17-waste",
          label: "Urban Solid Waste Disposal Crisis",
          dateOrPeriod: "30–50% Uncollected",
          keywords: ["Household + Industrial Solid Waste", "Open Dumps & Flies/Rodents", "Energy/Compost Generation", "Plastics"],
          primarySource: "Urban solid waste collection gaps in Indian metros",
          examSummary:
            "Rapid city growth swamps municipal collection—leaving 30% to 50% of solid waste uncollected across streets and open lands, breeding flies/rodents and leaching toxins (typhoid, cholera) into groundwater instead of being sorted into compost or bio-energy.",
          hinglishHook: "Metro waste warning: 30–50% garbage uncollected! Treated dump -> Compost & Bio-energy!",
          narrationTag: "Solid Waste Crisis",
          hinglishNarration:
            "Indian cities mein lagbhag 30 se 50% solid waste uncollected reh jaata hai — jo open dumps mein flies-rodents aur diseases failata hai jabki ise compost ya energy mein badla ja sakta hai!",
        },
      ],
      keyTerms: [
        { term: "Namami Gange", definition: "Integrated Ganga conservation mission combining sewage treatment plants, river-surface cleaning, afforestation, and village sanitation." },
        { term: "Noise Pollution", definition: "Uncomfortable noise levels from traffic/machinery that remain location-specific, diminishing rapidly with distance from source." },
      ],
      importantDates: [
        { date: "2014–Present", event: "Integrated Namami Gange mission accelerates riverfront sanitation & STP expansion" },
      ],
      primarySources: ["NCERT Ch. 9: Pollution Sources, Health & Namami Gange"],
      hinglishRecallHook: "1/4th Disease = Water | Noise = Location-Specific | Waste = 30-50% uncollected | Namami Gange = STPs + Afforestation!",
      fiveMarkQuestion: "Analyse the major sources and health consequences of Water and Urban Solid Waste pollution in India, noting Namami Gange initiatives.",
      fiveMarkIntro: "Rapid industrialisation and unplanned urban growth generate severe environmental externalities across Indian cities and river basins.",
      fiveMarkPoints: [
        "Industrial & Domestic Water Pollution: Leather tanneries, chemical plants, and untreated city sewage severely degrade rivers like the Yamuna and Ganga.",
        "Water-Borne Health Burden: Contaminated water causes diarrhoea, hepatitis, and intestinal worms—accounting for ~25% of communicable illnesses.",
        "Namami Gange Interventions: Expands sewage treatment plants (STPs), industrial effluent checks, river-surface cleaning, and basin afforestation.",
        "Solid Waste Mismanagement: Over 30–50% of urban garbage goes uncollected, breeding vectors for cholera, plague, and groundwater leaching.",
        "Circular Solutions: Segregating plastics/metals and converting organic garbage into compost and bio-energy turns waste into resource.",
      ],
      fiveMarkConclusion: "Enforcing polluter-pays rules alongside municipal waste recycling is vital for urban public health.",
    },
    {
      id: "geo17-t2-dharavi",
      number: 2,
      title: "Rural–Urban Migration & Dharavi Slum Case Study",
      subtitle: "Push/Pull streams, Informal Slum Reality & Asia's Largest Recycling Hub",
      timeframe: "Urbanisation Dilemma",
      sceneKey: "geo-metrics",
      nodes: [
        {
          id: "hs-geo17-mig",
          label: "Rural-to-Urban Migration & Ramesh's Story",
          dateOrPeriod: "Push & Pull Streams",
          keywords: ["High Rural Density", "Remittance Flows", "Seasonal Male Migration", "Informal Urban Labour"],
          primarySource: "Ramesh's migration story from rural Orissa to industrial jobs",
          examSummary:
            "Population moves from high-pressure villages lacking jobs toward expanding cities for factory, construction, and service wages. Workers send vital remittances back home, yet high city rents force them into overcrowded, unserviced informal settlements.",
          hinglishHook: "Rural-Urban Cycle: Villages mein job kam -> City mein wages + Remittance ghar bhejna -> Low income se Slums!",
          narrationTag: "Rural-Urban Migration",
          hinglishNarration:
            "Gaon mein low wages aur land pressure logon ko cities mein pull karte hain! Migrants ghar paise bhejte hain, par cities mein high rent ki wajah se unhe informal slums mein rehna padta hai.",
        },
        {
          id: "hs-geo17-slums",
          label: "Problems of Slums (Jhuggi-Jhopadi)",
          dateOrPeriod: "Least Desirable Areas",
          keywords: ["Dilapidated Housing", "Poor Ventilation & Water", "Fire & Disease Risk", "Social Exclusion & Drugs"],
          primarySource: "Characteristics of urban slums in NCERT Ch. 9",
          examSummary:
            "Slums occupy environmentally hazardous or abandoned urban fringes lacking piped water, toilets, drainage, light, and schools. Poverty, under-paid informal work, and social exclusion expose children to malnutrition, respiratory illnesses, fire hazards, and drug vulnerability.",
          hinglishHook: "Slum Challenges = Poor sanitation + Fire hazard + Low wages + Malnutrition + Zero piped water!",
          narrationTag: "Slum Realities",
          hinglishNarration:
            "Urban slums mein dilapidated houses, poor ventilation, open drains aur drinking water ki kami hoti hai — jisse families diseases, fire hazards aur social exclusion face karti hain.",
        },
        {
          id: "hs-geo17-dharavi",
          label: "Dharavi (Mumbai): Asia's Largest Slum & Craft Engine",
          dateOrPeriod: "Unique Micro-Economy",
          keywords: ["One Main 90-Foot Road", "3-Storey Workshops", "Ceramics, Embroidery, Leather, Recycling", "Scheduled Castes & Muslims"],
          primarySource: "NCERT Box Case Study: Dharavi — Asia's Largest Slum",
          examSummary:
            "Dharavi houses dense workshops where artisans earn livelihoods crafting pottery, embroidery, leather bags, plastic recycling, and electronics—serving high-end domestic and export fashion markets despite narrow alleys, single main road, and open drains.",
          hinglishHook: "Dharavi = Sirf 'Slum' nahi, massive Recycling, Leather, Pottery & Zari Embroidery hub hai!",
          narrationTag: "Dharavi Case Study",
          hinglishNarration:
            "Mumbai ka Dharavi sirf Asia ka largest slum nahi, balki ek powerhouse micro-economy hai — jahan ki small lanes mein plastic recycling, leather, pottery aur embroidery duniya bhar ke markets ke liye banti hai!",
        },
      ],
      keyTerms: [
        { term: "Slums", definition: "Residential settlements of least choice featuring dilapidated housing, inadequate ventilation, poor sanitation, and fire risks." },
        { term: "Dharavi Micro-Economy", definition: "Informal urban hub in Mumbai famed for leather, ceramics, zari embroidery, and city-wide plastic recycling." },
      ],
      importantDates: [
        { date: "21st Century", event: "Urban redevelopment policies debate in-situ slum upgradation vs relocation" },
      ],
      primarySources: ["NCERT Ch. 9: Dharavi Case Study Box"],
      hinglishRecallHook: "Ramesh (Remittances) -> Slum Hazards (Ventilation/Sanitation) -> Dharavi (Embroidery, Leather & Recycling Hub)!",
      fiveMarkQuestion: "Describe the socio-economic conditions and problems of slums in India with special reference to the Dharavi case study.",
      fiveMarkIntro: "Rapid rural-to-urban migration in search of wages outstrips affordable housing, generating dense informal slums.",
      fiveMarkPoints: [
        "Physical Conditions: Slums cluster on least desirable land with cramped, poorly ventilated structures lacking safe water and sanitation.",
        "Health & Social Vulnerability: Open drains, malnutrition, fire risks, and low irregular wages perpetuate intergenerational poverty.",
        "Dharavi's Layout: Traversed by a single main 90-foot road and narrow alleys, housing multi-storey living-cum-workshop units.",
        "Hidden Productive Economy: Artisans craft world-class ceramics, zari embroidery, leather goods, jewellery, and recycle city waste.",
        "Planning Lesson: Urban renewal must integrate affordable in-situ housing without destroying slum dwellers' vital livelihoods.",
      ],
      fiveMarkConclusion: "Inclusive urban planning must view informal workers as essential builders of the city economy.",
    },
    {
      id: "geo17-t3-degrad",
      number: 3,
      title: "Land Degradation & Jhabua Watershed Success",
      subtitle: "Man-Made vs Natural Degradation & Petlawad (Bhil) Community Revival",
      timeframe: "Ecological Restoration",
      sceneKey: "geo-spatial",
      nodes: [
        {
          id: "hs-geo17-land",
          label: "Natural vs Man-Made Land Degradation",
          dateOrPeriod: "Soil Fertility Decline",
          keywords: ["Gully & Wind Erosion (Natural)", "Waterlogging & Salinity (Man-Made)", "Mining & Quarrying", "Urban/Industrial Waste"],
          primarySource: "NRSC Classification of Wastelands in India",
          examSummary:
            "Land degradation means temporary or permanent decline in productive capacity. Causes split into Natural (steep slopes, wind-blown dunes, gullies/ravines) and Man-Made (excessive canal irrigation causing salinity/alkalinity, shifting cultivation, overgrazing, mining dumps, and industrial effluents)—man-made processes now spreading faster.",
          hinglishHook: "Natural Wasteland = Gullies/Dunes; Man-Made (Faster!) = Waterlogging, Salinity, Mining & Overgrazing!",
          narrationTag: "Land Degradation Drivers",
          hinglishNarration:
            "Soil fertility girne ke do causes hain: Natural (gullies, dunes, steep slopes) aur Man-made (over-irrigation salinity, mining, deforestation) — aur aaj man-made degradation zyada tezi se badh raha hai!",
        },
        {
          id: "hs-geo17-jhabua",
          label: "Jhabua (MP) & Petlawad Bhil Community Revival",
          dateOrPeriod: "Rajiv Gandhi Watershed Mission",
          keywords: ["Jhabua (85% Bhil Tribe)", "Petlawad Block", "20% Land Restored", "1 Tree + 1 Shrub per Household"],
          primarySource: "NCERT Ch. 9 Case Study: Jhabua Watershed Revival",
          examSummary:
            "Among India's most backward districts with an 85% Bhil tribal population, Jhabua (MP) suffered acute forest loss and poverty. Under the Rajiv Gandhi Watershed Mission, villagers in Petlawad block treated 20% of degraded common land—each family planting one tree and maintaining social fencing against open grazing.",
          hinglishHook: "Jhabua Case Study (MP, Bhil Tribe) = Petlawad villagers planted 1 tree + Social Fencing (no open grazing) -> 20% land revived!",
          narrationTag: "Jhabua Bhil Success",
          hinglishNarration:
            "MP ke Jhabua district mein 85% Bhil tribe ne extreme poverty aur barren hills ko milkar badal diya! Petlawad block mein har family ne trees lagaye aur open grazing rok kar Common Property land ko green banaya!",
        },
        {
          id: "hs-geo17-cpr-jha",
          label: "Common Land Regeneration & Fodder Security",
          dateOrPeriod: "Sustainable Partnership",
          keywords: ["Government–NGO–People Link", "Stall-Feeding Replacing Grazing", "Fodder Grass Revival", "Zero State Conflict"],
          primarySource: "Community management lessons from Jhabua",
          examSummary:
            "When neighbouring villagers encroached on restored pastures, Bhil communities resolved it peacefully through Panchayat dialogue rather than clashes—demonstrating that combining government funds, NGOs, and local village ownership permanently heals degraded land.",
          hinglishHook: "Jhabua Lesson = Govt funds + NGO + Local Community Partnership -> Ecological & Economic revival!",
          narrationTag: "Community Ownership",
          hinglishNarration:
            "Jhabua ne dikhaya ki jab government funds, NGOs aur local community saath aayein toh barren zameen bhi green pasture aur fodder security de sakti hai!",
        },
      ],
      keyTerms: [
        { term: "Land Degradation", definition: "Temporary or permanent decline in soil productivity due to wind/water erosion, salinity, waterlogging, or mining." },
        { term: "Social Fencing (Jhabua)", definition: "Voluntary village agreement banning open grazing on regenerated common pastures to let grass and trees recover." },
      ],
      importantDates: [
        { date: "1990s–Present", event: "Rajiv Gandhi Watershed Mission transforms degraded pastures in Jhabua (MP)" },
      ],
      primarySources: ["NCERT Ch. 9: Case Study on Jhabua District"],
      hinglishRecallHook: "Man-made Wastelands > Natural | Jhabua (MP, Bhil) = Social Fencing + 1 Tree/Household + Fodder revival!",
      fiveMarkQuestion: "Explain the man-made causes of land degradation in India and evaluate how Jhabua (Madhya Pradesh) reversed degradation through community participation.",
      fiveMarkIntro: "Rapid soil and pasture deterioration threatens rural food security, yet community-led restoration proves highly effective.",
      fiveMarkPoints: [
        "Man-Made Degradation: Over-irrigation causes waterlogging/salinity; shifting cultivation, overgrazing, deforestation, mining, and industrial waste strip topsoil.",
        "Severity Trend: Man-made wasteland expansion now exceeds purely natural ravines or dunes.",
        "Jhabua Context (MP): Historically poor district (85% Bhil population) crippled by severe forest and soil erosion.",
        "Petlawad Community Model: Villagers planted trees on common lands, adopted stall-feeding ('social fencing'), and conserved water via watershed works.",
        "Impact: Regenerated 20% of district area, restored fodder grasses, and stabilized tribal livelihoods through peaceful community resolve.",
      ],
      fiveMarkConclusion: "Empowering local tribal and village councils offers the most durable defence against desertification.",
    },
  ]),
};
