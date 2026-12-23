import { ALL_SYLLABUS_CHAPTERS } from "./syllabus";
import {
  SUBJECT_MAP,
  type BoardsSubjectId,
  type ChapterMindMap,
  type CommandChapter,
  type ExplainerScene,
  type FlashcardItem,
  type MindMapNode,
  type TopicJsonSchema,
} from "../types/command";
import type { Chapter, SubjectId, Topic } from "../types/history";

function mapSubjectId(id: SubjectId): BoardsSubjectId {
  return id as BoardsSubjectId;
}

function buildScenesFromTopic(chapter: Chapter, topic: Topic): ExplainerScene[] {
  const scenes: ExplainerScene[] = [];

  scenes.push({
    sceneId: `${topic.id}-s1`,
    title: topic.title,
    narration:
      topic.narrationCues.map((c) => c.hinglishText).join(" ") ||
      topic.hotspots.map((h) => h.examSummary).join(" "),
    keyTakeaway:
      topic.examNotes.hinglishRecallHook || topic.subtitle || chapter.overview.slice(0, 120),
    visualType: topic.sceneKey === "procurement" || topic.sceneKey === "subsistence" ? "map-pins" : "diagram",
    visualData: {
      nodes: topic.hotspots.slice(0, 4).map((h, idx) => ({
        id: h.id,
        label: h.label,
        sublabel: h.dateOrPeriod,
        x: typeof h.x === "number" ? Math.min(82, Math.max(18, h.x)) : [24, 76, 24, 76][idx % 4],
        y: typeof h.y === "number" ? Math.min(78, Math.max(22, h.y)) : [28, 28, 72, 72][idx % 4],
      })),
      edges:
        topic.hotspots.length >= 2
          ? topic.hotspots.slice(0, -1).map((h, i) => ({
              from: h.id,
              to: topic.hotspots[i + 1].id,
            }))
          : [],
      highlightTerms: topic.hotspots.flatMap((h) => h.keywords).slice(0, 6),
    },
  });

  if (topic.examNotes.importantDates.length > 0) {
    scenes.push({
      sceneId: `${topic.id}-s2`,
      title: "Timeline & Key Milestones",
      narration: topic.examNotes.importantDates.map((d) => `${d.date}: ${d.event}`).join(". "),
      keyTakeaway: "Cite exact NCERT dates and periods in 3-mark and 8-mark board answers.",
      visualType: "timeline",
      visualData: {
        items: topic.examNotes.importantDates.slice(0, 5).map((d) => ({
          title: d.date,
          detail: d.event,
        })),
        highlightTerms: topic.examNotes.importantDates.slice(0, 4).map((d) => d.date),
      },
    });
  }

  scenes.push({
    sceneId: `${topic.id}-s3`,
    title: "5-Mark Board Answer Blueprint",
    narration: `${topic.examNotes.fiveMarkBlueprint.intro} ${topic.examNotes.fiveMarkBlueprint.points.join(" ")} ${topic.examNotes.fiveMarkBlueprint.conclusion}`,
    keyTakeaway: topic.examNotes.fiveMarkBlueprint.question,
    visualType: "bullet-reveal",
    visualData: {
      items: topic.examNotes.fiveMarkBlueprint.points.slice(0, 5).map((pt, idx) => ({
        title: `Point ${idx + 1}`,
        detail: pt,
      })),
      highlightTerms: topic.examNotes.keyTerms.slice(0, 4).map((k) => k.term),
    },
  });

  return scenes;
}

export const ALL_COMMAND_CHAPTERS: CommandChapter[] = ALL_SYLLABUS_CHAPTERS.map((ch) => ({
  chapterId: ch.id,
  subjectId: mapSubjectId(ch.subjectId),
  chapterNumber: ch.chapterNumber,
  bookLabel: ch.bookLabel,
  title: ch.title,
  period: ch.period,
  overview: ch.overview,
  topicCount: ch.topics.length,
}));

export const BUILTIN_EXPLAINER_TOPICS: TopicJsonSchema[] = ALL_SYLLABUS_CHAPTERS.flatMap((ch) => {
  const subjectId = mapSubjectId(ch.subjectId);
  const cfg = SUBJECT_MAP[subjectId];
  return ch.topics.map((topic) => ({
    topicId: topic.id,
    subjectId,
    subject: cfg.name,
    chapter: `Ch. ${ch.chapterNumber}: ${ch.title}`,
    chapterId: ch.id,
    title: topic.title,
    estimatedMinutes: 3,
    scenes: buildScenesFromTopic(ch, topic),
  }));
});

export const ALL_CHAPTER_MIND_MAPS: ChapterMindMap[] = ALL_SYLLABUS_CHAPTERS.map((ch) => {
  const subjectId = mapSubjectId(ch.subjectId);
  const root: MindMapNode = {
    id: `${ch.id}-root`,
    label: ch.title,
    detail: `${ch.bookLabel} · ${ch.period}. ${ch.overview}`,
    children: ch.topics.map((t) => ({
      id: `${t.id}-branch`,
      label: t.title,
      detail: t.subtitle,
      children: [
        ...t.hotspots.slice(0, 3).map((h) => ({
          id: `${t.id}-${h.id}`,
          label: h.label,
          detail: h.examSummary,
        })),
        {
          id: `${t.id}-hook`,
          label: "Exam Blueprint & Hook",
          detail: `${t.examNotes.hinglishRecallHook} — ${t.examNotes.fiveMarkBlueprint.conclusion}`,
        },
      ],
    })),
  };

  return {
    chapterId: ch.id,
    subjectId,
    chapterNumber: ch.chapterNumber,
    title: ch.title,
    root,
  };
});

export const BUILTIN_FLASHCARDS: FlashcardItem[] = ALL_SYLLABUS_CHAPTERS.flatMap((ch) => {
  const subjectId = mapSubjectId(ch.subjectId);
  const cards: FlashcardItem[] = [];
  const seenFronts = new Set<string>();
  for (const t of ch.topics) {
    for (const term of t.examNotes.keyTerms.slice(0, 2)) {
      const front = `Define: ${term.term}`;
      if (seenFronts.has(front)) continue;
      seenFronts.add(front);
      cards.push({
        id: `${t.id}::term::${term.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        subjectId,
        chapterId: ch.id,
        chapterTitle: `Ch. ${ch.chapterNumber}: ${ch.title}`,
        front,
        back: term.definition,
        tag: "Key Term",
      });
    }
    const q = t.examNotes.fiveMarkBlueprint.question;
    if (q && !seenFronts.has(q)) {
      seenFronts.add(q);
      cards.push({
        id: `${t.id}::blueprint`,
        subjectId,
        chapterId: ch.id,
        chapterTitle: `Ch. ${ch.chapterNumber}: ${ch.title}`,
        front: q,
        back: `${t.examNotes.fiveMarkBlueprint.points.slice(0, 3).join(" • ")} (${t.examNotes.hinglishRecallHook})`,
        tag: "Board Blueprint",
      });
    }
  }
  return cards;
});
