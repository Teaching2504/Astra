import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import CourseCard from "../components/CourseCard";
import { ErrorMessage, Spinner } from "../components/Status";
import { PhoneIcon } from "../components/Header";
import { telHref, useSettings } from "../contexts/SettingsContext";
import useCourses from "../hooks/useCourses";
import useDocumentTitle from "../hooks/useDocumentTitle";

const GROUPS = [
  { category: "english", tone: "bg-sky" },
  { category: "chinese", tone: "bg-rose" },
  { category: "computer", tone: "bg-mint" },
];

export default function Home() {
  const { t, i18n } = useTranslation();
  const { hotline } = useSettings();
  const { courses, loading, error, retry } = useCourses({ locale: i18n.language });

  useDocumentTitle(null);

  const hasCategory = (category) => courses.some((course) => course.category === category);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-[64px] border-yellow/80 dark:border-yellow/60" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-sky/70 dark:bg-white/5" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy/70 dark:text-yellow">{t("home.eyebrow")}</p>
          <h1 className="mt-3 font-display text-[22vw] font-extrabold leading-[0.85] tracking-tighter text-navy sm:text-[10rem] lg:text-[13rem] dark:text-white">
            ASTRA
          </h1>
          <p className="mt-4 font-display text-2xl italic text-navy/80 dark:text-white/80">{t("home.tagline")}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/75 dark:text-white/75">{t("home.intro")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/khoa-hoc" className="rounded-full bg-navy px-7 py-3.5 font-bold text-white transition hover:bg-navy-dark dark:bg-yellow dark:text-navy dark:hover:bg-yellow-dark">
              {t("home.explore")}
            </Link>
            {hotline && (
              <a href={telHref(hotline)} className="inline-flex items-center gap-2 rounded-full bg-yellow px-7 py-3.5 font-bold text-navy transition hover:bg-yellow-dark dark:bg-transparent dark:text-yellow dark:ring-2 dark:ring-yellow">
                <PhoneIcon />
                {hotline}
              </a>
            )}
          </div>
        </div>
      </section>

      {courses.length > 0 && (
        <div className="overflow-hidden border-y border-navy/10 bg-navy py-4 text-white dark:border-white/10 dark:bg-[#08103a]" aria-hidden="true">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl font-bold">
            {[...courses, ...courses].map((course, index) => (
              <span key={`${course.id}-${index}`} className="flex items-center gap-10">
                {course.title}
                <span className="text-yellow">✦</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">{t("home.featured")}</h2>
            <p className="mt-2 text-navy/70 dark:text-white/70">{t("home.featuredText")}</p>
          </div>
          <Link to="/khoa-hoc" className="font-semibold text-navy underline-offset-4 hover:underline dark:text-yellow">
            {t("home.seeAll")} →
          </Link>
        </div>

        {loading && <Spinner />}
        {error && !loading && (
          <div className="mt-8">
            <ErrorMessage message={error.message} onRetry={retry} />
          </div>
        )}
        {!loading && courses.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.slice(0, 4).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      {!loading && courses.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{t("home.groups")}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {GROUPS.filter((group) => hasCategory(group.category)).map((group) => (
              <Link
                key={group.category}
                to={`/khoa-hoc?category=${group.category}`}
                className={`group rounded-3xl ${group.tone} p-8 text-navy transition hover:-translate-y-1 hover:shadow-lg`}
              >
                <h3 className="text-2xl font-bold">{t(`category.${group.category}`)}</h3>
                <span className="mt-6 inline-block font-semibold transition group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
