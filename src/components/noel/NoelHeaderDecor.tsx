'use client';

import { motion } from 'framer-motion';

const LIGHTS = Array.from({ length: 28 }, (_, i) => {
  const colors = ['#ff4d5a', '#fbbf24', '#34d399', '#fff7cc'];
  const x = (i + 0.5) * (100 / 28);
  const sag = Math.sin((i / 3.5) * Math.PI) * 8 + 8;
  return {
    id: i,
    left: `${x.toFixed(2)}%`,
    top: `${sag.toFixed(1)}px`,
    color: colors[i % colors.length],
    delay: i * 0.14,
  };
});

const BAUBLES = [
  { left: '8%', color: 'radial-gradient(circle at 32% 30%, #ff8fa3, #d90429 60%, #7a0216)', size: 20, len: 20 },
  { left: '22%', color: 'radial-gradient(circle at 32% 30%, #fef08a, #eab308 60%, #a16207)', size: 17, len: 28 },
  { left: '38%', color: 'radial-gradient(circle at 32% 30%, #6ee7b7, #10b981 60%, #065f46)', size: 18, len: 18 },
  { left: '62%', color: 'radial-gradient(circle at 32% 30%, #ff8fa3, #d90429 60%, #7a0216)', size: 20, len: 22 },
  { left: '78%', color: 'radial-gradient(circle at 32% 30%, #fef08a, #eab308 60%, #a16207)', size: 17, len: 26 },
  { left: '92%', color: 'radial-gradient(circle at 32% 30%, #93c5fd, #3b82f6 60%, #1e3a8a)', size: 18, len: 18 },
];

export default function NoelHeaderDecor() {
  return (
    <div className="vh-noel-garland-wrap" aria-hidden="true">
      {/* Delicate Glowing Fairy Light Bulbs */}
      <div style={{ position: 'relative', width: '100%', height: '32px' }}>
        {LIGHTS.map((b) => (
          <motion.span
            key={b.id}
            animate={{
              opacity: [0.35, 1, 0.35],
              scale: [0.85, 1.25, 0.85],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: b.delay,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              left: b.left,
              top: b.top,
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: b.color,
              boxShadow: `0 0 10px 2px ${b.color}`,
              pointerEvents: 'none',
            }}
          />
        ))}
      </div>

      {/* Spring-Physics Hanging Metallic Baubles */}
      {BAUBLES.map((b, idx) => (
        <motion.div
          key={idx}
          style={{
            position: 'absolute',
            left: b.left,
            top: 0,
            transformOrigin: 'top center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'auto',
            cursor: 'pointer',
          }}
          animate={{ rotate: [-4, 4, -4] }}
          transition={{
            duration: 3.4 + idx * 0.35,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{
            rotate: [0, -18, 16, -10, 6, 0],
            scale: 1.18,
            transition: { duration: 0.9 },
          }}
        >
          <span
            style={{
              width: '1.5px',
              height: `${b.len}px`,
              background: 'linear-gradient(180deg, rgba(251,191,36,0.9), rgba(251,191,36,0.4))',
            }}
          />
          <span
            style={{
              width: '6px',
              height: '4px',
              borderRadius: '2px 2px 0 0',
              background: '#fbbf24',
            }}
          />
          <span
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              borderRadius: '50%',
              background: b.color,
              boxShadow: '0 4px 12px rgba(0,0,0,0.25), inset 0 2px 4px rgba(255,255,255,0.45)',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
