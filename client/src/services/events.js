import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { EVENTS_LIST } from '../data/eventsData';

export async function getEvents(status) {
  if (isPublicApiEnabled()) return publicApi.getEvents(status);
  return { events: EVENTS_LIST };
}

export async function getEventBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getEventBySlug(slug);
  const event = EVENTS_LIST.find((e) => e.slug === slug) || null;
  return { event };
}
