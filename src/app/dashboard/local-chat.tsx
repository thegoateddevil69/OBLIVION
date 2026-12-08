"use client";

import { useState, type FormEvent } from "react";
import styles from "./workspace.module.css";

type Message = { role: "user" | "assistant"; content: string };

export default function LocalChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function send(event: FormEvent) {
    event.preventDefault();
    const content = draft.trim();
    if (pending || !content) return;
    const conversation: Message[] = [...messages, { role: "user", content }];
    setPending(true);
    setError("");
    try {
      const result = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation.slice(-21) }),
      });
      const data = await result.json();
      if (!result.ok) throw new Error(data.error);
      setMessages([...conversation, { role: "assistant", content: data.reply }]);
      setDraft("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not reach local chat.");
    } finally {
      setPending(false);
    }
  }
  return <section aria-label="Local chat">
    <h2 className={styles.chatTitle}>ChatBot</h2><p className={styles.note}>Qwen 3.5 9B · Local Ollama</p>
    <div role="log" aria-label="Conversation">{messages.map((m, i) => <div key={i} className={styles.message}>
      <strong>{m.role === "user" ? "You" : "OBLIVION"}</strong><p>{m.content}</p>
    </div>)}</div>
    <form onSubmit={send}>
      <label htmlFor="chat-message">Your message</label>
      <textarea id="chat-message" className={styles.draft} rows={3} maxLength={16000} value={draft} disabled={pending} onChange={e => setDraft(e.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button className={styles.send} disabled={pending || !draft.trim()}>{pending ? "Generating…" : "Send message"}</button>
    </form>
  </section>;
}
