import crypto from 'crypto';
import type { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'vh_admin_session';
export const THIRTY_DAYS_SECONDS = 30 * 24 * 60 * 60;
const SESSION_ONLY_MS = 12 * 60 * 60 * 1000;

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Viehora@2026';
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || 'viehora-travel-admin-hmac-session-key-2026-v1';

interface SessionPayload {
  u: string;
  exp: number;
  rem: boolean;
}

function sign(input: string): string {
  return crypto.createHmac('sha256', SESSION_SECRET).update(input).digest('base64url');
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  return safeEqual(username.trim(), ADMIN_USERNAME) && safeEqual(password, ADMIN_PASSWORD);
}

export function createSessionToken(username: string, rememberMe: boolean): string {
  const payload: SessionPayload = {
    u: username,
    exp: Date.now() + (rememberMe ? THIRTY_DAYS_SECONDS * 1000 : SESSION_ONLY_MS),
    rem: rememberMe,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, signature] = token.split('.');
  if (!encoded || !signature) return null;

  const expectedSig = sign(encoded);
  if (!safeEqual(signature, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed || typeof parsed.u !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSessionFromRequest(request: NextRequest): SessionPayload | null {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isAdminRequest(request: NextRequest): boolean {
  return getAdminSessionFromRequest(request) !== null;
}
