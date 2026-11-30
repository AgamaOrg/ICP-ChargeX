"use client";

import { SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Kuri, useKuriTalk } from "@/components/ui/kuri-banner";
import { Sheet } from "@/components/ui/sheet";
import { KURI_SUGGESTIONS, kuriAnswer } from "@/lib/mock/kuri-support";

type Message = { id: number; from: "kuri" | "you"; text: string };

type KuriChatProps = {
  open: boolean;
  onClose: () => void;
  name: string;
};

// Small pause so Kuri seems to think before he answers.
const REPLY_DELAY_MS = 700;

/** Support chat with Kuri. Simulated: canned answers, nothing reaches a real person. */
export function KuriChat({ open, onClose, name }: KuriChatProps) {
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: 0, from: "kuri", text: `Hi ${name}! I'm Kuri. Ask me about renting, returning, charging, or paying.` },
  ]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const lastKuri = messages.findLast((m) => m.from === "kuri");
  const talking = useKuriTalk(lastKuri?.text ?? "", lastKuri?.id ?? 0);

  useEffect(() => {
    if (pending === null) return;
    const id = setTimeout(() => {
      setMessages((current) => [...current, { id: current.length, from: "kuri", text: kuriAnswer(pending) }]);
      setPending(null);
    }, REPLY_DELAY_MS);
    return () => clearTimeout(id);
  }, [pending]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, pending, open]);

  function ask(question: string) {
    const text = question.trim();
    if (!text || pending !== null) return;
    setMessages((current) => [...current, { id: current.length, from: "you", text }]);
    setPending(text);
    setDraft("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Customer service"
      footer={
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Kuri base={talking ? "talk" : "idle"} charge={100} className="size-14" />
          <label htmlFor="kuri-question" className="sr-only">
            Message Kuri
          </label>
          <input
            id="kuri-question"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask Kuri a question"
            autoComplete="off"
            className="h-12 min-w-0 flex-1 rounded-full border border-line bg-surface-muted px-4 text-base text-ink placeholder:text-ink-muted"
          />
          <button
            type="submit"
            aria-label="Send"
            disabled={!draft.trim() || pending !== null}
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity duration-150 disabled:opacity-60"
          >
            <SendHorizontal aria-hidden="true" className="size-5" />
          </button>
        </form>
      }
    >
      <div className="flex min-h-[50dvh] flex-col gap-3">
        <ol role="log" aria-live="polite" aria-label="Chat with Kuri" className="flex flex-col gap-2">
          {messages.map((message) => (
            <li
              key={message.id}
              className={
                message.from === "kuri"
                  ? "max-w-[85%] self-start rounded-lg rounded-bl-xs bg-primary-soft px-4 py-2 text-base text-ink transition-[opacity,translate] duration-200 ease-out starting:translate-y-2 starting:opacity-0"
                  : "max-w-[85%] self-end rounded-lg rounded-br-xs bg-primary px-4 py-2 text-base text-primary-foreground transition-[opacity,translate] duration-200 ease-out starting:translate-y-2 starting:opacity-0"
              }
            >
              <span className="sr-only">{message.from === "kuri" ? "Kuri: " : "You: "}</span>
              {message.text}
            </li>
          ))}
          {pending !== null && (
            <li className="self-start rounded-lg bg-surface-muted px-4 py-2 text-sm text-ink-muted transition-opacity duration-200 starting:opacity-0">
              Kuri is typing…
            </li>
          )}
        </ol>
        {messages.length === 1 && (
          <ul aria-label="Suggested questions" className="flex flex-wrap gap-2">
            {KURI_SUGGESTIONS.map((question) => (
              <li key={question}>
                <button
                  type="button"
                  onClick={() => ask(question)}
                  className="min-h-11 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-primary-soft"
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div ref={endRef} />
      </div>
    </Sheet>
  );
}
