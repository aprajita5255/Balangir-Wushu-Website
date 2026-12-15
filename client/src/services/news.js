import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import {
  NEWS_ARTICLES,
  ANNOUNCEMENTS_NOTICES,
  NEWS_CATEGORIES,
  NEWS_OTHER_CATEGORIES,
} from '../data/newsData';
import { todayIso } from '../utils/formatDate';

function sortNewsByDateThenOrder(articles) {
  return articles.slice().sort((a, b) => {
    const dateDiff = String(b.date || '').localeCompare(String(a.date || ''));
    if (dateDiff !== 0) return dateDiff;
    return (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
  });
}

function filterVisibleArticles(articles) {
  return articles.filter((a) => a.visible !== false);
}

function filterVisibleNotices(notices) {
  const today = todayIso();
  return notices
    .filter((n) => n.visible !== false && n.lastDate >= today)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

export { filterVisibleArticles, filterVisibleNotices, sortNewsByDateThenOrder };
export async function getNews(category) {
  if (isPublicApiEnabled()) {
    const { articles: apiArticles = [], notices: apiNotices = [] } =
      (await publicApi.getNews(category)) || {};
    const visibleArticles = filterVisibleArticles(apiArticles);
    const sortedArticles = sortNewsByDateThenOrder(visibleArticles);
    const notices = filterVisibleNotices(apiNotices);
    return { articles: sortedArticles, notices };
  }
  const visibleArticles = NEWS_ARTICLES.filter((a) => a.visible !== false);
  const sortedArticles = sortNewsByDateThenOrder(visibleArticles);
  const notices = filterVisibleNotices(ANNOUNCEMENTS_NOTICES);
  return {
    articles: sortedArticles,
    notices,
  };
}

export async function getNewsBySlug(slug) {
  if (isPublicApiEnabled()) {
    const { article } = (await publicApi.getNewsBySlug(slug)) || {};
    if (!article || article.visible === false) return { article: null };
    return { article };
  }
  const article = NEWS_ARTICLES.find((a) => a.slug === slug && a.visible !== false) || null;
  return { article };
}

export function getNewsCategories() {
  return NEWS_CATEGORIES;
}

export function getNewsOtherCategories() {
  return NEWS_OTHER_CATEGORIES;
}
