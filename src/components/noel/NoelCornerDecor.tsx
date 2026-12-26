'use client';

import { motion } from 'framer-motion';

function WinterCornerCluster({ mirrored = false }: { mirrored?: boolean }) {
  const idSuffix = mirrored ? 'R' : 'L';
  return (
    <svg
      viewBox="0 0 360 190"
      width="340"
      height="180"
      fill="none"
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <radialGradient id={`vhSapphire${idSuffix}`} cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="50%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#0f2354" />
        </radialGradient>
        <radialGradient id={`vhPearl${idSuffix}`} cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#3b82f6" />
        </radialGradient>
        <linearGradient id={`vhIcicle${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.42" />
        </linearGradient>
      </defs>

      {/* Long Sculpted Frosted Icicles sweeping inward */}
      <path
        d="M0,0 L345,0 C332,6 326,20 322,24 C318,20 313,8 300,5 C290,10 284,30 278,36 C272,30 266,10 254,6 C242,12 236,38 230,45 C224,38 218,12 204,7 C192,14 185,44 178,52 C171,44 164,14 150,8 C138,16 130,48 122,58 C114,48 107,14 94,8 C80,18 72,56 64,66 C56,56 49,18 36,10 C22,22 14,52 6,62 L0,50 Z"
        fill={`url(#vhIcicle${idSuffix})`}
        stroke="#93c5fd"
        strokeWidth="1"
      />

      {/* Sweeping Deep Arctic Pine Boughs */}
      <g strokeLinecap="round">
        <path d="M-4,12 C64,22 148,38 242,26 C282,21 312,13 336,6" stroke="#163554" strokeWidth="9" />
        <path d="M-4,12 C64,22 148,38 242,26 C282,21 312,13 336,6" stroke="#2c5c85" strokeWidth="4.2" strokeDasharray="8 5" />
        <path d="M36,20 C54,48 76,68 106,82" stroke="#1b4266" strokeWidth="6" />
        <path d="M36,20 C54,48 76,68 106,82" stroke="#3b74a1" strokeWidth="2.8" strokeDasharray="5 4" />
        <path d="M168,30 C186,50 206,62 234,68" stroke="#1b4266" strokeWidth="5" />
        <path d="M168,30 C186,50 206,62 234,68" stroke="#3b74a1" strokeWidth="2.4" strokeDasharray="5 4" />
        {/* White Snow Frost on Boughs */}
        <path d="M10,12 C74,22 148,34 226,26 C268,21 298,14 322,8" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="13 9" opacity="0.92" />
      </g>

      {/* 1. Large Sapphire Ornament (Outer) */}
      <g transform="translate(56, 26)">
        <motion.g
          animate={{ rotate: mirrored ? [4, -4, 4] : [-4, 4, -4] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="38" stroke="#1d4ed8" strokeWidth="1.5" />
          <rect x="-4.5" y="37" width="9" height="5" rx="1.2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
          <circle cx="0" cy="58" r="17" fill={`url(#vhSapphire${idSuffix})`} stroke="#93c5fd" strokeWidth="1" />
          <g transform="translate(0, 58)" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.92">
            <path d="M0-8v16M-8 0h16M-5.5-5.5l11 11M5.5-5.5l-11 11" />
          </g>
          <ellipse cx="-6" cy="50" rx="4.2" ry="2.4" transform="rotate(-30 -6 50)" fill="rgba(255,255,255,0.55)" />
        </motion.g>
      </g>

      {/* 2. Ice-Pearl Ornament */}
      <g transform="translate(124, 30)">
        <motion.g
          animate={{ rotate: mirrored ? [-4.5, 4.5, -4.5] : [4.5, -4.5, 4.5] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="28" stroke="#2563eb" strokeWidth="1.4" />
          <rect x="-3.5" y="27" width="7" height="4" rx="1" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
          <circle cx="0" cy="44" r="13.5" fill={`url(#vhPearl${idSuffix})`} stroke="#60a5fa" strokeWidth="1" />
          <ellipse cx="-4.5" cy="38" rx="3.5" ry="2" transform="rotate(-30 -4.5 38)" fill="rgba(255,255,255,0.8)" />
        </motion.g>
      </g>

      {/* 3. Large Crystal Snowflake Pendant (Mid) */}
      <g transform="translate(192, 32)">
        <motion.g
          animate={{ rotate: mirrored ? [5.5, -5.5, 5.5] : [-5.5, 5.5, -5.5] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="44" stroke="#3b82f6" strokeWidth="1.3" strokeDasharray="3 3" />
          <g transform="translate(0, 60)">
            <g stroke="#1d4ed8" strokeWidth="3.2" strokeLinecap="round" opacity="0.65">
              <path d="M0-16v32M-16 0h32M-11.5-11.5l23 23M11.5-11.5l-23 23" />
            </g>
            <g stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round">
              <path d="M0-16v32M-16 0h32M-11.5-11.5l23 23M11.5-11.5l-23 23" />
            </g>
            <circle cx="0" cy="0" r="3.2" fill="#bae6fd" stroke="#1d4ed8" strokeWidth="1" />
          </g>
        </motion.g>
      </g>

      {/* 4. Medium Sapphire Ornament (Inner) */}
      <g transform="translate(256, 22)">
        <motion.g
          animate={{ rotate: mirrored ? [-4, 4, -4] : [4, -4, 4] }}
          transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="26" stroke="#1d4ed8" strokeWidth="1.3" />
          <rect x="-3.5" y="25" width="7" height="4" rx="1" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
          <circle cx="0" cy="40" r="12.5" fill={`url(#vhSapphire${idSuffix})`} stroke="#93c5fd" strokeWidth="1" />
          <g transform="translate(0, 40)" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.9">
            <path d="M0-6v12M-6 0h12M-4-4l8 8M4-4l-8 8" />
          </g>
        </motion.g>
      </g>

      {/* 5. Delicate Inner Snowflake Accent */}
      <g transform="translate(310, 14)">
        <motion.g
          animate={{ rotate: mirrored ? [6, -6, 6] : [-6, 6, -6] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="24" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="3 3" />
          <g transform="translate(0, 35)">
            <g stroke="#1d4ed8" strokeWidth="2.6" strokeLinecap="round" opacity="0.6">
              <path d="M0-11v22M-11 0h22M-7.8-7.8l15.6 15.6M7.8-7.8l-15.6 15.6" />
            </g>
            <g stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round">
              <path d="M0-11v22M-11 0h22M-7.8-7.8l15.6 15.6M7.8-7.8l-15.6 15.6" />
            </g>
          </g>
        </motion.g>
      </g>
    </svg>
  );
}

export default function NoelCornerDecor() {
  return (
    <>
      <div className="vh-noel-corner-left" aria-hidden="true">
        <WinterCornerCluster />
      </div>
      <div className="vh-noel-corner-right" aria-hidden="true">
        <WinterCornerCluster mirrored />
      </div>
    </>
  );
}
