import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { publicApi } from '../api/publicApi';
import {
  getFaqs,
  getTestimonials,
  getTestimonialCategories,
  getEnquiryTopics,
} from '../services/community';
import { isPublicApiEnabled } from '../config/publicApiFlag';

vi.mock('../config/publicApiFlag', () => ({
  isPublicApiEnabled: vi.fn(() => false),
}));

describe('services/community', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.mocked(isPublicApiEnabled).mockReturnValue(false);
    vi.spyOn(publicApi, 'getFaqs');
    vi.spyOn(publicApi, 'getTestimonials');
  });

  afterEach(() => {
    publicApi.getFaqs = vi.spyOn(publicApi, 'getFaqs');
    publicApi.getTestimonials = vi.spyOn(publicApi, 'getTestimonials');
  });

  it('getFaqs returns local data when flag is off', async () => {
    const result = await getFaqs();
    expect(result.faqs).toHaveLength(5);
    expect(publicApi.getFaqs).not.toHaveBeenCalled();
  });

  it('getFaqs calls publicApi when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ faqs: [{ id: 'api-faq' }] });
    publicApi.getFaqs = mock;
    const result = await getFaqs();
    expect(mock).toHaveBeenCalled();
    expect(result.faqs).toEqual([{ id: 'api-faq' }]);
  });

  it('getFaqs throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getFaqs = mock;
    await expect(getFaqs()).rejects.toThrow('API failed');
  });

  it('getFaqs returns empty faqs list from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ faqs: [] });
    publicApi.getFaqs = mock;
    const result = await getFaqs();
    expect(result.faqs).toEqual([]);
  });

  it('getTestimonials returns local data when flag is off', async () => {
    const result = await getTestimonials();
    expect(result.testimonials).toHaveLength(6);
    expect(publicApi.getTestimonials).not.toHaveBeenCalled();
  });

  it('getTestimonials calls publicApi with category when flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({
      testimonials: [{ id: 'api-testimonial' }],
    });
    publicApi.getTestimonials = mock;
    const result = await getTestimonials('athlete');
    expect(mock).toHaveBeenCalledWith('athlete');
    expect(result.testimonials).toEqual([{ id: 'api-testimonial' }]);
  });

  it('getTestimonials throws when API errors and flag is on', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockRejectedValue(new Error('API failed'));
    publicApi.getTestimonials = mock;
    await expect(getTestimonials()).rejects.toThrow('API failed');
  });

  it('getTestimonials returns empty testimonials list from API when flag is on (no fallback)', async () => {
    vi.mocked(isPublicApiEnabled).mockReturnValue(true);
    const mock = vi.fn().mockResolvedValue({ testimonials: [] });
    publicApi.getTestimonials = mock;
    const result = await getTestimonials();
    expect(result.testimonials).toEqual([]);
  });

  it('getTestimonialCategories returns local categories', async () => {
    const result = getTestimonialCategories();
    expect(result).toHaveLength(3);
    expect(result[0].key).toBe('athlete');
  });

  it('getEnquiryTopics returns local topics', async () => {
    const result = getEnquiryTopics();
    expect(result).toContain('General');
    expect(result).toContain('Dojo Information');
    expect(result).toHaveLength(5);
  });
});
