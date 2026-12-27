import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { EVENTS_LIST } from '../data/eventsData';
import { todayIso } from '../utils/formatDate';

export function getEventStatus(startDate, endDate, referenceDate = todayIso()) {
  if (!startDate) return 'past';
  if (referenceDate < startDate) return 'upcoming';
  if (referenceDate <= (endDate || startDate)) return 'ongoing';
  return 'past';
}

export function getVisibleEvents() {
  return EVENTS_LIST.filter((e) => e.visible !== false)
    .sort((a, b) => {
      const orderDiff = (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
      if (orderDiff !== 0) return orderDiff;
      return String(a.slug || '').localeCompare(String(b.slug || ''));
    })
    .map((e) => ({
      ...e,
      status: getEventStatus(e.startDate, e.endDate),
    }));
}

export function getEventBySlug(slug) {
  const event = EVENTS_LIST.find((e) => e.slug === slug);
  if (!event || event.visible === false) return null;
  return {
    ...event,
    status: getEventStatus(event.startDate, event.endDate),
  };
}

export async function getVisibleEventsFromApi() {
  if (!isPublicApiEnabled()) return getVisibleEvents();
  const res = await publicApi.getEvents();
  return res.data?.events || [];
}

export async function getEventBySlugFromApi(slug) {
  if (!isPublicApiEnabled()) return getEventBySlug(slug);
  const res = await publicApi.getEventBySlug(slug);
  return res.data?.event || null;
}
