'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArticleItem } from '@/data/content';
import { slugifyVietnamese } from '@/data/tours';
import { addOrUpdateArticle, deleteArticleById, useArticles } from '@/lib/articleStore';
import SeoFieldsSection from './SeoFieldsSection';

const PRESET_IMAGES = [
  { label: 'Phú Quốc / Biển đảo', url: '/assets/img/phu-quoc.jpg' },
  { label: 'Đà Nẵng', url: '/assets/img/da-nang.jpg' },
  { label: 'Hội An', url: '/assets/img/hoi-an.jpg' },
  { label: 'Hà Giang', url: '/assets/img/ha-giang.jpg' },
  { label: 'Đà Lạt', url: '/assets/img/da-lat.jpg' },
  { label: 'Tây Nguyên', url: '/assets/img/tay-nguyen.jpg' },
];

function getTodayFormatted(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export default function ArticleAdminPanel() {
  const { articles, hydrated } = useArticles();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'cam-nang-du-lich' | 'tin-tuc'>('cam-nang-du-lich');
  const [author, setAuthor] = useState('VIEHORA TRAVEL');
  const [date, setDate] = useState(getTodayFormatted());
  const [image, setImage] = useState('/assets/img/phu-quoc.jpg');
  const [excerpt, setExcerpt] = useState('');
  const [contentText, setContentText] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoKeywordsText, setSeoKeywordsText] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [seoImage, setSeoImage] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('cam-nang-du-lich');
    setAuthor('VIEHORA TRAVEL');
    setDate(getTodayFormatted());
    setImage('/assets/img/phu-quoc.jpg');
    setExcerpt('');
    setContentText('');
    setCustomSlug('');
    setSeoTitle('');
    setSeoDescription('');
    setSeoKeywordsText('');
    setImageAlt('');
    setSeoImage('');
  };

  const compressImageFile = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không đọc được file ảnh'));
      reader.onload = () => {
        const src = reader.result as string;
        const img = new Image();
        img.onload = () => {
          const maxWidth = 1280;
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(src);
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => resolve(src);
        img.src = src;
      };
      reader.readAsDataURL(file);
    });

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setImage(dataUrl);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSaving(true);

    const id = editingId ?? Date.now();
    const cleanedCustom = slugifyVietnamese(customSlug);
    const baseSlug = slugifyVietnamese(title) || `cam-nang-${id}`;
    const existing = editingId ? articles.find((a) => a.id === editingId) : undefined;
    const slug = cleanedCustom || (existing ? existing.slug : `${baseSlug}-${String(id).slice(-4)}`);
    const parsedKeywords = seoKeywordsText
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    const paragraphs = contentText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const article: ArticleItem = {
      id,
      slug,
      title: title.trim(),
      excerpt: excerpt.trim() || paragraphs[0] || title.trim(),
      content: paragraphs.length > 0 ? paragraphs : [excerpt.trim() || title.trim()],
      author: author.trim() || 'VIEHORA TRAVEL',
      date: date.trim() || getTodayFormatted(),
      category,
      image: image.trim() || '/assets/img/phu-quoc.jpg',
      seoTitle: seoTitle.trim() || undefined,
      seoDescription: seoDescription.trim() || undefined,
      seoKeywords: parsedKeywords.length > 0 ? parsedKeywords : undefined,
      imageAlt: imageAlt.trim() || undefined,
      seoImage: seoImage.trim() || undefined,
    };

    try {
      await addOrUpdateArticle(article);
      setSavedSlug(article.slug);
      resetForm();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi khi lưu bài viết lên máy chủ.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (article: ArticleItem) => {
    setEditingId(article.id);
    setTitle(article.title);
    setCategory(article.category);
    setAuthor(article.author);
    setDate(article.date);
    setImage(article.image);
    setExcerpt(article.excerpt);
    setContentText(article.content.join('\n\n'));
    setCustomSlug(article.slug);
    setSeoTitle(article.seoTitle ?? '');
    setSeoDescription(article.seoDescription ?? '');
    setSeoKeywordsText(article.seoKeywords ? article.seoKeywords.join(', ') : '');
    setImageAlt(article.imageAlt ?? '');
    setSeoImage(article.seoImage ?? '');
    setSavedSlug(null);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa bài cẩm nang này khỏi hệ thống?')) return;
    setErrorMsg(null);
    try {
      await deleteArticleById(id);
      if (editingId === id) resetForm();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi khi xóa bài viết.');
    }
  };

  return (
    <>
      {savedSlug && (
        <div
          style={{
            background: '#ffffff',
            border: '1.5px solid var(--gold)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ fontWeight: 700, color: 'var(--navy)' }}>
            ✦ Đã lưu bài Cẩm nang lên Supabase thành công! Bài viết đã hiển thị trên Trang chủ &amp; trang Cẩm Nang.
          </div>
          <Link href={`/tin-tuc/${savedSlug}`} className="vh-btn-gold">
            Xem Bài Viết ↗
          </Link>
        </div>
      )}

      <div className="single-layout">
        {/* Form Thêm / Sửa Cẩm Nang */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: 'var(--white)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', color: 'var(--navy)', margin: 0 }}>
              {editingId ? 'Chỉnh sửa bài Cẩm nang' : 'Đăng bài Cẩm nang mới'}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="vh-btn-navy-outline" style={{ padding: '6px 14px', fontSize: '12px' }}>
                Hủy sửa
              </button>
            )}
          </div>

          <div>
            <label className="vh-filter-label">Tiêu đề bài viết *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Cẩm nang du lịch Đà Lạt mùa săn mây: Đi đâu, ăn gì?"
              className="vh-search-input"
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
            <div>
              <label className="vh-filter-label">Chuyên mục</label>
              <select
                className="vh-filter-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as 'cam-nang-du-lich' | 'tin-tuc')}
              >
                <option value="cam-nang-du-lich">Cẩm nang du lịch</option>
                <option value="tin-tuc">Tin tức &amp; Xu hướng</option>
              </select>
            </div>
            <div>
              <label className="vh-filter-label">Tác giả</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="vh-search-input"
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label className="vh-filter-label">Ngày đăng</label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="DD/MM/YYYY"
                className="vh-search-input"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Ảnh đại diện */}
          <div>
            <label className="vh-filter-label">Ảnh bìa bài viết</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setImage(preset.url)}
                  style={{
                    border: image === preset.url ? '2px solid var(--gold)' : '1px solid var(--border)',
                    background: image === preset.url ? '#fffbeb' : '#ffffff',
                    color: 'var(--navy)',
                    borderRadius: '8px',
                    padding: '6px 10px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Nhập link ảnh hoặc upload bên cạnh..."
                className="vh-search-input"
                style={{ flex: 1, minWidth: '200px' }}
              />
              <label
                className="vh-btn-navy-outline"
                style={{ cursor: 'pointer', padding: '10px 14px', fontSize: '12px' }}
              >
                Upload ảnh
                <input type="file" accept="image/*" onChange={handleUploadImage} style={{ display: 'none' }} />
              </label>
            </div>
            {image && (
              <div style={{ marginTop: '10px', borderRadius: '10px', overflow: 'hidden', maxWidth: '320px', border: '1px solid var(--border)' }}>
                <img src={image} alt="Preview" style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }} />
              </div>
            )}
          </div>

          <div>
            <label className="vh-filter-label">Mô tả ngắn (Excerpt) *</label>
            <textarea
              required
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Tóm tắt ngắn gọn 1–2 câu hiển thị ngoài thẻ Cẩm nang..."
              className="vh-search-input"
              style={{ width: '100%', resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>

          <div>
            <label className="vh-filter-label">Nội dung bài viết chi tiết * (nhấn Enter xuống dòng để tách đoạn)</label>
            <textarea
              required
              rows={8}
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              placeholder={'Đoạn 1: Giới thiệu chung về điểm đến...\n\nĐoạn 2: Thời điểm lý tưởng & các trải nghiệm không thể bỏ lỡ...'}
              className="vh-search-input"
              style={{ width: '100%', resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.65 }}
            />
          </div>

          <SeoFieldsSection
            urlPrefix="/tin-tuc/"
            sourceTitle={title}
            sourceDescription={excerpt}
            sourceImage={image}
            slug={customSlug}
            onSlugChange={setCustomSlug}
            seoTitle={seoTitle}
            onSeoTitleChange={setSeoTitle}
            seoDescription={seoDescription}
            onSeoDescriptionChange={setSeoDescription}
            seoKeywordsText={seoKeywordsText}
            onSeoKeywordsTextChange={setSeoKeywordsText}
            imageAlt={imageAlt}
            onImageAltChange={setImageAlt}
            seoImage={seoImage}
            onSeoImageChange={setSeoImage}
          />

          {errorMsg && (
            <div
              style={{
                background: '#fee2e2',
                border: '1px solid #fca5a5',
                color: '#991b1b',
                borderRadius: '10px',
                padding: '12px 16px',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              ⚠️ {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isSaving}
            className="vh-btn-gold"
            style={{ padding: '15px 24px', fontSize: '15px', opacity: isSaving ? 0.7 : 1 }}
          >
            {isSaving
              ? 'Đang lưu bài viết lên cơ sở dữ liệu...'
              : editingId
              ? 'Lưu Cập Nhật Cẩm Nang ↗'
              : 'Đăng Bài Cẩm Nang ↗'}
          </button>
        </form>

        {/* Sidebar Danh sách Cẩm Nang */}
        <aside className="single-right-col">
          <div
            style={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '22px',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--navy)', margin: '0 0 14px' }}>
              Danh sách Cẩm Nang ({hydrated ? articles.length : 0})
            </h2>

            {hydrated && articles.length === 0 ? (
              <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>
                Chưa có bài viết nào. Hãy tạo bài viết đầu tiên bên trái!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {articles.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      background: 'var(--cream)',
                      border: '1px solid var(--border)',
                      borderRadius: '10px',
                      padding: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <img
                        src={a.image}
                        alt={a.title}
                        style={{ width: '64px', height: '48px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#a7833e' }}>
                          {a.date} · {a.category === 'cam-nang-du-lich' ? 'Cẩm nang' : 'Tin tức'}
                        </div>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: '13px',
                            color: 'var(--navy)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {a.title}
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--muted)' }}>{a.author}</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        href={`/tin-tuc/${a.slug}`}
                        className="vh-btn-navy-outline"
                        style={{ flex: 1, padding: '6px 8px', fontSize: '11px' }}
                      >
                        Xem
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEdit(a)}
                        className="vh-btn-gold"
                        style={{ flex: 1, padding: '6px 8px', fontSize: '11px' }}
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(a.id)}
                        style={{
                          background: '#fee2e2',
                          color: '#b91c1c',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '6px 10px',
                          fontSize: '11px',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
