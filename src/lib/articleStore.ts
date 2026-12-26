'use client';

import { useCallback, useEffect, useState } from 'react';
import { ARTICLES, ArticleItem } from '@/data/content';

const STORAGE_KEY = 'viehora_articles_v1';
const UPDATE_EVENT = 'viehora-articles-updated';

let memoryCache: ArticleItem[] | null = null;
let inflightFetch: Promise<ArticleItem[]> | null = null;

function readLocalCache(): ArticleItem[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writeLocalCache(articles: ArticleItem[]): void {
  memoryCache = articles;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function loadArticlesFromStorage(): ArticleItem[] {
  return memoryCache ?? readLocalCache() ?? ARTICLES;
}

export async function fetchArticlesFromApi(force = false): Promise<ArticleItem[]> {
  if (!force && inflightFetch) return inflightFetch;

  const req = fetch('/api/articles', { cache: 'no-store' })
    .then(async (res) => {
      if (!res.ok) throw new Error(`Failed to fetch articles (${res.status})`);
      const data = (await res.json()) as { articles?: ArticleItem[] };
      if (Array.isArray(data.articles)) {
        writeLocalCache(data.articles);
        return data.articles;
      }
      return loadArticlesFromStorage();
    })
    .catch((err) => {
      console.error('Error syncing articles from Supabase API:', err);
      return loadArticlesFromStorage();
    })
    .finally(() => {
      if (inflightFetch === req) inflightFetch = null;
    });

  inflightFetch = req;
  return req;
}

export async function addOrUpdateArticle(article: ArticleItem): Promise<ArticleItem[]> {
  const res = await fetch('/api/articles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(article),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Không thể lưu cẩm nang lên máy chủ (${res.status})`);
  }

  const data = (await res.json()) as { articles?: ArticleItem[] };
  if (Array.isArray(data.articles)) {
    writeLocalCache(data.articles);
    return data.articles;
  }

  return fetchArticlesFromApi(true);
}

export async function deleteArticleById(id: number): Promise<ArticleItem[]> {
  const res = await fetch(`/api/articles/${encodeURIComponent(String(id))}`, {
    method: 'DELETE',
    cache: 'no-store',
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Không thể xóa cẩm nang trên máy chủ (${res.status})`);
  }

  const data = (await res.json()) as { articles?: ArticleItem[] };
  if (Array.isArray(data.articles)) {
    writeLocalCache(data.articles);
    return data.articles;
  }

  return fetchArticlesFromApi(true);
}

export function estimateReadingMinutes(content: string[]): number {
  const words = content.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 180));
}

export function useArticles() {
  const [articles, setArticles] = useState<ArticleItem[]>(ARTICLES);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(async () => {
    const latest = await fetchArticlesFromApi(true);
    setArticles(latest);
    setHydrated(true);
  }, []);

  useEffect(() => {
    let active = true;
    const cached = memoryCache ?? readLocalCache();
    if (cached && active) {
      setArticles(cached);
    }

    fetchArticlesFromApi(false).then((latest) => {
      if (active) {
        setArticles(latest);
        setHydrated(true);
      }
    });

    const syncFromMemory = () => {
      if (active) {
        setArticles(loadArticlesFromStorage());
        setHydrated(true);
      }
    };

    window.addEventListener(UPDATE_EVENT, syncFromMemory);
    return () => {
      active = false;
      window.removeEventListener(UPDATE_EVENT, syncFromMemory);
    };
  }, []);

  return { articles, hydrated, refresh };
}
