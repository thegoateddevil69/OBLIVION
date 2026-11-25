import { enterDemo } from "./demo-actions";

export default function AccountForm({ signUp }: { signUp: boolean }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#151020] p-6 text-[#f5eefb]">
      <section className="w-full max-w-md rounded-2xl border border-[#76568e] bg-[#21182e] p-8">
        <a className="text-[#f2ce7f] underline" href="/">Back to OBLIVION</a>
        <h1 className="mt-6 text-3xl font-semibold">{signUp ? "Create a demo workspace" : "Demo sign-in"}</h1>
        <p className="my-5 text-purple-100">Try OBLIVION as a guest. No email or password needed.</p>
        <form action={enterDemo}>
          <button className="rounded-lg bg-[#e6b84f] px-5 py-3 font-semibold text-[#251707]">Enter demo dashboard</button>
        </form>
      </section>
    </main>
  );
}
