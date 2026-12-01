"use client";
import AccountGate from "../account/account-gate";
import DemoWorkbench from "./demo-workbench";

export default function Dashboard() {

  return (<AccountGate>
    <main className="min-h-screen bg-[#100f17] px-6 py-8 text-[#faf6ff]">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between border-b border-purple-200/20 pb-6">
          <a className="font-bold tracking-widest" href="/">OBLIVION</a>
          <button onClick={async () => { const { auth } = await import("@/lib/firebase"); await auth.signOut(); location.replace("/"); }} className="rounded-lg border border-purple-200/40 px-4 py-2">Sign out</button>
        </header>
        <h1 className="mt-14 text-4xl font-semibold tracking-tight">Your demo workspace</h1>
        <p className="my-4 text-purple-100">Pick a starting point and edit the sample. Edits last until you leave or refresh this page.</p>
        <DemoWorkbench />
      </div>
    </main></AccountGate>
  );
}

