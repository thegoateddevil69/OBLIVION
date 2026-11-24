"use client";

import { useEffect, useState, type FormEvent } from "react";

export default function Account() {
  const [signUp, setSignUp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setSignUp(new URLSearchParams(location.search).get("mode") === "signup");
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const fields = new FormData(event.currentTarget);
    try {
      const [{ auth }, { createUserWithEmailAndPassword, signInWithEmailAndPassword }] = await Promise.all([
        import("@/lib/firebase"), import("firebase/auth"),
      ]);
      const authenticate = signUp ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
      await authenticate(auth, String(fields.get("email")), String(fields.get("password")));
      location.replace("/dashboard");
    } catch {
      setError(signUp ? "Could not create the account. Check your details and try again." : "Could not sign in. Check your details and try again.");
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#151020] p-6 text-[#f5eefb]">
      <section className="mx-auto mt-20 max-w-md rounded-2xl border border-[#76568e] bg-[#21182e] p-8">
        <a className="text-[#f2ce7f] underline" href="/">Back to OBLIVION</a>
        <h1 className="my-5 text-3xl font-semibold">{signUp ? "Create an account" : "Sign in"}</h1>
        <form className="grid gap-4" onSubmit={submit}>
          <label className="grid gap-1">Email<input className="rounded border border-[#76568e] p-2" autoComplete="email" name="email" type="email" required /></label>
          <label className="grid gap-1">Password<input className="rounded border border-[#76568e] p-2" autoComplete={signUp ? "new-password" : "current-password"} name="password" type="password" minLength={signUp ? 6 : undefined} required /></label>
          {error && <p role="alert">{error}</p>}
          <button className="rounded bg-[#e6b84f] p-2 font-semibold text-[#251707]" disabled={busy}>{busy ? "Please wait…" : signUp ? "Create an account" : "Sign in"}</button>
        </form>
        <a className="mt-5 inline-block underline" href={signUp ? "/account" : "/account?mode=signup"}>{signUp ? "Already have an account? Sign in" : "New to OBLIVION? Create an account"}</a>
      </section>
    </main>
  );
}
