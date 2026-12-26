import { NextRequest, NextResponse } from 'next/server';
import { deleteTourInDb, fetchAllToursFromDb } from '@/lib/supabaseServer';

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) {
      return NextResponse.json({ error: 'Invalid tour id' }, { status: 400 });
    }

    await deleteTourInDb(numericId);
    const tours = await fetchAllToursFromDb();

    return NextResponse.json(
      { deletedId: numericId, tours },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error('DELETE /api/tours/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete tour' },
      { status: 500 }
    );
  }
}
