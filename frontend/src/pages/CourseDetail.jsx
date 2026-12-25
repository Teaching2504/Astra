import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import Apis, { endpoints } from "../configs/Apis";
import { ErrorMessage, Spinner } from "../components/common/Status";
import CourseCarousel from "../components/courses/CourseCarousel";
import useAllCourses from "../hooks/useAllCourses";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useReveal from "../hooks/useReveal";
import { formatDate, formatMoney } from "../utils/format";
import { useLeadModal } from "../contexts/LeadModalContext";

const AUTOPLAY = 5000;

const paragraphsOf = (text) =>
  (text || "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

export default function CourseDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const [course, setCourse] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [state, setState] = useState({ loading: true, error: null, notFound: false });
  const [reloadKey, setReloadKey] = useState(0);
  const { courses } = useAllCourses(locale);

  useEffect(() => {
    const controller = new AbortController();
    setState({ loading: true, error: null, notFound: false });

    Promise.all([
      Apis.get(endpoints.course(slug), { params: { locale }, signal: controller.signal }),
      Apis.get(endpoints.schedules(slug), { params: { locale }, signal: controller.signal }),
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

  const paragraphs = paragraphsOf(course.description);
  const otherCourses = courses.filter((item) => item.slug !== course.slug);

  return (
    <article className="course-page">
      <CourseHero course={course} />
      <CourseIntro course={course} paragraphs={paragraphs} fallback={course.locale !== locale} />
      <CourseGallery key={course.slug} photos={course.gallery} title={course.title} />
      {schedules.length > 0 && <CourseSchedules schedules={schedules} />}
      <CourseCta courseId={course.id} />
      {otherCourses.length > 0 && <CourseCarousel courses={otherCourses} title={t("course.allCourses")} text="" />}
    </article>
  );
}

function CourseHero({ course }) {
  const image = course.banner_image || course.cover_image;
  const faded = !course.banner_image && Boolean(image);
  const centered = course.category === "chinese" && !faded;
  const classes = ["course-hero", centered && "is-centered", faded && "is-faded", faded && course.title.length > 24 && "is-long"].filter(Boolean).join(" ");

  return (
    <section className={classes} style={image ? { [faded ? "--hero-image" : "backgroundImage"]: `url("${image}")` } : undefined}>
      <div className="course-hero-inner">
        <h1 className="course-hero-title">{course.title}</h1>
      </div>
    </section>
  );
}

function CourseIntro({ course, paragraphs, fallback }) {
  const { t } = useTranslation();
  const image = course.intro_image || course.cover_image;
  const side = paragraphs.slice(0, 2);
  const rest = paragraphs.slice(2);

  return (
    <section className="course-intro">
      <div className={`course-intro-grid ${image ? "" : "no-image"}`}>
        {image && (
          <div className="course-intro-photo">
            <img src={image} alt={course.intro_title || course.title} loading="lazy" />
          </div>
        )}
        <div className="course-intro-text">
          <h2>{course.intro_title || course.title}</h2>
          {fallback && <p className="course-fallback">{t("course.fallback")}</p>}
          {side.length > 0 ? side.map((text) => <p key={text}>{text}</p>) : course.summary && <p>{course.summary}</p>}
        </div>
      </div>
      {rest.length > 0 && (
        <div className="course-intro-rest">
          {rest.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      )}
    </section>
  );
}

function usePerView() {
  const query = () => (window.matchMedia("(min-width: 1025px)").matches ? 3 : window.matchMedia("(min-width: 641px)").matches ? 2 : 1);
  const [perView, setPerView] = useState(query);

  useEffect(() => {
    const onResize = () => setPerView(query());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return perView;
}

function CourseGallery({ photos, title }) {
  const { t } = useTranslation();
  const perView = usePerView();
  const total = photos?.length || 0;
  const loop = total > perView;
  const slides = loop ? [...photos.slice(-perView), ...photos, ...photos.slice(0, perView)] : photos || [];
  const [index, setIndex] = useState(loop ? perView : 0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    setAnimate(false);
    setIndex(loop ? perView : 0);
  }, [perView, loop]);

  useEffect(() => {
    if (animate) return undefined;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const go = useCallback(
    (step) => {
      if (!loop) return;
      setAnimate(!reduced.current);
      setIndex((value) => value + step);
    },
    [loop],
  );

  useEffect(() => {
    if (!loop || reduced.current) return;
    if (index >= total + perView) {
      const timer = setTimeout(() => {
        setAnimate(false);
        setIndex(index - total);
      }, 520);
      return () => clearTimeout(timer);
    }
    if (index < perView) {
      const timer = setTimeout(() => {
        setAnimate(false);
        setIndex(index + total);
      }, 520);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [index, loop, total, perView]);

  useEffect(() => {
    if (!loop || !reduced.current) return;
    if (index >= total + perView) setIndex(index - total);
    if (index < perView) setIndex(index + total);
  }, [index, loop, total, perView]);

  useEffect(() => {
    if (!loop || paused || reduced.current) return undefined;
    const timer = setInterval(() => go(1), AUTOPLAY);
    return () => clearInterval(timer);
  }, [loop, paused, go]);

  if (total === 0) return null;

  return (
    <section
      className="course-gallery"
      aria-roledescription="carousel"
      aria-label={t("course.gallery", { title })}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ "--per-view": perView }}
    >
      <div className="course-gallery-viewport">
        <ul
          className="course-gallery-track"
          style={{ transform: `translateX(calc(${-index} * (100% + var(--gap)) / var(--per-view)))`, transition: animate ? "transform 500ms ease" : "none" }}
        >
          {slides.map((photo, slideIndex) => (
            <li key={`${photo}-${slideIndex}`} className="course-gallery-slide">
              <img src={photo} alt={t("course.photo", { title, n: ((slideIndex - (loop ? perView : 0) + total) % total) + 1 })} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
      {loop && (
        <>
          <button type="button" className="course-gallery-nav prev" onClick={() => go(-1)} aria-label={t("home.prev")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="course-gallery-nav next" onClick={() => go(1)} aria-label={t("home.next")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </section>
  );
}

function CourseSchedules({ schedules }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  return (
    <section className="course-schedules">
      <h2>{t("course.schedules")}</h2>
      <ul>
        {schedules.map((schedule) => (
          <li key={schedule.id}>
            <div className="course-schedule-date">
              <span>{t("course.startDate")}</span>
              <strong>{formatDate(schedule.start_date, locale)}</strong>
            </div>
            <div>
              <span>{t("course.time")}</span>
              <strong>{schedule.schedule_text}</strong>
            </div>
            <div className="course-schedule-fee">
              <span>{t("course.fee")}</span>
              <strong>{schedule.tuition_fee ? formatMoney(schedule.tuition_fee, locale) : t("course.contactFee")}</strong>
              <em className={schedule.status === "open" ? "is-open" : undefined}>{t(`course.${schedule.status === "open" ? "open" : "closed"}`)}</em>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CourseCta({ courseId }) {
  const { t } = useTranslation();
  const openLead = useLeadModal();
  const section = useRef(null);

  useReveal(section);

  return (
    <section ref={section} className="course-cta">
      <div data-reveal="fade">
        <h2>
          {t("course.missLine")}
          <strong>ASTRA</strong>
        </h2>
        <button type="button" className="course-cta-btn" onClick={() => openLead(courseId)}>
          {t("course.consultNow")}
        </button>
      </div>
    </section>
  );
}
