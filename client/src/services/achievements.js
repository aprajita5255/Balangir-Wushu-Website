import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { ACHIEVEMENTS_LIST, computeMedalStats } from '../data/achievementsData';

export async function getAchievements(level) {
  if (isPublicApiEnabled()) return publicApi.getAchievements(level);
  const visibleAchievements = ACHIEVEMENTS_LIST.filter((a) => a.visible !== false).sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );
  return { achievements: visibleAchievements };
}

export { computeMedalStats };
