import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import SeasonalOverlay from '@/components/SeasonalOverlay';
import { LanguageProvider } from '@/lib/i18n';
import { SeasonalThemeProvider } from '@/lib/themeStore';

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VIEHORA TRAVEL | Beyond Every Horizon — Tour Du Lịch & Visa Trọn Gói',
  description:
    'VIEHORA TRAVEL - Beyond Every Horizon. Khám phá Việt Nam và thế giới qua những hành trình an toàn, gần gũi và bền vững.',
  icons: {
    icon: '/assets/img/viehora-logo.jpg',
    apple: '/assets/img/viehora-logo.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-theme="none" suppressHydrationWarning className={beVietnamPro.variable}>
      <body>
        <SeasonalThemeProvider>
          <LanguageProvider>
            <SeasonalOverlay slot="global" />
            <Suspense fallback={null}>
              <Header />
            </Suspense>
            <SeasonalOverlay slot="below-header" />
            <div id="page" className="site-main-content">
              {children}
            </div>
            <Footer />
            <FloatingContact />
          </LanguageProvider>
        </SeasonalThemeProvider>
      </body>
    </html>
  );
}
