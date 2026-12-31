"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Send, X } from "lucide-react";

interface Message {
  question: string;
  answer: string;
}

export function AIChatbot() {
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  async function handleSend(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();
    if (isSending || !question) return;

    setMessages((previous) => [...previous, { question, answer: "" }]);
    setIsSending(true);
    setInput("");

    const updateAnswer = (answer: string) => {
      setMessages((previous) => [...previous.slice(0, -1), { question, answer }]);
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      if (response.status === 429) {
        updateAnswer("You’ve reached the message limit. Try again in a minute.");
        return;
      }
      if (!response.ok || !response.body) throw new Error("Chat unavailable");

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let answer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += value;
          updateAnswer(answer);
        }
      } finally {
        reader.releaseLock();
      }
      if (!answer.trim()) updateAnswer("I couldn’t generate a reply. Try asking about a specific project.");
    } catch {
      updateAnswer("The assistant is unavailable. You can still explore the projects or email Charan.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <button
        ref={launcher}
        type="button"
        aria-haspopup="dialog"
        aria-controls="portfolio-assistant-dialog"
        onClick={() => dialog.current?.showModal()}
        className="portfolio-text-link min-h-11"
      >
        Open AI assistant <ArrowUpRight size={16} aria-hidden />
      </button>

      <dialog
        ref={dialog}
        id="portfolio-assistant-dialog"
        aria-labelledby="portfolio-assistant-title"
        onClose={() => launcher.current?.focus()}
        className="fixed inset-0 m-auto w-[min(32rem,calc(100%-2rem))] max-w-none overflow-hidden rounded-2xl border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/55"
      >
        <div className="flex h-[min(33rem,83dvh)] flex-col">
          <header className="flex items-center justify-between gap-2 border-b px-4 py-2.5">
            <h2 id="portfolio-assistant-title" className="font-display text-xl font-bold">Ask about Charan’s work</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close AI assistant"
              className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-muted">
              <X size={20} aria-hidden />
            </button>
          </header>
          <div ref={log} role="log" aria-label="Conversation" aria-busy={isSending}
            className="flex-1 space-y-4 overflow-auto p-4 text-sm">
            <p className="text-muted-foreground">Ask about projects, technologies, or experience. Questions are sent to the AI service.</p>
            {messages.map(({ question, answer }, index) => (
              <div key={index} className="space-y-3">
                <p className="ml-auto w-fit max-w-[90%] whitespace-pre-wrap break-words rounded-xl bg-muted px-3 py-2.5"><span className="sr-only">You: </span>{question}</p>
                <p className="max-w-[90%] whitespace-pre-wrap break-words leading-relaxed"><span className="sr-only">Assistant: </span>{answer || "Thinking…"}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex items-end gap-2 border-t p-3">
            <div className="min-w-0 flex-1">
              <label htmlFor="portfolio-assistant-input" className="sr-only">Your question</label>
              <input id="portfolio-assistant-input" value={input} onChange={(event) => setInput(event.target.value)}
                maxLength={500} required placeholder="Ask about a project"
                className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm placeholder:text-muted-foreground" />
            </div>
            <button type="submit" disabled={!input.trim() || isSending} aria-label="Send message"
              className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground disabled:opacity-60">
              <Send size={18} aria-hidden />
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
