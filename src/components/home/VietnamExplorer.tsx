'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { getLocalizedTour } from '@/data/tours';
import { useTours } from '@/lib/tourStore';
import { useLanguage } from '@/lib/i18n';

interface RegionItem {
  id: 'bac' | 'trung' | 'taynguyen' | 'biendao';
  nameVi: string;
  nameEn: string;
  coords: string;
  seasonVi: string;
  seasonEn: string;
  descVi: string;
  descEn: string;
  query: string;
  keywords: string[];
  pin: { x: number; y: number };
}

const REGIONS: RegionItem[] = [
  {
    id: 'bac',
    nameVi: 'Miền Bắc · Hà Giang – Sapa – Hạ Long',
    nameEn: 'Northern Vietnam · Ha Giang – Sapa – Ha Long',
    coords: '22.8233° N, 104.9836° E',
    seasonVi: 'Mùa đẹp: Tháng 9 – Tháng 4',
    seasonEn: 'Best Season: Sep – Apr',
    descVi: 'Chinh phục những cung đèo mây phủ hùng vĩ, ruộng bậc thang vàng óng và kỳ quan vịnh di sản.',
    descEn: 'Conquer dramatic mountain passes, golden terraced valleys, and UNESCO heritage bays.',
    query: 'Hà Giang',
    keywords: ['Hà Giang', 'Sapa', 'Hạ Long', 'Ninh Bình', 'Mộc Châu'],
    pin: { x: 83.4, y: 31.6 },
  },
  {
    id: 'trung',
    nameVi: 'Miền Trung · Đà Nẵng – Hội An – Huế',
    nameEn: 'Central Vietnam · Da Nang – Hoi An – Hue',
    coords: '16.0544° N, 108.2022° E',
    seasonVi: 'Mùa đẹp: Tháng 2 – Tháng 8',
    seasonEn: 'Best Season: Feb – Aug',
    descVi: 'Hành trình di sản nối liền cố đô trầm mặc, phố cổ đèn lồng và thành phố biển năng động.',
    descEn: 'A heritage corridor linking the imperial citadel, lantern-lit old town, and vibrant coastal city.',
    query: 'Đà Nẵng',
    keywords: ['Đà Nẵng', 'Hội An', 'Huế', 'Bà Nà', 'Quy Nhơn'],
    pin: { x: 156.4, y: 191.4 },
  },
  {
    id: 'taynguyen',
    nameVi: 'Tây Nguyên · Đà Lạt – Buôn Mê',
    nameEn: 'Central Highlands · Da Lat – Buon Ma Thuot',
    coords: '11.9404° N, 108.4583° E',
    seasonVi: 'Mùa đẹp: Quanh năm (mát mẻ)',
    seasonEn: 'Best Season: Year-round cool climate',
    descVi: 'Săn mây giữa rừng thông đại ngàn, đồi chè xanh mướt và không khí se lạnh đặc trưng cao nguyên.',
    descEn: 'Cloud hunting above pine forests, lush tea hills, and crisp highland breezes.',
    query: 'Đà Lạt',
    keywords: ['Đà Lạt', 'Tây Nguyên', 'Buôn Mê', 'Măng Đen'],
    pin: { x: 162.2, y: 288.5 },
  },
  {
    id: 'biendao',
    nameVi: 'Biển Đảo · Phú Quốc – Nha Trang – Côn Đảo',
    nameEn: 'Islands · Phu Quoc – Nha Trang – Con Dao',
    coords: '10.2899° N, 103.9840° E',
    seasonVi: 'Mùa đẹp: Tháng 11 – Tháng 5',
    seasonEn: 'Best Season: Nov – May',
    descVi: 'Làn nước ngọc bích trong vắt, resort nghỉ dưỡng chuẩn 4–5 sao và hải sản tươi ngon bên bờ biển.',
    descEn: 'Crystal-clear turquoise waters, 4–5 star beachfront resorts, and fresh island seafood.',
    query: 'Phú Quốc',
    keywords: ['Phú Quốc', 'Nha Trang', 'Côn Đảo', 'Phan Thiết', 'Mũi Né'],
    pin: { x: 60.7, y: 327.4 },
  },
];

export default function VietnamExplorer() {
  const { lang, t } = useLanguage();
  const { tours } = useTours();
  const [activeId, setActiveId] = useState<RegionItem['id']>('bac');

  const activeRegion = REGIONS.find((r) => r.id === activeId) ?? REGIONS[0];

  const matchingTours = useMemo(() => {
    const list = tours.filter((tour) =>
      activeRegion.keywords.some(
        (kw) =>
          tour.title.toLowerCase().includes(kw.toLowerCase()) ||
          tour.destination.toLowerCase().includes(kw.toLowerCase())
      )
    );
    return list.slice(0, 2).map((item) => getLocalizedTour(item, lang));
  }, [activeRegion, lang, tours]);

  return (
    <section
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.14) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(200, 164, 93, 0.16) 0%, transparent 45%), linear-gradient(135deg, #091727 0%, #0f2744 55%, #133256 100%)',
        color: '#ffffff',
        padding: '72px 0',
        margin: '36px 0 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Tech Dot Grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '34px',
          }}
        >
          <div>
            <p className="vh-eyebrow" style={{ marginBottom: '6px' }}>
              {t('KHÁM PHÁ BẢN ĐỒ TƯƠNG TÁC', 'INTERACTIVE ROUTE EXPLORER')}
            </p>
            <h2 className="vh-section-title" style={{ color: '#ffffff', margin: 0 }}>
              {t('Chọn vùng đất bạn muốn', 'Choose your next')} <em>{t('chạm tới', 'horizon')}</em>
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {REGIONS.map((region) => {
              const isActive = region.id === activeId;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  style={{
                    border: isActive ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.18)',
                    background: isActive ? 'rgba(200, 164, 93, 0.22)' : 'rgba(255,255,255,0.05)',
                    color: isActive ? '#fef3c7' : '#cbd5e1',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {region.id === 'bac'
                    ? t('Miền Bắc', 'North')
                    : region.id === 'trung'
                    ? t('Miền Trung', 'Central')
                    : region.id === 'taynguyen'
                    ? t('Tây Nguyên', 'Highlands')
                    : t('Biển Đảo', 'Islands')}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          {/* Left: Stylized Interactive Vietnam Route Radar */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '20px',
              padding: '24px',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '16px',
                left: '18px',
                fontSize: '11px',
                fontFamily: 'monospace',
                color: 'rgba(148, 163, 184, 0.9)',
                letterSpacing: '0.08em',
              }}
            >
              GPS // {activeRegion.coords}
            </span>

            <svg viewBox="0 0 340 400" style={{ width: '100%', maxWidth: '320px', height: 'auto', overflow: 'visible' }}>
              {/* Subtle Coordinate Grid */}
              <line x1="20" y1="100" x2="320" y2="100" stroke="rgba(148,163,184,0.1)" strokeDasharray="3 4" />
              <line x1="20" y1="200" x2="320" y2="200" stroke="rgba(148,163,184,0.1)" strokeDasharray="3 4" />
              <line x1="20" y1="300" x2="320" y2="300" stroke="rgba(148,163,184,0.1)" strokeDasharray="3 4" />
              <line x1="120" y1="15" x2="120" y2="385" stroke="rgba(148,163,184,0.1)" strokeDasharray="3 4" />
              <line x1="240" y1="15" x2="240" y2="385" stroke="rgba(148,163,184,0.1)" strokeDasharray="3 4" />

              {/* Accurate Vietnam Mainland Border (Projected WGS84) */}
              <path
                d="M153.0,61.6 L122.7,81.8 L103.8,104.1 L98.8,120.5 L116.2,145.3 L137.4,176.2 L158.0,190.8 L171.7,209.7 L182.1,253.4 L179.1,294.9 L160.2,310.5 L134.2,325.6 L115.7,345.3 L87.4,367.3 L79.1,352.2 L85.5,336.2 L68.7,322.8 L88.3,313.3 L112.1,311.6 L102.2,297.3 L140.3,279.1 L143.1,250.8 L137.8,235.1 L142.0,211.5 L136.3,194.8 L119.1,178.4 L104.8,157.6 L85.9,129.7 L58.8,115.6 L65.3,107.1 L79.8,100.9 L71.0,80.3 L43.0,80.2 L32.9,58.7 L19.6,40.1 L31.8,34.3 L49.9,34.4 L71.9,31.7 L91.3,19.1 L102.2,28.0 L122.9,32.3 L119.3,45.9 L130.1,55.5 L153.0,61.6 Z"
                fill="rgba(56, 189, 248, 0.14)"
                stroke="rgba(125, 211, 252, 0.72)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {/* Phu Quoc Island */}
              <ellipse
                cx="60.7"
                cy="327.4"
                rx="3.5"
                ry="6"
                transform="rotate(-12 60.7 327.4)"
                fill="rgba(56, 189, 248, 0.35)"
                stroke="rgba(125, 211, 252, 0.8)"
                strokeWidth="1"
              />

              {/* Hoang Sa & Truong Sa Archipelagos */}
              <g transform="translate(242.6, 180.8)">
                <circle cx="0" cy="0" r="16" fill="rgba(56, 189, 248, 0.08)" stroke="rgba(125, 211, 252, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="-5" cy="-3" r="2.2" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="4" cy="-4" r="2" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="0" cy="4" r="2.2" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="6" cy="3" r="1.7" fill="#7dd3fc" />
                <text x="0" y="27" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">
                  {t('QĐ. Hoàng Sa', 'Hoang Sa Is.')}
                </text>
              </g>
              <g transform="translate(292.5, 317.7)">
                <circle cx="0" cy="0" r="19" fill="rgba(56, 189, 248, 0.08)" stroke="rgba(125, 211, 252, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="-7" cy="-3" r="2.1" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="3" cy="-6" r="1.9" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="6" cy="3" r="2.2" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="-3" cy="6" r="1.9" fill="#7dd3fc" stroke="#ffffff" strokeWidth="0.7" />
                <circle cx="0" cy="0" r="1.8" fill="#fbbf24" />
                <text x="0" y="30" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">
                  {t('QĐ. Trường Sa', 'Truong Sa Is.')}
                </text>
              </g>

              {/* Animated Flight Arcs connecting active node */}
              {REGIONS.filter((r) => r.id !== activeId).map((other) => (
                <line
                  key={other.id}
                  x1={activeRegion.pin.x}
                  y1={activeRegion.pin.y}
                  x2={other.pin.x}
                  y2={other.pin.y}
                  stroke="rgba(200, 164, 93, 0.45)"
                  strokeWidth="1.3"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Interactive Region Pins */}
              {REGIONS.map((r) => {
                const isActive = r.id === activeId;
                return (
                  <g
                    key={r.id}
                    transform={`translate(${r.pin.x}, ${r.pin.y})`}
                    onClick={() => setActiveId(r.id)}
                    onMouseEnter={() => setActiveId(r.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isActive && (
                      <motion.circle
                        r={18}
                        fill="rgba(200, 164, 93, 0.25)"
                        animate={{ scale: [1, 1.45, 1], opacity: [0.7, 0.15, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    <circle
                      r={isActive ? 8 : 5.5}
                      fill={isActive ? '#f4c44e' : '#38bdf8'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x={r.id === 'biendao' ? -12 : 14}
                      y={4}
                      textAnchor={r.id === 'biendao' ? 'end' : 'start'}
                      fill={isActive ? '#fef3c7' : '#cbd5e1'}
                      fontSize={isActive ? '12' : '11'}
                      fontWeight={isActive ? '700' : '500'}
                    >
                      {r.query}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: Animated Region Details & Live Matching Tours */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '20px',
                padding: '28px',
                backdropFilter: 'blur(14px)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#f4c44e',
                  background: 'rgba(244, 196, 78, 0.12)',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  marginBottom: '12px',
                }}
              >
                <span>✦</span>
                <span>{lang === 'en' ? activeRegion.seasonEn : activeRegion.seasonVi}</span>
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 10px', color: '#ffffff' }}>
                {lang === 'en' ? activeRegion.nameEn : activeRegion.nameVi}
              </h3>

              <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#cbd5e1', margin: '0 0 22px' }}>
                {lang === 'en' ? activeRegion.descEn : activeRegion.descVi}
              </p>

              <div style={{ display: 'grid', gap: '12px', marginBottom: '22px' }}>
                {matchingTours.map((tour) => (
                  <Link
                    key={tour.slug}
                    href={`/tour/${tour.slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '10px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'background 0.2s ease',
                    }}
                  >
                    <img
                      src={tour.image}
                      alt={tour.title}
                      style={{ width: '68px', height: '54px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: '13.5px',
                          fontWeight: 700,
                          color: '#ffffff',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {tour.title}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
                        {tour.duration} · <strong style={{ color: '#f4c44e' }}>{tour.priceNew}</strong>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                href={`/tim-kiem?q=${encodeURIComponent(activeRegion.query)}`}
                className="vh-btn-gold"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {t(`Xem tất cả tour ${activeRegion.query} →`, `Explore all ${activeRegion.query} tours →`)}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
