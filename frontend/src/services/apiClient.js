import axios from 'axios';

// Single axios instance — base URL comes from env so prod builds can point
// at a different host. Vite dev server proxies /api to the backend (see vite.config.js).
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// AUTH_MIDDLEWARE_HERE — attach Authorization header once login exists:
// apiClient.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export default apiClient;
