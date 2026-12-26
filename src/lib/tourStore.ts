'use client';

import { useCallback, useEffect, useState } from 'react';
import { TOURS, Tour } from '@/data/tours';

const STORAGE_KEY = 'viehora_custom_tours_v4';
const UPDATE_EVENT = 'viehora-tours-updated';

let memoryCache: Tour[] | null = null;
let inflightFetch: Promise<Tour[]> | null = null;

function readLocalCache(): Tour[] | null {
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

function writeLocalCache(tours: Tour[]): void {
  memoryCache = tours;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tours));
  } catch {
    // Ignore quota errors (DB is the source of truth)
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function loadToursFromStorage(): Tour[] {
  return memoryCache ?? readLocalCache() ?? TOURS;
}

export async function fetchToursFromApi(force = false): Promise<Tour[]> {
  if (!force && inflightFetch) return inflightFetch;

  const req = fetch('/api/tours', { cache: 'no-store' })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch tours (${res.status})`);
      }
      const data = (await res.json()) as { tours?: Tour[] };
      if (Array.isArray(data.tours)) {
        writeLocalCache(data.tours);
        return data.tours;
      }
      return loadToursFromStorage();
    })
    .catch((err) => {
      console.error('Error syncing tours from Supabase API:', err);
      return loadToursFromStorage();
    })
    .finally(() => {
      if (inflightFetch === req) {
        inflightFetch = null;
      }
    });

  inflightFetch = req;
  return req;
}

export async function addOrUpdateTour(tour: Tour): Promise<Tour[]> {
  const res = await fetch('/api/tours', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tour),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Không thể lưu tour lên máy chủ (${res.status})`);
  }

  const data = (await res.json()) as { tours?: Tour[] };
  if (Array.isArray(data.tours)) {
    writeLocalCache(data.tours);
    return data.tours;
  }

  return fetchToursFromApi(true);
}

export async function deleteTourById(id: number): Promise<Tour[]> {
  const res = await fetch(`/api/tours/${encodeURIComponent(String(id))}`, {
    method: 'DELETE',
    cache: 'no-store',
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Không thể xóa tour trên máy chủ (${res.status})`);
  }

  const data = (await res.json()) as { tours?: Tour[] };
  if (Array.isArray(data.tours)) {
    writeLocalCache(data.tours);
    return data.tours;
  }

  return fetchToursFromApi(true);
}

export function useTours() {
  const [tours, setTours] = useState<Tour[]>(TOURS);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(async () => {
    const latest = await fetchToursFromApi(true);
    setTours(latest);
    setHydrated(true);
  }, []);

  useEffect(() => {
    let active = true;

    const cached = memoryCache ?? readLocalCache();
    if (cached && active) {
      setTours(cached);
    }

    fetchToursFromApi(false).then((latest) => {
      if (active) {
        setTours(latest);
        setHydrated(true);
      }
    });

    const syncFromMemory = () => {
      if (active) {
        setTours(loadToursFromStorage());
        setHydrated(true);
      }
    };

    window.addEventListener(UPDATE_EVENT, syncFromMemory);
    return () => {
      active = false;
      window.removeEventListener(UPDATE_EVENT, syncFromMemory);
    };
  }, []);

  return { tours, hydrated, refresh };
}
