"use client";

import { useEffect, useState, type ReactNode } from "react";

export default function AccountGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    import("@/lib/firebase").then(({ auth }) => {
      if (!active) return;
      unsubscribe = auth.onAuthStateChanged(user => {
        setReady(Boolean(user));
        if (!user) location.replace("/account");
      }, () => setError(true));
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; unsubscribe?.(); };
  }, []);
  if (error) return <p>Account access is unavailable. <a href="/account">Return to sign in</a></p>;
  return ready ? children : <p role="status">Opening your workspace…</p>;
}
