import { SUBJECT_CONFIGS, SUBJECT_MAP, type BoardsSubjectId } from "../types/command";

export type ChatRole = "user" | "assistant";

export type ChatSubjectScope = "all" | BoardsSubjectId;

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  subjectScope: ChatSubjectScope;
  createdAt: string;
}

export interface ChatHistoryTurn {
  role: ChatRole;
  text: string;
}

export interface ChatStudyContext {
  activeTabLabel?: string;
  nextDayDate?: string;
  nextDayPaperTitle?: string;
  morningTaskTitle?: string;
  eveningTaskTitle?: string;
  masteredCount?: number;
  totalChapters?: number;
  pyqSolvedCount?: number;
  totalPyqs?: number;
  dueCardsCount?: number;
}

export interface StatelessInteractionStep {
  type: "user_input" | "model_output";
  content: Array<{ type: "text"; text: string }>;
}

export const CHAT_STORAGE_KEY = "boards2027_cc_tutor_chat_v1";
export const MAX_MESSAGE_LENGTH = 2000;
export const MAX_HISTORY_ITEM_LENGTH = 4000;
export const MAX_HISTORY_TURNS = 16;

const VALID_SUBJECT_SCOPES = new Set<ChatSubjectScope>([
  "all",
  "pe",
  "geography",
  "english",
  "polsci",
  "history",
]);

export const SUBJECT_STARTER_PROMPTS: Record<
  ChatSubjectScope,
  Array<{ label: string; prompt: string }>
> = {
  all: [
    {
      label: "Today's Focus Plan",
      prompt:
        "Based on my upcoming CBSE 2027 board schedule and today's plan, how should I split my Morning PYQ, Evening PYQ, and Day Paper revision?",
    },
    {
      label: "8-Mark Answer Blueprint",
      prompt:
        "Show me the exact CBSE 8-mark long-answer writing structure (Intro, Subheadings, Evidence, Conclusion) with a quick Humanities example.",
    },
    {
      label: "Exam Order Strategy",
      prompt:
        "How should I prioritize revision across Physical Education (Feb 18), Geography (Feb 25), English (Mar 5), Pol Sci (Mar 19), and History (Mar 27)?",
    },
    {
      label: "Mixed 5-MCQ Rapid Drill",
      prompt:
        "Quiz me with 5 mixed CBSE Class 12 MCQs — 1 each from History, Pol Sci, Geography, English Elective, and Physical Education — and wait for my answers.",
    },
  ],
  pe: [
    {
      label: "Knockout Bye Formula",
      prompt:
        "Explain how to calculate total matches, byes, and quarter splits for 19 teams in a Knockout tournament in Physical Education (048).",
    },
    {
      label: "Postural Deformities & Asanas",
      prompt:
        "Give a neat comparison table of Kyphosis, Lordosis, Scoliosis, Knock Knees, and Bow Legs with 2 corrective asanas each.",
    },
    {
      label: "Newton's Laws in Sports",
      prompt:
        "Explain all three Newton's Laws of Motion with clear Indian and Olympic sports examples for a 5-mark PE answer.",
    },
    {
      label: "5-Mark Sample Question",
      prompt:
        "Give me one tricky 5-mark CBSE Physical Education question on Sports Training or Physiology and evaluate my answer after I reply.",
    },
  ],
  geography: [
    {
      label: "4 Pillars of Human Dev",
      prompt:
        "Summarize the four pillars of Human Development (Equity, Sustainability, Productivity, Empowerment) with NCERT keywords for full marks.",
    },
    {
      label: "Quinary vs Quaternary",
      prompt:
        "Differentiate between Quaternary and Quinary activities with 3 crisp points and real examples for Geography (029).",
    },
    {
      label: "India Map Hotspots",
      prompt:
        "List the highest-probability Indian Geography map locations (ports, refineries, iron/steel plants, coal/bauxite mines) to revise before Feb 25.",
    },
    {
      label: "Water Resources 5-Marker",
      prompt:
        "Write an exam-ready 5-point CBSE answer on Rainwater Harvesting and Watershed Management in India.",
    },
  ],
  english: [
    {
      label: "Lecture Upon the Shadow",
      prompt:
        "Break down John Donne's 'A Lecture Upon the Shadow' — central metaphysical conceit, imagery, and likely 5-mark CBSE question.",
    },
    {
      label: "Freedom vs Broken Images",
      prompt:
        "Compare the core themes and literary devices in Shaw's 'Freedom' and Karnad's 'Broken Images' for English Elective (001).",
    },
    {
      label: "Discursive Essay Format",
      prompt:
        "What is the highest-scoring CBSE Class 12 English Elective format and rubric for a 10-mark Discursive Essay or Report?",
    },
    {
      label: "Unseen Poetry Tone Trick",
      prompt:
        "Teach me a 3-step method to decode tone, figure of speech, and inference MCQs in CBSE unseen comprehension passages.",
    },
  ],
  polsci: [
    {
      label: "End of Bipolarity Timeline",
      prompt:
        "Summarize Gorbachev's reforms (Glasnost & Perestroika), USSR disintegration causes, and Shock Therapy consequences in crisp points.",
    },
    {
      label: "EU & ASEAN Pillars",
      prompt:
        "Compare the European Union and ASEAN as alternative centres of power with dates, treaties, and NCERT keywords.",
    },
    {
      label: "1975 Emergency Lessons",
      prompt:
        "Explain the constitutional crisis around the 1975 Emergency, Shah Commission findings, and key democratic lessons for Pol Sci (028).",
    },
    {
      label: "Coalition Era & Mandal",
      prompt:
        "Explain the rise of coalition politics in India since 1989 and the significance of the Mandal Commission in a 6-mark structure.",
    },
  ],
  history: [
    {
      label: "Harappan Town Planning",
      prompt:
        "Explain Mohenjodaro's Citadel vs Lower Town, Great Bath, and drainage grid in an 8-mark History (027) Board format.",
    },
    {
      label: "1857 Revolt & Awadh",
      prompt:
        "Why was Awadh the epicentre of the 1857 Revolt? Include Subsidiary Alliance, Summary Settlement, and taluqdars for full marks.",
    },
    {
      label: "Gandhi's Mass Movements",
      prompt:
        "Compare Non-Cooperation (1920), Civil Disobedience (1930), and Quit India (1942) — triggers, methods, and outcomes.",
    },
    {
      label: "Source-Based 4-Mark Method",
      prompt:
        "Give me a crisp strategy to score 4/4 in CBSE History source-based extracts without merely copying sentences verbatim.",
    },
  ],
};

export function normalizeSubjectScope(value: unknown): ChatSubjectScope {
  if (typeof value === "string" && VALID_SUBJECT_SCOPES.has(value as ChatSubjectScope)) {
    return value as ChatSubjectScope;
  }
  return "all";
}

export function sanitizeStudyContext(raw: unknown): ChatStudyContext {
  if (!raw || typeof raw !== "object") return {};
  const obj = raw as Record<string, unknown>;
  const cleanStr = (v: unknown, max = 140): string | undefined =>
    typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;
  const cleanNum = (v: unknown): number | undefined =>
    typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : undefined;

  return {
    activeTabLabel: cleanStr(obj.activeTabLabel, 60),
    nextDayDate: cleanStr(obj.nextDayDate, 32),
    nextDayPaperTitle: cleanStr(obj.nextDayPaperTitle, 140),
    morningTaskTitle: cleanStr(obj.morningTaskTitle, 140),
    eveningTaskTitle: cleanStr(obj.eveningTaskTitle, 140),
    masteredCount: cleanNum(obj.masteredCount),
    totalChapters: cleanNum(obj.totalChapters),
    pyqSolvedCount: cleanNum(obj.pyqSolvedCount),
    totalPyqs: cleanNum(obj.totalPyqs),
    dueCardsCount: cleanNum(obj.dueCardsCount),
  };
}

export function sanitizeChatHistory(raw: unknown): ChatHistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  const clean: ChatHistoryTurn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const obj = item as { role?: unknown; text?: unknown };
    if (obj.role !== "user" && obj.role !== "assistant") continue;
    if (typeof obj.text !== "string") continue;
    const text = obj.text.trim();
    if (!text) continue;
    clean.push({
      role: obj.role,
      text: text.slice(0, MAX_HISTORY_ITEM_LENGTH),
    });
  }
  if (clean.length > MAX_HISTORY_TURNS) {
    return clean.slice(clean.length - MAX_HISTORY_TURNS);
  }
  return clean;
}

export function buildStatelessInteractionInput(
  history: ChatHistoryTurn[],
  userMessage: string
): StatelessInteractionStep[] {
  const safeHistory = sanitizeChatHistory(history);
  const trimmedMsg = userMessage.trim().slice(0, MAX_MESSAGE_LENGTH);
  const steps: StatelessInteractionStep[] = safeHistory.map((turn) => ({
    type: turn.role === "user" ? "user_input" : "model_output",
    content: [{ type: "text", text: turn.text }],
  }));
  steps.push({
    type: "user_input",
    content: [{ type: "text", text: trimmedMsg }],
  });
  return steps;
}

export function buildChatSystemInstruction(
  subjectScope: ChatSubjectScope,
  context: ChatStudyContext = {}
): string {
  const scheduleSummary = SUBJECT_CONFIGS.map(
    (s) => `${s.name} (${s.code}): Board ${s.boardDate}`
  ).join(" | ");

  const focusedSubject =
    subjectScope !== "all" ? SUBJECT_MAP[subjectScope] : undefined;

  const lines: string[] = [
    "You are the CBSE Class 12 Boards 2027 AI Study Tutor inside 'Cuz MOM Said'.",
    "The student's structured 86-day study calendar and day-wise board papers run from 1 January 2027 (2027-01-01) through 27 March 2027 (2027-03-27).",
    `Official CBSE 2027 exam calendar for this student: ${scheduleSummary}.`,
    focusedSubject
      ? `Active tutor focus: ${focusedSubject.name} (CBSE Code ${focusedSubject.code}, Board Date ${focusedSubject.boardDate}, ${focusedSubject.totalChapters} ${focusedSubject.unitLabel}). Prioritize NCERT concepts, PYQs, and marking scheme tips for this subject unless the student asks otherwise.`
      : "Active tutor focus: All 5 CBSE Class 12 subjects (PE 048, Geography 029, English Elective 001, Pol Sci 028, History 027).",
    "Teaching style: Be crisp, accurate, encouraging, and strictly aligned with latest CBSE NCERT Class 12 marking schemes. Use clear subheadings, numbered/bulleted answer points, and mark breakdowns (1M, 3M, 5M, 8M) so the student can reproduce answers verbatim in exams. If the student asks to be quizzed, ask 1–5 questions and wait for their answer before revealing keys.",
  ];

  const contextLines: string[] = [];
  if (context.activeTabLabel) {
    contextLines.push(`Student is currently viewing: ${context.activeTabLabel}.`);
  }
  if (context.nextDayDate || context.nextDayPaperTitle) {
    contextLines.push(
      `Next scheduled study day (${context.nextDayDate ?? "upcoming"}): ${
        context.nextDayPaperTitle ?? "Daily board prep"
      }.`
    );
  }
  if (context.morningTaskTitle) {
    contextLines.push(`Morning PYQ focus: ${context.morningTaskTitle}.`);
  }
  if (context.eveningTaskTitle) {
    contextLines.push(`Evening PYQ focus: ${context.eveningTaskTitle}.`);
  }
  if (
    typeof context.masteredCount === "number" &&
    typeof context.totalChapters === "number"
  ) {
    contextLines.push(
      `Chapters mastered: ${context.masteredCount}/${context.totalChapters}.`
    );
  }
  if (
    typeof context.pyqSolvedCount === "number" &&
    typeof context.totalPyqs === "number"
  ) {
    contextLines.push(
      `Unique PYQs solved: ${context.pyqSolvedCount}/${context.totalPyqs}.`
    );
  }
  if (typeof context.dueCardsCount === "number") {
    contextLines.push(`Flashcards due today: ${context.dueCardsCount}.`);
  }

  if (contextLines.length > 0) {
    lines.push(`Live student dashboard snapshot: ${contextLines.join(" ")}`);
  }

  return lines.join("\n");
}

export function extractReadableChatError(status: number, bodyTextOrJson: unknown): string {
  if (bodyTextOrJson && typeof bodyTextOrJson === "object") {
    const err = (bodyTextOrJson as { error?: unknown }).error;
    if (typeof err === "string" && err.trim()) return err.trim();
  }
  if (typeof bodyTextOrJson === "string" && bodyTextOrJson.trim()) {
    try {
      const parsed = JSON.parse(bodyTextOrJson) as { error?: unknown };
      if (typeof parsed?.error === "string" && parsed.error.trim()) {
        return parsed.error.trim();
      }
    } catch {
      return bodyTextOrJson.trim().slice(0, 220);
    }
  }
  if (status === 503) {
    return "GEMINI_API_KEY is not configured yet. Add it in Settings > Secrets to chat with the AI Study Tutor.";
  }
  if (status === 429) {
    return "Gemini API rate limit reached. Please wait a few seconds and retry.";
  }
  if (status === 401 || status === 403) {
    return "Gemini API authentication failed. Please check GEMINI_API_KEY in Settings > Secrets.";
  }
  return `Tutor request failed (HTTP ${status}). Please try again.`;
}

export function loadStoredChatMessages(): ChatMessage[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is ChatMessage => {
        if (!item || typeof item !== "object") return false;
        const m = item as Partial<ChatMessage>;
        return (
          typeof m.id === "string" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.text === "string" &&
          m.text.trim().length > 0
        );
      })
      .map((m) => ({
        id: m.id,
        role: m.role,
        text: m.text,
        subjectScope: normalizeSubjectScope(m.subjectScope),
        createdAt: typeof m.createdAt === "string" ? m.createdAt : new Date().toISOString(),
      }))
      .slice(-40);
  } catch {
    return [];
  }
}

export function saveStoredChatMessages(messages: ChatMessage[]): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-40)));
  } catch {
    // Ignore storage quota errors
  }
}
