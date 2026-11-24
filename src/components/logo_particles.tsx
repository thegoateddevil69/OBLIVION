
"use client";

import { useEffect, useRef } from "react";

interface Particle {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  alpha: number;
  ambient: boolean;
  driftX: number;
  driftY: number;
  phase: number;
  speed: number;
}

const SIZE = 470;
const SAMPLE_STEP = 6;

export default function LogoParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !ctx) return;

    let animationFrame = 0;
    let cancelled = false;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 1);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const image = new Image();
    image.src = "/Logo/logo.png";

    image.onload = () => {
      if (cancelled) return;

      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = SIZE;
      sampleCanvas.height = SIZE;

      const sampleCtx = sampleCanvas.getContext("2d", {
        willReadFrequently: true,
      });

      if (!sampleCtx) return;

      sampleCtx.drawImage(image, 0, 0, SIZE, SIZE);

      const pixels = sampleCtx.getImageData(
        0,
        0,
        SIZE,
        SIZE
      ).data;

      const logoSize = Math.min(
        SIZE,
        width * 0.8,
        height * 0.8
      );

      const scale = logoSize / SIZE;

      const offsetX = (width - logoSize) / 2;
      const offsetY = (height - logoSize) / 2;

      const particles: Particle[] = [];

      for (let y = 0; y < SIZE; y += SAMPLE_STEP) {
        for (let x = 0; x < SIZE; x += SAMPLE_STEP) {
          const index = (y * SIZE + x) * 4;

          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const a = pixels[index + 3];

          if (a < 35) continue;

          const ambient = Math.random() < 0.5;

          particles.push({
            startX: Math.random() * width,
            startY: Math.random() * height,

            targetX: offsetX + x * scale,
            targetY: offsetY + y * scale,

            size: 1.5 + Math.random() * 1.1,

            color: `rgb(${r},${g},${b})`,
            alpha: a / 255,

            ambient,

            driftX: (Math.random() - 0.5) * 90,
            driftY: (Math.random() - 0.5) * 90,

            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 0.8,
          });
        }
      }

      const startTime = performance.now();

      const animate = (now: number) => {
        if (cancelled) return;

        const elapsed = (now - startTime) / 1000;

        ctx.clearRect(0, 0, width, height);

        const rawProgress = Math.min(elapsed / 3.3, 1);

        const progress =
          rawProgress * rawProgress * (3 - 2 * rawProgress);

        const formationFade = 1 - Math.min(
          Math.max((elapsed - 3.3) / 1.8, 0),
          1
        );

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          let x: number;
          let y: number;
          let opacity: number;

          if (p.ambient) {
            // Ambient particles remain spread across the screen.
            x =
              p.startX +
              Math.sin(elapsed * p.speed + p.phase) * 35 +
              p.driftX * Math.sin(elapsed * 0.25 + p.phase);

            y =
              p.startY +
              Math.cos(elapsed * p.speed + p.phase) * 35 +
              p.driftY * Math.sin(elapsed * 0.2 + p.phase);

            // Keep ambient particles visible throughout the intro.
            opacity =
              p.alpha *
              (0.45 + 0.35 * Math.sin(elapsed * 1.5 + p.phase));

            // Wrap particles around the screen.
            x = ((x % width) + width) % width;
            y = ((y % height) + height) % height;
          } else {
            // Formation particles converge into the logo.
            x =
              p.startX +
              (p.targetX - p.startX) * progress;

            y =
              p.startY +
              (p.targetY - p.startY) * progress;

            opacity = p.alpha * formationFade;
          }

          if (opacity <= 0) continue;

          ctx.globalAlpha = opacity;
          ctx.fillStyle = p.color;

          ctx.fillRect(x, y, p.size, p.size);
        }

        ctx.globalAlpha = 1;

        // Keep animating throughout the entire intro.
        animationFrame = requestAnimationFrame(animate);
      };

      animationFrame = requestAnimationFrame(animate);
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30 h-screen w-screen"
      aria-hidden="true"
    />
  );
}
