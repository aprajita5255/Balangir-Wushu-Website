const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = payload.error || payload.message || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.errors = payload.errors || null;
    throw err;
  }
  return payload;
}

export const publicApi = {
  getHome: () => request('/public/home'),
  getAbout: () => request('/public/about'),
  getMembers: () => request('/public/members'),
  getMemberBySlug: (slug) => request(`/public/members/${encodeURIComponent(slug)}`),
  getRecognitions: () => request('/public/recognitions'),
  getTestimonials: (category) =>
    request(`/public/testimonials${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  getDojos: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.location) qs.set('location', params.location);
    const query = qs.toString();
    return request(`/public/dojos${query ? `?${query}` : ''}`);
  },
  getDojoBySlug: (slug) => request(`/public/dojos/${encodeURIComponent(slug)}`),
  getAchievements: (level) =>
    request(
      `/public/achievements${level && level !== 'all' ? `?level=${encodeURIComponent(level)}` : ''}`
    ),
  getNews: (category) =>
    request(
      `/public/news${category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : ''}`
    ),
  getNewsBySlug: (slug) => request(`/public/news/${encodeURIComponent(slug)}`),
  getEvents: (status) =>
    request(
      `/public/events${status && status !== 'all' ? `?status=${encodeURIComponent(status)}` : ''}`
    ),
  getEventBySlug: (slug) => request(`/public/events/${encodeURIComponent(slug)}`),
  getGallery: () => request('/public/gallery'),
  getAlbumBySlug: (slug) => request(`/public/gallery/${encodeURIComponent(slug)}`),
  getContactInfo: () => request('/public/contact'),
  getFaqs: () => request('/public/faqs'),
  submitEnquiry: (data) =>
    request('/submissions/enquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  submitQuestion: (data) =>
    request('/submissions/questions', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
