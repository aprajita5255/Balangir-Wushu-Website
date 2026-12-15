import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import { getEvents, getEventBySlug } from '../services/events';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/events', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getEvents');
    vi.spyOn(publicApi, 'getEventBySlug');
  });

  afterEach(() => {
    publicApi.getEvents = vi.spyOn(publicApi, 'getEvents');
    publicApi.getEventBySlug = vi.spyOn(publicApi, 'getEventBySlug');
  });

  it('getEvents returns local data when flag is off', async () => {
    const result = await getEvents();
    expect(result.events).toHaveLength(7);
    expect(publicApi.getEvents).not.toHaveBeenCalled();
  });

  it('getEvents calls publicApi with status when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ events: [{ slug: 'api-event' }] });
    publicApi.getEvents = mock;
    const result = await getEvents('upcoming');
    expect(mock).toHaveBeenCalledWith('upcoming');
    expect(result.events).toEqual([{ slug: 'api-event' }]);
  });

  it('getEvents throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getEvents = mock;
    await expect(getEvents()).rejects.toThrow('API failed');
  });

  it('getEvents returns empty events list from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ events: [] });
    publicApi.getEvents = mock;
    const result = await getEvents();
    expect(result.events).toEqual([]);
  });

  it('getEventBySlug returns local data when flag is off', async () => {
    const result = await getEventBySlug('balangir-district-wushu-championship');
    expect(result.event).toBeDefined();
    expect(result.event.eventName).toContain('District Annual Wushu Championship');
    expect(publicApi.getEventBySlug).not.toHaveBeenCalled();
  });

  it('getEventBySlug returns null event for unknown slug when flag is off', async () => {
    const result = await getEventBySlug('non-existent-slug');
    expect(result.event).toBeNull();
  });

  it('getEventBySlug calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      event: { slug: 'api-slug', eventName: 'API Event' },
    });
    publicApi.getEventBySlug = mock;
    const result = await getEventBySlug('api-slug');
    expect(mock).toHaveBeenCalledWith('api-slug');
    expect(result.event.eventName).toBe('API Event');
  });

  it('getEventBySlug throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getEventBySlug = mock;
    await expect(getEventBySlug('any-slug')).rejects.toThrow('API failed');
  });
});
