import { NextRequest, NextResponse } from 'next/server';
import { ArticleItem } from '@/data/content';
import { isAdminRequest } from '@/lib/adminAuth';
import { fetchAllArticlesFromDb, upsertArticleInDb } from '@/lib/supabaseServer';

export async function GET() {
  try {
    const articles = await fetchAllArticlesFromDb();
    return NextResponse.json(
      { articles },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      }
    );
  } catch (err) {
    console.error('GET /api/articles error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load articles' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập tài khoản quản trị.' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as ArticleItem;
    if (!body || !body.id || !body.slug || !body.title) {
      return NextResponse.json({ error: 'Invalid article payload' }, { status: 400 });
    }

    const saved = await upsertArticleInDb(body);
    const articles = await fetchAllArticlesFromDb();

    return NextResponse.json(
      { article: saved, articles },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (err) {
    console.error('POST /api/articles error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save article' },
      { status: 500 }
    );
  }
}
