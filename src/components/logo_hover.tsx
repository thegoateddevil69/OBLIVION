"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function LogoHover() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 80,
    damping: 22,
    mass: 1,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 80,
    damping: 22,
    mass: 1,
  });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      mouseX.set((e.clientX - centerX) * 0.05);
      mouseY.set((e.clientY - centerY) * 0.05);
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Soft reflection */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(255,255,255,.10), rgba(255,255,255,0) 60%)",
            filter: "blur(50px)",
            mixBlendMode: "screen",
          }}
        />
      </motion.div>

      {/* Tiny moving energy highlight */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,.14), rgba(190,110,255,.06), transparent 75%)",
            filter: "blur(18px)",
          }}
        />
      </motion.div>
    </>
  );
}