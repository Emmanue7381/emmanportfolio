import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { chatbot } from "@/content/portfolio";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  isError?: boolean;
};

function getReply(body: unknown): string {
  if (typeof body === "string" && body.trim()) return body.trim();

  if (Array.isArray(body) && body.length > 0) {
    return getReply(body[0]);
  }

  if (body && typeof body === "object") {
    const data = body as Record<string, unknown>;
    for (const key of ["output", "response", "reply", "answer", "text", "message", "data"]) {
      if (key in data) return getReply(data[key]);
    }
  }

  throw new Error(chatbot.unexpectedResponse);
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView?.({ behavior: "smooth" });
  }, [messages]);

  const submitMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || isSending) return;

    setMessages((current) => [...current, { id: current.length, role: "user", text }]);
    setDraft("");
    setIsSending(true);

    try {
      const response = await fetch(chatbot.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, chatInput: text }),
      });

      if (!response.ok) {
        const detail =
          response.status === 404 && chatbot.webhookUrl.includes("/webhook-test/")
            ? chatbot.testWebhookNotListening
            : `Chat request failed (HTTP ${response.status}).`;
        throw new Error(detail);
      }

      const responseText = await response.text();
      let responseBody: unknown = responseText;
      try {
        responseBody = JSON.parse(responseText);
      } catch {
        responseBody = responseText;
      }

      const reply = getReply(responseBody);
      setMessages((current) => [
        ...current,
        { id: current.length, role: "assistant", text: reply },
      ]);
    } catch (error) {
      console.error("Chatbot webhook request failed:", error);
      const detail = error instanceof Error ? ` ${error.message}` : "";
      setMessages((current) => [
        ...current,
        {
          id: current.length,
          role: "assistant",
          text: `${chatbot.requestError}${detail}`,
          isError: true,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-4 sm:bottom-7 sm:right-7">
      {isOpen && (
        <section
          id="portfolio-chat"
          aria-label={chatbot.title}
          className="glass-solid flex max-h-[min(42rem,calc(100dvh-7rem))] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl shadow-card sm:w-[min(24rem,calc(100vw-3.5rem))]"
        >
          <header className="flex items-center justify-between gap-3 border-b border-border bg-gradient-accent px-5 py-4 text-primary-foreground">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-background/15">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-display text-xl">{chatbot.title}</h2>
                <p className="truncate text-xs opacity-80">{chatbot.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={chatbot.closeLabel}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors hover:bg-background/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex items-center gap-2 border-b border-border px-5 py-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {chatbot.serviceLabel}
            </span>
          </div>

          <div
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-5"
            aria-live="polite"
            aria-relevant="additions"
          >
            <div className="flex items-start gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-primary">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-surface px-3.5 py-3">
                <p className="font-display text-lg">{chatbot.greeting}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {chatbot.introduction}
                </p>
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="ml-10 flex flex-wrap gap-2">
                {chatbot.prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setDraft(prompt);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-border px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2.5 ${message.role === "user" ? "justify-end" : ""}`}
                >
                  {message.role === "assistant" && (
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-primary">
                      <Bot className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                  <p
                    className={
                      message.role === "user"
                        ? "max-w-[82%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-3 text-sm text-primary-foreground"
                        : `max-w-[82%] rounded-2xl rounded-tl-sm border bg-surface px-3.5 py-3 text-sm leading-relaxed ${
                            message.isError
                              ? "border-destructive/40 text-destructive"
                              : "border-border text-muted-foreground"
                          }`
                    }
                  >
                    {message.text}
                  </p>
                </div>
              ))
            )}
            {isSending && (
              <div className="flex items-start gap-2.5" role="status">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-primary">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="rounded-2xl rounded-tl-sm border border-border bg-surface px-3.5 py-3 text-sm text-muted-foreground">
                  {chatbot.sendingPlaceholder}
                </p>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <form onSubmit={submitMessage} className="border-t border-border p-4">
            <div className="flex items-center gap-2 rounded-full border border-input bg-background p-1.5 pl-4 transition-colors focus-within:border-primary">
              <input
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={isSending ? chatbot.sendingPlaceholder : chatbot.inputPlaceholder}
                aria-label={chatbot.inputPlaceholder}
                disabled={isSending}
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label={chatbot.sendLabel}
                disabled={!draft.trim() || isSending}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-accent text-primary-foreground shadow-glow transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-[0.65rem] text-muted-foreground">
              {chatbot.footerNote}
            </p>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-label={isOpen ? chatbot.closeLabel : chatbot.openLabel}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat"
        onClick={() => setIsOpen((open) => !open)}
        className="grid h-14 w-14 place-items-center rounded-full bg-gradient-accent text-primary-foreground shadow-glow-strong transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        {isOpen ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
