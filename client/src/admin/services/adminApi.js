const API_BASE = '/api/admin';

async function request(path, options = {}) {
  const headers = {};
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers,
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

function crudApi(basePath) {
  return {
    list: (params = {}) => {
      const qs = new URLSearchParams();
      if (params.search) qs.set('search', params.search);
      if (params.page) qs.set('page', params.page);
      if (params.limit) qs.set('limit', params.limit);
      if (params.isVisible !== undefined) qs.set('isVisible', params.isVisible);
      return request(`${basePath}${qs.toString() ? `?${qs.toString()}` : ''}`);
    },
    create: (data) => request(basePath, { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => request(`${basePath}/${id}`),
    update: (id, data) =>
      request(`${basePath}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    delete: (id) => request(`${basePath}/${id}`, { method: 'DELETE' }),
    toggleVisibility: (id) => request(`${basePath}/${id}/hide`, { method: 'PATCH' }),
  };
}

export const adminApi = {
  auth: {
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    logout: () => request('/auth/logout', { method: 'POST' }),
    me: () => request('/auth/me'),
    changePassword: (data) =>
      request('/auth/change-password', { method: 'POST', body: JSON.stringify(data) }),
    forgotPassword: (data) =>
      request('/auth/forgot-password', { method: 'POST', body: JSON.stringify(data) }),
    resetPassword: (token, data) =>
      request(`/auth/reset-password/${token}`, { method: 'POST', body: JSON.stringify(data) }),
  },
  users: crudApi('/users'),
  roles: crudApi('/roles'),
  permissions: {
    list: () => request('/permissions'),
    seed: () => request('/permissions/seed', { method: 'POST' }),
    initialize: () => request('/permissions/initialize', { method: 'POST' }),
  },
  home: {
    hero: crudApi('/home'),
    quicknav: crudApi('/quicknav'),
  },
  about: crudApi('/about'),
  members: crudApi('/members'),
  recognitions: crudApi('/recognitions'),
  brochure: crudApi('/brochure'),
  dojos: crudApi('/dojos'),
  achievements: crudApi('/achievements'),
  news: crudApi('/news'),
  notices: crudApi('/notices'),
  events: crudApi('/events'),
  gallery: crudApi('/gallery'),
  testimonials: crudApi('/testimonials'),
  faqs: crudApi('/faqs'),
  partners: crudApi('/partners'),
  liveupdates: crudApi('/liveupdates'),
  contact: crudApi('/contact'),
  settings: {
    list: () => request('/settings'),
    create: (data) => request('/settings', { method: 'POST', body: JSON.stringify(data) }),
    get: (key) => request(`/settings/${key}`),
    contact: {
      get: () => request('/contact-details'),
      update: (data) => request('/contact-details', { method: 'POST', body: JSON.stringify(data) }),
    },
    social: {
      list: () => request('/social-links'),
      create: (data) => request('/social-links', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) =>
        request(`/social-links/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
      delete: (id) => request(`/social-links/${id}`, { method: 'DELETE' }),
    },
    navbar: {
      get: () => request('/navbar'),
      update: (data) => request('/navbar', { method: 'PATCH', body: JSON.stringify(data) }),
    },
    footer: {
      get: () => request('/footer'),
      update: (data) => request('/footer', { method: 'PATCH', body: JSON.stringify(data) }),
    },
  },
  upload: {
    image: (file, alt = '') => {
      const formData = new FormData();
      formData.append('image', file);
      if (alt) formData.append('alt', alt);
      return request('/upload/upload', {
        method: 'POST',
        body: formData,
        headers: {},
      });
    },
    delete: (publicId) =>
      request('/upload/delete', {
        method: 'DELETE',
        body: JSON.stringify({ publicId }),
      }),
  },
  submissions: {
    enquiries: {
      list: () => request('/enquiries'),
      delete: (id) => request(`/enquiries/${id}`, { method: 'DELETE' }),
    },
    questions: {
      list: () => request('/questions'),
      delete: (id) => request(`/questions/${id}`, { method: 'DELETE' }),
    },
  },
};
