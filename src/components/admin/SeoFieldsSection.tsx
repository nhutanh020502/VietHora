'use client';

import { useState } from 'react';
import { slugifyVietnamese } from '@/data/tours';

interface SeoFieldsSectionProps {
  urlPrefix: string; // e.g. '/tour/' or '/tin-tuc/'
  sourceTitle: string;
  sourceDescription: string;
  sourceImage?: string;
  slug: string;
  onSlugChange: (val: string) => void;
  seoTitle: string;
  onSeoTitleChange: (val: string) => void;
  seoDescription: string;
  onSeoDescriptionChange: (val: string) => void;
  seoKeywordsText: string;
  onSeoKeywordsTextChange: (val: string) => void;
  imageAlt: string;
  onImageAltChange: (val: string) => void;
  seoImage: string;
  onSeoImageChange: (val: string) => void;
}

export default function SeoFieldsSection({
  urlPrefix,
  sourceTitle,
  sourceDescription,
  sourceImage,
  slug,
  onSlugChange,
  seoTitle,
  onSeoTitleChange,
  seoDescription,
  onSeoDescriptionChange,
  seoKeywordsText,
  onSeoKeywordsTextChange,
  imageAlt,
  onImageAltChange,
  seoImage,
  onSeoImageChange,
}: SeoFieldsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const previewSlug = slug.trim() || slugifyVietnamese(sourceTitle) || 'duong-dan-url';
  const previewTitle = seoTitle.trim() || sourceTitle.trim() || 'Tiêu đề hiển thị trên Google — VIEHORA TRAVEL';
  const previewDesc =
    seoDescription.trim() ||
    sourceDescription.trim() ||
    'Mô tả ngắn hấp dẫn giúp tăng tỷ lệ nhấp chuột khi người dùng tìm kiếm trên Google, Facebook hoặc Zalo.';
  const previewImg = seoImage.trim() || sourceImage || '';

  const keywordList = seoKeywordsText
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  const hasCustomSeo = Boolean(
    slug.trim() || seoTitle.trim() || seoDescription.trim() || seoKeywordsText.trim() || imageAlt.trim() || seoImage.trim()
  );

  return (
    <div
      style={{
        background: '#f8fafc',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      {/* Collapsible Header — completely optional */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          width: '100%',
          border: 'none',
          background: 'transparent',
          padding: '15px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--navy)' }}>
              🔍 Cấu hình SEO (Slug, Từ khóa, Ảnh SEO)
            </span>
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
                background: hasCustomSeo ? '#dcfce7' : '#e2e8f0',
                color: hasCustomSeo ? '#166534' : '#475569',
              }}
            >
              {hasCustomSeo ? 'Đã tùy chỉnh' : 'Tùy chọn · Không bắt buộc'}
            </span>
          </div>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
            Bỏ trống hệ thống sẽ tự tạo chuẩn SEO từ tiêu đề và ảnh bìa. Bấm để mở tùy chỉnh.
          </div>
        </div>
        <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--navy)', whiteSpace: 'nowrap' }}>
          {expanded ? 'Thu gọn ▴' : 'Tùy chỉnh ▾'}
        </span>
      </button>

      {expanded && (
        <div
          style={{
            padding: '0 18px 18px',
            borderTop: '1px solid #e2e8f0',
            paddingTop: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {/* Custom Slug */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <label className="vh-filter-label" style={{ marginBottom: 0 }}>
                Đường dẫn URL (Slug — tùy chọn)
              </label>
              <button
                type="button"
                onClick={() => onSlugChange(slugifyVietnamese(sourceTitle))}
                className="vh-btn-navy-outline"
                style={{ padding: '4px 10px', fontSize: '11px' }}
              >
                ↻ Tạo từ tiêu đề
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '12.5px',
                  fontFamily: 'monospace',
                  color: '#475569',
                  background: '#e2e8f0',
                  padding: '9px 10px',
                  borderRadius: '8px',
                }}
              >
                {urlPrefix}
              </span>
              <input
                type="text"
                value={slug}
                onChange={(e) => onSlugChange(e.target.value)}
                onBlur={() => {
                  if (slug.trim()) onSlugChange(slugifyVietnamese(slug));
                }}
                placeholder={slugifyVietnamese(sourceTitle) || 'vi-du-tour-phu-quoc-3n2d'}
                className="vh-search-input"
                style={{ flex: 1, minWidth: '200px', fontFamily: 'monospace', fontSize: '13px' }}
              />
            </div>
          </div>

          {/* SEO Title */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="vh-filter-label">Tiêu đề SEO (Meta Title — tùy chọn)</label>
              <span style={{ fontSize: '11px', color: previewTitle.length > 65 ? '#b91c1c' : '#64748b', fontWeight: 600 }}>
                {previewTitle.length}/60 ký tự
              </span>
            </div>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => onSeoTitleChange(e.target.value)}
              placeholder="Để trống sẽ lấy theo tiêu đề chính..."
              className="vh-search-input"
              style={{ width: '100%' }}
            />
          </div>

          {/* SEO Description */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="vh-filter-label">Mô tả SEO (Meta Description — tùy chọn)</label>
              <span style={{ fontSize: '11px', color: previewDesc.length > 165 ? '#b91c1c' : '#64748b', fontWeight: 600 }}>
                {previewDesc.length}/160 ký tự
              </span>
            </div>
            <textarea
              rows={2}
              value={seoDescription}
              onChange={(e) => onSeoDescriptionChange(e.target.value)}
              placeholder="Đoạn mô tả hiển thị trên Google, Zalo, Facebook (khuyên dùng 120–160 ký tự)..."
              className="vh-search-input"
              style={{ width: '100%', resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>

          {/* SEO Keywords */}
          <div>
            <label className="vh-filter-label">Từ khóa SEO (Keywords — tùy chọn, cách nhau bằng dấu phẩy)</label>
            <input
              type="text"
              value={seoKeywordsText}
              onChange={(e) => onSeoKeywordsTextChange(e.target.value)}
              placeholder="VD: tour phú quốc, du lịch phú quốc 3n2d, viehora travel"
              className="vh-search-input"
              style={{ width: '100%' }}
            />
            {keywordList.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                {keywordList.map((kw, i) => (
                  <span
                    key={`${kw}-${i}`}
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: 'var(--navy)',
                      background: '#e0f2fe',
                      padding: '3px 9px',
                      borderRadius: '999px',
                    }}
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Image SEO: Alt Text & Custom OG Share Image */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            <div>
              <label className="vh-filter-label">Mô tả ảnh SEO (Alt Text — tùy chọn)</label>
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => onImageAltChange(e.target.value)}
                placeholder="VD: Hoàng hôn biển Phú Quốc trong tour 3N2Đ VIEHORA"
                className="vh-search-input"
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label className="vh-filter-label">Link ảnh chia sẻ Facebook/Zalo (OG Image — tùy chọn)</label>
              <input
                type="text"
                value={seoImage}
                onChange={(e) => onSeoImageChange(e.target.value)}
                placeholder="Để trống sẽ tự lấy ảnh bìa chính..."
                className="vh-search-input"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Live Google & Social Preview */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '14px 16px',
              display: 'flex',
              gap: '14px',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {previewImg && (
              <img
                src={previewImg}
                alt={imageAlt.trim() || previewTitle}
                style={{ width: '92px', height: '68px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
              />
            )}
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', letterSpacing: '0.08em', marginBottom: '4px' }}>
                XEM TRƯỚC GOOGLE &amp; CHIA SẺ LINK
              </div>
              <div style={{ fontSize: '12px', color: '#166534', marginBottom: '2px', wordBreak: 'break-all' }}>
                https://travel-viehora.vercel.app{urlPrefix}
                <strong>{previewSlug}</strong>
              </div>
              <div style={{ fontSize: '15.5px', fontWeight: 600, color: '#1a0dab', lineHeight: 1.3, marginBottom: '3px' }}>
                {previewTitle}
              </div>
              <div
                style={{
                  fontSize: '12.5px',
                  color: '#475569',
                  lineHeight: 1.45,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {previewDesc}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
