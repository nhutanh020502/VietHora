'use client';

import { motion } from 'framer-motion';

function TetBranchCluster({ type }: { type: 'mai' | 'dao' }) {
  const isDao = type === 'dao';
  const branchColor = isDao ? '#5c2d16' : '#6b3410';
  const blossoms = [
    { x: 34, y: 20, s: 1.05 },
    { x: 78, y: 28, s: 0.95 },
    { x: 126, y: 34, s: 1.1 },
    { x: 176, y: 32, s: 0.95 },
    { x: 224, y: 28, s: 1.05 },
    { x: 274, y: 20, s: 0.95 },
    { x: 316, y: 12, s: 0.85 },
    { x: 68, y: 64, s: 0.95 },
    { x: 102, y: 86, s: 0.88 },
    { x: 204, y: 60, s: 0.9 },
    { x: 242, y: 68, s: 0.82 },
  ];

  return (
    <svg
      viewBox="0 0 360 190"
      width="340"
      height="180"
      fill="none"
      style={isDao ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Long Sweeping Blossom Branch */}
      <path d="M-8,10 C62,22 146,42 246,26 C284,20 314,12 340,6" stroke={branchColor} strokeWidth="5.2" strokeLinecap="round" />
      <path d="M44,24 C60,52 78,74 106,88" stroke={branchColor} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M174,32 C192,52 214,64 246,70" stroke={branchColor} strokeWidth="3" strokeLinecap="round" />
      <path d="M262,22 C278,36 294,42 312,40" stroke={branchColor} strokeWidth="2.4" strokeLinecap="round" />

      {/* Blossoms (Hoa Mai Vàng on Left, Hoa Đào Hồng on Right) */}
      {blossoms.map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
          {isDao ? (
            <>
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fda4af" stroke="#e11d48" strokeWidth="0.6" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fb7185" stroke="#e11d48" strokeWidth="0.6" transform="rotate(72)" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fda4af" stroke="#e11d48" strokeWidth="0.6" transform="rotate(144)" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fb7185" stroke="#e11d48" strokeWidth="0.6" transform="rotate(216)" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fecdd3" stroke="#e11d48" strokeWidth="0.6" transform="rotate(288)" />
              <circle cx="0" cy="0" r="2.8" fill="#be123c" />
              <circle cx="0" cy="0" r="1.2" fill="#fde047" />
            </>
          ) : (
            <>
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#facc15" stroke="#b45309" strokeWidth="0.6" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fde047" stroke="#b45309" strokeWidth="0.6" transform="rotate(72)" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#facc15" stroke="#b45309" strokeWidth="0.6" transform="rotate(144)" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#fde047" stroke="#b45309" strokeWidth="0.6" transform="rotate(216)" />
              <ellipse cx="0" cy="-7" rx="4.4" ry="6.2" fill="#facc15" stroke="#b45309" strokeWidth="0.6" transform="rotate(288)" />
              <circle cx="0" cy="0" r="2.8" fill="#dc2626" />
            </>
          )}
        </g>
      ))}

      {/* 1. Hanging Red Envelope (Outer) */}
      <g transform="translate(52, 28)">
        <motion.g
          animate={{ rotate: isDao ? [5, -5, 5] : [-5, 5, -5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="30" stroke="#facc15" strokeWidth="1.6" />
          <rect x="-13" y="30" width="26" height="37" rx="3.5" fill="#dc2626" stroke="#facc15" strokeWidth="1.6" />
          <path d="M-13 39 Q0 46 13 39" fill="none" stroke="#facc15" strokeWidth="1.2" />
          <circle cx="0" cy="45" r="5.5" fill="#facc15" />
          {!isDao && (
            <text x="0" y="48" textAnchor="middle" fill="#b91c1c" fontSize="6.8" fontWeight="800">
              LỘC
            </text>
          )}
          <line x1="0" y1="67" x2="0" y2="86" stroke="#facc15" strokeWidth="1.6" />
          <line x1="-3.5" y1="67" x2="-4.5" y2="82" stroke="#dc2626" strokeWidth="1.3" />
          <line x1="3.5" y1="67" x2="4.5" y2="82" stroke="#dc2626" strokeWidth="1.3" />
        </motion.g>
      </g>

      {/* 2. Large Traditional Red Lantern */}
      <g transform="translate(124, 34)">
        <motion.g
          animate={{ rotate: isDao ? [-4, 4, -4] : [4, -4, 4] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="24" stroke="#facc15" strokeWidth="1.6" />
          <rect x="-8" y="23" width="16" height="4.5" rx="1.5" fill="#facc15" />
          <ellipse cx="0" cy="44" rx="17" ry="19" fill="#dc2626" stroke="#facc15" strokeWidth="1.4" />
          <ellipse cx="0" cy="44" rx="8" ry="19" fill="none" stroke="rgba(250,204,21,0.55)" strokeWidth="1" />
          <rect x="-8" y="62" width="16" height="4.5" rx="1.5" fill="#facc15" />
          <line x1="0" y1="66" x2="0" y2="86" stroke="#facc15" strokeWidth="1.7" />
          <line x1="-3.5" y1="66" x2="-4.5" y2="82" stroke="#facc15" strokeWidth="1.2" />
          <line x1="3.5" y1="66" x2="4.5" y2="82" stroke="#facc15" strokeWidth="1.2" />
        </motion.g>
      </g>

      {/* 3. Mid Hanging Red Envelope */}
      <g transform="translate(204, 32)">
        <motion.g
          animate={{ rotate: isDao ? [4.5, -4.5, 4.5] : [-4.5, 4.5, -4.5] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="34" stroke="#facc15" strokeWidth="1.5" />
          <rect x="-11" y="34" width="22" height="32" rx="3" fill="#dc2626" stroke="#facc15" strokeWidth="1.5" />
          <path d="M-11 42 Q0 48 11 42" fill="none" stroke="#facc15" strokeWidth="1.1" />
          <circle cx="0" cy="47" r="4.8" fill="#facc15" />
          <line x1="0" y1="66" x2="0" y2="80" stroke="#facc15" strokeWidth="1.4" />
        </motion.g>
      </g>

      {/* 4. Inner Smaller Red Lantern */}
      <g transform="translate(274, 20)">
        <motion.g
          animate={{ rotate: isDao ? [-4.5, 4.5, -4.5] : [4.5, -4.5, 4.5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <line x1="0" y1="0" x2="0" y2="20" stroke="#facc15" strokeWidth="1.4" />
          <rect x="-6" y="19" width="12" height="3.8" rx="1.2" fill="#facc15" />
          <ellipse cx="0" cy="34" rx="13" ry="14.5" fill="#dc2626" stroke="#facc15" strokeWidth="1.2" />
          <ellipse cx="0" cy="34" rx="6" ry="14.5" fill="none" stroke="rgba(250,204,21,0.55)" strokeWidth="0.9" />
          <rect x="-6" y="48" width="12" height="3.8" rx="1.2" fill="#facc15" />
          <line x1="0" y1="52" x2="0" y2="66" stroke="#facc15" strokeWidth="1.4" />
        </motion.g>
      </g>
    </svg>
  );
}

export default function TetCornerDecor() {
  return (
    <>
      <div className="vh-tet-corner-left" aria-hidden="true">
        <TetBranchCluster type="mai" />
      </div>

      <div className="vh-tet-corner-right" aria-hidden="true">
        <TetBranchCluster type="dao" />
      </div>

      {/* Grand Traditional Vertical Tet Scrolls (Câu Đối Đỏ) hanging naturally from Header */}
      <motion.div
        className="vh-tet-scroll vh-tet-scroll-left"
        aria-hidden="true"
        animate={{ rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="vh-tet-scroll-cord" />
        <div className="vh-tet-scroll-knot" />
        <div className="vh-tet-scroll-rod" />
        <div className="vh-tet-scroll-body">
          <span>CHÚC</span>
          <span>MỪNG</span>
          <span>NĂM</span>
          <span>MỚI</span>
        </div>
        <div className="vh-tet-scroll-rod" />
        <div className="vh-tet-scroll-tassel" />
      </motion.div>

      <motion.div
        className="vh-tet-scroll vh-tet-scroll-right"
        aria-hidden="true"
        animate={{ rotate: [1.2, -1.2, 1.2] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="vh-tet-scroll-cord" />
        <div className="vh-tet-scroll-knot" />
        <div className="vh-tet-scroll-rod" />
        <div className="vh-tet-scroll-body">
          <span>VẠN</span>
          <span>SỰ</span>
          <span>NHƯ</span>
          <span>Ý</span>
        </div>
        <div className="vh-tet-scroll-rod" />
        <div className="vh-tet-scroll-tassel" />
      </motion.div>
    </>
  );
}
