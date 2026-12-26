'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ACTIVE_SEASONAL_THEME, SeasonalTheme } from '@/config/seasonalTheme';

interface SeasonalThemeContextValue {
  theme: SeasonalTheme;
  loaded: boolean;
  saving: boolean;
  setTheme: (next: SeasonalTheme) => Promise<void>;
}

const SeasonalThemeContext = createContext<SeasonalThemeContextValue>({
  theme: 'none',
  loaded: false,
  saving: false,
  setTheme: async () => {},
});

const STORAGE_KEY = 'viehora_seasonal_theme_v1';

export function SeasonalThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SeasonalTheme>('none');
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  const applyDomTheme = useCallback((next: SeasonalTheme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let active = true;

    try {
      const cached = window.localStorage.getItem(STORAGE_KEY);
      if (cached === 'noel' || cached === 'tet' || cached === 'none') {
        setThemeState(cached);
        document.documentElement.setAttribute('data-theme', cached);
      }
    } catch {
      // ignore
    }

    fetch('/api/settings', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to load settings');
        const data = (await res.json()) as { seasonalTheme?: SeasonalTheme };
        const dbTheme: SeasonalTheme =
          data.seasonalTheme === 'noel' || data.seasonalTheme === 'tet' || data.seasonalTheme === 'none'
            ? data.seasonalTheme
            : ACTIVE_SEASONAL_THEME;
        if (active) {
          setThemeState(dbTheme);
          applyDomTheme(dbTheme);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (active) {
          setLoaded(true);
        }
      });

    return () => {
      active = false;
    };
  }, [applyDomTheme]);

  const setTheme = useCallback(
    async (next: SeasonalTheme) => {
      setSaving(true);
      const prev = theme;
      setThemeState(next);
      applyDomTheme(next);
      try {
        const res = await fetch('/api/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seasonalTheme: next }),
          cache: 'no-store',
        });
        if (!res.ok) {
          throw new Error('Không lưu được cài đặt lên cơ sở dữ liệu');
        }
        const data = (await res.json()) as { seasonalTheme?: SeasonalTheme };
        const confirmed =
          data.seasonalTheme === 'noel' || data.seasonalTheme === 'tet' || data.seasonalTheme === 'none'
            ? data.seasonalTheme
            : next;
        setThemeState(confirmed);
        applyDomTheme(confirmed);
      } catch (err) {
        setThemeState(prev);
        applyDomTheme(prev);
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [theme, applyDomTheme]
  );

  return (
    <SeasonalThemeContext.Provider value={{ theme, loaded, saving, setTheme }}>
      {children}
    </SeasonalThemeContext.Provider>
  );
}

export function useSeasonalTheme() {
  return useContext(SeasonalThemeContext);
}
