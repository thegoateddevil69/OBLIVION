"use client";

import LocalChat from "./local-chat";
import styles from "./workspace.module.css";
import { useState } from "react";

const samples = {
  ChatBot: { label: "Project brief", draft: "Goal: Launch a design club.\nAudience: Students who want to build together.\nFirst step: Invite five people to a one-hour sketch session." },
  "Explore Hub": { label: "Creative directions", draft: "Live demo — Show the idea in action.\nGuided walkthrough — Explain one decision at a time.\nShort film — Start with the result and reveal how it was made." },
};

export default function DemoWorkbench() {
  const [mode, setMode] = useState<keyof typeof samples>("ChatBot");
  const [drafts, setDrafts] = useState({ ChatBot: samples.ChatBot.draft, "Explore Hub": samples["Explore Hub"].draft });
  return (
    <section className={styles.bench}>
      <div className={styles.modes} role="group" aria-label="Workspace mode">
        {(["ChatBot", "Explore Hub"] as const).map(item => (
          <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}
            className={styles.mode}>
            <span aria-hidden="true" className={styles.glyph}>{item === "ChatBot" ? "✳" : "◎"}</span>{item}
          </button>
        ))}
      </div>
      <div className={styles.editor} hidden={mode !== "ChatBot"}><LocalChat /></div>
      <div className={styles.editor} hidden={mode !== "Explore Hub"}><label htmlFor="draft">{samples[mode].label}</label>
      <textarea id="draft" className={styles.draft}
        value={drafts[mode]} onChange={event => setDrafts({ ...drafts, [mode]: event.target.value })} />
      <p className={styles.note}>Demo draft · Edits reset when you leave or refresh.</p></div>
    </section>
  );
}


