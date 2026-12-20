import { useCallback, useEffect, useRef, useState } from "react";
import Apis, { endpoints } from "../configs/Apis";

export default function usePostList({ postType = "", q = "", locale }) {
  const [posts, setPosts] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const filtersKey = `${postType}|${q}|${locale}`;
  const lastFilters = useRef(filtersKey);

  useEffect(() => {
    if (lastFilters.current !== filtersKey) {
      lastFilters.current = filtersKey;
      if (page !== 1) {
        setPage(1);
        return undefined;
      }
    }

    const controller = new AbortController();
    const params = { page, locale };
    if (postType) params.post_type = postType;
    if (q) params.q = q;

    setLoading(true);
    setError(null);
    Apis.get(endpoints.posts, { params, signal: controller.signal })
      .then((res) => {
        setCount(res.data.count);
        setPosts((current) => (page === 1 ? res.data.results : [...current, ...res.data.results]));
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError({ message: err.response?.data?.error });
        if (page === 1) setPosts([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [filtersKey, page, reloadKey]);

  const loadMore = useCallback(() => setPage((value) => value + 1), []);
  const retry = useCallback(() => setReloadKey((value) => value + 1), []);

  return { posts, count, loading, error, hasMore: posts.length < count, loadMore, retry };
}
