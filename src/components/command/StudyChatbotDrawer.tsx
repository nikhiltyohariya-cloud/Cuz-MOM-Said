import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  Copy,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { SUBJECT_CONFIGS, SUBJECT_MAP } from "../../types/command";
import {
  extractReadableChatError,
  loadStoredChatMessages,
  MAX_MESSAGE_LENGTH,
  saveStoredChatMessages,
  SUBJECT_STARTER_PROMPTS,
  type ChatMessage,
  type ChatStudyContext,
  type ChatSubjectScope,
} from "../../utils/chatTutor";

interface StudyChatbotDrawerProps {
  open: boolean;
  studyContext: ChatStudyContext;
  onClose: () => void;
}

function renderFormattedInline(text: string): React.ReactNode[] {
  const segments = text.split(/(\*\*(?:(?!\*\*).)+\*\*|`[^`]+`|\*[^*\n]+\*)/g);
  return segments.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F4F5F7]">
          {renderFormattedInline(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-[#E5E7EB]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono-data text-[12px] text-[#FCD34D]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedReplyText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-[13.5px] leading-relaxed text-[#E5E7EB]">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trimEnd();
        if (!line.trim()) {
          return <div key={idx} className="h-1" aria-hidden="true" />;
        }
        if (/^-{3,}$/.test(line.trim())) {
          return <hr key={idx} className="my-1.5 border-white/[0.08]" />;
        }
        if (/^#{1,3}\s+/.test(line)) {
          const cleanHeading = line.replace(/^#{1,3}\s+/, "");
          return (
            <p key={idx} className="pt-1 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
              {renderFormattedInline(cleanHeading)}
            </p>
          );
        }
        if (/^[-*•]\s+/.test(line.trimStart())) {
          const bulletText = line.trimStart().replace(/^[-*•]\s+/, "");
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              <p className="flex-1">{renderFormattedInline(bulletText)}</p>
            </div>
          );
        }
        if (/^\d+[.)]\s+/.test(line.trimStart())) {
          const trimmed = line.trimStart();
          const numMatch = /^(\d+[.)])\s+(.*)$/.exec(trimmed);
          if (numMatch) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-0.5">
                <span className="font-mono-data text-xs font-bold text-[#D4AF37] pt-0.5 shrink-0">
                  {numMatch[1]}
                </span>
                <p className="flex-1">{renderFormattedInline(numMatch[2])}</p>
              </div>
            );
          }
        }
        return <p key={idx}>{renderFormattedInline(line)}</p>;
      })}
    </div>
  );
}

export const StudyChatbotDrawer: React.FC<StudyChatbotDrawerProps> = ({
  open,
  studyContext,
  onClose,
}) => {
  const [subjectScope, setSubjectScope] = useState<ChatSubjectScope>("all");
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadStoredChatMessages());
  const [draft, setDraft] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    saveStoredChatMessages(messages);
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, open, isStreaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const starters = useMemo(() => SUBJECT_STARTER_PROMPTS[subjectScope], [subjectScope]);

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawPrompt?: string) => {
      const text = (rawPrompt ?? draft).trim();
      if (!text || isStreaming) return;

      const userMsg: ChatMessage = {
        id: `msg-u-${Date.now()}`,
        role: "user",
        text: text.slice(0, MAX_MESSAGE_LENGTH),
        subjectScope,
        createdAt: new Date().toISOString(),
      };
      const assistantId = `msg-a-${Date.now() + 1}`;
      const historyBeforeTurn = messages.map((m) => ({ role: m.role, text: m.text }));

      setErrorBanner(null);
      setLastFailedPrompt(null);
      if (!rawPrompt) setDraft("");
      setMessages((prev) => [
        ...prev,
        userMsg,
        {
          id: assistantId,
          role: "assistant",
          text: "",
          subjectScope,
          createdAt: new Date().toISOString(),
        },
      ]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            message: userMsg.text,
            history: historyBeforeTurn,
            subjectScope,
            studyContext,
            stream: true,
          }),
        });

        if (!res.ok) {
          const rawErr = await res.text();
          const msg = extractReadableChatError(res.status, rawErr);
          throw new Error(msg);
        }

        const contentType = res.headers.get("content-type") || "";
        if (!res.body || contentType.includes("application/json")) {
          const data = (await res.json()) as { reply?: string; error?: string };
          if (!data.reply) {
            throw new Error(data.error || "Tutor returned an empty response.");
          }
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, text: data.reply ?? "" } : m))
          );
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let sseBuffer = "";
        let assembled = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          sseBuffer += decoder.decode(value, { stream: true });

          let splitIdx = sseBuffer.indexOf("\n\n");
          while (splitIdx !== -1) {
            const eventBlock = sseBuffer.slice(0, splitIdx);
            sseBuffer = sseBuffer.slice(splitIdx + 2);

            for (const line of eventBlock.split("\n")) {
              if (!line.startsWith("data:")) continue;
              const payloadStr = line.slice(5).trim();
              if (!payloadStr) continue;
              let payload: { type?: string; text?: string; error?: string };
              try {
                payload = JSON.parse(payloadStr) as { type?: string; text?: string; error?: string };
              } catch {
                continue;
              }
              if (payload.type === "error") {
                throw new Error(payload.error || "Failed while streaming response.");
              }
              if (payload.type === "delta" && payload.text) {
                assembled += payload.text;
                const snapshot = assembled;
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantId ? { ...m, text: snapshot } : m))
                );
              }
            }
            splitIdx = sseBuffer.indexOf("\n\n");
          }
        }

        if (!assembled.trim()) {
          throw new Error("Tutor returned an empty response. Please try again.");
        }
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === "AbortError") {
          setMessages((prev) =>
            prev.filter((m) => !(m.id === assistantId && m.text.trim().length === 0))
          );
          return;
        }
        const errMsg =
          err instanceof Error && err.message
            ? err.message
            : "Unable to connect to AI Study Tutor. Please retry.";
        setMessages((prev) =>
          prev.filter((m) => !(m.id === assistantId && m.text.trim().length === 0))
        );
        setErrorBanner(errMsg);
        setLastFailedPrompt(userMsg.text);
      } finally {
        abortRef.current = null;
        setIsStreaming(false);
      }
    },
    [draft, isStreaming, messages, studyContext, subjectScope]
  );

  const handleCopy = useCallback((id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  }, []);

  const handleClear = useCallback(() => {
    stopGeneration();
    setMessages([]);
    setErrorBanner(null);
    setLastFailedPrompt(null);
  }, [stopGeneration]);

  if (!open) return null;

  const activeSubjectCfg = subjectScope !== "all" ? SUBJECT_MAP[subjectScope] : null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close AI Study Tutor backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
      />

      {/* Slide-over Dialog */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="CBSE Boards AI Study Tutor"
        data-testid="study-chatbot-drawer"
        className="relative z-10 flex h-full w-full max-w-[520px] flex-col border-l border-white/[0.1] bg-[#0A0B0F] shadow-2xl"
      >
        {/* Header */}
        <header className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#12141C] px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-sm font-bold text-[#F4F5F7] sm:text-base">
                  Board Study Tutor
                </h2>
                <span
                  className="rounded border border-white/[0.1] bg-[#191C27] px-1.5 py-0.5 font-mono-data text-[10px] font-semibold"
                  style={{ color: activeSubjectCfg?.accentHex ?? "#D4AF37" }}
                >
                  {activeSubjectCfg ? `${activeSubjectCfg.code}` : "CBSE XII"}
                </span>
              </div>
              <p className="truncate text-[11px] text-[#9BA1B0]">
                NCERT answers, marking schemes & rapid quizzes
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear chat history"
                title="Clear conversation"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#191C27] px-2.5 text-xs font-semibold text-[#9BA1B0] transition-colors hover:border-white/[0.2] hover:text-[#F4F5F7] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Study Tutor"
              data-testid="close-chatbot-btn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#191C27] text-[#9BA1B0] transition-colors hover:border-white/[0.2] hover:text-[#F4F5F7] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Subject Focus Selector */}
        <div className="border-b border-white/[0.08] bg-[#0F1117] px-4 py-2.5 sm:px-5">
          <div
            role="tablist"
            aria-label="Tutor subject focus"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subjectScope === "all"}
              onClick={() => setSubjectScope("all")}
              className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                subjectScope === "all"
                  ? "border-[#D4AF37]/60 bg-[#D4AF37] text-[#0A0B0F]"
                  : "border-white/[0.08] bg-[#191C27] text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              All Subjects
            </button>
            {SUBJECT_CONFIGS.map((sub) => {
              const active = subjectScope === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSubjectScope(sub.id)}
                  className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#191C27] text-[#F4F5F7]"
                      : "border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
                  }`}
                  style={
                    active
                      ? { borderColor: sub.accentHex, color: sub.accentHex }
                      : undefined
                  }
                >
                  {sub.shortName} · {sub.code}
                </button>
              );
            })}
          </div>

          {studyContext.nextDayPaperTitle && (
            <div className="mt-2 flex items-center gap-2 truncate text-[11px] text-[#9BA1B0]">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span className="truncate">
                Synced with{" "}
                <span className="text-[#F4F5F7] font-medium">
                  {studyContext.nextDayPaperTitle}
                </span>
              </span>
            </div>
          )}
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 space-y-4">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#12141C] p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37]/15 text-[#D4AF37]">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#F4F5F7]">
                      Ask anything from CBSE Class 12 Boards 2027
                    </h3>
                    <p className="text-xs leading-relaxed text-[#9BA1B0]">
                      Get NCERT chapter explanations, 3/5/8-mark board answer points, PYQ feedback,
                      map pointers, and rapid MCQ drills tailored to your study schedule.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#9BA1B0]">
                  Quick Prompts ({activeSubjectCfg ? activeSubjectCfg.shortName : "All 5 Subjects"})
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {starters.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => void sendMessage(item.prompt)}
                      className="flex flex-col items-start gap-1 rounded-xl border border-white/[0.08] bg-[#12141C] p-3 text-left transition-colors hover:border-[#D4AF37]/50 hover:bg-[#191C27] cursor-pointer"
                    >
                      <span className="text-xs font-bold text-[#D4AF37]">{item.label}</span>
                      <span className="line-clamp-2 text-[11.5px] leading-snug text-[#9BA1B0]">
                        {item.prompt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                const isLiveAssistant =
                  !isUser && isStreaming && idx === messages.length - 1;
                const msgSub =
                  msg.subjectScope !== "all" ? SUBJECT_MAP[msg.subjectScope] : null;

                return (
                  <div
                    key={msg.id}
                    data-testid={isUser ? "chat-msg-user" : "chat-msg-assistant"}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[92%] rounded-xl border px-3.5 py-2.5 ${
                        isUser
                          ? "border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F4F5F7]"
                          : "border-white/[0.08] bg-[#12141C] text-[#F4F5F7]"
                      }`}
                    >
                      {!isUser && (
                        <div className="mb-1.5 flex items-center justify-between gap-3">
                          <span
                            className="font-mono-data text-[10px] font-bold uppercase tracking-wider"
                            style={{ color: msgSub?.accentHex ?? "#D4AF37" }}
                          >
                            {msgSub ? `${msgSub.shortName} Tutor` : "Board Tutor"}
                          </span>
                          {msg.text && !isLiveAssistant && (
                            <button
                              type="button"
                              onClick={() => handleCopy(msg.id, msg.text)}
                              aria-label="Copy answer"
                              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-[#9BA1B0] hover:bg-white/[0.06] hover:text-[#F4F5F7] cursor-pointer"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="h-3 w-3 text-[#10B981]" />
                                  <span className="text-[#10B981]">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      )}

                      {isUser ? (
                        <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-[#F4F5F7]">
                          {msg.text}
                        </p>
                      ) : msg.text ? (
                        <FormattedReplyText text={msg.text} />
                      ) : (
                        <div className="flex items-center gap-2 py-1 text-xs text-[#9BA1B0]">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D4AF37]" />
                          <span>Preparing CBSE answer...</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {!isStreaming && messages.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {starters.slice(0, 2).map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => void sendMessage(item.prompt)}
                      className="rounded-lg border border-white/[0.08] bg-[#12141C] px-2.5 py-1 text-[11px] font-medium text-[#9BA1B0] hover:border-[#D4AF37]/40 hover:text-[#F4F5F7] cursor-pointer"
                    >
                      + {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              data-testid="chat-error-banner"
              className="rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-3 text-xs text-[#FCD34D]"
            >
              <p className="leading-relaxed">{errorBanner}</p>
              {lastFailedPrompt && (
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/50 bg-[#191C27] px-2.5 py-1 text-[11px] font-semibold text-[#FCD34D] hover:bg-[#F59E0B]/20 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Retry</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setErrorBanner(null)}
                    className="text-[11px] text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          className="border-t border-white/[0.08] bg-[#12141C] p-3.5 sm:px-5"
        >
          <div className="flex items-end gap-2 rounded-xl border border-white/[0.1] bg-[#0A0B0F] p-2 focus-within:border-[#D4AF37]/60">
            <textarea
              ref={inputRef}
              rows={2}
              value={draft}
              maxLength={MAX_MESSAGE_LENGTH}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage();
                }
              }}
              placeholder={
                activeSubjectCfg
                  ? `Ask a ${activeSubjectCfg.shortName} (${activeSubjectCfg.code}) question...`
                  : "Ask any CBSE Class 12 doubt, marking rubric, or quiz..."
              }
              aria-label="Ask Board Study Tutor"
              data-testid="chat-input"
              className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-1.5 py-1 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] focus:outline-none"
            />
            {isStreaming ? (
              <button
                type="button"
                onClick={stopGeneration}
                aria-label="Stop response"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EF4444]/20 text-[#FCA5A5] border border-[#EF4444]/40 hover:bg-[#EF4444]/30 cursor-pointer"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Send message"
                data-testid="chat-send-btn"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0A0B0F] transition-opacity hover:opacity-90 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-[#6B7280]">
            <span>Enter to send · Shift+Enter for new line</span>
            {draft.length > MAX_MESSAGE_LENGTH - 300 && (
              <span className="font-mono-data">
                {draft.length}/{MAX_MESSAGE_LENGTH}
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};
