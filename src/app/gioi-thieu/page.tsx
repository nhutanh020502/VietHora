'use client';

import Link from 'next/link';
import WaveBackdrop from '@/components/WaveBackdrop';
import { BRAND_INFO } from '@/data/content';
import { useLanguage } from '@/lib/i18n';

export default function AboutPage() {
  const { t } = useLanguage();

  const stats = [
    { number: '2.500+', label: t('Khách hàng đồng hành', 'Happy Travelers') },
    { number: '50+', label: t('Điểm đến Việt Nam', 'Vietnam Destinations') },
    { number: '4.9/5', label: t('Đánh giá hài lòng', 'Guest Rating') },
    { number: '24/7', label: t('Tư vấn & Hỗ trợ', 'Support') },
  ];

  const brandApplications = [
    {
      title: t('Văn phòng phẩm & Hồ sơ', 'Stationery & Proposals'),
      desc: t('Bìa hồ sơ năng lực, báo giá tour, chương trình tour, hợp đồng và thư chào dịch vụ.', 'Company profile covers, tour quotations, itineraries, contracts & proposals.'),
    },
    {
      title: t('Truyền thông số', 'Digital Media'),
      desc: t('Website, Facebook, TikTok, ảnh đại diện, ảnh bìa và nội dung giới thiệu sản phẩm.', 'Website, Facebook, TikTok, brand avatars, cover banners & product stories.'),
    },
    {
      title: t('Ấn phẩm tour', 'Tour Collateral'),
      desc: t('Voucher, bảng tên đoàn, thẻ đeo, bảng đón khách, standee và mã QR chương trình.', 'Travel vouchers, group nameboards, lanyards, welcome signs, standees & QR codes.'),
    },
    {
      title: t('Hoạt động thực địa', 'On-site Operations'),
      desc: t('Đồng phục hoặc áo nhận diện nhân sự, bảng check-in và vật phẩm sự kiện.', 'Staff uniforms, check-in backdrops & team-building / gala event items.'),
    },
  ];

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 10% 6%, rgba(115, 168, 212, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 28%, rgba(184, 148, 79, 0.08) 0%, transparent 38%), radial-gradient(circle at 82% 58%, rgba(115, 168, 212, 0.06) 0%, transparent 38%), radial-gradient(circle at 15% 78%, rgba(184, 148, 79, 0.06) 0%, transparent 42%), linear-gradient(180deg, #ebe7de 0%, #e4dfd4 55%, #e8e3d8 100%)',
      }}
    >
      {/* Subtle Paper Dot-Grid Texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(20, 44, 76, 0.035) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Subtle Wave & Delicate Travel Line Art Backdrop (Top, Middle, Bottom) */}
      <WaveBackdrop variant="blue" />

      {/* Top Compass & Flight Arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        style={{
          position: 'absolute',
          top: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1200px',
          height: '600px',
          pointerEvents: 'none',
          opacity: 0.16,
          zIndex: 0,
        }}
      >
        <circle cx="1050" cy="140" r="190" fill="none" stroke="#b8944f" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="1050" cy="140" r="130" fill="none" stroke="#142c4c" strokeWidth="0.8" strokeDasharray="2 5" />
        <path d="M 1050 95 L 1050 185 M 1005 140 L 1095 140" stroke="#b8944f" strokeWidth="0.8" opacity="0.7" />
        <circle cx="140" cy="420" r="170" fill="none" stroke="#73a8d4" strokeWidth="1" strokeDasharray="5 7" />
        <path
          d="M 80 180 Q 420 40 820 170"
          fill="none"
          stroke="#73a8d4"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path d="M 822 170 L 808 164 L 812 170 L 807 176 Z" fill="#142c4c" opacity="0.65" />
      </svg>

      {/* Mid-Page Sweeping Waves & Topographic Contour Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: '38%',
          left: 0,
          width: '100%',
          height: '720px',
          pointerEvents: 'none',
          opacity: 0.15,
          zIndex: 0,
        }}
      >
        <path
          d="M-60,210 C260,90 540,330 920,190 C1180,95 1340,180 1500,120"
          fill="none"
          stroke="#73a8d4"
          strokeWidth="1.5"
        />
        <path
          d="M-60,245 C290,130 570,365 950,225 C1210,130 1370,215 1500,155"
          fill="none"
          stroke="#b8944f"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <path
          d="M-40,560 C320,450 660,660 1040,520 C1280,430 1390,500 1500,460"
          fill="none"
          stroke="#b8944f"
          strokeWidth="1.2"
        />
        <circle cx="180" cy="360" r="145" fill="none" stroke="#142c4c" strokeWidth="0.7" strokeDasharray="3 6" />
        <circle cx="1290" cy="480" r="160" fill="none" stroke="#73a8d4" strokeWidth="0.9" strokeDasharray="4 6" />
      </svg>

      {/* Lower Flight Path & Compass Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        style={{
          position: 'absolute',
          bottom: '180px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1200px',
          height: '400px',
          pointerEvents: 'none',
          opacity: 0.14,
          zIndex: 0,
        }}
      >
        <path
          d="M 120 300 Q 560 110 1060 240"
          fill="none"
          stroke="#b8944f"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <path d="M 1062 240 L 1048 234 L 1052 240 L 1047 246 Z" fill="#b8944f" />
        <circle cx="120" cy="300" r="5" fill="#142c4c" opacity="0.5" />
        <circle cx="120" cy="300" r="14" fill="none" stroke="#142c4c" strokeWidth="0.8" />
      </svg>

      <main className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '44px', paddingBottom: '72px' }}>
        {/* 1. Về Doanh Nghiệp (Single unified heading above banner, text + stats cleanly below) */}
        <section style={{ marginBottom: '64px' }}>
          <div style={{ textAlign: 'center', maxWidth: '920px', margin: '0 auto 24px' }}>
            <p className="vh-eyebrow" style={{ color: '#947438', marginBottom: '8px' }}>
              {t('HỒ SƠ NĂNG LỰC · VỀ DOANH NGHIỆP', 'COMPANY PROFILE · ABOUT US')}
            </p>
            <h1 className="vh-section-title" style={{ fontSize: 'clamp(28px, 3.6vw, 38px)', marginBottom: '8px' }}>
              VIEHORA TRAVEL — <em>{t('Chân Trời Viên Mãn', 'Beyond Every Horizon')}</em>
            </h1>
            <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--muted)', fontWeight: 600 }}>
              {BRAND_INFO.legalName}
            </p>
          </div>

          <div
            style={{
              maxWidth: '980px',
              margin: '0 auto 32px',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 16px 38px rgba(20, 44, 76, 0.12)',
              border: '1px solid var(--border)',
            }}
          >
            <img src="/assets/img/viehora-banner.jpg" alt="VIEHORA TRAVEL" style={{ width: '100%', height: 'auto' }} />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '28px',
              marginBottom: '28px',
            }}
          >
            <p style={{ fontSize: '15.5px', color: 'var(--ink)', lineHeight: 1.85, margin: 0 }}>
              {t(
                'VIEHORA TRAVEL là doanh nghiệp mô phỏng hoạt động trong lĩnh vực kinh doanh dịch vụ lữ hành nội địa, được xây dựng với định hướng phát triển các hành trình khám phá Việt Nam dành cho khách lẻ, khách đoàn, nhóm bạn trẻ, gia đình trẻ và khách hàng doanh nghiệp.',
                'VIEHORA TRAVEL operates in the domestic travel sector, dedicated to crafting Vietnam discovery journeys for individual travelers, youth groups, young families, and corporate clients.'
              )}
            </p>
            <p style={{ fontSize: '15.5px', color: 'var(--muted)', lineHeight: 1.85, margin: 0 }}>
              {t(
                'Với tinh thần "Beyond Every Horizon – Chạm đến mọi chân trời", chúng tôi thiết kế những chuyến đi có tổ chức, giàu trải nghiệm (tham quan, nghỉ dưỡng, team building, gala dinner và trải nghiệm văn hóa) phù hợp nhu cầu thực tế của từng nhóm khách.',
                'Guided by "Beyond Every Horizon", we design well-organized, experience-rich itineraries (leisure, team building, gala dinners, cultural immersion) tailored to each group.'
              )}
            </p>
          </div>

          {/* Clean stats bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '16px',
              padding: '22px 24px',
              background: 'var(--white)',
              borderRadius: '14px',
              border: '1px solid var(--border)',
              textAlign: 'center',
            }}
          >
            {stats.map((st) => (
              <div key={st.label}>
                <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--navy)' }}>{st.number}</div>
                <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '2px' }}>{st.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Tầm Nhìn & Sứ Mạng (Open Zig-Zag Editorial — no pill clutter, no boxes inside boxes) */}
        <section style={{ marginBottom: '68px', display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {/* Tầm Nhìn: Chữ trái - Hình phải */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <div style={{ borderLeft: '3px solid var(--navy)', paddingLeft: '22px' }}>
              <p className="vh-eyebrow" style={{ color: '#947438', marginBottom: '6px' }}>
                {t('TẦM NHÌN', 'OUR VISION')}
              </p>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--navy)', margin: '0 0 12px', lineHeight: 1.3 }}>
                {t('Thương hiệu lữ hành nội địa được tin tưởng lựa chọn', 'A Trusted Domestic Travel Brand')}
              </h3>
              <p style={{ fontSize: '15.5px', color: 'var(--ink)', lineHeight: 1.8, margin: 0 }}>
                {t(
                  'Trở thành thương hiệu lữ hành nội địa được khách hàng trẻ, gia đình trẻ và khách đoàn doanh nghiệp tin tưởng lựa chọn nhờ khả năng thiết kế hành trình phù hợp, tổ chức chuyên nghiệp và tạo ra trải nghiệm có dấu ấn tại các điểm đến Việt Nam.',
                  'To become the trusted domestic travel brand for young travelers, families, and corporate groups through tailored itineraries and memorable experiences across Vietnam.'
                )}
              </p>
            </div>

            <div style={{ borderRadius: '14px', overflow: 'hidden', aspectRatio: '16 / 10', boxShadow: '0 14px 32px rgba(20, 44, 76, 0.1)' }}>
              <img src="/assets/img/da-nang.jpg" alt="Tầm nhìn VIEHORA TRAVEL" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Sứ Mạng: Hình trái - Chữ phải */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            <div style={{ borderRadius: '14px', overflow: 'hidden', aspectRatio: '16 / 10', boxShadow: '0 14px 32px rgba(20, 44, 76, 0.1)' }}>
              <img src="/assets/img/hoi-an.jpg" alt="Sứ mạng VIEHORA TRAVEL" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ borderLeft: '3px solid var(--gold)', paddingLeft: '22px' }}>
              <p className="vh-eyebrow" style={{ color: '#947438', marginBottom: '6px' }}>
                {t('SỨ MẠNG', 'OUR MISSION')}
              </p>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--navy)', margin: '0 0 12px', lineHeight: 1.3 }}>
                {t('Kết nối trải nghiệm đặc sắc & hợp tác bền vững', 'Connecting Experiences & Sustainable Partners')}
              </h3>
              <p style={{ fontSize: '15.5px', color: 'var(--ink)', lineHeight: 1.8, margin: 0 }}>
                {t(
                  'Kết nối con người với những điểm đến, văn hóa và trải nghiệm đặc sắc của Việt Nam thông qua các chương trình du lịch được thiết kế có trách nhiệm, phù hợp ngân sách và đáp ứng nhu cầu riêng của từng khách hàng; đồng thời xây dựng mạng lưới hợp tác bền vững với các nhà cung cấp dịch vụ và đối tác.',
                  'Connecting people with Vietnam’s distinctive destinations and culture through responsible, budget-friendly, customized programs while nurturing sustainable partnerships.'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Thư Ngỏ Từ Giám Đốc (Physical Letter) */}
        <section
          style={{
            maxWidth: '1040px',
            margin: '0 auto 64px',
            background: '#fffdf7',
            borderRadius: '12px',
            border: '1px solid #e3dac3',
            boxShadow: '0 18px 44px rgba(20, 44, 76, 0.1)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '6px',
              background:
                'repeating-linear-gradient(135deg, #142c4c 0px, #142c4c 16px, #fffdf7 16px, #fffdf7 24px, #b8944f 24px, #b8944f 40px, #fffdf7 40px, #fffdf7 48px)',
            }}
          />

          <div style={{ padding: '36px 40px 40px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '16px',
                paddingBottom: '18px',
                borderBottom: '1px dashed #dcd2b8',
                marginBottom: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img
                  src="/assets/img/viehora-logo.jpg"
                  alt="VIEHORA TRAVEL"
                  style={{ height: '50px', width: 'auto', mixBlendMode: 'multiply' }}
                />
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--navy)' }}>{BRAND_INFO.legalName}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{BRAND_INFO.address}</div>
                  <div style={{ fontSize: '12px', color: '#947438', fontWeight: 600 }}>
                    Hotline: {BRAND_INFO.hotline} · {t('SĐT tư vấn', 'Consult')}: {BRAND_INFO.consultPhone} · {BRAND_INFO.email}
                  </div>
                </div>
              </div>

              <div
                style={{
                  width: '76px',
                  height: '76px',
                  borderRadius: '50%',
                  border: '2px dashed #b8944f',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#947438',
                  transform: 'rotate(-8deg)',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: '8.5px', fontWeight: 800, letterSpacing: '0.12em' }}>VIEHORA</span>
                <span style={{ fontSize: '13px', lineHeight: 1.1 }}>✦</span>
                <span style={{ fontSize: '8px', fontWeight: 700 }}>TP. HCM</span>
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '13px', color: 'var(--muted)', fontStyle: 'italic', marginBottom: '10px' }}>
              {t('TP. Hồ Chí Minh, ngày 01 tháng 12 năm 2026', 'Ho Chi Minh City, December 1, 2026')}
            </div>

            <h2
              style={{
                textAlign: 'center',
                fontSize: '23px',
                fontWeight: 800,
                color: 'var(--navy)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                margin: '0 0 20px',
              }}
            >
              {t('Thư Ngỏ Từ Giám Đốc', 'Open Letter From The Director')}
            </h2>

            <div style={{ fontSize: '15.5px', color: 'var(--ink)', lineHeight: 1.9, display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <p style={{ margin: 0, fontWeight: 700, color: 'var(--navy)' }}>
                {t('Kính gửi Quý khách hàng và Quý đối tác,', 'Dear Valued Guests and Partners,')}
              </p>
              <p style={{ margin: 0, textIndent: '24px' }}>
                {t(
                  'Trong bối cảnh ngành du lịch Việt Nam đang chuyển mình mạnh mẽ theo hướng trải nghiệm cá nhân hóa và ứng dụng công nghệ số, VIEHORA TRAVEL (Công ty TNHH Du lịch và Lữ hành Chân Trời Viên Mãn) ra đời với khát vọng kiến tạo những “Chân trời viên mãn” trên từng dặm đường khám phá dải đất hình chữ S.',
                  'As Vietnam’s travel industry transforms toward personalized experiences and digital innovation, VIEHORA TRAVEL was born with the aspiration to create fulfilling horizons along every mile across our S-shaped homeland.'
                )}
              </p>
              <p style={{ margin: 0, textIndent: '24px' }}>
                {t(
                  'Không đi theo lối mòn của các chương trình tham quan đại trà, chúng tôi đặt trọng tâm vào việc thiết kế các hành trình may đo theo đúng nhu cầu, văn hóa và ngân sách của từng nhóm khách hàng trẻ cũng như các doanh nghiệp. Với đội ngũ nhân sự nhiệt huyết, tư duy sáng tạo cùng sự hỗ trợ của công nghệ hiện đại, VIEHORA TRAVEL cam kết trở thành người bạn đồng hành tin cậy, mang lại sự an tâm tuyệt đối và những giá trị kết nối bền vững sau mỗi chuyến đi.',
                  'Rather than following mass-tourism templates, we focus on tailor-made journeys aligned with the culture, preferences, and budgets of young travelers and corporate teams. With passionate people and modern technology, VIEHORA TRAVEL is committed to being your trusted companion.'
                )}
              </p>
            </div>

            <div style={{ marginTop: '26px', paddingTop: '18px', borderTop: '1px dashed #dcd2b8', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ fontSize: '13px', color: '#947438', fontWeight: 600 }}>
                {t('“Beyond Every Horizon – Chạm đến mọi chân trời”', '“Beyond Every Horizon”')}
              </div>

              <div style={{ textAlign: 'center', minWidth: '210px' }}>
                <div style={{ fontSize: '13px', fontStyle: 'italic', color: 'var(--muted)', marginBottom: '2px' }}>
                  {t('Trân trọng,', 'Sincerely,')}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {t('Giám Đốc', 'Director')}
                </div>
                <div style={{ margin: '4px auto', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src="/assets/img/director-signature.png"
                    alt="Chữ ký Giám Đốc Nguyễn Thị Cẩm Tú"
                    style={{ maxHeight: '68px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
                  />
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--navy)' }}>Nguyễn Thị Cẩm Tú</div>
              </div>
            </div>
          </div>

          <div
            style={{
              height: '6px',
              background:
                'repeating-linear-gradient(135deg, #142c4c 0px, #142c4c 16px, #fffdf7 16px, #fffdf7 24px, #b8944f 24px, #b8944f 40px, #fffdf7 40px, #fffdf7 48px)',
            }}
          />
        </section>

        {/* 5. Định Vị Slogan & Liên Hệ */}
        <section style={{ paddingTop: '12px' }}>
          <div style={{ marginBottom: '24px' }}>
            <p className="vh-eyebrow" style={{ color: '#947438', marginBottom: '6px' }}>
              {t('ĐỊNH VỊ THƯƠNG HIỆU', 'BRAND IDENTITY')}
            </p>
            <h2 className="vh-section-title" style={{ marginBottom: '8px' }}>
              “Beyond Every Horizon” — <em>{t('Chạm đến mọi chân trời', 'Every Horizon Awaits')}</em>
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--muted)', margin: 0, lineHeight: 1.75, maxWidth: '820px' }}>
              {t(
                'Slogan thể hiện tinh thần khám phá, mở rộng giới hạn trải nghiệm và đồng hành cùng khách hàng trên những hành trình mới. Cụm tiếng Anh tạo sắc thái quốc tế, trong khi phần tiếng Việt truyền tải thông điệp gần gũi, dễ ghi nhớ.',
                'Our slogan embodies the spirit of discovery and expanding travel horizons, blending international appeal with warm Vietnamese hospitality.'
              )}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            {brandApplications.map((app) => (
              <div key={app.title} style={{ borderLeft: '2px solid var(--gold)', paddingLeft: '16px' }}>
                <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--navy)', margin: '0 0 6px' }}>{app.title}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--muted)', margin: 0, lineHeight: 1.65 }}>{app.desc}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy2) 100%)',
              color: '#ffffff',
              borderRadius: '14px',
              padding: '26px 30px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '18px',
            }}
          >
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>
                {t('Sẵn sàng cho hành trình tiếp theo?', 'Ready for your next journey?')}
              </div>
              <div style={{ fontSize: '13.5px', color: '#dbe4ef' }}>
                {BRAND_INFO.address} · Hotline: <strong>{BRAND_INFO.hotline}</strong> · {t('SĐT tư vấn', 'Consult')}: <strong>{BRAND_INFO.consultPhone}</strong>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link href="/category/trong-nuoc" className="vh-btn-gold">
                {t('Xem Tour Trong Nước ↗', 'Browse Tours ↗')}
              </Link>
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px 18px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.55)',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                {t('Chat Zalo Tư Vấn', 'Chat on Zalo')}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
