"use client";
import AccountGate from "../account/account-gate";
import styles from "./workspace.module.css";
import DemoWorkbench from "./demo-workbench";

export default function Dashboard() {

  return (<AccountGate>
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <a className="font-bold tracking-widest" href="/">OBLIVION</a>
          <button onClick={async () => { const { auth } = await import("@/lib/firebase"); await auth.signOut(); location.replace("/"); }} className="rounded-lg border border-purple-200/40 px-4 py-2">Sign out</button>
        </header>
        <div className={styles.hero}><div className={styles.ribbons} aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} style={{ transform: `rotate(${-25 + index * 2}deg) translateY(${index * 2}px)` }} />)}</div><h1>Your workspace.</h1>
        <p>Choose a mode and make the sample your own.</p></div>
        <DemoWorkbench />
      </div>
    </main></AccountGate>
  );
}


