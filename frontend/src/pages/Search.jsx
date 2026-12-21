import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../configs/Apis";
import CourseCard from "../components/courses/CourseCard";
import PageHero from "../components/common/PageHero";
import PostCard from "../components/posts/PostCard";
import SearchBox from "../components/layout/SearchBox";
import { ErrorMessage, Spinner } from "../components/common/Status";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";

const EMPTY = { courses: { count: 0, results: [] }, posts: { count: 0, results: [] } };

export default function Search() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const q = useDebounce(keyword.trim(), 500);
  const [state, setState] = useState({ data: EMPTY, loading: false, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useDocumentTitle(t("search.title"));

  useEffect(() => {
    setSearchParams(q ? { q } : {}, { replace: true });
    if (!q) {
      setState({ data: EMPTY, loading: false, error: null });
      return undefined;
    }

    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: null }));
    Apis.get(endpoints.search, { params: { q, locale: i18n.language }, signal: controller.signal })
      .then((res) => setState({ data: res.data, loading: false, error: null }))
      .catch((err) => {
        if (controller.signal.aborted) return;
        setState({ data: EMPTY, loading: false, error: { message: err.response?.data?.error } });
      });
    return () => controller.abort();
  }, [q, i18n.language, reloadKey, setSearchParams]);

  const { data, loading, error } = state;
  const total = data.courses.count + data.posts.count;

  return (
    <>
      <PageHero title={t("search.title")} text={t("search.text")}>
        <SearchBox value={keyword} onChange={setKeyword} placeholder={t("search.placeholder")} className="mt-6 max-w-xl" autoFocus />
      </PageHero>

      <div className="mx-auto max-w-[1280px] px-6 pt-10">
        {loading && <Spinner />}
        {error && !loading && <ErrorMessage message={error.message} onRetry={() => setReloadKey((value) => value + 1)} />}
        {!loading && !error && !q && <p className="py-10 text-center text-navy/60 dark:text-white/60">{t("search.hint")}</p>}
        {!loading && !error && q && (
          <>
            <p className="text-[12px] text-navy/60 dark:text-white/60" aria-live="polite">
              {t("search.found", { count: total, q })}
            </p>

            {data.courses.results.length > 0 && (
              <section className="mt-8">
                <h2 className="mb-5 text-xl font-bold">
                  {t("nav.courses")} <span className="text-[13px] font-medium text-navy/50 dark:text-white/50">({data.courses.count})</span>
                </h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {data.courses.results.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </section>
            )}

            {data.posts.results.length > 0 && (
              <section className="mt-14">
                <h2 className="mb-5 text-xl font-bold">
                  {t("search.posts")} <span className="text-[13px] font-medium text-navy/50 dark:text-white/50">({data.posts.count})</span>
                </h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {data.posts.results.map((post, index) => (
                    <PostCard key={post.id} post={post} index={index} />
                  ))}
                </div>
              </section>
            )}

            {total === 0 && <p className="py-16 text-center text-navy/60 dark:text-white/60">{t("search.empty")}</p>}
          </>
        )}
      </div>
    </>
  );
}
