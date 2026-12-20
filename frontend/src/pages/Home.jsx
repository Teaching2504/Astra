import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Banner from "../components/Banner";
import CourseCard from "../components/CourseCard";
import LeadForm from "../components/LeadForm";
import { ErrorMessage, Spinner } from "../components/Status";
import { telHref, useSettings } from "../contexts/SettingsContext";
import useAllCourses from "../hooks/useAllCourses";
import usePosts from "../hooks/usePosts";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatDate } from "../utils/format";

const POST_TONES = ["bg-sky", "bg-lemon", "bg-lavender", "bg-rose", "bg-mint"];

function SectionHead({ title, text }) {
  return (
    <>
      <h2 className="mb-3.5 text-[clamp(22px,2.6vw,34px)] font-bold">{title}</h2>
      {text && <p className="lede">{text}</p>}
    </>
  );
}

function PostCard({ post, index }) {
  const { t, i18n } = useTranslation();

  return (
    <article className="card !p-0 overflow-hidden">
      <div className={`aspect-[16/9] overflow-hidden ${POST_TONES[index % POST_TONES.length]}`}>
        {post.cover_image ? (
          <img src={post.cover_image} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center font-display text-5xl font-extrabold text-navy/70" aria-hidden="true">
            ✦
          </div>
        )}
      </div>
      <div className="flex grow flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-navy/60 dark:text-white/60">
          <span>{t(`postType.${post.post_type}`)}</span>
          {post.published_at && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={post.published_at}>{formatDate(post.published_at, i18n.language)}</time>
            </>
          )}
        </div>
        <h3 className="text-[15px] font-bold">{post.title}</h3>
        {post.excerpt && <p className="m-0 line-clamp-3 text-[12.5px]">{post.excerpt}</p>}
      </div>
    </article>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const settings = useSettings();
  const { courses, loading, error, retry } = useAllCourses(i18n.language);
  const activities = usePosts({ locale: i18n.language });
  const jobs = usePosts({ postType: "recruitment", locale: i18n.language });

  useDocumentTitle(null);

  const news = activities.posts.filter((post) => post.post_type !== "recruitment").slice(0, 4);

  return (
    <>
      <Banner courses={courses} />

      {courses.length > 0 && (
        <div className="overflow-hidden bg-navy py-4 text-white dark:bg-[#08103a]" aria-hidden="true">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-[15px] font-semibold">
            {[...courses, ...courses].map((course, index) => (
              <span key={`${course.id}-${index}`} className="flex items-center gap-10">
                {course.title}
                <span className="text-yellow">✦</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <section className="py-24" id="khoa-hoc">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <SectionHead title={t("home.featured")} text={t("home.featuredText")} />
            <Link to="/khoa-hoc" className="btn line sm mb-10 self-start sm:self-auto">
              {t("home.seeAll")}
            </Link>
          </div>
          {loading && <Spinner />}
          {error && !loading && <ErrorMessage message={error.message} onRetry={retry} />}
          {!loading && courses.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {courses.slice(0, 8).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {news.length > 0 && (
        <section className="bg-white py-24 dark:bg-night-surface/40" id="hoat-dong">
          <div className="mx-auto max-w-[1280px] px-6">
            <SectionHead title={t("home.activities")} text={t("home.activitiesText")} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {news.map((post, index) => (
                <PostCard key={post.id} post={post} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {jobs.posts.length > 0 && (
        <section className="bg-yellow py-20 text-navy" id="tuyen-dung">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-[1fr_1.6fr] lg:items-start">
            <div>
              <h2 className="mb-3.5 text-[clamp(22px,2.6vw,34px)] font-bold !text-navy">{t("home.careers")}</h2>
              <p className="max-w-md !text-navy">{t("home.careersText")}</p>
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="mt-3 inline-block font-semibold !text-navy underline underline-offset-4">
                  {settings.email}
                </a>
              )}
            </div>
            <ul className="grid gap-3">
              {jobs.posts.slice(0, 4).map((post) => (
                <li key={post.id} className="rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(16,31,107,0.1)]">
                  <h3 className="text-[15px] font-bold !text-navy">{post.title}</h3>
                  {post.excerpt && <p className="m-0 mt-1.5 text-[12.5px] text-ink">{post.excerpt}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-24" id="lien-he">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead title={t("home.contactTitle")} text={t("home.contactText")} />
            <ul className="grid gap-4 text-[13px]">
              {settings.address && (
                <li>
                  <b className="block text-navy dark:text-white">{t("home.address")}</b>
                  {settings.address}
                </li>
              )}
              {settings.hotline && (
                <li>
                  <b className="block text-navy dark:text-white">Hotline</b>
                  <a href={telHref(settings.hotline)} className="font-semibold text-navy hover:underline dark:text-yellow">
                    {settings.hotline}
                  </a>
                </li>
              )}
              {settings.email && (
                <li>
                  <b className="block text-navy dark:text-white">Email</b>
                  <a href={`mailto:${settings.email}`} className="text-navy hover:underline dark:text-yellow">
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
            {settings.map_url && (
              <a href={settings.map_url} target="_blank" rel="noreferrer" className="btn line sm mt-6">
                {t("footer.map")}
              </a>
            )}
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-[0_10px_40px_rgba(16,31,107,0.1)] sm:p-8 dark:bg-night-surface">
            <h3 className="mb-1 text-lg font-bold">{t("lead.title")}</h3>
            <p className="mb-5 text-[12.5px]">{t("lead.text")}</p>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
