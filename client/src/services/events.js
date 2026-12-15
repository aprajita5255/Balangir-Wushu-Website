import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { getVisibleEvents, getEventBySlug as getEventBySlugService } from './eventsService';

export async function getEvents(status) {
  if (isPublicApiEnabled()) return publicApi.getEvents(status);
  return { events: getVisibleEvents() };
}

export async function getEventBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getEventBySlug(slug);
  const event = getEventBySlugService(slug);
  return { event };
}

export { getEventStatus } from './eventsService';
