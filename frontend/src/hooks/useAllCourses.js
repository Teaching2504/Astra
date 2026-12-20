import { useEffect, useState } from "react";
import Apis, { endpoints } from "../configs/Apis";

const MAX_PAGES = 10;
const cache = new Map();

const fetchAll = async (locale) => {
  const results = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const res = await Apis.get(endpoints.courses, { params: { page, locale } });
    results.push(...res.data.results);
    if (results.length >= res.data.count || res.data.results.length === 0) break;
  }
  return results;
};

const load = (locale) => {
  if (!cache.has(locale)) {
    const request = fetchAll(locale).catch((error) => {
      cache.delete(locale);
      throw error;
    });
    cache.set(locale, request);
  }
  return cache.get(locale);
};

export default function useAllCourses(locale) {
  const [state, setState] = useState({ courses: [], loading: true, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setState((current) => ({ ...current, loading: true, error: null }));
    load(locale)
      .then((courses) => active && setState({ courses, loading: false, error: null }))
      .catch((err) => active && setState({ courses: [], loading: false, error: { message: err.response?.data?.error } }));
    return () => {
      active = false;
    };
  }, [locale, reloadKey]);

  return { ...state, retry: () => setReloadKey((value) => value + 1) };
}
