'use client';

import { motion } from 'framer-motion';

const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 11) % 96) + 2}%`,
  top: `${((i * 23 + 7) % 62) + 8}%`,
  size: i % 3 === 0 ? 3 : 2,
  delay: (i * 0.25) % 2.5,
}));

export default function NoelFooterVillage() {
  return (
    <div className="vh-noel-village" aria-hidden="true">
      {/* Smooth Northern Lights (Aurora Borealis) */}
      <motion.div
        className="vh-noel-aurora"
        animate={{
          opacity: [0.65, 1, 0.65],
          x: ['-3%', '3%', '-3%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Twinkling Winter Starfield */}
      {STARS.map((s) => (
        <motion.span
          key={s.id}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '50%',
            background: '#fff8d6',
            boxShadow: '0 0 6px rgba(255, 248, 214, 0.8)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      ))}

      {/* Clean Minimal Snowy Ridge */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="vh-noel-village-svg">
        <path d="M0,58 Q360,18 720,52 T1440,38 L1440,90 L0,90 Z" fill="rgba(255, 255, 255, 0.12)" />
        <path d="M0,72 Q480,42 960,72 T1440,58 L1440,90 L0,90 Z" fill="#091d17" />
      </svg>
    </div>
  );
}
