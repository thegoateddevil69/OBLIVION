"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import LogoParticles from "@/components/logo_particles";

interface LogoProps {
  onComplete?: () => void;
}

export default function Logo({ onComplete }: LogoProps) {
  const [solidify, setSolidify] = useState(false);
  const [coreActive, setCoreActive] = useState(false);
  const [surgeActive, setSurgeActive] = useState(false);
  const [flashActive, setFlashActive] = useState(false);
  const [revealActive, setRevealActive] = useState(false);
  const [exitActive, setExitActive] = useState(false);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setSolidify(true), 3250),
      window.setTimeout(() => setCoreActive(true), 4500),
      window.setTimeout(() => setSurgeActive(true), 5000),
      window.setTimeout(() => setFlashActive(true), 6000),
      window.setTimeout(() => setRevealActive(true), 8100),
      window.setTimeout(() => setExitActive(true), 11500),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, []);

  const logoGlow =
    "drop-shadow(0 0 10px rgba(185,120,255,.45)) drop-shadow(0 0 28px rgba(170,90,255,.35))";

  return (
    <main className="fixed inset-0 flex items-center justify-center overflow-hidden bg-black">

      {/* PRIMARY AMBIENT LIGHT */}

      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          scale: [1, 1.045, 1],
          opacity: [0.32, 0.52, 0.32],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "radial-gradient(circle, rgba(190,110,255,.95) 0%, rgba(150,80,255,.45) 42%, transparent 100%)",
          filter: "blur(90px)",
        }}
      />

      {/* SECONDARY AMBIENT LIGHT */}

      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "radial-gradient(circle, rgba(145,70,255,.65) 0%, rgba(100,40,220,.22) 38%, transparent 72%)",
          filter: "blur(150px)",
        }}
      />

      {/* PARTICLES — FULL VIEWPORT */}

      <LogoParticles />

      {/* INITIAL LOGO */}

      <motion.div
        className="absolute left-1/2 top-1/2 z-20 h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2"
        animate={{
          opacity: revealActive ? 0 : 1,
        }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
      >
        <motion.img
          src="/Logo/logo.png"
          alt="OBLIVION logo"
          draggable={false}
          initial={{ opacity: -100 }}
          animate={{
            opacity: solidify ? 1 : 0,
          }}
          transition={{
            duration: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 h-full w-full select-none object-contain"
          style={{
            filter: logoGlow,
          }}
        />
      </motion.div>

      {/* CORE IGNITION */}

      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={
          coreActive
            ? { opacity: 1, scale: 1.8 }
            : { opacity: 0, scale: 0.5 }
        }
        transition={{
          duration: 0.5,
          ease: [0.7, 0, 0.3, 1],
        }}
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(220,170,255,.9) 20%, rgba(155,70,255,.5) 48%, transparent 75%)",
          filter: "blur(28px)",
        }}
      />

      {/* ENERGY SURGE */}

      <motion.div
        className="pointer-events-none absolute inset-0 z-40"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={
          surgeActive
            ? { opacity: 1, scale: 1.5 }
            : { opacity: 0, scale: 0.85 }
        }
        transition={{
          duration: 1,
          ease: [0.7, 0, 0.3, 1],
        }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,235,255,1) 0%, rgba(220,170,255,.85) 18%, rgba(155,70,255,.45) 42%, transparent 75%)",
          filter: "blur(20px)",
        }}
      />

      {/* MOUSE-REACTIVE LIGHT */}

      <MouseLight />

      {/* FINAL WHITE FLASH */}

      <motion.div
        className="pointer-events-none absolute inset-0 z-50 bg-[#fcf9ff]"
        initial={{ opacity: 0 }}
        animate={
          flashActive
            ? { opacity: [0, 0.35, 1, 1, 0] }
            : { opacity: 0 }
        }
        transition={{
          duration: 3,
          times: [0, 0.25, 0.5, 0.7, 1],
          ease: "linear",
        }}
      />

      {/* OBLIVION WORDMARK */}

      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[45] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
        initial={{ opacity: 0, x: 0 }}
        animate={{
          opacity: revealActive ? 1 : 0,
          x: exitActive ? "100vw" : 0,
        }}
        transition={{
          opacity: {
            duration: 1.2,
            ease: "easeOut",
          },
          x: {
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        onAnimationComplete={() => {
          if (exitActive) {
            onComplete?.();
          }
        }}
      >

        {/* WORDMARK ROW */}

        <div className="flex items-center justify-center gap-0 whitespace-nowrap">

          {/* FIRST O — ORIGINAL LOGO */}

          <img
            src="/Logo/logo.png"
            alt="O"
            draggable={false}
            className="h-[423px] w-[423px] shrink-0 object-contain"
            style={{ filter: logoGlow }}
          />

          {/* BLIVI */}

          <span
            className="select-none font-semibold text-white"
            style={{
              fontSize: "300px",
              lineHeight: 1,
              letterSpacing: "-0.0675em",
              fontFamily: "Arial, Helvetica, sans-serif",
            }}
          >
            BLIVIO
          </span>

          
          {/* N */}

          <span
            className="select-none font-semibold text-white"
            style={{
              fontSize: "300px",
              lineHeight: 1,
              letterSpacing: "-0.0675em",
              fontFamily: "Arial, Helvetica, sans-serif",
            }}
          >
            N
          </span>

        </div>

        {/* TAGLINE */}


        <motion.p
        initial={{ opacity: 0, y: 11 }}
        animate={{
          opacity: revealActive ? 0.9 : 0,
          y: revealActive ? 0 : 11,
        }}
        transition={{
        duration: 1,
        delay: 0.3,
        ease: "easeOut",
        }}
        className="mt-[-25px] select-none text-center font-bold tracking-[0.3em] text-purple-100"
        style={{ fontSize: "40px" }}
        >
          One Interface. Infinite Possibilities.
        </motion.p>

      </motion.div>

    </main>
  );
}

function MouseLight() {
  const [position, setPosition] = useState({
    x: 50,
    y: 50,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background: `radial-gradient(
          420px circle at ${position.x}% ${position.y}%,
          rgba(220,170,255,.08),
          rgba(180,100,255,.025) 35%,
          transparent 80%
        )`,
        transition: "background 180ms ease-out",
      }}
    />
  );
}   
