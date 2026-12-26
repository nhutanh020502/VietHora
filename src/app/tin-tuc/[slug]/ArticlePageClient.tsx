'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { estimateReadingMinutes, useArticles } from '@/lib/articleStore';
import { useLanguage } from '@/lib/i18n';

export default function ArticlePageClient() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const { articles, hydrated } = useArticles();
  const { t } = useLanguage();

  const article = articles.find((a) => a.slug === slug);
  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);

  if (!article && hydrated) {
    return (
      <main className="container" style={{ maxWidth: '820px', padding: '72px 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '26px', color: 'var(--navy)', marginBottom: '12px' }}>
          {t('Không tìm thấy bài viết này', 'Article not found')}
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
          {t('Bài viết có thể đã bị xóa hoặc thay đổi đường dẫn.', 'This article may have been removed or moved.')}
        </p>
        <Link href="/tin-tuc" className="vh-btn-gold">
          ← {t('Quay lại Cẩm Nang', 'Back to Travel Guide')}
        </Link>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="container" style={{ maxWidth: '860px', padding: '64px 0', textAlign: 'center', color: 'var(--muted)' }}>
        {t('Đang tải bài viết...', 'Loading article...')}
      </main>
    );
  }

  const readMins = estimateReadingMinutes(article.content);
  const catLabel =
    article.category === 'cam-nang-du-lich' ? t('Cẩm nang du lịch', 'Travel Guide') : t('Tin tức & Xu hướng', 'News & Trends');

  return (
    <div style={{ background: '#f6f4ef', paddingBottom: '80px' }}>
      <section
        style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #0d2038 0%, #163357 100%)',
          color: '#ffffff',
          padding: '44px 0 96px',
        }}
      >
        <div className="container" style={{ maxWidth: '920px' }}>
          <nav
            style={{
              fontSize: '12.5px',
              color: '#cbd5e1',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/" style={{ color: '#e5c174', fontWeight: 700 }}>
              {t('Trang chủ', 'Home')}
            </Link>
            <span>/</span>
            <Link href="/tin-tuc" style={{ color: '#e5c174', fontWeight: 700 }}>
              {t('Cẩm nang du lịch', 'Travel Guide')}
            </Link>
            <span>/</span>
            <span style={{ opacity: 0.85 }}>{catLabel}</span>
          </nav>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: '999px',
                background: 'rgba(229, 193, 116, 0.18)',
                border: '1px solid rgba(229, 193, 116, 0.45)',
                color: '#f4d58d',
                fontSize: '11.5px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {catLabel}
            </span>
            <span style={{ fontSize: '12.5px', color: '#cbd5e1' }}>
              ⏱ {readMins} {t('phút đọc', 'min read')}
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(26px, 3.6vw, 40px)',
              fontWeight: 800,
              lineHeight: 1.25,
              color: '#ffffff',
              margin: '0 0 16px',
            }}
          >
            {article.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13.5px', color: '#cbd5e1' }}>
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(229, 193, 116, 0.2)',
                color: '#f4d58d',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
              }}
            >
              V
            </span>
            <span>
              {t('Đăng bởi', 'By')} <strong style={{ color: '#ffffff' }}>{article.author}</strong> · {article.date}
            </span>
          </div>
        </div>
      </section>

      <main className="container" style={{ maxWidth: '920px', marginTop: '-64px', position: 'relative', zIndex: 2 }}>
        <article
          style={{
            background: '#ffffff',
            borderRadius: '22px',
            overflow: 'hidden',
            border: '1px solid #e5dfd3',
            boxShadow: '0 22px 54px rgba(14, 32, 56, 0.1)',
          }}
        >
          <div style={{ width: '100%', maxHeight: '460px', overflow: 'hidden' }}>
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              style={{ width: '100%', height: '100%', maxHeight: '460px', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div style={{ padding: 'clamp(24px, 4vw, 48px)' }}>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 600,
                lineHeight: 1.7,
                color: 'var(--navy)',
                paddingLeft: '18px',
                borderLeft: '4px solid var(--gold)',
                margin: '0 0 28px',
              }}
            >
              {article.excerpt}
            </p>

            <div
              style={{
                fontSize: '16px',
                color: '#1e293b',
                lineHeight: 1.9,
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              {article.content.map((paragraph, i) => (
                <p key={i} style={{ margin: 0 }}>
                  {paragraph}
                </p>
              ))}
            </div>

            {article.seoKeywords && article.seoKeywords.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '28px', paddingTop: '18px', borderTop: '1px solid #f0ece3' }}>
                {article.seoKeywords.map((kw, idx) => (
                  <span
                    key={`${kw}-${idx}`}
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--navy)',
                      background: '#f1f5f9',
                      padding: '4px 11px',
                      borderRadius: '999px',
                    }}
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            )}

            <div
              style={{
                marginTop: '34px',
                padding: '24px 26px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #11243d 0%, #1c3a61 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: '#e5c174' }}>
                  VIEHORA TRAVEL · {t('GỢI Ý HÀNH TRÌNH', 'TAILORED TOURS')}
                </div>
                <div style={{ fontSize: '18px', fontWeight: 800, marginTop: '4px' }}>
                  {t('Muốn trải nghiệm điểm đến này trọn gói?', 'Ready to experience this destination?')}
                </div>
              </div>
              <Link href="/category/trong-nuoc" className="vh-btn-gold">
                {t('Xem Tour Đang Mở Bán →', 'Explore Vietnam Tours →')}
              </Link>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section style={{ marginTop: '48px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--navy)', margin: 0 }}>
                {t('Bài viết liên quan', 'Related Stories')}
              </h2>
              <Link href="/tin-tuc" style={{ fontSize: '13px', fontWeight: 700, color: '#a7833e' }}>
                {t('Xem tất cả →', 'View all →')}
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/tin-tuc/${item.slug}`}
                  style={{
                    background: '#ffffff',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    border: '1px solid #e5dfd3',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: '14px 16px' }}>
                    <div style={{ fontSize: '11.5px', color: '#a7833e', fontWeight: 700, marginBottom: '5px' }}>
                      {item.date}
                    </div>
                    <div style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.4 }}>
                      {item.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
