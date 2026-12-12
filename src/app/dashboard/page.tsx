"use client";
import Image from "next/image";
import AccountGate from "../account/account-gate";
import styles from "./workspace.module.css";
import DemoWorkbench from "./demo-workbench";

export default function Dashboard() {

  return (<AccountGate>
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <a className={styles.wordmark} href="/"><Image src="/Logo/logo.png" width={42} height={42} sizes="42px" alt="" />OBLIVION</a>
          <button onClick={async () => { const { auth } = await import("@/lib/firebase"); await auth.signOut(); location.replace("/"); }} className="rounded-lg border border-purple-200/40 px-4 py-2">Sign out</button>
        </header>
        <DemoWorkbench />
      </div>
    </main></AccountGate>
  );
}





