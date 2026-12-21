import { useState } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import CourseCard from "../components/courses/CourseCard";
import { ErrorMessage, Spinner } from "../components/common/Status";
import useCourses from "../hooks/useCourses";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";

const CATEGORIES = ["", "english", "chinese", "computer"];

export default function Courses() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = CATEGORIES.includes(searchParams.get("category")) ? searchParams.get("category") : "";
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const q = useDebounce(keyword.trim(), 500);
  const { courses, count, loading, error, hasMore, loadMore, retry } = useCourses({ q, category, locale: i18n.language });

  useDocumentTitle(t("courses.title"));

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setSearchParams(next, { replace: true });
  };

  const changeKeyword = (value) => {
    setKeyword(value);
    updateParams({ q: value.trim() });
  };

  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-12 lg:pt-16" aria-labelledby="courses-title">
      <header className="max-w-2xl">
        <h1 id="courses-title" className="text-[clamp(24px,3.4vw,40px)] font-bold">
          {t("courses.title")}
        </h1>
        <p className="mt-3 text-lg text-navy/70 dark:text-white/70">{t("courses.intro")}</p>
      </header>

      <div className="courses-toolbar mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
          {CATEGORIES.map((value) => {
            const active = value === category;
            return (
              <button
                key={value || "all"}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateParams({ category: value })}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-navy text-white dark:bg-yellow dark:text-navy"
                    : "border border-line bg-white text-navy hover:border-navy dark:border-white/15 dark:bg-night-surface dark:text-white dark:hover:border-yellow"
                }`}
              >
                {t(`category.${value || "all"}`)}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-80">
          <span className="sr-only">{t("courses.searchLabel")}</span>
          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/50 dark:text-white/50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={keyword}
            onChange={(event) => changeKeyword(event.target.value)}
            placeholder={t("courses.search")}
            maxLength={100}
            className="h-12 w-full rounded-full border border-line bg-white pl-12 pr-4 text-navy placeholder:text-navy/40 focus:border-navy focus:outline-none dark:border-white/15 dark:bg-night-surface dark:text-white dark:placeholder:text-white/40 dark:focus:border-yellow"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-navy/60 dark:text-white/60" aria-live="polite">
        {!loading && !error && t("courses.found", { count })}
      </p>

      <div className="courses-results">
        {error && courses.length === 0 ? (
          <div className="mt-6">
            <ErrorMessage message={error.message} onRetry={retry} />
          </div>
        ) : (
          <>
            {courses.length > 0 && (
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}

            {!loading && courses.length === 0 && <p className="py-16 text-center text-navy/60 dark:text-white/60">{t("courses.empty")}</p>}

            {loading && <Spinner />}

            {!loading && hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={loadMore}
                  className="rounded-full border-2 border-navy px-8 py-3 font-semibold text-navy transition hover:bg-navy hover:text-white dark:border-yellow dark:text-yellow dark:hover:bg-yellow dark:hover:text-navy"
                >
                  {t("courses.loadMore")}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
