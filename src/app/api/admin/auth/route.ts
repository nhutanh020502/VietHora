import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  THIRTY_DAYS_SECONDS,
  createSessionToken,
  getAdminSessionFromRequest,
  verifyAdminCredentials,
} from '@/lib/adminAuth';

export async function GET(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }
  return NextResponse.json(
    {
      authenticated: true,
      username: session.u,
      rememberMe: session.rem,
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
      rememberMe?: boolean;
    };

    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const rememberMe = Boolean(body.rememberMe);

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { authenticated: false, error: 'Tài khoản hoặc mật khẩu không chính xác.' },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const token = createSessionToken(username.trim(), rememberMe);
    const response = NextResponse.json(
      { authenticated: true, username: username.trim(), rememberMe },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      ...(rememberMe ? { maxAge: THIRTY_DAYS_SECONDS } : {}),
    });

    return response;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: 'Dữ liệu đăng nhập không hợp lệ.' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json(
    { authenticated: false },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );

  response.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });

  return response;
}
