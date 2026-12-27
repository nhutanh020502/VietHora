'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BRAND_INFO } from '@/data/content';
import { useLanguage } from '@/lib/i18n';

export default function BookingProcessSection() {
  const { t } = useLanguage();

  const steps = [
    {
      step: '01',
      title: t('Chọn hành trình yêu thích', 'Choose Your Journey'),
      desc: t(
        'Khám phá các tuyến tour nội địa nổi bật hoặc gửi mong muốn về điểm đến, ngân sách và thời gian của bạn.',
        'Explore curated Vietnam domestic tours or share your preferred destinations, dates, and budget.'
      ),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      step: '02',
      title: t('Nhận tư vấn & báo giá', 'Tailored Consultation'),
      desc: t(
        'Đội ngũ VIEHORA phản hồi nhanh qua Zalo/Hotline, gợi ý lịch trình tối ưu và báo giá trọn gói minh bạch.',
        'Our travel advisors respond promptly via Zalo or phone with a clear itinerary and all-inclusive quote.'
      ),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      step: '03',
      title: t('Xác nhận & giữ chỗ', 'Confirm & Reserve'),
      desc: t(
        'Chốt dịch vụ lưu trú, phương tiện, bảo hiểm du lịch và nhận xác nhận lịch trình chi tiết trước ngày đi.',
        'Lock in vetted hotels, transport, and travel insurance with full pre-departure confirmation.'
      ),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
    {
      step: '04',
      title: t('Khởi hành trọn vẹn', 'Enjoy Every Moment'),
      desc: t(
        'Lên đường khám phá Việt Nam với hướng dẫn viên đồng hành tận tâm và hỗ trợ 24/7 suốt chuyến đi.',
        'Set off across Vietnam with dedicated local guides and 24/7 support throughout your trip.'
      ),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="vh-section">
      <div className="vh-section-header">
        <div>
          <p className="vh-eyebrow" style={{ color: '#7c5d1f', marginBottom: '6px' }}>
            {t('QUY TRÌNH ĐẶT TOUR ĐƠN GIẢN', 'SEAMLESS BOOKING JOURNEY')}
          </p>
          <h2 className="vh-section-title">
            {t('Lên kế hoạch', 'Plan your trip')} <em>{t('chỉ với 4 bước', 'in 4 easy steps')}</em>
          </h2>
        </div>
        <Link href="/category/trong-nuoc" className="vh-btn-navy-outline">
          {t('Khám phá lịch trình →', 'Explore itineraries →')}
        </Link>
      </div>

      {/* 4-Step Process Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
          gap: '18px',
        }}
      >
        {steps.map((item, idx) => (
          <motion.article
            key={item.step}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            style={{
              background: '#ffffff',
              border: '1px solid #e7e2d7',
              borderTop: '3px solid var(--gold)',
              borderRadius: '16px',
              padding: '24px 22px',
              position: 'relative',
              boxShadow: '0 10px 28px rgba(16, 43, 78, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #0e2038 0%, #1b3b64 100%)',
                  color: '#f4d58d',
                  display: 'grid',
                  placeItems: 'center',
                  boxShadow: '0 6px 14px rgba(14, 32, 56, 0.16)',
                }}
              >
                {item.icon}
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#d8ccb3',
                  lineHeight: 1,
                }}
              >
                {item.step}
              </span>
            </div>

            <h3
              style={{
                fontSize: '16.5px',
                fontWeight: 800,
                color: 'var(--navy)',
                margin: '4px 0 0',
                lineHeight: 1.35,
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                margin: 0,
                fontSize: '13.5px',
                color: '#475569',
                lineHeight: 1.65,
              }}
            >
              {item.desc}
            </p>
          </motion.article>
        ))}
      </div>

      {/* Custom Group / Corporate Tour Consultation Banner */}
      <div
        style={{
          marginTop: '24px',
          background: 'linear-gradient(125deg, #0b2039 0%, #14335a 65%, #1c4475 100%)',
          borderRadius: '18px',
          padding: '26px 28px',
          border: '1px solid rgba(200, 164, 93, 0.35)',
          boxShadow: '0 16px 36px rgba(11, 32, 57, 0.16)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          color: '#ffffff',
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: '#f4d58d',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            {t('THIẾT KẾ TOUR RIÊNG THEO YÊU CẦU', 'BESPOKE PRIVATE & GROUP TOURS')}
          </div>
          <h3 style={{ fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 800, margin: '0 0 6px', color: '#ffffff' }}>
            {t(
              'Bạn cần lịch trình riêng cho Gia đình, Nhóm bạn hay Doanh nghiệp?',
              'Need a custom itinerary for Family, Friends, or Corporate Team?'
            )}
          </h3>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.6 }}>
            {t(
              'Liên hệ ngay để nhận lịch trình cá nhân hóa miễn phí — linh hoạt ngày khởi hành, tiêu chuẩn khách sạn và thực đơn địa phương.',
              'Reach out for a free tailored itinerary — flexible departure dates, hotel tiers, and local dining options.'
            )}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <a
            href={BRAND_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vh-btn-gold"
            style={{ padding: '11px 20px' }}
          >
            {t('Tư vấn qua Zalo ↗', 'Chat on Zalo ↗')}
          </a>
          <a
            href={`tel:${BRAND_INFO.hotlineTel}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '11px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: 700,
            }}
          >
            📞 {BRAND_INFO.hotline}
          </a>
        </div>
      </div>
    </section>
  );
}
