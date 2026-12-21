import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { CATEGORY_STYLES } from "../../utils/format";

export function CategoryPill({ category }) {
  const { t } = useTranslation();
  const style = CATEGORY_STYLES[category] || CATEGORY_STYLES.english;
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${style.tone}`}>{t(`category.${category}`)}</span>;
}

export function CourseCover({ course, className = "" }) {
  const style = CATEGORY_STYLES[course.category] || CATEGORY_STYLES.english;

  if (course.cover_image) {
    return <img src={course.cover_image} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  }

  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br ${style.cover} ${className}`} aria-hidden="true">
      <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full border-[18px] border-yellow/70" />
      <span className="font-display text-5xl font-extrabold text-navy/80">{course.title?.charAt(0)}</span>
    </div>
  );
}

export default function CourseCard({ course }) {
  const { t } = useTranslation();

  return (
    <Link
      to={`/khoa-hoc/${course.slug}`}
      className="card group h-full !gap-0 overflow-hidden !p-0"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <CourseCover course={course} className="transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex grow flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryPill category={course.category} />
          {course.age_group && <span className="text-xs font-medium text-navy/60 dark:text-white/60">{t("courses.age", { age: course.age_group })}</span>}
        </div>
        <h3 className="mt-3 text-[15px] font-bold">{course.title}</h3>
        {course.summary && <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed">{course.summary}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-[12px] font-semibold text-navy group-hover:gap-2 dark:text-yellow">
          {t("courses.detail")}
          <span aria-hidden="true" className="transition-all">→</span>
        </span>
      </div>
    </Link>
  );
}
