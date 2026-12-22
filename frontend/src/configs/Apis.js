import axios from "axios";

export const TOKEN_KEY = "astra.token";

export const endpoints = {
  courses: "/courses",
  course: (slug) => `/courses/${encodeURIComponent(slug)}`,
  schedules: (slug) => `/courses/${encodeURIComponent(slug)}/schedules`,
  posts: "/posts",
  post: (slug) => `/posts/${encodeURIComponent(slug)}`,
  search: "/search",
  settings: "/settings",
  leads: "/leads",
  chat: "/chat",
  register: "/auth/register",
  login: "/auth/login",
  logout: "/auth/logout",
  me: "/auth/me",
};

const Apis = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api/v1", timeout: 15000 });

Apis.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default Apis;
