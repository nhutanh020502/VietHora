'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BRAND_INFO } from '@/data/content';
import { useSeasonalTheme } from '@/lib/themeStore';
import { useLanguage } from '@/lib/i18n';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const phoneMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { lang, setLang, t: rawT } = useLanguage();
  const { theme } = useSeasonalTheme();
  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!phoneMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (phoneMenuRef.current && !phoneMenuRef.current.contains(e.target as Node)) {
        setPhoneMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhoneMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [phoneMenuOpen]);

  const activeLang = hydrated ? lang : 'vi';
  const activeTheme = hydrated ? theme : 'none';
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
          {activeTheme === 'noel' && (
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
          {activeTheme === 'tet' && (
            <svg
              className="vh-logo-santa-hat"
              viewBox="0 0 36 36"
              width="28"
              height="28"
              aria-hidden="true"
              style={{ top: '-10px', left: '-10px', transform: 'rotate(-8deg)' }}
            >
              <g transform="translate(18,18)">
                <ellipse cx="0" cy="-9" rx="5" ry="7" fill="#facc15" stroke="#b45309" strokeWidth="0.8" />
                <ellipse cx="0" cy="-9" rx="5" ry="7" fill="#fde047" stroke="#b45309" strokeWidth="0.8" transform="rotate(72)" />
                <ellipse cx="0" cy="-9" rx="5" ry="7" fill="#facc15" stroke="#b45309" strokeWidth="0.8" transform="rotate(144)" />
                <ellipse cx="0" cy="-9" rx="5" ry="7" fill="#fde047" stroke="#b45309" strokeWidth="0.8" transform="rotate(216)" />
                <ellipse cx="0" cy="-9" rx="5" ry="7" fill="#facc15" stroke="#b45309" strokeWidth="0.8" transform="rotate(288)" />
                <circle cx="0" cy="0" r="3.4" fill="#dc2626" />
              </g>
            </svg>
          )}
          <Image
            src="/assets/img/viehora-logo.jpg"
            alt="VIEHORA TRAVEL Logo"
            width={63}
            height={42}
            priority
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

          <div ref={phoneMenuRef} className="desktop-only" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setPhoneMenuOpen((prev) => !prev)}
              aria-expanded={phoneMenuOpen}
              aria-haspopup="menu"
              className="vh-btn-navy-outline"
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
              <span className="vh-caret" style={{ marginLeft: '2px' }}>▾</span>
            </button>

            {phoneMenuOpen && (
              <div
                role="menu"
                aria-label={t('Số điện thoại liên hệ', 'Contact numbers')}
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  minWidth: '216px',
                  background: '#0e2038',
                  border: '1px solid rgba(201, 169, 98, 0.45)',
                  borderRadius: '12px',
                  padding: '6px',
                  boxShadow: '0 14px 32px rgba(10, 22, 40, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  zIndex: 80,
                }}
              >
                <a
                  href={`tel:${BRAND_INFO.hotlineTel}`}
                  role="menuitem"
                  onClick={() => setPhoneMenuOpen(false)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase' }}>
                    Hotline
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>{BRAND_INFO.hotline}</span>
                </a>
                <a
                  href={`tel:${BRAND_INFO.consultPhoneTel}`}
                  role="menuitem"
                  onClick={() => setPhoneMenuOpen(false)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase' }}>
                    {t('SĐT Tư Vấn', 'Consultation')}
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>{BRAND_INFO.consultPhone}</span>
                </a>
              </div>
            )}
          </div>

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
              Hotline: {BRAND_INFO.hotline}
            </a>
            <a href={`tel:${BRAND_INFO.consultPhoneTel}`} className="vh-btn-navy-outline">
              {t('Tư vấn', 'Consult')}: {BRAND_INFO.consultPhone}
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
