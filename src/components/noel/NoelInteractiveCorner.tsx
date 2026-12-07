'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';
import type { SnowMode } from './NoelSnowAndSparkles';

interface NoelInteractiveCornerProps {
  snowMode: SnowMode;
  onCycleSnowMode: () => void;
}

export default function NoelInteractiveCorner({ snowMode, onCycleSnowMode }: NoelInteractiveCornerProps) {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleGiftClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 70,
      spread: 75,
      startVelocity: 38,
      origin: { x, y },
      colors: ['#d90429', '#fbbf24', '#10b981', '#ffffff', '#60a5fa'],
      zIndex: 950,
    });

    setGiftOpen((prev) => !prev);
  };

  const handleSnowClick = () => {
    if (snowMode === 'normal') {
      // Mini icy puff when entering Blizzard mode
      confetti({
        particleCount: 28,
        spread: 55,
        startVelocity: 24,
        origin: { x: 0.12, y: 0.88 },
        colors: ['#ffffff', '#93c5fd', '#bae6fd'],
        zIndex: 950,
      });
    }
    onCycleSnowMode();
  };

  const snowLabel =
    snowMode === 'normal'
      ? t('Tuyết rơi', 'Snow')
      : snowMode === 'blizzard'
      ? t('Bão tuyết!', 'Blizzard!')
      : t('Tắt tuyết', 'Snow Off');

  return (
    <div className="vh-noel-corner">
      <AnimatePresence>
        {giftOpen && (
          <motion.div
            key="noel-gift-dialog"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="vh-noel-gift-popup"
            role="dialog"
            aria-label={t('Quà tặng Giáng Sinh VIEHORA', 'VIEHORA Christmas Gift')}
          >
            <button
              type="button"
              className="vh-noel-popup-close"
              aria-label={t('Đóng', 'Close')}
              onClick={() => setGiftOpen(false)}
            >
              ✕
            </button>
            <div style={{ fontSize: '26px', lineHeight: 1, marginBottom: '6px' }}>🎄✨🎁</div>
            <div style={{ fontWeight: 800, fontSize: '15px', color: '#12352c', marginBottom: '6px' }}>
              {t('Giáng Sinh An Lành Cùng VIEHORA!', 'Merry Christmas with VIEHORA!')}
            </div>
            <p style={{ fontSize: '12.5px', lineHeight: 1.55, color: '#334155', margin: '0 0 12px' }}>
              {t(
                'Khám phá những hành trình mùa đông tuyệt đẹp tại Sapa, Đà Lạt, Hà Giang & Phú Quốc với nhiều ưu đãi cuối năm.',
                'Discover magical winter journeys across Sapa, Da Lat, Ha Giang & Phu Quoc with festive year-end offers.'
              )}
            </p>
            <Link
              href="/category/trong-nuoc"
              className="vh-btn-gold"
              style={{ width: '100%', justifyContent: 'center', padding: '9px 14px', fontSize: '12.5px' }}
              onClick={() => setGiftOpen(false)}
            >
              {t('Xem Tour Mùa Lễ Hội →', 'Explore Festive Tours →')}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="vh-noel-controls-row">
        <motion.button
          type="button"
          onClick={handleGiftClick}
          whileHover={{ scale: 1.12, rotate: [-5, 5, 0] }}
          whileTap={{ scale: 0.92 }}
          animate={{ y: [0, -3, 0] }}
          transition={{ y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } }}
          className="vh-noel-gift-btn"
          title={t('Mở hộp quà Giáng Sinh', 'Open Christmas Gift')}
          aria-label={t('Mở hộp quà Giáng Sinh', 'Open Christmas Gift')}
        >
          <span aria-hidden="true">🎁</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleSnowClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="vh-noel-pill-btn"
          title={t('Chuyển chế độ tuyết rơi', 'Switch snow intensity')}
        >
          <span>{snowMode === 'blizzard' ? '🌨️' : '❄️'}</span>
          <span>{snowLabel}</span>
        </motion.button>
      </div>
    </div>
  );
}
