import { useEffect, useState } from "react";
import Apis, { endpoints } from "../configs/Apis";

export default function usePosts({ postType, locale }) {
  const [state, setState] = useState({ posts: [], count: 0, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    const params = { locale };
    if (postType) params.post_type = postType;

    setState((current) => ({ ...current, loading: true, error: null }));
    Apis.get(endpoints.posts, { params, signal: controller.signal })
      .then((res) => setState({ posts: res.data.results, count: res.data.count, loading: false, error: null }))
      .catch((err) => {
        if (controller.signal.aborted) return;
        setState({ posts: [], count: 0, loading: false, error: { message: err.response?.data?.error } });
      });

    return () => controller.abort();
  }, [postType, locale]);

  return state;
}
