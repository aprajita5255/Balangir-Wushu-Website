import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { ACHIEVEMENTS_LIST, computeMedalStats } from '../data/achievementsData';

export async function getAchievements(level) {
  if (isPublicApiEnabled()) return publicApi.getAchievements(level);
  return { achievements: ACHIEVEMENTS_LIST };
}

export { computeMedalStats };
