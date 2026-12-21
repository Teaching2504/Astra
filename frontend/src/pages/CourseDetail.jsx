import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../configs/Apis";
import { CategoryPill, CourseCover } from "../components/courses/CourseCard";
import { ErrorMessage, Spinner } from "../components/common/Status";
import { PhoneIcon } from "../components/layout/Header";
import { telHref, useSettings } from "../contexts/SettingsContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatDate, formatMoney } from "../utils/format";
import { useLeadModal } from "../contexts/LeadModalContext";

export default function CourseDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const [course, setCourse] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [state, setState] = useState({ loading: true, error: null, notFound: false });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ loading: true, error: null, notFound: false });

    Promise.all([
      Apis.get(endpoints.course(slug), { params: { locale }, signal: controller.signal }),
      Apis.get(endpoints.schedules(slug), { signal: controller.signal }),
    ])
      .then(([courseRes, schedulesRes]) => {
        setCourse(courseRes.data);
        setSchedules(schedulesRes.data.results);
        setState({ loading: false, error: null, notFound: false });
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setState({ loading: false, error: err.response?.data?.error || t("common.error"), notFound: err.response?.status === 404 });
      });

    return () => controller.abort();
  }, [slug, locale, reloadKey, t]);

  useDocumentTitle(course?.title);

  if (state.loading && !course) return <Spinner />;

  if (state.error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <ErrorMessage message={state.notFound ? t("course.notFound") : state.error} onRetry={state.notFound ? null : () => setReloadKey((v) => v + 1)} />
        <Link to="/khoa-hoc" className="mt-8 inline-block font-semibold underline">
          {t("course.back")}
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[1280px] px-6 pt-8 lg:pt-12">
      <Link to="/khoa-hoc" className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy dark:text-white/70 dark:hover:text-white">
        <span aria-hidden="true">←</span> {t("course.back")}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <CategoryPill category={course.category} />
            {course.age_group && <span className="text-sm font-medium text-navy/60 dark:text-white/60">{t("courses.age", { age: course.age_group })}</span>}
          </div>
          <h1 className="mt-4 text-[clamp(24px,3.4vw,40px)] font-bold leading-tight">{course.title}</h1>
          {course.summary && <p className="mt-5 text-lg leading-relaxed text-navy/75 dark:text-white/75">{course.summary}</p>}
          {course.locale !== locale && (
            <p className="mt-5 rounded-xl bg-lemon px-4 py-3 text-sm text-navy dark:bg-yellow/15 dark:text-yellow">{t("course.fallback")}</p>
          )}
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
          <CourseCover course={course} />
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-10">
          {course.description && (
            <section>
              <h2 className="text-xl font-bold">{t("course.about")}</h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-navy/80 dark:text-white/80">{course.description}</p>
            </section>
          )}

          <section>
            <h2 className="text-xl font-bold">{t("course.schedules")}</h2>
            {schedules.length === 0 ? (
              <p className="mt-4 rounded-2xl border border-dashed border-line px-6 py-8 text-navy/70 dark:border-white/15 dark:text-white/70">{t("course.noSchedules")}</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {schedules.map((schedule) => (
                  <li key={schedule.id} className="grid gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-6 dark:border-white/10 dark:bg-night-surface">
                    <div className="rounded-xl bg-sky px-4 py-2 text-center text-navy dark:bg-white/10 dark:text-white">
                      <div className="text-xs font-medium uppercase tracking-wide opacity-70">{t("course.startDate")}</div>
                      <div className="font-display text-lg font-bold">{formatDate(schedule.start_date, locale)}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wide text-navy/50 dark:text-white/50">{t("course.time")}</div>
                      <div className="font-medium">{schedule.schedule_text}</div>
                    </div>
                    <div className="sm:text-right">
                      <div className="text-xs font-medium uppercase tracking-wide text-navy/50 dark:text-white/50">{t("course.fee")}</div>
                      <div className="font-display text-lg font-bold">
                        {schedule.tuition_fee ? formatMoney(schedule.tuition_fee, locale) : t("course.contactFee")}
                      </div>
                      <span className={`mt-1 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${schedule.status === "open" ? "bg-mint text-navy" : "bg-navy/10 text-navy/70 dark:bg-white/10 dark:text-white/70"}`}>
                        {t(`course.${schedule.status === "open" ? "open" : "closed"}`)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <ContactBox courseId={course.id} />
      </div>
    </article>
  );
}

function ContactBox({ courseId }) {
  const { t } = useTranslation();
  const openLead = useLeadModal();
  const { hotline, zalo_url: zaloUrl } = useSettings();

  return (
    <aside className="h-fit rounded-3xl bg-navy p-8 text-white lg:sticky lg:top-28 dark:bg-night-surface">
      <h2 className="text-xl font-bold !text-white">{t("course.ctaTitle")}</h2>
      <p className="mt-3 text-white/80">{t("course.ctaText")}</p>
      <div className="mt-6 flex flex-col gap-3">
        <button type="button" className="btn" onClick={() => openLead(courseId)}>
          {t("lead.cta")}
        </button>
        {hotline && (
          <a href={telHref(hotline)} className="btn line !border-white !text-white">
            <PhoneIcon />
            {hotline}
          </a>
        )}
        {zaloUrl && (
          <a href={zaloUrl} target="_blank" rel="noreferrer" className="btn line !border-white/40 !text-white">
            {t("course.zalo")}
          </a>
        )}
      </div>
    </aside>
  );
}
