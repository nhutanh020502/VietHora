'use client';

import { useSeasonalTheme } from '@/lib/themeStore';
import NoelSnowAndSparkles from './noel/NoelSnowAndSparkles';
import NoelCornerDecor from './noel/NoelCornerDecor';
import TetPetalsAndSparkles from './tet/TetPetalsAndSparkles';
import TetCornerDecor from './tet/TetCornerDecor';

export default function SeasonalOverlay({ slot = 'global' }: { slot?: 'global' | 'below-header' }) {
  const { theme } = useSeasonalTheme();

  if (theme === 'none') {
    return null;
  }

  if (theme === 'noel') {
    if (slot === 'below-header') {
      return <NoelCornerDecor />;
    }
    return <NoelSnowAndSparkles snowMode="normal" />;
  }

  if (theme === 'tet') {
    if (slot === 'below-header') {
      return <TetCornerDecor />;
    }
    return <TetPetalsAndSparkles petalMode="normal" />;
  }

  return null;
}
