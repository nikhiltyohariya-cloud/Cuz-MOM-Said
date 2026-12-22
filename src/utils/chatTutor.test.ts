import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildChatSystemInstruction,
  buildStatelessInteractionInput,
  extractReadableChatError,
  MAX_HISTORY_TURNS,
  MAX_MESSAGE_LENGTH,
  normalizeSubjectScope,
  sanitizeChatHistory,
  sanitizeStudyContext,
  SUBJECT_STARTER_PROMPTS,
} from "./chatTutor";

describe("chatTutor pure utilities", () => {
  it("normalizes subject scopes safely", () => {
    assert.equal(normalizeSubjectScope("history"), "history");
    assert.equal(normalizeSubjectScope("pe"), "pe");
    assert.equal(normalizeSubjectScope("unknown"), "all");
    assert.equal(normalizeSubjectScope(123), "all");
  });

  it("sanitizes and caps multi-turn chat history", () => {
    const oversized = Array.from({ length: 24 }, (_, idx) => ({
      role: idx % 2 === 0 ? "user" : "assistant",
      text: `Turn ${idx + 1}`,
    }));
    const cleaned = sanitizeChatHistory([
      { role: "system", text: "ignored" },
      { role: "user", text: "   " },
      ...oversized,
    ]);
    assert.equal(cleaned.length, MAX_HISTORY_TURNS);
    assert.equal(cleaned[0]?.text, `Turn ${24 - MAX_HISTORY_TURNS + 1}`);
    assert.equal(cleaned[cleaned.length - 1]?.text, "Turn 24");
  });

  it("builds stateless interaction steps in user_input/model_output format", () => {
    const longMsg = "A".repeat(MAX_MESSAGE_LENGTH + 250);
    const steps = buildStatelessInteractionInput(
      [
        { role: "user", text: "What is Harappan grid planning?" },
        { role: "assistant", text: "Roads intersected at 90-degree angles." },
      ],
      longMsg
    );

    assert.equal(steps.length, 3);
    assert.deepEqual(steps[0], {
      type: "user_input",
      content: [{ type: "text", text: "What is Harappan grid planning?" }],
    });
    assert.deepEqual(steps[1], {
      type: "model_output",
      content: [{ type: "text", text: "Roads intersected at 90-degree angles." }],
    });
    assert.equal(steps[2].type, "user_input");
    assert.equal(steps[2].content[0].text.length, MAX_MESSAGE_LENGTH);
  });

  it("injects board schedule, subject code, and live study context into system instruction", () => {
    const prompt = buildChatSystemInstruction(
      "history",
      sanitizeStudyContext({
        activeTabLabel: "Planner",
        nextDayDate: "2027-01-01",
        nextDayPaperTitle: "Physical Education (048) — 2025 Sample Paper",
        morningTaskTitle: "Morning PYQ (048) · Planning in Sports",
        masteredCount: 14,
        totalChapters: 71,
      })
    );

    assert.match(prompt, /History \(CBSE Code 027, Board Date 2027-03-27/);
    assert.match(prompt, /Planner/);
    assert.match(prompt, /Physical Education \(048\) — 2025 Sample Paper/);
    assert.match(prompt, /Chapters mastered: 14\/71/);
  });

  it("provides 4 starter prompts per scope and readable error extraction", () => {
    for (const key of Object.keys(SUBJECT_STARTER_PROMPTS) as Array<keyof typeof SUBJECT_STARTER_PROMPTS>) {
      assert.equal(SUBJECT_STARTER_PROMPTS[key].length, 4);
    }
    assert.equal(
      extractReadableChatError(503, { error: "Custom missing key message" }),
      "Custom missing key message"
    );
    assert.match(extractReadableChatError(429, null), /rate limit/i);
  });
});
