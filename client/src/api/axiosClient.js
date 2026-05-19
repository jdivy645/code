import axios from 'axios';

// In dev (vite dev server) default to the local Express on :5000.
// In a production build (Vercel) default to the same-origin /api route.
const baseURL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

const axiosClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

axiosClient.interceptors.response.use(
  (r) => r,
  (err) => {
    const data = err?.response?.data;
    const message =
      data?.message ||
      err?.message ||
      'Network error. Please check the server.';
    const friendly =
      data?.code === 'DB_UNAVAILABLE'
        ? 'Database is offline. Start MongoDB (or set your Atlas URI in server/.env) and try again.'
        : message;
    const e = new Error(friendly);
    e.code = data?.code;
    e.status = err?.response?.status;
    return Promise.reject(e);
  }
);

export default axiosClient;
