'use client';

import { motion } from 'framer-motion';

const LANTERNS = [
  { left: '6%', delay: 0, scale: 1 },
  { left: '15%', delay: 0.6, scale: 0.82 },
  { left: '85%', delay: 0.3, scale: 0.82 },
  { left: '94%', delay: 0.9, scale: 1 },
];

const SPARKS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${((i * 41 + 9) % 94) + 3}%`,
  top: `${((i * 19 + 12) % 64) + 10}%`,
  size: i % 3 === 0 ? 3.5 : 2.2,
  delay: (i * 0.22) % 2.4,
  color: i % 2 === 0 ? '#fde047' : '#fda4af',
}));

export default function TetFooterScene() {
  return (
    <div className="vh-tet-footer-scene" aria-hidden="true">
      {/* Warm Spring Crimson-Gold Glow */}
      <motion.div
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 20% 40%, rgba(250, 204, 21, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 80% 35%, rgba(220, 38, 38, 0.24) 0%, transparent 52%)',
          pointerEvents: 'none',
        }}
      />

      {/* Twinkling Golden Fireworks Dust */}
      {SPARKS.map((s) => (
        <motion.span
          key={s.id}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.75, 1.35, 0.75] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '50%',
            background: s.color,
            boxShadow: `0 0 8px ${s.color}`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      ))}

      {/* Swaying Traditional Vietnamese Red Lanterns */}
      {LANTERNS.map((l, idx) => (
        <motion.div
          key={idx}
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3.8 + idx * 0.3, repeat: Infinity, delay: l.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 0,
            left: l.left,
            transformOrigin: 'top center',
            zIndex: 2,
          }}
        >
          <svg
            width={34 * l.scale}
            height={68 * l.scale}
            viewBox="0 0 36 72"
            fill="none"
            style={{ filter: 'drop-shadow(0 6px 14px rgba(220, 38, 38, 0.45))' }}
          >
            <line x1="18" y1="0" x2="18" y2="12" stroke="#facc15" strokeWidth="1.6" />
            <rect x="12" y="11" width="12" height="4" rx="1.5" fill="#facc15" />
            <ellipse cx="18" cy="30" rx="13" ry="16" fill="#dc2626" stroke="#facc15" strokeWidth="1.2" />
            <ellipse cx="18" cy="30" rx="6.5" ry="16" fill="none" stroke="rgba(250,204,21,0.55)" strokeWidth="1" />
            <rect x="12" y="45" width="12" height="4" rx="1.5" fill="#facc15" />
            <line x1="15" y1="49" x2="14" y2="66" stroke="#facc15" strokeWidth="1.4" />
            <line x1="18" y1="49" x2="18" y2="69" stroke="#facc15" strokeWidth="1.6" />
            <line x1="21" y1="49" x2="22" y2="66" stroke="#facc15" strokeWidth="1.4" />
          </svg>
        </motion.div>
      ))}

      {/* Subtle Wave into Navy Footer */}
      <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="vh-noel-village-svg">
        <path d="M0,64 Q360,26 720,58 T1440,42 L1440,96 L0,96 Z" fill="rgba(250, 204, 21, 0.1)" />
        <path d="M0,76 Q480,48 960,76 T1440,62 L1440,96 L0,96 Z" fill="#0c1b30" />
      </svg>
    </div>
  );
}
