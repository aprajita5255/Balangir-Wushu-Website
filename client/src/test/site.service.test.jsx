import { describe, it, expect, vi, beforeEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import {
  getHome,
  getAbout,
  getRecognitions,
  getContactInfo,
  getQuickNavCards,
  getAboutData,
  getPartnersSponsors,
  getSiteConfig,
  getHeroData,
} from '../services/site';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/site', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getHome');
    vi.spyOn(publicApi, 'getAbout');
    vi.spyOn(publicApi, 'getRecognitions');
    vi.spyOn(publicApi, 'getContactInfo');
  });

  it('getHome returns local data when flag is off', async () => {
    const result = await getHome();
    expect(result.hero).toBeDefined();
    expect(result.hero.mainHeadingLine1).toBe('WUSHU');
    expect(publicApi.getHome).not.toHaveBeenCalled();
  });

  it('getHome calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ hero: { mainHeadingLine1: 'API HERO' } });
    publicApi.getHome = mock;
    const result = await getHome();
    expect(result.hero.mainHeadingLine1).toBe('API HERO');
    expect(mock).toHaveBeenCalled();
  });

  it('getHome throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getHome = mock;
    await expect(getHome()).rejects.toThrow('API failed');
  });

  it('getHome returns empty object from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({});
    publicApi.getHome = mock;
    const result = await getHome();
    expect(result).toEqual({});
  });

  it('getAbout returns local data when flag is off', async () => {
    const result = await getAbout();
    expect(result.about).toBeDefined();
    expect(publicApi.getAbout).not.toHaveBeenCalled();
  });

  it('getAbout calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ about: { heading: 'API ABOUT' } });
    publicApi.getAbout = mock;
    const result = await getAbout();
    expect(result.about.heading).toBe('API ABOUT');
    expect(mock).toHaveBeenCalled();
  });

  it('getRecognitions returns local data when flag is off', async () => {
    const result = await getRecognitions();
    expect(result.recognitions).toHaveLength(4);
    expect(publicApi.getRecognitions).not.toHaveBeenCalled();
  });

  it('getContactInfo returns local data when flag is off', async () => {
    const result = await getContactInfo();
    expect(result.associationName).toBe('Balangir District Wushu Association');
    expect(publicApi.getContactInfo).not.toHaveBeenCalled();
  });

  it('getQuickNavCards returns local data', async () => {
    const result = getQuickNavCards();
    expect(result).toHaveLength(4);
  });

  it('getAboutData returns local data', async () => {
    const result = getAboutData();
    expect(result.heading).toBe('ABOUT US');
  });

  it('getPartnersSponsors returns local data', async () => {
    const result = getPartnersSponsors();
    expect(result).toHaveLength(11);
  });

  it('getSiteConfig returns local data', async () => {
    const result = getSiteConfig();
    expect(result.associationName).toBe('Balangir District Wushu Association');
  });

  it('getHeroData returns local data', async () => {
    const result = getHeroData();
    expect(result.mainHeadingLine1).toBe('WUSHU');
  });
});
