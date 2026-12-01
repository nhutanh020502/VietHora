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
    { number: '4.9/5★', label: t('Đánh giá hài lòng', 'Guest Rating') },
    { number: '24/7', label: t('Tư vấn & Hỗ trợ', 'Support') },
  ];

  const brandApplications = [
    {
      num: '01',
      title: t('Văn phòng phẩm & Hồ sơ', 'Stationery & Proposals'),
      desc: t('Bìa hồ sơ năng lực, báo giá tour, chương trình tour, hợp đồng và thư chào dịch vụ.', 'Company profile covers, tour quotations, itineraries, contracts & proposals.'),
    },
    {
      num: '02',
      title: t('Truyền thông số', 'Digital Media'),
      desc: t('Website, Facebook, TikTok, ảnh đại diện, ảnh bìa và nội dung giới thiệu sản phẩm.', 'Website, Facebook, TikTok, brand avatars, cover banners & product stories.'),
    },
    {
      num: '03',
      title: t('Ấn phẩm tour', 'Tour Collateral'),
      desc: t('Voucher, bảng tên đoàn, thẻ đeo, bảng đón khách, standee và mã QR chương trình.', 'Travel vouchers, group nameboards, lanyards, welcome signs, standees & QR codes.'),
    },
    {
      num: '04',
      title: t('Hoạt động thực địa', 'On-site Operations'),
      desc: t('Đồng phục hoặc áo nhận diện nhân sự, bảng check-in và vật phẩm sự kiện.', 'Staff uniforms, check-in backdrops & team-building / gala event items.'),
    },
  ];

  return (
    <>
      {/* 1. Clean Compact Hero */}
      <section
        style={{
          minHeight: '250px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage:
            'linear-gradient(135deg, rgba(14, 32, 56, 0.84) 0%, rgba(20, 44, 76, 0.72) 100%), url(/assets/img/ha-giang.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
          textAlign: 'center',
          padding: '48px 20px',
        }}
      >
        <div style={{ maxWidth: '840px' }}>
          <p className="vh-eyebrow" style={{ marginBottom: '8px' }}>
            {t('HỒ SƠ NĂNG LỰC · VỀ CHÚNG TÔI', 'COMPANY PROFILE · ABOUT US')}
          </p>
          <h1
            style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              margin: '0 0 10px',
              lineHeight: 1.2,
              color: '#ffffff',
            }}
          >
            {t('Mỗi vùng đất là một điều đáng nhớ', 'Every Region Is Worth Remembering')}
          </h1>
          <p style={{ fontSize: '15px', color: '#e2e8f0', margin: 0 }}>
            {BRAND_INFO.legalName} — {t('Chuyên phục vụ các tour du lịch nội địa', 'Specializing in Vietnam Domestic Tours')}
          </p>
        </div>
      </section>

      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <WaveBackdrop variant="blue" />
        <main className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1120px', paddingTop: '48px', paddingBottom: '68px' }}>
          {/* 2. Về Doanh Nghiệp + Tầm Nhìn & Sứ Mạng */}
          <section
            style={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 12px 32px rgba(20, 44, 76, 0.06)',
              marginBottom: '36px',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '32px',
                alignItems: 'start',
                marginBottom: '28px',
              }}
            >
              <div>
                <p className="vh-eyebrow" style={{ color: '#947438', marginBottom: '6px' }}>
                  {t('VỀ DOANH NGHIỆP', 'ABOUT THE COMPANY')}
                </p>
                <h2 className="vh-section-title" style={{ marginBottom: '14px' }}>
                  VIEHORA TRAVEL — <em>{t('Chân Trời Viên Mãn', 'Beyond Every Horizon')}</em>
                </h2>
                <p style={{ fontSize: '15px', color: 'var(--ink)', lineHeight: 1.75, margin: '0 0 12px' }}>
                  {t(
                    'VIEHORA TRAVEL là doanh nghiệp mô phỏng hoạt động trong lĩnh vực kinh doanh dịch vụ lữ hành nội địa, được xây dựng với định hướng phát triển các hành trình khám phá Việt Nam dành cho khách lẻ, khách đoàn, nhóm bạn trẻ, gia đình trẻ và khách hàng doanh nghiệp.',
                    'VIEHORA TRAVEL operates in the domestic travel sector, dedicated to crafting Vietnam discovery journeys for individual travelers, youth groups, young families, and corporate clients.'
                  )}
                </p>
                <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.75, margin: '0 0 12px' }}>
                  {t(
                    'Với tinh thần "Beyond Every Horizon – Chạm đến mọi chân trời", chúng tôi thiết kế những chuyến đi có tổ chức, giàu trải nghiệm (tham quan, nghỉ dưỡng, team building, gala dinner và trải nghiệm văn hóa) phù hợp nhu cầu thực tế của từng nhóm khách.',
                    'Guided by "Beyond Every Horizon", we design well-organized, experience-rich itineraries (leisure, team building, gala dinners, cultural immersion) tailored to each group.'
                  )}
                </p>
                <p style={{ fontSize: '13.5px', color: 'var(--muted)', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
                  {t(
                    'Biên soạn trên cơ sở Phiếu đăng ký thành lập doanh nghiệp mô phỏng (chương trình TOURBIZ LAB).',
                    'Prepared under the TOURBIZ LAB simulated enterprise program.'
                  )}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <img src="/assets/img/viehora-banner.jpg" alt="VIEHORA TRAVEL" style={{ width: '100%', height: 'auto' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', textAlign: 'center' }}>
                  {stats.map((st) => (
                    <div
                      key={st.label}
                      style={{
                        background: 'var(--cream)',
                        borderRadius: '10px',
                        padding: '10px 6px',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--navy)' }}>{st.number}</div>
                      <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tầm nhìn & Sứ mạng */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '20px',
                paddingTop: '24px',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  background: 'var(--cream)',
                  borderLeft: '4px solid var(--navy)',
                  borderRadius: '10px',
                  padding: '20px 22px',
                }}
              >
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--navy)', margin: '0 0 8px' }}>
                  {t('TẦM NHÌN', 'OUR VISION')}
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.75, margin: 0 }}>
                  {t(
                    'Trở thành thương hiệu lữ hành nội địa được khách hàng trẻ, gia đình trẻ và khách đoàn doanh nghiệp tin tưởng lựa chọn nhờ khả năng thiết kế hành trình phù hợp, tổ chức chuyên nghiệp và tạo ra trải nghiệm có dấu ấn tại các điểm đến Việt Nam.',
                    'To become the trusted domestic travel brand for young travelers, families, and corporate groups through tailored itineraries and memorable experiences across Vietnam.'
                  )}
                </p>
              </div>

              <div
                style={{
                  background: 'var(--cream)',
                  borderLeft: '4px solid var(--gold)',
                  borderRadius: '10px',
                  padding: '20px 22px',
                }}
              >
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--navy)', margin: '0 0 8px' }}>
                  {t('SỨ MẠNG', 'OUR MISSION')}
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.75, margin: 0 }}>
                  {t(
                    'Kết nối con người với những điểm đến, văn hóa và trải nghiệm đặc sắc của Việt Nam thông qua các chương trình du lịch được thiết kế có trách nhiệm, phù hợp ngân sách và đáp ứng nhu cầu riêng; đồng thời xây dựng mạng lưới hợp tác bền vững với các nhà cung cấp dịch vụ và đối tác.',
                    'Connecting people with Vietnam’s distinctive destinations and culture through responsible, budget-friendly, customized programs and sustainable partnerships.'
                  )}
                </p>
              </div>
            </div>
          </section>

          {/* 3. Thư Ngỏ Từ Giám Đốc (Physical Letter / Stationery Design) */}
          <section
            style={{
              maxWidth: '860px',
              margin: '0 auto 44px',
              background: '#fffdf7',
              borderRadius: '14px',
              border: '1px solid #e3dac3',
              boxShadow: '0 20px 48px rgba(20, 44, 76, 0.12), 0 2px 6px rgba(20, 44, 76, 0.05)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Classic Navy & Gold Letter Edge Stripe */}
            <div
              style={{
                height: '7px',
                background:
                  'repeating-linear-gradient(135deg, #142c4c 0px, #142c4c 16px, #fffdf7 16px, #fffdf7 24px, #b8944f 24px, #b8944f 40px, #fffdf7 40px, #fffdf7 48px)',
              }}
            />

            <div style={{ padding: '36px 40px 40px', position: 'relative' }}>
              {/* Letterhead Row with Logo + Official Stamp */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '16px',
                  paddingBottom: '20px',
                  borderBottom: '1.5px dashed #dcd2b8',
                  marginBottom: '22px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <img
                    src="/assets/img/viehora-logo.jpg"
                    alt="VIEHORA TRAVEL"
                    style={{ height: '54px', width: 'auto', mixBlendMode: 'multiply' }}
                  />
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--navy)', letterSpacing: '0.04em' }}>
                      {BRAND_INFO.legalName}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>
                      {BRAND_INFO.address}
                    </div>
                    <div style={{ fontSize: '12px', color: '#947438', fontWeight: 600 }}>
                      Hotline: {BRAND_INFO.hotline} · {BRAND_INFO.email}
                    </div>
                  </div>
                </div>

                {/* Circular Postage Stamp */}
                <div
                  style={{
                    width: '82px',
                    height: '82px',
                    borderRadius: '50%',
                    border: '2px dashed #b8944f',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    color: '#947438',
                    transform: 'rotate(-8deg)',
                    padding: '6px',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.12em' }}>VIEHORA</span>
                  <span style={{ fontSize: '14px', lineHeight: 1.1 }}>✦</span>
                  <span style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.06em' }}>TP. HCM</span>
                </div>
              </div>

              {/* Date & Letter Title */}
              <div style={{ textAlign: 'right', fontSize: '13px', color: 'var(--muted)', fontStyle: 'italic', marginBottom: '12px' }}>
                {t('TP. Hồ Chí Minh, ngày 01 tháng 12 năm 2026', 'Ho Chi Minh City, December 1, 2026')}
              </div>

              <h2
                style={{
                  textAlign: 'center',
                  fontSize: '24px',
                  fontWeight: 800,
                  color: 'var(--navy)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  margin: '0 0 22px',
                }}
              >
                {t('Thư Ngỏ Từ Giám Đốc', 'Open Letter From The Director')}
              </h2>

              {/* Letter Content */}
              <div style={{ fontSize: '15.5px', color: 'var(--ink)', lineHeight: 1.9, display: 'flex', flexDirection: 'column', gap: '16px' }}>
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

              {/* Sign-off & Signature */}
              <div style={{ marginTop: '28px', paddingTop: '18px', borderTop: '1px dashed #dcd2b8', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ fontSize: '13px', color: '#947438', fontWeight: 600 }}>
                  {t('“Beyond Every Horizon – Chạm đến mọi chân trời”', '“Beyond Every Horizon”')}
                </div>

                <div style={{ textAlign: 'center', minWidth: '220px' }}>
                  <div style={{ fontSize: '13px', fontStyle: 'italic', color: 'var(--muted)', marginBottom: '2px' }}>
                    {t('Trân trọng,', 'Sincerely,')}
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {t('Giám Đốc', 'Director')}
                  </div>
                  <div style={{ margin: '4px auto', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img
                      src="/assets/img/director-signature.png"
                      alt="Chữ ký Giám Đốc Nguyễn Thị Cẩm Tú"
                      style={{ maxHeight: '70px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--navy)' }}>Nguyễn Thị Cẩm Tú</div>
                </div>
              </div>
            </div>

            {/* Bottom Edge Stripe */}
            <div
              style={{
                height: '6px',
                background:
                  'repeating-linear-gradient(135deg, #142c4c 0px, #142c4c 16px, #fffdf7 16px, #fffdf7 24px, #b8944f 24px, #b8944f 40px, #fffdf7 40px, #fffdf7 48px)',
              }}
            />
          </section>

          {/* 4. Định Vị Slogan & Ứng Dụng + Liên Hệ */}
          <section
            style={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 12px 32px rgba(20, 44, 76, 0.06)',
            }}
          >
            <div style={{ marginBottom: '22px' }}>
              <p className="vh-eyebrow" style={{ color: '#947438', marginBottom: '6px' }}>
                {t('ĐỊNH VỊ THƯƠNG HIỆU', 'BRAND IDENTITY')}
              </p>
              <h2 className="vh-section-title" style={{ marginBottom: '8px' }}>
                “Beyond Every Horizon” — <em>{t('Chạm đến mọi chân trời', 'Every Horizon Awaits')}</em>
              </h2>
              <p style={{ fontSize: '14.5px', color: 'var(--muted)', margin: 0, lineHeight: 1.7 }}>
                {t(
                  'Slogan thể hiện tinh thần khám phá, mở rộng giới hạn trải nghiệm và đồng hành cùng khách hàng trên những hành trình mới. Cụm tiếng Anh tạo sắc thái quốc tế, trong khi phần tiếng Việt truyền tải thông điệp gần gũi, dễ ghi nhớ.',
                  'Our slogan embodies the spirit of discovery and expanding travel horizons, blending international appeal with warm Vietnamese hospitality.'
                )}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px', marginBottom: '28px' }}>
              {brandApplications.map((app) => (
                <div
                  key={app.num}
                  style={{
                    background: 'var(--cream)',
                    border: '1px solid var(--border)',
                    borderTop: '3px solid var(--gold)',
                    borderRadius: '12px',
                    padding: '18px',
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#947438', marginBottom: '4px' }}>{app.num}</div>
                  <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--navy)', margin: '0 0 6px' }}>{app.title}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0, lineHeight: 1.6 }}>{app.desc}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy2) 100%)',
                color: '#ffffff',
                borderRadius: '14px',
                padding: '24px 28px',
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
                  {BRAND_INFO.address} · Hotline: <strong>{BRAND_INFO.hotline}</strong>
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
    </>
  );
}
