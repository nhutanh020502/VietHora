import supabaseConfig from '@/config/supabase.json';
import { ACTIVE_SEASONAL_THEME, SeasonalTheme } from '@/config/seasonalTheme';
import { ARTICLES, ArticleItem } from '@/data/content';
import { TOURS, Tour } from '@/data/tours';

const REST_BASE = `${supabaseConfig.supabaseUrl}/rest/v1`;

function getHeaders(extra?: Record<string, string>): Record<string, string> {
  const apiKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseConfig.anonKey;
  return {
    apikey: apiKey,
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

interface TourRow {
  id: number;
  slug: string;
  data: Tour;
  created_at?: string;
  updated_at?: string;
}

export async function seedDefaultToursIfEmpty(): Promise<Tour[]> {
  const baseTime = new Date('2025-01-01T00:00:00.000Z').toISOString();
  const payload = TOURS.map((tour) => ({
    id: tour.id,
    slug: tour.slug,
    data: tour,
    created_at: baseTime,
    updated_at: baseTime,
  }));

  const res = await fetch(`${REST_BASE}/tours?on_conflict=id`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'resolution=ignore-duplicates,return=minimal' }),
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to seed default tours (${res.status}): ${errText}`);
  }

  return TOURS;
}

export async function fetchAllToursFromDb(): Promise<Tour[]> {
  const res = await fetch(`${REST_BASE}/tours?select=id,slug,data,created_at&order=created_at.desc,id.asc`, {
    method: 'GET',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to fetch tours from Supabase (${res.status}): ${errText}`);
  }

  const rows: TourRow[] = await res.json();
  if (rows.length === 0) {
    return seedDefaultToursIfEmpty();
  }

  return rows.map((r) => r.data);
}

export async function upsertTourInDb(tour: Tour): Promise<Tour> {
  const now = new Date().toISOString();
  const row = {
    id: tour.id,
    slug: tour.slug,
    data: tour,
    updated_at: now,
  };

  const res = await fetch(`${REST_BASE}/tours?on_conflict=id`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'resolution=merge-duplicates,return=representation' }),
    body: JSON.stringify(row),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to save tour to Supabase (${res.status}): ${errText}`);
  }

  const saved: TourRow[] = await res.json();
  return saved[0]?.data ?? tour;
}

export async function deleteTourInDb(id: number): Promise<void> {
  const res = await fetch(`${REST_BASE}/tours?id=eq.${encodeURIComponent(String(id))}`, {
    method: 'DELETE',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to delete tour from Supabase (${res.status}): ${errText}`);
  }
}

interface SiteSettingRow {
  key: string;
  value: { theme?: string };
  updated_at?: string;
}

export async function fetchSeasonalThemeFromDb(): Promise<SeasonalTheme> {
  const res = await fetch(`${REST_BASE}/site_settings?key=eq.seasonal_theme&select=key,value`, {
    method: 'GET',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    return ACTIVE_SEASONAL_THEME;
  }

  const rows: SiteSettingRow[] = await res.json();
  const theme = rows[0]?.value?.theme;
  if (theme === 'noel' || theme === 'tet' || theme === 'none') {
    return theme;
  }
  return ACTIVE_SEASONAL_THEME;
}

export async function updateSeasonalThemeInDb(theme: SeasonalTheme): Promise<SeasonalTheme> {
  const row = {
    key: 'seasonal_theme',
    value: { theme },
    updated_at: new Date().toISOString(),
  };

  const res = await fetch(`${REST_BASE}/site_settings?on_conflict=key`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'resolution=merge-duplicates,return=representation' }),
    body: JSON.stringify(row),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to update seasonal theme (${res.status}): ${errText}`);
  }

  return theme;
}

interface ArticleRow {
  id: number;
  slug: string;
  data: ArticleItem;
  created_at?: string;
  updated_at?: string;
}

export async function seedDefaultArticlesIfEmpty(): Promise<ArticleItem[]> {
  const baseTime = new Date('2025-01-01T00:00:00.000Z').toISOString();
  const payload = ARTICLES.map((article) => ({
    id: article.id,
    slug: article.slug,
    data: article,
    created_at: baseTime,
    updated_at: baseTime,
  }));

  const res = await fetch(`${REST_BASE}/articles?on_conflict=id`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'resolution=ignore-duplicates,return=minimal' }),
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to seed default articles (${res.status}): ${errText}`);
  }

  return ARTICLES;
}

export async function fetchAllArticlesFromDb(): Promise<ArticleItem[]> {
  const res = await fetch(`${REST_BASE}/articles?select=id,slug,data,created_at&order=created_at.desc,id.asc`, {
    method: 'GET',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to fetch articles from Supabase (${res.status}): ${errText}`);
  }

  const rows: ArticleRow[] = await res.json();
  if (rows.length === 0) {
    return seedDefaultArticlesIfEmpty();
  }

  return rows.map((r) => r.data);
}

export async function upsertArticleInDb(article: ArticleItem): Promise<ArticleItem> {
  const row = {
    id: article.id,
    slug: article.slug,
    data: article,
    updated_at: new Date().toISOString(),
  };

  const res = await fetch(`${REST_BASE}/articles?on_conflict=id`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'resolution=merge-duplicates,return=representation' }),
    body: JSON.stringify(row),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to save article to Supabase (${res.status}): ${errText}`);
  }

  const saved: ArticleRow[] = await res.json();
  return saved[0]?.data ?? article;
}

export async function deleteArticleInDb(id: number): Promise<void> {
  const res = await fetch(`${REST_BASE}/articles?id=eq.${encodeURIComponent(String(id))}`, {
    method: 'DELETE',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to delete article from Supabase (${res.status}): ${errText}`);
  }
}

export async function fetchTourBySlugFromDb(slug: string): Promise<Tour | null> {
  try {
    const res = await fetch(
      `${REST_BASE}/tours?slug=eq.${encodeURIComponent(slug)}&select=data&limit=1`,
      { method: 'GET', headers: getHeaders(), cache: 'no-store' }
    );
    if (res.ok) {
      const rows: { data: Tour }[] = await res.json();
      if (rows[0]?.data) return rows[0].data;
    }
  } catch {
    // fallback below
  }
  return TOURS.find((t) => t.slug === slug) ?? null;
}

export async function fetchArticleBySlugFromDb(slug: string): Promise<ArticleItem | null> {
  try {
    const res = await fetch(
      `${REST_BASE}/articles?slug=eq.${encodeURIComponent(slug)}&select=data&limit=1`,
      { method: 'GET', headers: getHeaders(), cache: 'no-store' }
    );
    if (res.ok) {
      const rows: { data: ArticleItem }[] = await res.json();
      if (rows[0]?.data) return rows[0].data;
    }
  } catch {
    // fallback below
  }
  return ARTICLES.find((a) => a.slug === slug) ?? null;
}
