import { NextRequest, NextResponse } from 'next/server';
import { SeasonalTheme } from '@/config/seasonalTheme';
import { isAdminRequest } from '@/lib/adminAuth';
import { fetchSeasonalThemeFromDb, updateSeasonalThemeInDb } from '@/lib/supabaseServer';

export async function GET() {
  try {
    const seasonalTheme = await fetchSeasonalThemeFromDb();
    return NextResponse.json(
      { seasonalTheme },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  } catch (err) {
    console.error('GET /api/settings error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập tài khoản quản trị.' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { seasonalTheme?: string };
    const nextTheme = body?.seasonalTheme;
    if (nextTheme !== 'noel' && nextTheme !== 'tet' && nextTheme !== 'none') {
      return NextResponse.json({ error: 'Invalid seasonalTheme value' }, { status: 400 });
    }

    const saved = await updateSeasonalThemeInDb(nextTheme as SeasonalTheme);
    return NextResponse.json(
      { seasonalTheme: saved },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error('POST /api/settings error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save settings' },
      { status: 500 }
    );
  }
}
