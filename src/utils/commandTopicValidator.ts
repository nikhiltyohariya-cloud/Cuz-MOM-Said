import {
  SUBJECT_CONFIGS,
  type BoardsSubjectId,
  type ExplainerScene,
  type ExplainerVisualType,
  type TopicJsonSchema,
  type VisualItem,
} from "../types/command";

const VALID_VISUAL_TYPES = new Set<ExplainerVisualType>([
  "diagram",
  "map-pins",
  "timeline",
  "flowchart",
  "comparison",
  "bullet-reveal",
  "key-term",
]);

function inferSubjectId(rawSubject: string): BoardsSubjectId {
  const s = rawSubject.toLowerCase();
  if (s.includes("pol")) return "polsci";
  if (s.includes("geo")) return "geography";
  if (s.includes("eng")) return "english";
  if (s.includes("phys") || s === "pe" || s.includes("048")) return "pe";
  return "history";
}

export const STARTER_TOPIC_JSON_TEMPLATE = JSON.stringify(
  {
    topicId: "custom-hist-ashoka-dhamma",
    subject: "History",
    chapter: "Theme 2: Kings, Farmers and Towns",
    title: "Ashoka's Dhamma & Major Rock Edicts",
    estimatedMinutes: 4,
    scenes: [
      {
        sceneId: "s1",
        title: "Core Principles of Dhamma",
        narration:
          "Kalinga war ke baad Ashoka ne Bherighosha chhod kar Dhammaghosha apnaya. Dhamma mein elders ka respect, Brahmans aur renouncers ke prati generosity, aur slaves ke saath kindness shamil thi.",
        keyTakeaway: "Dhamma was an ethical code promoting social harmony, not a sect.",
        visualType: "diagram",
        visualData: {
          nodes: [
            { id: "n1", label: "Respect for Elders", sublabel: "Parents & teachers", x: 25, y: 30 },
            { id: "n2", label: "Generosity", sublabel: "Brahmanas & shramanas", x: 75, y: 30 },
            { id: "n3", label: "Kindness", sublabel: "Slaves & servants", x: 25, y: 72 },
            { id: "n4", label: "Religious Respect", sublabel: "Tolerance for all sects", x: 75, y: 72 },
          ],
          edges: [
            { from: "n1", to: "n2", label: "Social order" },
            { from: "n3", to: "n4", label: "Harmony" },
          ],
          highlightTerms: ["Dhamma", "Dhamma Mahamatta", "268–232 BCE"],
        },
      },
      {
        sceneId: "s2",
        title: "Administrative Enforcement",
        narration:
          "Ashoka ne Dhamma Mahamatta naam ke special officers appoint kiye jo empire ke har kone mein Dhamma spread karte the aur logon ka welfare monitor karte the.",
        keyTakeaway: "Appointed under 5th Major Rock Edict to propagate moral conduct.",
        visualType: "bullet-reveal",
        visualData: {
          items: [
            { title: "Dhamma Mahamatta", detail: "Special officers tasked with spreading Ashoka's Dhamma." },
            { title: "Prakrit & Brahmi Script", detail: "Edicts inscribed so ordinary subjects could understand royal ethics." },
            { title: "Kharoshthi in North-West", detail: "Used alongside Greek and Aramaic in Afghanistan inscriptions." },
          ],
          highlightTerms: ["Prakrit", "Brahmi", "Kharoshthi"],
        },
      },
    ],
  },
  null,
  2
);

export function validateAndNormalizeTopicJson(rawJson: string):
  | { ok: true; topic: TopicJsonSchema }
  | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "Invalid JSON syntax. Please check commas, quotes, and brackets." };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, error: "Topic JSON must be a single JSON object." };
  }

  const obj = parsed as Record<string, unknown>;
  const topicId = typeof obj.topicId === "string" ? obj.topicId.trim() : "";
  const title = typeof obj.title === "string" ? obj.title.trim() : "";
  const rawSubject = typeof obj.subject === "string" ? obj.subject.trim() : "";
  const chapter = typeof obj.chapter === "string" ? obj.chapter.trim() : "Custom Chapter";

  if (!topicId) return { ok: false, error: "Missing required string field: 'topicId'." };
  if (!title) return { ok: false, error: "Missing required string field: 'title'." };
  if (!Array.isArray(obj.scenes) || obj.scenes.length === 0) {
    return { ok: false, error: "'scenes' must be a non-empty array of explainer scenes." };
  }

  const subjectId = inferSubjectId(rawSubject || (typeof obj.subjectId === "string" ? obj.subjectId : "history"));
  const cfg = SUBJECT_CONFIGS.find((c) => c.id === subjectId) ?? SUBJECT_CONFIGS[4];

  const scenes: ExplainerScene[] = [];
  for (let i = 0; i < obj.scenes.length; i += 1) {
    const sc = obj.scenes[i];
    if (!sc || typeof sc !== "object") {
      return { ok: false, error: `Scene at index ${i} must be an object.` };
    }
    const s = sc as Record<string, unknown>;
    const scTitle = typeof s.title === "string" ? s.title.trim() : "";
    const narration = typeof s.narration === "string" ? s.narration.trim() : "";
    if (!scTitle || !narration) {
      return { ok: false, error: `Scene ${i + 1} requires both 'title' and 'narration' text.` };
    }

    const rawVisual = typeof s.visualType === "string" ? s.visualType : "bullet-reveal";
    const visualType: ExplainerVisualType = VALID_VISUAL_TYPES.has(rawVisual as ExplainerVisualType)
      ? (rawVisual as ExplainerVisualType)
      : "bullet-reveal";

    const vd = s.visualData && typeof s.visualData === "object" ? (s.visualData as Record<string, unknown>) : {};
    const nodes = Array.isArray(vd.nodes)
      ? vd.nodes
          .filter((n): n is Record<string, unknown> => Boolean(n && typeof n === "object"))
          .map((n, idx) => ({
            id: typeof n.id === "string" ? n.id : `node-${idx}`,
            label: typeof n.label === "string" ? n.label : `Point ${idx + 1}`,
            sublabel: typeof n.sublabel === "string" ? n.sublabel : undefined,
            x: typeof n.x === "number" ? n.x : undefined,
            y: typeof n.y === "number" ? n.y : undefined,
          }))
      : undefined;

    const edges = Array.isArray(vd.edges)
      ? vd.edges
          .filter((e): e is Record<string, unknown> => Boolean(e && typeof e === "object"))
          .map((e) => ({
            from: typeof e.from === "string" ? e.from : "",
            to: typeof e.to === "string" ? e.to : "",
            label: typeof e.label === "string" ? e.label : undefined,
          }))
          .filter((e) => e.from && e.to)
      : undefined;

    const items: VisualItem[] | undefined = Array.isArray(vd.items)
      ? vd.items
          .filter((it): it is Record<string, unknown> => Boolean(it && typeof it === "object"))
          .map((it, idx) => {
            const side: "left" | "right" | undefined =
              it.side === "left" ? "left" : it.side === "right" ? "right" : undefined;
            return {
              title: typeof it.title === "string" ? it.title : `Item ${idx + 1}`,
              detail: typeof it.detail === "string" ? it.detail : "",
              side,
            };
          })
      : undefined;

    const highlightTerms = Array.isArray(vd.highlightTerms)
      ? vd.highlightTerms.filter((t): t is string => typeof t === "string")
      : undefined;

    scenes.push({
      sceneId: typeof s.sceneId === "string" && s.sceneId.trim() ? s.sceneId.trim() : `s${i + 1}`,
      title: scTitle,
      narration,
      keyTakeaway:
        typeof s.keyTakeaway === "string" && s.keyTakeaway.trim()
          ? s.keyTakeaway.trim()
          : narration.slice(0, 120),
      visualType,
      visualData: { nodes, edges, items, highlightTerms },
    });
  }

  return {
    ok: true,
    topic: {
      topicId,
      subjectId,
      subject: rawSubject || cfg.name,
      chapter,
      title,
      estimatedMinutes:
        typeof obj.estimatedMinutes === "number" && obj.estimatedMinutes > 0
          ? obj.estimatedMinutes
          : Math.max(2, scenes.length * 2),
      isCustom: true,
      scenes,
    },
  };
}
