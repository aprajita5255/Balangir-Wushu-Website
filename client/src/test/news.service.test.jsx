import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import {
  getNews,
  getNewsBySlug,
  getNewsCategories,
  getNewsOtherCategories,
} from '../services/news';
import { todayIso } from '../utils/formatDate';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

vi.mock('../utils/formatDate', async (importActual) => {
  const actual = await importActual();
  return {
    ...actual,
    todayIso: vi.fn(() => '2026-12-10'),
  };
});

describe('services/news', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.mocked(todayIso).mockReturnValue('2026-12-10');
    vi.spyOn(publicApi, 'getNews');
    vi.spyOn(publicApi, 'getNewsBySlug');
  });

  afterEach(() => {
    publicApi.getNews = vi.spyOn(publicApi, 'getNews');
    publicApi.getNewsBySlug = vi.spyOn(publicApi, 'getNewsBySlug');
  });

  it('getNews returns local data when flag is off', async () => {
    const result = await getNews();
    expect(result.articles).toHaveLength(9);
    expect(result.notices).toHaveLength(2);
    expect(publicApi.getNews).not.toHaveBeenCalled();
  });

  it('getNews calls publicApi with category when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      articles: [{ slug: 'api-article' }],
      notices: [],
    });
    publicApi.getNews = mock;
    const result = await getNews('events');
    expect(mock).toHaveBeenCalledWith('events');
    expect(result.articles).toEqual([{ slug: 'api-article' }]);
  });

  it('getNews throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getNews = mock;
    await expect(getNews()).rejects.toThrow('API failed');
  });

  it('getNews returns empty articles list from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ articles: [], notices: [] });
    publicApi.getNews = mock;
    const result = await getNews();
    expect(result.articles).toEqual([]);
    expect(result.notices).toEqual([]);
  });

  it('getNewsBySlug returns local data when flag is off', async () => {
    const result = await getNewsBySlug('balangir-contingent-state-trials');
    expect(result.article).toBeDefined();
    expect(result.article.headline).toContain('Balangir District Wushu Contingent');
    expect(publicApi.getNewsBySlug).not.toHaveBeenCalled();
  });

  it('getNewsBySlug returns null article for unknown slug when flag is off', async () => {
    const result = await getNewsBySlug('non-existent-slug');
    expect(result.article).toBeNull();
  });

  it('getNewsBySlug calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      article: { slug: 'api-slug', headline: 'API News' },
    });
    publicApi.getNewsBySlug = mock;
    const result = await getNewsBySlug('api-slug');
    expect(mock).toHaveBeenCalledWith('api-slug');
    expect(result.article.headline).toBe('API News');
  });

  it('getNewsBySlug throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getNewsBySlug = mock;
    await expect(getNewsBySlug('any-slug')).rejects.toThrow('API failed');
  });

  it('getNewsCategories returns local categories', async () => {
    const result = getNewsCategories();
    expect(result).toHaveLength(4);
    expect(result[0].key).toBe('all');
  });

  it('getNewsOtherCategories returns local categories', async () => {
    const result = getNewsOtherCategories();
    expect(result).toHaveLength(2);
  });
});
