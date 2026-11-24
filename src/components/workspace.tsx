"use client";

import { motion } from "framer-motion";

const navItems = [
  { label: "Workspace", icon: "⌂", active: true },
  { label: "Projects", icon: "◇" },
  { label: "Library", icon: "▣" },
  { label: "History", icon: "◷" },
];

const projects = [
  {
    name: "Untitled Project",
    type: "Workspace",
    updated: "Just now",
  },
  {
    name: "Oblivion Interface",
    type: "Design",
    updated: "Yesterday",
  },
  {
    name: "Neural Experiment",
    type: "Research",
    updated: "3 days ago",
  },
];

export default function Workspace() {
  return (
    <main className="relative flex h-screen w-screen overflow-hidden bg-[#050506] text-white">

      {/* ====================================================== */}
      {/* GLOBAL AMBIENCE                                         */}
      {/* ====================================================== */}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 58% 42%,
              rgba(105, 42, 190, 0.12),
              transparent 34%
            ),
            radial-gradient(
              circle at 15% 90%,
              rgba(75, 25, 140, 0.08),
              transparent 32%
            )
          `,
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage:
            "radial-gradient(circle at center, black, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black, transparent 72%)",
        }}
      />

      {/* ====================================================== */}
      {/* SIDEBAR                                                 */}
      {/* ====================================================== */}

      <aside className="relative z-20 flex h-full w-[250px] shrink-0 flex-col border-r border-white/[0.055] bg-[#08080a]/90 backdrop-blur-2xl">

        {/* BRAND */}
        <div className="flex h-[76px] items-center border-b border-white/[0.055] px-6">
          <div className="flex items-center gap-3.5">

            <div className="relative flex h-8 w-8 items-center justify-center">
              <img
                src="/Logo/logo.png"
                alt="OBLIVION"
                draggable={false}
                className="h-8 w-8 select-none object-contain"
                style={{
                  filter:
                    "drop-shadow(0 0 5px rgba(185,120,255,.35)) drop-shadow(0 0 12px rgba(170,90,255,.18))",
                }}
              />
            </div>

            <span className="text-[14px] font-medium tracking-[0.24em] text-white/90">
              OBLIVION
            </span>

          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="px-3 py-5">
          <p className="mb-3 px-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/20">
            Navigation
          </p>

          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavItem
                key={item.label}
                label={item.label}
                icon={item.icon}
                active={item.active}
              />
            ))}
          </div>
        </nav>

        {/* WORKSPACE */}
        <div className="px-3 pt-4">
          <p className="mb-3 px-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/20">
            Workspace
          </p>

          <button className="group flex w-full items-center gap-3 rounded-xl border border-white/[0.045] bg-white/[0.018] px-3 py-3 text-left transition-all duration-300 hover:border-purple-400/[0.12] hover:bg-white/[0.035]">

            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-purple-400/[0.12] bg-purple-500/[0.06] text-[11px] text-purple-200/60">
              +
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs text-white/65">
                Personal
              </p>

              <p className="mt-0.5 text-[10px] text-white/20">
                Default workspace
              </p>
            </div>

          </button>
        </div>

        {/* BOTTOM */}
        <div className="mt-auto border-t border-white/[0.055] p-4">

          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs text-white/35 transition hover:bg-white/[0.035] hover:text-white/70">
            <span className="text-sm">⚙</span>
            Settings
          </button>

          <div className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2">

            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.035] text-[10px] text-white/45">
              A
            </div>

            <div>
              <p className="text-[11px] text-white/55">
                User
              </p>

              <p className="text-[9px] text-white/20">
                Local account
              </p>
            </div>

          </div>
        </div>
      </aside>

      {/* ====================================================== */}
      {/* MAIN                                                     */}
      {/* ====================================================== */}

      <section className="relative z-10 flex min-w-0 flex-1 flex-col">

        {/* TOP BAR */}
        <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.055] px-9">

          <div>
            <div className="flex items-center gap-2">

              <h1 className="text-[15px] font-medium text-white/85">
                Workspace
              </h1>

              <span className="rounded-md border border-white/[0.06] bg-white/[0.025] px-1.5 py-0.5 text-[8px] uppercase tracking-wider text-white/20">
                Local
              </span>

            </div>

            <p className="mt-1 text-[11px] text-white/25">
              Your environment is ready.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-4 py-2 text-[11px] text-white/45 transition duration-300 hover:border-white/[0.12] hover:bg-white/[0.045] hover:text-white/80">
              Search

              <span className="ml-3 rounded border border-white/[0.07] px-1.5 py-0.5 text-[8px] text-white/20">
                /
              </span>
            </button>

            <button className="rounded-lg border border-purple-300/[0.13] bg-purple-500/[0.07] px-4 py-2 text-[11px] text-purple-100/70 transition duration-300 hover:border-purple-300/[0.25] hover:bg-purple-500/[0.12]">
              + New Project
            </button>

          </div>
        </header>

        {/* ================================================== */}
        {/* CONTENT                                             */}
        {/* ================================================== */}

        <div className="relative flex-1 overflow-auto">

          {/* CENTER AMBIENCE */}

          <div
            className="pointer-events-none absolute left-[58%] top-[42%] h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(125,55,220,.075), transparent 68%)",
              filter: "blur(55px)",
            }}
          />

          <div className="relative mx-auto max-w-[1180px] px-10 py-10">

            {/* HERO */}

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                ease: "easeOut",
              }}
              className="mb-10"
            >

              <div className="flex items-end justify-between">

                <div>

                  <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-purple-300/40">
                    Command Center
                  </p>

                  <h2 className="text-3xl font-light tracking-[-0.02em] text-white/90">
                    Welcome back.
                  </h2>

                  <p className="mt-2 max-w-lg text-sm leading-6 text-white/30">
                    Everything you need is waiting here. Start something new
                    or continue where you left off.
                  </p>

                </div>

                <div className="hidden text-right sm:block">

                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/20">
                    System
                  </p>

                  <div className="mt-2 flex items-center justify-end gap-2">

                    <span className="h-1.5 w-1.5 rounded-full bg-purple-300 shadow-[0_0_10px_rgba(190,120,255,.8)]" />

                    <span className="text-[11px] text-white/40">
                      Operational
                    </span>

                  </div>
                </div>

              </div>
            </motion.div>

            {/* ================================================== */}
            {/* ACTUAL LOGO CENTER                                 */}
            {/* ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-10 flex flex-col items-center"
            >

              <motion.div
                whileHover={{
                  scale: 1.045,
                }}
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                }}
                className="relative flex h-[145px] w-[145px] items-center justify-center"
              >

                {/* Soft aura */}

                <div
                  className="pointer-events-none absolute inset-[-45px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(145,70,255,.16) 0%, rgba(100,40,220,.06) 38%, transparent 70%)",
                    filter: "blur(25px)",
                  }}
                />

                {/* Inner aura */}

                <div
                  className="pointer-events-none absolute inset-[-12px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(185,120,255,.10), transparent 68%)",
                    filter: "blur(12px)",
                  }}
                />

                {/* REAL LOGO */}

                <img
                  src="/Logo/logo.png"
                  alt="OBLIVION logo"
                  width={145}
                  height={145}
                  draggable={false}
                  className="relative z-10 h-[145px] w-[145px] select-none object-contain"
                  style={{
                    filter: `
                      drop-shadow(0 0 6px rgba(190,125,255,.42))
                      drop-shadow(0 0 18px rgba(170,90,255,.28))
                      drop-shadow(0 0 40px rgba(130,50,255,.16))
                    `,
                  }}
                />

              </motion.div>

              <h3 className="mt-5 text-xl font-light tracking-wide text-white/80">
                Welcome to OBLIVION
              </h3>

              <p className="mt-2 max-w-md text-center text-xs leading-5 text-white/25">
                Your workspace is ready. Create a project to begin.
              </p>

              <button className="mt-5 rounded-lg border border-purple-400/[0.18] bg-purple-500/[0.07] px-5 py-2.5 text-xs text-purple-100/70 transition-all duration-300 hover:border-purple-400/[0.32] hover:bg-purple-500/[0.12] hover:text-purple-100">
                Create your first project
              </button>

            </motion.div>

            {/* QUICK ACTIONS */}

            <motion.div
              initial={{
                opacity: 0,
                y: 14,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.65,
                delay: 0.18,
                ease: "easeOut",
              }}
              className="mb-10 grid grid-cols-1 gap-3 md:grid-cols-3"
            >

              <ActionCard
                title="New Project"
                description="Start with a clean environment."
                icon="+"
                primary
              />

              <ActionCard
                title="Open Project"
                description="Continue something you've built."
                icon="↗"
              />

              <ActionCard
                title="Explore Library"
                description="Browse your saved resources."
                icon="◇"
              />

            </motion.div>

            {/* RECENT */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.6,
                delay: 0.25,
              }}
              className="mb-4 flex items-center justify-between"
            >

              <div>

                <p className="text-[10px] uppercase tracking-[0.25em] text-white/20">
                  Recent
                </p>

                <h3 className="mt-1 text-sm font-medium text-white/65">
                  Your projects
                </h3>

              </div>

              <button className="text-[10px] text-white/25 transition hover:text-white/55">
                View all →
              </button>

            </motion.div>

            {/* PROJECTS */}

            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.65,
                delay: 0.3,
              }}
              className="overflow-hidden rounded-2xl border border-white/[0.055] bg-white/[0.012]"
            >

              {projects.map((project, index) => (
                <ProjectRow
                  key={project.name}
                  {...project}
                  index={index}
                />
              ))}

            </motion.div>

            {/* INFO */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.7,
                delay: 0.38,
              }}
              className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2"
            >

              <InfoPanel
                label="Environment"
                value="OBLIVION Local"
                detail="Ready for development"
              />

              <InfoPanel
                label="Version"
                value="Prototype 0.1"
                detail="Interface preview"
              />

            </motion.div>

          </div>
        </div>

        {/* STATUS BAR */}

        <footer className="flex h-[42px] shrink-0 items-center justify-between border-t border-white/[0.05] px-7 text-[10px] text-white/20">

          <span className="tracking-[0.18em]">
            OBLIVION
          </span>

          <div className="flex items-center gap-2">

            <span className="h-1.5 w-1.5 rounded-full bg-purple-300 shadow-[0_0_8px_rgba(180,110,255,.8)]" />

            <span>
              System ready
            </span>

          </div>
        </footer>

      </section>
    </main>
  );
}

/* ========================================================== */
/* NAV ITEM                                                   */
/* ========================================================== */

function NavItem({
  label,
  icon,
  active = false,
}: {
  label: string;
  icon: string;
  active?: boolean;
}) {
  return (
    <button
      className={[
        "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-all duration-300",
        active
          ? "bg-purple-500/[0.08] text-purple-100/80"
          : "text-white/30 hover:bg-white/[0.03] hover:text-white/65",
      ].join(" ")}
    >

      {active && (
        <motion.div
          layoutId="activeNav"
          className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-purple-300 shadow-[0_0_10px_rgba(190,120,255,.8)]"
        />
      )}

      <span
        className={[
          "flex h-7 w-7 items-center justify-center rounded-lg border text-[12px] transition-all duration-300",
          active
            ? "border-purple-300/[0.12] bg-purple-500/[0.08] text-purple-200/70"
            : "border-white/[0.04] bg-white/[0.015] text-white/25 group-hover:border-white/[0.08]",
        ].join(" ")}
      >
        {icon}
      </span>

      <span>
        {label}
      </span>

    </button>
  );
}

/* ========================================================== */
/* ACTION CARD                                                */
/* ========================================================== */

function ActionCard({
  title,
  description,
  icon,
  primary = false,
}: {
  title: string;
  description: string;
  icon: string;
  primary?: boolean;
}) {
  return (
    <button
      className={[
        "group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-400",
        primary
          ? "border-purple-300/[0.13] bg-purple-500/[0.055] hover:border-purple-300/[0.25] hover:bg-purple-500/[0.09]"
          : "border-white/[0.055] bg-white/[0.012] hover:border-white/[0.11] hover:bg-white/[0.025]",
      ].join(" ")}
    >

      <div
        className={[
          "mb-7 flex h-9 w-9 items-center justify-center rounded-xl border text-sm transition-all duration-300",
          primary
            ? "border-purple-300/[0.14] bg-purple-500/[0.08] text-purple-200/70 group-hover:shadow-[0_0_20px_rgba(150,70,255,.16)]"
            : "border-white/[0.06] bg-white/[0.025] text-white/35 group-hover:text-white/65",
        ].join(" ")}
      >
        {icon}
      </div>

      <h4 className="text-sm font-medium text-white/70">
        {title}
      </h4>

      <p className="mt-1.5 text-[11px] leading-5 text-white/25">
        {description}
      </p>

      <div className="absolute right-5 top-5 text-[10px] text-white/10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white/30">
        →
      </div>

    </button>
  );
}

/* ========================================================== */
/* PROJECT ROW                                                */
/* ========================================================== */

function ProjectRow({
  name,
  type,
  updated,
  index,
}: {
  name: string;
  type: string;
  updated: string;
  index: number;
}) {
  return (
    <button className="group flex w-full items-center gap-4 border-b border-white/[0.04] px-5 py-4 text-left transition-all duration-300 last:border-b-0 hover:bg-white/[0.025]">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.055] bg-white/[0.018] text-xs text-white/30 transition-all duration-300 group-hover:border-purple-300/[0.14] group-hover:bg-purple-500/[0.05] group-hover:text-purple-200/60">
        {index === 0 ? "✦" : "◇"}
      </div>

      <div className="min-w-0 flex-1">

        <p className="truncate text-xs font-medium text-white/60 transition group-hover:text-white/80">
          {name}
        </p>

        <p className="mt-1 text-[10px] text-white/20">
          {type}
        </p>

      </div>

      <span className="hidden text-[10px] text-white/20 sm:block">
        {updated}
      </span>

      <span className="ml-2 text-[11px] text-white/10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white/35">
        →
      </span>

    </button>
  );
}

/* ========================================================== */
/* INFO PANEL                                                 */
/* ========================================================== */

function InfoPanel({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.05] bg-white/[0.012] p-5">

      <p className="text-[9px] uppercase tracking-[0.22em] text-white/20">
        {label}
      </p>

      <div className="mt-3 flex items-center justify-between">

        <div>

          <p className="text-xs text-white/55">
            {value}
          </p>

          <p className="mt-1 text-[10px] text-white/20">
            {detail}
          </p>

        </div>

        <span className="h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_10px_rgba(190,120,255,.65)]" />

      </div>

    </div>
  );
}