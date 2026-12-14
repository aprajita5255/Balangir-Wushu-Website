import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import {
  NEWS_ARTICLES,
  ANNOUNCEMENTS_NOTICES,
  NEWS_CATEGORIES,
  NEWS_OTHER_CATEGORIES,
} from '../data/newsData';

export async function getNews(category) {
  if (isPublicApiEnabled()) return publicApi.getNews(category);
  return {
    articles: NEWS_ARTICLES,
    notices: ANNOUNCEMENTS_NOTICES,
  };
}

export async function getNewsBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getNewsBySlug(slug);
  const article = NEWS_ARTICLES.find((a) => a.slug === slug) || null;
  return { article };
}

export function getNewsCategories() {
  return NEWS_CATEGORIES;
}

export function getNewsOtherCategories() {
  return NEWS_OTHER_CATEGORIES;
}
