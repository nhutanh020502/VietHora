'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { estimateReadingMinutes, useArticles } from '@/lib/articleStore';
import { useLanguage } from '@/lib/i18n';

export default function BlogAndNewsSection() {
  const { articles } = useArticles();
  const { t } = useLanguage();

  const lead = articles[0];
  const sideList = articles.slice(1, 4);

  if (!lead) return null;

  return (
    <section className="vh-section" style={{ paddingBottom: '72px' }}>
      <div className="vh-section-header">
        <div>
          <p className="vh-eyebrow" style={{ color: '#7c5d1f', marginBottom: '6px' }}>
            {t('VIEHORA JOURNAL · CẨM NANG DU LỊCH', 'VIEHORA JOURNAL · TRAVEL GUIDE')}
          </p>
          <h2 className="vh-section-title">
            {t('Cảm hứng cho', 'Stories &')} <em>{t('chuyến đi tiếp theo', 'travel inspiration')}</em>
          </h2>
        </div>
        <Link href="/tin-tuc" className="vh-btn-navy-outline">
          {t('Xem toàn bộ Cẩm Nang →', 'Explore All Guides →')}
        </Link>
      </div>

      {/* Editorial Asymmetric Magazine Grid: 1 Hero Feature Left + 3 Sleek Cards Right */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '22px',
          alignItems: 'stretch',
        }}
      >
        {/* Lead Feature Story */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            minHeight: '420px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            boxShadow: '0 20px 48px rgba(14, 32, 56, 0.14)',
          }}
        >
          <Link
            href={`/tin-tuc/${lead.slug}`}
            aria-label={lead.title}
            style={{ position: 'absolute', inset: 0, zIndex: 1 }}
          >
            <img
              src={lead.image}
              alt={lead.title}
              width={640}
              height={420}
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(10, 25, 47, 0.12) 0%, rgba(10, 25, 47, 0.45) 48%, rgba(10, 25, 47, 0.94) 100%)',
              }}
            />
          </Link>

          <div style={{ position: 'relative', zIndex: 2, padding: '28px 28px 26px', color: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '11.5px' }}>
              <span
                style={{
                  background: '#e5c174',
                  color: '#0e2038',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {t('Nổi bật', 'Featured')}
              </span>
              <span style={{ color: '#e2e8f0' }}>
                {lead.date} · ⏱ {estimateReadingMinutes(lead.content)} {t('phút đọc', 'min')}
              </span>
            </div>

            <h3 style={{ fontSize: 'clamp(20px, 2.2vw, 25px)', fontWeight: 800, lineHeight: 1.32, margin: '0 0 10px' }}>
              <Link href={`/tin-tuc/${lead.slug}`} style={{ color: '#ffffff' }}>
                {lead.title}
              </Link>
            </h3>

            <p
              style={{
                fontSize: '13.5px',
                lineHeight: 1.6,
                color: '#cbd5e1',
                margin: '0 0 16px',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {lead.excerpt}
            </p>

            <Link
              href={`/tin-tuc/${lead.slug}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#f4d58d',
                fontWeight: 700,
                fontSize: '13px',
              }}
            >
              {t('Đọc bài viết chi tiết →', 'Read full story →')}
            </Link>
          </div>
        </motion.article>

        {/* Right Column: 3 Refined Compact Magazine Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'space-between' }}>
          {sideList.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ x: 4 }}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e7e2d7',
                padding: '12px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                boxShadow: '0 8px 24px rgba(14, 32, 56, 0.05)',
                flex: 1,
              }}
            >
              <Link
                href={`/tin-tuc/${post.slug}`}
                style={{
                  width: '124px',
                  height: '106px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  display: 'block',
                }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  width={124}
                  height={106}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </Link>

              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#7c5d1f', marginBottom: '5px' }}>
                  {post.date} · {estimateReadingMinutes(post.content)} {t('phút đọc', 'min')}
                </div>
                <h3
                  style={{
                    fontSize: '15px',
                    fontWeight: 800,
                    lineHeight: 1.38,
                    color: 'var(--navy)',
                    margin: '0 0 6px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                </h3>
                <p
                  style={{
                    fontSize: '12.5px',
                    color: 'var(--muted)',
                    lineHeight: 1.5,
                    margin: 0,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {post.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
