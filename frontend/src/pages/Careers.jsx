import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import banner from "../assets/careers/banner.webp";
import Apis, { endpoints } from "../configs/Apis";
import HopText from "../components/common/HopText";
import { ErrorMessage, Spinner } from "../components/common/Status";
import ApplyLink from "../components/posts/ApplyLink";
import useDocumentTitle from "../hooks/useDocumentTitle";
import usePostList from "../hooks/usePostList";
import useReveal from "../hooks/useReveal";
import { formatDate } from "../utils/format";

const byApplyLink = (a, b) => Number(Boolean(b.apply_url)) - Number(Boolean(a.apply_url));

function JobItem({ job }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(true);
  const panelId = `job-${job.id}`;

  return (
    <article className={`job-item ${open ? "is-open" : ""}`}>
      <h2>
        <button type="button" className="job-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
          <span className="job-sign" aria-hidden="true" />
          {job.title}
        </button>
      </h2>
      <div id={panelId} className="job-panel" inert={!open}>
        <div className="job-panel-inner">
          <div className="job-content">
            {job.published_at && (
              <time className="job-date" dateTime={job.published_at}>
                {t("posts.postedOn", { date: formatDate(job.published_at, i18n.language) })}
              </time>
            )}
            {job.locale !== i18n.language && <p className="job-note">{t("posts.fallback")}</p>}
            {job.body ? <div className="post-body" dangerouslySetInnerHTML={{ __html: job.body }} /> : <p>{job.excerpt || t("posts.noBody")}</p>}
            {job.cover_image && <img src={job.cover_image} alt={job.title} loading="lazy" className="job-poster" />}
          </div>
        </div>
      </div>
      <ApplyLink post={job} className="btn job-apply" />
    </article>
  );
}

export default function Careers() {
  const { t, i18n } = useTranslation();
  const rootRef = useRef(null);
  const { posts, loading, error, hasMore, loadMore, retry } = usePostList({ postType: "recruitment", locale: i18n.language });
  const [details, setDetails] = useState({ jobs: [], ready: false });
  const { jobs, ready } = details;

  useDocumentTitle(t("posts.jobsTitle"));
  useReveal(rootRef, jobs.length);

  useEffect(() => {
    if (loading) return undefined;
    const controller = new AbortController();
    Promise.all(
      posts.map((post) =>
        Apis.get(endpoints.post(post.slug), { params: { locale: i18n.language }, signal: controller.signal })
          .then((res) => res.data)
          .catch(() => post),
      ),
    ).then((items) => {
      if (!controller.signal.aborted) setDetails({ jobs: items.sort(byApplyLink), ready: true });
    });
    return () => controller.abort();
  }, [posts, loading, i18n.language]);

  return (
    <div className="careers-page">
      <section className="course-hero careers-hero">
        <div className="careers-hero-photo" style={{ backgroundImage: `url("${banner}")` }} aria-hidden="true" />
        <div className="course-hero-inner">
          <h1 className="course-hero-title">
            <HopText text={t("posts.jobsTitle")} />
          </h1>
        </div>
      </section>

      <div ref={rootRef} className="careers-list">
        {jobs.map((job) => (
          <div key={job.id} data-reveal>
            <JobItem job={job} />
          </div>
        ))}
        {error && <ErrorMessage message={error.message} onRetry={retry} />}
        {!error && ready && !loading && jobs.length === 0 && <p className="py-16 text-center">{t("posts.jobsEmpty")}</p>}
        {!error && (loading || !ready) && <Spinner />}
        {!loading && hasMore && jobs.length > 0 && (
          <div className="text-center">
            <button type="button" onClick={loadMore} className="btn line">
              {t("courses.loadMore")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
