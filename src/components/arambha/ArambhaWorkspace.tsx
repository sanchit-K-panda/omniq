"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Plus } from "lucide-react";
import { Fragment, useCallback, useMemo, useRef, useState } from "react";

import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ArambhaApiMessage, ArambhaDomain, ArambhaMessage } from "@/lib/types";

type ConversationEntry = {
  id: string;
  preview: string;
  active?: boolean;
};

const starterConversations: ConversationEntry[] = [
  { id: "1", preview: "Future of fusion energy markets", active: true },
  { id: "2", preview: "Brand launch strategy for smart jewelry" },
  { id: "3", preview: "Legal structure for global SaaS expansion" },
  { id: "4", preview: "Explain quantum tunneling in plain English" },
];

const initialAssistant: ArambhaMessage = {
  id: "welcome-assistant",
  role: "assistant",
  domain: "General",
  content:
    "**Ārambha is online.** Ask anything across science, finance, law, health, technology, creativity, or history.",
  followUps: [
    "What can you solve fastest?",
    "How detailed can your answers be?",
    "Can you handle business strategy too?",
  ],
};

function parseAssistantResponse(text: string): {
  content: string;
  domain: ArambhaDomain;
  followUps: string[];
} {
  const domainMatch = text.match(/^\[(Science|Finance|Legal|Health|Tech|Creative|History|General)\]/m);
  const followUpMatch = text.match(/FOLLOW_UPS:\s*(\[[\s\S]*\])\s*$/m);

  let followUps: string[] = [];

  if (followUpMatch?.[1]) {
    try {
      const parsed = JSON.parse(followUpMatch[1]) as string[];
      if (Array.isArray(parsed)) {
        followUps = parsed.slice(0, 3);
      }
    } catch {
      followUps = [];
    }
  }

  const withoutDomain = text.replace(
    /^\[(Science|Finance|Legal|Health|Tech|Creative|History|General)\]\s*/m,
    "",
  );
  const cleaned = withoutDomain.replace(/FOLLOW_UPS:\s*\[[\s\S]*\]\s*$/m, "").trim();

  return {
    content: cleaned,
    domain: (domainMatch?.[1] as ArambhaDomain) ?? "General",
    followUps,
  };
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${part}-${index.toString()}`} className="font-medium text-[color:var(--t1)]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={`${part}-${index.toString()}`}
          className="rounded-md border border-[color:var(--b1)] bg-[color:var(--bg-3)] px-1.5 py-0.5 font-mono text-[13px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <Fragment key={`${part}-${index.toString()}`}>{part}</Fragment>;
  });
}

function renderMarkdown(content: string) {
  return content.split("\n").map((line, index) => {
    if (!line.trim()) {
      return <div key={`line-${index.toString()}`} className="h-3" />;
    }

    return (
      <p key={`line-${index.toString()}`} className={index === 0 ? "" : "mt-2"}>
        {renderInline(line)}
      </p>
    );
  });
}

export function ArambhaWorkspace() {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const [conversations, setConversations] = useState<ConversationEntry[]>(starterConversations);
  const [messages, setMessages] = useState<ArambhaMessage[]>([initialAssistant]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [activeDomain, setActiveDomain] = useState<ArambhaDomain>("General");

  const hasInput = input.trim().length > 0;

  const lastAssistantId = useMemo(
    () => [...messages].reverse().find((message) => message.role === "assistant")?.id,
    [messages],
  );

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    });
  }, []);

  const resizeTextarea = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }

    textarea.style.height = "auto";
    const maxHeight = 120;
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }, []);

  const clearChat = useCallback(() => {
    setMessages([initialAssistant]);
    setActiveDomain("General");
    setInput("");
    setConversations((prev) => prev.map((item, index) => ({ ...item, active: index === 0 })));
    scrollToBottom();
  }, [scrollToBottom]);

  const submitPrompt = useCallback(
    async (presetPrompt?: string) => {
      const prompt = (presetPrompt ?? input).trim();

      if (!prompt || isStreaming) {
        return;
      }

      const userMessage: ArambhaMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: prompt,
      };

      const streamingAssistant: ArambhaMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
        domain: "General",
      };

      const nextMessages = [...messages, userMessage, streamingAssistant];
      const apiMessages: ArambhaApiMessage[] = [...messages, userMessage]
        .filter((message) => message.content.trim().length > 0)
        .map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.content }],
        }));

      setMessages(nextMessages);
      setInput("");
      setIsStreaming(true);
      resizeTextarea();
      scrollToBottom();

      setConversations((prev) => {
        const normalized = prev.map((entry) => ({ ...entry, active: false }));
        const preview = prompt.length > 46 ? `${prompt.slice(0, 46)}...` : prompt;
        return [{ id: crypto.randomUUID(), preview, active: true }, ...normalized].slice(0, 10);
      });

      try {
        const response = await fetch("/api/arambha", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiMessages }),
        });

        if (!response.ok || !response.body) {
          throw new Error("Ārambha streaming request failed.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();

          if (done) {
            break;
          }

          const chunk = decoder.decode(value, { stream: true });
          fullText += chunk;

          setMessages((prev) =>
            prev.map((message) =>
              message.id === streamingAssistant.id ? { ...message, content: fullText } : message,
            ),
          );

          scrollToBottom();
        }

        const parsed = parseAssistantResponse(fullText);

        setMessages((prev) =>
          prev.map((message) =>
            message.id === streamingAssistant.id
              ? {
                  ...message,
                  domain: parsed.domain,
                  followUps: parsed.followUps,
                  content: parsed.content,
                }
              : message,
          ),
        );
        setActiveDomain(parsed.domain);
      } catch {
        const fallbackFollowUps = [
          "Give me a shorter answer",
          "Continue from the last response",
          "Turn this into action steps",
        ];

        setMessages((prev) =>
          prev.map((message) =>
            message.id === streamingAssistant.id
              ? {
                  ...message,
                  domain: "General",
                  content:
                    "**Ārambha is currently rate-limited.** Retry in a few seconds and I will continue from exactly where we left off.",
                  followUps: fallbackFollowUps,
                }
              : message,
          ),
        );
        setActiveDomain("General");
      } finally {
        setIsStreaming(false);
        scrollToBottom();
      }
    },
    [input, isStreaming, messages, resizeTextarea, scrollToBottom],
  );

  return (
    <section className="bg-[color:var(--bg-1)] pt-14">
      <div className="grid h-[calc(100vh-56px)] grid-cols-1 lg:grid-cols-[240px_1fr]">
        <aside className="relative hidden border-r border-[color:var(--b1)] bg-[color:var(--bg-0)] lg:block">
          <div className="px-3 pt-4">
            <button
              type="button"
              onClick={clearChat}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[8px] border border-[color:var(--b2)] text-[13px] text-[color:var(--t2)] transition-all duration-200 [transition-timing-function:var(--ease)] hover:border-[color:var(--b3)] hover:bg-[color:var(--bg-3)] hover:text-[color:var(--t1)]"
            >
              <Plus className="h-[14px] w-[14px]" />
              New chat
            </button>
          </div>

          <div className="arambha-scrollbar mt-6 h-[calc(100%-96px)] overflow-y-auto px-3 pb-12">
            <div className="space-y-1">
              {conversations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cn(
                    "w-full truncate rounded-[6px] px-3 py-2 text-left text-[13px] text-[color:var(--t2)] transition-all duration-200 [transition-timing-function:var(--ease)] hover:bg-[color:var(--bg-3)] hover:text-[color:var(--t1)]",
                    item.active &&
                      "border-l-2 border-[color:var(--gold)] bg-[color:var(--bg-3)] text-[color:var(--t1)]",
                  )}
                >
                  {item.preview}
                </button>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 border-t border-[color:var(--b1)] bg-[color:var(--bg-0)] px-3 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[color:var(--b2)] bg-[color:var(--bg-2)] text-[12px] text-[color:var(--t2)]">
                Y
              </span>
              <span className="text-[12px] text-[color:var(--t3)]">You</span>
            </div>
          </div>
        </aside>

        <div className="flex min-h-0 flex-col">
          <header className="flex h-12 items-center justify-between border-b border-[color:var(--b1)] px-6 max-[375px]:px-4">
            <div className="flex items-center gap-3">
              <h1 className="font-[var(--display)] text-[14px] font-medium text-[color:var(--t1)]">
                Ārambha AI
              </h1>
              <span className="rounded-full border border-[color:var(--b2)] bg-[color:var(--bg-3)] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[color:var(--t2)]">
                {activeDomain}
              </span>
            </div>

            <button
              type="button"
              onClick={clearChat}
              className="text-[12px] text-[color:var(--t3)] transition-colors duration-200 hover:text-[color:var(--t1)]"
            >
              Clear
            </button>
          </header>

          <div className="arambha-scrollbar flex-1 overflow-y-auto px-6 py-6 max-[375px]:px-4">
            <div className="mx-auto w-full max-w-[920px]">
              <AnimatePresence initial={false}>
                {messages.map((message) => {
                  const isAssistant = message.role === "assistant";
                  const isLatestAssistant = message.id === lastAssistantId;

                  return (
                    <motion.div
                      key={message.id}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      className={cn("mb-6 flex w-full", isAssistant ? "justify-start" : "justify-end")}
                    >
                      {isAssistant ? (
                        <div className="max-w-[95%] sm:max-w-[80%]">
                          <span className="mb-3 inline-flex rounded-full border border-[color:var(--b2)] bg-[color:var(--bg-3)] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[color:var(--t2)]">
                            {message.domain ?? "General"}
                          </span>

                          <div className="border-l-2 border-[color:var(--gold)] pl-4 text-[15px] leading-[1.75] text-[color:var(--t1)]">
                            <div className={cn(isStreaming && isLatestAssistant && "stream-cursor")}>
                              {renderMarkdown(message.content)}
                            </div>
                          </div>

                          {!isStreaming && isLatestAssistant && message.followUps?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {message.followUps.map((item) => (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() => {
                                    void submitPrompt(item);
                                  }}
                                  className="rounded-full border border-[color:var(--b1)] px-3 py-1.5 text-[13px] text-[color:var(--t2)] transition-all duration-200 [transition-timing-function:var(--ease)] hover:border-[color:var(--gold-border)] hover:bg-[color:var(--gold-dim)] hover:text-[color:var(--t1)]"
                                >
                                  {item}
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <div className="max-w-[85%] rounded-[12px] rounded-br-[2px] border border-[color:var(--b1)] bg-[color:var(--bg-3)] px-3.5 py-2.5 text-[15px] leading-[1.65] text-[color:var(--t1)] sm:max-w-[65%]">
                          {message.content}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <div ref={bottomRef} className="h-1 w-full" />
            </div>
          </div>

          <div className="border-t border-[color:var(--b1)] bg-[rgba(0,0,0,0.6)] px-6 py-4 [backdrop-filter:blur(8px)] max-[375px]:px-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void submitPrompt();
              }}
            >
              <div className="flex items-end gap-3 rounded-[10px] border border-[color:var(--b2)] bg-[color:var(--bg-2)] px-3.5 py-2.5 focus-within:border-[color:var(--b3)]">
                <textarea
                  ref={textareaRef}
                  value={input}
                  rows={1}
                  onChange={(event) => {
                    setInput(event.target.value);
                    resizeTextarea();
                  }}
                  onKeyDown={(event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                      event.preventDefault();
                      void submitPrompt();
                    }
                  }}
                  placeholder="Ask anything..."
                  className="max-h-[120px] min-h-[24px] flex-1 resize-none bg-transparent text-[15px] leading-[1.6] text-[color:var(--t1)] outline-none placeholder:text-[color:var(--t3)]"
                />

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[color:var(--t3)] max-[375px]:hidden">⌘↵</span>
                  <button
                    type="submit"
                    disabled={!hasInput || isStreaming}
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 [transition-timing-function:var(--ease)]",
                      hasInput
                        ? "bg-[color:var(--gold)] text-black hover:brightness-110"
                        : "border border-[color:var(--b2)] bg-transparent text-[color:var(--t3)]",
                    )}
                  >
                    <ArrowUp className="h-[14px] w-[14px]" />
                  </button>
                </div>
              </div>
            </form>

            <p className="mt-2 text-center text-[11px] text-[color:var(--t3)]">
              Ārambha can make mistakes. Use judgment for important decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
