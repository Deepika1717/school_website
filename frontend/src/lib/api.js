const API_BASE = '/api';

const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('edvora_token');
  }
  return null;
};

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

const jsonHeaders = () => ({ 'Content-Type': 'application/json' });

// ─── Auth ────────────────────────────────────────────────
export const apiLogin = (data) =>
  fetch(`${API_BASE}/auth/login`, {
    method: 'POST', headers: jsonHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

export const apiRegister = (data) =>
  fetch(`${API_BASE}/auth/register`, {
    method: 'POST', headers: jsonHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

// ─── Public ──────────────────────────────────────────────
export const fetchAnnouncements = () =>
  fetch(`${API_BASE}/announcements`).then((r) => r.json());

export const fetchGallery = (params = '') =>
  fetch(`${API_BASE}/gallery${params}`).then((r) => r.json());

export const fetchTimetable = (params = '') =>
  fetch(`${API_BASE}/timetable${params}`).then((r) => r.json());

export const fetchMaterials = (params = '') =>
  fetch(`${API_BASE}/materials${params}`).then((r) => r.json());

export const submitAdmission = (data) =>
  fetch(`${API_BASE}/admissions`, {
    method: 'POST', headers: jsonHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

export const submitContact = (data) =>
  fetch(`${API_BASE}/contact`, {
    method: 'POST', headers: jsonHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

// ─── Admin ───────────────────────────────────────────────
export const adminFetch = (path) =>
  fetch(`${API_BASE}/admin${path}`, { headers: authHeaders() }).then((r) => r.json());

export const adminPost = (path, data) =>
  fetch(`${API_BASE}/admin${path}`, {
    method: 'POST', headers: authHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

export const adminPut = (path, data) =>
  fetch(`${API_BASE}/admin${path}`, {
    method: 'PUT', headers: authHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

export const adminDelete = (path) =>
  fetch(`${API_BASE}/admin${path}`, {
    method: 'DELETE', headers: authHeaders(),
  }).then((r) => r.json());

export const adminPostForm = (path, formData) =>
  fetch(`${API_BASE}/admin${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  }).then((r) => r.json());

// ─── Teacher ─────────────────────────────────────────────
export const teacherFetch = (path) =>
  fetch(`${API_BASE}/teacher${path}`, { headers: authHeaders() }).then((r) => r.json());

export const teacherPost = (path, data) =>
  fetch(`${API_BASE}/teacher${path}`, {
    method: 'POST', headers: authHeaders(), body: JSON.stringify(data),
  }).then((r) => r.json());

export const teacherPostForm = (path, formData) =>
  fetch(`${API_BASE}/teacher${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  }).then((r) => r.json());

// ─── Student ─────────────────────────────────────────────
export const studentFetch = (path) =>
  fetch(`${API_BASE}/student${path}`, { headers: authHeaders() }).then((r) => r.json());

// ─── Parent ──────────────────────────────────────────────
export const parentFetch = (path) =>
  fetch(`${API_BASE}/parent${path}`, { headers: authHeaders() }).then((r) => r.json());
