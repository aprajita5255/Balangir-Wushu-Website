import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import { getAchievements, computeMedalStats } from '../services/achievements';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/achievements', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getAchievements');
  });

  afterEach(() => {
    publicApi.getAchievements = vi.spyOn(publicApi, 'getAchievements');
  });

  it('getAchievements returns local data when flag is off', async () => {
    const result = await getAchievements();
    expect(result.achievements).toHaveLength(6);
    expect(publicApi.getAchievements).not.toHaveBeenCalled();
  });

  it('getAchievements calls publicApi with level when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      achievements: [{ id: 'api-ach', medal: 'Gold' }],
    });
    publicApi.getAchievements = mock;
    const result = await getAchievements('state');
    expect(mock).toHaveBeenCalledWith('state');
    expect(result.achievements).toEqual([{ id: 'api-ach', medal: 'Gold' }]);
  });

  it('getAchievements throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getAchievements = mock;
    await expect(getAchievements()).rejects.toThrow('API failed');
  });

  it('getAchievements returns empty achievements list from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ achievements: [] });
    publicApi.getAchievements = mock;
    const result = await getAchievements();
    expect(result.achievements).toEqual([]);
  });

  it('computeMedalStats computes stats from records', async () => {
    const records = [
      { medal: 'Gold', level: 'state' },
      { medal: 'Silver', level: 'state' },
      { medal: 'Bronze', level: 'national' },
      { medal: 'Gold', level: 'international' },
    ];
    const stats = computeMedalStats(records);
    expect(stats.total).toBe(4);
    expect(stats.gold).toBe(2);
    expect(stats.silver).toBe(1);
    expect(stats.bronze).toBe(1);
    expect(stats.state).toBe(2);
    expect(stats.national).toBe(1);
    expect(stats.international).toBe(1);
    expect(stats.district).toBe(0);
  });

  it('computeMedalStats returns zeros for empty records', async () => {
    const stats = computeMedalStats([]);
    expect(stats.total).toBe(0);
    expect(stats.gold).toBe(0);
    expect(stats.silver).toBe(0);
    expect(stats.bronze).toBe(0);
  });
});
