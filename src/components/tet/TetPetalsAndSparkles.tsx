'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Snowfall from 'react-snowfall';

export type PetalMode = 'normal' | 'bloom' | 'off';

interface TetPetalsAndSparklesProps {
  petalMode: PetalMode;
}

// 5-petal Southern Vietnamese Hoa Mai (Golden Apricot Blossom)
const HOA_MAI_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
  <g transform="translate(18,18)">
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#facc15" stroke="#b45309" stroke-width="0.8"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fde047" stroke="#b45309" stroke-width="0.8" transform="rotate(72)"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#facc15" stroke="#b45309" stroke-width="0.8" transform="rotate(144)"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fde047" stroke="#b45309" stroke-width="0.8" transform="rotate(216)"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#facc15" stroke="#b45309" stroke-width="0.8" transform="rotate(288)"/>
    <circle cx="0" cy="0" r="3.6" fill="#dc2626"/>
    <circle cx="-1" cy="-1" r="1.1" fill="#fef08a"/>
  </g>
</svg>
`);

// 5-petal Northern Vietnamese Hoa Dao (Pink Peach Blossom)
const HOA_DAO_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
  <g transform="translate(18,18)">
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fda4af" stroke="#e11d48" stroke-width="0.7"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fb7185" stroke="#e11d48" stroke-width="0.7" transform="rotate(72)"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fda4af" stroke="#e11d48" stroke-width="0.7" transform="rotate(144)"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fb7185" stroke="#e11d48" stroke-width="0.7" transform="rotate(216)"/>
    <ellipse cx="0" cy="-9" rx="5.4" ry="7.4" fill="#fecdd3" stroke="#e11d48" stroke-width="0.7" transform="rotate(288)"/>
    <circle cx="0" cy="0" r="3.4" fill="#be123c"/>
    <circle cx="0" cy="0" r="1.4" fill="#fde047"/>
  </g>
</svg>
`);

// Vietnamese Lucky Red Envelope (Bao Lì Xì) with Gold Seal
const LI_XI_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 42">
  <rect x="3" y="3" width="26" height="36" rx="4" fill="#dc2626" stroke="#facc15" stroke-width="1.6"/>
  <path d="M3 12 Q16 20 29 12" fill="none" stroke="#facc15" stroke-width="1.4"/>
  <circle cx="16" cy="17" r="5" fill="#facc15"/>
  <rect x="14" y="15" width="4" height="4" fill="#dc2626"/>
</svg>
`);

// Golden Coin (Đồng Xu Vàng Tài Lộc)
const GOLD_COIN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28">
  <circle cx="14" cy="14" r="11" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
  <circle cx="14" cy="14" r="8" fill="none" stroke="#fef08a" stroke-width="1"/>
  <rect x="11" y="11" width="6" height="6" fill="#991b1b" stroke="#b45309" stroke-width="0.8"/>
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

const TET_SPARKLES = ['#facc15', '#f59e0b', '#ef4444', '#fb7185', '#fef08a'];

export default function TetPetalsAndSparkles({ petalMode }: TetPetalsAndSparklesProps) {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const petalImages = useMemo(() => {
    if (!mounted) return undefined;
    const mai = new Image();
    mai.src = `data:image/svg+xml;utf8,${HOA_MAI_SVG}`;
    const dao = new Image();
    dao.src = `data:image/svg+xml;utf8,${HOA_DAO_SVG}`;
    const lixi = new Image();
    lixi.src = `data:image/svg+xml;utf8,${LI_XI_SVG}`;
    const coin = new Image();
    coin.src = `data:image/svg+xml;utf8,${GOLD_COIN_SVG}`;
    return [mai, dao, mai, lixi, dao, coin];
  }, [mounted]);

  // Warm golden & crimson spring cursor sparkle trail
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
          vy: Math.random() * 0.9 + 0.3,
          size: Math.random() * 4.0 + 2.4,
          life: 0,
          maxLife: 32,
          color: TET_SPARKLES[Math.floor(Math.random() * TET_SPARKLES.length)],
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
        s.vy += 0.035;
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
      {petalMode !== 'off' && (
        <Snowfall
          snowflakeCount={petalMode === 'bloom' ? 120 : 58}
          images={petalImages}
          radius={petalMode === 'bloom' ? [14, 28] : [13, 25]}
          speed={petalMode === 'bloom' ? [1.2, 2.8] : [0.65, 1.75]}
          wind={petalMode === 'bloom' ? [0.8, 2.5] : [-0.4, 1.2]}
          rotationSpeed={[-1.3, 1.3]}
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
