import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/adminAuth';
import { deleteArticleInDb, fetchAllArticlesFromDb } from '@/lib/supabaseServer';

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập tài khoản quản trị.' }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) {
      return NextResponse.json({ error: 'Invalid article id' }, { status: 400 });
    }

    await deleteArticleInDb(numericId);
    const articles = await fetchAllArticlesFromDb();

    return NextResponse.json(
      { deletedId: numericId, articles },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (err) {
    console.error('DELETE /api/articles/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete article' },
      { status: 500 }
    );
  }
}
