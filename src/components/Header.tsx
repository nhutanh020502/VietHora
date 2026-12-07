'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BRAND_INFO } from '@/data/content';
import { ACTIVE_SEASONAL_THEME } from '@/config/seasonalTheme';
import { useLanguage } from '@/lib/i18n';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t: rawT } = useLanguage();
  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const activeLang = hydrated ? lang : 'vi';
  const t = (vi: string, en: string) => (hydrated ? rawT(vi, en) : vi);

  const navItems = (
    <ul className="vh-nav-list">
      <li className={pathname === '/' ? 'current-menu-item' : ''}>
        <Link href="/" onClick={closeMenu}>
          {t('Trang chủ', 'Home')}
        </Link>
      </li>
      <li className={pathname.startsWith('/gioi-thieu') ? 'current-menu-item' : ''}>
        <Link href="/gioi-thieu" onClick={closeMenu}>
          {t('Giới Thiệu', 'About Us')}
        </Link>
      </li>
      <li className={pathname.startsWith('/tin-tuc') ? 'current-menu-item' : ''}>
        <Link href="/tin-tuc" onClick={closeMenu}>
          {t('Cẩm Nang', 'Travel Guide')}
        </Link>
      </li>
      <li className={pathname.startsWith('/category/trong-nuoc') ? 'current-menu-item' : ''}>
        <Link href="/category/trong-nuoc" onClick={closeMenu}>
          {t('Tour Trong Nước', 'Domestic Tours')} <span className="vh-caret">▾</span>
        </Link>
        <ul className="sub-menu">
          <li>
            <Link href="/category/trong-nuoc" onClick={closeMenu}>
              {t('Tất cả Tour Trong Nước', 'All Vietnam Tours')}
            </Link>
          </li>
          <li>
            <Link href="/tim-kiem?q=Hà+Giang" onClick={closeMenu}>
              {t('Miền Bắc · Hà Giang – Sapa – Hạ Long', 'Northern Vietnam · Ha Giang – Sapa')}
            </Link>
          </li>
          <li>
            <Link href="/tim-kiem?q=Đà+Nẵng" onClick={closeMenu}>
              {t('Miền Trung · Đà Nẵng – Hội An – Huế', 'Central Vietnam · Da Nang – Hoi An')}
            </Link>
          </li>
          <li>
            <Link href="/tim-kiem?q=Phú+Quốc" onClick={closeMenu}>
              {t('Biển Đảo · Phú Quốc – Nha Trang', 'Islands · Phu Quoc – Nha Trang')}
            </Link>
          </li>
          <li>
            <Link href="/tim-kiem?q=Đà+Lạt" onClick={closeMenu}>
              {t('Tây Nguyên · Đà Lạt – Buôn Mê', 'Central Highlands · Da Lat')}
            </Link>
          </li>
        </ul>
      </li>
      <li className={pathname.startsWith('/category/gia-re') ? 'current-menu-item' : ''}>
        <Link href="/category/gia-re" onClick={closeMenu}>
          {t('Tour Giá Tốt', 'Best Deals')}
        </Link>
      </li>
      <li className={pathname.startsWith('/ve-may-bay') ? 'current-menu-item' : ''}>
        <Link href="/ve-may-bay" onClick={closeMenu}>
          {t('Vé Máy Bay', 'Flights')}
        </Link>
      </li>
    </ul>
  );

  return (
    <header className="vh-header-wrap vh-single-header">
      <div className="container vh-single-header-inner">
        <Link
          href="/"
          className="vh-brand"
          aria-label="VIEHORA TRAVEL"
          onClick={closeMenu}
          style={{
            position: 'relative',
            background: '#ffffff',
            padding: '5px 12px',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.14)',
          }}
        >
          {ACTIVE_SEASONAL_THEME === 'noel' && (
            <svg
              className="vh-logo-santa-hat"
              viewBox="0 0 48 40"
              width="30"
              height="25"
              aria-hidden="true"
            >
              <path d="M8 29 C10 14 23 5 39 10 C32 14 33 23 35 29 Z" fill="#b91c1c" />
              <circle cx="40" cy="11" r="4.8" fill="#ffffff" />
              <rect x="4" y="27" width="34" height="8" rx="4" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            </svg>
          )}
          <img
            src="/assets/img/viehora-logo.jpg"
            alt="VIEHORA TRAVEL Logo"
            style={{
              height: '42px',
              width: 'auto',
              objectFit: 'contain',
            }}
          />
        </Link>

        <nav className="vh-desktop-nav" aria-label="Main Navigation">
          {navItems}
        </nav>

        <div className="vh-header-actions">
          {/* Language Switcher VI | EN */}
          <div
            role="group"
            aria-label="Chọn ngôn ngữ / Select language"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: '999px',
              padding: '3px',
              gap: '2px',
            }}
          >
            <button
              type="button"
              onClick={() => setLang('vi')}
              style={{
                border: 'none',
                borderRadius: '999px',
                padding: '4px 9px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
                background: activeLang === 'vi' ? 'var(--gold)' : 'transparent',
                color: activeLang === 'vi' ? '#0e2038' : '#e2e8f0',
                transition: 'all 0.2s ease',
              }}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              style={{
                border: 'none',
                borderRadius: '999px',
                padding: '4px 9px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
                background: activeLang === 'en' ? 'var(--gold)' : 'transparent',
                color: activeLang === 'en' ? '#0e2038' : '#e2e8f0',
                transition: 'all 0.2s ease',
              }}
            >
              EN
            </button>
          </div>

          <a
            href={`tel:${BRAND_INFO.hotlineTel}`}
            className="vh-btn-navy-outline desktop-only"
            style={{
              padding: '8px 14px',
              color: '#ffffff',
              borderColor: 'rgba(255, 255, 255, 0.35)',
              background: 'rgba(255, 255, 255, 0.06)',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {BRAND_INFO.hotline}
          </a>

          <a href={BRAND_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className="vh-btn-gold desktop-only" style={{ padding: '9px 16px' }}>
            {t('Zalo Tư Vấn', 'Zalo Chat')}
          </a>

          <button
            type="button"
            className="vh-mobile-btn"
            aria-label="Mở menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <nav className={`vh-nav-strip vh-mobile-drawer ${mobileOpen ? 'is-active' : ''}`} aria-label="Mobile Navigation">
        <div className="container">
          {navItems}
          <div className="vh-mobile-drawer-actions">
            <a href={`tel:${BRAND_INFO.hotlineTel}`} className="vh-btn-navy-outline">
              {BRAND_INFO.hotline}
            </a>
            <a href={BRAND_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className="vh-btn-gold">
              {t('Zalo Tư Vấn', 'Zalo Chat')}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
