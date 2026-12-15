import { describe, it, expect } from 'vitest';
import { isSafeUrl, getYouTubeEmbedUrl, isAllowedMp4Url } from '../utils/safeUrl';

describe('isSafeUrl', () => {
  it.each([
    ['https://example.com', true],
    ['https://www.example.com/path?query=1', true],
    ['mailto:info@example.com', true],
    ['tel:+911234567890', true],
    ['javascript:alert(1)', false],
    ['data:text/html,<script>alert(1)</script>', false],
    ['http://example.com', false],
    ['', false],
    ['not-a-url', false],
    [null, false],
    [undefined, false],
  ])('returns %s for %s', (input, expected) => {
    expect(isSafeUrl(input)).toBe(expected);
  });

  it('rejects vbscript and file schemes', () => {
    expect(isSafeUrl('vbscript:alert(1)')).toBe(false);
    expect(isSafeUrl('file:///etc/passwd')).toBe(false);
  });

  it('rejects https URLs with no hostname', () => {
    expect(isSafeUrl('https://')).toBe(false);
    expect(isSafeUrl('https://   ')).toBe(false);
  });

  it('handles non-string inputs without throwing', () => {
    expect(() => isSafeUrl(123)).not.toThrow();
    expect(() => isSafeUrl({})).not.toThrow();
    expect(isSafeUrl(123)).toBe(false);
    expect(isSafeUrl({})).toBe(false);
  });
});

describe('getYouTubeEmbedUrl', () => {
  it('accepts valid youtube.com URL', () => {
    expect(getYouTubeEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0'
    );
  });

  it('accepts valid www.youtube.com URL', () => {
    expect(getYouTubeEmbedUrl('https://youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0'
    );
  });

  it('accepts valid youtu.be URL', () => {
    expect(getYouTubeEmbedUrl('https://youtu.be/dQw4w9WgXcQ')).toBe(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0'
    );
  });

  it('rejects invalid video ID length', () => {
    expect(getYouTubeEmbedUrl('https://www.youtube.com/watch?v=short')).toBeNull();
    expect(getYouTubeEmbedUrl('https://www.youtube.com/watch?v=thisistoolong123')).toBeNull();
  });

  it('rejects missing video ID', () => {
    expect(getYouTubeEmbedUrl('https://www.youtube.com/watch')).toBeNull();
    expect(getYouTubeEmbedUrl('https://www.youtube.com/')).toBeNull();
  });

  it('rejects lookalike YouTube domains', () => {
    expect(getYouTubeEmbedUrl('https://notyoutube.com/watch?v=abc')).toBeNull();
    expect(getYouTubeEmbedUrl('https://youtube.com.attacker.example/watch?v=abc')).toBeNull();
    expect(getYouTubeEmbedUrl('https://youtube.example.com/watch?v=abc')).toBeNull();
  });

  it('rejects non-Youtube URLs', () => {
    expect(getYouTubeEmbedUrl('https://example.com/video.mp4')).toBeNull();
    expect(getYouTubeEmbedUrl('javascript:alert(1)')).toBeNull();
    expect(getYouTubeEmbedUrl('')).toBeNull();
    expect(getYouTubeEmbedUrl(null)).toBeNull();
  });
});

describe('isAllowedMp4Url', () => {
  const originHost = window.location.hostname;

  it('allows HTTPS MP4 from the association origin', () => {
    expect(isAllowedMp4Url(`https://${originHost}/assets/video/sample.mp4`)).toBe(true);
  });

  it('rejects HTTP MP4', () => {
    expect(isAllowedMp4Url(`http://${originHost}/assets/video/sample.mp4`)).toBe(false);
  });

  it('rejects non-MP4 extension', () => {
    expect(isAllowedMp4Url(`https://${originHost}/assets/video/sample.webm`)).toBe(false);
    expect(isAllowedMp4Url(`https://${originHost}/assets/video/sample.avi`)).toBe(false);
  });

  it('rejects arbitrary external HTTPS MP4', () => {
    expect(isAllowedMp4Url('https://evil.example.com/payload.mp4')).toBe(false);
  });

  it('rejects malformed and empty inputs', () => {
    expect(isAllowedMp4Url('')).toBe(false);
    expect(isAllowedMp4Url(null)).toBe(false);
    expect(isAllowedMp4Url(undefined)).toBe(false);
    expect(isAllowedMp4Url('not-a-url')).toBe(false);
  });
});
