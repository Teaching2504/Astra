import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import SectionHead from "./SectionHead";
import CourseCard from "../courses/CourseCard";
import { ErrorMessage, Spinner } from "../common/Status";

export default function FeaturedCourses({ courses, loading, error, onRetry }) {
  const { t } = useTranslation();

  return (
    <section className="py-16 sm:py-24" id="khoa-hoc">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <SectionHead title={t("home.featured")} text={t("home.featuredText")} />
          <Link to="/khoa-hoc" className="btn line sm mb-8 self-start sm:mb-10 sm:self-auto">
            {t("home.seeAll")}
          </Link>
        </div>
        {loading && <Spinner />}
        {error && !loading && <ErrorMessage message={error.message} onRetry={onRetry} />}
        {!loading && courses.length > 0 && (
          <div className="rail flex gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {courses.slice(0, 8).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
