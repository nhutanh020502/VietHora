'use client';

import { useEffect, useRef } from 'react';

export type SnowMode = 'normal' | 'blizzard' | 'off';

interface NoelEffectsCanvasProps {
  snowMode: SnowMode;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  isCrystal: boolean;
}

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

interface Bokeh {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
}

const SPARKLE_COLORS = ['#f59e0b', '#ffd700', '#ef4444', '#0ea5e9', '#10b981'];
const BOKEH_COLORS = ['rgba(245, 158, 11, ', 'rgba(220, 38, 38, ', 'rgba(56, 189, 248, '];

export default function NoelEffectsCanvas({ snowMode }: NoelEffectsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snowModeRef = useRef<SnowMode>(snowMode);

  useEffect(() => {
    snowModeRef.current = snowMode;
  }, [snowMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth || 1280);
    let height = (canvas.height = window.innerHeight || 720);

    const bucketSize = 6;
    let buckets = new Float32Array(Math.ceil(width / bucketSize) + 2);

    const resetBuckets = () => {
      buckets = new Float32Array(Math.ceil(width / bucketSize) + 2);
    };

    const mouse = { x: -9999, y: -9999, lastX: -9999, lastY: -9999, active: false };

    const flakes: Flake[] = [];
    const sparkles: Sparkle[] = [];
    const bokehs: Bokeh[] = [];

    const createFlake = (randomY = false): Flake => {
      const isCrystal = Math.random() < 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -Math.random() * 100 - 10,
        r: isCrystal ? Math.random() * 6.5 + 6.5 : Math.random() * 3.0 + 2.2,
        vy: isCrystal ? Math.random() * 1.5 + 1.0 : Math.random() * 1.9 + 1.0,
        vx: (Math.random() - 0.5) * 0.85,
        alpha: isCrystal ? Math.random() * 0.25 + 0.72 : Math.random() * 0.3 + 0.65,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.035,
        isCrystal,
      };
    };

    for (let i = 0; i < 140; i++) {
      flakes.push(createFlake(true));
    }

    for (let i = 0; i < 18; i++) {
      bokehs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 24 + 14,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -Math.random() * 0.35 - 0.1,
        alpha: Math.random() * 0.11 + 0.04,
        color: BOKEH_COLORS[i % BOKEH_COLORS.length],
      });
    }

    const spawnBurst = (bx: number, by: number, count = 55) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = Math.random() * 6.5 + 2.2;
        sparkles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.0,
          size: Math.random() * 5.5 + 3,
          life: 0,
          maxLife: 55 + Math.random() * 28,
          color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
        });
      }
    };

    const handleBurstEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      spawnBurst(detail?.x ?? 90, detail?.y ?? height - 90, 58);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const dist = Math.hypot(mouse.x - mouse.lastX, mouse.y - mouse.lastY);
      if (dist > 10 && sparkles.length < 180) {
        mouse.lastX = mouse.x;
        mouse.lastY = mouse.y;
        sparkles.push({
          x: mouse.x + (Math.random() - 0.5) * 12,
          y: mouse.y + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 1.5,
          vy: Math.random() * 1.2 + 0.4,
          size: Math.random() * 4.0 + 2.5,
          life: 0,
          maxLife: 32 + Math.random() * 14,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        });
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth || 1280;
      height = canvas.height = window.innerHeight || 720;
      resetBuckets();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);
    window.addEventListener('vh-noel-burst', handleBurstEvent);

    const drawCrystal = (cx: number, cy: number, r: number, rot: number, alpha: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      // Icy blue outer stroke + bright white inner crystal so it pops on BOTH light and dark backgrounds
      for (let pass = 0; pass < 2; pass++) {
        ctx.strokeStyle = pass === 0 ? 'rgba(59, 130, 246, 0.55)' : '#ffffff';
        ctx.lineWidth = pass === 0 ? 2.8 : 1.35;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(-r * 0.28, -r * 0.8);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(r * 0.28, -r * 0.8);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawStar = (cx: number, cy: number, outerR: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const innerR = outerR * 0.4;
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
    let frame = 0;

    const tick = () => {
      frame += 1;
      if (canvas.width === 0 || canvas.height === 0) {
        width = canvas.width = window.innerWidth || 1280;
        height = canvas.height = window.innerHeight || 720;
      }
      ctx.clearRect(0, 0, width, height);

      const mode = snowModeRef.current;
      const targetFlakes = mode === 'off' ? 0 : mode === 'blizzard' ? 280 : 140;

      while (flakes.length < targetFlakes) {
        flakes.push(createFlake(false));
      }
      if (flakes.length > targetFlakes) {
        flakes.length = targetFlakes;
      }

      if (frame % 14 === 0 && sparkles.length < 180) {
        sparkles.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.75,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.4 + Math.random() * 0.5,
          size: Math.random() * 3.5 + 2.5,
          life: 0,
          maxLife: 45,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        });
      }

      // 1. Warm Golden & Holiday Bokeh
      for (let i = 0; i < bokehs.length; i++) {
        const b = bokehs[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.y < -30) b.y = height + 30;
        if (b.x < -30) b.x = width + 30;
        if (b.x > width + 30) b.x = -30;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, `${b.color}${b.alpha})`);
        grad.addColorStop(1, `${b.color}0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Interactive Snowflakes (High-Contrast Orbs + Rotating 6-Point Crystals)
      const speedMult = mode === 'blizzard' ? 1.9 : 1;
      const windPush = mode === 'blizzard' ? 1.4 : 0.25;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.03;
        f.rot += f.rotSpeed;
        f.y += f.vy * speedMult;
        f.x += f.vx + windPush + Math.sin(f.phase) * 0.65;

        if (mouse.active) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 135;
          if (dist > 0 && dist < repelRadius) {
            const force = (repelRadius - dist) / repelRadius;
            f.x += (dx / dist) * force * 4.5;
            f.y += (dy / dist) * force * 2.5;
          }
        }

        const col = Math.floor(f.x / bucketSize);
        if (col >= 0 && col < buckets.length) {
          const floorY = height - buckets[col];
          if (f.y >= floorY) {
            buckets[col] = Math.min(28, buckets[col] + (mode === 'blizzard' ? 0.5 : 0.25));
            if (col > 0) buckets[col - 1] = Math.min(28, buckets[col - 1] + 0.14);
            if (col + 1 < buckets.length) buckets[col + 1] = Math.min(28, buckets[col + 1] + 0.14);
            Object.assign(f, createFlake(false));
            continue;
          }
        }

        if (f.x > width + 15) f.x = -8;
        if (f.x < -15) f.x = width + 8;
        if (f.y > height + 15) {
          Object.assign(f, createFlake(false));
        }

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.rot, f.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(96, 165, 250, ${f.alpha * 0.6})`;
          ctx.stroke();
        }
      }

      // 3. Smooth Rolling Accumulated Snowbank at bottom edge
      if (mode !== 'off') {
        ctx.save();
        const snowGrad = ctx.createLinearGradient(0, height - 30, 0, height);
        snowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
        snowGrad.addColorStop(1, 'rgba(219, 234, 254, 0.94)');
        ctx.fillStyle = snowGrad;
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i < buckets.length - 1; i++) {
          const x1 = i * bucketSize;
          const y1 = height - buckets[i];
          const x2 = (i + 1) * bucketSize;
          const y2 = height - buckets[i + 1];
          ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2);
          if (buckets[i] > 0) {
            buckets[i] = Math.max(0, buckets[i] - 0.008);
          }
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 4. Magic Cursor Trail, Ambient Twinkles & Gift Burst Sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05;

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
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('vh-noel-burst', handleBurstEvent);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 900,
      }}
    />
  );
}
