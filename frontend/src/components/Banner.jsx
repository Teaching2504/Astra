import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Cosmos from "./Cosmos";
import girl from "../assets/astra/girl.webp";
import ufoAstronaut from "../assets/astra/ufo-astronaut.svg";
import astronautRope from "../assets/astra/astronaut-rope.svg";
import nihao from "../assets/astra/nihao.svg";
import { useLeadModal } from "../contexts/LeadModalContext";

const DURATION = 6500;

const CATEGORY_SLIDES = [
  { category: "english", glyph: "A+", art: girl },
  { category: "chinese", glyph: "中文", badge: nihao },
  { category: "computer", glyph: "</>" },
];

function YellowPlanet() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="yp-body" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.45" stopColor="#ffca00" />
          <stop offset="1" stopColor="#d48a00" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="104" rx="96" ry="22" fill="none" stroke="#ffe27a" strokeOpacity="0.55" strokeWidth="5" transform="rotate(-16 100 104)" />
      <circle cx="100" cy="100" r="62" fill="url(#yp-body)" />
      <path d="M48 92c30 8 74 8 104-6" stroke="#e0a100" strokeOpacity="0.5" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M54 120c26 6 60 6 88-4" stroke="#fff3b0" strokeOpacity="0.45" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M8 118c40 22 150 8 186-36" stroke="#ffe27a" strokeOpacity="0.85" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function PlanetInfo({ courses, onClose }) {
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
      {newest && (
        <Link className="pnew" to={`/khoa-hoc/${newest.slug}`}>
          <em>{t("banner.newBadge")}</em>
          <strong>{newest.title}</strong>
          {newest.age_group && <small>{t("courses.age", { age: newest.age_group })}</small>}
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
    </div>
  );
}

export default function Banner({ courses }) {
  const { t } = useTranslation();
  const openLead = useLeadModal();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [planetOpen, setPlanetOpen] = useState(false);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const touch = useRef(null);

  const categorySlides = CATEGORY_SLIDES.map((slide) => ({
    ...slide,
    courses: courses.filter((course) => course.category === slide.category),
  })).filter((slide) => slide.courses.length > 0);

  const newest = [...courses].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 4);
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
          <img src={astronautRope} alt="" aria-hidden="true" className="dangler" />
          <div className="slide-wrap">
            <div>
              <h1>
                {t("banner.introLead")}
                <b>ASTRA</b>
              </h1>
              <div className="quote">
                <b>Unlocks your future</b>
                <span>{t("banner.introQuote")}</span>
              </div>
              <p className="keep">{t("home.intro")}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/khoa-hoc" className="btn">
                  {t("home.explore")}
                </Link>
                <button type="button" className="btn line" onClick={() => openLead()}>
                  {t("lead.cta")}
                </button>
              </div>
            </div>
          </div>
          {courses.length > 0 && (
            <button type="button" className="yplanet" aria-expanded={planetOpen} aria-label={t("banner.planetHint")} onClick={() => setPlanetOpen((value) => !value)}>
              <YellowPlanet />
              <span className="yhint">{t("banner.planetHint")}</span>
            </button>
          )}
          {planetOpen && <PlanetInfo courses={newest.concat(courses.filter((course) => !newest.includes(course)))} onClose={() => setPlanetOpen(false)} />}
        </div>

        {newest.length > 0 && (
          <div className="slide" {...slideProps(position++)}>
            <div className="slide-wrap">
              <div>
                <h2 className="mb-5 text-[clamp(26px,3.5vw,46px)] font-medium">
                  {t("banner.newLead")}
                  <b className="block text-[1.2em] font-bold">{t("banner.newTitle")}</b>
                </h2>
                <div className="newlist">
                  {newest.map((course) => (
                    <Link key={course.id} to={`/khoa-hoc/${course.slug}`}>
                      {course.title}
                      <small>{course.age_group ? t("courses.age", { age: course.age_group }) : t(`category.${course.category}`)}</small>
                    </Link>
                  ))}
                </div>
                <Link to="/khoa-hoc" className="btn">
                  {t("home.seeAll")}
                </Link>
              </div>
              <Composition art={ufoAstronaut} chips={[t("banner.chipNew"), t("banner.chipFree")]} />
            </div>
          </div>
        )}

        {categorySlides.map((slide) => (
          <div key={slide.category} className="slide" {...slideProps(position++)}>
            <div className="slide-wrap">
              <div>
                <h2 className="mb-5 text-[clamp(26px,3.5vw,46px)] font-medium">
                  {t(`banner.${slide.category}.lead`)}
                  <b className="block text-[1.2em] font-bold">{t(`category.${slide.category}`)}</b>
                </h2>
                <p>{t(`banner.${slide.category}.text`)}</p>
                <ul className="tags">
                  {slide.courses.slice(0, 5).map((course) => (
                    <li key={course.id}>{course.title}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Link to={`/khoa-hoc?category=${slide.category}`} className="btn">
                    {t("banner.viewCategory")}
                  </Link>
                  <button type="button" className="btn line" onClick={() => openLead()}>
                    {t("lead.cta")}
                  </button>
                </div>
              </div>
              <Composition
                glyph={slide.glyph}
                art={slide.art}
                badge={slide.badge}
                image={slide.courses.find((course) => course.cover_image)?.cover_image}
                chips={slide.courses.slice(0, 2).map((course) => course.title)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="ctrl">
        <div className="inner">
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
          <button type="button" className="arrow" onClick={() => go(index - 1)} aria-label={t("banner.prev")}>
            ‹
          </button>
          <button type="button" className="arrow" onClick={() => go(index + 1)} aria-label={t("banner.next")}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

function Composition({ glyph, image, art, badge, chips = [] }) {
  return (
    <div className="ph" aria-hidden="true">
      <span className="blob" />
      <span className="ring" />
      {art ? (
        <img src={art} alt="" className="art" />
      ) : (
        <div className="pic bg-gradient-to-br from-sky via-white to-lavender">{image ? <img src={image} alt="" /> : <span className="glyph">{glyph}</span>}</div>
      )}
      {badge && <img src={badge} alt="" className="badge" />}
      <span className="sparkle" />
      {chips[0] && (
        <span className="chip c1">
          <i>★</i>
          {chips[0]}
        </span>
      )}
      {chips[1] && (
        <span className="chip c2">
          <i>★</i>
          {chips[1]}
        </span>
      )}
    </div>
  );
}
