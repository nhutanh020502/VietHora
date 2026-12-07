'use client';

import { useState } from 'react';
import { ACTIVE_SEASONAL_THEME } from '@/config/seasonalTheme';
import NoelSnowAndSparkles, { type SnowMode } from './noel/NoelSnowAndSparkles';
import NoelInteractiveCorner from './noel/NoelInteractiveCorner';

export default function SeasonalOverlay({ slot = 'global' }: { slot?: 'global' | 'below-header' }) {
  const [snowMode, setSnowMode] = useState<SnowMode>('normal');

  if (ACTIVE_SEASONAL_THEME === 'none') {
    return null;
  }

  if (ACTIVE_SEASONAL_THEME === 'noel') {
    if (slot === 'below-header') {
      return null;
    }

    const cycleSnowMode = () => {
      setSnowMode((prev) => (prev === 'normal' ? 'blizzard' : prev === 'blizzard' ? 'off' : 'normal'));
    };

    return (
      <>
        <NoelSnowAndSparkles snowMode={snowMode} />
        <NoelInteractiveCorner snowMode={snowMode} onCycleSnowMode={cycleSnowMode} />
      </>
    );
  }

  return null;
}
