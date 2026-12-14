import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import {
  getMembers,
  getMemberBySlug,
  getMemberDetailsMap,
  getSiteConfig,
} from '../services/members';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/members', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getMembers');
    vi.spyOn(publicApi, 'getMemberBySlug');
  });

  afterEach(() => {
    publicApi.getMembers = vi.spyOn(publicApi, 'getMembers');
    publicApi.getMemberBySlug = vi.spyOn(publicApi, 'getMemberBySlug');
  });

  it('getMembers returns local data when flag is off', async () => {
    const result = await getMembers();
    expect(result.members).toHaveLength(9);
    expect(result.partners).toHaveLength(11);
    expect(publicApi.getMembers).not.toHaveBeenCalled();
  });

  it('getMembers calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      members: [{ slug: 'api-member' }],
      partners: [],
    });
    publicApi.getMembers = mock;
    const result = await getMembers();
    expect(mock).toHaveBeenCalled();
    expect(result.members).toEqual([{ slug: 'api-member' }]);
  });

  it('getMembers throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getMembers = mock;
    await expect(getMembers()).rejects.toThrow('API failed');
  });

  it('getMembers returns empty lists from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ members: [], partners: [] });
    publicApi.getMembers = mock;
    const result = await getMembers();
    expect(result.members).toEqual([]);
    expect(result.partners).toEqual([]);
  });

  it('getMemberBySlug returns local data when flag is off', async () => {
    const result = await getMemberBySlug('yudhisthir-gurhandi');
    expect(result.member).toBeDefined();
    expect(result.member.badge).toBe('GENERAL SECRETARY');
    expect(publicApi.getMemberBySlug).not.toHaveBeenCalled();
  });

  it('getMemberBySlug returns null member for unknown slug when flag is off', async () => {
    const result = await getMemberBySlug('non-existent-slug');
    expect(result.member).toBeNull();
  });

  it('getMemberBySlug calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      member: { slug: 'api-slug', name: 'API Member' },
    });
    publicApi.getMemberBySlug = mock;
    const result = await getMemberBySlug('api-slug');
    expect(mock).toHaveBeenCalledWith('api-slug');
    expect(result.member.name).toBe('API Member');
  });

  it('getMemberBySlug throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getMemberBySlug = mock;
    await expect(getMemberBySlug('any-slug')).rejects.toThrow('API failed');
  });

  it('getMemberDetailsMap returns local map', async () => {
    const result = getMemberDetailsMap();
    expect(result['yudhisthir-gurhandi']).toBeDefined();
    expect(Object.keys(result)).toHaveLength(6);
  });

  it('getSiteConfig returns local config', async () => {
    const result = getSiteConfig();
    expect(result.associationName).toBe('Balangir District Wushu Association');
  });
});
