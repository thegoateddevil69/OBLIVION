"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./workspace.module.css";

type Attachment = { name: string; text: string; images?: string[] };
type Message = { role: "user" | "assistant"; content: string; files?: Attachment[] };

export default function LocalChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const picker = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<Attachment[]>([]);
  const [reading, setReading] = useState(false);
  async function attach(selected: File[]) {
    if (!selected.length) return;
    setError("");
    setReading(true);
    try {
      if (files.length + selected.length > 4) throw new Error("Attach up to four files per message.");
      const added: Attachment[] = [];
      for (const file of selected) {
        if (/\.(docx|png|jpe?g|webp|gif|mp3|m4a|wav|ogg|flac|mp4|mov|webm)$/i.test(file.name)) {
          if (file.size > 25 * 1024 * 1024) throw new Error("Choose a file under 25 MB.");
          const form = new FormData();
          form.append("file", file);
          const response = await fetch("/api/attachments", { method: "POST", body: form });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error);
          added.push({ name: file.name, text: result.text, images: result.images });
          continue;
        }
        if (!/\.(txt|md|csv|json|log|ts|tsx|js|jsx|py|css|html|yaml|yml)$/i.test(file.name))
          throw new Error("Choose a supported image, DOCX, media clip, or text file.");
        if (file.size > 64000) throw new Error(file.name + " is too large for this chat.");
        const text = await file.text();
        if (!text.trim() || text.includes("\0")) throw new Error(file.name + " must contain readable text.");
        added.push({ name: file.name, text });
      }
      const next = [...files, ...added];
      if (next.reduce((n, f) => n + f.text.length + f.name.length + 16, 0) > 15000)
        throw new Error("Choose smaller files. Attachments can contain up to 15,000 characters per message.");
      setFiles(next);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not read the selected files.");
    } finally {
      setReading(false);
    }
  }
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending]);

  async function send(event: FormEvent) {
    event.preventDefault();
    const content = draft.trim();
    if (pending || reading || (!content && !files.length)) return;
    const conversation: Message[] = [...messages, { role: "user", content, files }];
    const payload = conversation.slice(-21).map(m => ({
      role: m.role,
      images: m.files?.flatMap(file => file.images ?? []),
      content: [m.content || "Summarize the attached files.", ...(m.files ?? []).map(f => "File: " + f.name + "\n" + f.text)].join("\n\n"),
    }));
    if (payload.some(m => m.content.length > 16000)) {
      setError("Shorten the message or remove a file to fit the 16,000-character limit.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const result = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });
      const data = await result.json();
      if (!result.ok) throw new Error(data.error);
      setMessages([...conversation, { role: "assistant", content: data.reply }]);
      setFiles([]);
      setDraft("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not reach local chat.");
    } finally {
      setPending(false);
    }
  }
  const visibleMessages: Message[] = pending ? [...messages, {role: "user", content: draft.trim(), files}] : messages;
  return <section className={styles.chat} aria-label="Chat">
    <div className={styles.thread} ref={log} role="log" aria-label="Conversation">
      {visibleMessages.length === 0 && <div className={styles.starters}>
        <h3>What are you working on?</h3>
        <div>{[
          ["Plan a weekend project", "Help me plan a weekend project I can finish in two afternoons. Ask me what I want to build."],
          ["Brainstorm a game idea", "Suggest three original game ideas that use just one button."],
          ["Explain how AI learns", "Explain how an AI model learns, using a simple everyday example."],
        ].map(([label, prompt]) => <button type="button" key={label} onClick={() => {setDraft(prompt); input.current?.focus();}}>{label} <span aria-hidden="true">↗</span></button>)}</div>
      </div>}
      {visibleMessages.map((m, i) => <article key={i} data-role={m.role} className={styles.bubble}>
        <strong>{m.role === "user" ? "You" : "OBLIVION"}</strong><p>{m.content}</p>{m.files?.map((f, index) => <small className={styles.fileTag} key={index}>{f.name}</small>)}
      </article>)}
      {pending && <p className={styles.waiting} role="status">Writing a reply…</p>}
    </div>
    <form className={styles.composer} onSubmit={send}>
      <input ref={picker} type="file" hidden multiple accept=".docx,.png,.jpg,.jpeg,.gif,.webp,.mp3,.m4a,.wav,.ogg,.flac,.mp4,.mov,.webm,.txt,.md,.csv,.json,.log,.ts,.tsx,.js,.jsx,.py,.css,.html,.yaml,.yml" onChange={e => {
        const selected = Array.from(e.target.files ?? []);
        e.target.value = "";
        void attach(selected);
      }} />
      {reading && <p role="status">Preparing attachment…</p>}
      {files.length > 0 && <ul className={styles.files}>{files.map((file, index) => <li key={index} className={styles.fileTag}>
        {file.name}<button type="button" disabled={pending || reading} aria-label={"Remove " + file.name} onClick={() => setFiles(files.filter((_, i) => i !== index))}>×</button>
      </li>)}</ul>}
      <textarea ref={input} aria-label="Your message" placeholder="Message OBLIVION…" rows={2} maxLength={16000}
        value={draft} disabled={pending} onChange={e => setDraft(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            e.currentTarget.form?.requestSubmit();
          }
        }} />
      <div><button type="button" className={styles.attach} aria-label="Attach files" title="Attach files" disabled={pending || reading} onClick={() => picker.current?.click()}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m8 13 7-7a3 3 0 0 1 4 4L9 20a5 5 0 0 1-7-7L13 2m-6 13 8-8"/></svg></button><small>Shift + Enter for a new line</small><button className={styles.send} disabled={pending || reading || (!draft.trim() && !files.length)}>Send ↑</button></div>
      {error && <p role="alert">{error}</p>}
    </form>
  </section>;
}




