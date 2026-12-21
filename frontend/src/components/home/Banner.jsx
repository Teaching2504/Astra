import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Cosmos from "./Cosmos";
import BannerComposition from "./BannerComposition";
import { YellowPlanet, BluePlanet, PeachPlanet, SparkleGroup } from "./BannerPlanets";
import { CourseConstellation, PlanetInfo } from "./CourseConstellation";
import nihao from "../../assets/astra/nihao.svg";
import hi from "../../assets/astra/hi.svg";
import computerKid from "../../assets/astra/computer-kid.webp";
import playtime from "../../assets/astra/students-1.jpg";
import reading from "../../assets/astra/students-2.jpg";
import teens from "../../assets/astra/students-3.jpg";
import { useLeadModal } from "../../contexts/LeadModalContext";

const DURATION = 6500;

const CATEGORY_SLIDES = [
  { category: "english", photo: teens, badge: hi, badgeAt: "tl", extra: "ielts" },
  { category: "chinese", photo: reading, badge: nihao, badgeAt: "tr", extra: "trial" },
  { category: "computer", photo: computerKid, primary: "lead" },
];


export default function Banner({ courses }) {
  const { t } = useTranslation();
  const openLead = useLeadModal();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [planetOpen, setPlanetOpen] = useState(false);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [replay, setReplay] = useState(0);
  const touch = useRef(null);

  const categorySlides = CATEGORY_SLIDES.map((slide) => ({
    ...slide,
    courses: courses.filter((course) => course.category === slide.category),
  }));

  const newest = [...courses].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 3);
  const total = 1 + (newest.length > 0 ? 1 : 0) + categorySlides.length;
  const stopped = paused || planetOpen || reduce;

  const go = useCallback((next) => setIndex(((next % total) + total) % total), [total]);

  useEffect(() => {
    if (index >= total) setIndex(0);
  }, [index, total]);

  useEffect(() => {
    if (stopped) return undefined;
    const timer = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(timer);
  }, [index, stopped, go]);

  const onKeyDown = (event) => {
    if (event.target.closest("input, textarea, select")) return;
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  };

  const onTouchStart = (event) => {
    touch.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touch.current === null) return;
    const delta = event.changedTouches[0].clientX - touch.current;
    if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
    touch.current = null;
  };

  const slideProps = (position) => ({
    "aria-hidden": index !== position,
    inert: index !== position ? true : undefined,
    role: "group",
    "aria-roledescription": "slide",
    "aria-label": `${position + 1} / ${total}`,
  });

  let position = 0;

  return (
    <section
      className={`banner ${index === 0 ? "dk" : ""} ${paused || planetOpen ? "paused" : ""} ${reduce ? "still" : ""}`}
      aria-roledescription="carousel"
      aria-label={t("banner.label")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ "--dur": `${DURATION}ms` }}
    >
      <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
        <div className="slide cosmic" {...slideProps(position++)}>
          <Cosmos />
          <SparkleGroup />
          <BluePlanet />
          <PeachPlanet />
          <div className="slide-wrap">
            <div>
              <h1>
                {t("banner.introLead")}
                <b key={`${replay}-${index === 0}`} className="astra-word" onClick={() => setReplay((value) => value + 1)}>
                  ASTRA
                </b>
              </h1>
              <p className="latin">{t("banner.latin")}</p>
              <div className="quote motto">
                <b>“Astra inclinant, sed non obligant”</b>
                <span>{t("banner.mottoText")}</span>
              </div>
              <p className="mission">
                {t("banner.mission")} <span aria-hidden="true">→</span>
              </p>
              <div className="slide-actions flex flex-wrap gap-3">
                <Link to="/ve-astra" className="btn">
                  {t("banner.about")}
                </Link>
                <button type="button" className="btn line" onClick={() => openLead()}>
                  {t("banner.consult")}
                </button>
              </div>
            </div>
          </div>
          <CourseConstellation courses={courses} />
          {courses.length > 0 && (
            <button type="button" className="yplanet" aria-expanded={planetOpen} aria-label={t("banner.planetHint")} onClick={() => setPlanetOpen((value) => !value)}>
              <YellowPlanet />
              <span className="yhint">{t("banner.planetHint")}</span>
            </button>
          )}
          {planetOpen && <PlanetInfo courses={newest.concat(courses.filter((course) => !newest.includes(course)))} onClose={() => setPlanetOpen(false)} />}
        </div>

        {newest.length > 0 &&
          (() => {
            const slot = position++;
            return (
              <div className="slide" {...slideProps(slot)}>
                <div className="slide-wrap">
                  <div>
                    <h2 className="mb-5 text-[clamp(30px,4.2vw,58px)] font-bold leading-[1.1]">
                      {t("banner.newLead")} <span className="block">{t("banner.newTitle")}</span>
                    </h2>
                    <div className="newlist">
                      {newest.map((course) => (
                        <Link key={course.id} to={`/khoa-hoc/${course.slug}`} title={course.summary || course.title}>
                          <span className="newlist-title">{course.title}</span>
                          <small>{course.summary || (course.age_group ? t("courses.age", { age: course.age_group }) : t(`category.${course.category}`))}</small>
                        </Link>
                      ))}
                    </div>
                    <div className="slide-actions flex flex-wrap gap-3">
                      <Link to={`/khoa-hoc/${newest[0].slug}`} className="btn">
                        {t("banner.viewNewest")}
                      </Link>
                      <button type="button" className="btn line" onClick={() => openLead(newest[0].id)}>
                        {t("banner.reserve")}
                      </button>
                    </div>
                  </div>
                  <BannerComposition photo={playtime} active={index === slot} hint={t("banner.dustHint")} chips={newest.slice(0, 2).map((course) => course.title)} />
                </div>
              </div>
            );
          })()}

        {categorySlides.map((slide) => {
          const slot = position++;
          const key = `banner.${slide.category}`;
          const ielts = slide.extra === "ielts" && slide.courses.find((course) => course.slug === "ielts");
          return (
            <div key={slide.category} className="slide" {...slideProps(slot)}>
              <div className="slide-wrap">
                <div>
                  <h2 className="mb-5 text-[clamp(26px,3.5vw,46px)] font-medium">
                    {t(`${key}.lead`)}
                    <b className="block text-[1.4em] font-bold leading-[1.1]">{t(`category.${slide.category}`)}</b>
                  </h2>
                  <p>{t(`${key}.text`)}</p>
                  {slide.courses.length > 1 && (
                    <ul className="tags">
                      {slide.courses.slice(0, 8).map((course) => (
                        <li key={course.id}>
                          <Link to={`/khoa-hoc/${course.slug}`}>{course.title}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="slide-actions flex flex-wrap gap-3">
                    {slide.primary === "lead" ? (
                      <button type="button" className="btn" onClick={() => openLead(slide.courses[0]?.id || "")}>
                        {t(`${key}.primary`)}
                      </button>
                    ) : (
                      <Link to={`/khoa-hoc?category=${slide.category}`} className="btn">
                        {t(`${key}.primary`)}
                      </Link>
                    )}
                    {ielts && (
                      <Link to={`/khoa-hoc/${ielts.slug}`} className="btn line">
                        {ielts.title}
                      </Link>
                    )}
                    {slide.extra === "trial" && (
                      <button type="button" className="btn line" onClick={() => openLead(slide.courses[0]?.id || "")}>
                        {t(`${key}.secondary`)}
                      </button>
                    )}
                  </div>
                </div>
                <BannerComposition
                  photo={slide.photo}
                  active={index === slot}
                  hint={t("banner.dustHint")}
                  badge={slide.badge}
                  badgeAt={slide.badgeAt}
                  chips={[t(`${key}.chip1`), t(`${key}.chip2`)]}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="ctrl">
        <div className="inner">
          <button type="button" className="arrow" onClick={() => go(index - 1)} aria-label={t("banner.prev")}>
            ‹
          </button>
          <div className="dots" role="tablist" aria-label={t("banner.label")}>
            {Array.from({ length: total }, (_, dot) => (
              <button
                key={dot}
                type="button"
                role="tab"
                aria-selected={dot === index}
                aria-label={`${dot + 1} / ${total}`}
                className={`dot ${dot === index ? "on" : ""}`}
                onClick={() => go(dot)}
              >
                <i key={`${dot}-${index}`} />
              </button>
            ))}
          </div>
          <button type="button" className="arrow next" onClick={() => go(index + 1)} aria-label={t("banner.next")}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
