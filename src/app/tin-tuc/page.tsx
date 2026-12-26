'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import WaveBackdrop from '@/components/WaveBackdrop';
import { estimateReadingMinutes, useArticles } from '@/lib/articleStore';
import { useLanguage } from '@/lib/i18n';

type CategoryFilter = 'all' | 'cam-nang-du-lich' | 'tin-tuc';

export default function NewsListPage() {
  const { articles } = useArticles();
  const { t } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      const matchCat = filter === 'all' || a.category === filter;
      const matchQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articles, filter, search]);

  const featured = filtered[0] ?? null;
  const rest = featured ? filtered.slice(1) : [];

  const getCategoryLabel = (cat: string) =>
    cat === 'cam-nang-du-lich' ? t('Cẩm nang du lịch', 'Travel Guide') : t('Tin tức & Xu hướng', 'News & Trends');

  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: '#f6f4ef' }}>
      {/* Editorial Dark-Navy Masthead */}
      <section
        style={{
          position: 'relative',
          background:
            'radial-gradient(circle at 82% 20%, rgba(184, 148, 79, 0.24) 0%, transparent 45%), linear-gradient(135deg, #0c1d33 0%, #142c4c 55%, #1d3c66 100%)',
          color: '#ffffff',
          padding: '54px 0 48px',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            pointerEvents: 'none',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '720px' }}>
            <p className="vh-eyebrow" style={{ color: '#e5c174', marginBottom: '8px' }}>
              ✦ VIEHORA JOURNAL · {t('TẠP CHÍ DU LỊCH VIỆT NAM', 'VIETNAM TRAVEL JOURNAL')}
            </p>
            <h1
              style={{
                fontSize: 'clamp(28px, 4vw, 44px)',
                fontWeight: 800,
                lineHeight: 1.18,
                margin: '0 0 12px',
                color: '#ffffff',
              }}
            >
              {t('Cẩm nang &', 'Stories, Guides &')}{' '}
              <em style={{ fontStyle: 'normal', color: '#e5c174' }}>{t('Cảm hứng hành trình', 'Local Inspiration')}</em>
            </h1>
            <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#cbd5e1', margin: '0 0 26px' }}>
              {t(
                'Kinh nghiệm thực tế, mùa đẹp nhất trong năm, đặc sản bản địa và những gợi ý lịch trình tinh tế từ đội ngũ VIEHORA TRAVEL.',
                'Curated local insights, best travel seasons, regional flavors, and practical Vietnam travel tips from VIEHORA TRAVEL.'
              )}
            </p>

            {/* Filter & Search Bar */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(
                  [
                    { id: 'all', label: t('Tất cả bài viết', 'All Stories') },
                    { id: 'cam-nang-du-lich', label: t('Cẩm nang du lịch', 'Travel Guides') },
                    { id: 'tin-tuc', label: t('Tin tức & Xu hướng', 'News & Trends') },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      style={{
                        border: active ? '1px solid #e5c174' : '1px solid rgba(255,255,255,0.2)',
                        background: active ? '#e5c174' : 'rgba(255,255,255,0.08)',
                        color: active ? '#0e2038' : '#e2e8f0',
                        padding: '8px 15px',
                        borderRadius: '999px',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('Tìm điểm đến, kinh nghiệm...', 'Search destinations, tips...')}
                style={{
                  minWidth: '220px',
                  flex: '1 1 220px',
                  maxWidth: '300px',
                  padding: '9px 14px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.22)',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <WaveBackdrop variant="blue" />

      <main className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '40px', paddingBottom: '76px' }}>
        {filtered.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              border: '1px solid var(--border)',
              padding: '48px 24px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--navy)', marginBottom: '8px' }}>
              {t('Không tìm thấy bài viết phù hợp', 'No matching articles found')}
            </div>
            <p style={{ fontSize: '14px', color: 'var(--muted)', margin: '0 0 16px' }}>
              {t('Hãy thử từ khóa khác hoặc xem lại toàn bộ cẩm nang.', 'Try another keyword or reset your filter.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearch('');
              }}
              className="vh-btn-navy-outline"
            >
              {t('Xem tất cả bài viết', 'Show all stories')}
            </button>
          </div>
        ) : (
          <>
            {/* Featured Editorial Story (Large Split Magazine Card) */}
            {featured && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                  background: '#ffffff',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  border: '1px solid #e5dfd3',
                  boxShadow: '0 22px 54px rgba(14, 32, 56, 0.1)',
                  marginBottom: '42px',
                }}
              >
                <Link
                  href={`/tin-tuc/${featured.slug}`}
                  style={{ display: 'block', position: 'relative', minHeight: '320px', overflow: 'hidden' }}
                >
                  <img
                    src={featured.image}
                    alt={featured.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.55s ease',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '18px',
                      left: '18px',
                      padding: '6px 13px',
                      borderRadius: '999px',
                      background: 'rgba(14, 32, 56, 0.85)',
                      backdropFilter: 'blur(8px)',
                      color: '#f4d58d',
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    ★ {t('Bài viết nổi bật', 'Featured Story')}
                  </span>
                </Link>

                <div
                  style={{
                    padding: '34px 36px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#a7833e',
                        background: 'rgba(184, 148, 79, 0.14)',
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {getCategoryLabel(featured.category)}
                    </span>
                    <span style={{ fontSize: '12.5px', color: 'var(--muted)' }}>
                      {featured.date} · {estimateReadingMinutes(featured.content)} {t('phút đọc', 'min read')}
                    </span>
                  </div>

                  <h2
                    style={{
                      fontSize: 'clamp(22px, 2.5vw, 30px)',
                      fontWeight: 800,
                      lineHeight: 1.3,
                      color: 'var(--navy)',
                      margin: '0 0 14px',
                    }}
                  >
                    <Link href={`/tin-tuc/${featured.slug}`}>{featured.title}</Link>
                  </h2>

                  <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#475569', margin: '0 0 24px' }}>
                    {featured.excerpt}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      paddingTop: '18px',
                      borderTop: '1px solid #f0ece3',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          background: 'var(--navy)',
                          color: '#f4d58d',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: 800,
                        }}
                      >
                        V
                      </span>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--navy)' }}>{featured.author}</div>
                        <div style={{ fontSize: '11.5px', color: 'var(--muted)' }}>VIEHORA Editorial</div>
                      </div>
                    </div>

                    <Link href={`/tin-tuc/${featured.slug}`} className="vh-btn-gold" style={{ padding: '10px 20px' }}>
                      {t('Đọc bài viết →', 'Read Story →')}
                    </Link>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Magazine Articles Grid */}
            {rest.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
                  gap: '24px',
                }}
              >
                {rest.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                    whileHover={{ y: -5 }}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      border: '1px solid #e7e2d7',
                      boxShadow: '0 12px 30px rgba(14, 32, 56, 0.06)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <Link
                      href={`/tin-tuc/${post.slug}`}
                      style={{ display: 'block', position: 'relative', height: '215px', overflow: 'hidden' }}
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(14, 32, 56, 0.8)',
                          backdropFilter: 'blur(6px)',
                          color: '#ffffff',
                          fontSize: '10.5px',
                          fontWeight: 700,
                        }}
                      >
                        {getCategoryLabel(post.category)}
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '12px',
                          right: '12px',
                          padding: '3px 9px',
                          borderRadius: '999px',
                          background: 'rgba(255, 255, 255, 0.92)',
                          color: 'var(--navy)',
                          fontSize: '11px',
                          fontWeight: 700,
                        }}
                      >
                        ⏱ {estimateReadingMinutes(post.content)} {t('phút', 'min')}
                      </span>
                    </Link>

                    <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <div style={{ fontSize: '12px', color: '#a7833e', fontWeight: 700, marginBottom: '8px' }}>
                        {post.date}
                      </div>

                      <h3
                        style={{
                          fontSize: '17px',
                          fontWeight: 800,
                          lineHeight: 1.4,
                          color: 'var(--navy)',
                          margin: '0 0 10px',
                        }}
                      >
                        <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p
                        style={{
                          fontSize: '13.5px',
                          color: 'var(--muted)',
                          lineHeight: 1.65,
                          margin: '0 0 18px',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {post.excerpt}
                      </p>

                      <div
                        style={{
                          marginTop: 'auto',
                          paddingTop: '14px',
                          borderTop: '1px solid #f0ece3',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '12.5px',
                        }}
                      >
                        <span style={{ color: 'var(--muted)', fontWeight: 600 }}>{post.author}</span>
                        <Link href={`/tin-tuc/${post.slug}`} style={{ color: 'var(--navy)', fontWeight: 800 }}>
                          {t('Đọc tiếp →', 'Read more →')}
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
