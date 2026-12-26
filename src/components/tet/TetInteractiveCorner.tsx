'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';
import type { PetalMode } from './TetPetalsAndSparkles';

interface TetInteractiveCornerProps {
  petalMode: PetalMode;
  onCyclePetalMode: () => void;
}

const TET_ENVELOPES = [
  {
    label: 'PHÚC',
    titleVi: 'An Khang Thịnh Vượng',
    titleEn: 'Peace & Prosperity',
    msgVi: 'Chúc Quý khách năm mới bình an, sức khỏe dồi dào và những chuyến du xuân trọn vẹn niềm vui bên người thân.',
    msgEn: 'Wishing you a peaceful, healthy New Year filled with joyful spring journeys across Vietnam.',
  },
  {
    label: 'LỘC',
    titleVi: 'Tấn Tài Tấn Lộc · Vạn Dặm Bình An',
    titleEn: 'Fortune & Smooth Journeys',
    msgVi: 'Mở đầu năm mới rực rỡ cùng những cung đường mùa hoa Tây Bắc, cố đô Huế, Đà Lạt và biển đảo Phú Quốc.',
    msgEn: 'Begin the New Year with blooming highland routes, heritage cities, and sunlit island escapes.',
  },
  {
    label: 'THỌ',
    titleVi: 'Vạn Sự Như Ý · Chạm Mọi Chân Trời',
    titleEn: 'Every Wish Fulfilled',
    msgVi: 'VIEHORA TRAVEL kính chúc Quý khách và gia đình năm mới phát đạt, hạnh phúc viên mãn trên mọi hành trình.',
    msgEn: 'VIEHORA TRAVEL wishes you and your family abundance and happiness on every horizon.',
  },
];

export default function TetInteractiveCorner({ petalMode, onCyclePetalMode }: TetInteractiveCornerProps) {
  const { lang, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [lixiOpen, setLixiOpen] = useState(false);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const fireTetFireworks = (originX: number, originY: number) => {
    confetti({
      particleCount: 75,
      spread: 85,
      startVelocity: 42,
      origin: { x: originX, y: originY },
      colors: ['#dc2626', '#facc15', '#f59e0b', '#fb7185', '#fef08a'],
      zIndex: 950,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 65,
        startVelocity: 32,
        origin: { x: Math.min(0.85, originX + 0.14), y: Math.max(0.2, originY - 0.14) },
        colors: ['#facc15', '#ef4444', '#ffffff'],
        zIndex: 950,
      });
    }, 180);
  };

  const handleTogglePopup = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    if (!lixiOpen) {
      fireTetFireworks(x, y);
      setPickedIndex(null);
    }
    setLixiOpen((prev) => !prev);
  };

  const handlePickEnvelope = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    fireTetFireworks((rect.left + rect.width / 2) / window.innerWidth, (rect.top + rect.height / 2) / window.innerHeight);
    setPickedIndex(idx);
  };

  const handlePetalClick = () => {
    if (petalMode === 'normal') {
      confetti({
        particleCount: 30,
        spread: 60,
        startVelocity: 24,
        origin: { x: 0.14, y: 0.86 },
        colors: ['#facc15', '#fda4af', '#dc2626'],
        zIndex: 950,
      });
    }
    onCyclePetalMode();
  };

  const pickedWish = pickedIndex !== null ? TET_ENVELOPES[pickedIndex] : null;
  const petalLabel =
    petalMode === 'normal'
      ? t('Hoa & Lì xì', 'Tet Rain')
      : petalMode === 'bloom'
      ? t('Mưa Lộc Xuân!', 'Full Festive!')
      : t('Tắt rơi', 'Off');

  return (
    <div className="vh-noel-corner">
      <AnimatePresence>
        {lixiOpen && (
          <motion.div
            key="tet-lixi-dialog"
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="vh-tet-lixi-popup"
            role="dialog"
            aria-label={t('Hái lộc đầu xuân VIEHORA', 'VIEHORA Lunar New Year Lucky Draw')}
          >
            <button
              type="button"
              className="vh-noel-popup-close"
              style={{ background: 'rgba(254, 240, 138, 0.2)', color: '#fef08a' }}
              aria-label={t('Đóng', 'Close')}
              onClick={() => setLixiOpen(false)}
            >
              ✕
            </button>

            <div
              style={{
                fontSize: '10.5px',
                fontWeight: 800,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#fde047',
                marginBottom: '6px',
              }}
            >
              🧧 {t('HÁI LỘC ĐẦU XUÂN · VIEHORA', 'NEW YEAR LUCKY ENVELOPE')}
            </div>

            {pickedWish === null ? (
              <>
                <div style={{ fontWeight: 800, fontSize: '15.5px', color: '#ffffff', marginBottom: '6px' }}>
                  {t('Chọn 1 Bao Lì Xì nhận lời chúc Tết!', 'Pick a Lucky Red Envelope!')}
                </div>
                <p style={{ fontSize: '12px', color: '#fecaca', margin: '0 0 14px', lineHeight: 1.5 }}>
                  {t('Bấm vào 1 trong 3 bao lì xì bên dưới để khai xuân may mắn.', 'Tap one of the 3 envelopes below for a New Year blessing.')}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '12px' }}>
                  {TET_ENVELOPES.map((env, idx) => (
                    <motion.button
                      key={env.label}
                      type="button"
                      whileHover={{ y: -5, scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={(e) => handlePickEnvelope(idx, e)}
                      style={{
                        border: '1.5px solid #facc15',
                        borderRadius: '10px',
                        padding: '14px 6px',
                        background: 'linear-gradient(160deg, #ef4444 0%, #b91c1c 100%)',
                        color: '#fef08a',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 6px 14px rgba(0, 0, 0, 0.25)',
                      }}
                    >
                      <span
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          background: '#facc15',
                          color: '#991b1b',
                          fontSize: '10px',
                          fontWeight: 900,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {env.label}
                      </span>
                      <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#ffffff' }}>
                        {t('Mở ngay', 'Open')}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: '26px', lineHeight: 1, marginBottom: '6px' }}>🎆🌸🧧</div>
                <div style={{ fontWeight: 800, fontSize: '16px', color: '#ffffff', marginBottom: '8px' }}>
                  {lang === 'en' ? pickedWish.titleEn : pickedWish.titleVi}
                </div>
                <p style={{ fontSize: '12.5px', lineHeight: 1.6, color: '#fee2e2', margin: '0 0 14px' }}>
                  {lang === 'en' ? pickedWish.msgEn : pickedWish.msgVi}
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link
                    href="/category/trong-nuoc"
                    style={{
                      flex: 1,
                      display: 'inline-flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: '9px 12px',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)',
                      color: '#7f1d1d',
                      fontWeight: 800,
                      fontSize: '12px',
                    }}
                    onClick={() => setLixiOpen(false)}
                  >
                    {t('Xem Tour Du Xuân →', 'Spring Tours →')}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPickedIndex(null)}
                    style={{
                      padding: '9px 12px',
                      borderRadius: '999px',
                      border: '1px solid rgba(250, 204, 21, 0.6)',
                      background: 'rgba(255,255,255,0.1)',
                      color: '#fef08a',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {t('Chọn lại', 'Again')}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="vh-noel-controls-row">
        <motion.button
          type="button"
          onClick={handleTogglePopup}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          animate={{ y: [0, -3, 0] }}
          transition={{ y: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
          className="vh-tet-lixi-pill"
          title={t('Mở bao lì xì chúc Tết', 'Open Lucky Red Envelope')}
        >
          <span style={{ fontSize: '18px', lineHeight: 1 }}>🧧</span>
          <span>{t('Hái Lộc Tết', 'Lucky Draw')}</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handlePetalClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="vh-noel-pill-btn"
          style={{ borderColor: 'rgba(250, 204, 21, 0.85)', color: '#991b1b', background: 'rgba(255, 251, 235, 0.94)' }}
          title={t('Chuyển mật độ hoa mai, hoa đào và lì xì rơi', 'Switch spring blossom intensity')}
        >
          <span>{petalMode === 'bloom' ? '🌺' : '🌸'}</span>
          <span>{petalLabel}</span>
        </motion.button>
      </div>
    </div>
  );
}
