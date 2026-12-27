'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FAVORITE_DESTINATIONS } from '@/data/content';
import { useLanguage } from '@/lib/i18n';

export default function FavoriteDestinations() {
  const { t } = useLanguage();

  return (
    <section className="fav-dest-sec">
      <div className="snt-section-header">
        <p className="vh-eyebrow" style={{ color: '#7c5d1f', marginBottom: '6px' }}>
          {t('ĐIỂM ĐẾN ĐANG CHỜ BẠN', 'DESTINATIONS AWAITING YOU')}
        </p>
        <h2 className="vh-section-title">
          {t('Việt Nam', 'Discover')} <em>{t('tươi đẹp', 'Vietnam')}</em>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '14px', marginTop: '8px' }}>
          {t(
            'Những vùng đất giàu bản sắc, thiên nhiên kỳ vĩ và trải nghiệm đáng nhớ trên dải đất hình chữ S',
            'Explore rich cultural heritage, breathtaking landscapes, and authentic experiences across Vietnam'
          )}
        </p>
      </div>

      <div className="fav-dest-grid">
        {FAVORITE_DESTINATIONS.map((dest, idx) => (
          <motion.div
            key={dest.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <Link
              href={`/tim-kiem?q=${encodeURIComponent(dest.name)}`}
              className="fav-dest-card"
            >
              <div className="fav-dest-oval-wrap">
                <Image
                  src={dest.img}
                  alt={dest.name}
                  width={192}
                  height={340}
                  sizes="(max-width: 680px) 45vw, 192px"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="fav-dest-name-below">{dest.name}</div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>{dest.subtitle}</div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
