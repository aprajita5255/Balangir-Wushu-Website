import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { todayIso } from '../utils/formatDate';
import {
  getNews,
  getNewsBySlug,
  filterVisibleArticles,
  filterVisibleNotices,
  sortNewsByDateThenOrder,
} from '../services/news';

let mockToday = '2026-12-14';

vi.mock('../utils/formatDate', async (importActual) => {
  const actual = await importActual();
  return {
    ...actual,
    todayIso: vi.fn(() => mockToday),
  };
});

beforeEach(() => {
  mockToday = '2026-12-14';
  vi.mocked(todayIso).mockReturnValue(mockToday);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const visibleArticle = {
  id: 'art-1',
  slug: 'art-1',
  visible: true,
  displayOrder: 1,
  date: '2026-11-18',
  headline: 'Visible Article',
};
const hiddenArticle = {
  id: 'art-2',
  slug: 'art-2',
  visible: false,
  displayOrder: 2,
  date: '2026-11-19',
  headline: 'Hidden Article',
};

describe('news visibility filtering', () => {
  it('includes visible articles', () => {
    const result = filterVisibleArticles([visibleArticle, hiddenArticle]);
    expect(result.map((a) => a.id)).toEqual(['art-1']);
  });

  it('excludes hidden articles', () => {
    const result = filterVisibleArticles([visibleArticle, hiddenArticle]);
    expect(result.find((a) => a.id === 'art-2')).toBeUndefined();
  });

  it('returns visible records only from getNews', async () => {
    const result = await getNews();
    expect(result.articles.every((a) => a.visible !== false)).toBe(true);
  });

  it('sorts news newest publication date first', async () => {
    const result = await getNews();
    const dates = result.articles.map((a) => a.date);
    expect(dates).toEqual([...dates].sort((a, b) => String(b).localeCompare(String(a))));
  });

  it('sorts by displayOrder when dates are equal', () => {
    const articles = [
      { ...visibleArticle, date: '2026-11-18', displayOrder: 2, slug: 'art-b' },
      { ...visibleArticle, date: '2026-11-18', displayOrder: 1, slug: 'art-a' },
    ];
    const sorted = sortNewsByDateThenOrder(articles);
    expect(sorted.map((a) => a.slug)).toEqual(['art-a', 'art-b']);
  });

  it('returns null article for unknown slug (detail route hides missing records)', async () => {
    const result = await getNewsBySlug('non-existent-slug');
    expect(result.article).toBeNull();
  });
});

describe('notice expiry filtering', () => {
  const futureNotice = {
    id: 'n-1',
    visible: true,
    displayOrder: 1,
    dateIssued: '2026-12-01',
    lastDate: '2026-12-18',
    noticeTitle: 'Future Notice',
  };
  const expiringTodayNotice = {
    id: 'n-2',
    visible: true,
    displayOrder: 2,
    dateIssued: '2026-12-05',
    lastDate: '2026-12-14',
    noticeTitle: 'Expiring Today',
  };
  const expiredNotice = {
    id: 'n-3',
    visible: true,
    displayOrder: 3,
    dateIssued: '2026-11-01',
    lastDate: '2026-12-10',
    noticeTitle: 'Expired Notice',
  };

  it('keeps a notice visible through its lastDate', () => {
    mockToday = '2026-12-14';
    vi.mocked(todayIso).mockReturnValue(mockToday);
    const result = filterVisibleNotices([futureNotice, expiringTodayNotice, expiredNotice]);
    expect(result.map((n) => n.id)).toEqual(['n-1', 'n-2']);
  });

  it('hides a notice after its lastDate has passed', () => {
    mockToday = '2026-12-15';
    vi.mocked(todayIso).mockReturnValue(mockToday);
    const result = filterVisibleNotices([futureNotice, expiringTodayNotice, expiredNotice]);
    expect(result.map((n) => n.id)).toEqual(['n-1']);
  });

  it('hides all notices once every lastDate has passed', () => {
    mockToday = '2026-12-19';
    vi.mocked(todayIso).mockReturnValue(mockToday);
    const result = filterVisibleNotices([futureNotice, expiringTodayNotice, expiredNotice]);
    expect(result).toEqual([]);
  });

  it('sorts visible non-expired notices by displayOrder', () => {
    const result = filterVisibleNotices([
      { ...expiredNotice, lastDate: '2026-12-20', displayOrder: 3 },
      { ...futureNotice, displayOrder: 1 },
      { ...expiringTodayNotice, displayOrder: 2 },
    ]);
    expect(result.map((n) => n.displayOrder)).toEqual([1, 2, 3]);
  });
});
