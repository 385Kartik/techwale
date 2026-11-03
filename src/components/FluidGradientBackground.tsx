import React, { useEffect, useRef } from "react";

export const FluidGradientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const resize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = (rect.width || window.innerWidth) + 160;
      height = canvas.height = (rect.height || 750) + 80;
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;

    const render = () => {
      time += 0.005; // Smooth, lively liquid drift

      if (width === 0 || height === 0) {
        resize();
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Base luminous sunset wash (pure white at top, glowing amber-orange at bottom)
      const baseGradient = ctx.createLinearGradient(0, 0, 0, height);
      baseGradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      baseGradient.addColorStop(0.18, "rgba(255, 255, 255, 0.92)");
      baseGradient.addColorStop(0.48, "rgba(255, 247, 237, 0.8)");
      baseGradient.addColorStop(0.75, "rgba(254, 215, 170, 0.85)");
      baseGradient.addColorStop(1, "rgba(251, 146, 60, 0.95)");
      ctx.fillStyle = baseGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Blob 1: Vibrant Sunset Orange (#ea580c / #f97316) on Left/Bottom
      const x1 = width * 0.16 + Math.sin(time * 0.75) * (width * 0.15);
      const y1 = height * 0.72 + Math.cos(time * 0.55) * (height * 0.18);
      const r1 = Math.max(width, height) * 0.55;
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      g1.addColorStop(0, "rgba(234, 88, 12, 0.82)"); // Deep vibrant orange
      g1.addColorStop(0.4, "rgba(249, 115, 22, 0.65)");
      g1.addColorStop(0.75, "rgba(253, 186, 116, 0.25)");
      g1.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // 3. Blob 2: Rich Sunlit Golden Amber (#f59e0b / #fbbf24) on Right/Bottom (reaching full right edge)
      const x2 = width * 0.88 + Math.cos(time * 0.7) * (width * 0.12);
      const y2 = height * 0.68 + Math.sin(time * 0.75) * (height * 0.2);
      const r2 = Math.max(width, height) * 0.62;
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      g2.addColorStop(0, "rgba(245, 158, 11, 0.85)"); // Rich luminous amber
      g2.addColorStop(0.45, "rgba(251, 146, 60, 0.7)");
      g2.addColorStop(0.8, "rgba(254, 240, 138, 0.35)");
      g2.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 4. Blob 3: Luminous Sunbeam Shine in Center/Bottom (Creates the magical glow & shine!)
      const x3 = width * 0.5 + Math.sin(time * 0.95) * (width * 0.18);
      const y3 = height * 0.82 + Math.cos(time * 0.85) * (height * 0.15);
      const r3 = Math.max(width, height) * 0.52;
      const g3 = ctx.createRadialGradient(x3, y3, 0, x3, y3, r3);
      g3.addColorStop(0, "rgba(255, 250, 230, 0.9)"); // Radiant bright core giving shiny luster
      g3.addColorStop(0.25, "rgba(251, 191, 36, 0.78)"); // Golden sunlight
      g3.addColorStop(0.55, "rgba(249, 115, 22, 0.6)");
      g3.addColorStop(0.85, "rgba(234, 88, 12, 0.2)");
      g3.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);

      // 5. Blob 4: Warm Tangerine Coral along lower-left flank
      const x4 = width * 0.04 + Math.cos(time * 0.5) * (width * 0.1);
      const y4 = height * 0.58 + Math.sin(time * 0.6) * (height * 0.18);
      const r4 = Math.max(width, height) * 0.48;
      const g4 = ctx.createRadialGradient(x4, y4, 0, x4, y4, r4);
      g4.addColorStop(0, "rgba(255, 107, 0, 0.75)");
      g4.addColorStop(0.55, "rgba(254, 215, 170, 0.35)");
      g4.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g4;
      ctx.fillRect(0, 0, width, height);

      // 6. Blob 5: Warm Terracotta Flame along right flank (eliminates white sidebar / right-side gap)
      const x5 = width * 0.96 + Math.sin(time * 0.55) * (width * 0.08);
      const y5 = height * 0.58 + Math.cos(time * 0.55) * (height * 0.18);
      const r5 = Math.max(width, height) * 0.52;
      const g5 = ctx.createRadialGradient(x5, y5, 0, x5, y5, r5);
      g5.addColorStop(0, "rgba(234, 88, 12, 0.78)");
      g5.addColorStop(0.55, "rgba(251, 146, 60, 0.45)");
      g5.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g5;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      {/* Dynamic Animated Canvas (Oversized to eliminate any white blur edge vignetting along the screen flanks) */}
      <canvas
        ref={canvasRef}
        className="absolute -top-10 -left-20 w-[calc(100%+160px)] h-[calc(100%+80px)] block filter blur-[40px] sm:blur-[55px] opacity-95 transition-opacity duration-500"
      />

      {/* Layer 2: Radiant Floating Blobs providing dimensional depth, warmth & edge-to-edge richness */}
      <div className="absolute -bottom-20 -left-12 w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-300 opacity-75 blur-[75px] animate-fluid-1" />
      <div className="absolute -bottom-24 -right-8 w-[620px] h-[620px] rounded-full bg-gradient-to-bl from-amber-400 via-orange-500 to-rose-500 opacity-75 blur-[75px] animate-fluid-2" />
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-t from-orange-600 via-amber-400 to-transparent opacity-80 blur-[70px] animate-fluid-3" />

      {/* Radiant Sunlit Glint in Center-Bottom (Gives that glossy, glowing silk shine) */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[520px] h-[250px] rounded-full bg-gradient-to-t from-amber-200/95 via-orange-300/70 to-transparent opacity-70 blur-[55px] pointer-events-none" />

      {/* Top Fade Mask: Smoothly eases into white at the very top for Navbar clarity, without creating an empty white desert */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.65) 14%, rgba(255, 255, 255, 0.15) 30%, rgba(255, 255, 255, 0) 48%)",
        }}
      />
    </div>
  );
};
