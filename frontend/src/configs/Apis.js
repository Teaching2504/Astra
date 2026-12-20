import axios from "axios";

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
};

export default axios.create({ baseURL: "/api/v1", timeout: 15000 });
