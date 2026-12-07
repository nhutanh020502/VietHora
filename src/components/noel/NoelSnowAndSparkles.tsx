'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Snowfall from 'react-snowfall';

export type SnowMode = 'normal' | 'blizzard' | 'off';

interface NoelSnowAndSparklesProps {
  snowMode: SnowMode;
}

const CRYSTAL_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <g stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" fill="none">
    <path d="M16 2v28M2 16h28M6.1 6.1l19.8 19.8M25.9 6.1L6.1 25.9"/>
    <path d="M12.5 5.5L16 9l3.5-3.5M12.5 26.5L16 23l3.5 3.5M5.5 12.5L9 16l-3.5 3.5M26.5 12.5L23 16l3.5 3.5"/>
  </g>
</svg>
`);

const ICY_CRYSTAL_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <g stroke="#7cc0f5" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.85">
    <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8L6.8 25.2"/>
  </g>
  <g stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" fill="none">
    <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8L6.8 25.2"/>
  </g>
</svg>
`);

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const SPARKLE_COLORS = ['#fbbf24', '#fde68a', '#f87171', '#60a5fa', '#34d399'];

export default function NoelSnowAndSparkles({ snowMode }: NoelSnowAndSparklesProps) {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const snowflakeImages = useMemo(() => {
    if (!mounted) return undefined;
    const img1 = new Image();
    img1.src = `data:image/svg+xml;utf8,${CRYSTAL_SVG}`;
    const img2 = new Image();
    img2.src = `data:image/svg+xml;utf8,${ICY_CRYSTAL_SVG}`;
    return [img1, img2];
  }, [mounted]);

  // Smooth golden/festive cursor magic trail
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const sparkles: Sparkle[] = [];
    let lastX = -999;
    let lastY = -999;

    const handleMouseMove = (e: MouseEvent) => {
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist > 10 && sparkles.length < 120) {
        lastX = e.clientX;
        lastY = e.clientY;
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.2,
          vy: Math.random() * 1.0 + 0.35,
          size: Math.random() * 3.8 + 2.2,
          life: 0,
          maxLife: 32,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        });
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const drawStar = (cx: number, cy: number, outerR: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const innerR = outerR * 0.38;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const sx = cx + Math.cos(a) * r;
        const sy = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        const alpha = Math.sin((s.life / s.maxLife) * Math.PI);
        drawStar(s.x, s.y, s.size, s.color, alpha);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      {snowMode !== 'off' && (
        <Snowfall
          snowflakeCount={snowMode === 'blizzard' ? 240 : 100}
          images={snowflakeImages}
          radius={snowMode === 'blizzard' ? [8, 22] : [7, 18]}
          speed={snowMode === 'blizzard' ? [1.6, 4.0] : [0.7, 2.2]}
          wind={snowMode === 'blizzard' ? [1.5, 4.2] : [-0.5, 1.6]}
          rotationSpeed={[-1.2, 1.2]}
          style={{
            position: 'fixed',
            width: '100vw',
            height: '100vh',
            zIndex: 900,
            pointerEvents: 'none',
          }}
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 905,
        }}
      />
    </>
  );
}
