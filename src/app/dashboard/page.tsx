"use client";

import { useEffect, useState } from "react";
import Workspace from "@/components/workspace";

export default function Dashboard() {
  const [state, setState] = useState("Loading your workspace…");

  useEffect(() => {
    let mounted = true;
    let unsubscribe: (() => void) | undefined;
    Promise.all([import("@/lib/firebase"), import("firebase/auth")])
      .then(([{ auth }, { onAuthStateChanged }]) => {
        if (!mounted) return;
        unsubscribe = onAuthStateChanged(auth, user => {
          if (user) setState("");
          else location.replace("/account");
        }, () => setState("Unable to verify your session. Please try signing in again."));
      })
      .catch(() => { if (mounted) setState("Account access is unavailable. Check the Firebase configuration."); });
    return () => { mounted = false; unsubscribe?.(); };
  }, []);

  return state ? <main style={{ padding: 32 }}><p role="status">{state}</p><a href="/">Back to OBLIVION</a></main> : <Workspace />;
}
