'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BRAND_INFO } from '@/data/content';
import { useSeasonalTheme } from '@/lib/themeStore';
import { useLanguage } from '@/lib/i18n';
import NoelFooterVillage from './noel/NoelFooterVillage';
import TetFooterScene from './tet/TetFooterScene';

export default function Footer() {
  const { t } = useLanguage();
  const { theme } = useSeasonalTheme();

  return (
    <>
      {theme === 'noel' && <NoelFooterVillage />}
      {theme === 'tet' && <TetFooterScene />}
      <footer
      id="colophon"
      style={{
        background: 'var(--navy-footer)',
        color: '#cbd5e1',
        padding: '64px 0 28px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
          }}
        >
          <div>
            <Link
              href="/"
              aria-label="VIEHORA TRAVEL"
              style={{ display: 'inline-block', marginBottom: '16px', background: '#ffffff', padding: '8px 14px', borderRadius: '10px' }}
            >
              <Image
                src="/assets/img/viehora-logo.jpg"
                alt="VIEHORA TRAVEL Logo"
                width={87}
                height={58}
                style={{ height: '58px', width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: '#9fb0c4', margin: '0 0 18px' }}>
              <strong>{BRAND_INFO.legalName}</strong> — VIEHORA TRAVEL (Beyond Every Horizon).{' '}
              {t(
                'Chuyên phục vụ các tour du lịch nội địa: Khám phá, trải nghiệm & văn hóa.',
                'Specializing in Vietnam domestic tours: Discovery, authentic experiences & local culture.'
              )}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '11px', letterSpacing: '0.14em', color: 'var(--gold)', fontWeight: 700 }}>
              <a href={`mailto:${BRAND_INFO.email}`}>EMAIL ↗</a>
              <a href={`tel:${BRAND_INFO.hotlineTel}`}>HOTLINE ↗</a>
              <a href={`tel:${BRAND_INFO.consultPhoneTel}`}>{t('TƯ VẤN', 'CONSULT')} ↗</a>
              <a href={BRAND_INFO.zaloUrl} target="_blank" rel="noopener noreferrer">
                ZALO ↗
              </a>
              <a href={BRAND_INFO.facebookUrl} target="_blank" rel="noopener noreferrer">
                FACEBOOK ↗
              </a>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: 'var(--gold)', fontWeight: 700, marginBottom: '16px' }}>
              {t('THÔNG TIN LIÊN HỆ', 'CONTACT INFO')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.12em' }}>HOTLINE</div>
                <a href={`tel:${BRAND_INFO.hotlineTel}`} style={{ color: '#ffffff', fontWeight: 700 }}>
                  {BRAND_INFO.hotline}
                </a>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.12em' }}>
                  {t('SĐT TƯ VẤN', 'CONSULTATION')}
                </div>
                <a href={`tel:${BRAND_INFO.consultPhoneTel}`} style={{ color: '#ffffff', fontWeight: 700 }}>
                  {BRAND_INFO.consultPhone}
                </a>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.12em' }}>EMAIL</div>
                <a href={`mailto:${BRAND_INFO.email}`} style={{ color: '#ffffff' }}>
                  {BRAND_INFO.email}
                </a>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.12em' }}>FACEBOOK</div>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  Fanpage VIEHORA TRAVEL ↗
                </a>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.12em' }}>ADDRESS</div>
                <div style={{ color: '#e2e8f0' }}>{BRAND_INFO.address}</div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: 'var(--gold)', fontWeight: 700, marginBottom: '16px' }}>
              {t('DỊCH VỤ & KHÁM PHÁ', 'SERVICES & EXPLORE')}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li>
                <Link href="/category/trong-nuoc">{t('Tour Du Lịch Trong Nước', 'Vietnam Domestic Tours')}</Link>
              </li>
              <li>
                <Link href="/category/gia-re">{t('Tour Giá Tốt Cuối Tuần', 'Weekend Best Deals')}</Link>
              </li>
              <li>
                <Link href="/ve-may-bay">{t('Vé Máy Bay Nội Địa', 'Domestic Flight Tickets')}</Link>
              </li>
              <li>
                <Link href="/gioi-thieu">{t('Giới Thiệu VIEHORA', 'About VIEHORA TRAVEL')}</Link>
              </li>
              <li>
                <Link href="/tin-tuc">{t('Cẩm Nang Du Lịch Việt Nam', 'Vietnam Travel Guide')}</Link>
              </li>
            </ul>
          </div>

          <div>
            <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: 'var(--gold)', fontWeight: 700, marginBottom: '16px' }}>
              {t('KẾT NỐI FANPAGE', 'FACEBOOK FANPAGE')}
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '14px',
                overflow: 'hidden',
                boxShadow: '0 14px 32px rgba(4, 12, 24, 0.35)',
                width: '100%',
                maxWidth: '340px',
              }}
            >
              {/* Fanpage Cover Banner */}
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', position: 'relative', height: '104px', overflow: 'hidden' }}
              >
                <Image
                  src="/assets/img/viehora-banner.jpg"
                  alt="Fanpage VIEHORA TRAVEL Cover"
                  width={340}
                  height={126}
                  sizes="340px"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(10,25,47,0.12) 0%, rgba(10,25,47,0.72) 100%)',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: '#1158b8',
                    color: '#ffffff',
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                    boxShadow: '0 2px 8px rgba(17, 88, 184, 0.45)',
                  }}
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  Facebook
                </span>
              </a>

              {/* Profile Header (Avatar + Page Name) */}
              <div style={{ padding: '0 14px 14px', position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', marginTop: '-26px', marginBottom: '10px' }}>
                  <a
                    href={BRAND_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '12px',
                      background: '#ffffff',
                      padding: '4px',
                      border: '2px solid #1877f2',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.32)',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Image
                      src="/assets/img/viehora-logo.jpg"
                      alt="VIEHORA TRAVEL Avatar"
                      width={46}
                      height={46}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </a>
                  <div style={{ minWidth: 0, paddingBottom: '2px' }}>
                    <a
                      href={BRAND_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '14px',
                        lineHeight: 1.25,
                      }}
                    >
                      <span>VIEHORA TRAVEL</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#38bdf8" aria-hidden="true">
                        <path d="M12 2l2.39 1.65 2.89-.25 1.15 2.66 2.66 1.15-.25 2.89L22 12l-1.16 1.9.25 2.89-2.66 1.15-1.15 2.66-2.89-.25L12 22l-2.39-1.65-2.89.25-1.15-2.66-2.66-1.15.25-2.89L2 12l1.16-1.9-.25-2.89 2.66-1.15 1.15-2.66 2.89.25L12 2zm-1.1 13.7l5.3-5.3-1.4-1.4-3.9 3.88-1.8-1.78-1.4 1.4 3.2 3.2z" />
                      </svg>
                    </a>
                    <div style={{ fontSize: '11.5px', color: '#9fb0c4', marginTop: '2px' }}>
                      {t('Du lịch & Lữ hành · Việt Nam', 'Travel Agency · Vietnam')}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '12px', lineHeight: 1.5, color: '#cbd5e1', margin: '0 0 12px' }}>
                  {t(
                    'Cập nhật lịch khởi hành, ưu đãi tour nội địa và cẩm nang khám phá Việt Nam mỗi ngày.',
                    'Daily Vietnam tour updates, seasonal offers & travel stories.'
                  )}
                </p>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={BRAND_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: '#1158b8',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontWeight: 700,
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3v11z" />
                    </svg>
                    {t('Theo dõi Trang', 'Follow Page')}
                  </a>
                  <a
                    href="https://m.me/61596868471788"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontWeight: 700,
                    }}
                  >
                    💬 {t('Nhắn tin', 'Message')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '44px',
            paddingTop: '18px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '11px',
            letterSpacing: '0.08em',
            color: '#8191a3',
          }}
        >
          <span>© 2026 VIEHORA TRAVEL. ALL RIGHTS RESERVED.</span>
          <span>{t('Beyond Every Horizon – Chạm đến mọi chân trời.', 'Beyond Every Horizon – Every journey, a story.')}</span>
        </div>
      </div>
    </footer>
    </>
  );
}
