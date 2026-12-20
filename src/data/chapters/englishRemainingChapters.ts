import type { Topic } from "../../types/history";
import { buildTopicsFromSpecs } from "./chapterFactory";

export const ENGLISH_REMAINING_TOPICS: Record<string, Topic[]> = {
  "eng-2": buildTopicsFromSpecs([
    {
      id: "eng2-t1-duty",
      number: 1,
      title: "Dusk at the Window: Memory, Abuse & Promise",
      subtitle: "Dubliners paralysis, dust/cretonne, abusive father & mother's deathbed vow",
      timeframe: "Short Story · Opening Movement",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng2-window",
          label: "The Dusty Cretonne & Changing Dublin Street",
          dateOrPeriod: "Setting & Symbolism",
          keywords: ["Odour of Dusty Cretonne", "Broken Harmonium", "Fading Childhood Fields", "Catholic Belfast / Ernest"],
          primarySource: "Opening lines: 'She sat at the window watching the evening invade the avenue'",
          examSummary:
            "Nineteen-year-old Eveline Hill sits watching dusk invade a changing Dublin street, inhaling the 'odour of dusty cretonne'. Childhood playmates grew up or died (Ernest dead, mother dead, brother Harry away), leaving only stifling domestic monotony.",
          hinglishHook: "Opening image = Dusty cretonne (choking stagnation) + Invading evening (fear of unknown)!",
          narrationTag: "Dusk & Stagnation",
          hinglishNarration:
            "James Joyce ki story 'Eveline' ek suffocating evening se shuru hoti hai! Nineteen-year-old Eveline window par baithi 'odour of dusty cretonne' mehsoos karti hai — jo uski stuck aur dusty Dublin life ka symbol hai.",
        },
        {
          id: "hs-eng2-father",
          label: "Drudge at the Stores & Tyrannical Father",
          dateOrPeriod: "Domestic Oppression",
          keywords: ["Miss Gavan at the Stores", "Father's Saturday Wages", "Palpitations", "Two Young Children"],
          primarySource: "Eveline's fear of her father's violence and financial extraction",
          examSummary:
            "Eveline endures public humiliation from Miss Gavan at the Stores and hands her meagre wages (seven shillings) to an increasingly violent, drunken father, caring alone for two younger children after Ernest died and Harry travelled.",
          hinglishHook: "Double trap: Office mein Miss Gavan ki daant, aur ghar par abusive father jo salary cheen leta hai!",
          narrationTag: "Patriarchal Trap",
          hinglishNarration:
            "Eveline har side se trapped hai: Stores mein Miss Gavan taunts maarti hain, aur ghar par uska father uski poori salary le leta hai aur usse bully karta hai!",
        },
        {
          id: "hs-eng2-promise",
          label: "Promise to Her Dying Mother & Street Organ",
          dateOrPeriod: "Conflict of Duty",
          keywords: ["Keep the Home Together", "'Derevaun Seraun!'", "Organ Player's Air", "Foolish Sacrifice"],
          primarySource: "Mother's pitiful final refrain: 'Derevaun Seraun!'",
          examSummary:
            "Holding farewell letters for Harry and her father, Eveline recalls her promise to keep the home together. Yet a street-organ melody triggers memories of her mother's tragic, 'commonplace sacrifices closing in final craziness'—urging her to flee.",
          hinglishHook: "Street organ = Turning point! Yaad aaya mom ki sacrifices ended in craziness ('Derevaun Seraun!')!",
          narrationTag: "Mother's Warning",
          hinglishNarration:
            "Jab bahar street organ bajta hai, Eveline ko apni mother ke aakhri words 'Derevaun Seraun!' yaad aate hain — mom ki sacrifices ne unhe sirf craziness di, aur woh escape karne ki than leti hai!",
        },
      ],
      keyTerms: [
        { term: "Odour of Dusty Cretonne", definition: "Sensory motif symbolizing suffocating domestic paralysis, decay, and unchanging poverty in Dublin." },
        { term: "Paralysis (Dubliners)", definition: "Recurring Joycean theme of emotional, moral, and social inertia preventing characters from seizing freedom." },
      ],
      importantDates: [
        { date: "1904 / 1914", event: "'Eveline' written (1904) and published in James Joyce's Dubliners (1914)" },
      ],
      primarySources: ["James Joyce — Dubliners ('Eveline')"],
      hinglishRecallHook: "Dusty Cretonne + Father's abuse + Mom's 'Derevaun Seraun' -> Moment of courage!",
      fiveMarkQuestion: "Analyse the internal conflict that Eveline experiences while sitting at the window before leaving for the quay.",
      fiveMarkIntro: "In 'Eveline', James Joyce portrays a young Dublin woman torn between suffocating filial duty and desperate hope for a new life.",
      fiveMarkPoints: [
        "Stifling Atmosphere: The 'odour of dusty cretonne' and yellowing photograph embody emotional stagnation in her father's house.",
        "Workplace & Home Suffering: Scolded by Miss Gavan at the Stores and bullied out of her wages by her violent father.",
        "Familiar Comforts: Yet home guarantees shelter, food, and familiar faces she hesitates to abandon.",
        "Filial Guilt: Her deathbed vow to her mother to 'keep the home together as long as she could' pulls her backward.",
        "Epiphany of Fear: Hearing the Italian street organ reminds her of her mother's 'final craziness', pushing her briefly to choose escape.",
      ],
      fiveMarkConclusion: "Her hesitation reveals how fear of the unknown and internalized duty paralyse oppressed women.",
    },
    {
      id: "eng2-t2-frank",
      number: 2,
      title: "Frank, Buenos Aires & Paralysis at the North Wall",
      subtitle: "'All the seas of the world tumbled about her heart' — Iron railing climax",
      timeframe: "Short Story · Climax",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng2-frank",
          label: "Frank: Sailor, Balfe's Opera & 'Good Airs'",
          dateOrPeriod: "Promise of Freedom",
          keywords: ["Buenos Aires ('Good Airs')", "The Bohemian Girl", "Kind, Manly, Open-Hearted", "Father's Ban"],
          primarySource: "Eveline's memories of courtship with Frank",
          examSummary:
            "Frank—a kind, manly, open-hearted sailor with stories of the Patagonia and Strauss/Balfe's 'Bohemian Girl'—offers marriage and a home in Buenos Aires ('good airs'). After her father forbids the match ('I know these sailor chaps'), they meet secretly.",
          hinglishHook: "Frank = Warmth, Music & Buenos Aires ('Good Airs') vs Father's rigid control!",
          narrationTag: "Frank's Escape Offer",
          hinglishNarration:
            "Frank ek open-hearted sailor hai jo Eveline ko respect aur music deta hai, aur Buenos Aires mein nayi zindagi offer karta hai — par father 'I know these sailor chaps' keh kar unhe rok dete hain!",
        },
        {
          id: "hs-eng2-quay",
          label: "Panic at the North Wall Station",
          dateOrPeriod: "Harbour Climax",
          keywords: ["Black Mass of Boat", "Mournful Whistle", "All the Seas of the World", "Drowning Imagery"],
          primarySource: "Climax at the North Wall ferry quay",
          examSummary:
            "Standing amid swaying soldiers and luggage at North Wall beside the 'black mass of the boat' with illuminated portholes, Eveline prays frantically for guidance. Instead of liberating her, ocean waves terrify her—feeling Frank 'would drown her'.",
          hinglishHook: "Quay Symbolism: Boat = 'Black mass', Whistle = 'Mournful', Sea = 'He would drown her'!",
          narrationTag: "Climax at North Wall",
          hinglishNarration:
            "North Wall station par achanak Eveline ko boat ek 'black mass' aur ship ki whistle mournful lagti hai! Use lagta hai Frank use save nahi karega balki samundar mein dubo dega ('He would drown her')!",
        },
        {
          id: "hs-eng2-iron",
          label: "Iron Railing & 'Helpless Animal' Ending",
          dateOrPeriod: "Anti-Epiphany",
          keywords: ["Clutched Iron in Frenzy", "'No! No! No!'", "Passive White Face", "No Sign of Love or Recognition"],
          primarySource: "Final image: 'Her eyes gave him no sign of love or farewell or recognition'",
          examSummary:
            "Gripping the cold iron railing in frenzy as Frank shouts 'Come!', Eveline cannot move a step. She turns her 'passive, helpless animal' face toward him without a flicker of love or farewell—trapped forever in Joycean paralysis.",
          hinglishHook: "Final Lines Golden Quote: 'Passive, like a helpless animal... no sign of love or farewell or recognition'!",
          narrationTag: "Helpless Animal Ending",
          hinglishNarration:
            "Ending chilling hai: Frank chillaata hai 'Come!', par Eveline iron railing pakad kar freeze ho jaati hai — aur uska face ek 'helpless animal' ki tarah bilkul blank, zero recognition deta hai!",
        },
      ],
      keyTerms: [
        { term: "Iron Railing Motif", definition: "Physical barrier symbolizing the invisible psychological prison holding Eveline inside her dead life." },
        { term: "'Helpless Animal'", definition: "Joyce's closing simile showing complete erasure of agency and spirit when fear defeats desire." },
      ],
      importantDates: [
        { date: "Early 20th C", event: "Mass Irish emigration through Dublin's North Wall quay" },
      ],
      primarySources: ["Closing passage of 'Eveline' (North Wall Quay)"],
      hinglishRecallHook: "Frank (Buenos Aires) -> Quay panic ('Black mass', 'drown her') -> Clutched iron -> 'Helpless animal'!",
      fiveMarkQuestion: "Why does Eveline ultimately fail to board the ship with Frank at the North Wall? Discuss Joyce's symbolism in the closing scene.",
      fiveMarkIntro: "The climax of 'Eveline' dramatizes the psychological victory of conditioned paralysis over romantic rescue.",
      fiveMarkPoints: [
        "Ambiguity of Escape: Unlike romanticized Buenos Aires ('good airs'), the harbour appears menacing—a 'black mass of the boat'.",
        "Drowning Terror: As 'all the seas of the world tumbled about her heart', fear replaces rational decision-making.",
        "Filial Guilt & Anxiety: Internalized terror of disobeying her father and breaking her mother's vow freezes her will.",
        "Cold Iron Railing: Her hands clutching the iron bars signify desperate clinging to familiar captivity.",
        "Dehumanized Closure: Her blank gaze ('like a helpless animal... no sign of love or farewell') captures total spiritual paralysis.",
      ],
      fiveMarkConclusion: "Joyce denies a neat fairytale escape to expose how societal repression maims human agency.",
    },
    {
      id: "eng2-t3-craft",
      number: 3,
      title: "Stream of Consciousness, Free Indirect Style & Themes",
      subtitle: "Interior perspective, Sensory motifs & Colonial Dublin stagnation",
      timeframe: "Modernist Narrative Technique",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng2-fis",
          label: "Free Indirect Discourse & Subjective Time",
          dateOrPeriod: "Modernist Prose",
          keywords: ["Third-Person Interiority", "Mental Flashbacks", "Fragmented Syntax", "No External Heroics"],
          primarySource: "Joyce's narrative blend of narrator voice and Eveline's thoughts",
          examSummary:
            "Joyce pioneers Free Indirect Discourse—third-person narration ('She sat at the window') seamlessly slipping into Eveline's emotional syntax ('Miss Gavan would be glad', 'What would they say of her in the Stores?'), compressing decades of trauma into minutes.",
          hinglishHook: "Technique = Free Indirect Style! Third-person narration mein seedha Eveline ke thoughts aur dar dikhte hain!",
          narrationTag: "Free Indirect Style",
          hinglishNarration:
            "Joyce ki writing style 'Free Indirect Discourse' hai — story third person mein hai par har sentence directly Eveline ki thinking aur anxiety ko voice deta hai!",
        },
        {
          id: "hs-eng2-themes",
          label: "Paralysis, Escape vs Duty & Emigration",
          dateOrPeriod: "Core CBSE Themes",
          keywords: ["Paralysis (Dubliners)", "Patriarchal Conditioning", "Illusion of Romance", "Economic Trap"],
          primarySource: "Theme integration across 'Eveline'",
          examSummary:
            "Beyond personal cowardice, 'Eveline' indicts 1900s Dublin's economic depression, patriarchal control, and religious guilt that crush women's self-worth. Frank himself remains slightly elusive—making freedom appear both alluring and risky.",
          hinglishHook: "Main Themes: Paralysis + Duty vs Desire + Female oppression in 1900s Dublin!",
          narrationTag: "Core Themes",
          hinglishNarration:
            "Exam essays mein 3 themes highlight karo: Spiritual Paralysis, Filial Duty vs Personal Desire, aur patriarchal Dublin mein working-class women ki captivity!",
        },
        {
          id: "hs-eng2-contrast",
          label: "Sensory Contrasts: Dusk/Dust vs Music/Sea",
          dateOrPeriod: "Imagery Pattern",
          keywords: ["Yellowing Print of Priest", "Broken Harmonium", "Italian Street Organ", "Illuminated Portholes"],
          primarySource: "Symbolic pairing of decaying home vs uncertain sea",
          examSummary:
            "Every household detail—dusty cretonne, yellowing priest print, broken harmonium—radiates decay, while music ('Bohemian Girl' vs tragic street organ) and sea imagery oscillate between liberation and drowning.",
          hinglishHook: "Decay Symbols = Dusty cretonne + Broken harmonium + Yellow photo vs Sea & Opera!",
          narrationTag: "Sensory Contrasts",
          hinglishNarration:
            "Har object meaningful hai: broken harmonium aur yellowing photo stagnant past dikhate hain, jabki sea aur music dangerous yet tempting freedom!",
        },
      ],
      keyTerms: [
        { term: "Free Indirect Discourse", definition: "Narrative technique fusing third-person reporting with first-person interior thoughts and cadence." },
        { term: "Broken Harmonium & Yellow Photo", definition: "Domestic objects signalling broken domestic harmony and forgotten promises." },
      ],
      importantDates: [
        { date: "1914 CE", event: "Dubliners published, establishing Modernist short fiction" },
      ],
      primarySources: ["Kaleidoscope Critical Notes on James Joyce"],
      hinglishRecallHook: "Free Indirect Style + Dublin Paralysis + Dusty/Broken Home vs Menacing Sea!",
      fiveMarkQuestion: "Discuss how James Joyce uses sensory imagery and narrative technique to depict 'paralysis' in 'Eveline'.",
      fiveMarkIntro: "'Eveline' stands as a compressed masterwork of early Modernist psychological fiction.",
      fiveMarkPoints: [
        "Free Indirect Interiority: Narration mirrors Eveline's swirling anxieties, swinging between memories of abuse and terror of departure.",
        "Sensory Stagnation: The smell of dusty cretonne, broken harmonium, and yellowing print immerse readers in claustrophobia.",
        "Acoustic Triggers: A distant street organ snaps her out of hesitation, only for the ship's mournful whistle to paralyse her anew.",
        "Drowning Sea Motif: Water transforms from promise ('Buenos Aires') into an overwhelming abyss threatening identity.",
        "Paralysis of Will: Her frozen stance against the iron railing indicts both patriarchal fear and Dublin's wider social inertia.",
      ],
      fiveMarkConclusion: "Joyce turns ordinary domestic details into haunting mirrors of emotional entrapment.",
    },
  ]),

  "eng-3": buildTopicsFromSpecs([
    {
      id: "eng3-t1-margolin",
      number: 1,
      title: "Dr. Solomon Margolin: Success, Guilt & Dual World",
      subtitle: "Polish Shtetl to Uptown New York, Wealthy Wife Gretl & Alienated Success",
      timeframe: "Short Story · Exposition",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng3-doc",
          label: "Sefardic Doctor's Uptown Triumph vs Empty Heart",
          dateOrPeriod: "New York Practice",
          keywords: ["Dr. Solomon Margolin", "Sencimin (Poland)", "West End Avenue", "Gretl (German Christian Wife)"],
          primarySource: "Opening portrait of Dr. Margolin's glittering New York life",
          examSummary:
            "Born in Polish shtetl Sencimin, brilliant physician Dr. Solomon Margolin now enjoys riches on New York's West End Avenue married to devoted German Christian Gretl—yet inwardly suffers survivor guilt and loneliness after his parents, sisters, and former lover perished in Hitler's Holocaust.",
          hinglishHook: "Solomon Margolin = Rich NY doctor + German wife Gretl, par dil Sencimin ke Holocaust ghosts mein atka hai!",
          narrationTag: "Margolin's Dual Life",
          hinglishNarration:
            "Isaac Bashevis Singer ki story mein Dr. Solomon Margolin New York mein super rich aur respected doctor hain, par unke andar apni Polish town Sencimin aur Holocaust mein khoyi family ka deep guilt zinda hai!",
        },
        {
          id: "hs-eng3-gretl",
          label: "Torn Loyalty: Gretl vs Sencimin Landsleit",
          dateOrPeriod: "Cultural Fracture",
          keywords: ["German Accent Pain", "Landsmanschaft Guests", "Sylvia & Childlessness", "Wounded Identity"],
          primarySource: "Margolin's inner conflict with Gretl and fellow survivors",
          examSummary:
            "Gretl converts to Judaism out of love, yet Margolin unconsciously recoils at her German accent and refuses to invite her to his Polish Jewish Landsleit (compatriots') Brownsville wedding—fearing old ghosts and awkwardness.",
          hinglishHook: "Gretl converts to keep peace, par uska German accent Solomon ko trauma yaad dilata hai!",
          narrationTag: "Cultural Alienation",
          hinglishNarration:
            "Gretl selfless aur caring hai aur Judaism adopt bhi karti hai, par Margolin ko uska German accent pain deta hai — isliye woh Brownsville wedding par akela jaana choose karta hai.",
        },
        {
          id: "hs-eng3-cab",
          label: "The Taxi Ride to Brownsville & Car Crash",
          dateOrPeriod: "Threshold Crossing",
          keywords: ["Black-Tie Tuxedo", "Traffic Collision", "Gash on Brow / Shaken", "Refusing Hospital"],
          primarySource: "Margolin's taxi accident en route to Brooklyn",
          examSummary:
            "Driving in black-tie attire toward Brownsville, Margolin's cab collides cleanly in traffic, leaving him dazed—yet he insists on walking into the wedding hall anyway, blurring the border between physical consciousness and ghostly memory.",
          hinglishHook: "Taxi Accident! Yahan se reality aur dream/spirit world blur hone lagti hai!",
          narrationTag: "Accident Threshold",
          hinglishNarration:
            "Brownsville jaate waqt unki taxi ka accident hota hai! Margolin shock mein hone ke baad bhi wedding hall pahunchte hain — aur yahin se story reality aur ghostly vision ke beech ghoomti hai.",
        },
      ],
      keyTerms: [
        { term: "Landsleit / Landsmanschaft", definition: "Immigrant mutual-aid societies uniting Jewish townspeople from the same Eastern European shtetl." },
        { term: "Holocaust Survivor Guilt", definition: "Lingering psychological anguish experienced by those who escaped Nazi extermination while loved ones perished." },
      ],
      importantDates: [
        { date: "Post-WWII", event: "Holocaust memory haunts displaced Yiddish-speaking immigrants in New York" },
      ],
      primarySources: ["Isaac Bashevis Singer — 'A Wedding in Brownsville'"],
      hinglishRecallHook: "Margolin (Rich NY doc) + Gretl (German wife) + Taxi Crash -> Enters surreal Brownsville wedding!",
      fiveMarkQuestion: "Explain Dr. Solomon Margolin's inner conflict between his American assimilation and his European past.",
      fiveMarkIntro: "Isaac Bashevis Singer's 'A Wedding in Brownsville' explores trauma, memory, and fractured identity among Holocaust survivors.",
      fiveMarkPoints: [
        "Material Success vs Spiritual Void: Though wealthy on New York's West End Avenue, Margolin feels spiritually uprooted.",
        "Survivor Guilt: Nearly his entire family and townsfolk from Sencimin perished under Nazi terror while he thrived safely in America.",
        "Alienation from Gretl: Though loyal and caring, his German-born wife unintentionally triggers painful wartime memories through her accent and manner.",
        "Ambivalence Toward Landsleit: Even among old Polish acquaintances, he feels superior by education yet bound by shared grief.",
        "Threshold Accident: The car crash before the wedding weakens rational boundaries, preparing his visionary encounter.",
      ],
      fiveMarkConclusion: "External assimilation cannot heal the buried wounds of historical catastrophe.",
    },
    {
      id: "eng3-t2-raizele",
      number: 2,
      title: "The Brownsville Hall & Encounter with Raizele",
      subtitle: "Morris Feitelzohn's irony, Chaotic feast & Spectral reunion with lost love",
      timeframe: "Short Story · Surreal Climax",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng3-hall",
          label: "Loud Reception Hall & Morris Feitelzohn",
          dateOrPeriod: "Living vs Dead Sencimin",
          keywords: ["Smorgasbord Chaos", "Morris Feitelzohn (Atheist Philosopher)", "Dishevelled Survivors", "'Everybody Knows Everything'"],
          primarySource: "Margolin meeting old townspeople and eccentric friend Feitelzohn",
          examSummary:
            "Inside the noisy wedding hall, Margolin feels stunned by ageing faces marked by camps and lost youth. His former mentor-rebel friend Morris Feitelzohn appears shockingly ragged, mocking life's absurdity.",
          hinglishHook: "Wedding hall mein old Polish neighbours + eccentric friend Feitelzohn -> Past zinda lagta hai!",
          narrationTag: "Hall of Ghosts",
          hinglishNarration:
            "Wedding hall ke shor-sharabe mein Margolin ko purane Sencimin survivors milte hain — aur unka old friend Morris Feitelzohn life aur existence par bizarre philosophical jokes karta hai.",
        },
        {
          id: "hs-eng3-raizele",
          label: "Meeting Raizele: Killed by Nazis or Living Ghost?",
          dateOrPeriod: "The Shocking Reunion",
          keywords: ["Raizele (Watchmaker's Daughter)", "First Love Lost in Sencimin", "'You Were Shot by the Nazis'", "Silent Recognition"],
          primarySource: "Margolin recognising Raizele across the noisy table",
          examSummary:
            "Amid the din, Margolin is thunderstruck by a woman resembling Raizele—his passionate adolescent sweetheart left behind in Poland and reportedly shot by the Nazis. Speaking softly, she whispers a haunting reversal: 'You are mistaken, Solomon... it wasn't I who was killed.'",
          hinglishHook: "Climax Twist: Raizele bolti hai 'I wasn't killed... YOU died long ago / Look at yourself!'",
          narrationTag: "Raizele's Apparition",
          hinglishNarration:
            "Tabhi Margolin ko apna first love Raizele dikhti hai jise Nazis ne maar diya tha! Jab woh shock se poochte hain, Raizele quietly kehti hai ki woh nahi, shayad khud Solomon apni soul kho chuka hai!",
        },
        {
          id: "hs-eng3-amnesia",
          label: "Mystical Wedding Ambiguity: Dream, Death or Madness?",
          dateOrPeriod: "Open Surreal Ending",
          keywords: ["Bride Resembles Raizele", "Unheard Music", "Spectral Reunion", "Blurred Reality"],
          primarySource: "Final hallucinatory vision of the wedding canopy",
          examSummary:
            "Singer ends on masterful ambiguity: was Margolin hallucinating from the cab collision, experiencing a dreamlike spiritual marriage with lost youth, or discovering he died in spirit long ago? In memory, grief and love transcend death.",
          hinglishHook: "Ambiguous Ending: Accident concussion OR Spiritual dream OR Survivors' guilt — past & present merge!",
          narrationTag: "Surreal Closure",
          hinglishNarration:
            "Story ka ending brilliant ambiguity chhodta hai: kya taxi crash ke baad Margolin ki rooh Raizele se mili ya yeh unke trauma ka psychological vision tha?",
        },
      ],
      keyTerms: [
        { term: "Raizele", definition: "Dr. Margolin's lost adolescent love in Poland whose sudden appearance blurs physical reality and spiritual memory." },
        { term: "Surreal Ambiguity", definition: "Singer's hallmark blending of realist Brooklyn detail with mystical Yiddish folklore and afterlife hints." },
      ],
      importantDates: [
        { date: "1964 CE", event: "Published in Isaac Bashevis Singer's Short Friday collection" },
      ],
      primarySources: ["Closing Encounter with Raizele"],
      hinglishRecallHook: "Brownsville Hall -> Feitelzohn -> Lost Love Raizele -> 'Was it accident shock or spectral reunion?'!",
      fiveMarkQuestion: "Discuss the significance of Margolin's encounter with Raizele and explain why Singer leaves the ending deliberately ambiguous.",
      fiveMarkIntro: "The surreal climax of 'A Wedding in Brownsville' transforms a noisy Brooklyn reception into an eerie reckoning with lost history.",
      fiveMarkPoints: [
        "Resurrection of Past: Raizele embodies everything Solomon abandoned when fleeing Poland—innocence, first love, and Sencimin heritage.",
        "Role Reversal: When Margolin says she was murdered by Nazis, she replies she survived—suggesting his assimilated American self is spiritually dead.",
        "Role of the Accident: The earlier taxi crash lets readers read the encounter either psychologically (concussion/guilt) or mystically.",
        "Feitelzohn's Irony: Bridges cynical atheism and spiritual yearning inside the chaotic wedding crowd.",
        "Power of Ambiguity: By refusing a literal explanation, Singer captures how trauma blurs memory, dream, and waking existence.",
      ],
      fiveMarkConclusion: "Ultimately, Brownsville's celebration becomes an elegy for a vanished European Jewish world.",
    },
    {
      id: "eng3-t3-themes",
      number: 3,
      title: "Themes of Trauma, Faith, Irony & Narrative Craft",
      subtitle: "Secularism vs Jewish memory, Minor characters & Singer's dark humour",
      timeframe: "Thematic Analysis",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng3-faith",
          label: "Skepticism vs Haunted Faith",
          dateOrPeriod: "Religious Tension",
          keywords: ["Rationalist Physician", "Atheist Past", "Unsatisfied Soul", "Yiddish Supernatural"],
          primarySource: "Margolin's internal philosophical reflections",
          examSummary:
            "As a modern physician, Margolin rejects religious dogma—yet cannot silence awe before fate, ghosts, and unexplainable coincidence. Singer tests modern rationalism against inexplicable survivor grief.",
          hinglishHook: "Doctor Margolin rationalist/atheist bante hain, par soul ghosts aur guilt se free nahi ho paati!",
          narrationTag: "Reason vs Spirit",
          hinglishNarration:
            "Rational science ke baad bhi Margolin apni Sencimin roots aur mysterious spiritual questions ko dismiss nahi kar paate!",
        },
        {
          id: "hs-eng3-satire",
          label: "Dark Humour & Assimilation Critique",
          dateOrPeriod: "Immigrant Satire",
          keywords: ["Ostentatious Smorgasbord", "Ageing Immigrants", "Empty Wealth", "Sylvia's Tragedy"],
          primarySource: "Comic-tragic portraits of Brownsville wedding guests",
          examSummary:
            "Singer's eye catches gaudy New York wedding excess beside shattered lives: loud brass bands, gluttonous buffets, gossipy matchmakers, and lonely survivors trying desperately to manufacture normalcy.",
          hinglishHook: "Satire = Gaudy New York wedding glitter vs Broken Holocaust memories underneath!",
          narrationTag: "Tragicomic Tone",
          hinglishNarration:
            "Singer Brownsville hall ke loud buffet aur show-off par sharp humour use karte hain jo survivors ke dard ko aur gehra dikhata hai!",
        },
        {
          id: "hs-eng3-women",
          label: "Women Around Solomon: Gretl, Sylvia & Raizele",
          dateOrPeriod: "Character Triad",
          keywords: ["Gretl (Patient Assimilation)", "Sylvia (Abandoned Betrayal)", "Raizele (Lost Purity)", "Female Sacrifice"],
          primarySource: "Three women representing stages of Margolin's guilt",
          examSummary:
            "Three female figures anchor Margolin's psyche: Raizele (lost first love in Poland), Sylvia (first loyal wife betrayed by affair/suicide grief), and Gretl (tender yet culturally distant companion)—highlighting his chronic inability to connect fully.",
          hinglishHook: "3 Women Triad: Raizele (Youth Lost) -> Sylvia (First Marriage Tragedy) -> Gretl (Present Alienation)!",
          narrationTag: "Three Female Foils",
          hinglishNarration:
            "Margolin ki zindagi ki teen women—Raizele, Sylvia aur Gretl—unke guilt aur emotional detachment ke teen phases dikhati hain!",
        },
      ],
      keyTerms: [
        { term: "Yiddish Storytelling", definition: "Isaac Bashevis Singer's trademark blending of gritty urban realism, dark wit, and spiritual mystery." },
      ],
      importantDates: [
        { date: "1978 CE", event: "Isaac Bashevis Singer receives the Nobel Prize in Literature" },
      ],
      primarySources: ["Kaleidoscope Short Stories Critical Notes"],
      hinglishRecallHook: "Science vs Ghosts + Immigrant Satire + Women Triad (Raizele-Sylvia-Gretl)!",
      fiveMarkQuestion: "Comment on the appropriateness of the title 'A Wedding in Brownsville' and its interplay of realism and the supernatural.",
      fiveMarkIntro: "Singer's title frames the bittersweet irony of celebrating new life in a community haunted by mass death.",
      fiveMarkPoints: [
        "Immigrant Hub: Brownsville represents working-class Brooklyn where surviving Sencimin townsfolk gather.",
        "Contrast of Mood: Festive music and overflowing buffets collide with scarred, ageing Holocaust survivors.",
        "Psychological Preparation: Margolin's taxi accident blurs sensory perception before he enters the hall.",
        "Wedding as Elegy: The ceremony revives Margolin's unresolved love for Raizele and lost marriage memories.",
        "Dual Reading: Whether viewed as concussion delirium or mystical folklore, the title mocks neat separations between living and dead.",
      ],
      fiveMarkConclusion: "The Brownsville wedding becomes a symbolic crossroads where memory refuses to stay buried.",
    },
  ]),

  "eng-4": buildTopicsFromSpecs([
    {
      id: "eng4-t1-hagberd",
      number: 1,
      title: "Captain Hagberd's Obsession & Bessie Carvil's Endurance",
      subtitle: "Colebrook cottage, 'Tomorrow' fixation & Two trapped fathers",
      timeframe: "Short Story · Exposition",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng4-hagberd",
          label: "The Retired Captain Buying Shovels & Linen",
          dateOrPeriod: "16 Years Waiting",
          keywords: ["Captain Hagberd", "Colebrook Town", "Harry Will Come Home Tomorrow", "Hoarded Furniture"],
          primarySource: "Captain Hagberd's manic preparation for son Harry",
          examSummary:
            "Retired skipper Captain Hagberd moves to coastal Colebrook convinced his runaway son Harry will return 'tomorrow'. Living modestly out of his garden shed, he stuffs the locked cottage with fine linen and tells townsfolk he's saving everything for Harry.",
          hinglishHook: "Captain Hagberd ka delusion: Harry 'TOMORROW' aayega — aaj nahi, hamesha Kal!",
          narrationTag: "Captain's Tomorrow Delusion",
          hinglishNarration:
            "Joseph Conrad ki story mein retired Captain Hagberd 16 saal se maante hain ki unka runaway beta Harry 'Tomorrow' laut aayega — woh aaj mein jeena hi bhool chuke hain!",
        },
        {
          id: "hs-eng4-bessie",
          label: "Bessie Carvil & Blind Boatbuilder Father",
          dateOrPeriod: "Filial Martyrdom",
          keywords: ["Bessie Carvil", "Blind, Bullying Father", "Quiet Kindness", "Promised Marriage to Harry"],
          primarySource: "Bessie's tragic entrapment between two stubborn old men",
          examSummary:
            "Next door lives patient Bessie Carvil, slaving away for her blind, tyrannical boatbuilder father. Only Bessie humours Captain Hagberd gently—who adopts her mentally as his 'son Harry's intended bride', offering her fragile comfort.",
          hinglishHook: "Bessie Carvil = Kind heroine trapped caring for her blind rude father while humouring mad Captain Hagberd!",
          narrationTag: "Bessie's Quiet Endurance",
          hinglishNarration:
            "Bessie Carvil apne blind aur aggressive father ki seva karti hain, aur padosi Captain Hagberd ke madness ko pyaar se tolerate karti hain — kyunki Captain unhe Harry ki future bride maante hain.",
        },
        {
          id: "hs-eng4-irony",
          label: "The Comfort of Perpetual Postponement",
          dateOrPeriod: "Psychological Shield",
          keywords: ["Safe in 'Tomorrow'", "No Disappointment Today", "Escaping Reality", "Town Mockery"],
          primarySource: "Conrad's study of how illusion shields fragile minds",
          examSummary:
            "By pushing Harry's arrival perpetually to 'tomorrow', Captain Hagberd shields himself from truth: as long as tomorrow never arrives, hope never dies. Townspeople mock him quietly while Bessie guards his peace.",
          hinglishHook: "'Tomorrow' ek mental shield hai — agar kal kabhi aaj na bane, toh umeed kabhi marti nahi!",
          narrationTag: "Shield of Illusion",
          hinglishNarration:
            "Captain ke liye 'Tomorrow' ek protective shield hai! Jab tak woh din 'Kal' rahega, tab tak rejection aur sachai se darne ki zaroorat nahi padegi.",
        },
      ],
      keyTerms: [
        { term: "The 'Tomorrow' Motif", definition: "Delusional safety valve allowing Captain Hagberd to delay confronting abandonment indefinitely." },
        { term: "Bessie Carvil", definition: "Selfless caregiver trapped between her blind bullying father and Captain Hagberd's obsession." },
      ],
      importantDates: [
        { date: "1902 CE", event: "Joseph Conrad publishes 'Tomorrow' (collected in Typhoon and Other Stories)" },
      ],
      primarySources: ["Joseph Conrad — 'Tomorrow' Opening Sections"],
      hinglishRecallHook: "Hagberd waits for 'Tomorrow' + Bessie trapped by blind father -> Illusions replace living today!",
      fiveMarkQuestion: "Explain Captain Hagberd's fixation on 'tomorrow' and contrast his character with that of Bessie Carvil.",
      fiveMarkIntro: "Joseph Conrad's 'Tomorrow' explores how obsessive hope and passive endurance ruin ordinary human lives.",
      fiveMarkPoints: [
        "Hagberd's Retreat from Time: After losing his wife and runaway son Harry, Captain Hagberd constructs an unchanging dream centred on 'tomorrow'.",
        "Eccentric Isolation: He hoards household goods inside a locked cottage while digging aimlessly, ignoring mocking neighbours.",
        "Bessie's Burden: Young Bessie wastes her youth attending to a bitter, blind father whose anger mirrors domestic tyranny.",
        "Mutual Need: Bessie humours Hagberd's fantasy out of compassion and loneliness, half-believing in Harry's promised rescue.",
        "Core Contrast: Hagberd escapes reality through active delusion, whereas Bessie endures reality through joyless self-sacrifice.",
      ],
      fiveMarkConclusion: "Both neighbour households remain paralysed by waiting rather than living in the present.",
    },
    {
      id: "eng4-t2-harry",
      number: 2,
      title: "The Return of Real Harry & Shattering Climax",
      subtitle: "Flesh-and-blood prodigal vs Father's rigid idol + Five Pounds for Bessie",
      timeframe: "Short Story · Climax",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng4-harry",
          label: "The Wanderer Returns — Carefree Sailor",
          dateOrPeriod: "Collision of Truth & Myth",
          keywords: ["Sunburnt, Laughing Sailor", "Needs Five Pounds", "Despises Domesticity", "Never Coming to Stay"],
          primarySource: "Harry's sudden evening arrival at Bessie's gate",
          examSummary:
            "One evening, a big, sunburnt sailor steps out of the dusk—the real Harry! Far from Hagberd's obedient domestic angel, Harry loves sea-roaming, refuses small-town boredom, and merely wants five pounds before sailing again.",
          hinglishHook: "Real Harry aaya! Par woh boring village life nahi chahta — sirf 5 pounds maangne aaya carefree sailor!",
          narrationTag: "Real Harry Arrives",
          hinglishNarration:
            "Ek shaam sachmuch ka Harry wapas aata hai — par woh Father ke sapno ka obedient beta nahi, ek carefree wandering sailor hai jo sirf 5 pounds lekar phir sail karne waala hai!",
        },
        {
          id: "hs-eng4-reject",
          label: "Father Rejects His Own Son Over an Illusion",
          dateOrPeriod: "Tragic Irony",
          keywords: ["'You Impostor!'", "Defending Ideal Harry", "Violence at Gate", "Blindness to Reality"],
          primarySource: "Captain Hagberd refusing to recognize flesh-and-blood Harry",
          examSummary:
            "When real Harry visits, Captain Hagberd refuses to accept him—shouting he's an impostor because the 'real' Harry only arrives 'tomorrow'! Hagberd prefers a spotless phantom over a messy living son.",
          hinglishHook: "Ultimate Irony: Asli Harry ko Father 'Impostor' keh kar bhaga deta hai kyunki unka Harry sirf 'Tomorrow' aata hai!",
          narrationTag: "Rejection of Reality",
          hinglishNarration:
            "Sabse bada twist: Jab Harry gate par khada hota hai, Captain Hagberd use pahchanne se mana kar dete hain! Unhe apna imaginary 'Tomorrow' waala beta real bete se zyada pyara hai!",
        },
        {
          id: "hs-eng4-bessie-kiss",
          label: "Harry's Kiss & Bessie's Broken Heart",
          dateOrPeriod: "Bittersweet Collapse",
          keywords: ["Harry Laughs & Walks Off", "Kiss in the Dark", "'Not Today' Cry", "Final Desolation"],
          primarySource: "Closing cry of Captain Hagberd: 'Tomorrow, my dear!'",
          examSummary:
            "Amused and untouched, Harry kisses shocked Bessie, pockets a sovereign, and disappears forever. Bessie realizes there is neither rescue today nor tomorrow—while blind Carvil fumes and Hagberd happily shouts 'Tomorrow, tomorrow!'",
          hinglishHook: "Bessie ka dream tooth gaya! Harry kiss karke chale jaata hai aur Hagberd phir chillata hai 'Tomorrow!'",
          narrationTag: "End of Bessie's Hope",
          hinglishNarration:
            "Harry haskar Bessie ko kiss karke dark mein chale jaata hai — aur Bessie ke liye koi rescue nahi bachta, jabki Captain phir se chillate hain: 'Tomorrow!'",
        },
      ],
      keyTerms: [
        { term: "Dramatic Irony", definition: "Captain Hagberd turns away his real son because flesh-and-blood reality threatens his comforting fantasy." },
        { term: "Five Pounds", definition: "Real Harry's mercenary motive contrasting sharply with Bessie's romantic need for rescue." },
      ],
      importantDates: [
        { date: "1902 CE", event: "Adapted into Conrad's stage play 'One Day More'" },
      ],
      primarySources: ["Conrad's Closing Gate Scene"],
      hinglishRecallHook: "Real Harry (wants £5) -> Hagberd calls him Impostor -> Harry leaves Bessie -> 'Tomorrow!' delusion wins!",
      fiveMarkQuestion: "Why does Captain Hagberd refuse to accept his real son Harry, and how does this encounter transform Bessie Carvil?",
      fiveMarkIntro: "The arrival of the real Harry exposes the cruel power of self-deception at the heart of Conrad's tale.",
      fiveMarkPoints: [
        "Incompatible Realities: Living Harry is cynical, restless, and unromantic—clashing totally with Hagberd's idealized domestic heir.",
        "Rejection to Protect Illusion: Accepting Harry today would force Hagberd to admit he wasted sixteen years and ruin his psychological shield.",
        "Harry's Indifference: Wanting only five pounds for travel, Harry refuses to play the penitent son or settle in Colebrook.",
        "Bessie's Awakening: When Harry casually kisses her and departs, Bessie understands her unspoken fantasy of rescue was an empty dream.",
        "Chilling Resonance: Hagberd's resumed cry of 'Tomorrow!' now echoes as haunting tragedy rather than harmless eccentricity.",
      ],
      fiveMarkConclusion: "Conrad reveals that humans often cling more fiercely to comforting lies than liberating truths.",
    },
    {
      id: "eng4-t3-themes",
      number: 3,
      title: "Themes of Illusion, Sea Freedom & Narrative Craft",
      subtitle: "Imagery of sea vs land, Tyranny of fathers & Psychological irony",
      timeframe: "Critical Evaluation",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng4-fathers",
          label: "Two Tyrannical Fathers (Carvil & Hagberd)",
          dateOrPeriod: "Patriarchal Parallel",
          keywords: ["Blind Boatbuilder Carvil", "Deluded Captain Hagberd", "Bessie Crushed Between", "Possessive Love"],
          primarySource: "Parallel structure of two neighbouring cottages",
          examSummary:
            "Conrad mirrors two forms of parental selfishness: Carvil traps Bessie out of bitter physical dependence, while Hagberd tries to buy/assign Bessie like furniture for his imaginary son.",
          hinglishHook: "Two Fathers Parallel: Carvil = Physical tyranny; Hagberd = Emotional fantasy control — dono Bessie ko crush karte hain!",
          narrationTag: "Twin Tyrannies",
          hinglishNarration:
            "Story mein do fathers parallel chalte hain: blind Carvil physically aur verbally torture karta hai, aur Hagberd apne imaginary son ke liye Bessie par control chahta hai!",
        },
        {
          id: "hs-eng4-sea",
          label: "Symbolism of the Sea vs Small Town Cage",
          dateOrPeriod: "Spatial Symbolism",
          keywords: ["Restless Ocean (Freedom)", "Colebrook Sea-Wall", "Spade Digging Mud", "Stagnant Gardens"],
          primarySource: "Conrad's contrast between maritime liberty and shore stagnation",
          examSummary:
            "Typical of Joseph Conrad, the open sea represents untamed adventure and freedom (Harry), whereas coastal Colebrook's mud, spades, and closed curtains signify spiritual decay and immobility.",
          hinglishHook: "Conrad Symbol: Open Sea = Harry's restless freedom; Colebrook Cottage & Spade = Stagnation!",
          narrationTag: "Sea vs Shore",
          hinglishNarration:
            "Conrad ke stories mein Sea hamesha untamed freedom dikhati hai (Harry), jabki Colebrook ka garden aur spade stagnant shore life dikhate hain!",
        },
        {
          id: "hs-eng4-craft",
          label: "Appropriateness of Title & Irony of Time",
          dateOrPeriod: "Title Analysis",
          keywords: ["Perpetual Deferral", "Wasted Present", "One Day More", "Compassion vs Madness"],
          primarySource: "Irony embedded in the title 'Tomorrow'",
          examSummary:
            "The title 'Tomorrow' captures humanity's tragic habit of sacrificing living today for an imaginary future—turning hope into slow poison for both Captain Hagberd and silently enduring Bessie.",
          hinglishHook: "Title Moral: 'Tomorrow' ke intezaar mein aaj (Present) waste karne ki human tragedy!",
          narrationTag: "Title Symbolism",
          hinglishNarration:
            "Title 'Tomorrow' perfectly human weakness dikhata hai — kaise ek false 'Kal' ki umeed poori present zindagi barbaad kar sakti hai.",
        },
      ],
      keyTerms: [
        { term: "Sea vs Land Dichotomy", definition: "Conrad's spatial motif opposing restless maritime freedom (Harry) with suffocating domestic stagnation (Hagberd/Carvil)." },
      ],
      importantDates: [
        { date: "1902 CE", event: "Published during Conrad's peak maritime-psychological phase" },
      ],
      primarySources: ["Kaleidoscope Analysis of 'Tomorrow'"],
      hinglishRecallHook: "2 Selfish Fathers + Open Sea vs Stagnant Colebrook + False Tomorrow!",
      fiveMarkQuestion: "Justify the title 'Tomorrow' and analyse Conrad's use of parallel father figures in the story.",
      fiveMarkIntro: "Joseph Conrad crafts a tightly balanced tragedy around the psychological cost of deferring life to 'tomorrow'.",
      fiveMarkPoints: [
        "Title Irony: 'Tomorrow' is Hagberd's mantra, ensuring he never risks confronting today's reality.",
        "Parallel Fathers: Blind, bullying Mr Carvil and delusional Captain Hagberd represent opposite yet equally stifling parental prisons.",
        "Bessie's Sacrifice: Positioned between both houses, Bessie loses youth waiting for a mythical 'tomorrow' rescue.",
        "Spatial Symbolism: The open sea embodies Harry's uncatchable liberty, while spades and shuttered windows trap landbound dreams.",
        "Universal Warning: Warns against trading present truth and compassion for comforting illusions.",
      ],
      fiveMarkConclusion: "The single-word title encapsulates both fragile human hope and tragic denial.",
    },
  ]),

  "eng-5": buildTopicsFromSpecs([
    {
      id: "eng5-t1-ticket",
      number: 1,
      title: "Tao Ying & The One Centimetre Threshold",
      subtitle: "Chinese Bus Conductress Clash, 1.10m Ruler & Maternal Pride",
      timeframe: "Short Story · Incident",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng5-taoying",
          label: "Tao Ying: Poor Working Mother's Dignity",
          dateOrPeriod: "Character Profile",
          keywords: ["Tao Ying", "Xiao Ye (Son)", "Hardworking Mother", "Frugality vs Integrity"],
          primarySource: "Opening portrait of Tao Ying and Xiao Ye boarding the bus",
          examSummary:
            "Bi Shu-min introduces devoted mother Tao Ying taking her bright son Xiao Ye on a rare outing using free temple tickets. Though frugal out of poverty, she deeply values setting an honest moral example before her child.",
          hinglishHook: "Characters: Tao Ying (Poor honest mom) + Son Xiao Ye — free temple ticket ke baad bus mein clash!",
          narrationTag: "Tao Ying & Xiao Ye",
          hinglishNarration:
            "Chinese writer Bi Shu-min ki story 'One Centimetre' mein devoted mother Tao Ying apne bete Xiao Ye ko temple le jaati hain — garib hone ke baad bhi woh apne bete ke aage clean aur honest image rakhna chahti hain!",
        },
        {
          id: "hs-eng5-bus",
          label: "The Bus Clash: 1.10m Child Fare Rule",
          dateOrPeriod: "1 cm Dispute",
          keywords: ["1.10m Free Limit", "Conductor Measures 1.10m", "Thick-Soled Shoes", "Public Humiliation"],
          primarySource: "Confrontation at the bus exit over Xiao Ye's height",
          examSummary:
            "Children below 1.10 metres ride free. Having measured Xiao Ye cleanly below 1.10m at home, Tao Ying skips buying him a ticket—until the sharp-eyed young conductress marks his height above the red line, loudly branding Tao Ying a dishonest freeloader in front of Xiao Ye.",
          hinglishHook: "Bus Clash: 1.10 m limit par red line! Xiao Ye 1 cm upar aata hai -> Conductress calls Mom dishonest!",
          narrationTag: "The Red Line Dispute",
          hinglishNarration:
            "Rule tha ki 1.10 metres se chhote bachche free chalenge! Ghar par Xiao Ye kam tha par bus mein red mark se upar aata hai — aur conductress poore bus ke saamne Tao Ying ko cheat bol deti hai!",
        },
        {
          id: "hs-eng5-wound",
          label: "Maternal Wound: Loss of Face Before Son",
          dateOrPeriod: "Moral Crisis",
          keywords: ["Innocence of Xiao Ye", "Suspicion in Son's Eyes", "Need for Vindication", "Not About Money"],
          primarySource: "Tao Ying's pain seeing Xiao Ye wonder if she lied",
          examSummary:
            "For Tao Ying, the tiny fare wasn't the issue—it was seeing suspicion creep into her beloved son's eyes. Determined to clear her name before Xiao Ye, she refuses to let a single centimetre stain their trust.",
          hinglishHook: "Paise ki baat nahi thi — bete Xiao Ye ki aankhon mein apni mother ke liye respect bachane ki baat thi!",
          narrationTag: "Maternal Dignity",
          hinglishNarration:
            "Tao Ying ko ticket ke paison ka gham nahi tha — unhe dard is baat ka tha ki unke bete Xiao Ye ko laga ki shayad unki maa ne jhoot bola!",
        },
      ],
      keyTerms: [
        { term: "1.10 Metre Red Line", definition: "Public bus rule exempting children below 1.10 m from fares, sparking the central moral crisis." },
        { term: "Maternal Integrity", definition: "Tao Ying's driving need to remain morally unblemished in her child's eyes despite poverty." },
      ],
      importantDates: [
        { date: "Contemporary China", event: "Bi Shu-min's story reflects urban etiquette and family values in modern China" },
      ],
      primarySources: ["Bi Shu-min — 'One Centimetre'"],
      hinglishRecallHook: "1.10m free ticket rule -> 1 cm clash on bus -> Mom's mission to prove honesty to Xiao Ye!",
      fiveMarkQuestion: "Why does the seemingly trivial bus-ticket dispute deeply hurt Tao Ying in 'One Centimetre'?",
      fiveMarkIntro: "Bi Shu-min elevates a routine urban altercation over a bus fare into a profound exploration of parental dignity and truth.",
      fiveMarkPoints: [
        "Moral Self-Image: Though economically struggling, Tao Ying prides herself on honest budgeting and uprightness.",
        "Careful Home Check: She had measured Xiao Ye carefully at home and genuinely believed he stood below the 1.10-metre exemption.",
        "Public Accusation: The conductress loudly shames her before passengers as a petty cheat trying to evade a fare.",
        "Xiao Ye's Gaze: Seeing bewilderment and doubt flicker in her young son's eyes wounds Tao Ying far deeper than public mockery.",
        "Resolution Drive: Protecting her son's trust becomes the sacred duty motivating her subsequent search for exact measurement.",
      ],
      fiveMarkConclusion: "A single centimetre threatens to fracture the moral bond between mother and child.",
    },
    {
      id: "eng5-t2-truth",
      number: 2,
      title: "The Temple Yardsticks, Red Shoes & Honest Redemption",
      subtitle: "Elderly Officer's kindness, Shoe thickness discovery & Returning to pay",
      timeframe: "Short Story · Climax & Resolution",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng5-temple",
          label: "Remeasuring at the Temple Gates",
          dateOrPeriod: "Verification",
          keywords: ["Two Old Temple Guards", "Exact 1.10m Mark", "1 cm Difference Found", "Socks & Hair Measurement"],
          primarySource: "Old attendant and senior man gently measuring Xiao Ye at the temple",
          examSummary:
            "At the temple gate, Tao Ying calmly asks the elderly attendants to measure Xiao Ye scientifically. Without shoes—just socks—Xiao Ye clearly stands below 1.10m! Yet she still asks why the bus mark exceeded it.",
          hinglishHook: "Temple gate par elderly guards check karte hain -> Bina shoes Xiao Ye below 1.10m hai!",
          narrationTag: "Temple Verification",
          hinglishNarration:
            "Temple gate par Tao Ying respectfully elders se bete ko measure karwati hain — aur bina thick-soled shoes ke Xiao Ye clearly 1.10m se neeche aata hai!",
        },
        {
          id: "hs-eng5-shoes",
          label: "The Missing Centimetre: Thick-Soled Shoes & Barefoot Check",
          dateOrPeriod: "Discovery",
          keywords: ["New Sneakers Added 1.5 cm", "Home Barefoot Measurement", "1.09m Barefoot vs 1.11m Shod", "Strict Accountability"],
          primarySource: "Realisation that Xiao Ye's shoes crossed the line",
          examSummary:
            "Tao Ying realizes the truth: at home she measured Xiao Ye barefoot (1.09 m), whereas on the bus he wore thick-soled shoes adding just enough centimetres to cross 1.10 m! Even small hair/sole differences matter ethically.",
          hinglishHook: "Mystery Solved! Ghar par barefoot check kiya tha, bus mein new thick-soled shoes ne 1 cm badha diya!",
          narrationTag: "The Shoe Discovery",
          hinglishNarration:
            "Tabhi Tao Ying ko sach samajh aaya: ghar par unhone barefoot measure kiya tha, jabki bus mein Xiao Ye ke thick-soled shoes ne uski height 1 cm badha di!",
        },
        {
          id: "hs-eng5-redeem",
          label: "Elderly Guards' Empathy & Double Ticket Payment",
          dateOrPeriod: "Graceful Closure",
          keywords: ["Respect for Mother", "Letter / Official Note", "Paying the Bus Ticket", "Xiao Ye's Quiet Pride"],
          primarySource: "Tao Ying purchasing the overdue ticket cleanly",
          examSummary:
            "Moved by Tao Ying's integrity, the elderly officials write an official verification note confirming her honesty yet praising her standards. Returning, Tao Ying buys the proper ticket before Xiao Ye—teaching him that true pride means owning even unintentional errors.",
          hinglishHook: "Moral Victory! Tao Ying returns & pays honestly -> Teaches Xiao Ye integrity over pride!",
          narrationTag: "Honest Redemption",
          hinglishNarration:
            "Elders unki honesty se impress hokar letter dete hain, aur Tao Ying wapas aakar honestly ticket pay karti hain — Xiao Ye ko life ka greatest lesson milta hai ki truth ego se bada hai!",
        },
      ],
      keyTerms: [
        { term: "Thick-Soled Shoes", definition: "Physical cause adding the extra 1–2 cm that pushed Xiao Ye above the 1.10m line on the bus." },
        { term: "Double Standard Rejected", definition: "Tao Ying's refusal to accept casual leniency once she discovers her shoes made Xiao Ye taller." },
      ],
      importantDates: [
        { date: "Modern Era", event: "Bi Shu-min's fiction celebrated for psychological humanism in contemporary China" },
      ],
      primarySources: ["Bi Shu-min — Closing Resolution of 'One Centimetre'"],
      hinglishRecallHook: "Temple check (Elders kind) -> Barefoot vs Shoes 1 cm mystery -> Paid ticket = True Dignity!",
      fiveMarkQuestion: "How does Tao Ying discover the missing centimetre, and how does she restore her self-respect before Xiao Ye?",
      fiveMarkIntro: "Rather than retreating in bitterness, Tao Ying transforms an embarrassing quarrel into an unforgettable lesson in moral integrity.",
      fiveMarkPoints: [
        "Calm Verification: At the temple, she requests elderly attendants to measure Xiao Ye carefully against their standard post.",
        "Realisation of Error: Removing his thick-soled shoes places Xiao Ye safely under 1.10m—proving she never lied at home, yet explaining the bus mark.",
        "Dignified Empathy: The elderly men admire her sincerity and provide an honest statement vindicating her character.",
        "Active Honesty: Unwilling to hide behind technicalities when wearing shoes on public transport, she insists on paying the overdue fare.",
        "Lasting Legacy: Xiao Ye witnesses true honour—learning that dignity lies in correcting mistakes rather than winning arguments.",
      ],
      fiveMarkConclusion: "True parental love educates children through lived integrity rather than lectures.",
    },
    {
      id: "eng5-t3-themes",
      number: 3,
      title: "Themes of Civic Empathy, Class & Characterisation",
      subtitle: "Bus conductress vs Elderly gatekeeper, Urban class dignity & Style",
      timeframe: "Literary Analysis",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng5-contrast",
          label: "Young Conductress vs Elderly Attendants",
          dateOrPeriod: "Generational Empathy",
          keywords: ["Abrasive Young Conductress", "Wise Compassionate Elders", "Civic Courtesy", "Preserving Face"],
          primarySource: "Contrasting attitudes toward public rule enforcement",
          examSummary:
            "Bi Shu-min contrasts two ways of upholding rules: the young conductress enforces rules aggressively and humiliates a mother, whereas the older temple workers enforce standards gently while preserving human dignity.",
          hinglishHook: "Contrast: Rudeness (Young Bus Conductress) vs Wisdom & Respect (Old Temple Guards)!",
          narrationTag: "Authority with Grace",
          hinglishNarration:
            "Author brilliant contrast dikhati hain: ek taraf rude young conductress rules ko weapon banati hai, doosri taraf temple ke old guards rule bhi follow karte hain aur dignity bhi bachate hain!",
        },
        {
          id: "hs-eng5-class",
          label: "Poverty vs Moral Nobility",
          dateOrPeriod: "Class & Honour",
          keywords: ["Hardworking Mother", "Zero Entitlement", "Self-Respect Despite Low Income", "Maternal Sacrifice"],
          primarySource: "Economic reality shaping everyday choices",
          examSummary:
            "Though barely able to afford extra tickets, Tao Ying refuses to exploit ambiguity. Bi Shu-min highlights the quiet nobility of working-class parents raising ethical citizens against material hardship.",
          hinglishHook: "Poverty = Zero excuse for dishonesty! Tao Ying proves honour doesn't need wealth!",
          narrationTag: "Class & Honour",
          hinglishNarration:
            "Garibi ke bawajood Tao Ying koi shortcut nahi leti — story dikhati hai ki moral nobility paise se nahi, character se aati hai!",
        },
        {
          id: "hs-eng5-title",
          label: "Significance of the Title 'One Centimetre'",
          dateOrPeriod: "Symbolic Measure",
          keywords: ["Physical vs Moral Measure", "Razor-Thin Line", "Trust Between Mother & Son", "Everyday Ethics"],
          primarySource: "Symbolic dual meaning of 'One Centimetre'",
          examSummary:
            "The title 'One Centimetre' operates physically (the shoe-height margin above 1.10 m) and morally (the razor-thin gap separating honesty from compromise, or trust from lifelong doubt in a child's heart).",
          hinglishHook: "Title Dual Meaning: 1 cm physical height difference + Razor-thin line of Honesty & Trust!",
          narrationTag: "Symbolic Title",
          hinglishNarration:
            "'One Centimetre' sirf height ka gap nahi hai, balki honesty aur dishonesty ke beech ki razor-thin border aur mother-son trust ka symbol hai!",
        },
      ],
      keyTerms: [
        { term: "Civic Courtesy", definition: "Humane enforcement of public rules that respects citizens' self-worth rather than publicly shaming them." },
      ],
      importantDates: [
        { date: "Late 20th C", event: "Bi Shu-min blends medical/psychological insight into clean realist fiction" },
      ],
      primarySources: ["Kaleidoscope Critical Notes on 'One Centimetre'"],
      hinglishRecallHook: "Rudeness vs Empathy + Poverty vs Honour + 1 cm = Ethics Gap!",
      fiveMarkQuestion: "Contrast the behaviour of the bus conductress with that of the elderly temple attendants, and discuss the symbolic significance of the title 'One Centimetre'.",
      fiveMarkIntro: "Through contrasting officials and a tiny unit of measurement, Bi Shu-min examines how small moments test everyday morality.",
      fiveMarkPoints: [
        "Aggressive Authority: The young bus conductress enforces rules loudly, prioritizing suspicion over courtesy and wounding a mother before her son.",
        "Compassionate Authority: The elderly temple attendants respect both regulations and human dignity, gently verifying Xiao Ye's height.",
        "Physical Precision: Literally, 'one centimetre' stems from barefoot home measurement versus thick-soled bus shoes.",
        "Moral Threshold: Symbolically, it denotes the razor-thin margin separating careless rationalisation from uncompromising integrity.",
        "Psychological Impact: What adults treat as a trivial centimetre determines how deeply a child trusts parental honour.",
      ],
      fiveMarkConclusion: "Honesty in tiny details builds enduring moral stature.",
    },
  ]),

  "eng-7": buildTopicsFromSpecs([
    {
      id: "eng7-t1-ontime",
      number: 1,
      title: "Milton's 'On Time': Fly Envious Time",
      subtitle: "Clock-case inscription contrasting greedy devouring Time vs Celestial Eternity",
      timeframe: "17th Century Metaphysical Verse",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng7-clock",
          label: "'Fly Envious Time' & Lazy Leaden-Stepping Hours",
          dateOrPeriod: "Lines 1–8",
          keywords: ["Clock Case Verse", "Envious Time", "Heavy Plummet's Pace", "Mortal Dross"],
          primarySource: "John Milton — 'On Time' (Lines 1–8)",
          examSummary:
            "Intended to be set on a clock case, 'On Time' challenges 'envious Time' to race forward faster than heavy 'lazy leaden-stepping hours'—because Time only devours trivial, perishable 'false and vain' mortal things.",
          hinglishHook: "Milton Time ko challenge karte hain: Jaldi bhaago! Tum sirf mortal & useless cheezein hi kha sakte ho!",
          narrationTag: "Defying Greedy Time",
          hinglishNarration:
            "John Milton apni clock-case poem 'On Time' mein Time ko 'Envious Time' kehkar tease karte hain — ki jaldi chalo, tum sirf mortal aur vain cheezein hi destroy kar sakte ho!",
        },
        {
          id: "hs-eng7-glut",
          label: "Self-Destruction of Time When All Is Consumed",
          dateOrPeriod: "Lines 9–14",
          keywords: ["Glut Thyself", "Nothing Left to Devour", "Own Destruction", "Sincere & Perfect Good"],
          primarySource: "Lines 7–14: Time consuming everything mortal including itself",
          examSummary:
            "Once Time 'gluts' itself on mortal vanity, its own appetite ends: with nothing finite left to eat, Time itself perishes—losing little and gaining nothing—while eternal joy begins.",
          hinglishHook: "Paradox: Jab Time sab mortal cheezein kha jaayega, tab Time khud hi khatam ho jaayega!",
          narrationTag: "Time's Self-Defeat",
          hinglishNarration:
            "Milton ka sharp paradox dekho: jab Time saari earthly vanities ko 'glut' kar lega, tab uske paas khane ko kuch bachega hi nahi aur Time khud mar jaayega!",
        },
        {
          id: "hs-eng7-eternity",
          label: "Triumph of Eternity, Truth, Peace & Love",
          dateOrPeriod: "Lines 15–22",
          keywords: ["Long Eternity", "Truth, Peace & Love", "Attired with Stars", "Triumphing Over Death"],
          primarySource: "Climax of 'On Time': 'Triumphing over Death, and Chance, and thee O Time'",
          examSummary:
            "Rising from an hourglass/clock face to heavenly majesty, the poem culminates in 'Long Eternity' greeting every righteous soul with Truth, Peace, and Love—clothed in stars, triumphing forever over Death, Chance, and Time.",
          hinglishHook: "Ending Climax: Long Eternity = Truth, Peace & Love — attired with stars, defeating Death, Chance & Time!",
          narrationTag: "Triumph of Eternity",
          hinglishNarration:
            "Aakhri lines majestic hain: 'Long Eternity' humein Truth, Peace aur Love ke saath greet karegi, aur star-crowned soul Death, Chance aur Time teeno ko hara degi!",
        },
      ],
      keyTerms: [
        { term: "Lazy Leaden-Stepping Hours", definition: "Personification of slow, heavy clock-weights moving earthly hours." },
        { term: "Long Eternity", definition: "Timeless spiritual realm ruled by Truth, Peace, and Love where mortal decay ceases." },
      ],
      importantDates: [
        { date: "c. 1633 / 1645", event: "Composed as an inscription for a clock case and published in Milton's 1645 Poems" },
      ],
      primarySources: ["John Milton — 'On Time'"],
      hinglishRecallHook: "Envious Time gluts mortal dross -> Time destroys itself -> Long Eternity (Truth, Peace, Love) wins!",
      fiveMarkQuestion: "How does John Milton contrast Earthly Time with Celestial Eternity in the poem 'On Time'?",
      fiveMarkIntro: "Written as an intended inscription for a clock case, Milton's 'On Time' transforms mechanical timekeeping into a spiritual triumph.",
      fiveMarkPoints: [
        "Taunt to Envious Time: Milton urges Time to hurry past 'lazy leaden-stepping hours' propelled by heavy clock-weights.",
        "Limited Appetite: Time can only destroy 'false and vain' mortal dross—never touching genuine goodness.",
        "Paradox of Self-Consumption: Once Time devours all finite matter, it leaves itself nothing to feed upon and annihilates itself.",
        "Majestic Eternity: Eternity arrives not with gloom but luminous Truth, Peace, and Love.",
        "Ultimate Victory: Clothed with stars, the redeemed soul gazes back in triumph over Death, Chance, and Time.",
      ],
      fiveMarkConclusion: "The poem reassures readers that moral truth outlasts every ticking clock.",
    },
    {
      id: "eng7-t2-shakespeare",
      number: 2,
      title: "Milton's 'On Shakespeare' (1630)",
      subtitle: "Live-long Monument vs Star-ypointing Pyramid — Reader's awe as living tomb",
      timeframe: "1630 Literary Elegy",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng7-pyramid",
          label: "Rejecting 'Star-ypointing Pyramid' & Piled Stones",
          dateOrPeriod: "Lines 1–6",
          keywords: ["Laboured Pile", "Star-ypointing Pyramid", "Relics", "Son of Memory / Great Heir of Fame"],
          primarySource: "John Milton — 'On Shakespeare' (1630)",
          examSummary:
            "Published anonymously in Shakespeare's Second Folio (1632), Milton asks why anyone needs 'piled stones' or a 'star-ypointing pyramid' for the 'Son of Memory, great heir of Fame'. Physical tombs pale beside Shakespeare's enduring literary art.",
          hinglishHook: "Milton asks: Shakespeare ko marble stones ya 'star-ypointing pyramid' ki kya zaroorat? Woh khud 'Great Heir of Fame' hain!",
          narrationTag: "No Marble Pyramid",
          hinglishNarration:
            "Milton apni first published poem 'On Shakespeare' mein poochte hain ki 'Great Heir of Fame' William Shakespeare ki bones par patthar ya star-ypointing pyramid kyun banayein?",
        },
        {
          id: "hs-eng7-livemon",
          label: "'Thou in Our Wonder and Astonishment Hast Built Thyself a Live-Long Monument'",
          dateOrPeriod: "Lines 7–12",
          keywords: ["Wonder & Astonishment", "Live-Long Monument", "Easy Numbers Flow", "Delphic Lines"],
          primarySource: "Central metaphor of lines 7–12",
          examSummary:
            "Unlike slow-labouring poets, Shakespeare's 'easy numbers flow' spontaneously—carving a permanent, living monument inside readers' wonder and astonishment across every generation.",
          hinglishHook: "Key Quote: 'In our wonder and astonishment hast built thyself a live-long monument'!",
          narrationTag: "Living Monument",
          hinglishNarration:
            "Shakespeare ne readers ke dil ke 'wonder and astonishment' mein apna 'live-long monument' khud banaya hai — har read unke unpremeditated genius ko zinda karti hai!",
        },
        {
          id: "hs-eng7-marble",
          label: "Readers Turned to Marble ('Sepulchered in Such Pomp')",
          dateOrPeriod: "Lines 13–16",
          keywords: ["Too Much Conceiving", "Make Us Marble", "Kings Would Wish to Die", "Heroic Couplets"],
          primarySource: "Closing conceit: overwhelmed readers becoming Shakespeare's living tomb",
          examSummary:
            "Rapt in 'too much conceiving' of Shakespeare's majestic Delphic verses, awe-struck readers themselves freeze into living marble statues—a tomb so glorious that even Kings would gladly die just to be 'sepulchered in such pomp'.",
          hinglishHook: "Closing Conceit: Readers padhkar itne stunned ho jaate hain ki khud MARBLE tomb ban jaate hain — Kings bhi aisi maut chahenge!",
          narrationTag: "Marble Conceit",
          hinglishNarration:
            "Closing conceit super clever hai: Shakespeare ke 'Delphic lines' padh kar readers khud astonishment se marble ban jaate hain — aur aise 'sepulchre' ke liye bade Kings bhi marna pasand karein!",
        },
      ],
      keyTerms: [
        { term: "Star-ypointing Pyramid", definition: "Archaic poetic phrase for a towering stone monument reaching toward the stars—deemed unworthy beside Shakespeare's verse." },
        { term: "Live-Long Monument", definition: "Immortality forged inside readers' breathless admiration rather than fragile stone." },
      ],
      importantDates: [
        { date: "1630 / 1632", event: "Milton composes 'On Shakespeare' (1630); printed in Shakespeare's Second Folio (1632)" },
      ],
      primarySources: ["John Milton — 'On Shakespeare. 1630.'"],
      hinglishRecallHook: "No Pyramid needed -> Monument = Readers' Wonder -> Readers freeze into Marble -> Kings envy such tomb!",
      fiveMarkQuestion: "Explain why John Milton says Shakespeare needs no stone monument, and unpack the final conceit of readers turning to 'marble'.",
      fiveMarkIntro: "In 'On Shakespeare', young Milton pays tribute to the Bard by declaring living poetry infinitely superior to stone memorials.",
      fiveMarkPoints: [
        "Futility of Stone: Piled stones and a 'star-ypointing pyramid' are weak witnesses compared to the 'great heir of Fame'.",
        "Effortless Genius: While lesser poets struggle slowly, Shakespeare's 'easy numbers' effortlessly command timeless awe.",
        "Living Monument: His true memorial stands permanently in the 'wonder and astonishment' of readers across centuries.",
        "Readers as Marble: Struck motionless by 'too much conceiving', stunned readers metaphorically turn into living marble statues surrounding his works.",
        "Royal Envy: So exalted is this living sepulchre that mighty kings would gladly die to rest in similar glory.",
      ],
      fiveMarkConclusion: "Milton immortalizes poetic imagination as stronger than royal stone tombs.",
    },
    {
      id: "eng7-t3-craft",
      number: 3,
      title: "Milton's Poetic Craft: Metaphysical Conceit & Diction",
      subtitle: "Compare 'On Time' & 'On Shakespeare': Form, Tone, Rhyme & Grandeur",
      timeframe: "Comparative Poetics",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng7-comp",
          label: "Shared Theme: Art & Spirit Defying Time",
          dateOrPeriod: "Thematic Bridge",
          keywords: ["Immortality Over Decay", "Stone vs Spirit/Art", "Heroic Couplets vs Irregular Ode", "Grandiose Diction"],
          primarySource: "Comparison of Milton's twin short masterpieces",
          examSummary:
            "Both poems defeat mortality: 'On Time' pits spiritual Eternity against ticking earthly clocks, while 'On Shakespeare' pits literary genius against crumbling marble pyramids. Both blend Renaissance grandeur with metaphysical paradox.",
          hinglishHook: "Common Thread = Time & Decay har jaate hain! 'On Time' = Eternity wins; 'On Shakespeare' = Poetry wins!",
          narrationTag: "Twin Immortality",
          hinglishNarration:
            "Dono poems ek hi message deti hain: mortal cheezein perish hoti hain, par 'On Time' mein Spiritual Eternity aur 'On Shakespeare' mein Immortal Poetry hamesha jeet-ti hai!",
        },
        {
          id: "hs-eng7-form",
          label: "Prosody: Irregular Madrigal vs Heroic Couplets",
          dateOrPeriod: "Metric Craft",
          keywords: ["Rhymed Decasyllables (Shakespeare)", "Varying Line Lengths (On Time)", "Alexandrine Finish", "Elevated Syntax"],
          primarySource: "Metrical contrast between the two Milton poems",
          examSummary:
            "'On Time' varies line lengths mimicking ticking weights before soaring into a 14-syllable/grand finale; 'On Shakespeare' employs crisp closed heroic couplets (AABBCC) suited to epigrammatic tribute.",
          hinglishHook: "'On Time' = Musical irregular lines rising to heaven; 'On Shakespeare' = Tight Heroic Couplets (AABB)!",
          narrationTag: "Prosodic Structure",
          hinglishNarration:
            "Form mein bhi skill dekho: 'On Time' ki varying lines clock ki pace dikhati hain, jabki 'On Shakespeare' tight Heroic Couplets mein ek formal tribute deta hai.",
        },
        {
          id: "hs-eng7-allusion",
          label: "Classical & Biblical Grandeur ('Delphic Lines', 'Attired with Stars')",
          dateOrPeriod: "Milton's Signature",
          keywords: ["Delphic Oracle", "Son of Memory (Muses)", "Personification", "Latinate Grandeur"],
          primarySource: "Early signs of Milton's Paradise Lost grandeur",
          examSummary:
            "Phrases like 'Son of Memory' (alluding to Mnemosyne, mother of the Muses) and 'Delphic lines' (oracular divine poetry) herald the sweeping classical-Biblical majesty later seen in 'Paradise Lost'.",
          hinglishHook: "Keywords: 'Son of Memory' (Muses), 'Delphic lines' (divine oracle) — Young Milton's classic majesty!",
          narrationTag: "Classical Allusions",
          hinglishNarration:
            "'Son of Memory' aur 'Delphic lines' jaise grand classical allusions dikhate hain ki young Milton mein 'Paradise Lost' wali epic genius pehle se maujood thi!",
        },
      ],
      keyTerms: [
        { term: "Delphic Lines", definition: "Prophetic, divinely inspired verses likened to the sacred Oracle of Apollo at Delphi." },
      ],
      importantDates: [
        { date: "1645 CE", event: "Both early poems collected in Poems of Mr. John Milton" },
      ],
      primarySources: ["Kaleidoscope Critical Notes on Milton"],
      hinglishRecallHook: "Immortal Spirit & Art + Heroic Couplets vs Madrigal + Classical Grandeur (Delphic/Memory)!",
      fiveMarkQuestion: "Compare the central theme and poetic techniques employed by Milton in 'On Time' and 'On Shakespeare'.",
      fiveMarkIntro: "Together, 'On Time' and 'On Shakespeare' demonstrate young Milton's mastery of both spiritual philosophy and literary homage.",
      fiveMarkPoints: [
        "Shared Victory Over Mortality: Both poems reject transient physical forms—ticking clocks and piled tombstones—in favour of timeless permanence.",
        "Distinct Realms: 'On Time' anchors immortality in heavenly Truth, Peace, and Love, while 'On Shakespeare' anchors it in human imagination.",
        "Paradox & Conceit: Time starving itself out of existence parallels awestruck readers turning into marble tombs.",
        "Contrasting Forms: 'On Time' uses irregular musical lines to pace rising transcendence; 'On Shakespeare' uses measured heroic couplets.",
        "Classical Allusions: References to 'Son of Memory' and 'Delphic lines' elevate ordinary English homage into universal epic tone.",
      ],
      fiveMarkConclusion: "Milton unites metaphysical wit with lofty classical grandeur to affirm eternal values.",
    },
  ]),

  "eng-8": buildTopicsFromSpecs([
    {
      id: "eng8-t1-divine",
      number: 1,
      title: "Blake's 'The Divine Image' (Songs of Innocence)",
      subtitle: "Four Virtues: Mercy, Pity, Peace & Love as BOTH Divine & Human",
      timeframe: "1789 Romantic Innocence",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng8-four",
          label: "The Sacred Tetrad: Mercy, Pity, Peace & Love",
          dateOrPeriod: "Stanzas 1–2",
          keywords: ["Mercy, Pity, Peace, Love", "Prayer in Distress", "Virtues of Delight", "God Our Father Dear"],
          primarySource: "William Blake — 'The Divine Image' (1789)",
          examSummary:
            "In 'The Divine Image' (Songs of Innocence), Blake states that people in distress pray to Mercy, Pity, Peace, and Love—because these four 'virtues of delight' ARE God Himself and simultaneously humanity itself ('Man His child and care').",
          hinglishHook: "4 Virtues = M-P-P-L: Mercy, Pity, Peace & Love — Yahi God hain aur Yahi True Human form hai!",
          narrationTag: "The Four Virtues",
          hinglishNarration:
            "William Blake ki Innocence poem 'The Divine Image' kehti hai ki musibat mein log Mercy, Pity, Peace aur Love se pray karte hain — kyunki yahi char virtues khud God aur noble Humanity hain!",
        },
        {
          id: "hs-eng8-anatomy",
          label: "Human Anatomy as Sacred Temple",
          dateOrPeriod: "Stanzas 3–4",
          keywords: ["Mercy Has a Human Heart", "Pity a Human Face", "Love the Human Form Divine", "Peace the Human Dress"],
          primarySource: "Famous Stanza 3 personification of divine anatomy",
          examSummary:
            "Blake rejects an invisible sky-bound tyrant God: 'Mercy has a human heart / Pity a human face / And Love, the human form divine / And Peace, the human dress.' Loving a suffering person IS worshipping God directly.",
          hinglishHook: "Golden Lines Memorize: Mercy = Heart, Pity = Face, Love = Form Divine, Peace = Human Dress!",
          narrationTag: "Human Form Divine",
          hinglishNarration:
            "Poem ki sabse iconic stanza yaad kar lo: 'Mercy has a human heart, Pity a human face, Love the human form divine, and Peace the human dress!' Matlab God humans ke andar hi rehte hain.",
        },
        {
          id: "hs-eng8-universal",
          label: "Universal Brotherhood: Heathen, Turk or Jew",
          dateOrPeriod: "Final Stanza",
          keywords: ["Every Clime", "Heathen, Turk or Jew", "Where Mercy Dwell", "Religious Tolerance"],
          primarySource: "Stanza 5 inclusive humanism",
          examSummary:
            "Every person in 'every clime' praying in distress calls upon the human form divine—therefore 'all must love the human form, in heathen, Turk, or Jew', demolishing sectarian prejudice wherever Mercy, Love, and Pity dwell.",
          hinglishHook: "Universal Equality: 'In heathen, Turk, or Jew' — jahan Mercy, Love aur Pity hai wahan God hai!",
          narrationTag: "Universal Tolerance",
          hinglishNarration:
            "Last stanza religion aur borders ke paar jaati hai: har insaan ko respect karo — chahe 'heathen, Turk, or Jew' — kyunki jahan Mercy, Love aur Pity hai, wahan God present hain!",
        },
      ],
      keyTerms: [
        { term: "The Human Form Divine", definition: "Blake's central belief that divinity resides actively within loving, compassionate human beings rather than distant dogma." },
      ],
      importantDates: [
        { date: "1789 CE", event: "William Blake publishes Songs of Innocence ('The Divine Image')" },
      ],
      primarySources: ["William Blake — 'The Divine Image' (1789)"],
      hinglishRecallHook: "M-P-P-L = Heart, Face, Form Divine, Dress -> Love every 'heathen, Turk, or Jew'!",
      fiveMarkQuestion: "Explain how William Blake equates God and Humanity in 'The Divine Image'.",
      fiveMarkIntro: "Taken from Songs of Innocence (1789), 'The Divine Image' radiates Blake's joyous vision of radical Christian humanism.",
      fiveMarkPoints: [
        "Four Virtues of Delight: Mercy, Pity, Peace, and Love represent both divine attributes and authentic human compassion.",
        "Rejection of Distant Abstraction: Instead of an unseen sky deity, divinity expresses itself directly in human kindness during distress.",
        "Body as Sacred Image: Blake maps Mercy to the heart, Pity to the face, Love to the divine form, and Peace to human dress.",
        "Ethical Worship: Loving and comforting fellow human beings constitutes true worship of God.",
        "Universal Brotherhood: All people across faiths ('heathen, Turk, or Jew') carry this sacred spark wherever compassion dwells.",
      ],
      fiveMarkConclusion: "True spirituality lies in active earthly empathy rather than exclusive sectarian pride.",
    },
    {
      id: "eng8-t2-abstract",
      number: 2,
      title: "Blake's 'The Human Abstract' (Songs of Experience)",
      subtitle: "Cynical Counterpart: How Selfish Fear, Cruelty & Mystery Grow the Poison Tree",
      timeframe: "1794 Songs of Experience",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng8-cynic",
          label: "Corrupted Mirror: Pity Needs Poverty, Mercy Needs Distress",
          dateOrPeriod: "Stanzas 1–2",
          keywords: ["Pity Needs Somebody Poor", "Mercy Needs Unhappiness", "Mutual Fear -> Peace", "Selfish Love Increases"],
          primarySource: "William Blake — 'The Human Abstract' (1794)",
          examSummary:
            "In the dark twin from 'Songs of Experience', Blake exposes hypocritical virtue: Pity wouldn't exist unless we made somebody poor; Mercy relies on keeping people miserable; and Mutual Fear breeds a fake 'peace' as 'selfish loves increase'.",
          hinglishHook: "Experience Twist! 'Pity would be no more, if we did not make somebody poor' — Charity inequality par zinda rehti hai!",
          narrationTag: "Hypocritical Virtues",
          hinglishNarration:
            "Ab Blake ka dark 'Experience' side dekho: 'The Human Abstract' bolta hai ki society mein Pity aur Mercy tabhi bachte hain jab hum logon ko poor aur unhappy banake rakhein!",
        },
        {
          id: "hs-eng8-tree",
          label: "Cruelty's Snare & The Tree of Mystery",
          dateOrPeriod: "Stanzas 3–5",
          keywords: ["Cruelty Knits a Snare", "Waters with Fears", "Roots of Humility", "Tree of Mystery & Caterpillar/Fly"],
          primarySource: "Allegory of the Tree of Mystery growing inside the human brain",
          examSummary:
            "Cruelty plants a seed watered with tears of fear, pushing up 'Humility' underneath before branching into the dark 'Tree of Mystery'—bearing Deceit's sweet fruit, sheltering the Raven, and feeding priests (Caterpillar and Fly).",
          hinglishHook: "Tree of Mystery Symbol: Fear + Fake Humility + Priestcraft -> Sweet-looking Fruit of Deceit!",
          narrationTag: "Tree of Mystery",
          hinglishNarration:
            "Cruelty fear ke aansuon se paudha ugaati hai, jo 'Humility' ke neeche badh kar 'Mystery' ka dark tree ban jaata hai — jiske sweet fruits Deceit hain aur jahan Raven aur Caterpillar rehte hain!",
        },
        {
          id: "hs-eng8-brain",
          label: "'Grows There in the Human Brain' (No External Forest)",
          dateOrPeriod: "Final Stanza Epiphany",
          keywords: ["Gods of Earth & Sea", "Searched Nature in Vain", "Inside the Human Brain", "Psychological Corruption"],
          primarySource: "Closing couplet: 'There grows one in the Human Brain'",
          examSummary:
            "Gods of earth and sea search all of Nature in vain looking for this poisonous Tree of Mystery—because it does not exist in nature at all; it grows solely inside the 'Human Brain' bred by institutional hypocrisy and greed.",
          hinglishHook: "Chilling Climax: Nature mein yeh poison tree kahin nahi hai — yeh sirf 'HUMAN BRAIN' mein ugta hai!",
          narrationTag: "Roots in Human Brain",
          hinglishNarration:
            "Poem ka ending terrifying hai: saari Earth aur Sea mein dhundhne par bhi yeh Tree of Mystery nahi milta — kyunki yeh seedha corrupted 'Human Brain' ke andar ugta hai!",
        },
      ],
      keyTerms: [
        { term: "The Tree of Mystery", definition: "Blake's allegory for institutional priestcraft, false humility, and self-deceiving hypocrisy born inside the mind." },
        { term: "Mutual Fear", definition: "Cynical substitute for genuine Peace in Experience, where cowed citizens avoid conflict only from dread." },
      ],
      importantDates: [
        { date: "1794 CE", event: "William Blake publishes Songs of Experience ('The Human Abstract')" },
      ],
      primarySources: ["William Blake — 'The Human Abstract' (1794)"],
      hinglishRecallHook: "Pity needs Poverty + Mercy needs Pain + Fear = Fake Peace -> Mystery Tree grows in HUMAN BRAIN!",
      fiveMarkQuestion: "Explain why 'The Human Abstract' is considered an ironic counterpart to 'The Divine Image', focusing on the Tree of Mystery.",
      fiveMarkIntro: "Pairing Songs of Innocence and Songs of Experience, Blake contrasts authentic compassion with society's corrupted substitutes.",
      fiveMarkPoints: [
        "Subversion of the Four Virtues: Unlike Innocence's spontaneous Mercy, Pity, Peace, and Love, Experience twists them into cynical dependencies.",
        "Exploitative Charity: Pity requires keeping others poor, Mercy feeds on misery, and Peace rests only on 'mutual fear'.",
        "Birth of the Tree of Mystery: Cruelty sows a snare watered by tears of fear, pushing down roots of hypocritically submissive 'Humility'.",
        "Fruit of Deceit: Its thick shade breeds superstition (Raven) and exploitative priestcraft (Caterpillar and Fly).",
        "Psychological Origin: Though gods search Earth and Sea in vain, the poisonous tree exists exclusively within the corrupted 'Human Brain'.",
      ],
      fiveMarkConclusion: "Blake exposes how religious dogma and inequality grow from mental corruption rather than divine law.",
    },
    {
      id: "eng8-t3-contraries",
      number: 3,
      title: "Contrary States: Innocence vs Experience Poetics",
      subtitle: "Irony, Allegory, Simple Ballad Rhythm vs Dark Biblical Depth",
      timeframe: "Comparative Critical Synthesis",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng8-contrary",
          label: "Two Contrary States of the Human Soul",
          dateOrPeriod: "Blake's Philosophy",
          keywords: ["Innocence (Trust/Love)", "Experience (Cynicism/Power)", "Without Contraries No Progression", "Dialectic"],
          primarySource: "Blake's 'Two Contrary States' subtitle",
          examSummary:
            "Blake doesn't reject 'The Divine Image' as naive; rather, Innocence and Experience form two contrary lenses on the human soul. True maturity recognises evil inside the Human Brain without surrendering Innocence's empathy.",
          hinglishHook: "Blake Rule: Innocence + Experience = 'Two Contrary States of the Human Soul' (Compare-Contrast Pakka Q!)",
          narrationTag: "Blake's Contraries",
          hinglishNarration:
            "Exam mein Innocence vs Experience compare aata hai! Blake dono states dikhakar batate hain ki real love aur corrupted power kaise ek hi human mind ke do sides hain.",
        },
        {
          id: "hs-eng8-diction",
          label: "Simple Hymn Rhythm vs Knotted Allegorical Symbol",
          dateOrPeriod: "Stylistic Shift",
          keywords: ["Quatrains (ABCB)", "Repetition & Parallelism", "Personified Abstractions", "Dark Gothic Imagery"],
          primarySource: "Poetic diction and meter differences between both poems",
          examSummary:
            "'The Divine Image' uses lucid hymn-like diction and open repetition ('Mercy, Pity, Peace and Love'), whereas 'The Human Abstract' deploys knotted logic, sinister creeping personifications (Cruelty knitting a snare), and gothic gloom.",
          hinglishHook: "Style Contrast: Simple Joyful Hymn ('Divine Image') vs Dense Gothic Allegory ('Human Abstract')!",
          narrationTag: "Style & Tone Shift",
          hinglishNarration:
            "Language bhi mood ke saath badalti hai: 'The Divine Image' simple aur song-like hai, jabki 'The Human Abstract' dense, eerie aur bitingly ironic hai.",
        },
        {
          id: "hs-eng8-social",
          label: "Industrial-Age Critique of Church & Poverty",
          dateOrPeriod: "1790s London",
          keywords: ["Institutional Religion Critique", "Poverty Alleviation vs Charity", "Freedom of Imagination"],
          primarySource: "Historical context of 1790s Industrial London",
          examSummary:
            "Writing amidst Industrial Revolution squalor and French Revolution upheaval, Blake attacked comfortable elites who praised 'Pity' and 'Humility' instead of dismantling poverty and tyranny.",
          hinglishHook: "Historical Context: 1790s London ke poverty aur Church hypocrisy par Blake ka direct attack!",
          narrationTag: "Social Critique",
          hinglishNarration:
            "1790s ke Industrial London mein gareebi aur child labour dekh kar Blake ne fake charity aur church hypocrisy ko expose kiya!",
        },
      ],
      keyTerms: [
        { term: "Contrary States", definition: "Blake's dialectical pairing of Innocence (trustful vision) and Experience (disillusioned institutional awareness)." },
      ],
      importantDates: [
        { date: "1794 CE", event: "Combined publication of Songs of Innocence and of Experience" },
      ],
      primarySources: ["Kaleidoscope Critical Notes on William Blake"],
      hinglishRecallHook: "Innocence vs Experience + Hymn vs Gothic Allegory + Anti-Poverty/Church Critique!",
      fiveMarkQuestion: "Contrast the tone, imagery, and philosophical outlook of Blake's 'The Divine Image' and 'The Human Abstract'.",
      fiveMarkIntro: "Paired across Blake's two master collections, these lyrics enact a sharp dialogue between ideal love and institutional corruption.",
      fiveMarkPoints: [
        "Moral Outlook: 'The Divine Image' celebrates unconditional empathy as God incarnate, whereas 'The Human Abstract' unmasks charity tied to inequality.",
        "Tone Shift: Luminous, trusting devotion gives way to biting psychological irony and cynical dread.",
        "Imagery Contrast: Heart, face, and radiant human warmth contrast with snares, weeping roots, ravens, and dark mystery.",
        "View of Peace: Innocence views peace as tender harmony; Experience views it as armed standoff ('mutual fear').",
        "Location of Sacred vs Evil: Divinity shines openly in every human form, while evil sprouts invisibly inside the 'Human Brain'.",
      ],
      fiveMarkConclusion: "Together they urge dismantling oppressive institutions so genuine human warmth can flourish.",
    },
  ]),

  "eng-9": buildTopicsFromSpecs([
    {
      id: "eng9-t1-xanadu",
      number: 1,
      title: "Xanadu Pleasure-Dome & Sacred River Alph",
      subtitle: "'A Vision in a Dream', Ten miles of fertile ground & Sunless Sea",
      timeframe: "Romanticism · Lines 1–24",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng9-dome",
          label: "Kubla Khan's Decree & Fertile Gardens",
          dateOrPeriod: "Lines 1–11",
          keywords: ["Kubla Khan", "Stately Pleasure-Dome", "Alph the Sacred River", "Incense-Bearing Trees"],
          primarySource: "S.T. Coleridge — 'Kubla Khan' (Opening Lines 1–11)",
          examSummary:
            "In Xanadu, Mongol emperor Kubla Khan decrees a 'stately pleasure-dome' near Alph, the sacred river plunging through 'caverns measureless to man / Down to a sunless sea'. Ten miles of walled fertile ground enclose winding streams, gardens, and ancient forests.",
          hinglishHook: "Xanadu = Kubla Khan's Pleasure-Dome + Sacred River Alph + Caverns measureless to man -> Sunless Sea!",
          narrationTag: "Xanadu Palace & River",
          hinglishNarration:
            "Coleridge ki dream-poem 'Kubla Khan' exotic Xanadu mein le jaati hai — jahan emperor ne ek stately pleasure-dome banaya, sacred river Alph 'caverns measureless to man' se guzarkar sunless sea mein girti hai!",
        },
        {
          id: "hs-eng9-chasm",
          label: "The Savage Chasm, Haunted Woman & Mighty Fountain",
          dateOrPeriod: "Lines 12–24",
          keywords: ["Deep Romantic Chasm", "Woman Wailing for Demon-Lover", "Mighty Fountain", "Chaff & Vaulting Hail"],
          primarySource: "Eruption of the sacred fountain in Lines 12–24",
          examSummary:
            "Contrast strikes abruptly: across a 'deep romantic chasm' haunted by a 'woman wailing for her demon-lover', the earth breathes in 'fast thick pants'—erupting a mighty fountain flinging huge rock fragments like 'rebounding hail' or chaff.",
          hinglishHook: "Supernatural Contrast: Peaceful garden vs Deep Romantic Chasm + Woman wailing for demon-lover + Volcanic fountain!",
          narrationTag: "Romantic Chasm & Fountain",
          hinglishNarration:
            "Ekdam se scene wild ho jaata hai! Ek 'deep romantic chasm' jahan ek woman apne demon-lover ke liye ro rahi hai — aur wahan se volcanic fountain rocks ko hailstones ki tarah hawa mein uchhalta hai!",
        },
        {
          id: "hs-eng9-contrast",
          label: "Man's Order vs Untamed Subconscious Nature",
          dateOrPeriod: "Symbolic Geography",
          keywords: ["Walled Ten Miles", "Measureless Caverns", "Sacred vs Savage", "Gothic Enchantment"],
          primarySource: "Structural juxtaposition of dome walls vs chaotic chasm",
          examSummary:
            "Kubla's tidy walls and gardens embody artificial human order, whereas the bottomless caverns, demon-haunted ravine, and violent fountain represent untamable elemental creativity and the unconscious mind.",
          hinglishHook: "Contrast: Kubla's neat walled Dome (Order) vs Measureless Caverns & Fountain (Wild Nature/Imagination)!",
          narrationTag: "Order vs Chaos",
          hinglishNarration:
            "Kubla ki walled palace human control dikhati hai, par bottomless caverns aur wild fountain nature aur human subconscious ki uncontrollable creative power!",
        },
      ],
      keyTerms: [
        { term: "Sacred River Alph", definition: "Mythical subterranean river traversing calm gardens, wild chasm, and endless sunless caverns." },
        { term: "A Vision in a Dream", definition: "Coleridge's subtitle explaining the poem originated in an opium-induced dream interrupted by a 'person from Porlock'." },
      ],
      importantDates: [
        { date: "1797 / 1816", event: "Composed after dream in 1797; published as a fragment in 1816" },
      ],
      primarySources: ["S.T. Coleridge — 'Kubla Khan' (Lines 1–24)"],
      hinglishRecallHook: "Xanadu Dome + Alph River -> Deep Romantic Chasm (Demon-Lover) -> Mighty Fountain eruption!",
      fiveMarkQuestion: "Contrast the peaceful imagery of Kubla Khan's gardens with the violent supernatural energy of the 'deep romantic chasm'.",
      fiveMarkIntro: "Coleridge's 'Kubla Khan' is built upon striking Romantic juxtapositions between serene artistry and primordial chaos.",
      fiveMarkPoints: [
        "Walled Serenity: Kubla Khan commands walls and towers enclosing ten miles of bright gardens, winding rills, and incense trees.",
        "Ancient Harmony: Sunny spots of greenery are cradled by primordial forests in orderly beauty.",
        "The Savage Chasm: Suddenly the landscape fractures into a cedar-covered ravine—'savage, holy and enchanted' beneath waning moonbeams.",
        "Erotic & Gothic Dread: Haunted by a 'woman wailing for her demon-lover', signalling uncontrollable passion.",
        "Volcanic Eruption: Earth pants violently to hurl a mighty fountain and dancing rocks before Alph plunges into lifeless tumult.",
      ],
      fiveMarkConclusion: "These sharp contrasts mirror the duality between conscious craft and wild imaginative inspiration.",
    },
    {
      id: "eng9-t2-miracle",
      number: 2,
      title: "Sunny Dome with Caves of Ice & Abyssinian Maid",
      subtitle: "Ancestral Voices Prophesying War, Dulcimer Song & Poet-Prophet Trance",
      timeframe: "Climax & Epilogue · Lines 25–54",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng9-cavesice",
          label: "'Sunny Pleasure-Dome with Caves of Ice!'",
          dateOrPeriod: "Lines 25–36",
          keywords: ["Ancestral Voices Prophesying War", "Shadow of Dome Floated", "Miracle of Rare Device", "Sunny Dome + Caves of Ice"],
          primarySource: "Reconciliation of opposites in Lines 31–36",
          examSummary:
            "Amidst tumult, Kubla hears 'Ancestral voices prophesying war!' Meanwhile, the pleasure-dome's shadow floats gracefully midway on the waves where fountain noise meets cavern roar—crowned by the supreme paradox: 'a sunny pleasure-dome with caves of ice!'",
          hinglishHook: "Ultimate Paradox: 'A sunny pleasure-dome with caves of ice' + 'Ancestral voices prophesying war'!",
          narrationTag: "Caves of Ice Miracle",
          hinglishNarration:
            "Yahan Coleridge ka sabse famous paradox aata hai: 'A miracle of rare device, A sunny pleasure-dome with caves of ice!' Jabki tumult ke beech se 'Ancestral voices prophesying war' sunayi deti hain.",
        },
        {
          id: "hs-eng9-maid",
          label: "The Abyssinian Maid & Mount Abora",
          dateOrPeriod: "Lines 37–48",
          keywords: ["Damsel with a Dulcimer", "Abyssinian Maid", "Singing of Mount Abora", "Could I Revive Within Me"],
          primarySource: "Shift to first-person poet speaker ('A damsel with a dulcimer')",
          examSummary:
            "Shifting into first person, the poet recalls a vision of an 'Abyssinian maid' playing a dulcimer and singing of Mount Abora. If only he could revive her divine symphony within himself, he would rebuild Xanadu purely through music and verse!",
          hinglishHook: "Poet Turn ('Could I revive within me'): Abyssinian maid + Dulcimer + Mount Abora = Creative inspiration!",
          narrationTag: "Abyssinian Maid",
          hinglishNarration:
            "Last stanza mein poet khud bolta hai: 'A damsel with a dulcimer' — agar woh us Abyssinian maid ka Mount Abora song apne andar revive kar paaye, toh bina bricks ke sirf poetry se dome bana de!",
        },
        {
          id: "hs-eng9-milk",
          label: "Flashing Eyes, Floating Hair & Honey-Dew Trance",
          dateOrPeriod: "Lines 49–54",
          keywords: ["Weave a Circle Round Him Thrice", "Holy Dread", "Honey-Dew", "Milk of Paradise"],
          primarySource: "Closing portrait of the inspired Romantic poet-seer",
          examSummary:
            "Witnessing the poet's rebuilt dome in air, onlookers cry 'Beware! Beware! His flashing eyes, his floating hair!'—weaving a triple protective circle in 'holy dread' around the genius who has fed on 'honey-dew' and drunk the 'milk of Paradise'.",
          hinglishHook: "Poet-Prophet Climax: 'Weave a circle round him thrice... fed on honey-dew & drunk the milk of Paradise'!",
          narrationTag: "Milk of Paradise",
          hinglishNarration:
            "Ending terrifying aur divine hai: inspired poet ki 'flashing eyes' aur 'floating hair' dekh kar log holy dread mein teen circle banate hain — kyunki usne 'milk of Paradise' pi liya hai!",
        },
      ],
      keyTerms: [
        { term: "Caves of Ice & Sunny Dome", definition: "Coleridge's supreme Romantic oxymoron symbolizing Imagination's power to unite irreconcilable opposites." },
        { term: "Milk of Paradise", definition: "Symbol of ecstatic, transcendent poetic inspiration separating the visionary bard from ordinary mortals." },
      ],
      importantDates: [
        { date: "1816 CE", event: "Published alongside Christabel, inaugurating High Romantic theory of Imagination" },
      ],
      primarySources: ["S.T. Coleridge — 'Kubla Khan' (Lines 25–54)"],
      hinglishRecallHook: "Sunny Dome + Caves of Ice -> Ancestral War -> Abyssinian Maid (Dulcimer) -> Circle Round Thrice + Milk of Paradise!",
      fiveMarkQuestion: "Explain the significance of the Abyssinian maid and why onlookers react with 'holy dread' to the poet in the closing stanza.",
      fiveMarkIntro: "The final stanza transforms 'Kubla Khan' into a dazzling manifesto on the divine madness and creative supremacy of poetry.",
      fiveMarkPoints: [
        "Shift to the Poet-Self: Moving from Xanadu's emperor, Coleridge introduces his own personal quest for lost visionary music.",
        "Abyssinian Maid & Dulcimer: Her exotic song of Mount Abora represents the purest spark of artistic inspiration.",
        "Supremacy of Art Over Stone: With 'music loud and long', the poet claims power to recreate Xanadu's dome purely in listeners' minds.",
        "Holy Dread & Triple Circle: Viewers cry 'Beware! Beware!' at his flashing eyes and floating hair, weaving a protective magic circle.",
        "Milk of Paradise: Concludes that true genius tastes transcendent truth—making the poet both blessed visionary and feared outsider.",
      ],
      fiveMarkConclusion: "Poetry achieves in air what emperors struggle to carve out of earth.",
    },
    {
      id: "eng9-t3-poetics",
      number: 3,
      title: "Fragment Aesthetics, Musicality & Poetic Devices",
      subtitle: "Alliteration, Assonance, 'Person from Porlock' & Unfinished Perfection",
      timeframe: "Romantic Poetics",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng9-music",
          label: "Hypnotic Sound Craft: Alliteration & Assonance",
          dateOrPeriod: "Auditory Magic",
          keywords: ["Xanadu / Alph / Five Miles", "Through Wood and Dale", "Soft Assonance vs Plosives", "Incantatory Rhythm"],
          primarySource: "Phonetic sound patterning in 'Kubla Khan'",
          examSummary:
            "Coleridge mirrors landscape shifts directly in sound: smooth liquids/m-sounds lull ('five miles meandering with a mazy motion'), whereas hard plosives explode during the fountain ('as if this earth in fast thick pants were breathing').",
          hinglishHook: "Alliteration Masterpiece: 'Five miles meandering with a mazy motion' — sound khud river ka flow feel karwata hai!",
          narrationTag: "Musicality & Sound",
          hinglishNarration:
            "Coleridge ki sound engineering dekho: 'Five miles meandering with a mazy motion' mein soft 'm' sounds river ki tarah behte hain!",
        },
        {
          id: "hs-eng9-oxymoron",
          label: "Reconciliation of Opposites & Oxymoron",
          dateOrPeriod: "Biographia Principle",
          keywords: ["Sun + Ice", "Sacred + Savage", "Tumult + Floating Shadow", "Secondary Imagination"],
          primarySource: "Coleridge's doctrine of uniting opposites",
          examSummary:
            "Embodying Coleridge's theory of Imagination, 'Kubla Khan' balances impossible pairs: warmth and ice ('sunny pleasure-dome with caves of ice'), stillness and eruption, human construction and ancient war-cries.",
          hinglishHook: "Coleridge Theory: Imagination unites opposites — Sun + Ice, Order + Chaos, Tumult + Stillness!",
          narrationTag: "Reconciling Opposites",
          hinglishNarration:
            "Coleridge kehte the ki true poetic imagination opposites ko jodti hai — jaise 'sunny pleasure-dome with caves of ice'!",
        },
        {
          id: "hs-eng9-porlock",
          label: "The Fragment Myth & 'Person from Porlock'",
          dateOrPeriod: "Romantic Fragment",
          keywords: ["1816 Preface", "Purchas's Pilgrimage", "Interrupted Dream", "Open-Ended Mystery"],
          primarySource: "Coleridge's prose preface about the visitor from Porlock",
          examSummary:
            "Coleridge prefaced the poem by claiming an unannounced 'person on business from Porlock' interrupted his dream transcription—leaving it an enchanting 'fragment' whose abrupt break paradoxically completes its exploration of fleeting inspiration.",
          hinglishHook: "'Person from Porlock' ne Coleridge ka dream toda — par yeh 'fragment' itself Romanticism ki complete masterpiece ban gayi!",
          narrationTag: "Porlock Fragment",
          hinglishNarration:
            "1816 preface mein Coleridge ne likha ki 'Person from Porlock' ne unka dream tod diya — par ajeeb baat yeh hai ki adhoori hokar bhi yeh poem artistically complete lagti hai!",
        },
      ],
      keyTerms: [
        { term: "Person from Porlock", definition: "Proverbial uninvited intruder in Coleridge's 1816 preface symbolizing mundane reality shattering creative trance." },
      ],
      importantDates: [
        { date: "1797 CE", event: "Coleridge reads Purchas his Pilgrimage before dreaming Xanadu" },
      ],
      primarySources: ["Kaleidoscope Notes & Coleridge's 1816 Preface"],
      hinglishRecallHook: "Mazy motion (Alliteration) + Sunny/Ice (Opposites) + Person from Porlock (Fragment)!",
      fiveMarkQuestion: "Discuss how Coleridge uses sound devices and the motif of the 'incomplete fragment' in 'Kubla Khan'.",
      fiveMarkIntro: "Subtitled 'A Vision in a Dream', 'Kubla Khan' captivates as much through auditory hypnosis as through visual splendour.",
      fiveMarkPoints: [
        "Liquid Alliteration: 'Five miles meandering with a mazy motion' enacts the serene winding flow of the Alph through gentle nasals.",
        "Explosive Onomatopoeia: Abrupt stressed beats ('fast thick pants', 'huge fragments vaulted') reproduce the fountain's violent eruption.",
        "Harmonised Opposites: 'Sunny pleasure-dome with caves of ice' fuses thermal extremes inside a single miraculous image.",
        "Dramatic Shift: The third stanza's break from third-person description to urgent first-person longing dramatizes fading inspiration.",
        "Porlock Interruption: Framing the work as an interrupted fragment turns loss of dream-memory into the poem's deepest theme.",
      ],
      fiveMarkConclusion: "What appears fractured on paper attains timeless perfection in musical resonance.",
    },
  ]),

  "eng-10": buildTopicsFromSpecs([
    {
      id: "eng10-t1-dickinson",
      number: 1,
      title: "Emily Dickinson's 'Trees' (Summer Tassels & Sun-Chivalry)",
      subtitle: "Trees like Tassels, Wind's Esthetic Song, Birds, Sun & Mystic Reverie",
      timeframe: "American Lyric · 'Trees'",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng10-tassels",
          label: "Trees Like Tassels & Sun's Miniature Concert",
          dateOrPeriod: "Stanzas 1–2",
          keywords: ["Emily Dickinson", "Trees Like Tassels", "Breeze's Esthetic Song", "Birds & Squirrels"],
          primarySource: "Emily Dickinson — 'The Trees like Tassels—hit—and swung'",
          examSummary:
            "Dickinson opens with vibrant motion: trees swing like festive tassels as a gentle breeze tunes a miniature 'lyric' of song—where humming insects, busy birds, and small woodland creatures join summer's carefree symphony.",
          hinglishHook: "Opening Simile: 'The Trees like Tassels—hit—and swung' — summer breeze mein poora forest ek live concert ban jaata hai!",
          narrationTag: "Tassels & Breeze Concert",
          hinglishNarration:
            "Emily Dickinson ki poem 'Trees' pure summer celebration se shuru hoti hai — trees festive tassels ki tarah jhoomti hain aur breeze ek miniature orchestral concert chhedti hai!",
        },
        {
          id: "hs-eng10-chivalry",
          label: "The Sun's 'Chivalry' & Mystic Afternoon Peace",
          dateOrPeriod: "Stanzas 3–4",
          keywords: ["Sun Shone Whole", "Gallant Orchards", "Hesperides / Amber", "Reverential Quiet"],
          primarySource: "Personification of the sun greeting summer orchards",
          examSummary:
            "The sun enters like a gallant knight offering warm chivalry to flowers and orchids, bathing meadows in amber light. Time slows to a breathless reverie where ordinary backyards gleam with mythic splendour.",
          hinglishHook: "Sun = Gallant knight showing 'chivalry' to flowers! Simple garden mystic paradise ban jaata hai!",
          narrationTag: "Sun's Gallantry",
          hinglishNarration:
            "Dickinson Sun ko ek gallant gentleman ki tarah dikhati hain jo flowers ko warm salute karta hai — aam sa garden golden amber magic se bhar jaata hai!",
        },
        {
          id: "hs-eng10-dash",
          label: "Dickinson's Signature Dashes & Ecstatic Witness",
          dateOrPeriod: "Form & Voice",
          keywords: ["Em-Dashes (—)", "Capitalised Nouns", "Hymn Ballad Stanzas", "Sacred Wonder in Nature"],
          primarySource: "Dickinson's distinct punctuation and quiet domestic sublime",
          examSummary:
            "Using abrupt dashes, slanted rhymes, and capitalized nouns, Dickinson preserves breathless spontaneity—ending in awestruck silence before nature's brief, fleeting summer majesty.",
          hinglishHook: "Dickinson Style: Dashes (—) + Capital Nouns + Hymn Rhythm = Breathless summer wonder!",
          narrationTag: "Dickinson's Voice",
          hinglishNarration:
            "Dickinson ke famous dashes (—) aur capitalized words poem ko breathless pause dete hain, jaise reader khud summer breeze ko feel kar raha ho.",
        },
      ],
      keyTerms: [
        { term: "Dickinson's Dashes (—)", definition: "Characteristic punctuation creating rhythmic pauses, breathless excitement, and open associative gaps." },
      ],
      importantDates: [
        { date: "c. 1862 CE", event: "Composed during Emily Dickinson's prolific Amherst peak" },
      ],
      primarySources: ["Emily Dickinson — 'Trees' (Kaleidoscope)"],
      hinglishRecallHook: "Trees = Tassels | Breeze = Musician | Sun = Chivalry | Dashes = Breathless Wonder!",
      fiveMarkQuestion: "Describe how Emily Dickinson celebrates the sights, sounds, and quiet grandeur of summer in 'Trees'.",
      fiveMarkIntro: "Emily Dickinson's lyric 'Trees' transforms an ordinary summer afternoon into a sensory festival of motion, music, and reverence.",
      fiveMarkPoints: [
        "Festive Motion: Trees sway like playful tassels, turning the breeze into a joyous visual dance.",
        "Acoustic Symphony: Gentle winds perform an 'esthetic' score echoed by birds, bees, and rustling leaves.",
        "Personified Sun: Light gleams across blooms with courtly 'chivalry', uniting earth and sky harmoniously.",
        "Microscopic Wonder: Rather than grand Alps, Dickinson uncovers timeless majesty inside a sunlit orchard.",
        "Rhythmic Innovation: Crisp hymn meter, unexpected dashes, and bright verbs sustain effortless energy.",
      ],
      fiveMarkConclusion: "Ordinary nature becomes an intimate sanctuary of quiet transcendence.",
    },
    {
      id: "eng10-t2-yeats",
      number: 2,
      title: "W.B. Yeats's 'The Wild Swans at Coole'",
      subtitle: "Nineteen Autumns, Nine-and-Fifty Swans, Ageing Speaker & Unwearied Hearts",
      timeframe: "Modernist Lyric · 1916/1919",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng10-swans",
          label: "59 Swans on October Twilight Water",
          dateOrPeriod: "Stanzas 1–2",
          keywords: ["Coole Park", "October Twilight", "Nine-and-Fifty Swans", "Nineteenth Autumn"],
          primarySource: "W.B. Yeats — 'The Wild Swans at Coole' (Stanzas 1–2)",
          examSummary:
            "At Lady Gregory's estate in Coole Park on a crisp October evening, an ageing poet counts fifty-nine wild swans drifting upon still water. Remembering his first count nineteen autumns earlier, he watches them suddenly mount into 'great broken rings' with echoing bell-beat wings.",
          hinglishHook: "Numbers Yaad Rakho: October twilight + 59 Swans + 19th Autumn -> Sudden flight in 'great broken rings'!",
          narrationTag: "19 Autumns at Coole",
          hinglishNarration:
            "W.B. Yeats ki poem October twilight mein Coole Park ki still lake par shuru hoti hai! Ageing poet 59 wild swans dekhte hain — unhe 19 saal pehle ki apni first visit yaad aati hai.",
        },
        {
          id: "hs-eng10-sore",
          label: "'All's Changed' & My Heart Is Sore",
          dateOrPeriod: "Stanzas 3–4",
          keywords: ["Trod with Lighter Tread", "Heart Is Sore", "Unwearied Still", "Passion or Conquest"],
          primarySource: "Emotional core of Stanzas 3–4: human ageing vs eternal youth of swans",
          examSummary:
            "Looking at those radiant creatures makes his heart ache: 'All's changed' since he walked with a 'lighter tread' nineteen years ago. While the poet aged in loneliness and failed romance (Maud Gonne), the swans paddle 'unwearied still, lover by lover', their hearts never growing old.",
          hinglishHook: "Heartbreak Contrast: Poet aged ('heart is sore'), par Swans 'unwearied still, lover by lover' — unke hearts budhe nahi hote!",
          narrationTag: "Ageing vs Eternal Swans",
          hinglishNarration:
            "Poem ka emotional dil yahin hai: 19 saal mein poet budhe ho gaye aur 'heart is sore', par swans aaj bhi 'unwearied still, lover by lover' hain — passion aur conquest hamesha unke saath rehte hain!",
        },
        {
          id: "hs-eng10-vanish",
          label: "'To Find They Have Flown Away?'",
          dateOrPeriod: "Final Stanza",
          keywords: ["Mysterious, Beautiful", "Rushes & Delight", "Wake One Day", "Poetic Consolation vs Loss"],
          primarySource: "Final poignant question at Coole Park",
          examSummary:
            "Gazing at the 'mysterious, beautiful' flock, Yeats closes with quiet dread of mortality and abandonment: among what reeds will they nest and delight other men's eyes when he wakes one day to find they have finally flown away?",
          hinglishHook: "Poignant Ending: Ek din jab main uthunga aur paunga ki woh 'have flown away' — passing of life & beauty!",
          narrationTag: "Elegiac Final Question",
          hinglishNarration:
            "Last stanza ek moving sawaal par rukti hai: kal kis aur lake ke rushes mein yeh mysterious swans nest banayenge jab ek din poet jaagkar dekhega ki woh ud chuke hain?",
        },
      ],
      keyTerms: [
        { term: "Nineteen Autumns", definition: "Time elapsed since Yeats first visited Coole Park (1897–1916), sharpening his grief over lost youth." },
        { term: "Bell-Beat of Their Wings", definition: "Auditory metaphor comparing noisy rising swan wings to resonant tolling bells." },
      ],
      importantDates: [
        { date: "1916 / 1919", event: "Composed at Lady Gregory's Coole Park (1916); published in collection (1919)" },
      ],
      primarySources: ["W.B. Yeats — 'The Wild Swans at Coole'"],
      hinglishRecallHook: "October + 59 Swans + 19 Autumns -> Lighter tread gone -> Unwearied lovers -> Will they fly away?",
      fiveMarkQuestion: "Contrast the condition of the speaker with that of the swans in W.B. Yeats's 'The Wild Swans at Coole'.",
      fiveMarkIntro: "Set against autumn twilight at Coole Park, Yeats's lyric meditates wistfully on human ageing beside nature's perpetual renewal.",
      fiveMarkPoints: [
        "Setting of Maturity: October dryness and mirroring still water evoke late middle age and reflective calm.",
        "Speaker's Decline: Unlike nineteen autumns prior when he 'trod with a lighter tread', his heart now feels sore with disillusionment.",
        "Unwearied Vitality: The fifty-nine swans soar in 'great broken rings', untouched by emotional exhaustion or regret.",
        "Eternal Companionship: Paddling 'lover by lover' through cold streams, the swans retain unbroken passion and conquest.",
        "Dread of Transience: The closing question anticipates the final day when beauty departs or the speaker passes from life.",
      ],
      fiveMarkConclusion: "Yeats achieves timeless dignity by turning personal grief into universal meditation on time.",
    },
    {
      id: "eng10-t3-pair",
      number: 3,
      title: "Paired Poetics: Dickinson's Joy vs Yeats's Autumn Elegy",
      subtitle: "Compare Season, Tone, Symbolism of Motion & Time Consciousness",
      timeframe: "Paired Poetry Comparison",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng10-seasons",
          label: "High Summer Noon vs Crisp October Twilight",
          dateOrPeriod: "Seasonal Mood",
          keywords: ["Dickinson Summer Vibrancy", "Yeats Autumn Waning", "Chivalry vs Bell-Beat", "Moment vs 19 Years"],
          primarySource: "Paired CBSE comparison between Ch. 10 poems",
          examSummary:
            "Dickinson captures a single timeless summer afternoon bursting with bright chivalry and dance; Yeats lingers over a pale October twilight haunted by nineteen passing autumns and lost love.",
          hinglishHook: "Season Pair: Dickinson = Vibrant Noon/Summer (Momentary Joy); Yeats = Crisp October Twilight (19-Year Time)!",
          narrationTag: "Summer vs Autumn",
          hinglishNarration:
            "Dono poems ek hi unit mein contrast ke liye rakhi hain: Dickinson Summer ke ek happy moment ko celebrate karti hain, jabki Yeats October twilight mein 19 saal ka passage lament karte hain!",
        },
        {
          id: "hs-eng10-creatures",
          label: "Birds/Tassels vs Wild Swans",
          dateOrPeriod: "Natural Symbols",
          keywords: ["Playful Woodland Creatures", "Majestic Paired Swans", "Ephemeral vs Immortal"],
          primarySource: "Animal and plant motifs across both poems",
          examSummary:
            "Dickinson's insects and trees are playful participants in temporary summer bliss, whereas Yeats's cold-stream swans carry mythic permanence—outliving the mortal human watcher.",
          hinglishHook: "Symbols: Dickinson's playful trees/birds vs Yeats's majestic ageless swans!",
          narrationTag: "Natural Emblems",
          hinglishNarration:
            "Dickinson ke trees aur birds warm playmates hain, jabki Yeats ke swans ageless aur unwearied symbols hain jo human ageing ko mirror karte hain.",
        },
        {
          id: "hs-eng10-craft",
          label: "Punctuation Experiment vs Traditional Stanza Symmetry",
          dateOrPeriod: "Structural Design",
          keywords: ["Slant Rhyme & Dashes", "6-Line Yeatsian Stanzas (ABCBDD)", "Subtle Elegiac Tone"],
          primarySource: "Technical comparison of Dickinson & Yeats",
          examSummary:
            "Dickinson breaks formal symmetry with breathy dashes to mirror spontaneous delight; Yeats controls five disciplined six-line stanzas (ABCBDD), matching quiet resignation with austere grace.",
          hinglishHook: "Structure: Dickinson = Spontaneity & Dashes; Yeats = Disciplined 6-line reflective stanzas!",
          narrationTag: "Form & Structure",
          hinglishNarration:
            "Structure bhi theme match karta hai: Dickinson breathless dashes use karti hain, aur Yeats slow disciplined 6-line stanzas.",
        },
      ],
      keyTerms: [
        { term: "Elegiac Meditation", definition: "Reflective mourning for passing youth and ephemeral love as epitomized in Yeats's autumn twilight." },
      ],
      importantDates: [
        { date: "1923 CE", event: "W.B. Yeats wins the Nobel Prize in Literature" },
      ],
      primarySources: ["Kaleidoscope Paired Poetry Notes (Ch. 10)"],
      hinglishRecallHook: "Summer Moment (Dickinson) vs 19 Autumns (Yeats) | Dashes vs Measured Elegy!",
      fiveMarkQuestion: "Compare and contrast the mood, treatment of nature, and attitude toward time in Dickinson's 'Trees' and Yeats's 'The Wild Swans at Coole'.",
      fiveMarkIntro: "Paired together in Kaleidoscope, Dickinson and Yeats offer polar opposite responses to the natural world and human time.",
      fiveMarkPoints: [
        "Seasonal Mood: Dickinson immerses in radiant high summer; Yeats stands amidst cool, fading October twilight.",
        "Treatment of Time: Dickinson pauses inside a single timeless, joyful afternoon; Yeats suffers acutely under nineteen years of ageing.",
        "Nature's Relationship to Self: In 'Trees', nature warmly greets the poet with song and chivalry; in Yeats, the swans highlight his emotional isolation.",
        "Poetic Diction: Dickinson's exuberant dashes and verbs enact immediate delight, whereas Yeats's austere stanzas channel measured grief.",
        "Shared Insight: Both poets recognise nature as a mirror revealing deeper spiritual truths about human transience.",
      ],
      fiveMarkConclusion: "Together they span the emotional spectrum from childlike wonder to mature elegy.",
    },
  ]),

  "eng-11": buildTopicsFromSpecs([
    {
      id: "eng11-t1-ramanujan",
      number: 1,
      title: "A.K. Ramanujan's 'Time and Time Again'",
      subtitle: "Clocktowers of old towns, Communal riots, Zigzag sky & Mutual estrangement",
      timeframe: "Modern Indian Poetry",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng11-clocks",
          label: "Clocktowers & Two-Faced Town Rhythm",
          dateOrPeriod: "Stanza 1",
          keywords: ["Clocktowers of Any Old Town", "Slightly Different Times", "Beating Heart / Discord", "No Neutral Hour"],
          primarySource: "A.K. Ramanujan — 'Time and Time Again'",
          examSummary:
            "Opening with 'Or listen to the clocktowers / of any old well-managed city / beating their gongs round the clock, each slightly / off the others' time', Ramanujan introduces deep communal discord: even neighbours sharing one town live by slightly out-of-sync truths.",
          hinglishHook: "Opening Metaphor: Clocktowers 'slightly off the others' time' = Ek hi shehar mein logon ke beech subtle distrust!",
          narrationTag: "Out-of-Sync Clocktowers",
          hinglishNarration:
            "A.K. Ramanujan ki poem 'Time and Time Again' old cities ke clocktowers se shuru hoti hai jo ek saath nahi, balki thoda out-of-sync bajte hain — jo communities ke beech hidden friction ka symbol hai!",
        },
        {
          id: "hs-eng11-riots",
          label: "Peaceful Neighbourhoods Turned Violent Over Distances",
          dateOrPeriod: "Stanzas 2–3",
          keywords: ["Hindu / Christian / Muslim", "Backyard Quarrels", "Piece of Glass / Zigzag Sky", "Accidental Riot"],
          primarySource: "Imagery of communal tension turning sudden and lethal",
          examSummary:
            "Mixed alliances of Hindu, Christian, and Muslim neighbours coexist uneasily until trivial provocations spark sudden riots: a 'zigzag sky' cut by a jagged glass shard becomes a street weapon leaving innocent children struck down time and time again.",
          hinglishHook: "Sharp Image: Jagged glass fragment cutting a 'zigzag sky' -> Ordinary neighbourhood riot ban jaata hai!",
          narrationTag: "Communal Fracture",
          hinglishNarration:
            "Ek hi lane mein Hindu, Christian aur Muslim families rehti hain — par sudden suspicion aur petty quarrels mein wahi peaceful street violent riot ban jaati hai, aur aasman 'zigzag sky' dikhta hai.",
        },
        {
          id: "hs-eng11-cycle",
          label: "Cyclical Violence ('Time and Time Again')",
          dateOrPeriod: "Refrain Meaning",
          keywords: ["Repeating History", "Human Memory Failure", "Clock Gongs Echoing", "Irony of 'Well-Managed'"],
          primarySource: "Refrain title highlighting recurring sectarian hatred",
          examSummary:
            "The ironic title 'Time and Time Again' carries double meaning: literal ticking clocks and society's tragic failure to learn from communal bloodshed—repeating mutual suspicion cycle after cycle.",
          hinglishHook: "Double Meaning Title: Literal Clock Time + History repeating communal violence 'time and time again'!",
          narrationTag: "Cyclical Irony",
          hinglishNarration:
            "Title 'Time and Time Again' double punch deta hai — clocks ki ticking aur communal hatred ka baar-baar wapas aana!",
        },
      ],
      keyTerms: [
        { term: "Out-of-Sync Clocktowers", definition: "Ramanujan's opening image for fragmented social harmony beneath a 'well-managed city' facade." },
        { term: "Zigzag Sky", definition: "Fractured sky glimpsed through broken window/bottle glass during sudden communal riots." },
      ],
      importantDates: [
        { date: "Late 20th C", event: "Ramanujan's poetry diagnoses postcolonial urban Indian pluralism and strain" },
      ],
      primarySources: ["A.K. Ramanujan — 'Time and Time Again'"],
      hinglishRecallHook: "Clocktowers off-time -> Mixed streets -> Jagged glass 'zigzag sky' -> Hatred repeats Time and Time Again!",
      fiveMarkQuestion: "Explain the significance of the clocktower metaphor and the title in A.K. Ramanujan's 'Time and Time Again'.",
      fiveMarkIntro: "A.K. Ramanujan crafts an unsentimental warning about how fragile pluralism fractures repeatedly in modern Indian cities.",
      fiveMarkPoints: [
        "Disjointed Clocktowers: Each tower chimes 'slightly off the others' time', symbolizing subtle ideological and religious discord beneath apparent civic order.",
        "Ironic 'Well-Managed City': Exposes how tidy urban administration cannot heal deep mutual suspicion between communities.",
        "Sudden Flashpoint: Seemingly trivial disputes swiftly ignite deadly street riots among Hindu, Christian, and Muslim neighbours.",
        "Fractured Visuals: The 'zigzag sky' seen through shattered glass mirrors the broken peace of childhood and home.",
        "Cyclical Refrain: 'Time and Time Again' merges literal clockwork with humanity's tragic amnesia—repeating identical violence endlessly.",
      ],
      fiveMarkConclusion: "True peace requires bridging unspoken mistrust rather than relying on fragile civic facades.",
    },
    {
      id: "eng11-t2-kamaladas",
      number: 2,
      title: "Kamala Das's 'Blood' (Nallapat Ancestral House)",
      subtitle: "86-year-old Grandmother, Pure Nair Blood Pride vs Crumbling Mud Walls",
      timeframe: "Confessional Indian English Verse",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng11-grandma",
          label: "Grandmother's Aristocratic Nair Blood & Shell-Shaped Ears",
          dateOrPeriod: "Childhood Memory",
          keywords: ["Nallapat House", "86 Years Old", "Purest Royal Blood", "300-Year-Old House"],
          primarySource: "Kamala Das — 'Blood' (Opening memories of her great-grandmother)",
          examSummary:
            "Sitting in the courtyard of the 300-year-old Nalapat house, young Kamala listens to her proud 86-year-old great-grandmother boast of the 'oldest blood in the world'—clean, undiluted aristocratic lineage flowing since ancient times.",
          hinglishHook: "Great-Grandma (86 yrs): 'Oldest & purest blood!' — 300-year-old Nallapat house ki royal pride!",
          narrationTag: "Grandmother's Blood Pride",
          hinglishNarration:
            "Kamala Das ki confessional poem 'Blood' unki 86-year-old great-grandmother aur 300 saal purane Nallapat house ki memories se shuru hoti hai — jinhe apne ancient pure blood par bohot garv tha!",
        },
        {
          id: "hs-eng11-decay",
          label: "Decaying Mud Walls, White Ants & Grandmother's Death",
          dateOrPeriod: "Tragic Decay",
          keywords: ["Pillars Groaned", "Mud Walls Crying", "White Ants & Snakes", "Funeral Pyre"],
          primarySource: "Physical crumbling of the ancient ancestral mansion",
          examSummary:
            "As the child grows and departs to busy cities, the house groans in neglect—white ants devour wood, rats scurry, and rains erode red mud walls. Soon her grandmother's frail body burns on the pyre, leaving the poet crushed by guilt for failing to save the house.",
          hinglishHook: "House Collapse: White ants + Leaking roof + Grandma ki death -> Poet's deep guilt!",
          narrationTag: "House & Ancestor Loss",
          hinglishNarration:
            "Jab Kamala badi hokar shehar chali jaati hain, 300-year-old ghar white ants aur barish se tootne lagta hai — aur grandmother ki death ke baad poet ko guilt hota hai ki woh ghar nahi bacha paayi!",
        },
        {
          id: "hs-eng11-forgive",
          label: "'Forgive Me Mother' — Blood vs Impermanence",
          dateOrPeriod: "Confessional Closure",
          keywords: ["No New Mansion Bought", "Forgive Me", "False Pride in Purity", "Mortal Vulnerability"],
          primarySource: "Closing confession mourning both house and human mortality",
          examSummary:
            "Confessing 'I had learnt to look down upon the poor / With my purity', the poet confronts the irony: aristocratic blood cannot halt termites, decay, or cremation ashes. Her closing plea begs forgiveness of the house and ancestors.",
          hinglishHook: "Final Epiphany: Pure blood bhi termites, age aur death ko rok nahi sakta — Confessional remorse!",
          narrationTag: "Confessional Forgiveness",
          hinglishNarration:
            "Aakhri lines mein Kamala apni childhood pride aur helplessness dono confess karti hain — ki 'pure blood' ka arrogance time aur mortality ke aage bilkul helpless hai!",
        },
      ],
      keyTerms: [
        { term: "Nalapat House", definition: "Kamala Das's 300-year-old ancestral matrilineal Kerala home, symbolizing aristocratic heritage and inevitable decay." },
        { term: "Confessional Poetry", definition: "Intensely personal verse candidly confronting family guilt, pride, mortality, and failure." },
      ],
      importantDates: [
        { date: "1973 CE", event: "Kamala Das publishes 'Blood' in The Old Playhouse and Other Poems" },
      ],
      primarySources: ["Kamala Das — 'Blood'"],
      hinglishRecallHook: "86-yr Grandma (Pure Blood) + 300-yr Nalapat House -> White Ants & Death -> 'Forgive me' Confessional Remorse!",
      fiveMarkQuestion: "Trace how Kamala Das uses the decaying ancestral house in 'Blood' to critique inherited pride and express personal guilt.",
      fiveMarkIntro: "Kamala Das's 'Blood' weaves intimate childhood memory with stark confessional honesty about caste pride and mortality.",
      fiveMarkPoints: [
        "Aristocratic Illusion: Her 86-year-old great-grandmother proudly indoctrinates the child into believing their Nalapat 'blood' is the purest and oldest.",
        "Physical Decay: Termites, snakes, crumbling red mud walls, and groaning pillars expose the fragility beneath ancient grandeur.",
        "Emotional Betrayal: Failing her childhood promise to rebuild the house with gold, the poet feels crushed watching it perish.",
        "Levelling Death: At cremation, noble lineage burns identically to ordinary mortal flesh—debunking inherited superiority.",
        "Confessional Humility: Begging forgiveness, Das confronts both societal prejudice she absorbed and modern alienation from roots.",
      ],
      fiveMarkConclusion: "Time erodes ancient houses and false lineage pride alike, leaving only honest remorse.",
    },
    {
      id: "eng11-t3-indian",
      number: 3,
      title: "Modern Indian English Poetics: Ramanujan vs Kamala Das",
      subtitle: "Irony & Detachment vs Intimate Confessional Passion",
      timeframe: "Indian English Poetry",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng11-voice",
          label: "Objective Civic Irony vs Subjective Confessional Fire",
          dateOrPeriod: "Poetic Personas",
          keywords: ["Ramanujan's Cool Observer", "Das's Emotional First Person", "Free Verse Craft", "Modernist Urban Tension"],
          primarySource: "Voice contrast in Ch. 11 paired poems",
          examSummary:
            "Ramanujan adopts an observant, slightly detached civic voice dissecting public communal riots; Kamala Das speaks in raw, visceral first-person confession confronting private family nostalgia and guilt.",
          hinglishHook: "Voice Contrast: Ramanujan = Cool Detached Irony (Public Riots); Kamala Das = Raw Emotional Confession (Private Family)!",
          narrationTag: "Detached vs Confessional",
          hinglishNarration:
            "Dono modern Indian poets hain par style opposite: Ramanujan cool ironical observer hain jo public riots dikhate hain, jabki Kamala Das deeply emotional confessional voice use karti hain!",
        },
        {
          id: "hs-eng11-heritage",
          label: "Broken Legacy of Past in Postcolonial India",
          dateOrPeriod: "Shared Theme",
          keywords: ["Communal Memory", "Ancestral Home Decay", "Alienation in Cities", "Modernity vs Tradition"],
          primarySource: "Shared interrogation of Indian inheritance",
          examSummary:
            "Both poets examine India's troubled inheritance: Ramanujan warns against inherited religious hatred repeating violently, while Das mourns decaying feudal mansions and unravels inherited blood-purity snobbery.",
          hinglishHook: "Common Core: Past se mili Legacy — Ramanujan mein inherited hatred, Das mein inherited caste/blood pride!",
          narrationTag: "Troubled Inheritance",
          hinglishNarration:
            "Dono poems inherited burden par question karti hain: Ramanujan communal distrust par, aur Kamala Das crumbling feudal pride par.",
        },
        {
          id: "hs-eng11-craft",
          label: "Colloquial Indian Rhythm & Concrete Objects",
          dateOrPeriod: "Form & Idiom",
          keywords: ["Clocktowers & Glass", "Termites & Mud Walls", "Enjambment", "Unrhymed Free Verse"],
          primarySource: "Use of tactile everyday objects in Indian English verse",
          examSummary:
            "Both abandon stiff Victorian rhymes for supple free verse grounded in tangible Indian details—town clocktowers, red laterite/mud walls, monsoon leaks, and conch shells.",
          hinglishHook: "Concrete Indian Imagery = Clocktowers, Broken Glass, Termites, Red Mud Walls!",
          narrationTag: "Free Verse & Objects",
          hinglishNarration:
            "Colonial artificial rhymes chhod kar dono poets concrete Indian objects—clocktowers, glass shards, termites aur mud walls—se powerful free verse likhte hain.",
        },
      ],
      keyTerms: [
        { term: "Modern Indian English Idiom", definition: "Post-independence poetic style blending unadorned conversational English with authentic Indian landscapes." },
      ],
      importantDates: [
        { date: "1960s–1980s", event: "Ramanujan and Kamala Das pioneer modern Indian English poetry" },
      ],
      primarySources: ["Kaleidoscope Critical Notes (Ch. 11)"],
      hinglishRecallHook: "Ramanujan (Civic Irony) vs Das (Confessional Remorse) -> Both challenge Past Burdens in Free Verse!",
      fiveMarkQuestion: "Compare how A.K. Ramanujan and Kamala Das treat history, memory, and identity in 'Time and Time Again' and 'Blood'.",
      fiveMarkIntro: "Together, Ramanujan and Kamala Das showcase two vital poles of modern Indian English poetry.",
      fiveMarkPoints: [
        "Public vs Private Lens: Ramanujan dissects collective urban communalism; Das probes intimate matrilineal roots and childhood guilt.",
        "Tone & Distance: Ramanujan uses ironic, restrained understatement; Das pours raw confessional anguish.",
        "Critique of Inheritance: Both challenge toxic past baggage—repeating religious hostility in Ramanujan, aristocratic blood-pride in Das.",
        "Tactile Realism: Broken bottle glass, out-of-sync clocks, white ants, and crumbling mud walls ground abstract themes.",
        "Free Verse Mastery: Fluid enjambment and conversational rhythm suit restless modern Indian realities.",
      ],
      fiveMarkConclusion: "Both poets insist that unexamined history haunts the present until honestly confronted.",
    },
  ]),

  "eng-12": buildTopicsFromSpecs([
    {
      id: "eng12-t1-master",
      number: 1,
      title: "G.B. Shaw's 'Freedom': Master vs Slave Illusion",
      subtitle: "BBC Broadcast 1935: Is anyone truly 'free'? Nature's compulsion vs Social slavery",
      timeframe: "Non-Fiction · BBC Radio Essay",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng12-myth",
          label: "The Myth of Being a 'Free Person'",
          dateOrPeriod: "Opening Paradox",
          keywords: ["No Perfectly Free Person", "Eating/Sleeping/Breathing Compulsions", "Common Sense Limit", "Nature's Slaves"],
          primarySource: "G.B. Shaw — 'Freedom' (1935 Radio Address)",
          examSummary:
            "Opening with characteristic wit, playwright George Bernard Shaw declares nobody can do 'just what he likes': Nature forces every human to eat, drink, sleep, and breathe just to stay alive—making total absolute freedom impossible.",
          hinglishHook: "Shaw's Paradox: Absolute freedom myth hai! Nature humein khaane, sone aur saans lene par majboor karti hai!",
          narrationTag: "Nature's Compulsion",
          hinglishNarration:
            "G.B. Shaw apni witty 1935 essay 'Freedom' ek shocking statement se shuru karte hain: koi bhi insaan 100% free nahi hai kyunki Nature humein eat, sleep aur breathe karne ko force karti hai!",
        },
        {
          id: "hs-eng12-master",
          label: "Why the Master Is Often More Enslaved Than the Servant",
          dateOrPeriod: "Social Slavery",
          keywords: ["Man-to-Man Slavery", "Master Bound by Status", "Slave Gains Leisure", "Illusion of Wealth"],
          primarySource: "Shaw's satirical proof comparing wealthy masters and workers",
          examSummary:
            "Where artificial human slavery enters, Shaw flips expectations: rich aristocrats spend their lives chained to social etiquette, managing servants, taxes, and status anxiety—often enjoying LESS genuine freedom than a humble gardener or cook after work hours.",
          hinglishHook: "Shaw Twist: Rich Master etiquette, property aur servants manage karne mein zyada trapped hota hai!",
          narrationTag: "Master vs Slave Irony",
          hinglishNarration:
            "Shaw mast satire karte hain: ek rich master social status, etiquette aur property manage karne mein itna uljha rehta hai ki aksar woh apne servant se bhi kam free hota hai!",
        },
        {
          id: "hs-eng12-respect",
          label: "Tyranny of Respectability & Fashion",
          dateOrPeriod: "Cultural Chains",
          keywords: ["Slaves of Custom", "Dress & Manners", "Fear of Neighbours", "Karl Marx Echo"],
          primarySource: "Shaw's critique of middle-class conformism",
          examSummary:
            "People surrender freedom not just to governments, but to invisible tyrants: fashion, 'respectability', party loyalty, and fear of what neighbours will say—wearing uncomfortable clothes and repeating borrowed opinions.",
          hinglishHook: "Invisible Jailors = Fashion, Respectability & 'Log Kya Kahenge'!",
          narrationTag: "Conformity's Chains",
          hinglishNarration:
            "Hum sirf laws ke nahi, balki Fashion, Respectability aur 'neighbours kya sochenge' ke invisible gulam hain!",
        },
      ],
      keyTerms: [
        { term: "Natural vs Artificial Slavery", definition: "Natural slavery = biological necessities (food, sleep); Artificial = exploitative human laws forcing others to do your work." },
      ],
      importantDates: [
        { date: "1935 CE", event: "George Bernard Shaw delivers 'Freedom' as a BBC radio talk" },
      ],
      primarySources: ["George Bernard Shaw — 'Freedom' (Kaleidoscope)"],
      hinglishRecallHook: "No 100% Free Person (Need to eat/sleep) + Rich Master trapped by status + Tyranny of 'Respectability'!",
      fiveMarkQuestion: "Explain G.B. Shaw's distinction between natural compulsion and artificial slavery, and why he claims masters are often unfree.",
      fiveMarkIntro: "In his witty BBC radio essay 'Freedom', George Bernard Shaw dismantles simplistic notions of political and personal liberty.",
      fiveMarkPoints: [
        "Biological Limits: Absolute freedom cannot exist because Nature forces all mortals to spend hours eating, sleeping, and warming themselves.",
        "Artificial Slavery: Trouble begins when powerful elites force poorer classes to shoulder that natural labour for them.",
        "Burden of the Master: Wealthy masters lose freedom guarding property, obeying rigid social etiquette, and managing anxious households.",
        "Illusion of Leisure: Even idle aristocrats stay chained to status, bored rituals, and dependence on servants.",
        "Tyranny of Opinion: Conformism to fashion, party propaganda, and 'respectability' keeps citizens obediently unfree.",
      ],
      fiveMarkConclusion: "Recognizing our invisible chains is the necessary first step toward genuine liberty.",
    },
    {
      id: "eng12-t2-leisure",
      number: 2,
      title: "Fair Work Hours, Real Leisure & Democratic Illusion",
      subtitle: "Shorter workdays, Fair share of labour & Vote deception",
      timeframe: "Constructive Thesis",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng12-vote",
          label: "Why Democracy & Voting Don't Automatically Guarantee Freedom",
          dateOrPeriod: "Political Satire",
          keywords: ["Illusion of the Ballot", "Press & Propaganda", "Rule by Millionaires", "Economic Freedom"],
          primarySource: "Shaw's critique of formal suffrage without economic fairness",
          examSummary:
            "Shaw warns that casting a ballot every five years between two wealthy elites—while biased newspapers tell you what to think—creates an illusion of freedom unless economic dignity and shorter workdays back it up.",
          hinglishHook: "Ballot Illusion: 5 saal mein ek vote dena agar economic freedom na ho, toh press-politicians ka jaal ban sakta hai!",
          narrationTag: "Illusion of Vote",
          hinglishNarration:
            "Shaw ek sharp point uthate hain: har 5 saal mein vote daalna tabhi real freedom deta hai jab log economically secure hon aur biased media se manipulate na hon!",
        },
        {
          id: "hs-eng12-work",
          label: "True Freedom = Fair Share of Labour + Uninterrupted Leisure",
          dateOrPeriod: "Shaw's Formula",
          keywords: ["12 Hours vs 4 Hours Work", "Shared Necessary Labour", "Genuine Free Leisure", "Doing What You Like"],
          primarySource: "Shaw's pragmatic definition of freedom",
          examSummary:
            "Practical freedom means everyone shares society's necessary productive work fairly—say four hours daily—leaving generous, debt-free leisure hours where citizens truly choose how to read, paint, converse, or rest!",
          hinglishHook: "Shaw's Golden Formula: Sab thoda kaam (4 hrs) baant lein -> Baaki time PURE FREE LEISURE (yahi asli Freedom hai)!",
          narrationTag: "Shaw's Freedom Formula",
          hinglishNarration:
            "Asli Freedom kya hai? Shaw kehte hain jab har insaan society ka zaroori kaam equally share kare (say 4 hours), taaki bache hue time mein har koi genuinely woh kar sake jo use pasand hai!",
        },
        {
          id: "hs-eng12-law",
          label: "Rule of Traffic Laws That Increase Real Liberty",
          dateOrPeriod: "Common-Sense Rules",
          keywords: ["Rule of the Road", "Red Light Protects All", "Disciplined Cooperation", "Freedom Through Order"],
          primarySource: "Shaw's traffic-rule analogy for reasonable social laws",
          examSummary:
            "Unlike arbitrary tyranny, sensible social rules (like keeping to one side of the road) actually expand everyone's real freedom—preventing chaos so citizens move safely and swiftly.",
          hinglishHook: "Traffic Rule Example: Rules humein slow nahi karte, balki safe movement ki real freedom dete hain!",
          narrationTag: "Liberty via Order",
          hinglishNarration:
            "Jaise road par left chalne ka rule humein qaid nahi karta balki crash se bacha kar fast chalne ki freedom deta hai, waise hi fair laws liberty badhate hain.",
        },
      ],
      keyTerms: [
        { term: "Rule of the Road", definition: "Shaw's analogy illustrating that rational public regulations enlarge practical freedom rather than restricting it." },
        { term: "Real Leisure", definition: "Unpressured free hours remaining after a citizen completes a fair share of socially necessary work." },
      ],
      importantDates: [
        { date: "1935 CE", event: "Shaw's Fabian socialist vision articulated on BBC radio" },
      ],
      primarySources: ["George Bernard Shaw — 'Freedom' Conclusion"],
      hinglishRecallHook: "Fair Work Sharing + Unencumbered Leisure + Traffic-Rule Order = True Freedom!",
      fiveMarkQuestion: "How, according to G.B. Shaw, can genuine freedom be achieved in modern society, and why does he criticize the illusion of voting?",
      fiveMarkIntro: "Rather than anarchic lawlessness, Shaw defines real freedom as equitable work paired with genuinely free leisure.",
      fiveMarkPoints: [
        "Critique of Hollow Voting: Merely dropping a ballot occasionally while controlled by wealthy press owners and economic hardship creates only an illusion of liberty.",
        "Equitable Sharing of Labour: Because survival demands work, everyone must contribute a fair portion rather than passing drudgery onto wage slaves.",
        "Expansion of Free Leisure: Shorter workdays (e.g., four hours) give every citizen genuine surplus hours to pursue art, thought, and personal joy.",
        "Enabling Social Rules: Like traffic regulations ('rule of the road'), sensible laws prevent bullying and protect collective mobility.",
        "Intellectual Independence: Citizens must question propaganda, custom, and shallow respectability.",
      ],
      fiveMarkConclusion: "True liberty rests upon economic fairness, free time, and independent civic judgement.",
    },
    {
      id: "eng12-t3-style",
      number: 3,
      title: "Shaw's Polemical Wit, Conversational Rhythm & Irony",
      subtitle: "Radio talk tone, Paradoxical aphorisms & Fabian persuasion",
      timeframe: "Rhetorical Technique",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng12-radio",
          label: "Conversational BBC Radio Directness ('You & Me')",
          dateOrPeriod: "Oral Prose Style",
          keywords: ["Conversational Address", "Short Punchy Sentences", "Rhetorical Questions", "Warm Provocation"],
          primarySource: "Oral cadence crafted for radio listeners",
          examSummary:
            "Designed for living-room radio audiences, Shaw speaks directly ('Now suppose...', 'Let us ask ourselves'), turning heavy political philosophy into brisk, humorous dinner-table debate.",
          hinglishHook: "Style Tip: Shaw BBC radio par bol rahe the — isliye short witty sentences aur direct 'You/Me' tone hai!",
          narrationTag: "Conversational Wit",
          hinglishNarration:
            "Kyunki yeh ek radio speech thi, Shaw heavy academic language ki jagah direct conversational questions aur sharp humour use karte hain.",
        },
        {
          id: "hs-eng12-paradox",
          label: "Shocking Paradoxes to Awaken Listeners",
          dateOrPeriod: "Shaw's Trademark",
          keywords: ["'Master Is the Real Slave'", "Inverted Assumptions", "Gentle Ridicule", "Lucid Logic"],
          primarySource: "Satirical reversals throughout the essay",
          examSummary:
            "Shaw disarms smugness through inverted paradox: proclaiming 'nobody is free' wakes listeners up so they examine who actually controls their time, money, and opinions.",
          hinglishHook: "Shaw's Trick = Shocking Paradox -> 'Master is a slave' -> Listener sochne par majboor!",
          narrationTag: "Strategic Paradox",
          hinglishNarration:
            "Shaw pehle ek shocking paradox bolte hain taaki listener ki smugness toote aur woh sachai par dhyaan de!",
        },
        {
          id: "hs-eng12-legacy",
          label: "Relevance to Consumerism & Hustle Culture Today",
          dateOrPeriod: "Contemporary Echo",
          keywords: ["Overwork Culture", "Media Conditioning", "Brand Slavery", "Work–Life Balance"],
          primarySource: "Enduring relevance of Shaw's 1935 insights",
          examSummary:
            "Nearly a century later, Shaw's critique anticipates modern burnout, algorithm-driven opinions, and luxury status traps—proving genuine freedom still lies in reclaimed time and independent thought.",
          hinglishHook: "Modern Connection: Aaj ki social media & status hustle mein Shaw ki 1935 warning 100% relevant hai!",
          narrationTag: "Modern Relevance",
          hinglishNarration:
            "Aaj ke hustle culture aur social media age mein Shaw ki 1935 warning aur zyada sach lagti hai — status ke peeche bhaagne mein hum apni leisure aur freedom kho dete hain!",
        },
      ],
      keyTerms: [
        { term: "Shavian Wit", definition: "George Bernard Shaw's signature combination of conversational clarity, shocking paradox, and social satire." },
      ],
      importantDates: [
        { date: "1925 CE", event: "G.B. Shaw wins the Nobel Prize in Literature" },
      ],
      primarySources: ["Kaleidoscope Critical Notes on 'Freedom'"],
      hinglishRecallHook: "Radio Directness + Shavian Paradox + Timeless Burnout/Consumer Critique!",
      fiveMarkQuestion: "Comment on G.B. Shaw's prose style and use of humour and paradox in his essay 'Freedom'.",
      fiveMarkIntro: "Originally delivered as a BBC broadcast, 'Freedom' showcases G.B. Shaw's mastery of persuasive, witty, accessible prose.",
      fiveMarkPoints: [
        "Direct Oral Intimacy: Frequent second-person appeals and rhetorical questions involve listeners effortlessly in philosophical inquiry.",
        "Provocative Paradox: Opening with 'there is no such thing as freedom' hooks attention by overturning cliché.",
        "Domestic Everyday Analogies: Uses eating, sleeping, traffic rules, and rich hosts managing servants instead of dry legal jargon.",
        "Playful Satire: Gently mocks aristocrats, voters, and respectable conformists without losing constructive warmth.",
        "Structural Clarity: Moves smoothly from biological limits to social exploitation and practical solutions of shared work and leisure.",
      ],
      fiveMarkConclusion: "Shaw proves serious political philosophy becomes unforgettable when seasoned with common sense and wit.",
    },
  ]),

  "eng-13": buildTopicsFromSpecs([
    {
      id: "eng13-t1-stream",
      number: 1,
      title: "Virginia Woolf's 'The Mark on the Wall': Stream of Consciousness",
      subtitle: "From a tiny speck above the mantelpiece to Lost Objects, Afterlife & History",
      timeframe: "Modernist Essay-Fiction · 1917",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng13-mark",
          label: "The Tiny Mark Above the Mantelpiece",
          dateOrPeriod: "Mid-January Fire",
          keywords: ["Six Inches Above Mantelpiece", "Nail vs Rose Leaf", "Cigarette Smoke", "Refusal to Stand Up"],
          primarySource: "Virginia Woolf — 'The Mark on the Wall' (1917)",
          examSummary:
            "Warm beside a January fire, the narrator spots a small round black mark six inches above the mantelpiece. Too comfortable to rise and inspect it closely, she lets her mind drift freely—guessing it might be a nail from an old miniature portrait or a bruised rose-leaf.",
          hinglishHook: "Premise: Wall par ek tiny black mark! Uth kar check karne ke bajay Narrator ka mind flights of thought par ud jaata hai!",
          narrationTag: "The Tiny Trigger",
          hinglishNarration:
            "Virginia Woolf ki pioneering modernist story mein narrator January fire ke paas baith kar wall par ek chhota black mark dekhti hain — aur uthkar dekhne ke bajay unka mind wild thoughts mein ud jaata hai!",
        },
        {
          id: "hs-eng13-lost",
          label: "Mystery of Life, Lost Property & the Tube Metaphor",
          dateOrPeriod: "Free Association",
          keywords: ["Lost Bookbinding Tools", "Opal & Cats' Eyes", "50 mph Tube Train", "Afterlife Metaphor"],
          primarySource: "Woolf's meditation on the rapidity and fragility of modern existence",
          examSummary:
            "One nail recalls former tenants, lost bookbinding tools, and life's dizzying speed—like being shot through the Underground Tube at fifty miles an hour, dumped naked into the next world without hairpins or certainty.",
          hinglishHook: "Famous Metaphor: Modern life = 50 mph underground Tube train se shot out hona — dizzying speed & uncertainty!",
          narrationTag: "Tube Train of Life",
          hinglishNarration:
            "Ek nail ke khayal se narrator life ki mystery par pahunch jaati hain — ki hum 50 mph ki Underground Tube train ki tarah zindagi se shoot out ho jaate hain aur kuch permanence nahi bachta!",
        },
        {
          id: "hs-eng13-antiquary",
          label: "Mocking Retired Colonels & Rigid Facts",
          dateOrPeriod: "Anti-Authoritarian Turn",
          keywords: ["Retired Colonel's Arrowhead", "Learned Gentlemen", "Dusty Antiquities", "Futile Certainties"],
          primarySource: "Woolf's satire of pompous antiquaries and masculine scholarship",
          examSummary:
            "Speculating the mark might be a tomb mound barrow brings out sharp satire: a retired Colonel digging up bones in vain pride—mocking the self-important 'masculine' obsession with fixing rigid facts, dates, and hierarchies.",
          hinglishHook: "Woolf Satire: Retired Colonel & rigid scholars jo dates aur dead facts par garv karte hain while missing real beauty!",
          narrationTag: "Satire of Facts",
          hinglishNarration:
            "Mind barrows aur retired Colonels par jaata hai — jahan Woolf male Victorian scholars aur military arrogance ka mazak udaati hain jo har cheez ko rigid facts mein bandhna chahte hain.",
        },
      ],
      keyTerms: [
        { term: "Stream of Consciousness", definition: "Modernist literary technique recording the fluid, associative cascade of thoughts, sensations, and memories." },
        { term: "Interior Monologue", definition: "Unbroken inner reverie triggered by a trivial physical speck on a living-room wall." },
      ],
      importantDates: [
        { date: "1917 CE", event: "Woolf publishes 'The Mark on the Wall' via the Hogarth Press amidst WWI" },
      ],
      primarySources: ["Virginia Woolf — 'The Mark on the Wall'"],
      hinglishRecallHook: "Tiny Wall Mark -> Nail/Former Tenants -> 50mph Tube Life -> Retired Colonel Satire!",
      fiveMarkQuestion: "Trace how Virginia Woolf uses the tiny mark on the wall to explore modern life and satirize rigid academic certainty.",
      fiveMarkIntro: "'The Mark on the Wall' showcases Virginia Woolf's revolutionary shift away from external plot toward fluid interior perception.",
      fiveMarkPoints: [
        "Observational Trigger: Refusing to get up to inspect a black speck lets idle contemplation roam freely across memory and philosophy.",
        "Speed & Ephemerality: Lost objects and vanished tenants evoke life's bewildering pace—likened to shooting out of a 50-mph Tube train.",
        "Distrust of Dogma: She mocks 'learned gentlemen' and retired Colonels clinging to rigid facts, Whitaker's Table of Precedency, and antiquarian dates.",
        "Feminist Subtext: Questions patriarchal authority, dull rules, and the illusion that external honours hold real permanence.",
        "Fluid Truth: Suggests subjective imagination grasps reality more richly than dry factual inventories.",
      ],
      fiveMarkConclusion: "Ordinary domestic stillness becomes a liberating critique of patriarchal certainty.",
    },
    {
      id: "eng13-t2-snail",
      number: 2,
      title: "Whitaker's Table, War Shadow & The Final 'Snail' Twist",
      subtitle: "Nature's quiet tree growth vs WWI gloom — 'Ah, the mark on the wall! It was a snail'",
      timeframe: "Climax & Epilogue",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng13-whitaker",
          label: "Whitaker's Table of Precedency & Masculine Control",
          dateOrPeriod: "Middle Passage",
          keywords: ["Whitaker's Almanack", "Archbishop vs Lord Chancellor", "War & Sunday Roasts", "No Real Standard"],
          primarySource: "Woolf's critique of hierarchical rulebooks and wartime dullness",
          examSummary:
            "Woolf mocks 'Whitaker's Table of Precedency'—where bishops rank over generals and every citizen knows his rigid slot—exposing how patriarchal convention turns joyful life into stale bureaucracy amidst World War I.",
          hinglishHook: "Whitaker's Table = Rigid social hierarchy rulebook jisse Woolf war aur boredom ka symbol maanti hain!",
          narrationTag: "Whitaker's Hierarchy",
          hinglishNarration:
            "Woolf 'Whitaker's Table of Precedency' par taunt maarti hain — ki kaise society ranks aur protocols mein insaan ki living spirit ko box kar deti hai!",
        },
        {
          id: "hs-eng13-tree",
          label: "The Quiet Tree Metaphor: Natural Growth Without Effort",
          dateOrPeriod: "Lyrical Sanctuary",
          keywords: ["Growing Tree", "Sap Rising Silently", "Shelter for Birds", "Escaping Human Noise"],
          primarySource: "Woolf's luminous reverie of an ancient quiet tree",
          examSummary:
            "Retreating from loud war talk, Woolf imagines a living tree—its sap rising quietly, branches waving in April winds, birds nesting unbothered by titles or war—celebrating nature's effortless, un-ambitious rhythm.",
          hinglishHook: "Peaceful Sanctuary: Tree imagery = Silent growth, sap rising, zero ego — World War ke shor se rescue!",
          narrationTag: "Tree of Quiet Nature",
          hinglishNarration:
            "War aur hierarchy se thak kar narrator ek silent tree ke baare mein sochti hain — jahan sap quietly chadhta hai aur nature bina kisi ambition ya violence ke grow karti hai.",
        },
        {
          id: "hs-eng13-snail",
          label: "The Intrusion & Comic Reveal: 'It Was a Snail'",
          dateOrPeriod: "Closing Line Twist",
          keywords: ["'Going Out to Buy a Newspaper'", "'Curse This War!'", "No Use Buying Papers", "It Was a Snail!"],
          primarySource: "Closing abrupt interruption shattering reverie",
          examSummary:
            "Suddenly, a second voice enters angrily: 'I'm going out to buy a newspaper... Nothing ever happens. Curse this war!'—glancing up to kill the daydream: 'All the same, I don't see why we should have a snail on our wall.' Reality snaps back: the cosmic speck was only a tiny snail.",
          hinglishHook: "Genius Twist: 'Curse this war!' keh kar koi aata hai aur batata hai — Wall ka cosmic mark sirf ek SNAIL tha!",
          narrationTag: "The Snail Twist",
          hinglishNarration:
            "Ending super witty hai! Ek impatient voice aakar war aur newspaper ki complain karti hai aur wall par dekh kar bolti hai — 'I don't see why we should have a snail on our wall!' Poora cosmic daydream ek chhote snail par aakar end hota hai!",
        },
      ],
      keyTerms: [
        { term: "Whitaker's Table of Precedency", definition: "British social protocol list used by Woolf to satirize arbitrary class hierarchy and masculine rule-making." },
        { term: "Anti-War Subtext", definition: "1917 WWI backdrop gently condemned through the narrator's refuge in imagination and nature." },
      ],
      importantDates: [
        { date: "1917 CE", event: "Printed amidst World War I carnage, rejecting nationalist war obsession" },
      ],
      primarySources: ["Closing lines of 'The Mark on the Wall'"],
      hinglishRecallHook: "Whitaker Hierarchy -> Silent Tree Refuge -> Newspaper/War Intrusion -> 'It was a snail!'",
      fiveMarkQuestion: "Explain the thematic significance of the closing interruption and the revelation that the mark on the wall was a snail.",
      fiveMarkIntro: "Through a jarring final reveal, Virginia Woolf pits infinite human imagination against blunt literal fact.",
      fiveMarkPoints: [
        "Sharp Collision of Worlds: The speaker's lush meditation on a quiet tree is shattered by someone grumbling about war and newspapers.",
        "War Critique: 'Curse this war!' underscores the destructive futility of male-dominated politics that interrupts peaceful contemplation.",
        "Deflation of Mystery: Identifying the mark literally as 'a snail' halts every lofty flight of philosophy instantly.",
        "Truth of Process Over Object: Yet Woolf implies the snail's literal label matters far less than the rich mental truths it inspired.",
        "Modernist Epiphany: Defends daydreaming, intuition, and artistic wonder against utilitarian fact-mongering.",
      ],
      fiveMarkConclusion: "The humble snail proves imagination can extract whole universes from an inch of plaster.",
    },
    {
      id: "eng13-t3-modernism",
      number: 3,
      title: "Woolf's Modernist Aesthetic & Feminist Voice",
      subtitle: "Rejection of Edwardian plot, Psychological realism & Essay-Story hybrid",
      timeframe: "Modernist Criticism",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng13-hybrid",
          label: "Between Short Story and Lyrical Essay",
          dateOrPeriod: "Genre Fluidity",
          keywords: ["Zero Traditional Plot", "Thought Replaces Action", "Associative Leaps", "Woolf's 'Modern Fiction'"],
          primarySource: "Genre experimentation in Kaleidoscope Non-Fiction",
          examSummary:
            "Without beginning-middle-end plot, 'The Mark on the Wall' reads simultaneously as short fiction and reflective personal essay—proving human consciousness itself provides richer drama than external adventures.",
          hinglishHook: "Genre Mix: Zero physical action, sirf pure mental movement — Story aur Essay ka modernist blend!",
          narrationTag: "Plotless Modernism",
          hinglishNarration:
            "Is piece mein koi external plot ya action nahi hai — kyunki Woolf dikhana chahti hain ki human mind ke andar chalne waala drama bahar ki events se zyada deep hota hai!",
        },
        {
          id: "hs-eng13-feminist",
          label: "Gentle Feminist Critique of 'Masculine' Certainty",
          dateOrPeriod: "Gendered Knowledge",
          keywords: ["Sunday Roasts & Rulebooks", "Male Antiquaries", "Intuitive Freedom", "Domestic Subversion"],
          primarySource: "Woolf's playful questioning of patriarchal authority",
          examSummary:
            "Before 'A Room of One's Own', Woolf gently subverts masculine obsession with rank, war, and tidy facts—valuing fluid contemplation, domestic spaces, and open questioning.",
          hinglishHook: "Early Feminist Note: Masculine rigidity (War/Rank/Facts) vs Feminine fluid wonder & empathy!",
          narrationTag: "Feminist Subtext",
          hinglishNarration:
            "Yahan Woolf ki feminist voice dikhti hai jo masculine obsession with ranks, war aur rigid control par gently question uthati hai!",
        },
        {
          id: "hs-eng13-imprint",
          label: "Impressionistic Prose & Sensory Flickers",
          dateOrPeriod: "Stylistic Craft",
          keywords: ["Firelight Crimson", "Afterlife Metaphors", "Sinuous Long Sentences", "Visual Rhythm"],
          primarySource: "Stylistic features for exam appreciation",
          examSummary:
            "Long, musical sentences weave tactile details—red firelight on page, crisp oak leaves, buzzing flies—into luminous prose reflecting life's continuous 'shower of innumerable atoms'.",
          hinglishHook: "Prose Beauty: Firelight, oak leaves aur sinuous sentences -> Pure impressionistic magic!",
          narrationTag: "Impressionistic Craft",
          hinglishNarration:
            "Woolf ke long flowing sentences aur warm firelight details reader ko directly unki thinking flow mein baha le jaate hain.",
        },
      ],
      keyTerms: [
        { term: "Hogarth Press (1917)", definition: "Independent printing press founded by Leonard and Virginia Woolf where 'The Mark on the Wall' first appeared." },
      ],
      importantDates: [
        { date: "1917–1929", event: "Woolf pioneers Modernist prose from 'The Mark on the Wall' to 'A Room of One's Own'" },
      ],
      primarySources: ["Kaleidoscope Critical Notes on Virginia Woolf"],
      hinglishRecallHook: "Zero External Plot + Anti-War/Patriarchy + Stream of Consciousness + Snail Climax!",
      fiveMarkQuestion: "Discuss 'The Mark on the Wall' as a pioneering example of Virginia Woolf's Modernist style and stream-of-consciousness narrative.",
      fiveMarkIntro: "Rejecting Victorian external plots, Woolf turns inward to map how a single glance sparks an intricate cascade of thought.",
      fiveMarkPoints: [
        "Stream of Consciousness: Records non-linear mental associations leaping from nails and lost hairpins to history and war.",
        "Blurring of Genres: Bridges personal essay and short fiction, treating internal reflection as valid narrative action.",
        "Anti-Authoritarian Wit: Gently ridicules rigid Victorian institutions, Whitaker's rankings, and antiquarian certainty.",
        "Anti-War Sentiment: Sets gentle nature (the quiet tree) against brutal WWI militarism.",
        "Abrupt Closure: The blunt appearance of 'a snail' juxtaposes everyday reality against boundless imagination.",
      ],
      fiveMarkConclusion: "The essay marks a decisive turning point toward 20th-century psychological literature.",
    },
  ]),

  "eng-14": buildTopicsFromSpecs([
    {
      id: "eng14-t1-magic",
      number: 1,
      title: "Ingmar Bergman's 'Film-making': Childhood & Magic Lantern",
      subtitle: "Cinematograph toy at age 9, Snowball-like memory & Cinema as Dream/Music",
      timeframe: "Memoir & Film Aesthetics",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng14-toy",
          label: "The Tin Cinematograph & Red Shadow Wall (Age 9)",
          dateOrPeriod: "1927 Childhood Memory",
          keywords: ["Swedish Boy Age 9", "Tin Magic Lantern", "Girl Sleeping in Meadow", "Power to Move Shadows"],
          primarySource: "Ingmar Bergman — 'Film-making' Opening Memory",
          examSummary:
            "Swedish master filmmaker Ingmar Bergman traces his lifelong passion to age nine, trading toy soldiers for a battered tin cinematograph. Turning the handle to make a projected girl wake and wave gave him a thrilling, intoxicating sensation of creating living magic in a dark wardrobe.",
          hinglishHook: "9-yr Bergman ne toy soldiers ke badle Cinematograph liya — moving shadows ne lifetime spell cast kar diya!",
          narrationTag: "Childhood Cinematograph",
          hinglishNarration:
            "Legendary Swedish director Ingmar Bergman batate hain ki 9 saal ki age mein unhone tin soldiers dekar ek purana cinematograph khareeda — jab dark wardrobe mein picture hili toh unhe lagaa jaadu chal gaya!",
        },
        {
          id: "hs-eng14-dream",
          label: "Cinema Is Closest to Dream and Music, Not Literature",
          dateOrPeriod: "Core Aesthetic Thesis",
          keywords: ["Rhythm & Music", "Immediate Emotion", "Direct to Feelings", "Bypassing Intellect"],
          primarySource: "Bergman's comparison of film, literature, and music",
          examSummary:
            "Bergman insists film has almost nothing to do with literature: novels must pass through conscious intellect, whereas Cinema—like Music and Dreams—strikes our deepest emotions directly through rhythm, light, sound, and silence.",
          hinglishHook: "Golden Principle: Film ≠ Literature! Cinema is directly like MUSIC & DREAMS — hits emotions bypassing intellect!",
          narrationTag: "Film as Music & Dream",
          hinglishNarration:
            "Bergman ka sabse bada principle yaad rakhna: Film literature ki tarah intellect se nahi guzarti — balki Music aur Dreams ki tarah seedhe hamare heart aur emotions ko hit karti hai!",
        },
        {
          id: "hs-eng14-script",
          label: "Why Writing a Film Script Is Almost Impossible",
          dateOrPeriod: "From Spark to Screenplay",
          keywords: ["Splitting a Thread", "Musical Score Analogy", "Slow Embryo Growth", "Translation Struggle"],
          primarySource: "Bergman's metaphor of capturing ephemeral feelings into words",
          examSummary:
            "Translating wordless emotional flashes—a sliver of morning sun, a tense pause—into a readable screenplay feels like cramming 'a split hair' or complex symphony onto silent paper so actors and crew can recreate that pulse.",
          hinglishHook: "Script Writing Struggle = Wordless emotion/music ko words mein bandhna — like putting a symphony on paper!",
          narrationTag: "The Script Challenge",
          hinglishNarration:
            "Ek split-second feeling ya rhythm ko screenplay mein likhna almost impossible lagta hai, kyunki words music aur light ke tone ko mushkil se pakad paate hain.",
        },
      ],
      keyTerms: [
        { term: "Cinematograph / Magic Lantern", definition: "Bergman's childhood hand-cranked film projector that awakened his fascination with moving light and shadow." },
        { term: "Film vs Literature", definition: "Bergman's thesis that cinema bypasses analytical prose to affect audiences directly like music and dreams." },
      ],
      importantDates: [
        { date: "1960s", event: "Bergman delivers reflections in the introduction to Four Screenplays" },
      ],
      primarySources: ["Ingmar Bergman — 'Film-making' (Kaleidoscope)"],
      hinglishRecallHook: "Age 9 Toy Lantern + Cinema = Music & Dreams (Not Literature) + Screenplay as Symphony Score!",
      fiveMarkQuestion: "Why does Ingmar Bergman compare filmmaking to music and dreams rather than literature?",
      fiveMarkIntro: "Drawing on his childhood magic lantern, Swedish director Ingmar Bergman defines cinema as an immediate, non-verbal sensory art.",
      fiveMarkPoints: [
        "Childhood Wonder: Turning a crank to see a girl move on a nursery wall awakened a lifelong spell of moving shadows.",
        "Bypassing the Intellect: Written literature depends on words decoded intellectually before stirring emotion.",
        "Musical Directness: Film operates through tempo, rhythmic cuts, sound, and light—striking human feelings instantly just like music.",
        "Dreamlike Freedom: Like dreams, cinema leaps effortlessly across spaces, memories, and unspoken anxieties.",
        "Script Difficulty: Consequently, a screenplay can only serve as a skeletal musical score awaiting light and performance to come alive.",
      ],
      fiveMarkConclusion: "Cinema thrives on rhythm and visual atmosphere rather than literary explanation.",
    },
    {
      id: "eng14-t2-team",
      number: 2,
      title: "Teamwork, Cathedral Metaphor & Art Without Ego",
      subtitle: "4 AM Camera Crew, Actors' Magic & 'Like Building Chartres Cathedral'",
      timeframe: "Craft & Collaboration",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng14-team",
          label: "The Collective Symphony: Lighting, Sound & Actors",
          dateOrPeriod: "Studio Collaboration",
          keywords: ["No Solo Genius", "Exhausting Rehearsals", "Cinematographer & Boom Operator", "Creative Trust"],
          primarySource: "Bergman praising uncredited technicians and performers",
          examSummary:
            "Far from being an arrogant dictator, Bergman portrays film production as deeply collaborative: sleepy technicians lugging cables in freezing dawn rain, sensitive sound engineers, and vulnerable actors trusting the camera.",
          hinglishHook: "Filmmaking = Collective Team! Technicians, sound engineers aur actors ki shared sweat se scene zinda hota hai!",
          narrationTag: "Teamwork on Set",
          hinglishNarration:
            "Bergman solo dictator nahi maante khud ko — woh camera crew, sound engineers aur actors ke shared sacrifice aur morning cold rains ki mehnat ko salute karte hain!",
        },
        {
          id: "hs-eng14-cathedral",
          label: "The Chartres Cathedral Legend (Art Before Personal Fame)",
          dateOrPeriod: "Famous Closing Parable",
          keywords: ["Chartres Cathedral", "Struck by Lightning", "Anonymous Artisans", "Working Without Vanity"],
          primarySource: "Bergman's parable of anonymous medieval cathedral builders",
          examSummary:
            "Closing unforgettably, Bergman recalls how lightning burned Chartres Cathedral: thousands of anonymous carpenters, sculptors, and glaziers arrived silently from everywhere to rebuild it together without ever carving their names—teaching artists to serve the work rather than chase fame.",
          hinglishHook: "Iconic Closing Parable: Chartres Cathedral jalne par thousands of anonymous artists ne bina naam ke use dubara banaya!",
          narrationTag: "Chartres Cathedral Parable",
          hinglishNarration:
            "Essay ka sabse powerful ending: jab Chartres Cathedral lightning se jali toh hazaaron anonymous artists ne bina apna naam khudwaye use dubara banaya — Bergman kehte hain main bhi aise hi ek anonymous craftsman banna chahta hoon!",
        },
        {
          id: "hs-eng14-artist",
          label: "Artist's Duty: Entertainment & Human Connection",
          dateOrPeriod: "Ethical Purpose",
          keywords: ["Not Elitist Obscurity", "Respecting Audience", "Serving the Community", "Joy in Craft"],
          primarySource: "Bergman's humility regarding audience connection",
          examSummary:
            "Despite winning global acclaim, Bergman refuses pretentious ivory-tower elitism: he wishes simply to remain useful, truthful, and emotionally honest—creating films that move people naturally like well-carved cathedral stones.",
          hinglishHook: "Bergman's Humility: Great art elitist show-off nahi — useful craftsmanship hai jo audience ko deeply touch kare!",
          narrationTag: "Humility of Craft",
          hinglishNarration:
            "Itni badi fame ke baad bhi Bergman maante hain ki artist ka kaam show-off nahi balki honest craftsmanship aur audience ke saath truth share karna hai.",
        },
      ],
      keyTerms: [
        { term: "Chartres Cathedral Parable", definition: "Bergman's closing ideal of humble, anonymous collective artistry devoted purely to excellence rather than ego." },
      ],
      importantDates: [
        { date: "1960 CE", event: "Introduction published in Four Screenplays of Ingmar Bergman" },
      ],
      primarySources: ["Ingmar Bergman — Closing Chartres Cathedral Story"],
      hinglishRecallHook: "No Solo Dictator -> Crew & Actors Collaboration -> Chartres Cathedral Anonymous Builders Ideal!",
      fiveMarkQuestion: "Examine the significance of the Chartres Cathedral parable in Ingmar Bergman's essay 'Film-making'.",
      fiveMarkIntro: "Rejecting modern obsession with celebrity ego, Bergman concludes his essay with a moving medieval parable about sacred craftsmanship.",
      fiveMarkPoints: [
        "Collective Rebuilding: When Chartres Cathedral burned, masons, painters, glass-makers, and labourers rebuilt it seamlessly without signing names.",
        "Anonymous Excellence: Nobody knows who carved individual saints or angels, yet their craftsmanship endures across centuries.",
        "Parallel to Cinema: Film similarly unites scriptwriters, lighting hands, sound technicians, and actors into a single seamless vision.",
        "Rejection of Vanity: Bergman urges resisting commercial hype and personal vanity to serve artistic truth honestly.",
        "Art as Social Gift: True artists aim to comfort, illuminate, and belong to humanity rather than stand above it.",
      ],
      fiveMarkConclusion: "Humility and shared dedication elevate collaborative craftsmanship into enduring art.",
    },
    {
      id: "eng14-t3-memoir",
      number: 3,
      title: "Autobiographical Warmth, Tone & Artistic Insights",
      subtitle: "Sensory nostalgia, Metaphorical richness & Advice for creators",
      timeframe: "Style & Appreciation",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng14-style",
          label: "Intimate Memoir Meets Aesthetic Manifesto",
          dateOrPeriod: "Dual Prose Mode",
          keywords: ["Childhood Wardrobe Magic", "Philosophical Clarity", "Visual Storytelling", "Humour & Sincerity"],
          primarySource: "Tone blending nostalgia and studio realism",
          examSummary:
            "Bergman writes like an intimate friend sharing secrets over coffee—moving smoothly from a dusty childhood nursery into rain-soaked studio dawn and medieval cathedral stones.",
          hinglishHook: "Prose Mix: Warm nostalgia (Childhood wardrobe) + Honest studio grind + High artistic philosophy!",
          narrationTag: "Warm Memoir Tone",
          hinglishNarration:
            "Bergman ki writing mein bilkul show-off nahi hai — woh dost ki tarah childhood magic aur film-set struggles ko share karte hain.",
        },
        {
          id: "hs-eng14-process",
          label: "The Three Stages: Spark → Script → Filming",
          dateOrPeriod: "Creative Workflow",
          keywords: ["Fleeting Sensory Split-Second", "Writing the Score", "Live Set Chaos", "Organic Adaptation"],
          primarySource: "Bergman's three-stage anatomy of cinema",
          examSummary:
            "Every film evolves organically: (1) a fleeting sensory spark (a tone of light or wordless memory), (2) a difficult written screenplay score, and (3) living adaptation under rain, cold, and actor spontaneity on set.",
          hinglishHook: "3 Film Stages: 1. Sensory Spark -> 2. Score-like Script -> 3. Living Set Teamwork!",
          narrationTag: "Three Creative Stages",
          hinglishNarration:
            "Film making 3 stages se guzarti hai: pehle ek tiny sensory spark, phir music score jaisi script, aur phir set par live teamwork aur improvisation!",
        },
        {
          id: "hs-eng14-lesson",
          label: "Why Great Art Requires Freedom From Cynicism",
          dateOrPeriod: "Lifelong Wonder",
          keywords: ["Childhood Eye Retained", "Respecting Every Role", "Anti-Commercial Ego"],
          primarySource: "Core takeaway for students of media and humanities",
          examSummary:
            "Never losing that nine-year-old's gasp inside the dark closet keeps art alive—proving technical skill without childlike wonder becomes mechanical product.",
          hinglishHook: "Golden Lesson: Apne andar ke 9-year-old wonder ko kabhi marne mat do!",
          narrationTag: "Childlike Wonder",
          hinglishNarration:
            "Asli secret yeh hai ki technical expertise ke saath-saath apne andar ke us 9-year-old wonder ko zinda rakhna!",
        },
      ],
      keyTerms: [
        { term: "Sensory Spark", definition: "Fleeting flash of light, colour, or emotion that initiates a film's long gestation." },
      ],
      importantDates: [
        { date: "1918–2007", event: "Lifespan of Swedish auteur Ingmar Bergman" },
      ],
      primarySources: ["Kaleidoscope Non-Fiction Notes ('Film-making')"],
      hinglishRecallHook: "3 Stages (Spark -> Score -> Set) + Warm Tone + Preserve 9-Year-Old Wonder!",
      fiveMarkQuestion: "Trace the creative journey of making a film as described by Ingmar Bergman from initial spark to final team execution.",
      fiveMarkIntro: "Ingmar Bergman demystifies cinema by mapping its evolution from private sensory memory to disciplined collective labour.",
      fiveMarkPoints: [
        "Initial Emotional Thread: Begins in a split-second sensory impression—a glance, sunbeam, or haunting tone.",
        "Musical Gestation: Gradually expands into a rhythm resembling an unfolding musical composition rather than prose.",
        "Struggle of the Screenplay: Words capture only fragments, forcing actors and crew to read between written lines.",
        "Reality on Set: Rain, cold, sleepless mornings, and actor chemistry reshape plans organically.",
        "Humble Fulfillment: Like Chartres Cathedral craftsmen, fulfillment comes from serving the shared creation without ego.",
      ],
      fiveMarkConclusion: "Cinema balances private vision with generous human collaboration.",
    },
  ]),

  "eng-15": buildTopicsFromSpecs([
    {
      id: "eng15-t1-wholeman",
      number: 1,
      title: "D.H. Lawrence: 'The Whole Man Alive' vs Specialists",
      subtitle: "Why Novelists outshine Parsers, Philosophers & Scientists",
      timeframe: "Literary Criticism · 1925",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng15-alive",
          label: "The Hand That Writes & 'Man Alive'",
          dateOrPeriod: "Famous Opening",
          keywords: ["Alive Hand Trembling", "Soul vs Body Split", "Parson, Philosopher, Scientist", "Whole Man Alive"],
          primarySource: "D.H. Lawrence — 'Why the Novel Matters' (Opening)",
          examSummary:
            "Rejecting sterile distinctions between 'body' and 'soul', Lawrence points at his own writing hand: every warm fingertip—and not merely his abstract brain—is vividly ALIVE. Novelists speak for the 'whole man alive', unlike one-sided specialists.",
          hinglishHook: "Lawrence's Hero = 'The Whole Man Alive'! Parson, Scientist aur Philosopher sirf tukde dekhte hain!",
          narrationTag: "Whole Man Alive",
          hinglishNarration:
            "D.H. Lawrence ka essay 'Why the Novel Matters' ek famous statement deta hai: Novel 'The Whole Man Alive' ki book hai — jabki Parson, Philosopher aur Scientist insaan ko parts mein baant dete hain!",
        },
        {
          id: "hs-eng15-rivals",
          label: "Where Parson, Philosopher & Scientist Fall Short",
          dateOrPeriod: "Three Rivals Critiqued",
          keywords: ["Parson (Disembodied Soul)", "Philosopher (Pure Thought)", "Scientist (Dead Matter/Organs)", "Dead Fragments"],
          primarySource: "Lawrence's playful demolition of specialist texts",
          examSummary:
            "The Parson chases an abstract immortal soul ignoring warm flesh; the Philosopher worships bloodless ideas; the Scientist slices life into dead parts ('guts and hormones'). Only the novelist refuses to carve living humans into dead pieces.",
          hinglishHook: "3 Specialists Flaws: Parson = Only Soul | Philosopher = Only Thought | Scientist = Dead Parts!",
          narrationTag: "Critique of Specialists",
          hinglishNarration:
            "Parson sirf soul par focus karta hai, Philosopher abstract thoughts par, aur Scientist lifeless parts par — yeh teeno zinda insaan ke pure experience ko miss kar dete hain!",
        },
        {
          id: "hs-eng15-tremble",
          label: "'One Bright Book of Life' — Fluid Trembling Integrity",
          dateOrPeriod: "Definition of the Novel",
          keywords: ["One Bright Book of Life", "Trembling Balance", "Nothing Fixed/Absolute", "Fluid Livingness"],
          primarySource: "Lawrence's iconic description of the novel genre",
          examSummary:
            "Calling the novel 'the one bright book of life', Lawrence argues life is never static moral dogma—the novel captures the shifting 'trembling' of human feeling from hour to hour without preaching rigid commandments.",
          hinglishHook: "Golden Quote Memorize: The Novel is 'The One Bright Book of Life'!",
          narrationTag: "One Bright Book of Life",
          hinglishNarration:
            "Lawrence novel ko kehte hain 'The One Bright Book of Life' — kyunki yeh zindagi ko fixed rulebooks mein freeze karne ke bajay uski trembling movement dikhata hai!",
        },
      ],
      keyTerms: [
        { term: "The Whole Man Alive", definition: "Lawrence's ideal of undivided physical, emotional, and spiritual vitality—the true subject of the novel." },
        { term: "One Bright Book of Life", definition: "Celebrated phrase defining the novel as superior to religious dogma, philosophy, and mechanistic science." },
      ],
      importantDates: [
        { date: "1925 / 1936", event: "Written around 1925 and published posthumously in Phoenix (1936)" },
      ],
      primarySources: ["D.H. Lawrence — 'Why the Novel Matters'"],
      hinglishRecallHook: "Parson (Soul) / Philo (Mind) / Sci (Parts) FAIL -> Novelists = 'Whole Man Alive' & 'Bright Book of Life'!",
      fiveMarkQuestion: "Why does D.H. Lawrence proclaim the novel 'the one bright book of life' and consider the novelist superior to the parson, philosopher, and scientist?",
      fiveMarkIntro: "In 'Why the Novel Matters', D.H. Lawrence defends imaginative fiction as humanity's richest instrument of living truth.",
      fiveMarkPoints: [
        "Holistic Vitality: Using his own living hand as proof, Lawrence argues mind, body, and spirit are inseparable in real existence.",
        "Limit of the Parson: Focuses exclusively on an afterlife soul while condemning bodily joy and earthly passion.",
        "Limit of the Philosopher: Chases disembodied abstractions detached from warm daily feelings.",
        "Limit of the Scientist: Reduces breathing creatures to dead anatomical parts, chemicals, and formulas.",
        "The Novelist's Triumph: Captures 'the whole man alive' in real time—making the novel 'the one bright book of life' free of dead dogma.",
      ],
      fiveMarkConclusion: "Fiction preserves human wholeness against modern fragmentation.",
    },
    {
      id: "eng15-t2-morality",
      number: 2,
      title: "Dynamic Morality, Trembling Compass & Anti-Absolutes",
      subtitle: "Living intuition vs Dead absolutes, 'You can't put your foot in a dead river'",
      timeframe: "Philosophical Thesis",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng15-moral",
          label: "True Morality = Sensitive Vibration, Not Dead Rules",
          dateOrPeriod: "Ethical Thesis",
          keywords: ["Fine Instinct for Life", "Sensitivity of Flame", "Dead Commandments", "Trembling Needle"],
          primarySource: "Lawrence's metaphor of the trembling compass needle",
          examSummary:
            "For Lawrence, novels do not preach rigid 'thou shalt nots'—they sharpen our 'trembling' compass needle of sensitivity so we instantly sense what nurtures life ('alive') versus what deadens it ('dead').",
          hinglishHook: "Lawrence Ethics: Morality rigid commandments nahi hai — balki zindagi ko feel karne waali 'trembling needle' hai!",
          narrationTag: "Trembling Morality",
          hinglishNarration:
            "Lawrence ke hisaab se novel sermons nahi deta — balki hamare andar ek sensitive compass jagata hai jo detect karta hai kya alive hai aur kya dead!",
        },
        {
          id: "hs-eng15-absolutes",
          label: "Rejection of Static Dogma & Nailed-Down Truths",
          dateOrPeriod: "Anti-Dogmatic Vision",
          keywords: ["Nailed Down Dead", "Changing From Moment to Moment", "No Single Good/Bad", "Living Flow"],
          primarySource: "Why fixed ideologies kill the living spirit of art",
          examSummary:
            "Nothing in life stays absolute forever: what feels noble today may stagnate tomorrow. Whenever humans try to 'nail down' morality in rigid doctrines, the living novel gently pulls the nails out and lets truth breathe.",
          hinglishHook: "Dogma nail karta hai -> Novel life ko free flow mein wapas laata hai!",
          narrationTag: "Anti-Dogmatic Art",
          hinglishNarration:
            "Jab log kisi moral rule ko hamesha ke liye nail down kar dete hain toh woh mar jaata hai — novel un nails ko nikal kar truth ko phir zinda karta hai.",
        },
        {
          id: "hs-eng15-reader",
          label: "How Fiction Trains Empathy & Emotional Intelligence",
          dateOrPeriod: "Reader Effect",
          keywords: ["Sympathetic Imagination", "Rightness vs Deadness", "Emotional Tact", "Living Connections"],
          primarySource: "Transformative civic value of reading great novels",
          examSummary:
            "Reading complex novels refines emotional tact—making readers recoil instinctively from cruelty, hypocrisy, and robotic conformity in everyday human relationships.",
          hinglishHook: "Novel Reading Effect = Emotional tact & empathy badhna taaki cruelty & fake ego detect ho sake!",
          narrationTag: "Cultivating Empathy",
          hinglishNarration:
            "Great novels padhne se hamari emotional intelligence sharp hoti hai aur hum everyday relationships mein fake aur cruel behaviour ko turant pehchan lete hain.",
        },
      ],
      keyTerms: [
        { term: "Trembling Balance", definition: "Lawrence's metaphor for responsive, flexible moral awareness tuned to living reality rather than static rules." },
      ],
      importantDates: [
        { date: "1936 CE", event: "Essay widely championed in Cambridge & modern literary criticism" },
      ],
      primarySources: ["D.H. Lawrence — Philosophical Argument in 'Why the Novel Matters'"],
      hinglishRecallHook: "Trembling Compass (Morality) + No Dead Absolutes + Reader Emotional Tact!",
      fiveMarkQuestion: "Explain D.H. Lawrence's concept of 'morality in the novel' and why he opposes absolute, nailed-down rules.",
      fiveMarkIntro: "Lawrence redefines literary morality not as polite preaching, but as heightened sensitivity toward living energy.",
      fiveMarkPoints: [
        "Critique of Preachy Dogma: Rigid rules reduce dynamic human experience to dead formulas ('nailed down' like a corpse).",
        "Sensory Compass: The novel functions as a delicate 'trembling' needle registering shifting life-currents between characters.",
        "Situational Truth: An impulse wholesome in one hour can stifle growth in another; fixed absolutes blind us to change.",
        "Honesty Over Perfection: Great fiction exposes flaws, contradictions, and bodily feeling honestly rather than whitewashing heroes.",
        "Reader Transformation: Fiction trains refined emotional instinct, equipping readers to choose vitality over dead conformity.",
      ],
      fiveMarkConclusion: "Art protects human freedom precisely because it refuses to fossilize life into static creeds.",
    },
    {
      id: "eng15-t3-style",
      number: 3,
      title: "Lawrence's Passionate Prose, Repetition & Metaphors",
      subtitle: "Colloquial urgency, Bodily imagery & Rhetorical punch",
      timeframe: "Prose Appreciation",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng15-colloq",
          label: "Fiery Colloquial Passion ('Man Alive!')",
          dateOrPeriod: "Voice & Energy",
          keywords: ["Exclamatory Punch", "Repetition ('Alive')", "Direct Combative Wit", "Anti-Academic Style"],
          primarySource: "Lawrence's combative spoken cadence",
          examSummary:
            "True to his subject, Lawrence refuses dry scholarly jargon—writing with electric exclamation marks, rhythmic repetition of 'alive', and playful banter ('My hand is alive!') that makes criticism crackle with urgency.",
          hinglishHook: "Prose Energy = Exclamations + Repetition of 'Alive' + Playful anti-academic punch!",
          narrationTag: "Passionate Cadence",
          hinglishNarration:
            "Lawrence khud dry academic prose nahi likhte — unka style fiery, playful aur energetic hai, jahan 'alive' word baar-baar beat ki tarah bajta hai!",
        },
        {
          id: "hs-eng15-metaphors",
          label: "Vivid Concrete Analogies (Hand, Louse, Flame)",
          dateOrPeriod: "Metaphor Craft",
          keywords: ["Writing Hand", "Flame Trembling", "Sausage / Dead Fish Jokes", "Visceral Clarity"],
          primarySource: "Tactile metaphors animating abstract literary theory",
          examSummary:
            "Instead of abstract aesthetics, Lawrence turns to tangible fingers, ink, quivering flames, and comic animal jokes—making his defence of fiction unforgettable for ordinary readers.",
          hinglishHook: "Concrete Metaphors = Writing Hand, Trembling Flame & Comic banter!",
          narrationTag: "Tactile Analogies",
          hinglishNarration:
            "Abstract literary theory ko bhi Lawrence concrete imagery—trembling hand aur flickering flame—se vivid bana dete hain!",
        },
        {
          id: "hs-eng15-legacy",
          label: "Novel as Antidote to Screen & Data Reductionism",
          dateOrPeriod: "Modern Relevance",
          keywords: ["Data Metrics vs Lived Self", "Holistic Humanism", "Empathy Deficit", "Power of Long Stories"],
          primarySource: "Relevance in an age of algorithms and metrics",
          examSummary:
            "In our data-driven world measuring people through scores and screens, Lawrence's plea for 'the whole man alive' reminds us why immersive novels remain irreplaceable.",
          hinglishHook: "Today's Relevance: Metrics aur short reels ke age mein Novels hi 'Whole Man Alive' ko samajhte hain!",
          narrationTag: "Contemporary Relevance",
          hinglishNarration:
            "Aaj ke data aur algorithm era mein bhi Lawrence ki baat ekdum true hai — metrics insaan ke parts map sakti hain, par poora zinda insaan sirf Novels mein milta hai.",
        },
      ],
      keyTerms: [
        { term: "Rhetorical Repetition", definition: "Incantatory reuse of words like 'alive' and 'whole' to enact vitality directly through prose rhythm." },
      ],
      importantDates: [
        { date: "1925 CE", event: "Peak period of Lawrence's critical essays on fiction" },
      ],
      primarySources: ["Kaleidoscope Critical Notes ('Why the Novel Matters')"],
      hinglishRecallHook: "Energetic Spoken Style + Hand/Flame Metaphors + Antidote to Data Reductionism!",
      fiveMarkQuestion: "Analyse the characteristic features of D.H. Lawrence's prose style in 'Why the Novel Matters'.",
      fiveMarkIntro: "Lawrence's prose practices exactly what it preaches—pulsing with playful, argumentative vitality rather than dry academic distance.",
      fiveMarkPoints: [
        "Conversational Combative Tone: Speaks directly with exclamations, challenges, and provocative wit to jolt complacent readers.",
        "Rhythmic Repetition: Repeats key anchors ('alive', 'man alive', 'trembling') like drumbeats driving home living urgency.",
        "Physical Tactile Imagery: Points to his own moving fingers, ink, and quivering flames rather than dry definitions.",
        "Playful Caricature: Gently mocks parsons, philosophers, and scientists with vivid exaggerations.",
        "Memorable Epigrams: Coining phrases like 'one bright book of life' condenses whole philosophies into unforgettable lines.",
      ],
      fiveMarkConclusion: "His energetic idiom proves literary criticism itself can feel wonderfully alive.",
    },
  ]),

  "eng-16": buildTopicsFromSpecs([
    {
      id: "eng16-t1-tradition",
      number: 1,
      title: "Amartya Sen: India's Long Heterodox & Argumentative Heritage",
      subtitle: "Bhagavad Gita (Krishna–Arjuna), Upanishads (Gargi–Yajnavalkya) & Heterodox Schools",
      timeframe: "Historical Essay · Ancient Roots",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng16-gita",
          label: "Dialogue, Doubt & The Krishna–Arjuna Debate",
          dateOrPeriod: "Epic & Upanishadic Roots",
          keywords: ["Gargi vs Yajnavalkya", "Maitreyi Questioning", "Arjuna's Moral Doubt", "Krishna's Persuasion"],
          primarySource: "Amartya Sen — 'The Argumentative Indian' (2005)",
          examSummary:
            "Nobel laureate Amartya Sen shows that public debate is woven deeply into Indian civilisation—not an imported Western gift. In the Brihadaranyaka Upanishad, scholar Gargi relentlessly challenges sage Yajnavalkya; in the Gita, Arjuna questions duty passionately rather than blindly obeying war commands.",
          hinglishHook: "Ancient Proof: Brihadaranyaka mein Gargi & Maitreyi ne sages se debate kiya, aur Gita mein Arjuna ne Krishna se sawal kiye!",
          narrationTag: "Upanishadic & Epic Debates",
          hinglishNarration:
            "Nobel laureate Amartya Sen batate hain ki public debate India ko West se nahi mila — hamari ancient texts mein Gargi aur Maitreyi sages ko question karti hain aur Gita mein Arjuna khud Krishna se debate karte hain!",
        },
        {
          id: "hs-eng16-heterodox",
          label: "Heterodoxy, Lokayata (Carvaka), Buddhism & Ashoka",
          dateOrPeriod: "Pluralistic Schools",
          keywords: ["Lokayata / Carvaka Materialism", "Buddhist Councils (Rajgir/Vaishali)", "Ashoka's Rock Edicts", "Respecting Opponents"],
          primarySource: "Ancient Indian sceptical and Buddhist debating assemblies",
          examSummary:
            "India cultivated not just piety, but bold scepticism—atheistic Carvaka/Lokayata thinkers alongside Buddhism and Jainism. Emperor Ashoka convened huge Buddhist Councils and carved tolerance into Rock Edicts: honouring all sects and debating with restraint.",
          hinglishHook: "Scepticism & Tolerance: Carvaka materialism + Buddhist Councils + Ashoka Edicts ('Honour other sects')!",
          narrationTag: "Heterodoxy & Ashoka",
          hinglishNarration:
            "Sirf religious beliefs nahi, atheistic Carvaka thinkers bhi India mein freely debate karte the! Aur Ashoka ne Rock Edicts mein likhwaya ki doosron ke viewpoints ko respect aur restraint se sunna chahiye.",
        },
        {
          id: "hs-eng16-akbar",
          label: "Akbar's Ibadat Khana & Mughal Pluralism",
          dateOrPeriod: "1570s Fatehpur Sikri",
          keywords: ["Emperor Akbar", "Ibadat Khana Debates", "Sulh-i-Kul", "Rahi / Interfaith Dialogue"],
          primarySource: "Akbar's Fatehpur Sikri inter-religious councils",
          examSummary:
            "Centuries later in Fatehpur Sikri, Mughal emperor Akbar established the Ibadat Khana (House of Worship) inviting Hindus, Jains, Muslims, Parsis, and Jesuits to debate theology, declaring 'the pursuit of reason' ('rahi aql') supreme under Sulh-i-Kul (absolute peace).",
          hinglishHook: "Medieval Proof: Akbar ka Ibadat Khana (Fatehpur Sikri) + 'Sulh-i-Kul' & 'Reason' (Aql)!",
          narrationTag: "Akbar's Ibadat Khana",
          hinglishNarration:
            "Medieval period mein Akbar ne Fatehpur Sikri mein Ibadat Khana banaya jahan har religion ke scholars freely debate karte the, aur unhone 'Reason' ko sabse upar rakha!",
        },
      ],
      keyTerms: [
        { term: "The Argumentative Tradition", definition: "India's continuous, ancient custom of public reasoning, heterodox dissent, and multi-faith dialogue." },
        { term: "Sulh-i-Kul / Ibadat Khana", definition: "Akbar's Fatehpur Sikri interfaith debating hall and doctrine of universal civic tolerance." },
      ],
      importantDates: [
        { date: "3rd C BCE / 1575 CE", event: "Ashoka's Rock Edicts on tolerance; Akbar opens Fatehpur Sikri Ibadat Khana (1575)" },
      ],
      primarySources: ["Amartya Sen — 'The Argumentative Indian'"],
      hinglishRecallHook: "Gargi & Maitreyi -> Arjuna -> Carvaka & Ashoka -> Akbar's Ibadat Khana = Native Indian Debate!",
      fiveMarkQuestion: "How does Amartya Sen trace the roots of India's 'argumentative tradition' across ancient and medieval history?",
      fiveMarkIntro: "Amartya Sen challenges the myth that democracy and reasoned dissent are Western imports by uncovering India's deep heterodox heritage.",
      fiveMarkPoints: [
        "Upanishadic Questioning: Women philosophers like Gargi and Maitreyi fearlessly interrogated renowned sages on cosmic and spiritual truth.",
        "Epics & Arjuna's Doubt: Even the Bhagavad Gita stages an ethical debate where Arjuna questions war morality rather than obeying blindly.",
        "Sceptics & Heterodox Sects: Materialist Carvaka/Lokayata thinkers thrived alongside Jain and Buddhist traditions.",
        "Ashokan Civic Restraint: Emperor Ashoka held grand Buddhist Councils and inscribed edicts commanding mutual respect across sects.",
        "Akbar's Ibadat Khana: Centuries later, Akbar convened multi-faith assemblies championing reason ('rahi aql') and Sulh-i-Kul peace.",
      ],
      fiveMarkConclusion: "Public dialogue has anchored India's intellectual identity for over three millennia.",
    },
    {
      id: "eng16-t2-gender",
      number: 2,
      title: "Women Debaters, Caste Critiques & Democratic Vitality",
      subtitle: "Gender inclusion, Tagore vs Gandhi debates & Democracy as Public Reason",
      timeframe: "Modern Democratic Relevance",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng16-women",
          label: "Gender & Caste Dissenters Across Eras",
          dateOrPeriod: "Inclusive Voices",
          keywords: ["Gargi & Maitreyi", "Draupadi's Moral Rebuke", "Kabir & Bhakti Saints", "Subaltern Protest"],
          primarySource: "Sen's survey of non-elite and female debaters",
          examSummary:
            "Crucially, debate was never restricted to upper-caste men: Gargi challenged male Brahmin orthodoxy, Draupadi demanded justice in court, and medieval Bhakti saints like Kabir and Ravidas dismantled caste arrogance through piercing dialogue.",
          hinglishHook: "Not Just Elites! Gargi, Maitreyi, Draupadi, Kabir & Bhakti poets ne women & caste barriers par sawal uthaye!",
          narrationTag: "Women & Caste Dissent",
          hinglishNarration:
            "Yeh debate sirf upper-caste men tak limited nahi thi! Ancient Gargi se lekar Draupadi aur medieval Kabir-Ravidas tak, women aur marginalized voices ne hamesha bold questions uthaye hain.",
        },
        {
          id: "hs-eng16-tagore",
          label: "Gandhi–Tagore Debates & Modern Pluralism",
          dateOrPeriod: "Freedom Era Dialogue",
          keywords: ["Tagore vs Gandhi", "Reason vs Intuition", "Science & Patriotism", "Deep Respect Amid Disagreement"],
          primarySource: "Famous respectful philosophical disagreements between Gandhi & Tagore",
          examSummary:
            "In modern India, Rabindranath Tagore and Mahatma Gandhi debated fiercely yet affectionately—over nationalism, khadi, science, and the 1934 Bihar earthquake—proving true solidarity accommodates sharp ideological disagreement.",
          hinglishHook: "Tagore vs Gandhi = Healthy Modern Debate! Deep disagreement ke bawajood supreme mutual respect!",
          narrationTag: "Tagore vs Gandhi",
          hinglishNarration:
            "Modern era mein Gandhi aur Tagore ke beech charkha, nationalism aur science par sharp debates hue — par mutual respect kabhi kam nahi hua!",
        },
        {
          id: "hs-eng16-democ",
          label: "Why Arguments Protect Democracy & the Marginalised",
          dateOrPeriod: "Civic Necessity",
          keywords: ["Public Reasoning", "Preventing Majoritarian Silencing", "Voice for the Poor", "Secular Pluralism"],
          primarySource: "Sen's defence of open debate as democracy's lifeblood",
          examSummary:
            "Sen argues democracy is far more than mere ballot counting—it is 'government by discussion'. Open public reasoning protects minorities, exposes famines/corruption early, and prevents authoritarian silencing of dissent.",
          hinglishHook: "Sen Rule: Democracy = Sirf Elections nahi, balki 'Government by Discussion' — jo poor & minorities ko protect karti hai!",
          narrationTag: "Government by Discussion",
          hinglishNarration:
            "Sen conclude karte hain ki democracy sirf vote daalna nahi hai — yeh 'Government by Discussion' hai! Open debate hi gareebon, minorities aur truth ko protect karti hai.",
        },
      ],
      keyTerms: [
        { term: "Government by Discussion", definition: "Sen's core definition of democracy rooted in open public reasoning, free press, and protected dissent." },
        { term: "Secular Pluralism", definition: "Coexistence of multiple beliefs and non-beliefs safeguarded by equal civic dialogue rather than religious dominance." },
      ],
      importantDates: [
        { date: "2005 CE", event: "The Argumentative Indian published, linking ancient debate to modern Indian democracy" },
      ],
      primarySources: ["Amartya Sen — Essays on Democracy, Gender & Heterodoxy"],
      hinglishRecallHook: "Women/Caste Voices (Gargi/Kabir) + Tagore vs Gandhi + Democracy = 'Government by Discussion'!",
      fiveMarkQuestion: "Why does Amartya Sen emphasize the participation of women and lower-caste thinkers, and how does the argumentative tradition strengthen modern Indian democracy?",
      fiveMarkIntro: "Sen highlights both the inclusivity of historical dissent and its vital protective role in contemporary democratic governance.",
      fiveMarkPoints: [
        "Breaking Elite Monopoly: Examples from Gargi and Maitreyi to Draupadi and Bhakti saints prove women and oppressed castes shaped public debate.",
        "Challenge to Orthodoxy: Kabir and Ravidas used sharp reasoning to undermine ritual caste hierarchy.",
        "Model of Respectful Dissent: Modern exchanges between Tagore and Gandhi demonstrate principled disagreement without hostility.",
        "Beyond Elections: Democracy requires 'government by discussion'—a free press, opposition rights, and open public scrutiny.",
        "Shield for the Vulnerable: Reasoned protest forces states to address famines, inequality, and secular minority protections.",
      ],
      fiveMarkConclusion: "Defending open dialogue honours India's oldest wisdom while securing its democratic future.",
    },
    {
      id: "eng16-t3-rhetoric",
      number: 3,
      title: "Sen's Analytical Prose, Historical Evidence & Synthesis",
      subtitle: "Scholarship + Clarity, Refuting Orientalist stereotypes & Nuanced balance",
      timeframe: "Rhetorical Craft",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng16-orient",
          label: "Refuting 'Passive Spiritual East' Stereotypes",
          dateOrPeriod: "Postcolonial Rebuttal",
          keywords: ["Anti-Orientalism", "Not Purely Mystical", "Rational Skepticism", "Balanced Heritage"],
          primarySource: "Sen correcting Western caricatures of India",
          examSummary:
            "Sen dismantles colonial 'Orientalist' myths painting India as purely mystical, fatalistic, and submissive—restoring India's overlooked rationalist, sceptical, and mathematical traditions alongside spiritual ones.",
          hinglishHook: "Colonial Myth Broken: India sirf mystical/fatalistic nahi, ancient times se deeply rational & questioning raha hai!",
          narrationTag: "Refuting Orientalism",
          hinglishNarration:
            "Sen colonial stereotypes ko todte hain jo India ko sirf mystical aur passive batate the — aur dikhate hain ki scepticism aur logic hamari roots mein hain!",
        },
        {
          id: "hs-eng16-tone",
          label: "Balanced Scholarly Tone & Cross-Era Citations",
          dateOrPeriod: "Academic Persuasion",
          keywords: ["Primary Text Proof", "Lucid Accessibility", "Non-Partisan Fairness", "Wide Historical Sweep"],
          primarySource: "Sen's rhetorical structure from Rigveda to 20th-century India",
          examSummary:
            "Combining rigorous footnotes with crystal-clear prose, Sen moves seamlessly from Rigvedic scepticism ('Nasadiya Sukta') through Mughal courts to contemporary elections—persuading through verifiable historical evidence.",
          hinglishHook: "Prose Strength = Rigveda Nasadiya Sukta to Modern India evidence + Crisp logical tone!",
          narrationTag: "Evidence & Tone",
          hinglishNarration:
            "Sen bina kisi extreme exaggeration ke Rigveda se modern era tak crisp historical examples dekar apna argument bulletproof banate hain.",
        },
        {
          id: "hs-eng16-title",
          label: "Nuance: Value of Debate vs Empty Chatter",
          dateOrPeriod: "Title Evaluation",
          keywords: ["Positive 'Argumentative'", "Constructive Reason", "Danger of Endless Squabbling", "Purposeful Dialogue"],
          primarySource: "Reclaiming the adjective 'Argumentative'",
          examSummary:
            "Usually 'argumentative' sounds quarrelsome—yet Sen proudly reclaims it: reasoned, evidence-backed argument sparks discovery, self-correction, and social justice.",
          hinglishHook: "Title Twist: 'Argumentative' negative word lagta hai, par Sen isse Positive Reasoning & Justice ki strength banate hain!",
          narrationTag: "Reclaiming 'Argumentative'",
          hinglishNarration:
            "Aam taur par 'argumentative' negative maana jaata hai, par Sen is title ko proud celebration banate hain — kyunki constructive debate se hi truth aur justice milte hain!",
        },
      ],
      keyTerms: [
        { term: "Anti-Orientalism", definition: "Sen's refutation of Western stereotypes portraying India solely as passive and irrational." },
      ],
      importantDates: [
        { date: "1998 / 2005", event: "Amartya Sen wins Nobel Prize in Economics (1998); publishes Argumentative Indian (2005)" },
      ],
      primarySources: ["Kaleidoscope Critical Notes ('The Argumentative Indian')"],
      hinglishRecallHook: "Breaks Passive East Myth + Cross-Era Evidence + Positive Reclaiming of 'Argumentative'!",
      fiveMarkQuestion: "Explain how Amartya Sen refutes stereotypes of a passive, purely spiritual India and reclaims the term 'argumentative' positively.",
      fiveMarkIntro: "Through sweeping historical evidence, Sen transforms a colloquial insult—'argumentative'—into a badge of civic vitality.",
      fiveMarkPoints: [
        "Countering Orientalism: Rejects colonial portrayals of India as purely mystical, fatalistic, and hostile to secular rationalism.",
        "Sceptical Scripture: Cites the Rigveda's questioning 'Nasadiya Sukta' and materialist Carvaka philosophy as native rational roots.",
        "Balanced Synthesis: Honours spiritual heritage without erasing agnostic, scientific, and heterodox voices.",
        "Scholarly Clarity: Moves smoothly across Upanishads, Ashokan pillars, Akbar's court, and Gandhi–Tagore letters.",
        "Positive Redefinition: Proves constructive arguing fuels intellectual breakthroughs, protects the weak, and keeps democracy accountable.",
      ],
      fiveMarkConclusion: "Arguing well is among civilisation's highest civic virtues.",
    },
  ]),

  "eng-17": buildTopicsFromSpecs([
    {
      id: "eng17-t1-chandalika",
      number: 1,
      title: "Tagore's 'Chandalika': Caste Awakening & Desire's Storm",
      subtitle: "Prakriti & Ananda ('Give me water'), Maya's Spell & Tragic Redemption",
      timeframe: "Drama · Rabindranath Tagore",
      sceneKey: "eng-arc",
      nodes: [
        {
          id: "hs-eng17-water",
          label: "Ananda's Request: 'Give Me Water'",
          dateOrPeriod: "Act I · Awakening",
          keywords: ["Prakriti (Chandalini Girl)", "Monk Ananda (Buddha's Disciple)", "'Give Me Water'", "Rebirth of Self-Worth"],
          primarySource: "Rabindranath Tagore — 'Chandalika' Act I",
          examSummary:
            "Scorned as an untouchable Chandala girl who only brings impurity to upper castes, Prakriti hates her birth until Buddha's disciple Ananda stops by her well and asks gently: 'Give me water.' Telling her 'the same earth and sky belong to all', he awakens her human dignity.",
          hinglishHook: "Turning Point: Buddhist monk Ananda asks untouchable Prakriti 'Give me water' -> Awakens her Equal Human Dignity!",
          narrationTag: "Ananda Awakens Prakriti",
          hinglishNarration:
            "Tagore ke powerful drama 'Chandalika' mein untouchable girl Prakriti khud ko cursed samajhti hai — jab tak Buddha ke disciple Ananda usse paani nahi maangte: 'Give me water'! Yeh line uski poori human dignity jaga deti hai.",
        },
        {
          id: "hs-eng17-spell",
          label: "From Liberation to Possessive Obsession (Mother's Magic Spell)",
          dateOrPeriod: "Act II · Dark Turn",
          keywords: ["Love Turns Possessive", "Mother Maya's Tantric Spell", "Earth-Challenging Desire", "Mirror Agony"],
          primarySource: "Prakriti forcing her hesitant mother to weave a black-magic spell",
          examSummary:
            "Dazzled by Ananda, Prakriti's spiritual gratitude twists into burning possessive passion. Unable to wait, she forces her reluctant mother—skilled in dark sorcery—to cast a brutal spell dragging Ananda helplessly to their hut across miles.",
          hinglishHook: "Tragic Twist: Gratitude turns to Obsession! Prakriti forces Mom to cast black-magic spell dragging Ananda!",
          narrationTag: "The Magic Spell",
          hinglishNarration:
            "Par yahan tragedy aati hai: Prakriti ki spiritual freedom obsessive pyaar mein badal jaati hai! Woh apni Mother ko black magic spell karne par majboor karti hai taaki Ananda khinch kar wapas aayein.",
        },
        {
          id: "hs-eng17-remorse",
          label: "Shattered Mirror & Mother's Death: Broken Spell",
          dateOrPeriod: "Climax & Redemption",
          keywords: ["Ananda Dragged Exhausted", "Shamed Purity Lost", "'Mother, Undo the Spell!'", "Mother Dies / Peace"],
          primarySource: "Closing sacrifice restoring Ananda's spiritual freedom",
          examSummary:
            "When the magic mirror reveals radiant Ananda dragged forward, worn, dusty, and humiliated by desire, Prakriti recoils in horror—recognising she has degraded the very soul who lifted her! She begs her mother to break the spell; the exhausted mother dies undoing it, and Ananda blesses repentant Prakriti.",
          hinglishHook: "Climax Horror: Mirror mein degraded Ananda ko dekh Prakriti stops the spell — Mother dies saving his purity!",
          narrationTag: "Remorse & Liberation",
          hinglishNarration:
            "Magic mirror mein jab Prakriti dekhti hai ki spell ne noble Ananda ko tired aur degraded kar diya, toh woh toot kar chillati hai 'Undo the spell!' — Mother spell todte hue jaan de deti hain aur Prakriti free hoti hai!",
        },
      ],
      keyTerms: [
        { term: "Chandalika (Prakriti)", definition: "Untouchable girl in Tagore's play awakened to equality by Ananda, then tested by possessive desire." },
        { term: "Spell of Possessiveness", definition: "Magical metaphor showing how selfish craving degrades both the beloved and the lover's newly won dignity." },
      ],
      importantDates: [
        { date: "1938 CE", event: "Tagore stages Chandalika blending prose, song, and anti-caste humanism" },
      ],
      primarySources: ["Rabindranath Tagore — 'Chandalika'"],
      hinglishRecallHook: "Ananda ('Give me water') -> Dignity Awakens -> Obsession + Mom's Spell -> Mirror Horror -> Repentance!",
      fiveMarkQuestion: "Trace Prakriti's journey from caste humiliation to awakened dignity, possessive fall, and spiritual redemption in Tagore's 'Chandalika'.",
      fiveMarkIntro: "Rabindranath Tagore's 'Chandalika' transforms an ancient Buddhist legend into a searching psychological drama about human dignity and desire.",
      fiveMarkPoints: [
        "Internalized Stigma: Treated as untouchable, Prakriti curses her mother for bringing her into a world of social humiliation.",
        "Spiritual Rebirth: Monk Ananda's simple request—'Give me water'—teaches her that human worth owes nothing to caste.",
        "Confusion of Love & Possession: Awed by her liberator, Prakriti confuses grateful awakening with desperate physical yearning.",
        "Moral Corruption via Sorcery: Coercing her mother into casting a binding spell strips Ananda of free spiritual agency.",
        "Painful Redemption: Witnessing Ananda's exhaustion in the magic mirror breaks her ego; halting the spell restores purity at her mother's life.",
      ],
      fiveMarkConclusion: "True love liberates the beloved rather than dragging them into captivity.",
    },
    {
      id: "eng17-t2-karnad",
      number: 2,
      title: "Girish Karnad's 'Broken Images': Manjula Nayak's Split Self",
      subtitle: "English Bestseller vs Kannada Heart, Dead Sister Malini & Television Mirror",
      timeframe: "Modern Monologue Drama · 2004",
      sceneKey: "eng-motifs",
      nodes: [
        {
          id: "hs-eng17-manjula",
          label: "Manjula Nayak's Studio Speech & English Fame",
          dateOrPeriod: "Exposition",
          keywords: ["Manjula Nayak", "Kannada Lecturer", "Bestseller English Novel", "Sister Malini (Disabled)"],
          primarySource: "Girish Karnad — 'Broken Images' TV Studio Opening",
          examSummary:
            "Modest Kannada short-story writer Manjula Nayak enters a glossy television studio after shocking India with a sudden smash-hit English bestseller—inspired supposedly by caring for her late, disabled sister Malini while balancing her husband Pramod.",
          hinglishHook: "Premise: Kannada writer Manjula achanak English bestseller likh kar famous ho jaati hai — par TV screen par jaadu hota hai!",
          narrationTag: "The Sudden Bestseller",
          hinglishNarration:
            "Girish Karnad ke modern monologue play 'Broken Images' mein Kannada writer Manjula Nayak apne sudden English bestseller ki success par TV studio mein bolti hain — par jab woh jaane lagti hain, TV screen par unka hi double bol uthta hai!",
        },
        {
          id: "hs-eng17-image",
          label: "The Live Television Double Interrogates Manjula",
          dateOrPeriod: "Climax Interrogation",
          keywords: ["Image Refuses to Fade", "English vs Mother Tongue", "Sibling Envy Exposed", "Intellectual Theft"],
          primarySource: "Manjula's own projected Image confronting her lies on screen",
          examSummary:
            "After Manjula finishes her sweet, humble TV speech, her projected screen Image refuses to switch off—interrogating her mercilessly! Slowly the ugly truth unravels: radiant, disabled Malini had actually charmed Pramod emotionally AND inspired/co-shaped the book's brilliance while Manjula seethed in jealousy.",
          hinglishHook: "Mind-Bending Twist: Screen Image unke jhoot expose karti hai! Envious Manjula ne disabled sister Malini & Pramod ko betray kiya!",
          narrationTag: "Screen Interrogation",
          hinglishNarration:
            "TV par Manjula ki apni 'Image' unhe cross-question karti hai aur dark secrets nikalte hain: kaise Manjula apni gifted disabled sister Malini se jealous thi, aur kaise Malini-Pramod bond ne use haunt kiya!",
        },
        {
          id: "hs-eng17-confess",
          label: "Broken Language, Broken Bonds & Shattered Identity",
          dateOrPeriod: "Chilling Finale",
          keywords: ["Guilt of Plagiarism/Exploitation", "Betrayal of Kannada", "Final Mirror Collapse", "'Malini's Revenge'"],
          primarySource: "Final collapse as Manjula begs her ruthless electronic double",
          examSummary:
            "By selling out her mother tongue (Kannada) for global English fame and exploiting Malini's tragic memory for commercial applause, Manjula forfeits her authentic voice—left trapped under the mocking gaze of her own electronic shadow.",
          hinglishHook: "Ending: Fame ke liye Kannada roots aur sister Malini ki soul bechne ke baad Manjula khud ek 'Broken Image' ban gayi!",
          narrationTag: "Shattered Self",
          hinglishNarration:
            "Global English fame aur sibling betrayal ke baad Manjula khud split aur hollow ho jaati hain — ek true 'Broken Image' jo apne hi electronic double se har jaati hai!",
        },
      ],
      keyTerms: [
        { term: "The Electronic Image", definition: "Manjula's projected TV double acting as her repressed conscience, exposing literary vanity and sibling jealousy." },
        { term: "Language Politics (Kannada vs English)", definition: "Karnad's tension between authentic regional mother-tongue creativity and globalized English commercial prestige." },
      ],
      importantDates: [
        { date: "2004 CE", event: "Girish Karnad writes Broken Images (originally Odakalu Bimba in Kannada)" },
      ],
      primarySources: ["Girish Karnad — 'Broken Images'"],
      hinglishRecallHook: "Manjula (English Fame) -> TV Image refuses to turn off -> Malini/Pramod jealousy exposed -> Split Self!",
      fiveMarkQuestion: "Explain the dramatic function of the television 'Image' in Girish Karnad's 'Broken Images' and examine the sibling rivalry between Manjula and Malini.",
      fiveMarkIntro: "Employing a stark two-presence stage device—one flesh speaker and her live TV double—Karnad probes literary fraud and hidden guilt.",
      fiveMarkPoints: [
        "Stage Trick as Conscience: When the studio screen Image stays active and talks back, it externalizes Manjula's suppressed self-knowledge.",
        "Deceptive Facade: Manjula poses publicly as a humble Kannada lecturer grieving her late, disabled sister Malini.",
        "Language Opportunism: Abandoning Kannada for global English success wins market riches while hollowing out cultural authenticity.",
        "Sibling & Marital Jealousy: Despite physical paralysis, Malini radiated effortless intellect and warmth that drew Manjula's husband Pramod closer.",
        "Psychological Collapse: Having exploited Malini's life for fame without real love, Manjula breaks beneath her own merciless electronic gaze.",
      ],
      fiveMarkConclusion: "The play exposes how commercial ambition and buried envy fracture human integrity.",
    },
    {
      id: "eng17-t3-compare",
      number: 3,
      title: "Stagecraft & Mirror Motifs: Tagore vs Karnad",
      subtitle: "Poetic Dance-Drama vs High-Tech Monologue; Magic Mirror vs TV Screen",
      timeframe: "Paired Drama Comparison",
      sceneKey: "eng-rhetoric",
      nodes: [
        {
          id: "hs-eng17-mirrors",
          label: "The Magic Mirror ('Chandalika') vs The TV Screen ('Broken Images')",
          dateOrPeriod: "Central Stage Props",
          keywords: ["Prakriti's Sacred Mirror", "Manjula's Electronic Double", "Props of Truth", "Self-Confrontation"],
          primarySource: "Paired mirror motifs across Tagore and Karnad",
          examSummary:
            "Remarkably, both dramas pivot on a truth-telling mirror! In Tagore, the mother's magic mirror forces Prakriti to confront her selfish corruption of Ananda; in Karnad, modern plasma television acts as a cruel electronic mirror confronting Manjula with her literary betrayal.",
          hinglishHook: "Exam Jackpot Comparison: Tagore = Magic Mirror (Prakriti's guilt); Karnad = TV Screen Double (Manjula's guilt)!",
          narrationTag: "Twin Mirrors of Truth",
          hinglishNarration:
            "Donon dramas mein ek crazy link hai: Tagore mein Magic Mirror Prakriti ko sach dikhata hai, aur Karnad mein TV Screen Manjula ko uska asli broken self dikhati hai!",
        },
        {
          id: "hs-eng17-women",
          label: "Inner Torment of Female Protagonists",
          dateOrPeriod: "Psychological Depth",
          keywords: ["Caste vs Career Identity", "Passion vs Jealousy", "Repentance vs Denial", "Moral Courage"],
          primarySource: "Psychological arcs of Prakriti and Manjula",
          examSummary:
            "While Prakriti suffers caste oppression before transcending ego through remorse, educated middle-class Manjula chooses compromise, intellectual theft, and envy—illustrating divergent moral outcomes when confronting uncomfortable truth.",
          hinglishHook: "Prakriti repents and rises morally; Manjula clings to lies until shattered by her own image!",
          narrationTag: "Divergent Endings",
          hinglishNarration:
            "Jahan Prakriti apni galti accept karke peace paati hai, wahin Manjula aakhir tak secrets chhupati hai aur apni hi Image ke samne toot jaati hai!",
        },
        {
          id: "hs-eng17-form",
          label: "Lyrical Song-Drama vs Crisp Modern Monodrama",
          dateOrPeriod: "Theatrical Evolution",
          keywords: ["Tagore Chants & Seasons", "Karnad Interior Studio Tech", "1938 vs 2004 Indian Theatre"],
          primarySource: "Evolution of Indian stagecraft across 66 years",
          examSummary:
            "Together, these plays chart Indian theatre's bold evolution—from Tagore's lyrical 1930s symbolic dance-drama using cosmic spells to Karnad's razor-sharp 2000s psychological monodrama deploying live video.",
          hinglishHook: "Indian Theatre Arc: 1938 Tagore (Song/Folk Magic) -> 2004 Karnad (TV Screen Psychological Monologue)!",
          narrationTag: "66 Years of Theatre",
          hinglishNarration:
            "Chandalika aur Broken Images milkar 1938 ke poetic theatre se 2004 ke high-tech psychological theatre tak ka evolution dikhate hain.",
        },
      ],
      keyTerms: [
        { term: "Monodrama with Video", definition: "Karnad's stagecraft pairing one live actor against her pre-recorded/responsive television projection." },
      ],
      importantDates: [
        { date: "1938 / 2004", event: "Chandalika (1938) and Broken Images (2004) span two landmarks of modern Indian drama" },
      ],
      primarySources: ["Kaleidoscope Drama Critical Notes (Ch. 17)"],
      hinglishRecallHook: "Magic Mirror (Tagore) vs TV Double (Karnad) | Prakriti Repents vs Manjula Breaks!",
      fiveMarkQuestion: "Compare the symbolic role of the mirror in Tagore's 'Chandalika' with the television screen in Karnad's 'Broken Images'.",
      fiveMarkIntro: "Across sixty-six years of Indian theatre, both Rabindranath Tagore and Girish Karnad use reflective surfaces to shatter self-deception.",
      fiveMarkPoints: [
        "Prakriti's Magic Mirror: Reveals the physical exhaustion and spiritual degradation inflicted upon Ananda by selfish sorcery.",
        "Manjula's Television Screen: Acts as a relentless electronic conscience interrogating her hollow public humility and sibling jealousy.",
        "Moral Awakening vs Collapse: Confronting the mirror prompts Prakriti to sacrifice the spell and repent, whereas Manjula disintegrates before her double.",
        "Cultural Idioms: Tagore's mirror belongs to mythic folk ritual; Karnad's plasma screen belongs to globalized celebrity media.",
        "Shared Theatrical Truth: Both devices prove that external illusions crumble the moment characters are forced to face their authentic selves.",
      ],
      fiveMarkConclusion: "Whether mythic or digital, the true mirror never flatters human vanity.",
    },
  ]),
};
