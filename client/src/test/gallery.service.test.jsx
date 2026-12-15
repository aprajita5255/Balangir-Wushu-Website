import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import { getGallery, getAlbumBySlug } from '../services/gallery';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/gallery', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getGallery');
    vi.spyOn(publicApi, 'getAlbumBySlug');
  });

  afterEach(() => {
    publicApi.getGallery = vi.spyOn(publicApi, 'getGallery');
    publicApi.getAlbumBySlug = vi.spyOn(publicApi, 'getAlbumBySlug');
  });

  it('getGallery returns local data when flag is off', async () => {
    const result = await getGallery();
    expect(result.featuredPhotos).toHaveLength(7);
    expect(result.albums).toHaveLength(6);
    expect(result.videos).toHaveLength(3);
    expect(publicApi.getGallery).not.toHaveBeenCalled();
  });

  it('getGallery calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      featuredPhotos: [{ src: '/api/photo.jpg' }],
      albums: [],
      videos: [],
    });
    publicApi.getGallery = mock;
    const result = await getGallery();
    expect(mock).toHaveBeenCalled();
    expect(result.featuredPhotos).toEqual([{ src: '/api/photo.jpg' }]);
  });

  it('getGallery throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getGallery = mock;
    await expect(getGallery()).rejects.toThrow('API failed');
  });

  it('getGallery returns empty lists from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      featuredPhotos: [],
      albums: [],
      videos: [],
    });
    publicApi.getGallery = mock;
    const result = await getGallery();
    expect(result.featuredPhotos).toEqual([]);
    expect(result.albums).toEqual([]);
    expect(result.videos).toEqual([]);
  });

  it('getAlbumBySlug returns local data when flag is off', async () => {
    const result = await getAlbumBySlug('championships');
    expect(result.album).toBeDefined();
    expect(result.album.albumName).toBe('Championships');
    expect(publicApi.getAlbumBySlug).not.toHaveBeenCalled();
  });

  it('getAlbumBySlug returns null album for unknown slug when flag is off', async () => {
    const result = await getAlbumBySlug('non-existent-slug');
    expect(result.album).toBeNull();
  });

  it('getAlbumBySlug calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      album: { slug: 'api-slug', albumName: 'API Album' },
    });
    publicApi.getAlbumBySlug = mock;
    const result = await getAlbumBySlug('api-slug');
    expect(mock).toHaveBeenCalledWith('api-slug');
    expect(result.album.albumName).toBe('API Album');
  });

  it('getAlbumBySlug throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getAlbumBySlug = mock;
    await expect(getAlbumBySlug('any-slug')).rejects.toThrow('API failed');
  });
});
