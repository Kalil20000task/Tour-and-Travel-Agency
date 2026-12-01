import axios from 'axios';

/**
 * One HTTP client for the whole site.
 * - Dev: calls /api, which Vite proxies to the backend (see vite.config.ts) - no CORS setup needed.
 * - Production: set VITE_API_URL (e.g. https://api.example.com/api) at build time.
 */
export const TOKEN_KEY = 'eri_tours_token';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Session expired or revoked -> forget the token and send the user to the login page.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const onAdmin = window.location.pathname.startsWith('/admin');
    if (err.response?.status === 401 && onAdmin && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.assign('/login');
    }
    return Promise.reject(err);
  },
);

/** Human-readable error message from an API error. */
export function apiError(err: unknown, fallback = 'Something went wrong. Please try again.'): string {
  const e = err as { response?: { data?: { error?: string; message?: string } }; message?: string };
  return e?.response?.data?.error || e?.response?.data?.message || (e?.response ? fallback : 'Cannot reach the server. Is the backend running?');
}

export interface TourPackage {
  _id: string;
  id: string;
  slug: string;
  title: string;
  destination: string;
  duration: string;
  durationDays?: number;
  category: string;
  price: number;
  originalPrice?: number;
  maxGroup?: number;
  rating?: number;
  reviews?: number;
  image?: string;
  images?: string[];
  description?: string;
  features?: string[];
  highlights?: string[];
  itinerary?: { day: number; title: string; description?: string }[];
  inclusions?: string[];
  exclusions?: string[];
  status: 'active' | 'inactive';
  bookings?: number;
}
