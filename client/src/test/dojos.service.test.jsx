import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import { getDojos, getDojoBySlug, getTownLocalities, getDistrictCentres } from '../services/dojos';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/dojos', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getDojos');
    vi.spyOn(publicApi, 'getDojoBySlug');
  });

  afterEach(() => {
    publicApi.getDojos = vi.spyOn(publicApi, 'getDojos');
    publicApi.getDojoBySlug = vi.spyOn(publicApi, 'getDojoBySlug');
  });

  it('getDojos returns local data when flag is off', async () => {
    const result = await getDojos();
    expect(result.dojos).toHaveLength(5);
    expect(publicApi.getDojos).not.toHaveBeenCalled();
  });

  it('getDojos calls publicApi with params when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ dojos: [{ slug: 'api-dojo' }] });
    publicApi.getDojos = mock;
    const result = await getDojos({ search: 'bdwa' });
    expect(mock).toHaveBeenCalledWith({ search: 'bdwa' });
    expect(result.dojos).toEqual([{ slug: 'api-dojo' }]);
  });

  it('getDojos throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getDojos = mock;
    await expect(getDojos()).rejects.toThrow('API failed');
  });

  it('getDojos returns empty dojos list from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ dojos: [] });
    publicApi.getDojos = mock;
    const result = await getDojos();
    expect(result.dojos).toEqual([]);
  });

  it('getDojoBySlug returns local data when flag is off', async () => {
    const result = await getDojoBySlug('bdwa-central-training-hall');
    expect(result.dojo).toBeDefined();
    expect(result.dojo.name).toBe('BDWA Central Training Hall');
    expect(publicApi.getDojoBySlug).not.toHaveBeenCalled();
  });

  it('getDojoBySlug returns null dojo for unknown slug when flag is off', async () => {
    const result = await getDojoBySlug('non-existent-slug');
    expect(result.dojo).toBeNull();
  });

  it('getDojoBySlug calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      dojo: { slug: 'api-slug', name: 'API Dojo' },
    });
    publicApi.getDojoBySlug = mock;
    const result = await getDojoBySlug('api-slug');
    expect(mock).toHaveBeenCalledWith('api-slug');
    expect(result.dojo.name).toBe('API Dojo');
  });

  it('getDojoBySlug throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getDojoBySlug = mock;
    await expect(getDojoBySlug('any-slug')).rejects.toThrow('API failed');
  });

  it('getTownLocalities returns local localities', async () => {
    const result = getTownLocalities();
    expect(result).toContain('Saraswati Nagar');
    expect(result).toHaveLength(13);
  });

  it('getDistrictCentres returns local centres', async () => {
    const result = getDistrictCentres();
    expect(result).toContain('Patnagarh');
    expect(result).toHaveLength(14);
  });
});
