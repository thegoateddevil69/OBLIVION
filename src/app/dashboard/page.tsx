import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { leaveDemo } from "../account/demo-actions";
import DemoWorkbench from "./demo-workbench";

export default async function Dashboard() {
  if ((await cookies()).get("oblivion_demo")?.value !== "guest") redirect("/account");

  return (
    <main className="min-h-screen bg-[#100f17] px-6 py-8 text-[#faf6ff]">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between border-b border-purple-200/20 pb-6">
          <a className="font-bold tracking-widest" href="/">OBLIVION</a>
          <form action={leaveDemo}><button className="rounded-lg border border-purple-200/40 px-4 py-2">Sign out</button></form>
        </header>
        <h1 className="mt-14 text-4xl font-semibold tracking-tight">Your demo workspace</h1>
        <p className="my-4 text-purple-100">Pick a starting point and edit the sample. Edits last until you leave or refresh this page.</p>
        <DemoWorkbench />
      </div>
    </main>
  );
}
