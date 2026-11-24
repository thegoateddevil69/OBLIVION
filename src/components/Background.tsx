'use client';

import { motion } from 'framer-motion';

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">

      {/* Global Ambient */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(120,70,255,0.05),transparent_75%)]
        "
      />
      {/*       CORE SYSTEM         */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          pointer-events-none
        "
      >

        {/* Expanding Aura */}
        <motion.div
          animate={{
            scale: [1, 5.5],
            opacity: [0.18, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatDelay: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            left-1/2
            top-1/2
            h-32
            w-32
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-violet-500
            blur-[90px]
            origin-center
          "
        />

        {/* Permanent Aura */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.22, 0.28, 0.22],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            absolute
            left-1/2
            top-1/2
            h-36
            w-36
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-violet-500
            blur-[65px]
            origin-center
          "
        />

        {/* Inner Glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.45, 0.7, 0.45],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            absolute
            left-1/2
            top-1/2
            h-16
            w-16
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-violet-400
            blur-[28px]
            origin-center
          "
        />

        {/* Core */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.9, 1, 0.9],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            absolute
            left-1/2
            top-1/2
            h-4
            w-4
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-violet-200
            shadow-[0_0_22px_8px_rgba(180,120,255,0.95)]
            origin-center
          "
        />

      </div>

    </div>
  );
}