"use client";

import { useState } from "react";

const samples = {
  ChatBot: { label: "Project brief", draft: "Goal: Launch a design club.\nAudience: Students who want to build together.\nFirst step: Invite five people to a one-hour sketch session." },
  "Explore Hub": { label: "Creative directions", draft: "Live demo — Show the idea in action.\nGuided walkthrough — Explain one decision at a time.\nShort film — Start with the result and reveal how it was made." },
};

export default function DemoWorkbench() {
  const [mode, setMode] = useState<keyof typeof samples>("ChatBot");
  const [drafts, setDrafts] = useState({ ChatBot: samples.ChatBot.draft, "Explore Hub": samples["Explore Hub"].draft });
  return (
    <section className="mt-8 rounded-2xl border border-purple-200/20 bg-[#201b29] p-6">
      <div className="flex flex-wrap gap-3">
        {(["ChatBot", "Explore Hub"] as const).map(item => (
          <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}
            className="rounded-lg border border-purple-200/40 px-4 py-2 aria-pressed:bg-[#edca78] aria-pressed:text-[#261a0c]">
            {item}
          </button>
        ))}
      </div>
      <label className="mt-8 block text-xl font-semibold" htmlFor="draft">{samples[mode].label}</label>
      <textarea id="draft" className="mt-3 min-h-52 w-full rounded-lg border border-purple-200/30 bg-[#131118] p-4 leading-7"
        value={drafts[mode]} onChange={event => setDrafts({ ...drafts, [mode]: event.target.value })} />
    </section>
  );
}
