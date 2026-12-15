const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:', 'tel:']);

export function isSafeUrl(url) {
  if (url == null || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.length === 0) return false;
  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol;
    if (!ALLOWED_PROTOCOLS.has(protocol)) return false;
    if (protocol === 'https:' && (!parsed.hostname || parsed.hostname.length === 0)) return false;
    return true;
  } catch {
    return false;
  }
}

const YOUTUBE_HOSTS = new Set(['www.youtube.com', 'youtube.com', 'youtu.be']);
const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeEmbedUrl(url) {
  if (url == null || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (trimmed.length === 0) return null;
  try {
    const parsed = new URL(trimmed);
    if (!YOUTUBE_HOSTS.has(parsed.hostname)) return null;
    let videoId = null;
    if (parsed.hostname === 'youtu.be') {
      videoId = parsed.pathname.slice(1);
    } else {
      videoId = parsed.searchParams.get('v');
    }
    if (!videoId || !YOUTUBE_ID_RE.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&rel=0`;
  } catch {
    return null;
  }
}

function getCloudinaryHost() {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    const host = import.meta.env.VITE_CLOUDINARY_HOST;
    if (host && typeof host === 'string' && host.trim().length > 0) {
      return host
        .trim()
        .replace(/^https?:\/\//, '')
        .replace(/\/+$/, '');
    }
  }
  return null;
}

export function isAllowedMp4Url(url) {
  if (url == null || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.length === 0) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (!parsed.hostname || parsed.hostname.length === 0) return false;
    if (!parsed.pathname.toLowerCase().endsWith('.mp4')) return false;
    const allowedHosts = new Set([window.location.hostname]);
    const cloudinaryHost = getCloudinaryHost();
    if (cloudinaryHost) allowedHosts.add(cloudinaryHost);
    return allowedHosts.has(parsed.hostname);
  } catch {
    return false;
  }
}
