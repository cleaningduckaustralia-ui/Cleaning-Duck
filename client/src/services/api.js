import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// The server sleeps when idle and can take up to a minute to start, so form posts wait longer
// and pages with a form wake it early. Otherwise the first enquiry of the day can fail.
export const SLOW_START = { timeout: 90000 };
let woken = false;
export const wakeServer = () => {
  if (woken) return;
  woken = true;
  api.get('/health', SLOW_START).catch(() => { woken = false; });
};

export default api;
