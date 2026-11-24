"use client";

import { motion } from "framer-motion";

export default function LogoGlow() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

      {/* FAR AMBIENT HAZE */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.08, 0.13, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute
          h-[950px]
          w-[950px]
          rounded-full
          blur-[180px]"
        style={{
          background:
            "radial-gradient(circle, rgba(155,92,255,.55) 0%, rgba(120,60,255,.20) 35%, rgba(0,0,0,0) 75%)",
        }}
      />

      {/* MAIN AMBIENT GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.18, 0.28, 0.18],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute
          h-[620px]
          w-[620px]
          rounded-full
          blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(170,95,255,.95) 0%, rgba(145,70,255,.42) 42%, rgba(0,0,0,0) 72%)",
        }}
      />

      {/* MID GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          opacity: [0.28, 0.42, 0.28],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute
          h-[340px]
          w-[340px]
          rounded-full
          blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, rgba(194,120,255,.95) 0%, rgba(168,88,255,.45) 48%, rgba(0,0,0,0) 74%)",
        }}
      />

      {/* CORE BLOOM */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.75, 1, 0.75],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute
          h-[180px]
          w-[180px]
          rounded-full
          blur-[28px]"
        style={{
          background:
            "radial-gradient(circle, rgba(235,185,255,1) 0%, rgba(184,92,255,.9) 45%, rgba(120,60,255,.35) 70%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* MICRO CORE */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute
          h-[65px]
          w-[65px]
          rounded-full"
        style={{
          background:
            "radial-gradient(circle, #ffffff 0%, #efd3ff 18%, #c67aff 55%, rgba(170,95,255,.15) 100%)",
          boxShadow:
            "0 0 18px #f3dcff, 0 0 45px #b85eff, 0 0 90px rgba(170,95,255,.45)",
        }}
      />
    </div>
  );
}