'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface AdminAuthGateProps {
  children: (ctx: { username: string; rememberMe: boolean; logout: () => Promise<void> }) => React.ReactNode;
}

export default function AdminAuthGate({ children }: AdminAuthGateProps) {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [authUser, setAuthUser] = useState('admin');
  const [authRemember, setAuthRemember] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then(async (res) => {
        const data = (await res.json()) as {
          authenticated?: boolean;
          username?: string;
          rememberMe?: boolean;
        };
        if (active) {
          setAuthenticated(Boolean(data.authenticated));
          if (data.username) setAuthUser(data.username);
          setAuthRemember(Boolean(data.rememberMe));
        }
      })
      .catch(() => {
        if (active) setAuthenticated(false);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, rememberMe }),
        cache: 'no-store',
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        username?: string;
        rememberMe?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setError(data.error || 'Tài khoản hoặc mật khẩu không chính xác.');
        return;
      }
      setAuthUser(data.username || username.trim());
      setAuthRemember(Boolean(data.rememberMe));
      setAuthenticated(true);
      setPassword('');
    } catch {
      setError('Không thể kết nối máy chủ. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE', cache: 'no-store' });
    } finally {
      setAuthenticated(false);
      setUsername('');
      setPassword('');
    }
  };

  if (checking) {
    return (
      <main
        className="container"
        style={{
          minHeight: '62vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 0',
        }}
      >
        <div
          style={{
            background: '#ffffff',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '28px 36px',
            color: 'var(--navy)',
            fontWeight: 700,
            fontSize: '14.5px',
            boxShadow: '0 14px 34px rgba(14, 32, 56, 0.08)',
          }}
        >
          Đang kiểm tra phiên đăng nhập quản trị...
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main
        className="container"
        style={{
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 0 72px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '430px',
            background: '#ffffff',
            border: '1px solid var(--border)',
            borderTop: '4px solid var(--gold)',
            borderRadius: '18px',
            padding: '32px 28px',
            boxShadow: '0 22px 54px rgba(14, 32, 56, 0.12)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <img
              src="/assets/img/viehora-logo.jpg"
              alt="VIEHORA TRAVEL"
              style={{ height: '52px', width: 'auto', margin: '0 auto 12px', objectFit: 'contain' }}
            />
            <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', color: '#a7833e', textTransform: 'uppercase' }}>
              KHU VỰC QUẢN TRỊ NỘI BỘ
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--navy)', margin: '6px 0 4px' }}>
              Đăng nhập Admin
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>
              Vui lòng đăng nhập để quản lý Tour, Cẩm nang và giao diện mùa lễ hội.
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label className="vh-filter-label">Tài khoản quản trị</label>
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tên đăng nhập..."
                className="vh-search-input"
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label className="vh-filter-label">Mật khẩu</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu..."
                  className="vh-search-input"
                  style={{ width: '100%', paddingRight: '56px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'transparent',
                    color: '#64748b',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {showPassword ? 'Ẩn' : 'Hiện'}
                </button>
              </div>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                cursor: 'pointer',
                padding: '10px 12px',
                borderRadius: '10px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}
            >
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: '16px', height: '16px', marginTop: '2px', accentColor: '#142c4c', cursor: 'pointer' }}
              />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--navy)' }}>
                  Lưu đăng nhập trong 30 ngày
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--muted)', marginTop: '1px' }}>
                  Bỏ chọn nếu chỉ muốn giữ phiên đăng nhập tạm thời cho đến khi đóng trình duyệt.
                </div>
              </div>
            </label>

            {error && (
              <div
                style={{
                  background: '#fee2e2',
                  border: '1px solid #fca5a5',
                  color: '#991b1b',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="vh-btn-gold"
              style={{ width: '100%', padding: '13px 18px', fontSize: '14px', opacity: submitting ? 0.7 : 1 }}
            >
              {submitting ? 'Đang xác thực...' : 'Đăng nhập Quản trị →'}
            </button>

            <div style={{ textAlign: 'center', marginTop: '6px' }}>
              <Link href="/" style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--muted)' }}>
                ← Quay lại Trang Chủ
              </Link>
            </div>
          </form>
        </div>
      </main>
    );
  }

  return <>{children({ username: authUser, rememberMe: authRemember, logout: handleLogout })}</>;
}
