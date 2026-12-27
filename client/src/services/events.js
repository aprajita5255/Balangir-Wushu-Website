import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { getVisibleEvents, getEventBySlug as getEventBySlugService } from './eventsService';
import { CALENDAR_CONFIG } from '../data/eventsData';

export async function getEvents(status) {
  if (isPublicApiEnabled()) return publicApi.getEvents(status);
  return { events: getVisibleEvents() };
}

export async function getEventBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getEventBySlug(slug);
  const event = getEventBySlugService(slug);
  return { event };
}

export function getCalendarConfig() {
  return CALENDAR_CONFIG;
}

export { getEventStatus } from './eventsService';
