import { useState } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import PageHero from "../components/common/PageHero";
import PostCard from "../components/posts/PostCard";
import SearchBox from "../components/layout/SearchBox";
import { ErrorMessage, Spinner } from "../components/common/Status";
import usePostList from "../hooks/usePostList";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useSettings } from "../contexts/SettingsContext";
import { useLeadModal } from "../contexts/LeadModalContext";

const ACTIVITY_TYPES = ["", "activity", "event"];

export default function Posts({ kind = "news" }) {
  const { t, i18n } = useTranslation();
  const settings = useSettings();
  const openLead = useLeadModal();
  const [searchParams, setSearchParams] = useSearchParams();
  const isJobs = kind === "jobs";
  const requested = searchParams.get("loai") || "";
  const type = isJobs ? "recruitment" : ACTIVITY_TYPES.includes(requested) ? requested : "";
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const q = useDebounce(keyword.trim(), 500);
  const { posts, count, loading, error, hasMore, loadMore, retry } = usePostList({ postType: type || "activity,event", q, locale: i18n.language });
  const title = isJobs ? t("posts.jobsTitle") : t("posts.newsTitle");

  useDocumentTitle(title);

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
    <>
      <PageHero title={title} text={isJobs ? t("posts.jobsText") : t("posts.newsText")}>
        {isJobs && settings.email && (
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${settings.email}`} className="btn">
              {t("posts.sendCv")}
            </a>
          </div>
        )}
      </PageHero>

      <div className="mx-auto max-w-[1280px] px-6 pt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {!isJobs ? (
            <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
              {ACTIVITY_TYPES.map((value) => {
                const active = value === type;
                return (
                  <button
                    key={value || "all"}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => updateParams({ loai: value })}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-[12px] font-semibold transition ${
                      active
                        ? "bg-navy text-white dark:bg-yellow dark:text-navy"
                        : "border-2 border-navy/15 bg-white text-navy hover:border-navy dark:border-white/15 dark:bg-night-surface dark:text-white dark:hover:border-yellow"
                    }`}
                  >
                    {value ? t(`postType.${value}`) : t("category.all")}
                  </button>
                );
              })}
            </div>
          ) : (
            <span />
          )}
          <SearchBox value={keyword} onChange={changeKeyword} placeholder={t("posts.search")} className="w-full lg:w-80" />
        </div>

        <p className="mt-6 text-[12px] text-navy/60 dark:text-white/60" aria-live="polite">
          {!loading && !error && t("posts.found", { count })}
        </p>

        {error && posts.length === 0 ? (
          <div className="mt-6">
            <ErrorMessage message={error.message} onRetry={retry} />
          </div>
        ) : (
          <>
            {posts.length > 0 && (
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {posts.map((post, index) => (
                  <PostCard key={post.id} post={post} index={index} />
                ))}
              </div>
            )}
            {!loading && posts.length === 0 && <p className="py-16 text-center text-navy/60 dark:text-white/60">{t("posts.empty")}</p>}
            {loading && <Spinner />}
            {!loading && hasMore && (
              <div className="mt-10 text-center">
                <button type="button" onClick={loadMore} className="btn line">
                  {t("courses.loadMore")}
                </button>
              </div>
            )}
          </>
        )}

        {isJobs && (
          <div className="mt-16 rounded-3xl bg-yellow p-8 text-navy sm:p-10">
            <h2 className="text-xl font-bold !text-navy">{t("posts.jobsCtaTitle")}</h2>
            <p className="mt-2 max-w-xl !text-navy">{t("posts.jobsCtaText")}</p>
            <button type="button" className="btn line mt-5 !border-navy !text-navy" onClick={() => openLead()}>
              {t("lead.cta")}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
