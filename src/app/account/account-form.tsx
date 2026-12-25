"use client";

import { useState, type FormEvent } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";
import styles from "./account.module.css";

export default function AccountForm({ signUp }: { signUp: boolean }) {
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const authenticate = signUp ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
    void completeSignIn(() => authenticate(auth, String(data.get("email")).trim(), String(data.get("password"))));
  }

  async function completeSignIn(action: () => Promise<unknown>) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await action();
      location.replace("/dashboard");
    } catch (reason) {
      const code = reason && typeof reason === "object" && "code" in reason ? reason.code : "";
      const messages: Record<string, string> = {
        "auth/popup-blocked": "Allow pop-ups for this site and try Google again.",
        "auth/popup-closed-by-user": "Google sign-in was closed. You can try again.",
        "auth/account-exists-with-different-credential": "Use the sign-in method already associated with this email.",
        "auth/operation-not-allowed": "This sign-in method is unavailable. Try another method.",
        "auth/unauthorized-domain": "This site address has not been enabled for Firebase sign-in.",
        "auth/email-already-in-use": "This email already has an account. Try signing in.",
        "auth/weak-password": "Choose a stronger password with at least six characters.",
        "auth/invalid-credential": "Check your email and password and try again.",
        "auth/network-request-failed": "Check your connection and try again.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
      };
      setError(messages[String(code)] ?? "Account access is unavailable. Please try again later.");
      setBusy(false);
    }
  }
  
  return <main className={styles.page}>
    <section className={styles.card}>
      <a href="/" className={styles.brand}>OBLIVION</a>
      <h1>{signUp ? "Create your account" : "Welcome back."}</h1>
      <p>{signUp ? "Create an account to open your workspace." : "Sign in to your OBLIVION workspace."}</p>
      <button type="button" className={styles.google} disabled={busy}
        onClick={() => void completeSignIn(() => signInWithPopup(auth, new GoogleAuthProvider()))}>
        Continue with Google
      </button>
      <form onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="password">Password</label>
        <div className={styles.password}><input id="password" name="password" type={visible ? "text" : "password"} autoComplete={signUp ? "new-password" : "current-password"} minLength={signUp ? 6 : undefined} required />
        <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button></div>
        {signUp && <small>Use at least six characters.</small>}
        {error && <p role="alert">{error}</p>}
        <button className={styles.submit} disabled={busy}>{busy ? "Please wait…" : signUp ? "Create account" : "Sign in"}</button>
      </form>
      <p>{signUp ? "Already have an account?" : "New to OBLIVION?"} <a href={signUp ? "/account" : "/account?mode=signup"}>{signUp ? "Sign in" : "Create an account"}</a></p>
    </section>
  </main>;
}

