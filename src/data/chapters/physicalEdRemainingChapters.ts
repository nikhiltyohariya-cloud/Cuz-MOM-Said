import type { Topic } from "../../types/history";
import { buildTopicsFromSpecs } from "./chapterFactory";

export const PHYSICAL_ED_REMAINING_TOPICS: Record<string, Topic[]> = {
  "pe-2": buildTopicsFromSpecs([
    {
      id: "pe2-t1-posture",
      number: 1,
      title: "Common Postural Deformities & Corrective Measures",
      subtitle: "Kyphosis, Lordosis, Scoliosis, Knock Knees, Bow Legs, Flat Foot & Round Shoulders",
      timeframe: "Unit II · Posture & Asanas",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe2-spine",
          label: "Spinal Deformities: Kyphosis, Lordosis & Scoliosis",
          dateOrPeriod: "Spine Alignments",
          keywords: ["Kyphosis (Hunchback)", "Lordosis (Hollow Lumbar)", "Scoliosis (Lateral S/C Curve)", "Dhanurasana & Halasana"],
          primarySource: "CBSE Unit II Postural Deformities & Corrective Asanas",
          examSummary:
            "Three spinal curves break healthy alignment: Kyphosis (excessive outward upper-back hunch—fixed by Dhanurasana, Chakrasana); Lordosis (inward lower-lumbar hollow—fixed by Paschimottanasana, Halasana); and Scoliosis (lateral S or C bend—fixed by Trikonasana and swimming).",
          hinglishHook: "Spine Trio: Kyphosis = Upper Hunch | Lordosis = Lower Hollow | Scoliosis = Sideways S/C Bend!",
          narrationTag: "Spinal Deformities",
          hinglishNarration:
            "Spine ke teen main postural deformities rat lo: Kyphosis yaani upper-back hunchback, Lordosis yaani lower lumbar hollow curve, aur Scoliosis yaani sideways S ya C curve!",
        },
        {
          id: "hs-pe2-legs",
          label: "Leg & Foot: Knock Knees, Bow Legs & Flat Foot",
          dateOrPeriod: "Lower Limb Alignment",
          keywords: ["Knock Knees (Genu Valgum)", "Bow Legs (Genu Varum)", "Flat Foot (No Medial Arch)", "Padmasana & Horse Riding"],
          primarySource: "Corrective exercises for lower-limb deformities",
          examSummary:
            "In Knock Knees, knees touch while standing with ankles apart (corrected by horse riding, Padmasana, pillow between knees). Bow Legs show wide gap between knees (Vitamin D + Ardh Matsyendrasana, Garudasana). Flat Foot lacks plantar arch (walking on toes/heels, marble pickup, Tadasana).",
          hinglishHook: "Leg Trio: Knock Knees (Horse riding/Padmasana) | Bow Legs (Garudasana) | Flat Foot (Toe walking & marble pickup)!",
          narrationTag: "Lower Limb Deformities",
          hinglishNarration:
            "Legs aur feet mein: Knock Knees mein ghutne takrate hain (Horse riding & Padmasana remedy hai), Bow Legs mein wide gap, aur Flat Foot mein arch nahi hota — toe walking helpful hai!",
        },
        {
          id: "hs-pe2-shoulders",
          label: "Round Shoulders & WHO Exercise Guidelines",
          dateOrPeriod: "Upper Body & Growth",
          keywords: ["Round Shoulders (Slouching)", "Chakrasana & Dhanurasana", "WHO 5–17 Yrs (60 min/day)", "Adult 150 min/week"],
          primarySource: "WHO Physical Activity Recommendations (Children to Older Adults)",
          examSummary:
            "Round shoulders droop forward from weak upper-back muscles and heavy bags (corrected by hanging on horizontal bar, Chakrasana, Dhanurasana). WHO recommends >=60 min/day moderate-to-vigorous activity for 5–17 years and 150–300 min/week for adults.",
          hinglishHook: "Round Shoulders Remedy = Horizontal Bar Hang + Chakrasana; WHO 5–17 yrs = 60 mins daily!",
          narrationTag: "Round Shoulders & WHO",
          hinglishNarration:
            "Heavy bags se Round Shoulders hote hain — horizontal bar hang aur Chakrasana best fixes hain! Saath hi WHO guidelines kehti hain ki 5–17 age group ko roz 60 mins moderate-vigorous exercise chahiye.",
        },
      ],
      keyTerms: [
        { term: "Kyphosis / Lordosis / Scoliosis", definition: "Three spinal deviations: thoracic hunchback, lumbar hollow arch, and sideways lateral curvature." },
        { term: "Genu Valgum (Knock Knees)", definition: "Inward knee alignment leaving a wide gap between ankles when standing upright." },
      ],
      importantDates: [
        { date: "WHO 2020", event: "Global physical activity targets: 60 min/day for youth (5–17), 150 min/week for adults" },
      ],
      primarySources: ["CBSE Unit II Children & Women in Sports"],
      hinglishRecallHook: "K-L-S (Hunch-Hollow-Side) + Knock/Bow/Flat + Round Shoulders = Yoga + Exercises!",
      fiveMarkQuestion: "Explain any five common postural deformities and suggest specific corrective exercises/asanas for each.",
      fiveMarkIntro: "Poor sitting habits, heavy bags, and nutritional deficiencies frequently produce correctable skeletal deformities during childhood.",
      fiveMarkPoints: [
        "Kyphosis (Hunchback): Outward upper-back rounding; corrected by Dhanurasana, Chakrasana, and backward shoulder stretches.",
        "Lordosis (Hollow Back): Inward lumbar tilt; corrected by Halasana, Paschimottanasana, and sit-ups.",
        "Scoliosis (Lateral Curve): Sideways 'S' or 'C' spine curvature; corrected by Trikonasana, chin-ups, and swimming.",
        "Knock Knees & Bow Legs: Corrected via horse riding, Padmasana, and pillow walks (Knock Knees) or Garudasana and Vitamin D (Bow Legs).",
        "Flat Foot & Round Shoulders: Toe/heel walking and marble pickup restore arches; horizontal bar hanging and chest stretches open shoulders.",
      ],
      fiveMarkConclusion: "Early diagnosis and targeted therapeutic exercises prevent lifelong spinal strain.",
    },
    {
      id: "pe2-t2-triad",
      number: 2,
      title: "Female Athlete Triad: Osteoporosis, Amenorrhea & Eating Disorders",
      subtitle: "Energy deficit cycle, Low bone mineral density & Anorexia vs Bulimia",
      timeframe: "Unit II · Women in Sports",
      sceneKey: "pe-nutrition",
      nodes: [
        {
          id: "hs-pe2-ed",
          label: "Eating Disorders: Anorexia Nervosa vs Bulimia Nervosa",
          dateOrPeriod: "Triad Component 1",
          keywords: ["Low Energy Availability", "Anorexia (Starving)", "Bulimia (Binge & Purge)", "Weight Class Pressure"],
          primarySource: "Triad entry point: energy deficit in appearance/weight sports",
          examSummary:
            "Pressured by coaches or body-image stress in gymnastics, figure skating, or wrestling, athletes slash calories. Anorexia Nervosa involves severe food restriction and fear of weight gain; Bulimia Nervosa involves binge eating followed by self-induced vomiting or laxatives.",
          hinglishHook: "Eating Disorders: Anorexia = Starving self; Bulimia = Binge eat then vomit/purge!",
          narrationTag: "Anorexia vs Bulimia",
          hinglishNarration:
            "Female Athlete Triad calorie deficit se shuru hota hai! Do eating disorders rat lo: Anorexia Nervosa mein athlete khud ko starve karti hai, jabki Bulimia mein pehle binge eat karke phir purge/vomit karti hai.",
        },
        {
          id: "hs-pe2-amen",
          label: "Amenorrhea (Primary vs Secondary)",
          dateOrPeriod: "Triad Component 2",
          keywords: ["Absence of Menstruation >=3 Months", "Primary (Delayed Onset >15)", "Secondary (Stopped >3 Cycles)", "Low Oestrogen"],
          primarySource: "Hormonal disruption due to intense training & low calories",
          examSummary:
            "Energy deficit suppresses reproductive hormones (oestrogen), causing Amenorrhea: Primary Amenorrhea means delayed first menstruation past age 15; Secondary Amenorrhea means previously normal periods stop for three or more consecutive months.",
          hinglishHook: "Amenorrhea = Periods missing! Primary (>15 yrs tak nahi aaye); Secondary (Regular ke baad 3+ months stop)!",
          narrationTag: "Amenorrhea & Oestrogen",
          hinglishNarration:
            "Low energy aur extreme training se oestrogen ghat jaata hai aur Amenorrhea hota hai: Primary mein 15 saal tak periods start nahi hote, aur Secondary mein normal periods 3 months se zyada ruk jaate hain!",
        },
        {
          id: "hs-pe2-osteo",
          label: "Osteoporosis (Porous Brittle Bones & Stress Fractures)",
          dateOrPeriod: "Triad Component 3",
          keywords: ["Low Bone Mineral Density", "Oestrogen + Calcium Deficiency", "Stress Fractures", "Irreversible Peak Loss"],
          primarySource: "Skeletal fragility completing the Female Athlete Triad",
          examSummary:
            "Low oestrogen combined with deficient calcium and Vitamin D weakens bone formation—causing Osteoporosis (porous, fragile bones prone to stress fractures). Peak bone mass builds before age 25, making teen Triad intervention urgent.",
          hinglishHook: "Triad Chain: Low Energy -> Low Oestrogen (Amenorrhea) -> Weak Porous Bones (Osteoporosis)!",
          narrationTag: "Osteoporosis Link",
          hinglishNarration:
            "Low oestrogen aur calcium ki kami bones ko porous aur fragile bana deti hai — ise Osteoporosis kehte hain, jisse sports ke dauran stress fractures easily ho jaate hain!",
        },
      ],
      keyTerms: [
        { term: "Female Athlete Triad", definition: "Interrelated syndrome of (1) Eating disorders/low energy availability, (2) Amenorrhea, and (3) Osteoporosis." },
        { term: "Anorexia vs Bulimia", definition: "Anorexia = self-starvation and body-image distortion; Bulimia = recurrent binge-eating followed by purging." },
      ],
      importantDates: [
        { date: "Age 9–16 / Teens", event: "Critical years for peak bone mineral accretion before age 25" },
      ],
      primarySources: ["CBSE Unit II Female Athlete Triad Framework"],
      hinglishRecallHook: "Triad = O-A-E: Osteoporosis + Amenorrhea (Primary/Secondary) + Eating Disorders (Anorexia/Bulimia)!",
      fiveMarkQuestion: "What is the 'Female Athlete Triad'? Explain its three interrelated components and their long-term health impact.",
      fiveMarkIntro: "The Female Athlete Triad is a medical syndrome driven by inadequate caloric intake relative to intense sports expenditure.",
      fiveMarkPoints: [
        "1. Disordered Eating / Low Energy Availability: Athletes restrict calories or purge (Anorexia Nervosa vs Bulimia Nervosa) to cut weight.",
        "2. Amenorrhea: Energy deficiency lowers oestrogen, delaying menarche past 15 (Primary) or halting regular cycles >=3 months (Secondary).",
        "3. Osteoporosis: Oestrogen loss and calcium/Vitamin D shortfall reduce bone mineral density, producing brittle porous bones.",
        "Interconnected Cycle: Energy deficit triggers hormonal shutdown, which directly accelerates skeletal demineralisation.",
        "Prevention & Recovery: Requires balanced nutrition, coaching education, reduced training overload, and medical calcium–Vitamin D support.",
      ],
      fiveMarkConclusion: "Healthy performance honours physiological fuel needs rather than unhealthy thinness.",
    },
    {
      id: "pe2-t3-women",
      number: 3,
      title: "Women's Participation, Menarche & Menstrual Dysfunction",
      subtitle: "Sociological barriers, Karnam Malleswari/Mary Kom breakthroughs & Menstrual Myths",
      timeframe: "Unit II · Social & Physiological Aspects",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe2-menarche",
          label: "Menarche (9–16 Yrs) & Menstrual Exercise Truths",
          dateOrPeriod: "Physiological Considerations",
          keywords: ["Menarche (First Period)", "No Ban on Moderate Exercise", "Iron & Fluid Replenishment", "Menstrual Dysfunction"],
          primarySource: "Physiological guidelines for female athletes",
          examSummary:
            "Menarche marks the first menstrual cycle (ages 9–16). Contrary to social taboos, moderate exercise actually reduces cramps and mood swings, while intense endurance athletes must watch irregular cycles (dysmenorrhea, oligomenorrhea) and replenish iron.",
          hinglishHook: "Menarche = First period (9–16 yrs)! Myth broken: Moderate exercise during periods cramps kam karta hai!",
          narrationTag: "Menarche & Exercise",
          hinglishNarration:
            "Girls ki first menstruation yaani Menarche 9 se 16 years ke beech hoti hai! Scientific fact yeh hai ki moderate exercise periods ke cramps kam karti hai — bas intensity aur iron intake balance rakho.",
        },
        {
          id: "hs-pe2-barriers",
          label: "Reasons for Lower Female Participation in Indian Sports",
          dateOrPeriod: "Socio-Cultural Hurdles",
          keywords: ["Lack of Female Coaches", "Safety & Infrastructure", "Social Stereotypes", "Male-Centred Media Coverage"],
          primarySource: "Sociological analysis in CBSE Unit II",
          examSummary:
            "Low female turnout stems from conservative stereotypes, fewer women coaches, inadequate changing/safety facilities, male-skewed media sponsorship, and double domestic burdens—despite trailblazers like Karnam Malleswari (2000), Mary Kom, Saina Nehwal, P.V. Sindhu, and Mirabai Chanu.",
          hinglishHook: "Barriers: Lack of women coaches + Safety + Media bias vs Legends: Karnam Malleswari (2000 Olympic), Sindhu, Mary Kom!",
          narrationTag: "Women in Indian Sports",
          hinglishNarration:
            "2000 Sydney Olympics mein Karnam Malleswari se lekar P.V. Sindhu aur Mary Kom tak Indian women ne history banayi — par lack of female coaches, safety aur social stereotypes abhi bhi barriers hain.",
        },
        {
          id: "hs-pe2-remedy",
          label: "Promoting Gender Equity & Adolescent Motor Milestones",
          dateOrPeriod: "Empowerment & Development",
          keywords: ["Gross vs Fine Motor Skills", "Safe Hostels & Kits", "Khelo India Women Leagues", "Equal Prize & Scholarships"],
          primarySource: "Motor development stages & gender-inclusive sports policy",
          examSummary:
            "Expanding safe sports hostels, women coaching programmes, equal media broadcasting, and gross-to-fine motor development during early childhood unlocks India's female athletic potential nationwide.",
          hinglishHook: "Gross Motor = Large muscles (Running/Jumping); Fine Motor = Small precision (Archery/Catching)!",
          narrationTag: "Motor Equity & Inclusion",
          hinglishNarration:
            "Childhood mein Gross motor skills (running, jumping) aur Fine motor skills (aiming, catching) develop hoti hain — safe spaces aur women coaches badha kar sports mein true equity laayi ja sakti hai.",
        },
      ],
      keyTerms: [
        { term: "Menarche", definition: "Onset of the first menstrual bleeding in adolescent girls, typically between ages 9 and 16." },
        { term: "Karnam Malleswari (2000)", definition: "First Indian woman to win an Olympic medal (Weightlifting bronze, Sydney 2000)." },
      ],
      importantDates: [
        { date: "2000 / 2012–2021", event: "Karnam Malleswari (2000) opens Olympic breakthroughs followed by Mary Kom, Saina, Sindhu & Mirabai Chanu" },
      ],
      primarySources: ["CBSE Unit II Women in Sports & Motor Development"],
      hinglishRecallHook: "Menarche (9–16) + Myths Broken + Barriers (Coaches/Safety) + Gross vs Fine Motor!",
      fiveMarkQuestion: "Identify the major barriers limiting women's participation in Indian sports and explain physiological considerations around menstruation for female athletes.",
      fiveMarkIntro: "Encouraging women's sports participation requires dismantling social prejudice alongside informed sports science.",
      fiveMarkPoints: [
        "Social Stereotypes & Safety: Traditional gender expectations and lack of safe travel, toilets, and changing facilities deter girls.",
        "Lack of Female Coaches & Funding: Shortage of trained women coaches and unequal media/sponsor coverage restrict career continuity.",
        "Menarche & Regular Exercise: Contrary to myths, moderate exercise during menstruation relieves cramps and improves mood.",
        "Managing Menstrual Dysfunction: Heavy training can trigger oligomenorrhea or heavy bleeding, demanding iron-rich diets and cycle tracking.",
        "Policy Push: Female scholarships, safer academies, and role models like Karnam Malleswari and P.V. Sindhu steadily transform culture.",
      ],
      fiveMarkConclusion: "Safe, scientifically guided training empowers female athletes to excel without health trade-offs.",
    },
  ]),

  "pe-4": buildTopicsFromSpecs([
    {
      id: "pe4-t1-games",
      number: 1,
      title: "Paralympics, Deaflympics & Special Olympics Bharat",
      subtitle: "Eunice Kennedy Shriver (1968), Sir Ludwig Guttmann (1948/1960) & Paris 1924",
      timeframe: "Unit IV · Global Adaptive Movements",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe4-special",
          label: "Special Olympics (1968) — Intellectual Disabilities",
          dateOrPeriod: "Eunice Kennedy Shriver",
          keywords: ["Intellectual Disability", "Chicago 1968", "'Let Me Win...'", "Special Olympics Bharat (2001)"],
          primarySource: "Special Olympics Oath & Founding (1968)",
          examSummary:
            "Founded by Eunice Kennedy Shriver in Chicago (1968), Special Olympics serves athletes with intellectual disabilities—guided by the famous oath: 'Let me win. But if I cannot win, let me be brave in the attempt.' Special Olympics Bharat received national recognition in 2001.",
          hinglishHook: "Special Olympics = Intellectual Disability (Eunice Shriver, 1968)! Oath: 'Let me win... be brave in the attempt'!",
          narrationTag: "Special Olympics 1968",
          hinglishNarration:
            "CWSN ke 3 mega events alag-alag yaad rakho: Special Olympics 1968 mein Eunice Kennedy Shriver ne shuru kiya — yeh Intellectual Disabilities waale athletes ke liye hai!",
        },
        {
          id: "hs-pe4-para",
          label: "Paralympics (Rome 1960) & Sir Ludwig Guttmann",
          dateOrPeriod: "Physical & Visual Impairments",
          keywords: ["Stoke Mandeville 1948", "Rome 1960 First Paralympics", "IPC Logo (Three Agitos)", "'Spirit in Motion'"],
          primarySource: "Sir Ludwig Guttmann & IPC Vision ('Spirit in Motion')",
          examSummary:
            "Beginning with Sir Ludwig Guttmann's 1948 Stoke Mandeville spinal-injury games in England, the first official Paralympics ran at Rome 1960! The IPC symbol features three swooshes called 'Agitos' (red, blue, green) and the motto 'Spirit in Motion'.",
          hinglishHook: "Paralympics = Physical/Visual Impairment (Guttmann, Stoke Mandeville 1948 -> Rome 1960) | Logo: 3 Agitos | Motto: 'Spirit in Motion'!",
          narrationTag: "Paralympics & Agitos",
          hinglishNarration:
            "Paralympics Physical aur Visual disabilities ke liye hai — Sir Ludwig Guttmann ke 1948 Stoke Mandeville games se start hokar 1960 Rome mein first Paralympics hue! Logo mein 3 Agitos hain aur motto hai 'Spirit in Motion'.",
        },
        {
          id: "hs-pe4-deaf",
          label: "Deaflympics (Paris 1924) & Visual Start Signals",
          dateOrPeriod: "Hearing Loss >=55 dB",
          keywords: ["Paris 1924 (Oldest!)", "ICSD Governing Body", ">=55 dB Loss Better Ear", "Lights/Flags Replace Whistles"],
          primarySource: "International Committee of Sports for the Deaf (1924)",
          examSummary:
            "Oldest of the three (founded Paris 1924), Deaflympics gathers athletes with >=55 dB hearing loss in their better ear. Hearing aids are banned during competition to ensure fairness, and referees use flashing lights and waving flags instead of starter pistols or whistles.",
          hinglishHook: "Deaflympics = Oldest (Paris 1924)! Eligibility >=55 dB loss; No hearing aids allowed; Flags/Lights instead of whistles!",
          narrationTag: "Deaflympics 1924",
          hinglishNarration:
            "In teeno mein oldest hai Deaflympics (Paris 1924)! Athletes ki better ear mein kam se kam 55 dB loss honi chahiye, aur race start ke liye guns ya whistles ki jagah lights aur flags use hote hain!",
        },
      ],
      keyTerms: [
        { term: "Three Agitos", definition: "Red, blue, and green crescents forming the Paralympic symbol under the motto 'Spirit in Motion'." },
        { term: "Deaflympics Threshold", definition: "Minimum hearing loss of >=55 decibels in the better ear, competing without hearing aids using visual cues." },
      ],
      importantDates: [
        { date: "1924 / 1960 / 1968", event: "Deaflympics (Paris 1924); Paralympics (Rome 1960); Special Olympics (Chicago 1968)" },
      ],
      primarySources: ["CBSE Unit IV CWSN Sports Organisations"],
      hinglishRecallHook: "1924 Deaflympics (>=55 dB) -> 1960 Paralympics (Guttmann/Agitos) -> 1968 Special Olympics (Shriver/Intellectual)!",
      fiveMarkQuestion: "Compare the origin, target athlete groups, and unique competition rules of Paralympics, Deaflympics, and Special Olympics.",
      fiveMarkIntro: "Global adaptive sports organisations empower Children and Adults With Special Needs (CWSN) across distinct disability spectra.",
      fiveMarkPoints: [
        "Deaflympics (Paris 1924): Oldest movement governed by ICSD for athletes with >=55 dB hearing loss; forbids hearing aids and swaps whistles/guns for visual flags and strobe lights.",
        "Paralympics (Rome 1960): Evolved from Sir Ludwig Guttmann's 1948 Stoke Mandeville rehabilitation games for physical, locomotor, and visual impairments.",
        "Paralympic Identity: Represented by three 'Agitos' under the motto 'Spirit in Motion' alongside rigorous functional classification.",
        "Special Olympics (Chicago 1968): Founded by Eunice Kennedy Shriver for athletes with intellectual disabilities, emphasizing participation via ability-grouped 'divisioning'.",
        "Special Olympics Oath: 'Let me win. But if I cannot win, let me be brave in the attempt'—recognized in India through Special Olympics Bharat (2001).",
      ],
      fiveMarkConclusion: "Each body guarantees fair, dignified international competition tailored to specific abilities.",
    },
    {
      id: "pe4-t2-classify",
      number: 2,
      title: "Classification & Divisioning + Inclusion Concept",
      subtitle: "Fair IPC Classification vs Divisioning & Mainstream Inclusive Schools",
      timeframe: "Unit IV · Fair Competition & Inclusion",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe4-class",
          label: "Paralympic Classification vs Special Olympics Divisioning",
          dateOrPeriod: "Fair Play Systems",
          keywords: ["IPC Functional Classification", "Minimising Impairment Impact", "Divisioning (Age, Gender, Ability)", "15% Ability Band"],
          primarySource: "Classification vs Divisioning rules in CBSE Unit IV",
          examSummary:
            "IPC Classification groups Paralympic athletes strictly by how much functional impairment impacts a specific sport (so athletic excellence decides winners). Special Olympics Divisioning matches athletes of equal age, gender, and current performance (within ~15%) so everyone has a fair chance to medal.",
          hinglishHook: "Distinction: Classification (Paralympics) = Impairment impact grouping; Divisioning (Special Olympics) = Age/Gender/Skill matching!",
          narrationTag: "Classification vs Divisioning",
          hinglishNarration:
            "Dono terms confuse mat hona: Paralympics mein 'Classification' impairment ke sports impact par hoti hai, jabki Special Olympics mein 'Divisioning' age, gender aur current ability match karke fair heats banati hai!",
        },
        {
          id: "hs-pe4-inclusion",
          label: "Concept & Implementation of Inclusive Physical Education",
          dateOrPeriod: "Zero-Exclusion Schools",
          keywords: ["CWSN + Neurotypical Peers Together", "Confidence & Empathy", "Modified Rules & Equipment", "NEP 2020 Support"],
          primarySource: "Benefits of inclusive classrooms for all learners",
          examSummary:
            "Inclusion educates children with disabilities directly alongside peers in mainstream gyms rather than segregating them—boosting CWSN self-esteem and social fluency while teaching neurotypical classmates empathy, teamwork, and respect.",
          hinglishHook: "Inclusion = Sab students ek saath khelein! CWSN gains confidence + All students gain empathy!",
          narrationTag: "Inclusive Classrooms",
          hinglishNarration:
            "Inclusion ka matlab hai CWSN ko alag school mein daalne ke bajay regular playground mein sabke saath shamil karna — isse unka confidence aur baaki bachchon ki empathy dono badhti hai!",
        },
        {
          id: "hs-pe4-adapt",
          label: "Adaptive Rules: Seated Volleyball, Sound Balls & Ramps",
          dateOrPeriod: "Practical Adaptations",
          keywords: ["Bells Inside Cricket/Football", "Lowered Nets / Bigger Targets", "Wheelchair Ramps", "Buddy System"],
          primarySource: "Adaptive physical education equipment examples",
          examSummary:
            "Simple adaptations unlock full play: jingling bell-balls for visually impaired cricket/goalball, wider/lower targets, slower soft foam balls, wheelchair-accessible turf, and buddy partners.",
          hinglishHook: "Adaptive Tricks: Sound balls for blind cricket, lower basketball hoops, buddy partners & wide runways!",
          narrationTag: "Adaptive Equipment",
          hinglishNarration:
            "Thoda sa creativity se har game inclusive ho jaata hai: visually impaired players ke liye sound balls, lowered hoops, aur wheelchair ramps!",
        },
      ],
      keyTerms: [
        { term: "Divisioning", definition: "Special Olympics system grouping athletes into fair heats based on age, gender, and pre-competition skill scores." },
        { term: "Inclusion", definition: "Educational philosophy integrating CWSN fully alongside peers via adapted equipment, spaces, and teaching methods." },
      ],
      importantDates: [
        { date: "2016 / 2020", event: "RPwD Act (2016) & NEP 2020 mandate inclusive sports access across Indian schools" },
      ],
      primarySources: ["CBSE Unit IV Classification & Inclusion Notes"],
      hinglishRecallHook: "Paralympic = Classification | Special Olympics = Divisioning | Inclusion = Together with Adaptive Rules!",
      fiveMarkQuestion: "Explain the concept of 'Inclusion' in Physical Education and state how Classification differs from Divisioning.",
      fiveMarkIntro: "Fair adaptive competition and inclusive school playgrounds dismantle barriers separating Children With Special Needs from sports.",
      fiveMarkPoints: [
        "Concept of Inclusion: Integrates CWSN into mainstream physical education sessions alongside peers using modified equipment and supportive environments.",
        "Mutual Benefits: Improves CWSN motor coordination, friendships, and self-esteem while nurturing patience and empathy in all students.",
        "Practical Implementation: Employs trained adaptive educators, ramps, sound-emitting balls, lowered hoops, and buddy pairs.",
        "IPC Classification: Groups Paralympic athletes by functional impairment level relative to sport demands so skill determines victory.",
        "Special Olympics Divisioning: Matches intellectual-disability competitors by age, gender, and ability scores so every heat stays competitive.",
      ],
      fiveMarkConclusion: "Thoughtful inclusion transforms school sports into genuinely welcoming communities.",
    },
    {
      id: "pe4-t3-strategies",
      number: 3,
      title: "Strategies to Make Physical Activities Accessible for CWSN",
      subtitle: "Six CBSE Action Strategies: Medical check, Space, Equipment & Positive Communication",
      timeframe: "Unit IV · Educator Toolkit",
      sceneKey: "pe-nutrition",
      nodes: [
        {
          id: "hs-pe4-med",
          label: "Medical Check-Up & Interest-Based Planning",
          dateOrPeriod: "Strategies 1–2",
          keywords: ["Doctor Clearance First", "Type & Degree of Disability", "Respect Student Interests", "No Forced Drill"],
          primarySource: "First step in designing CWSN physical activity",
          examSummary:
            "First, perform thorough medical screening identifying disability nature, seizure risks, or cardiac cautions. Second, match activities to the child's natural interests and age—never forcing monotonous tasks.",
          hinglishHook: "Step 1 & 2: Medical clearance first -> Phir student ki interest aur capacity ke hisaab se activity chuno!",
          narrationTag: "Assessment & Interest",
          hinglishNarration:
            "CWSN ke liye activities plan karne ke 6 rules hain! Sabse pehle proper Medical Check-up karwao aur phir unke personal interest ke hisaab se enjoyable games select karo.",
        },
        {
          id: "hs-pe4-env",
          label: "Modified Equipment, Safe Environment & Rule Tweaks",
          dateOrPeriod: "Strategies 3–5",
          keywords: ["Light/Bright/Large Balls", "Smooth Non-Slip Floors", "Extra Bounces / Smaller Courts", "Visual Cue Cards"],
          primarySource: "Modifying rules, space, and gear for CWSN",
          examSummary:
            "Modify equipment (larger softer balls, gripping paddles, vivid contrast lines), ensure obstacle-free smooth surfaces with acoustic/light cues, and adapt rules (allowing two bounces, extra turns, or shorter lanes) to ensure early success.",
          hinglishHook: "3 Modifications: Light/bright Equipment + Safe flat Space + Extra bounces / Simple Rules!",
          narrationTag: "Gear, Space & Rules",
          hinglishNarration:
            "Equipment ko light aur colourful banao, smooth non-slippery space rakho, aur rules thode flexible karo jaise extra bounce ya shorter boundary taaki child ko success mile!",
        },
        {
          id: "hs-pe4-comm",
          label: "Clear Simple Instructions & Positive Peer Reinforcement",
          dateOrPeriod: "Strategy 6",
          keywords: ["One Step at a Time", "Live Demonstrations", "Sign/Visual Prompts", "Celebrate Effort"],
          primarySource: "Instructional pedagogy for CWSN coaches",
          examSummary:
            "Give brief, step-by-step instructions paired with clear visual demonstrations rather than complex multi-rule lectures—praising every effort genuinely to sustain joyful lifelong participation.",
          hinglishHook: "Instruction Rule: Simple 1-step commands + Live Demo + Enthusiastic encouragement!",
          narrationTag: "Simple Instructions & Praise",
          hinglishNarration:
            "Complex lectures ki jagah ek baar mein ek simple step demonstrate karo aur har effort ko genuinely praise karo — yeh CWSN ka confidence skyrocket kar deta hai!",
        },
      ],
      keyTerms: [
        { term: "Adaptive Rules", definition: "Simplifying court size, bounce allowances, or scoring without losing the fun essence of the game." },
      ],
      importantDates: [
        { date: "CBSE Code 048", event: "Six core pedagogical strategies tested directly in 5-mark board questions" },
      ],
      primarySources: ["CBSE Unit IV Six Accessibility Strategies"],
      hinglishRecallHook: "6 CWSN Strategies = Medical Check -> Interest -> Equipment -> Space -> Simple Rules -> Visual Demo & Praise!",
      fiveMarkQuestion: "Suggest six practical strategies to make physical activities safe, enjoyable, and accessible for Children With Special Needs (CWSN).",
      fiveMarkIntro: "Inclusive physical education succeeds when teachers proactively tailor safety, gear, and communication to each learner's needs.",
      fiveMarkPoints: [
        "1. Medical Check-Up: Conduct comprehensive medical evaluation beforehand to prevent strain or injury specific to the disability.",
        "2. Interest & Ability Match: Select activities aligned with the child's age, aptitude, and personal enjoyment.",
        "3. Modified Equipment: Provide larger, lighter, brightly coloured, tactile, or sound-emitting balls and ergonomic bats.",
        "4. Safe Specific Environment: Ensure smooth, obstacle-free surfaces, clear boundary markers, ramps, and calm lighting/acoustics.",
        "5. Simplified Rules & Instructions: Break drills into clear one-step demonstrations, allow extra bounces or closer targets, and celebrate small milestones.",
      ],
      fiveMarkConclusion: "Thoughtful adaptations turn sports from an exclusive hurdle into an empowering right.",
    },
  ]),

  "pe-5": buildTopicsFromSpecs([
    {
      id: "pe5-t1-nutrients",
      number: 1,
      title: "Balanced Diet, Macro vs Micronutrients",
      subtitle: "Carbs, Proteins (4 kcal/g) vs Fats (9 kcal/g), Water & Essential Vitamins/Minerals",
      timeframe: "Unit V · Sports Nutrition",
      sceneKey: "pe-nutrition",
      nodes: [
        {
          id: "hs-pe5-macro",
          label: "Macronutrients: Carbs, Proteins (4 kcal/g) & Fats (9 kcal/g)",
          dateOrPeriod: "Energy & Building Blocks",
          keywords: ["Carbohydrates (55–65% Energy)", "Proteins (4 kcal/g Repair)", "Fats (9 kcal/g Concentrated)", "Water (~60–70% Body)"],
          primarySource: "Caloric yields and ratios of macronutrients",
          examSummary:
            "A balanced diet supplies correct proportions of Macronutrients (needed in large amounts): Carbohydrates (primary fast energy: 4 kcal/g), Proteins (amino acids for muscle repair: 4 kcal/g), Fats (concentrated energy/insulation: 9 kcal/g—unsaturated healthier than saturated/trans), and Water.",
          hinglishHook: "Macros Yield: Carbs = 4 kcal/g | Protein = 4 kcal/g | Fats = 9 kcal/g (Double!) + Water!",
          narrationTag: "Macronutrients & Calories",
          hinglishNarration:
            "Balanced diet ke 4 Macronutrients hain: Carbs aur Proteins har gram 4 kcal energy dete hain, jabki Fats sabse concentrated 9 kcal per gram dete hain! Aur Water temperature aur hydration control karta hai.",
        },
        {
          id: "hs-pe5-vit",
          label: "Micronutrients: Fat-Soluble (A,D,E,K) vs Water-Soluble (B, C)",
          dateOrPeriod: "Vitamins & Deficiency",
          keywords: ["ADEK (Fat-Soluble)", "B-Complex & C (Water-Soluble)", "Night Blindness (A) / Rickets (D)", "Scurvy (C) / Beri-Beri (B1)"],
          primarySource: "Vitamin classification and deficiency diseases",
          examSummary:
            "Vitamins divide into Fat-Soluble—A (vision; night blindness), D (bone calcium; rickets), E (cell defence), K (blood clotting)—stored in liver/fat; and Water-Soluble—B-Complex (B1 Beri-Beri, B12 anaemia) and Vitamin C (healing; scurvy)—needing daily intake.",
          hinglishHook: "Fat-Soluble Trick = K-E-D-A (KEDA)! Water-Soluble = B & C (Daily refill needed)!",
          narrationTag: "Vitamins Classification",
          hinglishNarration:
            "Vitamins yaad rakhne ki super trick: 'KEDA' yaani Vitamins K, E, D, A Fat-Soluble hain aur store ho sakte hain, jabki Vitamin B aur C Water-Soluble hain aur roz lena zaroori hai!",
        },
        {
          id: "hs-pe5-min",
          label: "Essential Minerals: Macro (Ca, K, Na) vs Trace (Fe, I, Zn)",
          dateOrPeriod: "Mineral Functions",
          keywords: ["Calcium (Bones/Teeth)", "Iron (Haemoglobin / Anaemia)", "Iodine (Thyroid / Goitre)", "Sodium/Potassium Fluid Balance"],
          primarySource: "Key macro and micro minerals in CBSE Unit V",
          examSummary:
            "Macro-minerals like Calcium (bone strength), Phosphorus, Potassium, and Sodium (nerve impulse & electrolyte hydration) work alongside trace micro-minerals: Iron (haemoglobin oxygen transport—lack causes anaemia), Iodine (thyroxine—lack causes goitre), and Copper.",
          hinglishHook: "Mineral Match: Calcium -> Bones | Iron -> Haemoglobin (Anaemia) | Iodine -> Goitre | Na/K -> Cramps/Fluid!",
          narrationTag: "Key Minerals",
          hinglishNarration:
            "Minerals ke board favourites: Calcium bones ke liye, Iron haemoglobin aur oxygen ke liye (kami se Anaemia), aur Iodine thyroid ke liye (kami se Goitre)!",
        },
      ],
      keyTerms: [
        { term: "Fat- vs Water-Soluble Vitamins", definition: "Vitamins A, D, E, K dissolve in fat and store in body tissue; B-Complex and C dissolve in water and excrete daily." },
        { term: "Macronutrients", definition: "Carbohydrates, proteins, fats, and water required in large quantities for energy, repair, and hydration." },
      ],
      importantDates: [
        { date: "CBSE Unit V", event: "Balanced diet ratios: ~55–65% carbs, ~10–15% protein, ~20–25% healthy fats" },
      ],
      primarySources: ["CBSE Unit V Sports and Nutrition Syllabus"],
      hinglishRecallHook: "Macros (C4-P4-F9-Water) + Vitamins KEDA (Fat) vs B/C (Water) + Minerals (Ca/Fe/I)!",
      fiveMarkQuestion: "Classify Vitamins and Minerals into their sub-groups, listing major functions and deficiency diseases for any four vitamins.",
      fiveMarkIntro: "Micronutrients yield zero calories themselves yet act as vital catalysts for immunity, tissue repair, and athletic energy release.",
      fiveMarkPoints: [
        "Fat-Soluble Vitamins (A, D, E, K): Stored in liver/adipose tissues—Vitamin A preserves vision (lack causes Night Blindness); Vitamin D aids calcium absorption (lack causes Rickets).",
        "Vitamin E & K: Vitamin E protects cell membranes; Vitamin K enables blood clotting (lack causes prolonged bleeding).",
        "Water-Soluble Vitamins (B-Complex & C): Not stored easily and must be consumed daily—Vitamin B1 deficiency causes Beri-Beri, while Vitamin C deficiency causes Scurvy and bleeding gums.",
        "Macro-Minerals: Calcium and Phosphorus strengthen bones/teeth; Sodium and Potassium regulate nerve signals and fluid electrolytes.",
        "Trace Micro-Minerals: Iron produces haemoglobin (deficiency causes anaemia/fatigue), and Iodine synthesizes thyroxine (deficiency causes goitre).",
      ],
      fiveMarkConclusion: "Colourful whole foods supply athletes all essential micronutrients without risky mega-dose pills.",
    },
    {
      id: "pe5-t2-nonnut",
      number: 2,
      title: "Nutritive vs Non-Nutritive Diet Components",
      subtitle: "Fibre/Roughage, Water, Plant Phytochemicals, Colour, Flavour & Additives",
      timeframe: "Unit V · Diet Composition",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe5-fibre",
          label: "Fibre (Roughage) & Water: Zero Calories, Vital Role",
          dateOrPeriod: "Non-Nutritive Pillars",
          keywords: ["Indigestible Plant Cellulose", "30g Daily Fibre Goal", "Prevents Constipation", "Water Regulates Heat"],
          primarySource: "Functions of roughage and hydration",
          examSummary:
            "Non-nutritive components supply ZERO energy/calories yet remain indispensable. Dietary Fibre (roughage from whole grains, skins, veggies) adds bulk, prevents constipation, and lowers cholesterol/heart risk. Water (non-nutritive in caloric terms) lubricates joints and regulates sweat cooling.",
          hinglishHook: "Zero Calorie Stars: Fibre/Roughage (bowel health & satiety) + Water (cooling & nutrient transport)!",
          narrationTag: "Fibre & Water",
          hinglishNarration:
            "Non-nutritive components calories nahi dete par bina inke body nahi chal sakti! Fibre (roughage) constipation rokta hai aur heart disease risk ghatata hai, aur Water sweat cooling karta hai.",
        },
        {
          id: "hs-pe5-phyto",
          label: "Colour, Flavour & Plant Phytochemicals",
          dateOrPeriod: "Bioactive Compounds",
          keywords: ["Natural Pigments (Anthocyanins/Carotene)", "Phytochemicals (Antioxidants)", "Oxalates / Tannins (Caution)", "Spices & Herbs"],
          primarySource: "Beneficial vs anti-nutritional plant compounds",
          examSummary:
            "Natural colour pigments (carrot beta-carotene, berries, greens) and flavouring spices stimulate appetite and digestion. Plant phytochemicals offer cancer-fighting antioxidants, though excess oxalates (spinach/tea) or caffeine/tannins can hinder mineral absorption.",
          hinglishHook: "Natural Colours/Spices -> Appetite + Antioxidants (Phytochemicals); Excess Oxalates/Caffeine caution!",
          narrationTag: "Phytochemicals & Colours",
          hinglishNarration:
            "Fruits aur veggies ke natural colour compounds aur plant phytochemicals powerful antioxidants dete hain jo immunity aur cell protection mein help karte hain!",
        },
        {
          id: "hs-pe5-additives",
          label: "Artificial Preservatives & Dyes vs Natural Foods",
          dateOrPeriod: "Food Safety",
          keywords: ["Synthetic Food Dyes", "Artificial Sweeteners", "Excess Preservatives", "Whole Food Preference"],
          primarySource: "Health risks of synthetic non-nutritive additives",
          examSummary:
            "While natural spices/herbs nourish safely, synthetic food dyes, artificial sweeteners, and heavy chemical preservatives offer zero nutrition and can trigger allergies, hyperactivity, or toxicity if consumed regularly.",
          hinglishHook: "Beware Synthetic Additives! Artificial colours & heavy preservatives allergies aur health risks badhate hain!",
          narrationTag: "Synthetic Additives Risk",
          hinglishNarration:
            "Natural spices ke opposite packaged foods ke synthetic colours aur excessive preservatives avoid karne chahiye kyunki inmein koi nutrition nahi hota aur yeh allergies de sakte hain.",
        },
      ],
      keyTerms: [
        { term: "Non-Nutritive Components", definition: "Dietary constituents contributing zero calories yet vital for digestion, palatability, hydration, or cellular protection (fibre, water, pigments)." },
        { term: "Roughage (Fibre)", definition: "Indigestible plant carbohydrate aiding smooth bowel motility, satiety, and blood sugar stability." },
      ],
      importantDates: [
        { date: "Daily Target", event: "Recommended ~25–35 g dietary fibre and 2.5–4 L fluids for active individuals" },
      ],
      primarySources: ["CBSE Unit V Nutritive vs Non-Nutritive Distinction"],
      hinglishRecallHook: "Non-Nutritive = 0 Calories! Top Examples: Fibre/Roughage + Water + Phytochemicals + Colours/Flavours!",
      fiveMarkQuestion: "Differentiate between Nutritive and Non-Nutritive components of diet, explaining the specific importance of five non-nutritive elements.",
      fiveMarkIntro: "A truly complete diet combines energy-yielding nutrients with essential calorie-free regulators and bio-compounds.",
      fiveMarkPoints: [
        "Core Distinction: Nutritive components supply calories, growth, and repair (Carbs, Proteins, Fats, Vitamins, Minerals); Non-Nutritive supply zero calories.",
        "1. Fibre / Roughage: Undigested plant material adding stool bulk, curing constipation, and stabilizing blood cholesterol and glucose.",
        "2. Water: Transports nutrients, lubricates joints, flushes waste, and regulates body heat during intense exercise.",
        "3. Natural Colour Compounds: Pigments from fruits and vegetables enrich visual appeal and often deliver protective antioxidants.",
        "4. Flavour & Plant Phytochemicals: Spices stimulate digestive juices while phytochemicals combat oxidative cell damage (whereas artificial dyes/excess caffeine should be curbed).",
      ],
      fiveMarkConclusion: "Overlooking fibre and hydration compromises recovery even on high-protein diets.",
    },
    {
      id: "pe5-t3-weight",
      number: 3,
      title: "Healthy Weight (BMI), Dieting Pitfalls & Competition Diet",
      subtitle: "BMI Formula, Food Intolerance vs Allergy, Myths & Pre/During/Post-Event Fuel",
      timeframe: "Unit V · Athlete Weight & Fuels",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe5-bmi",
          label: "BMI Scale & Safe Weight Control Habits",
          dateOrPeriod: "BMI = Weight / Height²",
          keywords: ["Normal BMI (18.5–24.9)", "Overweight (25–29.9)", "Obese (>=30)", "Balanced Deficit + Exercise"],
          primarySource: "WHO Body Mass Index Cutoffs in CBSE Unit V",
          examSummary:
            "Healthy weight minimizes heart and joint strain, measured by BMI = Weight (kg) ÷ Height (m)²: Underweight (<18.5), Normal (18.5–24.9), Overweight (25.0–29.9), Obese (>=30). Sustainable control skips crash fasting in favour of active exercise, high fibre, portion awareness, and avoiding junk calories.",
          hinglishHook: "BMI = Weight(kg) / Height(m)² -> Normal 18.5–24.9 | Overweight 25–29.9 | Obese 30+!",
          narrationTag: "BMI & Healthy Weight",
          hinglishNarration:
            "Healthy Weight check karne ka classic formula hai BMI: Weight in kg divided by Height in metres squared! Normal range 18.5 se 24.9 hai — 25–29.9 Overweight aur 30 se upar Obese!",
        },
        {
          id: "hs-pe5-pitfalls",
          label: "Pitfalls of Crash Dieting, Food Intolerance & Myths",
          dateOrPeriod: "Dietary Misconceptions",
          keywords: ["Muscle Loss & Fatigue", "Intolerance (Digestive Enzyme) vs Allergy (Immune)", "Myth: Carbs/Potatoes Always Fatten", "Myth: Water While Eating Fatten"],
          primarySource: "Common nutrition myths vs scientific facts",
          examSummary:
            "Crash dieting causes muscle wasting, dehydration, and rebound weight gain. Food Intolerance stems from missing digestive enzymes (e.g., lactose intolerance causing bloating), unlike Food Allergy (an immune reaction). Common myths—like starving completely or banning water with meals—harm energy.",
          hinglishHook: "Allergy = Immune reaction (Dangerous); Intolerance = Digestive enzyme lack (Lactose bloating)! Myths like 'Zero carbs' hurt performance!",
          narrationTag: "Dieting Pitfalls & Myths",
          hinglishNarration:
            "Crash dieting se fat ke bajay muscle lose hoti hai aur stamina girta hai! Aur yaad rakhna: Food Allergy immune reaction hai jabki Food Intolerance digestion/enzyme problem hai.",
        },
        {
          id: "hs-pe5-comp",
          label: "Pre-, During- & Post-Competition Athlete Meal Timing",
          dateOrPeriod: "Sports Performance Nutrition",
          keywords: ["Pre-Event: Complex Carbs 3–4h Before", "During: Water/Glucose Electrolytes", "Post: Protein + Carbs Recovery", "Carb Loading"],
          primarySource: "Sports nutrition timing protocol (CBSE Code 048)",
          examSummary:
            "Pre-competition (3–4 hrs prior): complex carbohydrates (pasta, rice, bananas, oats) with low fat/fibre to top glycogen without stomach distress. During event: frequent sips of water/electrolytes (>60 min adds glucose). Post-competition: glycogen-reloading carbs + protein within 1 hour for muscle recovery.",
          hinglishHook: "Match Meal Timing: Pre (3-4 hrs: Complex Carbs) -> During (Hydration/Electrolytes) -> Post (Carbs + Protein repair)!",
          narrationTag: "Pre/During/Post Fuel",
          hinglishNarration:
            "Athlete ka game meal plan dekho: Match se 3–4 ghante pehle high-carb low-fat meal (oats/rice/banana), match ke dauran water & electrolytes, aur match ke baad recovery ke liye Carbs + Protein!",
        },
      ],
      keyTerms: [
        { term: "Body Mass Index (BMI)", definition: "Weight (kg) divided by Height (m)²; normal range sits between 18.5 and 24.9." },
        { term: "Food Intolerance vs Allergy", definition: "Intolerance = digestive inability to break down a food (e.g., lactose); Allergy = immune-system antibody reaction." },
      ],
      importantDates: [
        { date: "3–4 Hrs Prior", event: "Optimal window for an athlete's pre-competition complex carbohydrate meal" },
      ],
      primarySources: ["CBSE Unit V Weight Control & Competition Nutrition"],
      hinglishRecallHook: "BMI (18.5–24.9) | Allergy (Immune) vs Intolerance (Enzyme) | Competition = Carbs Before, Fluids During, Carbs+Protein After!",
      fiveMarkQuestion: "Explain the pitfalls of crash dieting, distinguish Food Intolerance from Food Allergy, and outline an athlete's Pre-, During-, and Post-competition diet plan.",
      fiveMarkIntro: "Intelligent weight management and competition timing protect both long-term health and peak athletic output.",
      fiveMarkPoints: [
        "Pitfalls of Dieting: Extreme calorie cuts erode lean muscle, trigger fatigue, slow metabolism, cause micronutrient deficits, and invite rebound weight gain.",
        "Intolerance vs Allergy: Food Intolerance results from missing digestive enzymes causing bloating/cramps, whereas Food Allergy triggers acute immune reactions (hives, swelling).",
        "Pre-Competition Diet (3–4 hrs prior): Emphasizes easily digested complex carbs (rice, oats, fruit) with minimal fat/spicy fibre for glycogen readiness.",
        "During Competition: Prioritizes steady hydration and small electrolyte/glucose sips in prolonged endurance events.",
        "Post-Competition Recovery: Combines carbohydrates and lean protein promptly to restore depleted glycogen and repair muscle micro-tears.",
      ],
      fiveMarkConclusion: "Scientific fuelling outperforms trendy fads in every sport.",
    },
  ]),

  "pe-6": buildTopicsFromSpecs([
    {
      id: "pe6-t1-khelo",
      number: 1,
      title: "SAI Khelo India Fitness Test (Age 5–8 & 9–18 Yrs)",
      subtitle: "Flamingo Balance, Plate Tapping, 50m Dash, 600m Run, Sit & Reach & Curl-Ups",
      timeframe: "Unit VI · School Fitness Battery",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe6-5to8",
          label: "Age 5–8 Years (Classes 1–3): Flamingo, Plate Tapping & BMI",
          dateOrPeriod: "Primary Age Group",
          keywords: ["BMI (Body Composition)", "Flamingo Balance Test (60s)", "Plate Tapping Test (25 Cycles)", "Static Balance & Limb Speed"],
          primarySource: "SAI Khelo India Battery for Classes 1–3",
          examSummary:
            "For ages 5–8 (Classes 1–3), SAI Khelo India measures three fundamentals: (1) Body Mass Index (BMI), (2) Flamingo Balance Test (standing barefoot on one leg atop a beam for 60 seconds; counting falls—disqualified if >15 falls in first 30s), and (3) Plate Tapping Test (alternating 25 full taps between two yellow discs to test upper-limb speed/coordination).",
          hinglishHook: "Classes 1–3 (5–8 yrs) = 3 Tests: BMI + Flamingo Balance (60s, beam) + Plate Tapping (25 taps hand speed)!",
          narrationTag: "Khelo India (Ages 5–8)",
          hinglishNarration:
            "Unit 6 Test & Measurement super scoring hai! Classes 1–3 (ages 5–8) ke liye teen tests hain: BMI, ek pair par 60 seconds ka Flamingo Balance Test, aur upper-limb speed ke liye 25-cycle Plate Tapping Test!",
        },
        {
          id: "hs-pe6-9to18a",
          label: "Age 9–18 Years Speed, Endurance & Strength",
          dateOrPeriod: "Classes 4–12 · Track & Core",
          keywords: ["50m Standing Start (Speed)", "600m Run/Walk (Endurance)", "Partial Curl-Ups (Abdominal 30s)", "Push-Ups (Boys) / Modified (Girls)"],
          primarySource: "SAI Khelo India Battery for Classes 4–12",
          examSummary:
            "Ages 9–18 add BMI plus: 50m Standing Start (pure sprinting speed/acceleration), 600m Run/Walk (cardiovascular endurance in shortest time), Partial Curl-Up (abdominal strength & endurance in 30 seconds), and Push-Ups (Boys) / Modified Knee Push-Ups (Girls) for upper-body strength.",
          hinglishHook: "9–18 yrs = 50m (Speed) | 600m (Cardio Endurance) | Partial Curl-Up 30s (Abs) | Push-Ups / Modified (Upper Body)!",
          narrationTag: "Khelo India (Ages 9–18)",
          hinglishNarration:
            "Classes 4–12 (ages 9–18) mein tests hain: Speed ke liye 50m Standing Start, Endurance ke liye 600m Run/Walk, Abs ke liye 30s Partial Curl-Ups, aur Upper Body ke liye Push-Ups / Modified Push-Ups!",
        },
        {
          id: "hs-pe6-sitreach",
          label: "Sit and Reach Test (Flexibility — 23 cm Zero Box)",
          dateOrPeriod: "Lower Back & Hamstrings",
          keywords: ["Flexibility Test", "Wells & Dillon (1952)", "Box Mark at 23 cm / Feet", "Zero Bounce Hold 2s"],
          primarySource: "Sit and Reach administration rules",
          examSummary:
            "Sit and Reach measures lower-back and hamstring flexibility: sitting barefoot with heels pressed flat against the box edge (usually 23 cm mark at toes), knees straight, sliding hands smoothly forward along the ruler without jerking/bouncing and holding 1–2 seconds.",
          hinglishHook: "Sit & Reach = Hamstring & Lower Back Flexibility! Knees straight, no jerking, hold 2 seconds!",
          narrationTag: "Sit & Reach Flexibility",
          hinglishNarration:
            "Sit and Reach box se Lower Back aur Hamstring flexibility measure hoti hai — knees bilkul straight rakhkar bina bounce kiye hands aage slide karke 2 seconds hold karte hain!",
        },
      ],
      keyTerms: [
        { term: "Flamingo Balance & Plate Tapping", definition: "Khelo India primary tests (ages 5–8) assessing static single-leg equilibrium (60s) and rapid hand coordination (25 cycles)." },
        { term: "Partial Curl-Up vs Push-Ups", definition: "30-second rhythmic abdominal test and upper-body muscular endurance test (standard for boys, knee-modified for girls)." },
      ],
      importantDates: [
        { date: "2019–Present", event: "SAI Khelo India Fitness Assessment deployed across CBSE schools nationwide" },
      ],
      primarySources: ["CBSE Unit VI SAI Khelo India Fitness Protocol"],
      hinglishRecallHook: "5-8 Yrs (BMI, Flamingo, Plate Tap) | 9-18 Yrs (50m, 600m, Sit&Reach, Curl-Up, Push-Up)!",
      fiveMarkQuestion: "List the SAI Khelo India Fitness Test batteries for both 5–8 years and 9–18 years age groups, detailing the procedure of any two tests.",
      fiveMarkIntro: "The SAI Khelo India Fitness Battery standardized school-wide assessment of physical fitness across two developmental brackets.",
      fiveMarkPoints: [
        "Age 5–8 Years (Classes 1–3): Includes Body Mass Index (BMI), Flamingo Balance Test (static balance), and Plate Tapping Test (coordination).",
        "Age 9–18 Years (Classes 4–12): Includes BMI, 50m Standing Start (speed), 600m Run/Walk (endurance), Sit & Reach (flexibility), Partial Curl-Up (core), and Push-Ups / Modified Push-Ups.",
        "Flamingo Balance Procedure: Stand barefoot on one leg on a 5cm beam holding free ankle; record total falls within 60 seconds (stop if >15 falls in first 30s).",
        "Sit and Reach Procedure: Sit barefoot legs straight against box; slide overlapped hands steadily forward without bouncing and hold 2 seconds to measure hamstring/back flexibility.",
        "Administrative Value: Enables teachers to track baseline health and identify budding athletic talent nationwide.",
      ],
      fiveMarkConclusion: "Standardized fitness testing promotes early wellness tracking across Indian schools.",
    },
    {
      id: "pe6-t2-cardio",
      number: 2,
      title: "Harvard Step Test, BMR & Cardio-Respiratory Tests",
      subtitle: "Brouha's 20-inch Bench (5 min) Fitness Index & Mifflin–St Jeor BMR Formula",
      timeframe: "Unit VI · Physiological Metrics",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe6-harvard",
          label: "Harvard Step Test (Brouha, 1943) & Fitness Index Formula",
          dateOrPeriod: "Cardiovascular Endurance",
          keywords: ["Lucien Brouha (1943)", "20-inch (50.8 cm) Bench", "30 Steps/Min for 5 Min", "Pulse at 1–1.5, 2–2.5, 3–3.5 Min"],
          primarySource: "Long & Short Form Fitness Index Equations",
          examSummary:
            "Developed by Lucien Brouha (1943), subjects step up/down onto a 20-inch bench (16–18 in for women/youth) at 30 steps/min for 5 minutes (300s). Recovery heart rate is counted thrice (1–1.5, 2–2.5, 3–3.5 min) for Long Form: Fitness Index = (Duration in sec × 100) ÷ [2 × (Pulse1 + Pulse2 + Pulse3)].",
          hinglishHook: "Harvard Step Test (1943 Brouha) Formula: (Duration in sec × 100) / [2 × (P1 + P2 + P3)]! Bench = 20 in, 30 steps/min!",
          narrationTag: "Harvard Step Test Formula",
          hinglishNarration:
            "Board exam ka guaranteed numerical! Lucien Brouha (1943) ke Harvard Step Test mein 20-inch bench par 30 steps/min ke rate se 5 minutes (300s) step karte hain, aur Long Fitness Index = (Duration × 100) / [2 × Sum of 3 recovery pulses]!",
        },
        {
          id: "hs-pe6-bmr",
          label: "Basal Metabolic Rate (BMR) — Mifflin–St Jeor Equations",
          dateOrPeriod: "Resting Energy Burn",
          keywords: ["Resting Calorie Need", "Mifflin–St Jeor Formula", "Men (+5) vs Women (-161)", "Weight/Height/Age"],
          primarySource: "CBSE BMR calculation equations",
          examSummary:
            "BMR is the energy expended at complete physical and mental rest for vital functions (breathing, heartbeat, brain). Using Mifflin–St Jeor: Men = (10 × wt in kg) + (6.25 × ht in cm) − (5 × age) + 5; Women = (10 × wt) + (6.25 × ht) − (5 × age) − 161.",
          hinglishHook: "BMR Mifflin-St Jeor Trick: 10×W + 6.25×H − 5×Age -> Men (+5), Women (-161)!",
          narrationTag: "BMR Calculation",
          hinglishNarration:
            "Basal Metabolic Rate (BMR) rest par body ke vital organs ki calorie need hai! Mifflin-St Jeor formula rat lo: 10 × Weight(kg) + 6.25 × Height(cm) minus 5 × Age, aur Men mein +5, Women mein minus 161!",
        },
        {
          id: "hs-pe6-eval",
          label: "Harvard Short Form & Score Interpretation",
          dateOrPeriod: "Normative Grading",
          keywords: ["Short Form: (Duration × 100)/(5.5 × P1)", ">90 Excellent", "55–64 Low Average", "<55 Poor"],
          primarySource: "Fitness Index normative score categories",
          examSummary:
            "For fast mass testing, Short Form uses only the 1–1.5 min pulse: (Duration × 100) ÷ (5.5 × Pulse1). Long-form scores above 90 rate Excellent, 80–89 Good, 65–79 High Average, 55–64 Low Average, and under 55 Poor.",
          hinglishHook: "Short Form denominator = 5.5 × P1! Score > 90 Excellent; < 55 Poor!",
          narrationTag: "Fitness Index Norms",
          hinglishNarration:
            "Short Form mein sirf pehle recovery pulse se kaam chal jaata hai: Duration × 100 divided by 5.5 × P1! Aur Long Form score >90 matlab Excellent cardiovascular fitness!",
        },
      ],
      keyTerms: [
        { term: "Harvard Step Fitness Index", definition: "Long Form = (100 × Test Duration in sec) ÷ (2 × sum of pulses at 1–1.5, 2–2.5, and 3–3.5 min post-exercise)." },
        { term: "BMR (Mifflin–St Jeor)", definition: "Minimum daily caloric expenditure at rest: 10×Wt + 6.25×Ht − 5×Age (+5 Men / −161 Women)." },
      ],
      importantDates: [
        { date: "1943 CE", event: "Lucien Brouha introduces the Harvard Step Test for aerobic recovery" },
      ],
      primarySources: ["CBSE Unit VI Physiological Fitness Formulas"],
      hinglishRecallHook: "Harvard = (D×100)/[2×(P1+P2+P3)] | Short = 5.5×P1 | BMR = 10W + 6.25H − 5A (+5 / −161)!",
      fiveMarkQuestion: "Describe the procedure and computation formula (Long and Short Forms) of the Harvard Step Test, and state the Mifflin–St Jeor BMR formula.",
      fiveMarkIntro: "Quantifying aerobic recovery and resting metabolic rate enables objective conditioning and diet planning.",
      fiveMarkPoints: [
        "Harvard Equipment & Pace: A 20-inch (50.8 cm) bench (16–18 in for women) stepped onto at 30 complete up-and-down cycles per minute.",
        "Execution & Recovery Pulses: Test continues for 5 minutes (300 s) or exhaustion; heartbeats are counted between 1–1.5, 2–2.5, and 3–3.5 minutes after stopping.",
        "Long Form Formula: Fitness Index = (Duration in sec × 100) ÷ [2 × (Pulse 1 + Pulse 2 + Pulse 3)] (>90 = Excellent).",
        "Short Form Formula: Fitness Index = (Duration in sec × 100) ÷ (5.5 × Pulse 1).",
        "Mifflin–St Jeor BMR Formula: BMR = (10 × Weight in kg) + (6.25 × Height in cm) − (5 × Age) + 5 (Men) or − 161 (Women).",
      ],
      fiveMarkConclusion: "Together these equations quantify both endurance capacity and baseline calorie expenditure.",
    },
    {
      id: "pe6-t3-rikli",
      number: 3,
      title: "Rikli & Jones Senior Citizen Fitness Test (6 Items)",
      subtitle: "Chair Stand, Arm Curl, Chair Sit & Reach, Back Scratch, 8-Foot Up & Go & 6-Min Walk",
      timeframe: "Unit VI · Senior Functional Mobility",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe6-rj1",
          label: "Strength: Chair Stand (30s) & Arm Curl (30s)",
          dateOrPeriod: "2001 Fullerton Test",
          keywords: ["Chair Stand (44cm Chair, Lower Body)", "Arm Curl (5 lb Women / 8 lb Men)", "30 Seconds Each", "Independent Living"],
          primarySource: "Rikli & Jones (2001) Senior Citizen Battery Items 1 & 2",
          examSummary:
            "Designed by Roberta Rikli and Jessie Jones (2001) for seniors aged 60–94: (1) Chair Stand Test counts full stands in 30 seconds from a 44-cm chair with arms crossed (lower-body strength for stairs/buses); (2) Arm Curl Test counts bicep curls in 30s using a 5-lb (women) / 8-lb (men) dumbbell.",
          hinglishHook: "Rikli-Jones Strength (30s): Chair Stand (Legs, 44cm chair) + Arm Curl (5 lb Women / 8 lb Men)!",
          narrationTag: "Chair Stand & Arm Curl",
          hinglishNarration:
            "60+ senior citizens ke liye Rikli & Jones (2001) ke 6 tests board exam mein pakke pooche jaate hain! Pehle do strength tests hain: 30s Chair Stand (lower body) aur 30s Arm Curl (5 lb women / 8 lb men)!",
        },
        {
          id: "hs-pe6-rj2",
          label: "Flexibility: Chair Sit & Reach + Back Scratch",
          dateOrPeriod: "Lower vs Upper Mobility",
          keywords: ["Chair Sit & Reach (Hamstrings)", "Back Scratch Test (Shoulders)", "Distance in cm/Inches", "Overlap (+), Gap (−)"],
          primarySource: "Rikli & Jones Flexibility Protocol (Items 3 & 4)",
          examSummary:
            "(3) Chair Sit & Reach tests lower-body flexibility by sitting on chair front edge with one leg extended and measuring fingertip-to-toe distance (overlap = +, gap = −). (4) Back Scratch measures upper shoulder mobility by reaching one hand over shoulder and one up the middle back (overlap +, gap −).",
          hinglishHook: "Flexibility Pair: Chair Sit & Reach (Hamstrings) + Back Scratch (Shoulders) -> Overlap = Plus (+), Gap = Minus (−)!",
          narrationTag: "Senior Flexibility Tests",
          hinglishNarration:
            "Flexibility ke liye do tests: Chair Sit & Reach (chair par baith kar ek leg extend, lower body ke liye) aur Back Scratch Test (peeche haath milana, shoulders ke liye — overlap positive aur gap negative)!",
        },
        {
          id: "hs-pe6-rj3",
          label: "Agility & Aerobic: 8-Foot Up & Go + 6-Minute Walk / 2-Min Step",
          dateOrPeriod: "Mobility & Stamina",
          keywords: ["8-Foot Up & Go (Agility/Balance)", "6-Minute Walk (50-Yd Course)", "2-Minute Step Test Alternative", "Fall Prevention"],
          primarySource: "Rikli & Jones Agility & Endurance Tests (Items 5 & 6)",
          examSummary:
            "(5) Eight-Foot Up & Go times rising from a chair, walking around a cone 8 feet away, and sitting back (speed, agility, dynamic balance to cross streets safely). (6) Six-Minute Walk measures total distance walked along a 50-yard rectangle (or 2-Minute Step Test indoors) for aerobic endurance.",
          hinglishHook: "Mobility Trio Close: 8-Foot Up & Go = Agility & Balance (fast time) | 6-Min Walk (or 2-Min Step) = Aerobic Endurance!",
          narrationTag: "8-Foot Up & 6-Min Walk",
          hinglishNarration:
            "Last do tests: Agility aur dynamic balance ke liye 8-Foot Up & Go (chair se uthkar 8 ft cone ghoom kar baithna), aur stamina ke liye 6-Minute Walk Test (ya indoor 2-Minute Step Test)!",
        },
      ],
      keyTerms: [
        { term: "Rikli & Jones Test (2001)", definition: "Six functional fitness items assessing strength, flexibility, agility, and aerobic endurance in seniors (60–94 years)." },
        { term: "8-Foot Up and Go", definition: "Timed senior agility/balance test requiring rising, rounding a cone 8 feet away, and returning to seat." },
      ],
      importantDates: [
        { date: "2001 CE", event: "Roberta Rikli & Jessie Jones publish the Senior Citizen Fitness Test" },
      ],
      primarySources: ["CBSE Unit VI Rikli & Jones Six-Test Matrix"],
      hinglishRecallHook: "Rikli 6 Items: Chair Stand (30s) | Arm Curl (5/8 lb) | Chair Sit-Reach | Back Scratch | 8-Ft Up & Go | 6-Min Walk!",
      fiveMarkQuestion: "Name all six items of the Rikli & Jones Senior Citizen Fitness Test and explain the purpose and procedure of any three.",
      fiveMarkIntro: "Developed in 2001, the Rikli & Jones battery evaluates functional physical capabilities crucial for independent senior living.",
      fiveMarkPoints: [
        "All Six Tests: (1) Chair Stand, (2) Arm Curl, (3) Chair Sit & Reach, (4) Back Scratch, (5) 8-Foot Up & Go, and (6) 6-Minute Walk (or 2-Minute Step).",
        "Arm Curl (Upper-Body Strength): Seated on chair, count bicep curls completed in 30 seconds using a 5-lb weight (women) or 8-lb weight (men).",
        "Back Scratch (Shoulder Flexibility): Reach dominant hand over shoulder and opposite hand up middle back; record overlap (+) or gap (−).",
        "8-Foot Up & Go (Agility/Balance): Time standing from chair, rounding a cone 8 feet away, and reseating safely (best of two trials).",
        "6-Minute Walk (Aerobic Endurance): Measure maximum yards/metres walked smoothly around a 50-yard rectangular loop in six minutes.",
      ],
      fiveMarkConclusion: "Regular screening preserves senior mobility, prevents falls, and extends healthy autonomy.",
    },
  ]),

  "pe-7": buildTopicsFromSpecs([
    {
      id: "pe7-t1-physio",
      number: 1,
      title: "Physiological Factors of Fitness & Ageing Effects",
      subtitle: "Muscle fibres (Fast vs Slow), VO2 Max, Stroke Volume & Effects of Regular Exercise",
      timeframe: "Unit VII · Exercise Physiology",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe7-fibres",
          label: "Fast-Twitch (White) vs Slow-Twitch (Red) Muscle Fibres",
          dateOrPeriod: "Strength & Speed vs Endurance",
          keywords: ["White Fibres (Fast-Twitch Anaerobic)", "Red Fibres (Slow-Twitch Aerobic)", "VO2 Max & Lactic Acid", "Hypertrophy"],
          primarySource: "Physiological determinants of Strength, Speed, Endurance & Flexibility",
          examSummary:
            "Fast-twitch (white) muscle fibres contract explosively for sprints/jumps (Speed & Strength), whereas Slow-twitch (red, myoglobin/capillary-rich) fibres sustain aerobic marathons (Endurance alongside high VO2 max and cardiac output).",
          hinglishHook: "Muscle Fibres: White = Fast-Twitch (Sprinters/Strength); Red = Slow-Twitch (Marathon Endurance + VO2 Max)!",
          narrationTag: "Muscle Fibre Types",
          hinglishNarration:
            "Strength aur Speed mainly Fast-Twitch (White) muscle fibres par depend karte hain, jabki Marathon jaisi Endurance Slow-Twitch (Red) fibres, Cardiac Output aur high VO2 max par!",
        },
        {
          id: "hs-pe7-effects",
          label: "Long-Term Effects of Exercise on Cardio-Respiratory & Muscular Systems",
          dateOrPeriod: "Training Adaptations",
          keywords: ["Athletic Heart (Hypertrophy)", "Lower Resting Heart Rate", "Higher Tidal Volume & Vital Capacity", "Capillarisation"],
          primarySource: "Adaptive benefits of chronic endurance and resistance exercise",
          examSummary:
            "Regular training enlarges cardiac chambers and wall thickness (higher Stroke Volume & lower resting HR), builds denser muscle capillaries, boosts lung Vital Capacity and Tidal Volume, causes muscular hypertrophy, and delays fatigue by buffering lactic acid.",
          hinglishHook: "Exercise Effects = Stroke Volume UP, Resting Heart Rate DOWN, Vital Capacity UP, Muscular Hypertrophy!",
          narrationTag: "Systemic Adaptations",
          hinglishNarration:
            "Regular exercise se heart ka Stroke Volume badhta hai aur resting heart rate kam hota hai! Saath hi lungs ki Vital Capacity badhti hai aur muscles mein Hypertrophy aur new capillaries banti hain.",
        },
        {
          id: "hs-pe7-ageing",
          label: "Physiological Changes Due to Ageing (Slowed by Activity)",
          dateOrPeriod: "Healthy Longevity",
          keywords: ["Sarcopenia (Muscle Loss)", "Lower Bone Density", "Reduced VO2 Max & Elasticity", "Sensory/Balance Decline"],
          primarySource: "Ageing curve and exercise mitigation",
          examSummary:
            "Ageing gradually lowers lean muscle mass/strength, bone calcium density, joint collagen flexibility, lung elasticity, cardiac output, and reaction speed—all markedly slowed by consistent aerobic and strength exercise.",
          hinglishHook: "Ageing drops Muscle, Bone Density, VO2 Max & Elasticity — Exercise sabko drastically slow karta hai!",
          narrationTag: "Ageing & Exercise",
          hinglishNarration:
            "Age badhne ke saath muscle strength, bone mineral density aur VO2 max ghat-te hain — par regular walking, stretching aur resistance training ageing effects ko kaafi slow kar sakti hai!",
        },
      ],
      keyTerms: [
        { term: "Stroke Volume & Cardiac Output", definition: "Blood pumped per beat (Stroke Volume) and per minute (SV × HR); both rise markedly with endurance training." },
        { term: "Fast- vs Slow-Twitch Fibres", definition: "White glycolytic fibres built for explosive speed vs Red oxidative fibres built for prolonged endurance." },
      ],
      importantDates: [
        { date: "CBSE Unit VII", event: "Covers 4 fitness factors, cardio/muscular adaptations & ageing effects" },
      ],
      primarySources: ["CBSE Unit VII Physiology of Exercise"],
      hinglishRecallHook: "White (Speed) vs Red (Endurance) | Training = SV UP, Rest HR DOWN, Vital Cap UP!",
      fiveMarkQuestion: "Explain the physiological factors determining Endurance and Speed, and describe four long-term effects of exercise on the cardiorespiratory system.",
      fiveMarkIntro: "Athletic capacity is rooted in cellular muscle composition, oxygen uptake, and adaptive cardiovascular conditioning.",
      fiveMarkPoints: [
        "Factors for Speed & Endurance: Speed relies on fast-twitch (white) fibres, explosive ATP-PC stores, and nervous mobility; Endurance relies on slow-twitch (red) fibres, aerobic capacity (VO2 max), and lactic acid tolerance.",
        "1. Cardiac Hypertrophy & Higher Stroke Volume: The left ventricle enlarges, pumping more blood per beat.",
        "2. Decreased Resting Heart Rate (Bradycardia): Trained athletes' hearts beat fewer times at rest (45–55 bpm) yet supply full circulation.",
        "3. Increased Tidal Volume & Vital Capacity: Strengthened diaphragm and intercostal muscles allow deeper oxygen intake.",
        "4. Capillarisation & Faster Recovery: Dense capillary networks accelerate oxygen delivery and lactic acid clearance.",
      ],
      fiveMarkConclusion: "Consistent exercise transforms cardiovascular efficiency and delays age-related decline.",
    },
    {
      id: "pe7-t2-soft",
      number: 2,
      title: "Soft Tissue Injuries & PRICE First-Aid Protocol",
      subtitle: "Contusion, Strain vs Sprain, Abrasion, Laceration, Incision & PRICE",
      timeframe: "Unit VII · Soft-Tissue Trauma",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe7-sprain",
          label: "Sprain (Ligament) vs Strain (Muscle/Tendon) & Contusion",
          dateOrPeriod: "Deep Soft-Tissue Tears",
          keywords: ["Sprain = LIGAMENT (Bone-to-Bone)", "Strain = MUSCLE/TENDON", "Contusion = Direct Blow Bruise", "Swelling & Pain"],
          primarySource: "Classification of internal soft-tissue sports injuries",
          examSummary:
            "Exam favourites: a SPRAIN tears or stretches a LIGAMENT joining bone to bone (ankle twist); a STRAIN tears a MUSCLE or TENDON (hamstring pull); a CONTUSION is a closed muscle bruise from direct blunt impact (cricket ball/hockey stick) turning black-blue.",
          hinglishHook: "Trick: sTrain = Tendon/Muscle | sPrain = Ligament (Bone-to-Bone)! Contusion = Blunt Bruise!",
          narrationTag: "Sprain, Strain & Contusion",
          hinglishNarration:
            "Board MCQ ki evergreen trick rat lo: sTrain mein 'T' aata hai yaani Tendon ya Muscle injury! Aur sPrain mein Ligament (bone-to-bone) twist hota hai; Contusion blunt hit se internal bruise hai!",
        },
        {
          id: "hs-pe7-skin",
          label: "Skin Surface Injuries: Abrasion, Laceration & Incision",
          dateOrPeriod: "Surface Wounds",
          keywords: ["Abrasion (Scraped Top Skin)", "Laceration (Jagged Tear)", "Incision (Clean Sharp Cut)", "Antiseptic Dressing"],
          primarySource: "Surface wound differentiation in CBSE Unit VII",
          examSummary:
            "Abrasion scrapes off superficial skin frictionally (sliding on rough turf/mat). Laceration is a ragged, irregular deep tissue tear from blunt force (hockey/cleat clash). Incision is a straight clean cut caused by a sharp blade/spike.",
          hinglishHook: "Skin Wounds: Abrasion = Turf Friction Scrape | Laceration = Jagged Irregular Tear | Incision = Clean Sharp Cut!",
          narrationTag: "Abrasion, Laceration & Incision",
          hinglishNarration:
            "Skin injuries ke 3 names clean rakho: rough ground par chhilna Abrasion hai, blunt tear se jagged wound Laceration hai, aur sharp edge se clean cut Incision hai!",
        },
        {
          id: "hs-pe7-price",
          label: "PRICE Immediate Treatment Protocol",
          dateOrPeriod: "First 24–48 Hours",
          keywords: ["P – Protection", "R – Rest", "I – Ice (15–20 min)", "C – Compression, E – Elevation"],
          primarySource: "Standard acute soft-tissue management (PRICE)",
          examSummary:
            "Immediate soft-tissue care follows PRICE: Protection (splint/pad from further hit), Rest (halt movement), Ice (wrapped ice 15–20 min every 2 hrs to stop swelling), Compression (elastic bandage), and Elevation (raise limb above heart level).",
          hinglishHook: "PRICE First-Aid = Protection + Rest + Ice (No direct skin) + Compression + Elevation above heart!",
          narrationTag: "PRICE First-Aid",
          hinglishNarration:
            "Sprain, Strain ya Contusion par turant P-R-I-C-E lagao: Protection, Rest, Ice (swelling rokne ke liye), Compression bandage, aur Elevation heart level se upar!",
        },
      ],
      keyTerms: [
        { term: "Sprain vs Strain", definition: "Sprain = stretched/torn ligament (joint stability); Strain = overstretched/torn muscle or tendon." },
        { term: "PRICE Protocol", definition: "Protection, Rest, Ice, Compression, Elevation—standard 48-hour first aid for acute soft-tissue injuries." },
      ],
      importantDates: [
        { date: "First 48 Hrs", event: "Critical PRICE window before rehabilitation and heat therapy begin" },
      ],
      primarySources: ["CBSE Unit VII Soft Tissue Injuries & PRICE"],
      hinglishRecallHook: "sTrain (Tendon/Muscle) vs sPrain (Ligament) | Abrasion/Laceration/Incision | P-R-I-C-E!",
      fiveMarkQuestion: "Differentiate between Sprain, Strain, and Contusion, and explain the steps of the PRICE procedure for managing soft-tissue injuries.",
      fiveMarkIntro: "Rapid recognition and correct acute care of soft-tissue injuries drastically shorten athletic recovery time.",
      fiveMarkPoints: [
        "Sprain: Stretching or tearing of a ligament connecting bone to bone around joints (most commonly ankle, wrist, or knee).",
        "Strain: Overstretching or tearing of muscle fibres or the tendon anchoring muscle to bone (e.g., hamstring pull during sprinting).",
        "Contusion: Closed internal bruising of muscle capillaries caused by direct blunt impact without breaking outer skin.",
        "Protection & Rest (P & R): Halt play immediately and shield the injured part against further movement or impact.",
        "Ice, Compression & Elevation (I, C, E): Apply wrapped ice for 15–20 minutes intermittently, wrap an elastic bandage gently, and raise the limb above heart level to curb swelling.",
      ],
      fiveMarkConclusion: "Timely PRICE care limits internal bleeding and speeds safe return to training.",
    },
    {
      id: "pe7-t3-bones",
      number: 3,
      title: "Bone Fractures & Joint Dislocations",
      subtitle: "Greenstick, Comminuted, Transverse, Oblique, Impacted & Joint Dislocations",
      timeframe: "Unit VII · Skeletal Trauma",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe7-frac1",
          label: "Greenstick (Children), Comminuted & Stress Fractures",
          dateOrPeriod: "Bone Breaks Part 1",
          keywords: ["Greenstick (Children Bend/Crack)", "Comminuted (3+ Shattered Pieces)", "Stress Fracture (Overuse Hairline)"],
          primarySource: "Six CBSE fracture types (Part 1)",
          examSummary:
            "Greenstick fractures occur in young children whose soft, flexible bones bend and crack partially like a green twig. Comminuted fractures shatter bone into 3 or more fragments (high-impact crashes). Stress fractures are tiny hairline overuse cracks in marathoners' shin/foot bones.",
          hinglishHook: "Fractures Part 1: Greenstick = Child soft bone bend | Comminuted = 3+ shattered pieces | Stress = Hairline overuse!",
          narrationTag: "Greenstick & Comminuted",
          hinglishNarration:
            "Bones ki 6 fractures super important hain! Young bachchon ki soft bones tootne ke bajay bend ho kar crack hoti hain — use Greenstick Fracture kehte hain! Aur jab bone 3+ pieces mein toote toh Comminuted!",
        },
        {
          id: "hs-pe7-frac2",
          label: "Transverse, Oblique & Impacted Fractures",
          dateOrPeriod: "Bone Breaks Part 2",
          keywords: ["Transverse (Straight 90°)", "Oblique (Slanted Angle)", "Impacted (Bone Driven Into Bone)", "Compound vs Simple"],
          primarySource: "Six CBSE fracture types (Part 2)",
          examSummary:
            "Transverse fracture runs horizontally straight across the bone (90°); Oblique fracture breaks diagonally at a slant; Impacted fracture wedges one broken bone end forcefully into the other (like falling from height onto outstretched hands).",
          hinglishHook: "Fractures Part 2: Transverse = Straight 90° | Oblique = Diagonal slant | Impacted = One end jammed into other!",
          narrationTag: "Transverse, Oblique, Impacted",
          hinglishNarration:
            "Baaki teen shapes geometry se yaad rakho: Transverse straight 90° cut, Oblique diagonal slant break, aur Impacted jab ek broken end doosre ke andar ghus jaaye!",
        },
        {
          id: "hs-pe7-disloc",
          label: "Joint Dislocations (Shoulder, Hip, Lower Jaw & Wrist)",
          dateOrPeriod: "Joint Displacement",
          keywords: ["Bones Pop Out of Socket", "Never Force Reset Untrained", "Immobilise & Splint", "X-Ray & Medical Aid"],
          primarySource: "Dislocation sites & strict first-aid rule",
          examSummary:
            "A dislocation happens when articulating bones slide completely out of joint sockets—most commonly shoulder, jaw, finger, or hip joints. Never try untrained forceful manipulation; immobilise with a sling/splint, apply cold packs, and rush for medical X-ray reduction.",
          hinglishHook: "Dislocation = Bone out of socket (Shoulder/Jaw common)! NEVER force push back without doctor!",
          narrationTag: "Joint Dislocations",
          hinglishNarration:
            "Dislocation mein bone joint socket se bahar khisak jaati hai (Shoulder sabse common hai)! First aid mein joint ko khud zabardasti push karne ki galti mat karo — bas splint aur sling se immobilise karke hospital le jaao!",
        },
      ],
      keyTerms: [
        { term: "Greenstick Fracture", definition: "Incomplete bend-and-crack fracture typical in children due to pliable young bone tissue." },
        { term: "Comminuted vs Impacted", definition: "Comminuted = bone crushed into 3+ fragments; Impacted = one broken fragment driven squarely into another." },
      ],
      importantDates: [
        { date: "Immediate Care", event: "Immobilisation via splint/sling before hospital X-ray verification" },
      ],
      primarySources: ["CBSE Unit VII Six Fractures & Dislocation Protocol"],
      hinglishRecallHook: "6 Fractures: Greenstick (Kid) | Comminuted (3+ pcs) | Stress | Transverse (90°) | Oblique (Slant) | Impacted (Jammed)!",
      fiveMarkQuestion: "Classify and describe any five types of bone fractures encountered in sports, and state precautions for managing a joint dislocation.",
      fiveMarkIntro: "High-impact collisions and repetitive load stress can fracture bone tissue or displace articulating joints.",
      fiveMarkPoints: [
        "Greenstick Fracture: Soft bones in children bend and crack on one side without snapping cleanly.",
        "Comminuted Fracture: Bone shatters into three or more distinct fragments from severe crash impact.",
        "Transverse & Oblique Fractures: Transverse cuts straight across the bone shaft (90°), whereas Oblique fractures diagonally.",
        "Impacted & Stress Fractures: Impacted jams one broken bone end into another; Stress fractures form hairline overuse cracks.",
        "Dislocation Care: Support the displaced joint (e.g., shoulder/jaw) with slings/splints, avoid untrained forced resetting, apply ice, and seek urgent medical reduction.",
      ],
      fiveMarkConclusion: "Safe immobilisation prevents secondary nerve and blood-vessel damage during transport.",
    },
  ]),

  "pe-8": buildTopicsFromSpecs([
    {
      id: "pe8-t1-newton",
      number: 1,
      title: "Newton's Three Laws of Motion & Levers in Sports",
      subtitle: "Inertia, F=ma Acceleration, Action-Reaction & Class I / II / III Anatomical Levers",
      timeframe: "Unit VIII · Biomechanics",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe8-newton",
          label: "Newton's 1st, 2nd (F = ma) & 3rd Laws in Games",
          dateOrPeriod: "Dynamics in Play",
          keywords: ["1st Law: Inertia (Stationary Football)", "2nd Law: F = ma (Shot Put / Baseball)", "3rd Law: Starting Blocks & Swimming"],
          primarySource: "Sports applications of Newton's Three Laws",
          examSummary:
            "1st Law (Inertia): A stationary football/sprint stays put until kicked, and a sprinter leans forward past finish inertia. 2nd Law (Acceleration: F=ma): Harder force produces faster acceleration (heavier shot put needs greater push; cricket fielder pulls hands back to stretch time & soften impact). 3rd Law (Action–Reaction): Pushing backward on starting blocks or pool walls rockets sprinters/swimmers forward.",
          hinglishHook: "Newton Sports: 1st = Stationary Ball | 2nd = F=ma / Catching hands back | 3rd = Starting blocks & Swimming wall push!",
          narrationTag: "Newton's Laws in Sports",
          hinglishNarration:
            "Biomechanics mein Newton ke 3 Laws ke sports examples pakke aate hain: 1st Law (stationed football), 2nd Law F=ma (fielder catch pakadte waqt haath peeche kheenchta hai), aur 3rd Law (sprint starting blocks aur swimming push)!",
        },
        {
          id: "hs-pe8-lever12",
          label: "Class I (F-in-Middle) & Class II (L-in-Middle) Levers",
          dateOrPeriod: "Anatomical Levers 1 & 2",
          keywords: ["FLE 1-2-3 Memory Rule", "Class I: Nodding Neck / V-Sit", "Class II: Calf Raise / Push-Up (Load Middle)", "Mechanical Advantage"],
          primarySource: "Lever classes in human anatomy (FLE 1-2-3)",
          examSummary:
            "Use the classic 'FLE 1-2-3' rule identifying what sits in the MIDDLE: Class I (Fulcrum middle—nodding head/atlas joint, V-sit, scissors) trades force vs speed; Class II (Load/Resistance middle—standing on tiptoes/calf raise, push-ups) maximizes force advantage to lift heavy body weight effortlessly.",
          hinglishHook: "Golden Trick 'F-L-E 1-2-3' (Middle element): 1st=Fulcrum (Neck nod), 2nd=Load (Calf Raise/Tiptoe), 3rd=Effort (Bicep Curl)!",
          narrationTag: "Class I & II Levers",
          hinglishNarration:
            "Levers kabhi nahi bhoologe is trick se: 'F-L-E 1-2-3'! Class 1 mein Fulcrum beech mein (Neck nod), Class 2 mein Load beech mein (Tiptoe Calf Raise — high force advantage)!",
        },
        {
          id: "hs-pe8-lever3",
          label: "Class III Levers (Effort in Middle — Speed Dominant)",
          dateOrPeriod: "Most Human Joints",
          keywords: ["Effort Between F & L", "Bicep Curl (Elbow)", "Kicking Football / Batting", "Speed & Range of Motion"],
          primarySource: "Class III dominance in limbs for speed/range",
          examSummary:
            "Most human limb movements are Class III Levers (Effort in middle—bicep curl at elbow, kicking a football, swinging a tennis racket/cricket bat): muscle attachment close to joint demands more force yet yields massive speed and wide range of motion at the hand/foot!",
          hinglishHook: "Class III = Effort Middle (Bicep curl, Football kick, Bat swing) -> Human body's speed machine!",
          narrationTag: "Class III Speed Levers",
          hinglishNarration:
            "Human body ke zyadaatar joints Class III Levers hain (Effort beech mein, jaise Bicep Curl aur Football Kick) — yeh high speed aur wide range of motion dete hain!",
        },
      ],
      keyTerms: [
        { term: "FLE 1-2-3 Rule", definition: "Middle component identifier: 1st Class = Fulcrum middle; 2nd Class = Load middle; 3rd Class = Effort middle." },
        { term: "Starting Blocks (3rd Law)", definition: "Sprinter pushes backward against blocks and blocks push forward with equal opposite force." },
      ],
      importantDates: [
        { date: "CBSE Unit VIII", event: "Anatomical Levers added prominently to CBSE Code 048 curriculum" },
      ],
      primarySources: ["CBSE Unit VIII Newton & Lever Systems"],
      hinglishRecallHook: "Newton (1st Ball, 2nd F=ma/Hands Back, 3rd Starting Blocks) + F-L-E 1-2-3 (Neck / Tiptoe / Bicep)!",
      fiveMarkQuestion: "State Newton's three laws of motion with one sports example each, and differentiate Class I, Class II, and Class III levers in the human body.",
      fiveMarkIntro: "Sports biomechanics applies classical mechanics to maximize speed, force, and injury-free efficiency.",
      fiveMarkPoints: [
        "1st Law (Inertia): A stationary ball remains still until kicked, while an athlete resists abrupt change of direction.",
        "2nd Law (F = ma): Greater muscular force produces faster ball/javelin acceleration; pulling hands back extends catch time to lower impact force.",
        "3rd Law (Action–Reaction): Pushing backward into starting blocks or pool walls propels sprinters and swimmers forward.",
        "Class I & II Levers: Class I places Fulcrum centrally (atlanto-occipital neck nod); Class II places Load centrally (tiptoe calf raises for high mechanical force).",
        "Class III Levers: Place Effort centrally (bicep curl, football kick)—predominating in human limbs to generate rapid distal speed and range.",
      ],
      fiveMarkConclusion: "Matching training drills to lever mechanics improves technical efficiency.",
    },
    {
      id: "pe8-t2-eq",
      number: 2,
      title: "Equilibrium, Centre of Gravity & Friction",
      subtitle: "Static vs Dynamic Balance, Wide Base Stance & Helpful vs Harmful Friction",
      timeframe: "Unit VIII · Balance & Surfaces",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe8-eq",
          label: "Static vs Dynamic Equilibrium & Three Stability Principles",
          dateOrPeriod: "Balance Principles",
          keywords: ["Static (Handstand/Gymnastics)", "Dynamic (Running/Cartwheel)", "Wider Base = More Stable", "Lower Centre of Gravity (COG)"],
          primarySource: "Rules maximizing wrestler and sprinter stability",
          examSummary:
            "Static equilibrium balances a stationary pose (handstand); Dynamic balances motion (sprinting, skating). Stability increases when: (1) Base of Support widens (wrestler stance), (2) Centre of Gravity lowers (bending knees in kabaddi/skiing), and (3) Weight rises & Line of Gravity stays inside base.",
          hinglishHook: "Stability Rule: Wide Base + Low COG (bent knees!) = Tough to push! (Wrestler/Kabaddi stance)!",
          narrationTag: "Equilibrium & COG",
          hinglishNarration:
            "Wrestler ya Kabaddi raider stable kaise rehte hain? Teen golden rules: Wide Base of Support, Low Centre of Gravity (knees bend karke), aur Line of Gravity base ke andar!",
        },
        {
          id: "hs-pe8-cog",
          label: "Dynamic Shift in High Jump (Fosbury Flop) & Sprinting",
          dateOrPeriod: "Centre of Gravity Control",
          keywords: ["COG Can Lie Outside Body", "Fosbury Flop Arch", "Sprint Forward Lean", "Intentional Loss of Balance"],
          primarySource: "Intentional destabilisation in sprint starts vs Fosbury Flop",
          examSummary:
            "In sprint starts, placing hands ahead shifts COG forward so lowering balance launches instant acceleration; in the Fosbury Flop high jump, arching the torso backward lowers COG actually BELOW the bar while the athlete clears cleanly above!",
          hinglishHook: "Cool Physics: Fosbury Flop mein arch karne se athlete ka COG bar ke NEECHE se guzar jaata hai!",
          narrationTag: "Fosbury Flop COG",
          hinglishNarration:
            "Amazing biomechanics fact: High jump ke Fosbury Flop mein back arch karne se jumper ka Centre of Gravity bar ke neeche se cross kar sakta hai aur kam energy mein high jump milti hai!",
        },
        {
          id: "hs-pe8-fric",
          label: "Friction: Static, Dynamic (Sliding/Rolling) & Sports Roles",
          dateOrPeriod: "Helpful vs Unwanted",
          keywords: ["Studs & Chalk Grip", "Cycling Brake Pads", "Ice Skating / Ski Wax (Low)", "Aerodynamic Drag"],
          primarySource: "Dual role of friction in athletics",
          examSummary:
            "Friction opposes relative motion between surfaces (Static > Sliding > Rolling). Necessary evil in sports: track spikes, football studs, and gymnastic chalk boost grip to accelerate/turn sharply, whereas polished skating blades, wax skis, and ball-bearings minimize friction for pure glide speed.",
          hinglishHook: "Friction = Necessary Evil! Studs/Chalk boost grip; Wax skis/Skating blades cut friction!",
          narrationTag: "Friction in Sports",
          hinglishNarration:
            "Friction sports mein double role khelta hai: Football studs aur gymnastic chalk grip badhate hain, jabki ice skates aur ski wax speed ke liye friction ghatate hain!",
        },
      ],
      keyTerms: [
        { term: "Centre of Gravity (COG)", definition: "Hypothetical point where whole body weight effectively concentrates; lowers stability when elevated." },
        { term: "Static vs Dynamic Equilibrium", definition: "Static = zero net velocity balance (handstand); Dynamic = moving stability (running curves, cycling)." },
      ],
      importantDates: [
        { date: "1968 Mexico", event: "Dick Fosbury wins Olympic gold exploiting low-COG arched Fosbury Flop" },
      ],
      primarySources: ["CBSE Unit VIII Equilibrium, COG & Friction Notes"],
      hinglishRecallHook: "Stability = Wide Base + Low COG | Fosbury Flop = COG below bar | Studs vs Skates = High vs Low Friction!",
      fiveMarkQuestion: "Distinguish between Static and Dynamic Equilibrium, state four principles of stability, and explain why friction is a 'necessary evil' in sports.",
      fiveMarkIntro: "Mastering balance and surface friction allows athletes to resist opponents while generating explosive bursts.",
      fiveMarkPoints: [
        "Static vs Dynamic Equilibrium: Static equilibrium keeps zero linear/angular motion (handstand, archery hold); Dynamic maintains balance while moving (basketball dribble, skiing).",
        "Stability Principles: Stability rises with (a) broader base of support, (b) lower Centre of Gravity (bent knees), (c) heavier body mass, and (d) Line of Gravity centred inside base.",
        "Intentional Unbalance: Sprinters deliberately lean their COG forward past their toes on 'Set' to convert instability into rapid acceleration.",
        "Beneficial Friction: Spikes, football cleats, badminton court soles, and magnesium chalk prevent slipping and power sharp cuts.",
        "Harmful Friction: Excess sliding friction wears out shoes, slows ski/skating glide, and drags racing bicycles—requiring lubrication and smooth surfaces.",
      ],
      fiveMarkConclusion: "Smart athletes selectively amplify or minimize friction according to sport demands.",
    },
    {
      id: "pe8-t3-proj",
      number: 3,
      title: "Projectile Trajectory in Sports (Javelin, Shot Put & Basketball)",
      subtitle: "45° Ideal Angle vs Release Height/Air Resistance, Spin (Magnus) & Speed",
      timeframe: "Unit VIII · Flight Mechanics",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe8-proj",
          label: "Gravity + Air Resistance Create Parabolic Path",
          dateOrPeriod: "Flight Forces",
          keywords: ["Projectile Motion", "Parabolic Trajectory", "Gravity Pulls Down", "Air Resistance Slows Shuttlecock"],
          primarySource: "Two forces acting on airborne objects",
          examSummary:
            "Any thrown object or airborne jumper (shot put, javelin, long jumper) is a projectile following a parabolic arc shaped by Gravity downward and Air Resistance backward (crucial for light objects like badminton shuttlecocks vs dense shot puts).",
          hinglishHook: "Projectile Forces = Gravity (Downward curve) + Air Resistance (Badminton shuttle slows fast)!",
          narrationTag: "Parabolic Flight",
          hinglishNarration:
            "Hawa mein har ball ya jumper ek Projectile hai jo parabolic arc mein udta hai — ispar do main forces lagti hain: Gravity neeche aur Air Resistance ulta!",
        },
        {
          id: "hs-pe8-angle",
          label: "Velocity, Angle (45° vs ~40–42°) & Release Height",
          dateOrPeriod: "Maximising Horizontal Range",
          keywords: ["Initial Velocity (Key Factor)", "45° Ground-to-Ground", "38–42° From Raised Shoulder", "Basketball High Arc (>45°)"],
          primarySource: "Three primary determinants of projectile distance",
          examSummary:
            "Horizontal distance depends primarily on: (1) Initial Velocity (squared impact!), (2) Angle of Release (45° maximizes ground-to-ground range; ~40–42° is optimal in shot put/javelin because release occurs ~2 m above landing level; basketball free-throws use >45° to widen hoop entry), and (3) Height of Release.",
          hinglishHook: "Angle Rule: Ground-to-ground = 45°! Shot put / Javelin shoulder se release hone ki wajah se optimal angle ~40–42° hota hai!",
          narrationTag: "Velocity, Angle & Height",
          hinglishNarration:
            "Shot put aur Javelin shoulder height se feke jaate hain, isliye maximum distance 45° ke bajay ~40–42° par milti hai! Aur basketball shooting ke liye >45° high arc hoop entry easy banata hai.",
        },
        {
          id: "hs-pe8-spin",
          label: "Spin (Magnus Effect): Topspin vs Backspin",
          dateOrPeriod: "Spin & Bounce",
          keywords: ["Topspin Drops & Kicks Fast", "Backspin Floats Longer", "Swing in Cricket", "Table Tennis / Tennis"],
          primarySource: "Aerodynamic spin effects in racquet and ball sports",
          examSummary:
            "Imparting spin alters air pressure around the ball (Magnus effect): Topspin plunges balls steeply onto table/tennis courts and accelerates forward off the bounce, whereas Backspin (slice) creates upward lift for longer floating trajectories and stops quickly.",
          hinglishHook: "Spin Power: Topspin = Steep dip + Fast forward bounce; Backspin = Longer float + Soft stop!",
          narrationTag: "Topspin & Backspin",
          hinglishNarration:
            "Tennis aur Table Tennis mein Spin game badal deta hai! Topspin ball ko jaldi dip karke tez bounce deta hai, jabki Backspin hawa mein float badha kar ball ko slow rokta hai.",
        },
      ],
      keyTerms: [
        { term: "Projectile Trajectory", definition: "Parabolic flight path traced by any airborne body or object acted upon by gravity and aerodynamic drag." },
        { term: "Optimal Release Angle", definition: "45° when takeoff and landing heights are equal; ~40–42° when releasing above ground level (shot put, javelin)." },
      ],
      importantDates: [
        { date: "CBSE Unit VIII", event: "Five projectile determinants: Velocity, Angle, Height, Gravity, Air Resistance & Spin" },
      ],
      primarySources: ["CBSE Unit VIII Projectile Mechanics"],
      hinglishRecallHook: "Projectile = Velocity (Biggest) + Angle (45°/41°) + Height + Gravity + Air Resistance + Spin!",
      fiveMarkQuestion: "What is a Projectile? Explain five factors affecting the trajectory and horizontal distance of a projectile in sports.",
      fiveMarkIntro: "Understanding projectile flight empowers field athletes, shooters, and ball players to optimize distance and accuracy.",
      fiveMarkPoints: [
        "Initial Velocity: The single strongest determinant—higher release speed dramatically expands horizontal range (Range ∝ v²).",
        "Angle of Release: 45° optimizes ground-to-ground distance (e.g., long jump ideal), whereas ~40–42° optimizes shot put/javelin released above ground; >45° optimizes basketball accuracy.",
        "Height of Release: Taller release point above landing ground increases flight time and distance without extra effort.",
        "Gravity & Air Resistance: Gravity pulls steadily downward at 9.8 m/s² forming a parabola, while air drag sharply slows light feathered shuttlecocks.",
        "Spin (Magnus Effect): Topspin curves downward early for aggressive tennis drops, whereas backspin creates lift extending golf/discus carry.",
      ],
      fiveMarkConclusion: "Coordinating speed, launch height, and aerodynamic spin separates elite throwers and strikers.",
    },
  ]),

  "pe-9": buildTopicsFromSpecs([
    {
      id: "pe9-t1-pers",
      number: 1,
      title: "Personality: Jung's Typology & Big Five (OCEAN)",
      subtitle: "Introvert/Extrovert/Ambivert, Sheldon Somatotypes & Costa–McCrae OCEAN Model",
      timeframe: "Unit IX · Sports Psychology",
      sceneKey: "pe-nutrition",
      nodes: [
        {
          id: "hs-pe9-jung",
          label: "Carl Jung's Psychological Types & Sheldon Body Types",
          dateOrPeriod: "Personality Dimensions",
          keywords: ["Jung: Introvert / Extrovert / Ambivert", "Sheldon: Endomorph (Round)", "Mesomorph (Muscular Athlete)", "Ectomorph (Lean Endurance)"],
          primarySource: "Jung (Psychological) vs William Sheldon (Somatotype) classification",
          examSummary:
            "Carl Jung grouped personalities by social energy: Introverts (reflective—suited to shooting/chess), Extroverts (outgoing—football/captaincy), and Ambiverts (balanced). William Sheldon classified body builds: Endomorph (round/soft—weightlifting/sumo), Mesomorph (muscular V-frame—sprinting/gymnastics), and Ectomorph (thin/linear—marathon/high jump).",
          hinglishHook: "Jung = I-E-A (Intro/Extro/Ambivert) | Sheldon = Endo (Round/Heavy), Meso (Muscular Champ!), Ecto (Lean Long-distance)!",
          narrationTag: "Jung & Sheldon Types",
          hinglishNarration:
            "Psychology mein Carl Jung ke Introvert, Extrovert aur Ambivert rat lo! Aur body build ke liye William Sheldon ke 3 Somatotypes: Endomorph (round), Mesomorph (athletic muscular) aur Ectomorph (tall-lean marathoner)!",
        },
        {
          id: "hs-pe9-ocean",
          label: "Big Five Theory — O-C-E-A-N Traits",
          dateOrPeriod: "Costa & McCrae Model",
          keywords: ["O – Openness (Curiosity)", "C – Conscientiousness (Discipline)", "E – Extraversion", "A – Agreeableness, N – Neuroticism"],
          primarySource: "Five-Factor Personality Model in CBSE Unit IX",
          examSummary:
            "Modern psychology maps personality using the Big Five (OCEAN): Openness (curious, creative tactic learners), Conscientiousness (disciplined, punctual—highest predictor of sports success!), Extraversion (energetic team buzz), Agreeableness (cooperative teammates), and Neuroticism (anxiety/emotional instability under pressure).",
          hinglishHook: "Big Five Mnemonic = O-C-E-A-N! Conscientiousness = Athlete discipline champion; High Neuroticism = Match anxiety!",
          narrationTag: "Big Five (OCEAN)",
          hinglishNarration:
            "Big Five Theory ka mnemonic hai O-C-E-A-N: Openness, Conscientiousness (discipline & hard work — athletes ke liye top trait!), Extraversion, Agreeableness aur Neuroticism (match stress/anxiety)!",
        },
        {
          id: "hs-pe9-self",
          label: "Self-Esteem, Body Image & Mental Toughness",
          dateOrPeriod: "Athlete Mindset",
          keywords: ["Intrinsic Pride", "Healthy Body Image", "Emotional Regulation", "Bounce Back After Loss"],
          primarySource: "Psychological attributes nurturing athletic longevity",
          examSummary:
            "Positive self-esteem, realistic body image (resisting Triad eating traps), mental imagery (rehearsing routines visually), and emotional composure build champions who recover swiftly from defeat.",
          hinglishHook: "Mental Edge = High Self-Esteem + Healthy Body Image + Mental Imagery rehearsal!",
          narrationTag: "Self-Esteem & Imagery",
          hinglishNarration:
            "Sirf body training enough nahi — high self-esteem, healthy body image aur mental imagery rehearsal players ko pressure finals mein calm rakhte hain!",
        },
      ],
      keyTerms: [
        { term: "Big Five (OCEAN)", definition: "Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism—modern five-factor trait framework." },
        { term: "Mesomorph (Sheldon)", definition: "Solid, muscular, broad-shouldered physique naturally advantageous in power and explosive sports." },
      ],
      importantDates: [
        { date: "CBSE Unit IX", event: "Integrates Jung, Sheldon, Big Five OCEAN, Motivation, Adherence & Aggression" },
      ],
      primarySources: ["CBSE Unit IX Psychology & Sports"],
      hinglishRecallHook: "Jung (I/E/A) + Sheldon (Endo/Meso/Ecto) + Big 5 (O-C-E-A-N)!",
      fiveMarkQuestion: "Explain the Big Five (OCEAN) Theory of Personality and outline William Sheldon's three somatotypes with suitable sports examples.",
      fiveMarkIntro: "Understanding an athlete's psychological profile and physique guides specialized talent selection and coaching communication.",
      fiveMarkPoints: [
        "Openness & Conscientiousness (O & C): Openness reflects curiosity for new tactics; Conscientiousness captures discipline, reliability, and relentless training ethic.",
        "Extraversion & Agreeableness (E & A): Extraverts thrive on crowd energy and vocal leadership; Agreeable players foster team harmony.",
        "Neuroticism (N): Tendency toward negative emotion and choking under pressure; champions score low via relaxation skills.",
        "Sheldon's Endomorph & Ectomorph: Endomorphs have soft, pear-shaped frames suited to sumo/heavy throwing; Ectomorphs are lean and linear, excelling in marathon and high jump.",
        "Sheldon's Mesomorph: Naturally athletic, muscular build with broad shoulders, thriving in sprinting, swimming, and gymnastics.",
      ],
      fiveMarkConclusion: "Coaching succeeds when mental encouragement matches each player's personality and natural build.",
    },
    {
      id: "pe9-t2-motiv",
      number: 2,
      title: "Motivation, Goal Setting & Exercise Adherence",
      subtitle: "Intrinsic vs Extrinsic Drive, SMARTER Goals & Reasons/Benefits of Staying Active",
      timeframe: "Unit IX · Sustained Effort",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe9-motiv",
          label: "Intrinsic (Inner Joy) vs Extrinsic (Trophy/Money) Motivation",
          dateOrPeriod: "Two Motivational Springs",
          keywords: ["Intrinsic (Pride & Mastery)", "Extrinsic (Medals, Cash, Praise)", "Long-Term Endurance", "Coach Techniques"],
          primarySource: "Motivation types and sustaining techniques",
          examSummary:
            "Intrinsic motivation sparks from inner love of play, mastery, and personal pride—sustaining effort years without rewards. Extrinsic motivation relies on external trophies, scholarships, fame, or cash prizes. Coaches spark motivation via realistic goals, varied drills, spectator support, and fair recognition.",
          hinglishHook: "Intrinsic = Inner joy & love for game (Long-lasting!); Extrinsic = Trophies, Cash, Praise!",
          narrationTag: "Intrinsic vs Extrinsic",
          hinglishNarration:
            "Motivation do tarah ki hai: Intrinsic jo andar se joy aur mastery ke liye aati hai (yeh long-term rehti hai!), aur Extrinsic jo medals, trophies aur cash awards se milti hai!",
        },
        {
          id: "hs-pe9-adhere",
          label: "Exercise Adherence: Reasons & Health Benefits",
          dateOrPeriod: "Sticking to Routine",
          keywords: ["Consistency Over Intensity", "Weight & Mood Control", "Lower Depression/Stress", "Group Accountability"],
          primarySource: "Drivers and benefits of long-term workout adherence",
          examSummary:
            "Exercise adherence means sticking consistently to a fitness schedule even after initial excitement fades—motivated by health prevention, better sleep/mood, weight control, and social gym friendships.",
          hinglishHook: "Exercise Adherence = Routine par tike rehna! Benefits: Weight check, Lower stress, Sound sleep & Social bonding!",
          narrationTag: "Exercise Adherence",
          hinglishNarration:
            "Gym join sab karte hain par routine par tike rehna yaani 'Exercise Adherence' asli challenge hai — iske liye buddy workout, realistic targets aur fun variety best hain!",
        },
        {
          id: "hs-pe9-barriers",
          label: "Strategies to Boost Exercise Adherence",
          dateOrPeriod: "Habit Engineering",
          keywords: ["Start Simple / Track Progress", "Buddy System", "Audio/Variety", "Supportive Schedule"],
          primarySource: "Six adherence-enhancing habits in CBSE Unit IX",
          examSummary:
            "Adherence rises sharply when workouts stay simple and enjoyable initially, set clear progressive goals, use workout partners/clubs, track logs visually, and integrate active play into daily routine.",
          hinglishHook: "Adherence Boosters = Buddy group + Simple start + Visual Progress Log + Variety!",
          narrationTag: "Habit Strategies",
          hinglishNarration:
            "Adherence badhane ke simple hacks: small achievable goals se start karo, workout buddy banao, progress track karo aur exercises mein variety rakho.",
        },
      ],
      keyTerms: [
        { term: "Intrinsic vs Extrinsic Motivation", definition: "Internal drive for enjoyment and competence vs external pursuit of awards, salaries, or social status." },
        { term: "Exercise Adherence", definition: "Maintaining voluntary commitment to a regular physical activity regimen over the long term." },
      ],
      importantDates: [
        { date: "Routine Mastery", event: "Habit cues and peer groups sustain fitness beyond short bursts" },
      ],
      primarySources: ["CBSE Unit IX Motivation & Adherence Strategies"],
      hinglishRecallHook: "Intrinsic (Inner Fire) > Extrinsic (Trophy) | Adherence = Stick to plan via Buddy + Goals + Fun!",
      fiveMarkQuestion: "Differentiate between Intrinsic and Extrinsic Motivation, and suggest four effective strategies to enhance Exercise Adherence.",
      fiveMarkIntro: "Psychological momentum determines whether an individual quits after two weeks or sustains lifelong athletic growth.",
      fiveMarkPoints: [
        "Intrinsic vs Extrinsic Motivation: Intrinsic flows from inner joy, challenge, and self-mastery; Extrinsic relies on external prizes, applause, or cash.",
        "Durability Advantage: Intrinsic drive endures injury layoffs and dry spells better than external rewards alone.",
        "1. Realistic Progressive Goals: Start with achievable time/step targets rather than exhausting initial sessions.",
        "2. Social Support & Buddies: Exercising with friends or group clubs creates joyful accountability.",
        "3. Variety, Tracking & Feedback: Rotating sports, logging milestones visually, and praising improvements keep boredom away.",
      ],
      fiveMarkConclusion: "Converting exercise into an intrinsically rewarding habit secures lifelong wellness.",
    },
    {
      id: "pe9-t3-aggr",
      number: 3,
      title: "Aggression in Sports: Hostile vs Instrumental vs Assertive",
      subtitle: "Baron & Richardson definition, Intent to Harm vs Goal-Directed Play & Goal Setting",
      timeframe: "Unit IX · Sports Ethics",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe9-hostile",
          label: "Hostile Aggression (Intent to Harm/Hurt)",
          dateOrPeriod: "Unsporting Rage",
          keywords: ["Intent to Inflict Injury", "Anger-Driven", "Biting, Elbowing, Brawling", "Red Cards & Bans"],
          primarySource: "Type 1 Aggression in CBSE Unit IX",
          examSummary:
            "Hostile aggression aims purely to hurt or humiliate an opponent emotionally or physically out of anger—with zero strategic game benefit (e.g., retaliatory punching, intentional dangerous studs-up fouls).",
          hinglishHook: "Hostile = Pure Anger & Hurt karne ka intent (Red Card fouls, fighting) — 100% Unacceptable!",
          narrationTag: "Hostile Aggression",
          hinglishNarration:
            "Aggression ke teen types exam mein compulsory aate hain! Pehla Hostile Aggression — jiska goal sirf gusse mein opponent ko hurt ya injure karna hota hai, jaise deliberate foul ya fight!",
        },
        {
          id: "hs-pe9-instr",
          label: "Instrumental Aggression (Forceful Tactic to Win)",
          dateOrPeriod: "Goal-Oriented Force",
          keywords: ["Means to a Goal (Win/Block)", "Rugby Tackle / Bouncer", "No Personal Hatred", "Risk of Crossing Line"],
          primarySource: "Type 2 Aggression in CBSE Unit IX",
          examSummary:
            "Instrumental aggression uses physical force—even risking mild hurt—not out of personal hatred, but strictly as a tactical instrument to score, block, or win (a fast bowler's intimidating bouncer, legal hard rugby tackle, boxing punches).",
          hinglishHook: "Instrumental = Force used as TOOL to win (Legal Rugby Tackle, Cricket Bouncer) — Personal dushmani nahi!",
          narrationTag: "Instrumental Aggression",
          hinglishNarration:
            "Doosra Instrumental Aggression — ismein player tactical goal jeetne ke liye hard force use karta hai (jaise Cricket ka bouncer ya heavy rugby tackle) — personal hatred ke bina!",
        },
        {
          id: "hs-pe9-assert",
          label: "Assertive Behaviour (Legal High-Intensity Hustle)",
          dateOrPeriod: "Rule-Bound Intensity",
          keywords: ["Within Written Rules", "Zero Intent to Harm", "Diving Catch / Sledging-Free Hustle", "Positive Athletic Spirit"],
          primarySource: "Type 3 Non-Hostile Intensity: Assertive Behaviour",
          examSummary:
            "Assertive behaviour channels fierce energy, vocal leadership, and relentless hustle strictly INSIDE the rules with ZERO intention to harm (diving for a loose ball, charging down a penalty kick cleanly)—celebrated across all sports.",
          hinglishHook: "Assertive = Full hustle & passion INSIDE Rules with ZERO harm intent (Clean diving tackle)!",
          narrationTag: "Assertive Behaviour",
          hinglishNarration:
            "Teesra Assertive Behaviour — yaani rules ke andar rehkar full passion aur energy dikhana bina kisi harm ke intent ke (jaise clean diving catch ya fierce sprint) — yahi true sportsmanship hai!",
        },
      ],
      keyTerms: [
        { term: "Hostile vs Instrumental Aggression", definition: "Hostile = anger aiming to injure; Instrumental = forceful action aimed tactically at winning rather than hatred." },
        { term: "Assertive Behaviour", definition: "Legitimate high-energy athletic intensity strictly respecting game rules with zero intention to harm." },
      ],
      importantDates: [
        { date: "CBSE Unit IX", event: "Distinction of Hostile, Instrumental & Assertive behaviour regularly asked in 3/5-mark boards" },
      ],
      primarySources: ["CBSE Unit IX Aggression Classification"],
      hinglishRecallHook: "Hostile (Hurt/Anger!) vs Instrumental (Force to Win) vs Assertive (Clean Rule Hustle)!",
      fiveMarkQuestion: "Classify and differentiate between Hostile Aggression, Instrumental Aggression, and Assertive Behaviour in sports with examples.",
      fiveMarkIntro: "Coaches must distinguish legitimate competitive hustle from rule-breaking violence on the sports field.",
      fiveMarkPoints: [
        "Hostile Aggression: Driven by anger with the primary goal of inflicting physical or psychological pain upon an opponent (e.g., retaliatory elbowing or off-ball foul).",
        "Instrumental Aggression: Employs hard physical force strictly as a strategic tool to win rather than out of personal malice (e.g., legal heavy rugby tackle or cricket bouncer).",
        "Assertive Behaviour: Displays relentless physical effort, speed, and verbal encouragement entirely inside game rules with zero intent to harm (e.g., diving to save a boundary).",
        "Ethical Boundary: Instrumental play skirts injury limits if reckless, whereas Assertive behaviour upholds player safety completely.",
        "Control Measures: Empathy coaching, stress relaxation, strict refereeing, and rewarding fair play curb hostile outbursts.",
      ],
      fiveMarkConclusion: "Champions channel fierce energy into assertive execution rather than destructive anger.",
    },
  ]),

  "pe-10": buildTopicsFromSpecs([
    {
      id: "pe10-t1-strength",
      number: 1,
      title: "Talent Identification & Training Methods for Strength",
      subtitle: "Macro/Meso/Micro Cycles; Isometric, Isotonic & Isokinetic Contractions",
      timeframe: "Unit X · Cycles & Strength",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe10-cycles",
          label: "Talent Identification + Macro, Meso & Micro Cycles",
          dateOrPeriod: "Periodisation Framework",
          keywords: ["Macrocycle (Months–1 Year)", "Mesocycle (3–6 Weeks)", "Microcycle (3–10 Days)", "Talent Detection → Selection"],
          primarySource: "Periodisation structure & Talent stages in CBSE Unit X",
          examSummary:
            "Sports training structures preparation across Macrocycles (long-term: 3–12 months/Olympic cycle), Mesocycles (medium blocks: 3–6 weeks building one trait), and Microcycles (short 3–10 day weekly plans). Talent Identification discovers young athletes early via physical/skill screening.",
          hinglishHook: "Cycle Order: MACRO (Months/Year) > MESO (3–6 Weeks) > MICRO (3–10 Days/Week)!",
          narrationTag: "Training Cycles",
          hinglishNarration:
            "Unit 10 mein Periodisation ke 3 cycles size ke order mein yaad rakho: Macrocycle sabse bada (months se 1 saal), Mesocycle medium (3–6 weeks), aur Microcycle chhota (3–10 days)!",
        },
        {
          id: "hs-pe10-iso",
          label: "Isometric vs Isotonic Strength Exercises",
          dateOrPeriod: "Static vs Dynamic",
          keywords: ["Isometric = NO Visible Movement (Plank/Wall Push)", "Isotonic = Visible Shortening/Lengthening (Dumbbell)", "Hettinger & Muller (1953)", "De Lorme (1945)"],
          primarySource: "Isometric vs Isotonic muscular work",
          examSummary:
            "Maximum, Explosive, and Strength Endurance develop via three methods: (1) Isometric (Hettinger & Muller, 1953: tension builds WITHOUT joint angle change or visible movement—wall push, plank); (2) Isotonic (De Lorme: visible movement with concentric shortening and eccentric lengthening—dumbbells, push-ups).",
          hinglishHook: "Isometric = 'Iso-Same Length' -> Zero visible movement (Plank/Wall push); Isotonic = Visible movement (Push-ups/Weights)!",
          narrationTag: "Isometric vs Isotonic",
          hinglishNarration:
            "Strength ke do classic methods: Isometric mein muscle length change nahi hoti aur movement visible nahi hota (jaise Plank ya Wall push), jabki Isotonic mein clear movement dikhta hai (Dumbbells, Push-ups)!",
        },
        {
          id: "hs-pe10-isok",
          label: "Isokinetic Exercises (J.J. Perrine 1968 — Constant Speed)",
          dateOrPeriod: "Specialised Machines",
          keywords: ["J.J. Perrine (1968)", "Constant Velocity Throughout ROM", "Cybex Machines / Rowing / Swimming", "Full-Range Peak Tension"],
          primarySource: "Isokinetic constant-speed resistance training",
          examSummary:
            "Introduced by J.J. Perrine (1968), Isokinetic training combines Isometric tension and Isotonic motion using specialised variable-resistance machines (Cybex/treadmill ergometers) that hold limb speed constant while resisting maximally across every angle—mimicking swimming strokes and rowing.",
          hinglishHook: "Isokinetic (J.J. Perrine 1968) = CONSTANT SPEED + Variable Resistance machines (Swimming/Rowing simulation)!",
          narrationTag: "Isokinetic Training",
          hinglishNarration:
            "1968 mein J.J. Perrine ne Isokinetic method diya — ismein special machines limb movement ki speed ko poore range par constant rakhti hain, jaise swimming ya rowing strokes mein!",
        },
      ],
      keyTerms: [
        { term: "Macro / Meso / Micro Cycle", definition: "Macro (annual/months) → Meso (3–6 week focus blocks) → Micro (3–10 day daily training plans)." },
        { term: "Isometric / Isotonic / Isokinetic", definition: "Static zero-movement tension (Isometric), visible joint movement (Isotonic), and constant-speed machine resistance (Isokinetic)." },
      ],
      importantDates: [
        { date: "1953 / 1968", event: "Hettinger & Muller (Isometric, 1953); J.J. Perrine (Isokinetic, 1968)" },
      ],
      primarySources: ["CBSE Unit X Periodisation & Strength Methods"],
      hinglishRecallHook: "Cycles (Macro>Meso>Micro) | Isometric (No move, Plank) | Isotonic (Move, Weights) | Isokinetic (1968, Constant Speed)!",
      fiveMarkQuestion: "Differentiate among Isometric, Isotonic, and Isokinetic methods of developing Strength, giving two examples of each.",
      fiveMarkIntro: "Strength—maximal, explosive, or endurance—is conditioned systematically using distinct muscular contraction modes.",
      fiveMarkPoints: [
        "Isometric Method (Hettinger & Muller, 1953): Muscle develops high tension without changing joint angle or visible external movement (e.g., pushing an immovable wall, holding a plank).",
        "Isometric Merits: Needs zero equipment and aids injury rehab, though builds strength mainly at one joint angle.",
        "Isotonic Method (De Lorme): Involves visible shortening (concentric) and lengthening (eccentric) of muscle fibres (e.g., squat jumps, dumbbell curls, running).",
        "Isotonic Advantage: Improves dynamic functional strength, muscular hypertrophy, and joint flexibility simultaneously.",
        "Isokinetic Method (J.J. Perrine, 1968): Uses specialised variable-resistance machines keeping limb speed constant through the full range of motion (e.g., Cybex press, rowing/swimming ergometers).",
      ],
      fiveMarkConclusion: "Periodised strength programmes combine all three modes across micro, meso, and macro cycles.",
    },
    {
      id: "pe10-t2-endur",
      number: 2,
      title: "Endurance & Speed Training: Fartlek, Interval & Acceleration",
      subtitle: "Continuous vs Interval (Bikila/Gerschler), Fartlek ('Speed Play') & Pace Runs",
      timeframe: "Unit X · Aerobic & Sprint Drills",
      sceneKey: "pe-biomech",
      nodes: [
        {
          id: "hs-pe10-cont",
          label: "Continuous Method & Fartlek ('Speed Play', Gösta Holmér)",
          dateOrPeriod: "Endurance Methods 1 & 2",
          keywords: ["Continuous (Zero Break >30 min)", "Fartlek = Speed Play (1937)", "Gösta Holmér (Sweden)", "Natural Terrain + Varying Pace"],
          primarySource: "Continuous vs Fartlek endurance methodology",
          examSummary:
            "Continuous training exercises steadily without rest for >=30 minutes (slow/fast continuous). Fartlek ('Speed Play' in Swedish, created by Gösta Holmér in 1937) blends continuous and interval work naturally across hills, sand, and forests—athlete varies speed by feel without rigid stopwatches.",
          hinglishHook: "Fartlek = Swedish word 'Speed Play' (Gösta Holmér 1937) -> Jungle/Hills par pace change bina ruke!",
          narrationTag: "Continuous & Fartlek",
          hinglishNarration:
            "Endurance ke liye Continuous method bina break >=30 minutes chalta hai! Aur Swedish coach Gösta Holmér ka famous Fartlek method yaani 'Speed Play' natural terrain par athlete ko apne feel se pace slow-fast karne deta hai!",
        },
        {
          id: "hs-pe10-interval",
          label: "Interval Training (Woldemar Gerschler) — Incomplete Recovery",
          dateOrPeriod: "Effort & Recovery Rule",
          keywords: ["Bikila / Woldemar Gerschler", "180 bpm Work → 120 bpm Rest", "Incomplete Recovery Principle", "Effort–Rest–Effort"],
          primarySource: "Heart-rate control rule in Interval Training",
          examSummary:
            "Formulated by Woldemar Gerschler (and Reindell), Interval Training applies 'Effort–Incomplete Recovery–Effort': athletes run fast until pulse hits ~180 bpm, then rest only until pulse drops to ~120–130 bpm (incomplete rest!) before repeating—dramatically enlarging heart stroke volume.",
          hinglishHook: "Interval Rule: Run till HR ~180 bpm -> Incomplete Rest ONLY till ~120–130 bpm -> Repeat!",
          narrationTag: "Interval Training",
          hinglishNarration:
            "Interval Training ka key rule hai 'Incomplete Recovery'! Athlete tab tak daudta hai jab tak pulse 180 bpm na pahunch jaaye, phir sirf 120–130 bpm tak drop hone ka wait karke next rep start kar deta hai!",
        },
        {
          id: "hs-pe10-speed",
          label: "Speed Development: Acceleration Runs vs Pace Runs",
          dateOrPeriod: "Sprint Phases",
          keywords: ["5 Speed Abilities (Reaction–Endurance)", "Acceleration Runs (0 → Max 50–60m)", "Pace Runs (Uniform Top Speed 800m+)", "Full Recovery Between Reps"],
          primarySource: "Acceleration vs Pace Run drills for speed",
          examSummary:
            "Speed splits into five phases (Reaction, Acceleration, Movement, Locomotor, Speed Endurance). Acceleration Runs practise exploding from stationary crouch to peak velocity over 40–60m with FULL recovery; Pace Runs teach holding steady high speed across 800m–1500m without early burnout.",
          hinglishHook: "Speed Duo: Acceleration Runs (Zero to Top Speed in 50–60m + Full Rest) vs Pace Runs (Uniform Speed 800m+)!",
          narrationTag: "Acceleration & Pace Runs",
          hinglishNarration:
            "Speed training ke do key drills: Acceleration Runs zero se 50–60m mein top speed catch karne ke liye (full recovery ke saath), aur Pace Runs 800m–1500m mein uniform high speed maintain karne ke liye!",
        },
      ],
      keyTerms: [
        { term: "Fartlek ('Speed Play')", definition: "Swedish endurance method (Gösta Holmér, 1937) mixing slow jogs and fast surges across varied outdoor terrain." },
        { term: "Incomplete Recovery", definition: "Interval training principle resuming next high-speed bout once heart rate recovers down to ~120–130 bpm (not baseline)." },
      ],
      importantDates: [
        { date: "1937 / 1950s", event: "Gösta Holmér pioneers Fartlek (1937); Woldemar Gerschler formalises Interval Training" },
      ],
      primarySources: ["CBSE Unit X Endurance & Speed Drills"],
      hinglishRecallHook: "Fartlek (Speed Play, Holmér) | Interval (180→120 bpm Incomplete Rest) | Acceleration (0→Max 50m) vs Pace (Uniform)!",
      fiveMarkQuestion: "Explain Fartlek and Interval training methods for Endurance, and contrast Acceleration Runs with Pace Runs for Speed.",
      fiveMarkIntro: "Aerobic stamina and explosive sprinting rely on precise ratios of work intensity, terrain, and recovery intervals.",
      fiveMarkPoints: [
        "Fartlek Training ('Speed Play'): Devised by Gösta Holmér (1937), athletes vary speed freely over hills, roads, and trails using self-discipline without rigid stopwatches.",
        "Interval Training: Based on Woldemar Gerschler's 'incomplete recovery' rule—sprinting to ~180 bpm, jogging slowly only until pulse drops to ~120–130 bpm, then repeating.",
        "Advantage of Interval: Achieves massive cardiovascular adaptation in less total training time than slow continuous runs.",
        "Acceleration Runs: Focus on reaching maximum speed rapidly from a stationary crouch over 40–60 m, requiring full recovery between repetitions.",
        "Pace Runs: Maintain uniform near-maximal speed smoothly across 800 m+ distances to prevent premature lactate burnout.",
      ],
      fiveMarkConclusion: "Matching recovery length to training goal differentiates aerobic conditioning from pure speed work.",
    },
    {
      id: "pe10-t3-flex",
      number: 3,
      title: "Flexibility, Coordinative Abilities & Circuit Training",
      subtitle: "Ballistic vs PNF Stretching, 7 Coordinative Skills & Morgan–Adamson Circuit",
      timeframe: "Unit X · Mobility & Integration",
      sceneKey: "pe-training",
      nodes: [
        {
          id: "hs-pe10-flex",
          label: "Flexibility Methods: Ballistic, Static, Dynamic & PNF",
          dateOrPeriod: "Joint Range of Motion",
          keywords: ["Active vs Passive Flexibility", "Static (Hold 10–30s Safest)", "Ballistic (Rhythmic Bounce — Risky)", "PNF (Contract-Relax Partner)"],
          primarySource: "Four flexibility methods in CBSE Unit X",
          examSummary:
            "Active flexibility occurs unassisted; Passive uses partner/gravity for greater reach. Stretching methods: Static (slow hold 10–30s—safest), Dynamic (smooth controlled swings), Ballistic (rhythmic swinging—risks muscle tears if overdone), and PNF (Proprioceptive Neuromuscular Facilitation: partner push → isometric contract 6s → deeper stretch).",
          hinglishHook: "Flexibility Best-to-Risky: PNF (Contract-Relax Partner — Fast gain!) | Static (Safest hold) | Ballistic (Bouncing — Injury risk!)",
          narrationTag: "Stretching & PNF",
          hinglishNarration:
            "Flexibility ke 4 methods: Static hold sabse safe hai, Ballistic bouncing mein injury risk hota hai, aur PNF (Proprioceptive Neuromuscular Facilitation) partner ke saath contract-relax karke sabse fast flexibility badhata hai!",
        },
        {
          id: "hs-pe10-coord",
          label: "Seven Coordinative Abilities (Neuro-Muscular Precision)",
          dateOrPeriod: "Orientation to Rhythm",
          keywords: ["Orientation & Coupling", "Reaction & Balance", "Rhythm & Differentiation", "Adaptation Ability"],
          primarySource: "Seven specific coordinative abilities in CBSE Code 048",
          examSummary:
            "Replacing vague 'agility', seven neuro-muscular Coordinative Abilities power complex skills: Orientation (body position in space—gymnastics), Coupling (combining limb moves—basketball layup), Reaction (sprint gun), Balance, Rhythm (hurdles/dance), Adaptation (mid-air change), and Differentiation (delicate touch—table tennis/golf).",
          hinglishHook: "7 Coord Trick = O-C-R-B-R-A-D: Orientation, Coupling, Reaction, Balance, Rhythm, Adaptation, Differentiation!",
          narrationTag: "Coordinative Abilities",
          hinglishNarration:
            "Sports mein agility ko 7 Coordinative Abilities se samajhte hain — trick hai O-C-R-B-R-A-D: Orientation, Coupling, Reaction, Balance, Rhythm, Adaptation aur Differentiation!",
        },
        {
          id: "hs-pe10-circuit",
          label: "Circuit Training (Morgan & Adamson 1957)",
          dateOrPeriod: "Multi-Station Conditioning",
          keywords: ["Morgan & Adamson (1957, Leeds)", "6–10 Varied Stations", "Upper / Core / Lower Alternation", "Time-Efficient Group Prep"],
          primarySource: "Circuit Training principles & advantages",
          examSummary:
            "Developed by R.E. Morgan and G.T. Adamson (University of Leeds, 1957), Circuit Training arranges 6–10 diverse stations (push-ups, squats, burpees, shuttle runs, medicine ball) alternating muscle groups with short transitions—simultaneously building strength, endurance, and team fitness in limited space.",
          hinglishHook: "Circuit Training (Morgan & Adamson 1957) = 6–10 Alternating Muscle Stations -> Strength + Cardio ek saath!",
          narrationTag: "Circuit Training",
          hinglishNarration:
            "1957 mein Morgan aur Adamson ne Circuit Training banayi — ismein 6 se 10 stations circular loop mein lagte hain aur adjacent stations alag muscle groups ko target karte hain taaki kam time mein poori fitness mile!",
        },
      ],
      keyTerms: [
        { term: "PNF Stretching", definition: "Proprioceptive Neuromuscular Facilitation—partner-assisted contract-and-relax stretching delivering rapid range-of-motion gains." },
        { term: "Circuit Training (1957)", definition: "Multi-station conditioning designed by Morgan & Adamson rotating athletes through 6–10 non-consecutive muscle groups." },
      ],
      importantDates: [
        { date: "1957 CE", event: "Morgan & Adamson introduce Circuit Training at Leeds University" },
      ],
      primarySources: ["CBSE Unit X Flexibility, Coordination & Circuit Guidelines"],
      hinglishRecallHook: "PNF (Contract-Relax) | Ballistic (Risky) | 7 Coord (O-C-R-B-R-A-D) | Circuit (Morgan-Adamson 1957)!",
      fiveMarkQuestion: "Describe four methods of improving Flexibility, define any three Coordinative Abilities, and state the key advantages of Circuit Training.",
      fiveMarkIntro: "Peak athletic performance integrates joint mobility, precise neural coordination, and time-efficient full-body conditioning.",
      fiveMarkPoints: [
        "Flexibility Methods: Static (slow 10–30s hold), Dynamic (smooth sports swings), Ballistic (rhythmic bouncing; higher strain risk), and PNF (partner-assisted isometric contraction then deeper relaxation).",
        "Coordinative Abilities: Orientation (space/apparatus awareness), Coupling (uniting multi-limb skills like basketball dribble-jump), and Differentiation (delicate ball touch in golf/table tennis).",
        "Circuit Training Design (Morgan & Adamson, 1957): 6–10 sequential exercise stations alternating upper body, core, and legs to prevent localized fatigue.",
        "Dual Benefit: Simultaneously develops muscular endurance and cardiorespiratory fitness in a single compact session.",
        "Practical Value: Scales effortlessly for large school squads with minimal equipment and progressive overload.",
      ],
      fiveMarkConclusion: "Integrating PNF stretching, coordination drills, and circuits prepares well-rounded, injury-resilient athletes.",
    },
  ]),
};
