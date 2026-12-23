import type { Chapter } from "../types/history";
import { PHYSICAL_ED_REMAINING_TOPICS } from "./chapters/physicalEdRemainingChapters";

export const PHYSICAL_ED_CHAPTERS: Chapter[] = [
  {
    id: "pe-1",
    subjectId: "pe",
    bookPart: "I",
    bookLabel: "CBSE Code 048 · Unit I–V",
    chapterNumber: 1,
    title: "Management of Sporting Events",
    period: "Unit I · Planning & Fixtures",
    overview: "Planning functions, Tournament committees, Knock-Out & League (Cyclic/Staircase) fixtures & Intramurals.",
    isLoaded: true,
    topics: [
      {
        id: "pe1-committees",
        number: 1,
        title: "Functions of Sports Management & Committees",
        subtitle: "POSDC Functions & Pre / During / Post Tournament Committees",
        timeframe: "Management Principles",
        sceneKey: "pe-committees",
        hotspots: [
          {
            id: "hs-pe1-posdc",
            label: "Five Management Functions",
            x: 26,
            y: 44,
            dateOrPeriod: "Core Functions",
            keywords: ["Planning", "Organising", "Staffing", "Directing", "Controlling"],
            primarySource: "CBSE Class 12 Physical Education Unit 1",
            examSummary:
              "Sports event management revolves around five interconnected functions: Planning (setting goals/fixtures), Organising (delegating committees), Staffing (recruiting officials), Directing (guiding execution), and Controlling (evaluating outcomes against targets).",
            hinglishHook: "Trick = P-O-S-D-C: Planning -> Organising -> Staffing -> Directing -> Controlling!",
          },
          {
            id: "hs-pe1-committees",
            label: "Pre / During / Post Committees",
            x: 74,
            y: 46,
            dateOrPeriod: "Event Execution Phases",
            keywords: ["Publicity & Transport", "Technical & Ground", "Ceremonies & First Aid", "Finance"],
            primarySource: "Tournament Committee Flowchart",
            examSummary:
              "Pre-event committees include Publicity, Finance, Boarding & Lodging, and Ground/Equipment. During-event committees include Technical (umpiring/scoring), First Aid, and Announcement. Post-event tasks include Prize Distribution, Record Keeping, and Settlement of Accounts.",
            hinglishHook: "Pre = Publicity/Finance/Ground; During = Technical/First Aid; Post = Prize/Accounts!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe1-1",
            hotspotId: "hs-pe1-posdc",
            highlightTag: "5 Management Functions",
            hinglishText:
              "Kisi bhi sports tournament ko smoothly run karne ke liye 5 functions lagte hain — trick yaad rakho P-O-S-D-C: Planning, Organising, Staffing, Directing aur Controlling!",
          },
          {
            id: "cue-pe1-2",
            hotspotId: "hs-pe1-committees",
            highlightTag: "Tournament Committees",
            hinglishText:
              "Committees ko 3 phases mein baanto: Pre-tournament mein Finance aur Publicity; During mein Technical committee aur First Aid; aur Post-tournament mein Awards aur Accounts settlement!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Technical Committee", definition: "Responsible for conducting matches fairly as per rules, arranging officials, referees, and scoreboards." },
            { term: "Controlling", definition: "Monitoring actual event progress against the planned schedule and taking corrective steps." },
          ],
          importantDates: [],
          primarySources: ["CBSE Physical Education Code 048 Unit I"],
          hinglishRecallHook: "P-O-S-D-C + Pre/During/Post Committees = Guaranteed 5-Mark Flowchart!",
          fiveMarkBlueprint: {
            question: "Explain the five functions of sports event management and classify key tournament committees into pre, during, and post phases.",
            intro: "Successful athletic tournaments require systematic management across planning and execution stages.",
            points: [
              "Planning & Organising: Defining schedules, budgets, and delegating duties across committees.",
              "Staffing, Directing & Controlling: Appointing qualified referees, motivating teams, and ensuring rule compliance.",
              "Pre-Tournament Committees: Publicity, Finance, Ground & Equipment, and Boarding/Lodging.",
              "During-Tournament Committees: Technical Committee (rules/officials), First Aid, and Refreshments.",
              "Post-Tournament Duties: Prize ceremony, media press release, and final financial audit.",
            ],
            conclusion: "Clear division of committee labour prevents bottlenecks and elevates athletic performance.",
          },
        },
      },
      {
        id: "pe1-knockout",
        number: 2,
        title: "Knock-Out Tournament Fixtures & Byes",
        subtitle: "Formulas: N−1 matches, 2ⁿ−N byes & Upper/Lower Half Splits",
        timeframe: "Fixture Engineering",
        sceneKey: "pe-knockout",
        hotspots: [
          {
            id: "hs-pe1-formulas",
            label: "Knock-Out Formulas (N−1, Byes, Halves)",
            x: 24,
            y: 44,
            dateOrPeriod: "Board Numerical Formulas",
            keywords: ["Matches = N − 1", "Byes = 2ⁿ − N", "Upper = (N+1)/2", "Lower = (N−1)/2"],
            primarySource: "CBSE Knock-Out Fixture Calculation Standard",
            examSummary:
              "For N teams: Total matches = N − 1. Number of Byes = (Next highest power of 2) − N. If N is odd: Upper Half = (N+1)/2, Lower Half = (N−1)/2; Byes in Upper Half = (NB−1)/2, Lower Half = (NB+1)/2.",
            hinglishHook: "11 Teams Numerical: Matches = 11-1 = 10; Next 2ⁿ = 16 -> Byes = 16-11 = 5; Rounds = 4!",
          },
          {
            id: "hs-pe1-bye-order",
            label: "4-Step Bye Placement Sequence",
            x: 74,
            y: 46,
            dateOrPeriod: "Standard Bye Rule",
            keywords: ["1st: Bottom of Lower", "2nd: Top of Upper", "3rd: Top of Lower", "4th: Bottom of Upper"],
            primarySource: "CBSE Standard Bye Allocation Sequence",
            examSummary:
              "Byes allow top teams to skip Round 1 directly into Round 2, placed strictly in order: (1) Last team of Lower Half, (2) First team of Upper Half, (3) First team of Lower Half, (4) Last team of Upper Half—repeating cyclically.",
            hinglishHook: "Bye Sequence Trick = BL-TU-TL-BU (Bottom Lower -> Top Upper -> Top Lower -> Bottom Upper)!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe1-3",
            hotspotId: "hs-pe1-formulas",
            highlightTag: "Knock-Out Formulas",
            hinglishText:
              "Board exam ka favourite numerical! Agar N teams hain toh total matches hote hain N minus 1. Aur Byes nikalne ke liye next power of 2 mein se N minus karo — jaise 11 teams ke liye 16 minus 11 equal to 5 byes aur 4 rounds!",
          },
          {
            id: "cue-pe1-4",
            hotspotId: "hs-pe1-bye-order",
            highlightTag: "Bye Sequence Rule",
            hinglishText:
              "Byes dene ka exact sequence kabhi mat bhoolna: Pehla Bye Lower Half ke bottom team ko, doosra Upper Half ke top ko, teesra Lower Half ke top ko, aur chautha Upper Half ke bottom team ko!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Bye", definition: "Privilege allowing a team to skip Round 1 and enter Round 2 directly when total teams N is not a power of 2." },
            { term: "Seeding", definition: "Placing strong teams in separate halves/quarters so they do not eliminate each other in early rounds." },
          ],
          importantDates: [],
          primarySources: ["CBSE Knock-Out Numericals"],
          hinglishRecallHook: "Matches = N-1; Byes = 2ⁿ-N; Sequence = Bottom Lower, Top Upper, Top Lower, Bottom Upper!",
          fiveMarkBlueprint: {
            question: "Draw a knock-out fixture for 11 teams showing all calculations for halves, rounds, and byes.",
            intro: "In a knock-out tournament, defeated teams are eliminated immediately, minimizing time and cost.",
            points: [
              "Total Teams (N) = 11; Total Matches = N − 1 = 10 matches.",
              "Division into Halves: Upper Half = (N+1)/2 = 6 teams; Lower Half = (N−1)/2 = 5 teams.",
              "Total Byes = Next power of 2 (16) − 11 = 5 Byes; Number of Rounds = 4 (since 2⁴ = 16).",
              "Byes per Half: Upper Half = (5−1)/2 = 2 Byes; Lower Half = (5+1)/2 = 3 Byes.",
              "Bye Placement: T11 (1st), T1 (2nd), T7 (3rd), T6 (4th), T10 (5th), leaving 3 Round-1 matches.",
            ],
            conclusion: "The winner emerges cleanly in 4 rounds across 10 total matches.",
          },
        },
      },
      {
        id: "pe1-league",
        number: 3,
        title: "League (Round-Robin): Cyclic & Staircase",
        subtitle: "N(N−1)/2 Matches, British vs American Point Systems",
        timeframe: "Round-Robin Methods",
        sceneKey: "pe-league",
        hotspots: [
          {
            id: "hs-pe1-cyclic",
            label: "Cyclic Method & Odd-Team 'Bye'",
            x: 28,
            y: 44,
            dateOrPeriod: "Cyclic Rotation",
            keywords: ["Single League = N(N−1)/2", "Team 1 Fixed (Even)", "Bye Fixed (Odd)", "Clockwise Rotation"],
            primarySource: "League Tournament Scheduling Rules",
            examSummary:
              "In a Single League, every team plays every other team once: total matches = N(N−1)/2. In the Cyclic Method, if N is even, Team 1 stays fixed and others rotate clockwise; if N is odd, 'Bye' stays fixed at top right and all teams rotate.",
            hinglishHook: "Single League Matches = N(N-1)/2! Even mein Team 1 fixed, Odd mein BYE fixed aur sab clockwise ghumte hain!",
          },
          {
            id: "hs-pe1-points",
            label: "Staircase & Tie-Breaker Scoring",
            x: 74,
            y: 46,
            dateOrPeriod: "Winner Determination",
            keywords: ["Staircase Method", "Win = 2, Draw = 1, Loss = 0", "British vs American Method"],
            primarySource: "British & American Percentage Tie-Breaker Formulas",
            examSummary:
              "Staircase lays fixtures cleanly like steps without byes. Points follow Win=2, Draw=1, Loss=0. Ties are broken by the British Method [(Points Obtained / Total Possible Points) × 100] or American Method [(Games Won / Games Played) × 100].",
            hinglishHook: "Win=2, Draw=1, Loss=0; Tie ho toh British = Points %, American = Matches Won %!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe1-5",
            hotspotId: "hs-pe1-cyclic",
            highlightTag: "Cyclic League Fixture",
            hinglishText:
              "League yaani Round-Robin mein har team baaki sabse khelti hai — matches hote hain N into (N-1) divided by 2! Cyclic method mein even teams par Team 1 fixed rehti hai, aur odd teams par BYE fixed rehta hai!",
          },
          {
            id: "cue-pe1-6",
            hotspotId: "hs-pe1-points",
            highlightTag: "Staircase & Tie-Breakers",
            hinglishText:
              "Staircase method step-by-step table banata hai bina kisi bye ke! Aur agar points tie ho jaayein toh British Method mein total possible points ka percentage nikalte hain!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Single League Formula", definition: "Total matches = N(N−1)/2; Double League = N(N−1)." },
            { term: "British Method", definition: "Percentage = (Total Points Obtained ÷ Total Possible Points) × 100." },
          ],
          importantDates: [],
          primarySources: ["CBSE League Fixture Rules"],
          hinglishRecallHook: "League = N(N-1)/2 | Even -> Fix Team 1, Odd -> Fix Bye | British = Points%!",
          fiveMarkBlueprint: {
            question: "Compare Knock-Out and League tournaments, and explain how Cyclic and Staircase fixtures are drawn.",
            intro: "While knock-out tournaments maximize speed, league tournaments guarantee fairness by testing every team against all opponents.",
            points: [
              "Match Count: Single league plays N(N−1)/2 matches; Double league plays N(N−1).",
              "Cyclic Method (Even N): Fix Team 1 in the top-right box and rotate remaining teams clockwise for N−1 rounds.",
              "Cyclic Method (Odd N): Fix 'Bye' in the top-right position and rotate all teams clockwise across N rounds.",
              "Staircase Method: Arranges pairings descending sequentially like steps (1-2, 1-3...; 2-3...), needing no byes.",
              "Merits vs Demerits: True champion wins and every team plays fully, though cost, time, and facilities required are higher.",
            ],
            conclusion: "Organisers choose league formats when true ranking accuracy outweighs scheduling constraints.",
          },
        },
      },
      {
        id: "pe1-intramural",
        number: 4,
        title: "Intramurals, Extramurals & Community Sports",
        subtitle: "Inside-the-walls participation vs inter-school competition",
        timeframe: "Sports Programmes",
        sceneKey: "pe-intramural",
        hotspots: [
          {
            id: "hs-pe1-intra",
            label: "Intramural ('Within the Walls')",
            x: 28,
            y: 44,
            dateOrPeriod: "Mass Participation",
            keywords: ["Intra + Murus", "All Students Play", "Recreation & House Spirit", "Leadership"],
            primarySource: "School Inter-House Sports Model",
            examSummary:
              "Derived from Latin 'Intra' (inside) + 'Murus' (wall), Intramurals are competitions within an institution (e.g., Inter-House meets) aimed at mass participation, health, fun, and spotting hidden talent.",
            hinglishHook: "Intra = Inside school walls (Inter-House) -> Har student participate kare, fun + fitness!",
          },
          {
            id: "hs-pe1-extra",
            label: "Extramural & Specific Runs",
            x: 74,
            y: 46,
            dateOrPeriod: "Inter-Institutional & Social",
            keywords: ["Extra + Murus", "SGFI / CBSE Clusters", "Health Run", "Run for Fun & Unity"],
            primarySource: "CBSE Clusters & Community Sports Initiatives",
            examSummary:
              "Extramurals ('outside the walls') pit school teams against other institutions (CBSE Clusters, SGFI) to elevate elite standards. Specific programmes—Sports Day, Health Run, Run for Fun, and Run for Unity—spread community fitness and social harmony.",
            hinglishHook: "Extra = Outside walls (Inter-School / CBSE Clusters) -> High skill standard; Community = Health Run, Run for Unity!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe1-7",
            hotspotId: "hs-pe1-intra",
            highlightTag: "Intramurals (Mass Play)",
            hinglishText:
              "Latin word 'Intra' yaani inside aur 'Murus' yaani walls! School ke andar Inter-House matches Intramurals hain — inka goal har bacche ko khelne ka mauka dena aur talent spot karna hai!",
          },
          {
            id: "cue-pe1-8",
            hotspotId: "hs-pe1-extra",
            highlightTag: "Extramurals & Social Runs",
            hinglishText:
              "Extramurals school ki walls ke bahar inter-school ya CBSE Clusters level par hote hain taaki skill standard badhe! Saath hi Health Run, Run for Fun aur Run for Unity community awareness badhate hain.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Intramural vs Extramural", definition: "Intramural = inside institution walls for mass participation; Extramural = inter-institutional competition for higher skill standards." },
          ],
          importantDates: [],
          primarySources: ["CBSE Specific Sports Programmes"],
          hinglishRecallHook: "Intra = Inside (All Students); Extra = Outside (Top School Team); Runs = Health/Fun/Unity!",
          fiveMarkBlueprint: {
            question: "Differentiate between Intramural and Extramural tournaments and state the objectives of Specific Sports Programmes.",
            intro: "School and community sports balance universal recreation with competitive excellence.",
            points: [
              "Origin & Scope: Intramurals occur within one campus ('intra murus'); Extramurals connect multiple schools/colleges ('extra murus').",
              "Objectives of Intramurals: Opportunity for every student, physical recreation, house spirit, and leadership.",
              "Objectives of Extramurals: Raising technical playing standards, sportsmanship across regions, and talent exposure.",
              "Specific Sports Programmes: Sports Day, Health Runs, Run for Fun, Run for Specific Cause, and Run for Unity.",
              "Social Value: Promotes preventive health, national integration, and charitable awareness.",
            ],
            conclusion: "Together, they foster both lifelong fitness and competitive sports culture.",
          },
        },
      },
    ],
  },
  {
    id: "pe-2",
    subjectId: "pe",
    bookPart: "I",
    bookLabel: "CBSE Code 048 · Unit I–V",
    chapterNumber: 2,
    title: "Children and Women in Sports",
    period: "Unit II",
    overview: "Postural deformities (Kyphosis, Lordosis, Scoliosis, Knock Knees, Flat Foot) & Female Athlete Triad.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-2"],
  },
  {
    id: "pe-3",
    subjectId: "pe",
    bookPart: "I",
    bookLabel: "CBSE Code 048 · Unit I–V",
    chapterNumber: 3,
    title: "Yoga as Preventive Measure for Lifestyle Disease",
    period: "Unit III · Therapeutic Asanas",
    overview: "Asana procedures, benefits & contraindications for Obesity, Diabetes, Asthma & Hypertension.",
    isLoaded: true,
    topics: [
      {
        id: "pe3-obesity",
        number: 1,
        title: "Obesity: Tadasana, Katichakrasana & Ardha Matsyendrasana",
        subtitle: "BMI > 30 Prevention, Digestive Fire & Contraindications",
        timeframe: "Lifestyle Disorder 1",
        sceneKey: "pe-yoga-obesity",
        hotspots: [
          {
            id: "hs-pe3-vajra",
            label: "Vajrasana & Ardha Matsyendrasana",
            x: 28,
            y: 44,
            dateOrPeriod: "Sitting Asanas for Obesity",
            keywords: ["BMI >= 30", "Vajrasana (After Meals)", "Half Spinal Twist", "Belly Fat"],
            primarySource: "CBSE Unit III Therapeutic Yoga Guidelines",
            examSummary:
              "Obesity (BMI >= 30) raises cardiac and diabetes risks. Vajrasana (only asana safe right after meals) improves digestion, while Ardha Matsyendrasana (half spinal twist) massages abdominal organs, tones waist muscles, and boosts liver/pancreas efficiency.",
            hinglishHook: "Obesity Trick: BMI >= 30! Vajrasana khane ke baad bhi kar sakte hain + Ardha Matsyendrasana trims belly/waist!",
          },
          {
            id: "hs-pe3-contra-obesity",
            label: "Key Contraindications (Avoid If...)",
            x: 74,
            y: 48,
            dateOrPeriod: "Safety Rules",
            keywords: ["Knee/Ankle Injury (Avoid Vajrasana)", "Peptic Ulcer / Hernia", "Pregnancy / Slip Disc"],
            primarySource: "CBSE Yoga Contraindications Checklist",
            examSummary:
              "Every board exam question checks contraindications: avoid Vajrasana with severe knee pain/piles, and avoid Ardha Matsyendrasana or Dhanurasana during pregnancy, hernia, peptic ulcers, or slip disc.",
            hinglishHook: "Exam Rule: Har asana ke saath 2 contraindications zaroor likho — Knee pain, Hernia, Pregnancy, Slip Disc!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe3-1",
            hotspotId: "hs-pe3-vajra",
            highlightTag: "Obesity Asanas",
            hinglishText:
              "Unit 3 ka sabse scoring topic: Obesity yaani BMI 30 ya usse zyada! Iske liye Tadasana, Katichakrasana, Vajrasana aur Ardha Matsyendrasana best hain — aur Vajrasana toh khana khane ke turant baad bhi kiya ja sakta hai!",
          },
          {
            id: "cue-pe3-2",
            hotspotId: "hs-pe3-contra-obesity",
            highlightTag: "Safety Contraindications",
            hinglishText:
              "Exam mein full marks ke liye Contraindications mat bhoolna! Knee injury ya piles mein Vajrasana avoid karo, aur hernia, peptic ulcer ya pregnancy mein twisting asanas mat karo.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Obesity (BMI >= 30)", definition: "Excessive body fat accumulation (WHO BMI >= 30) increasing risk of hypertension and diabetes." },
            { term: "Vajrasana", definition: "Diamond/Thunderbolt kneeling pose; uniquely aids digestion even immediately after meals." },
          ],
          importantDates: [],
          primarySources: ["WHO BMI Scale & CBSE Yoga Protocol"],
          hinglishRecallHook: "Obesity = BMI 30+ -> Vajrasana (after meals!) + Ardha Matsyendrasana + Dhanurasana.",
          fiveMarkBlueprint: {
            question: "Describe the procedure, benefits, and contraindications of any two asanas recommended for managing Obesity.",
            intro: "Obesity (BMI ≥ 30) is a leading lifestyle disorder preventable through regular yogic asanas.",
            points: [
              "Vajrasana (Procedure): Kneel with big toes touching and heels apart; sit comfortably between heels with spine erect and hands on knees.",
              "Vajrasana Benefits & Caution: Boosts digestion and pelvic blood flow; avoid in acute knee/ankle arthritis or piles.",
              "Ardha Matsyendrasana (Procedure): Sit with left heel tucked under right hip, cross right foot over left knee, twist torso right holding left foot.",
              "Ardha Matsyendrasana Benefits: Tones waist, stretches spine, stimulates liver/kidneys, and relieves constipation.",
              "Contraindications: Avoid during pregnancy, menstruation, peptic ulcer, or spinal slip disc.",
            ],
            conclusion: "Consistent practice alongside balanced nutrition safely reduces abdominal adiposity.",
          },
        },
      },
      {
        id: "pe3-diabetes",
        number: 2,
        title: "Diabetes: Bhujangasana & Paschimottanasana",
        subtitle: "Pancreatic Beta-Cell Stimulation & Blood Sugar Regulation",
        timeframe: "Lifestyle Disorder 2",
        sceneKey: "pe-yoga-diabetes",
        hotspots: [
          {
            id: "hs-pe3-bhujanga",
            label: "Bhujangasana (Cobra) & Mandukasana",
            x: 28,
            y: 44,
            dateOrPeriod: "Pancreatic Stimulation",
            keywords: ["Insulin Secretion", "Beta Cells of Pancreas", "Bhujangasana", "Paschimottanasana"],
            primarySource: "CBSE Diabetes Preventive Asana Protocol",
            examSummary:
              "Diabetes occurs when the pancreas fails to produce sufficient insulin or cells resist it. Bhujangasana (Cobra pose), Mandukasana (Frog pose), and Paschimottanasana (Seated forward bend) gently compress and stretch the pancreas, stimulating beta cells to regulate blood glucose.",
            hinglishHook: "Diabetes = Insulin/Pancreas issue -> Cobra (Bhujangasana) + Forward Bend (Paschimottanasana) pancreas ko stimulate karte hain!",
          },
          {
            id: "hs-pe3-contra-diabetes",
            label: "Procedure & Contraindications",
            x: 74,
            y: 48,
            dateOrPeriod: "Inhale Up / Exhale Forward",
            keywords: ["Inhale Lifting Chest", "Avoid in Hernia/Back Injury", "Sciatica Caution"],
            primarySource: "Yogic Breathing & Safety Alignment",
            examSummary:
              "In Bhujangasana, lie prone and inhale while raising head and chest up to navel. Avoid in hernia, severe back injury, or recent abdominal surgery. Avoid Paschimottanasana in acute sciatica or slip disc.",
            hinglishHook: "Breathing Rule: Bhujangasana mein Inhale karte hue chest upar; Paschimottanasana mein Exhale karte hue aage jhuko!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe3-3",
            hotspotId: "hs-pe3-bhujanga",
            highlightTag: "Pancreas & Insulin",
            hinglishText:
              "Diabetes tab hoti hai jab pancreas enough insulin nahi banata! Iske liye Bhujangasana yaani Cobra pose aur Paschimottanasana best hain — yeh dono abdominal pressure se pancreatic beta cells ko activate karte hain.",
          },
          {
            id: "cue-pe3-4",
            hotspotId: "hs-pe3-contra-diabetes",
            highlightTag: "Breathing & Cautions",
            hinglishText:
              "Bhujangasana mein pet ke bal let kar inhale karte hue chest upar uthate hain — par hernia, pregnancy ya severe back injury mein isse avoid karna chahiye!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Bhujangasana (Cobra Pose)", definition: "Prone backbend lifting head and torso up to the navel while inhaling; strengthens spine and stimulates pancreas." },
            { term: "Paschimottanasana", definition: "Seated forward bend stretching hamstrings and compressing abdomen to aid insulin sensitivity." },
          ],
          importantDates: [],
          primarySources: ["CBSE Unit III Diabetes Yoga Module"],
          hinglishRecallHook: "Diabetes = Pancreas/Insulin -> B-P-M: Bhujangasana, Paschimottanasana, Mandukasana!",
          fiveMarkBlueprint: {
            question: "Explain how Bhujangasana and Paschimottanasana help prevent and manage Diabetes.",
            intro: "Diabetes mellitus is a metabolic disorder characterized by elevated blood sugar due to insulin deficiency or resistance.",
            points: [
              "Bhujangasana Procedure: Lie prone, place palms beside chest, inhale and lift head/chest smoothly while keeping navel grounded.",
              "Pancreatic Benefit: Improves blood circulation to abdominal organs and stimulates insulin-producing beta cells.",
              "Paschimottanasana Procedure: Sit with legs stretched straight, exhale and bend forward to hold big toes while resting forehead near knees.",
              "Metabolic Effect: Reduces visceral fat, lowers stress cortisol, and regulates glucose metabolism.",
              "Contraindications: Avoid both in hernia, recent abdominal surgery, pregnancy, and acute slip disc/sciatica.",
            ],
            conclusion: "Regular yogic practice complements medical management of Type-2 diabetes.",
          },
        },
      },
      {
        id: "pe3-asthma",
        number: 3,
        title: "Asthma: Gomukhasana, Matsyasana & Anulom-Vilom",
        subtitle: "Expanding Thoracic Cavity & Clearing Bronchial Airways",
        timeframe: "Lifestyle Disorder 3",
        sceneKey: "pe-yoga-asthma",
        hotspots: [
          {
            id: "hs-pe3-gomukha",
            label: "Gomukhasana & Matsyasana (Chest Openers)",
            x: 28,
            y: 44,
            dateOrPeriod: "Respiratory Expansion",
            keywords: ["Lung Capacity", "Thoracic Expansion", "Gomukhasana (Cow Face)", "Matsyasana (Fish)"],
            primarySource: "CBSE Asthma Preventive Asana Protocol",
            examSummary:
              "Asthma narrows and inflames airways causing wheezing and shortness of breath. Chest-opening poses like Gomukhasana (Cow Face), Matsyasana (Fish pose), and Chakrasana expand the thoracic cage, strengthen intercostal muscles, and increase vital lung capacity.",
            hinglishHook: "Asthma = Airways narrow -> Chest Openers chahiye! Gomukhasana + Matsyasana (Fish) + Anulom-Vilom!",
          },
          {
            id: "hs-pe3-pranayama",
            label: "Anulom-Vilom & Contraindications",
            x: 74,
            y: 48,
            dateOrPeriod: "Breath Control",
            keywords: ["Alternate Nostril Breathing", "Shoulder/Neck Injury Caution", "High BP Caution"],
            primarySource: "Pranayama & Safety Notes",
            examSummary:
              "Anulom-Vilom pranayama calms parasympathetic triggers of asthma attacks. Avoid Matsyasana in severe cervical spondylitis, migraine, or high blood pressure; avoid Gomukhasana in frozen shoulder or acute knee pain.",
            hinglishHook: "Safety Alert: Cervical/High BP mein Matsyasana mat karo; Knee/Shoulder injury mein Gomukhasana avoid karo!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe3-5",
            hotspotId: "hs-pe3-gomukha",
            highlightTag: "Lung Expansion",
            hinglishText:
              "Asthma mein airways swell aur narrow ho jaati hain! Iske liye chest-opening asanas best hain: Gomukhasana (Cow Face pose) aur Matsyasana (Fish pose) — yeh chest cavity expand karke lung capacity badhate hain!",
          },
          {
            id: "cue-pe3-6",
            hotspotId: "hs-pe3-pranayama",
            highlightTag: "Anulom-Vilom & Cautions",
            hinglishText:
              "Saath mein Anulom-Vilom pranayama breathing calm karta hai. Bas dhyan rakho: high blood pressure ya cervical spondylitis mein Matsyasana skip karna hota hai.",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Matsyasana (Fish Pose)", definition: "Supine chest-opener resting crown of head lightly on floor; expands ribs and relieves bronchial congestion." },
            { term: "Anulom-Vilom", definition: "Alternate-nostril pranayama balancing autonomic nervous system and respiratory rhythm." },
          ],
          importantDates: [],
          primarySources: ["CBSE Unit III Asthma Prevention Guidelines"],
          hinglishRecallHook: "Asthma = Chest Openers -> Go-Mat-Anu (Gomukhasana, Matsyasana, Anulom-Vilom)!",
          fiveMarkBlueprint: {
            question: "Detail the yogic management of Asthma through Gomukhasana and Matsyasana.",
            intro: "Asthma causes chronic airway inflammation, wheezing, and breathlessness that chest-expanding yoga helps alleviate.",
            points: [
              "Gomukhasana Procedure: Stack knees in front, reach one arm over shoulder and other behind back to clasp fingers.",
              "Gomukhasana Benefits: Opens chest and shoulders, correcting slouching posture that restricts breathing.",
              "Matsyasana Procedure: Sit in Padmasana (or straight legs), recline backward arching chest upward so crown touches mat.",
              "Respiratory Benefit: Stretches intercostal muscles, expands alveoli capacity, and calms stress-triggered bronchospasm via Anulom-Vilom.",
              "Contraindications: Avoid Matsyasana in cervical spondylitis/high BP; avoid Gomukhasana in severe knee or shoulder injuries.",
            ],
            conclusion: "Regular practice improves respiratory endurance and reduces frequency of mild asthma episodes.",
          },
        },
      },
      {
        id: "pe3-hypertension",
        number: 4,
        title: "Hypertension: Tadasana, Shavasana & Nadi Shodhana",
        subtitle: "Lowering Systolic/Diastolic Pressure (>140/90 mmHg) Safely",
        timeframe: "Lifestyle Disorder 4",
        sceneKey: "pe-yoga-hypertension",
        hotspots: [
          {
            id: "hs-pe3-shavasana",
            label: "Tadasana & Shavasana (Corpse Pose)",
            x: 30,
            y: 44,
            dateOrPeriod: "120/80 Normal vs >140/90 High",
            keywords: ["120/80 mmHg", "Shavasana (Deep Relaxation)", "Tadasana", "Nadi Shodhana"],
            primarySource: "CBSE Hypertension Management Unit",
            examSummary:
              "Hypertension occurs when blood pressure persistently exceeds 140/90 mmHg (normal: 120/80 mmHg). Gentle grounding poses like Tadasana, Ardha Halasana, Makarasana, and Shavasana slow heart rate, release muscular tension, and lower sympathetic stress.",
            hinglishHook: "Normal BP = 120/80 mmHg! High BP mein fast/inverted poses nahi — calm Shavasana, Tadasana & Makarasana karo!",
          },
          {
            id: "hs-pe3-contra-bp",
            label: "Never Hold Breath or Invert",
            x: 74,
            y: 48,
            dateOrPeriod: "Critical Safety Rule",
            keywords: ["Avoid Headstands", "No Breath Retention (Kumbhaka)", "Avoid Low BP Caution"],
            primarySource: "Medical Caution for Hypertensive Practitioners",
            examSummary:
              "Crucial exam distinction: patients with hypertension must avoid inversions (Sirsasana/Sarvangasana) and forceful breath retention (Kumbhaka), sticking instead to slow nasal breathing (Sheetali / Nadi Shodhana) and restorative relaxation.",
            hinglishHook: "Golden Rule for High BP: No Inversions, No forceful breath-holding — sirf slow rhythmic relaxation!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe3-7",
            hotspotId: "hs-pe3-shavasana",
            highlightTag: "BP Control Asanas",
            hinglishText:
              "Normal blood pressure 120 by 80 mmHg hota hai — jab yeh 140 by 90 se upar rahe toh Hypertension kehte hain! Iske liye Tadasana, Makarasana aur Shavasana best hain jo heart rate aur stress ko shant karte hain.",
          },
          {
            id: "cue-pe3-8",
            hotspotId: "hs-pe3-contra-bp",
            highlightTag: "Safety Warning",
            hinglishText:
              "Ek critical caution yaad rakhna: High BP patients ko Headstand jaise inverted poses aur forceful breath-holding bilkul nahi karni chahiye — slow Nadi Shodhana aur Shavasana sabse safe hain!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Hypertension", definition: "Chronic elevation of arterial blood pressure above 140/90 mmHg (normal: 120/80 mmHg)." },
            { term: "Shavasana", definition: "Restorative supine relaxation pose synchronizing slow diaphragmatic breathing to lower heart rate and anxiety." },
          ],
          importantDates: [],
          primarySources: ["CBSE Unit III Hypertension Protocol"],
          hinglishRecallHook: "BP > 140/90 -> Calm poses: Tadasana, Shavasana, Makarasana; NO inversions or Kumbhaka!",
          fiveMarkBlueprint: {
            question: "What is Hypertension? Explain how Tadasana and Shavasana help regulate high blood pressure.",
            intro: "Hypertension refers to persistent arterial blood pressure above 140/90 mmHg, often driven by chronic stress and sedentary habits.",
            points: [
              "Tadasana Procedure: Stand upright with feet together, interlock fingers overhead, stretch gently onto toes while inhaling smoothly.",
              "Tadasana Benefits: Improves posture, peripheral circulation, and nervous balance (avoid standing on toes in severe vertigo/low BP).",
              "Shavasana Procedure: Lie supine with legs apart, arms relaxed palms up, and practice slow mindful belly breathing for 5–10 minutes.",
              "Physiological Effect: Activates parasympathetic relaxation response, lowering cortisol, heart rate, and vascular resistance.",
              "Strict Precautions: Hypertensive individuals must avoid sudden inversions and forceful breath holding.",
            ],
            conclusion: "Restorative yoga provides a drug-free daily buffer against stress-induced hypertension.",
          },
        },
      },
      {
        id: "pe3-backpain",
        number: 5,
        title: "Back Pain & Arthritis: Tadasana, Vakrasana & Bhujangasana",
        subtitle: "Spinal Mobility, Core Strength & Contraindications",
        timeframe: "Lifestyle Disorder 5",
        sceneKey: "pe-biomech",
        hotspots: [
          {
            id: "hs-pe3-back-asanas",
            label: "Tadasana, Ardha Matsyendrasana & Vakrasana",
            x: 20,
            y: 50,
            dateOrPeriod: "Spinal Decompression",
            keywords: ["Tadasana", "Vakrasana (Twisted Pose)", "Bhujangasana", "Gomukhasana"],
            primarySource: "CBSE Unit III Back Pain & Arthritis Protocol",
            examSummary:
              "Sedentary desk habits and weak core muscles trigger chronic back pain and joint stiffness. Gentle spinal extensions (Bhujangasana, Shalabhasana, Tadasana) and seated twists (Vakrasana, Ardha Matsyendrasana) realign vertebrae and lubricate synovial joints.",
            hinglishHook: "Back Pain Trio: Tadasana (stretch) + Vakrasana (twist) + Bhujangasana (extension)!",
          },
          {
            id: "hs-pe3-back-benefit",
            label: "Postural Mechanics & Core Support",
            x: 50,
            y: 19,
            dateOrPeriod: "Ergonomic Recovery",
            keywords: ["Disc Decompression", "Sciatica Relief", "Joint Flexibility", "Hamstring Stretch"],
            primarySource: "CBSE Therapeutic Benefits for Lumbar Strain",
            examSummary:
              "Standing vertical extensions lengthen compressed intervertebral discs, while gentle prone extensions strengthen paraspinal erector muscles to support posture and reduce arthritis stiffness.",
            hinglishHook: "Yoga spine discs ko decompress karta hai aur back muscles ko strong support deta hai!",
          },
          {
            id: "hs-pe3-back-contra",
            label: "Back Pain Safety Contraindications",
            x: 80,
            y: 50,
            dateOrPeriod: "Avoid Acute Strain",
            keywords: ["Avoid Deep Forward Bends", "No Sudden Jerks", "Slip Disc Caution", "Pregnancy Caution"],
            primarySource: "Unit III Preventive Precautions",
            examSummary:
              "Patients with acute slip disc, recent spinal surgery, abdominal hernia, or severe arthritis inflammation must avoid deep twisting or aggressive backward arches without medical clearance.",
            hinglishHook: "Alert: Acute slip disc ya hernia mein deep twists (Vakrasana) aur heavy back-bends avoid karo!",
          },
        ],
        narrationCues: [
          {
            id: "cue-pe3-9",
            hotspotId: "hs-pe3-back-asanas",
            highlightTag: "Back Pain & Arthritis",
            hinglishText:
              "Unit 3 ka fifth lifestyle disorder hai Back Pain aur Arthritis! Iske liye Tadasana, Vakrasana, Ardha Matsyendrasana aur Bhujangasana spine flexibility aur posture restore karte hain.",
          },
          {
            id: "cue-pe3-10",
            hotspotId: "hs-pe3-back-benefit",
            highlightTag: "Spinal Decompression",
            hinglishText:
              "Yeh asanas spine ke discs ko gentle space dete hain, back muscles strong banate hain aur joints ki stiffness kam karte hain.",
          },
          {
            id: "cue-pe3-11",
            hotspotId: "hs-pe3-back-contra",
            highlightTag: "Precautions",
            hinglishText:
              "Bas yaad rakhna — acute slip disc, recent surgery ya abdominal hernia mein deep spinal twists aur sudden jerks bilkul avoid karein!",
          },
        ],
        examNotes: {
          keyTerms: [
            { term: "Vakrasana", definition: "Simplified seated half-spinal twist improving vertebral flexibility and relieving back stiffness." },
            { term: "Arthritis", definition: "Joint inflammation causing pain and stiffness alleviated by low-impact joint-mobilising asanas." },
          ],
          importantDates: [],
          primarySources: ["CBSE Unit III Back Pain & Arthritis Module"],
          hinglishRecallHook: "Back Pain = Tadasana + Vakrasana + Bhujangasana; Avoid in acute slip disc/hernia!",
          fiveMarkBlueprint: {
            question: "Explain the causes of Back Pain and describe how Bhujangasana and Vakrasana help relieve it.",
            intro: "Chronic back pain stems from poor sitting posture, weak core muscles, obesity, and prolonged desk strain.",
            points: [
              "Vakrasana Procedure: Sit with legs extended, bend one knee beside the opposite knee, twist torso gently looking over shoulder.",
              "Vakrasana Benefit: Releases spinal stiffness, tones abdominal muscles, and improves hip mobility.",
              "Bhujangasana Procedure: Lie prone and gently raise head and chest on inhalation while keeping navel low.",
              "Spinal Strength: Strengthens lumbar muscles, decompresses discs, and counters forward-slouch strain.",
              "Contraindications: Avoid both in acute slipped disc, abdominal hernia, recent back surgery, and pregnancy.",
            ],
            conclusion: "Consistent gentle yoga paired with ergonomic posture prevents recurring spinal pain.",
          },
        },
      },
    ],
  },
  {
    id: "pe-4",
    subjectId: "pe",
    bookPart: "I",
    bookLabel: "CBSE Code 048 · Unit I–V",
    chapterNumber: 4,
    title: "Physical Education and Sports for CWSN",
    period: "Unit IV · Inclusive Sports",
    overview: "Paralympics, Deaflympics, Special Olympics, classification, and strategies for adaptive physical activity.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-4"],
  },
  {
    id: "pe-5",
    subjectId: "pe",
    bookPart: "I",
    bookLabel: "CBSE Code 048 · Unit I–V",
    chapterNumber: 5,
    title: "Sports and Nutrition",
    period: "Unit V",
    overview: "Macro & micronutrients, nutritive vs non-nutritive diet components, healthy weight & eating for weight control.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-5"],
  },
  {
    id: "pe-6",
    subjectId: "pe",
    bookPart: "II",
    bookLabel: "CBSE Code 048 · Unit VI–X",
    chapterNumber: 6,
    title: "Test and Measurement in Sports",
    period: "Unit VI",
    overview: "SAI Khelo India Fitness Test, Flamingo Balance, Harvard Step Test, and Rikli & Jones Senior Citizen Test.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-6"],
  },
  {
    id: "pe-7",
    subjectId: "pe",
    bookPart: "II",
    bookLabel: "CBSE Code 048 · Unit VI–X",
    chapterNumber: 7,
    title: "Physiology and Injuries in Sports",
    period: "Unit VII",
    overview: "Exercise effects on cardio-respiratory/muscular systems, soft-tissue & bone injuries (PRICE protocol).",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-7"],
  },
  {
    id: "pe-8",
    subjectId: "pe",
    bookPart: "II",
    bookLabel: "CBSE Code 048 · Unit VI–X",
    chapterNumber: 8,
    title: "Biomechanics and Sports",
    period: "Unit VIII · Levers & Newton",
    overview: "Newton's Laws of Motion, Class I/II/III anatomical levers, equilibrium, friction, and projectile trajectory.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-8"],
  },
  {
    id: "pe-9",
    subjectId: "pe",
    bookPart: "II",
    bookLabel: "CBSE Code 048 · Unit VI–X",
    chapterNumber: 9,
    title: "Psychology and Sports",
    period: "Unit IX",
    overview: "Big Five personality, Sheldon somatotypes, intrinsic/extrinsic motivation, exercise adherence & aggression.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-9"],
  },
  {
    id: "pe-10",
    subjectId: "pe",
    bookPart: "II",
    bookLabel: "CBSE Code 048 · Unit VI–X",
    chapterNumber: 10,
    title: "Training in Sports",
    period: "Unit X · Cycles & Methods",
    overview: "Macro/Meso/Micro training cycles, isotonic/isometric/isokinetic strength, Fartlek endurance & circuit training.",
    isLoaded: true,
    topics: PHYSICAL_ED_REMAINING_TOPICS["pe-10"],
  },
];
