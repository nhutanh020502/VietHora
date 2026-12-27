import { NextRequest, NextResponse } from 'next/server';
import { Tour } from '@/data/tours';
import { isAdminRequest } from '@/lib/adminAuth';
import { fetchAllToursFromDb, upsertTourInDb } from '@/lib/supabaseServer';

export async function GET() {
  try {
    const tours = await fetchAllToursFromDb();
    return NextResponse.json(
      { tours },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  } catch (err) {
    console.error('GET /api/tours error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load tours' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập tài khoản quản trị.' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Tour;
    if (!body || !body.id || !body.slug || !body.title) {
      return NextResponse.json({ error: 'Invalid tour payload' }, { status: 400 });
    }

    const savedTour = await upsertTourInDb(body);
    const tours = await fetchAllToursFromDb();

    return NextResponse.json(
      { tour: savedTour, tours },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error('POST /api/tours error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save tour' },
      { status: 500 }
    );
  }
}
