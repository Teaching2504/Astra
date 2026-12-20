import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Banner from "../components/Banner";
import { AboutSection, SixCsSection } from "../components/AboutSections";
import CourseCard from "../components/CourseCard";
import PostCard, { postPath } from "../components/PostCard";
import LeadForm from "../components/LeadForm";
import { ErrorMessage, Spinner } from "../components/Status";
import { telHref, useSettings } from "../contexts/SettingsContext";
import useAllCourses from "../hooks/useAllCourses";
import usePosts from "../hooks/usePosts";
import useDocumentTitle from "../hooks/useDocumentTitle";

function SectionHead({ title, text }) {
  return (
    <div>
      <h2 className="mb-3.5 text-[clamp(22px,2.6vw,34px)] font-bold">{title}</h2>
      {text && <p className="lede">{text}</p>}
    </div>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const settings = useSettings();
  const { courses, loading, error, retry } = useAllCourses(i18n.language);
  const activities = usePosts({ postType: "activity,event", locale: i18n.language });
  const jobs = usePosts({ postType: "recruitment", locale: i18n.language });

  useDocumentTitle(null);

  const news = activities.posts.slice(0, 4);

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

      <section className="py-16 sm:py-24" id="khoa-hoc">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <SectionHead title={t("home.featured")} text={t("home.featuredText")} />
            <Link to="/khoa-hoc" className="btn line sm mb-8 self-start sm:mb-10 sm:self-auto">
              {t("home.seeAll")}
            </Link>
          </div>
          {loading && <Spinner />}
          {error && !loading && <ErrorMessage message={error.message} onRetry={retry} />}
          {!loading && courses.length > 0 && (
            <div className="rail flex gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
              {courses.slice(0, 8).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <AboutSection />

      <SixCsSection />

      {news.length > 0 && (
        <section className="bg-white py-16 sm:py-24 dark:bg-night-surface/40" id="hoat-dong">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <SectionHead title={t("home.activities")} text={t("home.activitiesText")} />
              <Link to="/hoat-dong" className="btn line sm mb-8 self-start sm:mb-10 sm:self-auto">
                {t("posts.seeAll")}
              </Link>
            </div>
            <div className="rail flex gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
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
              <Link to="/tuyen-dung" className="btn line sm mt-4 !border-navy !text-navy">
                {t("posts.seeJobs")}
              </Link>
            </div>
            <ul className="grid gap-3">
              {jobs.posts.slice(0, 4).map((post) => (
                <li key={post.id}>
                  <Link to={postPath(post)} className="block rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(16,31,107,0.1)] transition hover:-translate-y-0.5">
                    <h3 className="text-[15px] font-bold !text-navy">{post.title}</h3>
                    {post.excerpt && <p className="m-0 mt-1.5 text-[12.5px] text-ink">{post.excerpt}</p>}
                  </Link>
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
