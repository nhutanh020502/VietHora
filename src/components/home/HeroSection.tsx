'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getLocalizedTour } from '@/data/tours';
import { useTours } from '@/lib/tourStore';
import { useLanguage } from '@/lib/i18n';

export default function HeroSection() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { tours } = useTours();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [startPoint, setStartPoint] = useState('');
  const [startDate, setStartDate] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [durationRange, setDurationRange] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (cat) params.set('cat', cat);
    if (startPoint) params.set('start_point', startPoint);
    if (startDate) params.set('start_date', startDate);
    if (priceRange) params.set('price_range', priceRange);
    if (durationRange) params.set('duration_range', durationRange);
    router.push(`/tim-kiem${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const instantMatches = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    if (!keyword) return [];
    return tours.filter(
      (tour) =>
        tour.title.toLowerCase().includes(keyword) ||
        (tour.titleEn && tour.titleEn.toLowerCase().includes(keyword)) ||
        tour.destination.toLowerCase().includes(keyword) ||
        tour.startPoint.toLowerCase().includes(keyword)
    )
      .slice(0, 5)
      .map((tour) => getLocalizedTour(tour, lang));
  }, [q, lang, tours]);

  const quickChips = [
    { label: t('🏔️ Hà Giang – Sapa', '🏔️ Ha Giang – Sapa'), href: '/tim-kiem?q=H%C3%A0+Giang' },
    { label: t('🏝️ Phú Quốc', '🏝️ Phu Quoc'), href: '/tim-kiem?q=Ph%C3%BA+Qu%E1%BB%91c' },
    { label: t('🏮 Đà Nẵng – Hội An', '🏮 Da Nang – Hoi An'), href: '/tim-kiem?q=%C4%90%C3%A0+N%E1%BA%B5ng' },
    { label: t('🌲 Đà Lạt', '🌲 Da Lat'), href: '/tim-kiem?q=%C4%90%C3%A0+L%E1%BA%A1t' },
    { label: t('💸 Dưới 5 triệu', '💸 Under 5M VND'), href: '/tim-kiem?price_range=under_5m' },
  ];

  return (
    <section
      className="vh-hero-banner-section"
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #eef6ff 0%, #f8fafc 72%, var(--cream) 100%)',
        paddingTop: '20px',
        paddingBottom: '12px',
      }}
    >
      {/* Clean Official Namecard Banner on Airy Light Background */}
      <div className="container">
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 48px rgba(20, 44, 76, 0.12)',
            border: '1px solid #e2e8f0',
            background: '#ffffff',
            aspectRatio: '1600 / 595',
          }}
        >
          <Image
            src="/assets/img/viehora-banner.jpg"
            alt="VIEHORA TRAVEL — Chuyên phục vụ các tour du lịch nội địa"
            width={1600}
            height={595}
            priority
            fetchPriority="high"
            sizes="(max-width: 1280px) 100vw, 1240px"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>
      </div>

      {/* Search & Filter Bar cleanly separated below the banner */}
      <div className="container" style={{ marginTop: '18px', position: 'relative', zIndex: 20, marginBottom: '4px' }}>
        <form role="search" className="vh-search-card" style={{ margin: '0 auto' }} onSubmit={handleSearch}>
          <div className="vh-search-row" style={{ position: 'relative' }}>
            <input
              type="search"
              className="vh-search-input"
              aria-label={t('Nhập điểm đến Việt Nam hoặc từ khóa tìm kiếm', 'Search Vietnam destinations or tour keywords')}
              placeholder={t(
                'Bạn muốn đi đâu ở Việt Nam? (Hà Giang, Đà Nẵng, Phú Quốc, Đà Lạt...)',
                'Where in Vietnam would you like to go? (Ha Giang, Da Nang, Phu Quoc, Da Lat...)'
              )}
              value={q}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setQ(e.target.value)}
            />
            <button
              type="button"
              className="vh-btn-navy-outline"
              onClick={() => setShowAdvanced((prev) => !prev)}
            >
              {t('Lọc chi tiết', 'Filters')} {showAdvanced ? '▴' : '▾'}
            </button>
            <button type="submit" className="vh-btn-gold">
              {t('Tìm Kiếm Tour', 'Search Tours')}
            </button>

            {searchFocused && instantMatches.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  right: 0,
                  background: '#ffffff',
                  border: '1px solid var(--border)',
                  borderRadius: '14px',
                  boxShadow: '0 22px 48px rgba(14, 32, 56, 0.18)',
                  padding: '8px',
                  zIndex: 50,
                  textAlign: 'left',
                }}
              >
                {instantMatches.map((tour) => (
                  <Link
                    key={tour.slug}
                    href={`/tour/${tour.slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      transition: 'background 0.15s ease',
                    }}
                  >
                    <img
                      src={tour.image}
                      alt={tour.title}
                      style={{ width: '48px', height: '38px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          color: 'var(--navy)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {tour.title}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--muted)' }}>
                        {tour.duration} · {tour.startPoint}
                      </div>
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#b45309', whiteSpace: 'nowrap' }}>
                      {tour.priceNew}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--muted)', marginRight: '2px' }}>
              {t('Gợi ý nhanh:', 'Quick picks:')}
            </span>
            {quickChips.map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--navy)',
                  background: 'rgba(20, 44, 76, 0.06)',
                  border: '1px solid rgba(20, 44, 76, 0.1)',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  transition: 'all 0.15s ease',
                }}
              >
                {chip.label}
              </Link>
            ))}
          </div>

          {showAdvanced && (
            <div className="vh-advanced-panel">
              <div>
                <label className="vh-filter-label">Dòng tour</label>
                <select className="vh-filter-select" value={cat} onChange={(e) => setCat(e.target.value)}>
                  <option value="">Tất cả Tour Trong Nước</option>
                  <option value="trong-nuoc">Tour Trong Nước</option>
                  <option value="gia-re">Tour Giá Tốt</option>
                </select>
              </div>
              <div>
                <label className="vh-filter-label">Điểm khởi hành</label>
                <select className="vh-filter-select" value={startPoint} onChange={(e) => setStartPoint(e.target.value)}>
                  <option value="">Tất cả điểm đi</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Cần Thơ">Cần Thơ</option>
                </select>
              </div>
              <div>
                <label className="vh-filter-label">Thời gian khởi hành</label>
                <select className="vh-filter-select" value={startDate} onChange={(e) => setStartDate(e.target.value)}>
                  <option value="">Tất cả thời gian</option>
                  <option value="Hàng tuần">Hàng tuần</option>
                  <option value="Tháng 11">Tháng 11</option>
                  <option value="Tháng 12">Tháng 12</option>
                </select>
              </div>
              <div>
                <label className="vh-filter-label">Mức giá</label>
                <select className="vh-filter-select" value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                  <option value="">Tất cả mức giá</option>
                  <option value="under_5m">Dưới 5 triệu</option>
                  <option value="5m_15m">5 triệu - 15 triệu</option>
                  <option value="15m_30m">Trên 15 triệu</option>
                </select>
              </div>
              <div>
                <label className="vh-filter-label">Số ngày đi</label>
                <select className="vh-filter-select" value={durationRange} onChange={(e) => setDurationRange(e.target.value)}>
                  <option value="">Tất cả</option>
                  <option value="1_3_days">1 - 3 ngày</option>
                  <option value="4_7_days">4 - 7 ngày</option>
                  <option value="over_7_days">Trên 7 ngày</option>
                </select>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
