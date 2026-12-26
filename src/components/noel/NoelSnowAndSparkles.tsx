'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Snowfall from 'react-snowfall';

export type SnowMode = 'normal' | 'blizzard' | 'off';

interface NoelSnowAndSparklesProps {
  snowMode: SnowMode;
}

// High-contrast 6-point glacier snowflake (visible on both light and dark surfaces)
const CRISP_SNOW_1 = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
  <g stroke="#2563eb" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.55">
    <path d="M18 3v30M3 18h30M7.4 7.4l21.2 21.2M28.6 7.4L7.4 28.6"/>
    <path d="M13.5 6.5L18 11l4.5-4.5M13.5 29.5L18 25l4.5 4.5M6.5 13.5L11 18l-4.5 4.5M29.5 13.5L25 18l4.5 4.5"/>
  </g>
  <g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none">
    <path d="M18 3v30M3 18h30M7.4 7.4l21.2 21.2M28.6 7.4L7.4 28.6"/>
    <path d="M13.5 6.5L18 11l4.5-4.5M13.5 29.5L18 25l4.5 4.5M6.5 13.5L11 18l-4.5 4.5M29.5 13.5L25 18l4.5 4.5"/>
  </g>
  <circle cx="18" cy="18" r="2.2" fill="#e0f2fe" stroke="#2563eb" stroke-width="0.9"/>
</svg>
`);

// Detailed frosty blue snowflake crystal
const CRISP_SNOW_2 = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <g stroke="#1d4ed8" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.62">
    <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8L6.8 25.2"/>
  </g>
  <g stroke="#e0f2fe" stroke-width="1.3" stroke-linecap="round" fill="none">
    <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8L6.8 25.2"/>
  </g>
  <polygon points="16,11 20,16 16,21 12,16" fill="#93c5fd" opacity="0.85"/>
</svg>
`);

// Soft icy snow orb with clear blue rim
const SNOW_ORB = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
  <circle cx="10" cy="10" r="6.5" fill="#ffffff" stroke="#60a5fa" stroke-width="1.8" opacity="0.9"/>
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

const SPARKLE_COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#1d4ed8', '#e0f2fe'];

export default function NoelSnowAndSparkles({ snowMode }: NoelSnowAndSparklesProps) {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const snowflakeImages = useMemo(() => {
    if (!mounted) return undefined;
    const img1 = new Image();
    img1.src = `data:image/svg+xml;utf8,${CRISP_SNOW_1}`;
    const img2 = new Image();
    img2.src = `data:image/svg+xml;utf8,${CRISP_SNOW_2}`;
    const orb = new Image();
    orb.src = `data:image/svg+xml;utf8,${SNOW_ORB}`;
    return [img1, img2, orb, img1];
  }, [mounted]);

  // Crisp icy-blue cursor sparkle trail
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
          vx: (Math.random() - 0.5) * 1.1,
          vy: Math.random() * 0.9 + 0.3,
          size: Math.random() * 3.8 + 2.4,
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
          snowflakeCount={snowMode === 'blizzard' ? 220 : 125}
          images={snowflakeImages}
          radius={snowMode === 'blizzard' ? [12, 26] : [11, 24]}
          speed={snowMode === 'blizzard' ? [1.5, 3.6] : [0.75, 2.1]}
          wind={snowMode === 'blizzard' ? [1.2, 3.4] : [-0.4, 1.4]}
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
