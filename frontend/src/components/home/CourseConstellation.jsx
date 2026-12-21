import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

const CONSTELLATION = [
  { key: "english", x: 4, y: 74, to: "/khoa-hoc?category=english" },
  { key: "ielts", x: 27, y: 30, slug: "ielts" },
  { key: "communication", x: 50, y: 62, slug: "tieng-anh-giao-tiep" },
  { key: "chinese", x: 73, y: 22, to: "/khoa-hoc?category=chinese" },
  { key: "computer", x: 96, y: 52, to: "/khoa-hoc?category=computer" },
];

export function CourseConstellation({ courses }) {
  const { t } = useTranslation();
  const points = CONSTELLATION.map((point) => {
    const course = point.slug && courses.find((item) => item.slug === point.slug);
    return { ...point, to: course ? `/khoa-hoc/${course.slug}` : point.to || "/khoa-hoc" };
  });

  return (
    <nav className="cz-astra" aria-label={t("banner.constellation")}>
      <p>{t("banner.constellation")}</p>
      <div className="field">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points.map((point) => `${point.x},${point.y}`).join(" ")} />
        </svg>
        {points.map((point, order) => (
          <Link key={point.key} to={point.to} className={point.y < 45 ? "up" : ""} style={{ left: `${point.x}%`, top: `${point.y}%`, "--d": `${order * 0.4}s` }}>
            <i aria-hidden="true" />
            <span>{t(`banner.stars.${point.key}`)}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function PlanetInfo({ courses, onClose }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const newest = courses[0];

  useEffect(() => {
    ref.current?.querySelector("button")?.focus();
    const onKey = (event) => event.key === "Escape" && onClose();
    const onDown = (event) => {
      if (!ref.current?.contains(event.target) && !event.target.closest(".yplanet")) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [onClose]);

  return (
    <div ref={ref} className="pinfo" role="dialog" aria-labelledby="pinfo-title">
      <button type="button" className="close" onClick={onClose} aria-label={t("lead.close")}>
        ×
      </button>
      <h3 id="pinfo-title">{t("banner.planetTitle")}</h3>
      <p className="psub">{t("banner.planetSub")}</p>
      {newest && (
        <Link className="pnew" to={`/khoa-hoc/${newest.slug}`}>
          <em>{t("banner.newBadge")}</em>
          <strong>{newest.title}</strong>
          {(newest.summary || newest.age_group) && <small>{newest.summary || t("courses.age", { age: newest.age_group })}</small>}
          <span aria-hidden="true">→</span>
        </Link>
      )}
      <div className="pgrid">
        {courses.slice(1).map((course) => (
          <Link key={course.id} className="pc" to={`/khoa-hoc/${course.slug}`}>
            {course.title}
          </Link>
        ))}
      </div>
      <hr />
      <p className="pnote">{t("banner.planetNote")}</p>
      <Link to="/khoa-hoc" className="btn">
        {t("banner.planetAll")}
      </Link>
    </div>
  );
}
